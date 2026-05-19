import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 shadow-md text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          EMS - Employee Manager
        </Link>
        <div className="space-x-4">
          <Link href="/" className="hover:underline">
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}
