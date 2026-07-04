'use client'
import Image from 'next/image'
import styles from './laptops.module.css'

export default function Laptops() {
  return (
    <div className={styles.laptopsPage}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1>ROG ZEPHYRUS G14</h1>
          <p>PERFORMANCE MEETS PRECISION</p>
          <div className={styles.heroImage}>
            {/* Add hero image here */}
          </div>
        </div>
      </section>

      {/* Laptop Categories */}
      <section className={styles.laptopCategories}>
        <h2 className={styles.sectionTitle}>LAPTOPS</h2>
        <div className={styles.categoryGrid}>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>
              {/* ROG Flow image */}
            </div>
            <h3>ROG FLOW</h3>
            <p>Ultraportable gaming laptops designed for versatility</p>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>
              {/* ROG Zephyrus image */}
            </div>
            <h3>ROG ZEPHYRUS</h3>
            <p>Premium thin and light gaming laptops</p>
          </div>
          <div className={styles.categoryCard}>
            <div className={styles.categoryImage}>
              {/* ROG Strix image */}
            </div>
            <h3>ROG STRIX</h3>
            <p>Gaming laptops with maximum performance</p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className={styles.filterSection}>
        <h2 className={styles.sectionTitle}>HELP ME CHOOSE</h2>
        <div className={styles.filterGrid}>
          <select className={styles.filterSelect}>
            <option value="">SERIES</option>
            {/* Add series options */}
          </select>
          <select className={styles.filterSelect}>
            <option value="">CPU</option>
            {/* Add CPU options */}
          </select>
          <select className={styles.filterSelect}>
            <option value="">GRAPHICS</option>
            {/* Add graphics options */}
          </select>
          <select className={styles.filterSelect}>
            <option value="">DISPLAY</option>
            {/* Add display options */}
          </select>
          <select className={styles.filterSelect}>
            <option value="">REFRESH RATE</option>
            {/* Add refresh rate options */}
          </select>
        </div>
      </section>

      {/* Hot Products Section */}
      <section className={styles.hotProducts}>
        <h2 className={styles.sectionTitle}>HOT PRODUCTS</h2>
        <div className={styles.productGrid}>
          <div className={styles.productCard}>
            <div className={styles.productImage}>
              {/* Product image */}
            </div>
            <h3>ROG Flow Z13 (2024)</h3>
            <p>13" Gaming Tablet with RTX 4060</p>
            <span className={styles.price}>Starting at $1,699.99</span>
          </div>
          <div className={styles.productCard}>
            <div className={styles.productImage}>
              {/* Product image */}
            </div>
            <h3>ROG Zephyrus G14 (2024)</h3>
            <p>14" Gaming Laptop with RTX 4070</p>
            <span className={styles.price}>Starting at $1,899.99</span>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className={styles.relatedArticles}>
        <h2 className={styles.sectionTitle}>RELATED ARTICLES</h2>
        <div className={styles.articlesGrid}>
          {/* Add article cards */}
        </div>
      </section>
    </div>
  )
}