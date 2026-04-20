// components/ArticleCard.tsx
export default function ArticleCard({
  article,
  country,
}: {
  article: any;
  country: string;
}) {
  return (
    <div className="founder-card group cursor-pointer">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={article.thumbnail || "/images/placeholder-travel.jpg"}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
          {article.location}
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold leading-tight group-hover:text-red-600 transition-colors">
          {article.title}
        </h3>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">
            {country}
          </span>
          <span className="text-red-600 font-bold text-sm">Read Story →</span>
        </div>
      </div>
    </div>
  );
}
