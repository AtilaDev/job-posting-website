import prisma from "@/lib/prisma";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { notFound } from "next/navigation";
import ApplyButton from "./ApplyButton";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export default async function JobPage({ params }: Params) {
  const jobId = (await params).id;

  const job = await prisma.job.findUnique({
    where: { id: jobId },
    include: { postedBy: true },
  });

  if (!job) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="bg-white shadow-sm p-8 rounded-lg">
        <div className="mb-8">
          <Link
            href="/jobs"
            className="inline-block mb-4 font-medium text-indigo-600 hover:text-indigo-700"
          >
            ← Back to Jobs
          </Link>
          <h1 className="mb-2 font-bold text-gray-900 text-3xl">{job.title}</h1>
          <p className="mb-4 text-gray-600 text-xl">{job.company}</p>
          <div className="flex items-center gap-4 mb-6 text-gray-500">
            <span>{job.location}</span>
            <span>•</span>
            <span>{job.type}</span>
            {job.salary && (
              <>
                <span>•</span>
                <span className="font-medium text-gray-900">{job.salary}</span>
              </>
            )}
          </div>
          <div className="flex items-center text-gray-500 text-sm">
            <span>Posted by {job.postedBy.name}</span>
            <span className="mx-2">•</span>
            <span>
              {formatDistanceToNow(new Date(job.postedAt), { addSuffix: true })}
            </span>
          </div>
        </div>

        <div className="max-w-none prose">
          <h2 className="mb-4 font-semibold text-gray-900 text-xl">
            Job Description
          </h2>
          <div className="text-gray-600 whitespace-pre-wrap">
            {job.description}
          </div>
        </div>

        <div className="mt-8 pt-8 border-gray-200 border-t">
          <ApplyButton jobId={job.id} />
        </div>
      </div>
    </div>
  );
}
