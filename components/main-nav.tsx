import Link from "next/link";

export function MainNav() {
  return (
    <nav className="border-b bg-white">
      <div className="flex h-16 items-center px-4 container mx-auto">
        <div className="mr-8 font-bold text-xl text-green-700">
          <Link href="/">African Farm</Link>
        </div>
      </div>
    </nav>
  );
}
