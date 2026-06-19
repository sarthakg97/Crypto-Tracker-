import Link from "next/link";
import SearchBar from "./SearchBar";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 flex items-center">
      <Link href="/" className="text-white font-bold">
        CryptoTracker
      </Link>
      <Link href="/coins" className="text-white font-bold ml-4">
        Coins
      </Link>
      {/* <Link href="/search" className="text-white font-bold ml-4">
        Search
      </Link> */}
        <div className="ml-auto w-64">
          <SearchBar />
        </div>
    </nav>
  );
}