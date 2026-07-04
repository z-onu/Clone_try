'use client'
import Image from 'next/image'
import styles from './laptops.module.css'

export default function Laptops() {
  return (
    <div className="laptops-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>ROG ZEPHYRUS G14</h1>
          <p>PERFORMANCE MEETS PRECISION</p>
          <div className="hero-image">
            {/* Add hero image here */}
          </div>
        </div>
      </section>

      {/* Laptop Categories */}
      <section className="laptop-categories">
        <h2>LAPTOPS</h2>
        <div className="category-grid">
          <div className="category-card">
            <div className="category-image">
              {/* ROG Flow image */}
            </div>
            <h3>ROG FLOW</h3>
            <p>Ultraportable gaming laptops designed for versatility</p>
          </div>
          <div className="category-card">
            <div className="category-image">
              {/* ROG Zephyrus image */}
            </div>
            <h3>ROG ZEPHYRUS</h3>
            <p>Premium thin and light gaming laptops</p>
          </div>
          <div className="category-card">
            <div className="category-image">
              {/* ROG Strix image */}
            </div>
            <h3>ROG STRIX</h3>
            <p>Gaming laptops with maximum performance</p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="filter-section">
        <h2>HELP ME CHOOSE</h2>
        <div className="filter-grid">
          <select className="filter-select">
            <option value="">SERIES</option>
            {/* Add series options */}
          </select>
          <select className="filter-select">
            <option value="">CPU</option>
            {/* Add CPU options */}
          </select>
          <select className="filter-select">
            <option value="">GRAPHICS</option>
            {/* Add graphics options */}
          </select>
          <select className="filter-select">
            <option value="">DISPLAY</option>
            {/* Add display options */}
          </select>
          <select className="filter-select">
            <option value="">REFRESH RATE</option>
            {/* Add refresh rate options */}
          </select>
        </div>
      </section>

      {/* Hot Products Section */}
      <section className="hot-products">
        <h2>HOT PRODUCTS</h2>
        <div className="product-grid">
          <div className="product-card">
            <div className="product-image">
              {/* Product image */}
            </div>
            <h3>ROG Flow Z13 (2024)</h3>
            <p>13" Gaming Tablet with RTX 4060</p>
            <span className="price">Starting at $1,699.99</span>
          </div>
          <div className="product-card">
            <div className="product-image">
              {/* Product image */}
            </div>
            <h3>ROG Zephyrus G14 (2024)</h3>
            <p>14" Gaming Laptop with RTX 4070</p>
            <span className="price">Starting at $1,899.99</span>
          </div>
          {/* Add more product cards as needed */}
        </div>
      </section>

      {/* Related Articles Section */}
      <section className="related-articles">
        <h2>RELATED ARTICLES</h2>
        <div className="articles-grid">
          {/* Add article cards */}
        </div>
      </section>
    </div>
  )
}
