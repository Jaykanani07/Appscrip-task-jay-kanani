import { useEffect, useState } from "react";
import Head from "next/head";

import Header from "@/components/Header";
import Filters from "@/components/Filters";
import SortBar from "@/components/SortBar";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

import styles from "@/styles/Home.module.css";
import { defaultSEO } from "@/utils/seo";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        setProducts(data);
        setVisibleProducts(data);
      } catch (err) {
        console.error("Client fetch error:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <>
      <Head>
        <title>{defaultSEO.title}</title>
        <meta name="description" content={defaultSEO.description} />
      </Head>

      <Header />

      <main className={styles.container}>
        <h1 className={styles.heading}>DISCOVER OUR PRODUCTS</h1>

        <p className={styles.subheading}>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
          dolor.
        </p>

        {loading ? (
          <p style={{ textAlign: "center" }}>Loading products...</p>
        ) : (
          <>
            <SortBar
              products={products}
              setVisibleProducts={setVisibleProducts}
            />

            <div className={styles.layout}>
              <Filters
                products={products}
                setVisibleProducts={setVisibleProducts}
              />

              <ProductGrid products={visibleProducts} />
            </div>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
