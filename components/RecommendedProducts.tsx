"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const products = [
  { id: 1, name: "thing", price: "$549.00", img: "/image/shop/fe-1.png" },
  { id: 2, name: "thing", price: "$525.00", img: "/image/shop/ma-1.png" },
  { id: 3, name: "thing", price: "$489.00", img: "/image/shop/fe-1.png" },
  { id: 4, name: "thing", price: "$449.00", img: "/image/shop/ma-1.png" },
  { id: 5, name: "thing", price: "$549.00", img: "/image/shop/fe-1.png" },
  { id: 6, name: "thing", price: "$525.00", img: "/image/shop/ma-1.png" },
  { id: 7, name: "thing", price: "$489.00", img: "/image/shop/fe-1.png" },
  { id: 8, name: "thing", price: "$449.00", img: "/image/shop/ma-1.png" },
];

export default function RecommendedProducts() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const getVisibleItems = () => (typeof window !== "undefined" && window.innerWidth <= 710 ? 2 : 4);

  const updateSlider = (withTransition: boolean) => {
    if (!trackRef.current) return;
    const visibleItems = getVisibleItems();
    const itemWidth = 100 / visibleItems;
    const gapPercentage = visibleItems === 2 ? 3.33 : 1.67;
    trackRef.current.style.transition = withTransition ? "transform 0.5s ease-in-out" : "none";
    const position = currentIndex * -(itemWidth + gapPercentage);
    trackRef.current.style.transform = `translateX(${position}%)`;
  };

  useEffect(() => {
    updateSlider(false);
  }, [currentIndex]);

  useEffect(() => {
    let resizeTimer: number | undefined;
    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setCurrentIndex((prev) => Math.min(prev, Math.max(0, products.length * 2 - getVisibleItems())));
        updateSlider(false);
      }, 250);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (resizeTimer) window.clearTimeout(resizeTimer);
    };
  }, []);

  const totalItems = products.length;

  const handleNext = () => {
    const visibleItems = getVisibleItems();
    if (currentIndex < totalItems - visibleItems) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    const visibleItems = getVisibleItems();
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(totalItems - visibleItems);
    }
  };

  return (
    <>
      <h2 className="recommended-title">NEW PRODUCTS</h2>
      <div className="recommended-products">
        <div className="products-track" ref={trackRef}>
          {products.map((p) => (
            <Link href="#" key={p.id} className="product-card">
              <img src={p.img} alt={p.name} />
              <h3 className="product-name">{p.name}</h3>
              <p className="product-price">{p.price}</p>
            </Link>
          ))}
        </div>
        <button className="product-nav-btn product-prev-btn" onClick={handlePrev} aria-label="Previous">
          <img src="/image/button/back.svg" alt="Previous" />
        </button>
        <button className="product-nav-btn product-next-btn" onClick={handleNext} aria-label="Next">
          <img src="/image/button/next.svg" alt="Next" />
        </button>
      </div>
      <button className="shop-all-button">
        SHOP ALL
        <img src="/image/button/shortNext.svg" alt="→" />
      </button>
    </>
  );
}
