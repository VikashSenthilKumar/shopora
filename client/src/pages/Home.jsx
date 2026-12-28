import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import ProductSkeleton from "../components/ProductSkeleton";
import Pagination from "../components/Pagination";
import { categoryEmoji } from "../utils/helpers";

export default function Home() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "";
  const category = params.get("category") || "";
  const sort = params.get("sort") || "newest";
  const page = Number(params.get("page") || 1);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchInput, setSearchInput] = useState(search);

  const shopRef = useRef(null);
  const scrollToShop = () => shopRef.current?.scrollIntoView({ behavior: "smooth" });

  // Change one or more filters in the page URL
  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if (!("page" in changes)) next.delete("page"); // new filter -> back to page 1
    setParams(next);
  };

  // Load categories once
  useEffect(() => {
    api.get("/products/categories").then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  // Keep the search box in sync with the URL (navbar search)
  useEffect(() => {
    setSearchInput(search);
    if (search) scrollToShop();
  }, [search]);

  // Load products whenever filters change
  useEffect(() => {
    setLoading(true);
    setError("");
    api
      .get("/products", { params: { search, category, sort, page, limit: 8 } })
      .then((res) => {
        setProducts(res.data.products);
        setPages(res.data.pages);
        setTotal(res.data.total);
      })
      .catch(() => setError("Could not load products. Is the backend running?"))
      .finally(() => setLoading(false));
  }, [search, category, sort, page]);

  const hasFilters = search || category;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <span className="pill">✨ New season deals are live</span>
            <h1>
              Everything you love,
              <br />
              delivered to your door.
            </h1>
            <p>
              Discover electronics, fashion, home essentials, beauty and sports gear at prices
              you will love.
            </p>
            <a href="#shop" className="btn-primary">Shop Now →</a>
          </div>
          <div className="hero-art">🛍️</div>
        </div>
      </section>

      {/* ---------- Trust badges ---------- */}
      <section className="perks">
        <div className="perk"><span>🚚</span><div><strong>Free Delivery</strong><small>On orders above ₹999</small></div></div>
        <div className="perk"><span>↩️</span><div><strong>Easy Returns</strong><small>7 day return policy</small></div></div>
        <div className="perk"><span>🔒</span><div><strong>Secure Payment</strong><small>100% safe checkout</small></div></div>
        <div className="perk"><span>💬</span><div><strong>24/7 Support</strong><small>We are here to help</small></div></div>
      </section>

      {/* ---------- Shop ---------- */}
      <section className="shop" id="shop" ref={shopRef}>
        <h2 className="section-title">Shop by category</h2>
        <div className="chips">
          <button className={!category ? "chip active" : "chip"} onClick={() => updateParams({ category: "" })}>
            🛒 All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? "chip active" : "chip"}
              onClick={() => updateParams({ category: c })}
            >
              {categoryEmoji[c] || "🛍️"} {c}
            </button>
          ))}
        </div>

        <div className="toolbar">
          <form
            className="toolbar-search"
            onSubmit={(e) => {
              e.preventDefault();
              updateParams({ search: searchInput.trim() });
            }}
          >
            <input
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <select value={sort} onChange={(e) => updateParams({ sort: e.target.value === "newest" ? "" : e.target.value })}>
            <option value="newest">Sort: Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="results-info">
          <span>{loading ? "Loading..." : `${total} product${total === 1 ? "" : "s"} found`}</span>
          {hasFilters && (
            <button className="link-btn" onClick={() => setParams({})}>
              Clear filters ✕
            </button>
          )}
        </div>

        {error && <div className="empty">{error}</div>}

        {!error && (
          <div className="grid">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
              : products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try a different search or clear the filters.</p>
          </div>
        )}

        <Pagination
          page={page}
          pages={pages}
          onChange={(n) => {
            updateParams({ page: n === 1 ? "" : String(n) });
            scrollToShop();
          }}
        />
      </section>
    </>
  );
}
