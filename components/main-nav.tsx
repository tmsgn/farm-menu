import Link from "next/link";

export function MainNav() {
  return (
    <nav className="border-b bg-white">
      <div className="flex h-16 items-center px-4 container mx-auto">
        <div className="mr-8 font-bold text-xl text-green-700">
          <Link href="/">African Farm</Link>
        </div>
        <div className="flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/"
            className="transition-colors hover:text-green-700 text-gray-600"
          >
            Home
          </Link>
          <Link
            href="/admin/dashboard"
            className="transition-colors hover:text-green-700 text-gray-600"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
