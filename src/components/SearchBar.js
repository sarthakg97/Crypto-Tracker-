"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [coins, setCoins] = useState([]);

useEffect(() => {
    if (query.length === 0) {
      setCoins([]);
      return;
    }
    const fetchCoins = async () => {
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/search?query=${query}`);
        const data = await res.json();
        setCoins(data.coins.slice(0, 5)); // Top 5 results
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    };
    fetchCoins();
  }, [query]);

  return (
    <div className="relative">
      <input
  type="text"
  placeholder="Search coins..."
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  className="w-full p-3 rounded-lg border border-gray-600 bg-gray-700 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
/>
      {coins.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-gray-800 border border-gray-600 shadow-lg">
          {coins.map((coin) => (
            <Link
              key={coin.id}
              href={`/coins/${coin.id}`}
              className="block p-2 hover:bg-gray-600"
            >
              <div className="flex items-center">
                <Image src={coin.thumb} alt={coin.name} width={32} height={32} className="mr-2" />
                <span>{coin.name}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )};