import Link from "next/link";
import Image from "next/image";
async function getCoins() {
    const res = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=6&page=1",
        {cache: "force-cache"});
        return res.json();
}

export default async function Coins() {
    const coins = await getCoins();
    if (!Array.isArray(coins)) {
        return (
            <div className="text-center py-20">
                <p className="text-red-500">API rate limit! Thoda wait karo ⏳</p>
            </div>
        );
    }
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Top 6 Cryptocurrencies</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {coins.map((coin) => (
                    <Link
                        key={coin.id}
                        href={`/coins/${coin.id}`}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    >
                        <div className="p-4">
                            <div className="flex items-center mb-4">
                                <Image src={coin.image} alt={coin.name} width={80} height={80} className="mr-2 p-2" />
                                <span className="text-gray-600 dark:text-gray-400">{coin.symbol.toUpperCase()}</span>
                            </div>
                            <h2 className="text-xl font-bold mb-2">{coin.name}</h2>
                            <p className="text-gray-600 dark:text-gray-400">${coin.current_price.toLocaleString()}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}