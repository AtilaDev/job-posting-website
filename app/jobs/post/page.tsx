"use client";

import { FormEvent } from "react";
import { Job } from "@/app/generated/prisma";
import { useRouter } from "next/navigation";

type CreateJobData = Omit<
  Job,
  "id" | "postedAt" | "postedById" | "postedBy" | "applications"
>;

export default function PostJobPage() {
  const router = useRouter();
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data: CreateJobData = {
      title: formData.get("title") as string,
      company: formData.get("company") as string,
      location: formData.get("location") as string,
      type: formData.get("type") as string,
      description: formData.get("description") as string,
      salary: formData.get("salary") as string,
    };

    try {
      await fetch("/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      router.push("/jobs");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 font-bold text-gray-900 text-2xl">Post a Job</h1>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="title"
            className="block font-medium text-gray-700 text-sm"
          >
            Job Title
          </label>
          <input
            type="text"
            name="title"
            id="title"
            required
            className="block mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-900"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="block font-medium text-gray-700 text-sm"
          >
            Company
          </label>
          <input
            type="text"
            name="company"
            id="company"
            required
            className="block mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-900"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block font-medium text-gray-700 text-sm"
          >
            Location
          </label>
          <input
            type="text"
            name="location"
            id="location"
            required
            className="block mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-900"
          />
        </div>

        <div>
          <label
            htmlFor="type"
            className="block font-medium text-gray-700 text-sm"
          >
            Job Type
          </label>
          <select
            name="type"
            id="type"
            required
            className="block mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-900"
          >
            <option value="">Select a type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="description"
            className="block font-medium text-gray-700 text-sm"
          >
            Description
          </label>
          <textarea
            name="description"
            id="description"
            rows={6}
            required
            className="block mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-900"
          />
        </div>

        <div>
          <label
            htmlFor="salary"
            className="block font-medium text-gray-700 text-sm"
          >
            Salary (optional)
          </label>
          <input
            type="text"
            name="salary"
            id="salary"
            placeholder="e.g., $80,000 - $100,000"
            className="block mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-900"
          />
        </div>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-4 py-2 rounded-md w-full text-white disabled:cursor-not-allowed"
        >
          Post Job
        </button>
      </form>
    </div>
  );
}
