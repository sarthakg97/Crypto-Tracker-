import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const res = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=20&page=1");
  const coins = await res.json();
  return coins.map((coin) => ({
    id: coin.id,    // "bitcoin", "ethereum"...
  }));
}

export async function getCoin(id) {
  const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`, {
    next: { revaliadate: 60},
  });
  if (!res.ok) {
    return null;
  }
  return res.json();
}

export default async function CoinPage({ params }) {
  const { id } = await params;
  const coin = await getCoin(id);
    if (!coin) {
      return notFound();
    }
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{coin.name} ({coin.symbol.toUpperCase()})</h1>
      <div className="flex items-center mb-4">
        <Image src={coin.image.large} alt={coin.name} width={100} height={100} className="mr-4" />
        <span className="text-gray-600 dark:text-gray-400 text-xl">${coin.market_data.current_price.usd.toLocaleString()}</span>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{coin.description.en.split(". ")[0]}.</p>
      <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
        <li>Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}</li>
      </ul>
    </div>
  );
}