import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">

      <h1 className="text-8xl font-black text-red-600">

        404

      </h1>

      <h2 className="mt-6 text-3xl font-bold">

        Page Not Found

      </h2>

      <p className="mt-4 text-gray-400">

        The page you're looking for doesn't exist.

      </p>

      <Link
        href="/"
        className="mt-10 rounded-xl bg-red-600 px-8 py-4 transition hover:bg-red-700"
      >
        Go Home
      </Link>

    </div>
  );
}