import { auth } from "@/auth";
import prisma from "@/lib/prisma";

import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/auth/signin");
  }

  const [applications, postedJobs] = await Promise.all([
    // Applications query
    prisma.application.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        job: {
          include: {
            postedBy: true,
          },
        },
      },
      orderBy: {
        appliedAt: "desc",
      },
    }),

    //Jobs query
    prisma.job.findMany({
      where: {
        postedById: session.user.id,
      },
      include: {
        _count: {
          select: {
            applications: true,
          },
        },
      },
      orderBy: {
        postedAt: "desc",
      },
    }),
  ]);

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
      <h1 className="mb-8 font-bold text-gray-900 text-2xl">Dashboard</h1>

      <div className="gap-8 grid md:grid-cols-2">
        {/* Posted Jobs Section */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-gray-900 text-xl">Posted Jobs</h2>
            <Link
              href="/jobs/post"
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Post New Job
            </Link>
          </div>

          <div className="bg-white shadow-sm rounded-lg divide-y divide-gray-200">
            {postedJobs.length === 0 ? (
              <p className="p-6 text-gray-500 text-center">
                You haven't posted any jobs yet.
              </p>
            ) : (
              postedJobs.map((job) => (
                <div key={job.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="mb-1 font-medium text-gray-900 text-lg">
                        {job.title}
                      </h3>
                      <p className="mb-2 text-gray-600">{job.company}</p>
                      <div className="flex items-center text-gray-500 text-sm">
                        <span>{job.location}</span>
                        <span className="mx-2">•</span>
                        <span>{job.type}</span>
                        <span className="mx-2">•</span>
                        <span>
                          {formatDistanceToNow(new Date(job.postedAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center bg-indigo-100 px-2.5 py-0.5 rounded-full font-medium text-indigo-800 text-xs">
                        {job._count.applications} applications
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-end space-x-4 mt-4">
                    <Link
                      href={`/jobs/${job.id}`}
                      className="font-medium text-indigo-600 hover:text-indigo-700 text-sm"
                    >
                      View Job
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Applications Section */}
        <div>
          <h2 className="mb-6 font-semibold text-gray-900 text-xl">
            Your Applications
          </h2>

          <div className="bg-white shadow-sm rounded-lg divide-y divide-gray-200">
            {applications.length === 0 ? (
              <p className="p-6 text-gray-500 text-center">
                You haven't applied to any jobs yet.
              </p>
            ) : (
              applications.map((application) => (
                <div key={application.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="mb-1 font-medium text-gray-900 text-lg">
                        {application.job.title}
                      </h3>
                      <p className="mb-2 text-gray-600">
                        {application.job.company}
                      </p>
                      <div className="flex items-center text-gray-500 text-sm">
                        <span>{application.job.location}</span>
                        <span className="mx-2">•</span>
                        <span>{application.job.type}</span>
                        <span className="mx-2">•</span>
                        <span>
                          Applied{" "}
                          {formatDistanceToNow(
                            new Date(application.appliedAt),
                            {
                              addSuffix: true,
                            }
                          )}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        application.status === "PENDING"
                          ? "bg-yellow-100 text-yellow-800"
                          : application.status === "ACCEPTED"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {application.status}
                    </span>
                  </div>
                  <div className="flex justify-end mt-4">
                    <Link
                      href={`/jobs/${application.job.id}`}
                      className="font-medium text-indigo-600 hover:text-indigo-700 text-sm"
                    >
                      View Job
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
