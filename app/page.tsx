import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Home() {
  const recentJobs = await prisma.job.findMany({
    take: 3,
    orderBy: {
      postedAt: "desc",
    },
    include: {
      postedBy: {
        select: {
          name: true,
        },
      },
    },
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-white shadow-sm py-20 rounded-lg text-center">
        <h1 className="mb-4 font-bold text-gray-900 text-4xl">
          Find Your Dream Job
        </h1>
        <p className="mb-8 text-gray-600 text-xl">
          Discover thousands of job opportunities with top companies
        </p>
        <Link
          href="/jobs"
          className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-md font-medium text-white text-lg"
        >
          Browse Jobs
        </Link>
      </section>

      {/* Recent Jobs Section */}
      <section>
        <h2 className="mb-6 font-bold text-gray-900 text-2xl">Recent Jobs</h2>
        <div className="gap-6 grid md:grid-cols-2 lg:grid-cols-3">
          {recentJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white shadow-sm hover:shadow-md p-6 rounded-lg transition-shadow"
            >
              <h3 className="mb-2 font-semibold text-gray-900 text-xl">
                {job.title}
              </h3>
              <p className="mb-2 text-gray-600">{job.company}</p>
              <div className="flex items-center mb-4 text-gray-500 text-sm">
                <span className="mr-4">{job.location}</span>
                <span>{job.type}</span>
              </div>
              <p className="mb-4 text-gray-600 line-clamp-2">
                {job.description}
              </p>
              <Link
                href={`/jobs/${job.id}`}
                className="font-medium text-indigo-600 hover:text-indigo-700"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/jobs"
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            View All Jobs →
          </Link>
        </div>
      </section>
    </div>
  );
}
