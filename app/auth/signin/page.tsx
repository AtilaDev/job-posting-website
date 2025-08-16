import { login } from "@/lib/auth";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-10rem)]">
      <div className="space-y-8 bg-white shadow-lg mx-4 p-8 rounded-xl w-full max-w-md">
        <div className="text-center">
          <h2 className="mb-2 font-bold text-gray-900 text-3xl">
            Welcome to JobBoard
          </h2>
          <p className="text-gray-600">
            Sign in to post jobs or apply for opportunities
          </p>
        </div>

        <div className="mt-8">
          <button
            onClick={login}
            className="flex justify-center items-center gap-3 bg-white hover:bg-gray-50 px-4 py-3 border border-gray-300 rounded-lg w-full text-gray-700 transition-colors duration-200 cursor-pointer"
          >
            <svg
              className="mr-3 w-5 h-5 text-gray-900"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 0c-8.837 0-16 7.163-16 16 0 7.068 4.585 13.067 10.94 15.182 0.8 0.148 1.094-0.32 1.094-0.714 0-0.392-0.015-1.426-0.022-2.797-4.453 0.967-5.405-2.15-5.405-2.15-0.728-1.849-1.776-2.341-1.776-2.341-1.452-0.993 0.095-0.973 0.095-0.973 1.606 0.113 2.452 1.649 2.452 1.649 1.427 2.446 3.742 1.737 4.671 1.327 0.146-1.034 0.559-1.737 1.016-2.14-3.553-0.403-7.306-1.776-7.306-7.907 0-1.747 0.625-3.174 1.649-4.297-0.166-0.403-0.714-2.031 0.155-4.234 0 0 1.344-0.43 4.401 1.64 1.281-0.356 2.649-0.532 4.005-0.539 1.355 0.007 2.723 0.183 4.001 0.539 3.057-2.07 4.395-1.64 4.395-1.64 0.871 2.203 0.322 3.831 0.157 4.234 1.026 1.122 1.647 2.549 1.647 4.297 0 6.145-3.759 7.507-7.322 7.907 0.574 0.497 1.08 1.477 1.08 2.987 0 2.158-0.02 3.881-0.02 4.419 0 0.397 0.291 0.864 1.1 0.713 6.352-2.115 10.931-8.117 10.931-15.181 0-8.837-7.163-16-16-16z" />
            </svg>
            <span>Continue with Github</span>
          </button>
        </div>
        <div className="mt-6 text-gray-500 text-sm text-center">
          By signing in you agree to our Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  );
}
