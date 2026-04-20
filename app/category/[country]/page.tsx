import CommonLayout from "@/src/app/components/CommonLayout";
import ArticleCard from "@/src/app/components/ArticleCard";
import { destinations } from "@/src/config/destinations";

export default function CategoryPage({
  params,
}: {
  params: { country: string };
}) {
  const { country } = params;


  console.log("params",params);

  if (!country) {
    return <div>Invalid route</div>;
  }

  // 1. Get Country Data from Config
  const countryData = destinations[country.toLowerCase()];

  if (!countryData) {
    return (
      <CommonLayout navbarTheme="white">
        <div className="text-center py-20">Country not found.</div>
      </CommonLayout>
    );
  }

  // 2. Flatten Articles from States and Cities
  const allArticles: any[] = [];

  if (countryData.states) {
    Object.values(countryData.states).forEach((state: any) => {
      if (state.cities) {
        Object.values(state.cities).forEach((city: any) => {
          if (city.articles) {
            city.articles.forEach((article: any) => {
              allArticles.push({
                ...article,
                location: `${city.name}, ${state.name}`, // Dynamic location tag
              });
            });
          }
        });
      }
    });
  }

  return (
    <CommonLayout navbarTheme="white">
      <div
        className="category-container"
        style={{ padding: "60px 20px", maxWidth: "1200px", margin: "0 auto" }}
      >
        {/* Country Hero */}
        <header style={{ textAlign: "center", marginBottom: "50px" }}>
          <h1
            style={{
              fontSize: "3rem",
              textTransform: "uppercase",
              fontWeight: "800",
            }}
          >
            {countryData.name}
          </h1>
          <p style={{ color: "#666" }}>
            Exploring the best of {countryData.name} through our lenses.
          </p>
        </header>

        {/* Article Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          {allArticles.length > 0 ? (
            allArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                country={country}
              />
            ))
          ) : (
            <p className="text-center w-full">
              No articles found for this destination yet.
            </p>
          )}
        </div>
      </div>
    </CommonLayout>
  );
}
