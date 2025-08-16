import { auth } from "@/auth";
import { logout } from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";

export default async function NavBar() {
  const session = await auth();

  return (
    <nav className="bg-white shadow-sm">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href={"/"} className="flex items-center">
              <Image
                src="/logo.png"
                alt="Job Board Logo"
                width={40}
                height={40}
                className="w-auto h-8"
              />
              <span className="ml-2 font-semibold text-gray-900 text-xl">
                Job Board
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              href={"/jobs"}
              className="px-3 py-2 rounded-md font-medium text-gray-600 hover:text-gray-900 text-sm"
            >
              Browse Jobs
            </Link>
            {session ? (
              <>
                <Link
                  href={"/jobs/post"}
                  className="px-3 py-2 rounded-md font-medium text-gray-600 hover:text-gray-900 text-sm"
                >
                  Post a Job
                </Link>
                <Link
                  href={"/dashboard"}
                  className="px-3 py-2 rounded-md font-medium text-gray-600 hover:text-gray-900 text-sm"
                >
                  Dashboard
                </Link>

                <button
                  onClick={logout}
                  className="px-3 py-2 rounded-md font-medium text-gray-600 hover:text-gray-900 text-sm curspo"
                >
                  Log Out
                </button>
              </>
            ) : (
              <Link
                href={"/auth/signin"}
                className="px-3 py-2 rounded-md font-medium text-gray-600 hover:text-gray-900 text-sm"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
