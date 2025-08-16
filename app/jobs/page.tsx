import prisma from "@/lib/prisma";
import Link from "next/link";

type Params = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

export default async function JobsPage({ searchParams }: Params) {
  const { q, type, location } = await searchParams;

  const query = q as string | undefined;
  const searchType = type as string | undefined;
  const searchLocation = location as string | undefined;

  const jobs = await prisma.job.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                { title: { contains: query, mode: "insensitive" } },
                { type: { contains: query, mode: "insensitive" } },
                { location: { contains: query, mode: "insensitive" } },
              ],
            }
          : {},
        type ? { type: searchType } : {},
        searchLocation
          ? { location: { contains: searchLocation, mode: "insensitive" } }
          : {},
      ],
    },
    orderBy: { postedAt: "desc" },
    include: { postedBy: true },
  });

  return (
    <div className="space-y-8">
      <div className="bg-white shadow-sm p-6 rounded-lg">
        <h1 className="mb-6 font-bold text-gray-900 text-2xl">Find Jobs</h1>
        <form className="gap-4 grid md:grid-cols-3">
          <input
            type="text"
            name="q"
            placeholder="Search jobs..."
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
          />
          <select
            name="type"
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
          <input
            type="text"
            name="location"
            placeholder="Location"
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
          />
          <button
            type="submit"
            className="md:col-span-3 bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-md text-white"
          >
            Search
          </button>
        </form>
      </div>

      <div className="gap-6 grid">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-white shadow-sm hover:shadow-md p-6 rounded-lg transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="mb-2 font-semibold text-gray-900 text-xl">
                  {job.title}
                </h2>
                <p className="mb-2 text-gray-600">{job.company}</p>
                <div className="flex items-center mb-4 text-gray-500 text-sm">
                  <span className="mr-4">{job.location}</span>
                  <span>{job.type}</span>
                </div>
                <p className="mb-4 text-gray-600 line-clamp-2">
                  {job.description}
                </p>
              </div>
              {job.salary && (
                <span className="font-semibold text-gray-900 text-lg">
                  {job.salary}
                </span>
              )}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 text-sm">
                Posted by {job.postedBy.name}
              </span>
              <Link
                href={`/jobs/${job.id}`}
                className="font-medium text-indigo-600 hover:text-indigo-700"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
