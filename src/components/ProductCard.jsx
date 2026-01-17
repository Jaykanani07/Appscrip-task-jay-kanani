import { useState } from "react";
import styles from "@/styles/ProductCard.module.css";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className={styles.card}>
      {/* IMAGE + HEART */}
      <div className={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
        />

        <button
          className={`${styles.heart} ${liked ? styles.active : ""}`}
          onClick={() => setLiked(!liked)}
          aria-label="Add to wishlist"
        >
          ♥
        </button>
      </div>

      {/* PRODUCT INFO */}
      <p className={styles.title}>{product.title}</p>
      <p className={styles.price}>${product.price}</p>
    </article>
  );
}
