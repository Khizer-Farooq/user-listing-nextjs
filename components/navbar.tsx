import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link href="/" className="font-bold text-lg hover:text-blue-100">
        User App
      </Link>
      <div className="flex gap-6">
        <Link href="/" className="hover:text-blue-100 transition">
          Home
        </Link>
        <Link href="/users" className="hover:text-blue-100 transition">
          Users
        </Link>
      </div>
    </nav>
  );
}