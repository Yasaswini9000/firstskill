import Link from 'next/link';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-50 p-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-red-600">
          STREAM
        </Link>
        <nav className="space-x-4">
          <Link href="/" className="text-white hover:text-gray-300">
            Home
          </Link>
          <Link href="#" className="text-white hover:text-gray-300">
            Movies
          </Link>
          <Link href="#" className="text-white hover:text-gray-300">
            TV Shows
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;