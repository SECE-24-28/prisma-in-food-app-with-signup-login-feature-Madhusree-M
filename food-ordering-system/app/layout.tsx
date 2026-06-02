import Filter from "./components/Filter";
import SearchFoodItem from "./components/Search";
import Sort from "./components/Sort";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SearchFoodItem/>
        <Filter/>
        <Sort/>
        {children}
      </body>
    </html>
  );
}