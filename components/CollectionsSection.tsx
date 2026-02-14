"use client";
import { useState } from "react";

const categories = [
  { img: "/image/intro/2-1.jpg", alt: "", name: "xxxxx" },
  { img: "/image/intro/2-2.jpg", alt: "", name: "yyyyy" },
  { img: "/image/intro/2-1.jpg", alt: "", name: "aaaaa" },
  { img: "/image/intro/2-2.jpg", alt: "", name: "eeeee" },

];

export default function CollectionsSection() {
  const [activeTab, setActiveTab] = useState<"MEN" | "WOMEN">("MEN");

  return (
    <div className="collections-section">
      <div className="collections-header">
        <div className="collections-tabs">
          <h2 className="collections-title">COLLECTIONS</h2>
          <button
            className={`collections-tab ${activeTab === "MEN" ? "active" : ""}`}
            onClick={() => setActiveTab("MEN")}
          >
            MEN
          </button>
          <button
            className={`collections-tab ${activeTab === "WOMEN" ? "active" : ""}`}
            onClick={() => setActiveTab("WOMEN")}
          >
            WOMEN
          </button>
        </div>

      </div>

      <div className="categories-grid">
        {categories.map((cat) => (
          <button key={cat.name} className="category-item">
            <img src={cat.img} alt={cat.alt} />
            <div className="category-overlay">
              <h3 className="category-name">{cat.name}</h3>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
