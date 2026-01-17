import styles from "@/styles/Filters.module.css";

export default function Filters({ products, setVisibleProducts }) {
  const filterCategory = (keyword) => {
    if (!keyword) {
      setVisibleProducts(products);
      return;
    }

    const filtered = products.filter((p) =>
      p.category.toLowerCase().includes(keyword)
    );

    setVisibleProducts(filtered);
  };

  return (
    <aside className={styles.filters}>
      <h3>FILTER</h3>

      <button onClick={() => filterCategory("")}>All</button>
      <button onClick={() => filterCategory("men")}>Men</button>
      <button onClick={() => filterCategory("women")}>Women</button>
      <button onClick={() => filterCategory("jewelery")}>Accessories</button>
    </aside>
  );
}
