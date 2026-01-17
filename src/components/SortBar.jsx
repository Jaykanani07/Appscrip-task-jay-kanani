import { useState } from "react";
import styles from "@/styles/SortBar.module.css";

export default function SortBar({ products, setVisibleProducts }) {
  const [open, setOpen] = useState(false);
  const [label, setLabel] = useState("RECOMMENDED");

  const sortProducts = (type) => {
    let sorted = [...products];

    switch (type) {
      case "NEW":
        sorted.sort((a, b) => b.id - a.id);
        setLabel("NEWEST FIRST");
        break;

      case "POPULAR":
        sorted.sort((a, b) => b.rating.rate - a.rating.rate);
        setLabel("POPULAR");
        break;

      case "LOW":
        sorted.sort((a, b) => a.price - b.price);
        setLabel("PRICE : LOW TO HIGH");
        break;

      case "HIGH":
        sorted.sort((a, b) => b.price - a.price);
        setLabel("PRICE : HIGH TO LOW");
        break;

      default:
        setLabel("RECOMMENDED");
        sorted = products;
    }

    setVisibleProducts(sorted);
    setOpen(false);
  };

  return (
    <div className={styles.sortWrapper}>
      <span className={styles.count}>3425 ITEMS</span>

      <div className={styles.sort}>
        <button onClick={() => setOpen(!open)} className={styles.sortBtn}>
          {label} ▾
        </button>

        {open && (
          <div className={styles.dropdown}>
            <p onClick={() => sortProducts("REC")}>RECOMMENDED</p>
            <p onClick={() => sortProducts("NEW")}>NEWEST FIRST</p>
            <p onClick={() => sortProducts("POPULAR")}>POPULAR</p>
            <p onClick={() => sortProducts("HIGH")}>PRICE : HIGH TO LOW</p>
            <p onClick={() => sortProducts("LOW")}>PRICE : LOW TO HIGH</p>
          </div>
        )}
      </div>
    </div>
  );
}
