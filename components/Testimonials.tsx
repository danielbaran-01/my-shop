const testimonials = [
  { img: "/image/shop/ec-5132997_3 (2).jpg", name: "male", author: "", alt: "" },
  { img: "/image/shop/ec-5132997_3 (1).jpg", name: "female", author: "", alt: "" },
  { img: "/image/shop/ec-5132997_3 (2).jpg", name: "male", author: "", alt: "" },
];

export default function Testimonials() {
  return (
    <div className="testimonials-section">
      <h2 className="testimonials-title">RECENT POPULAR PRODUCTS</h2>
      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <div key={t.name + t.img} className="testimonial-card">
            <img src={t.img} alt={t.alt} className="testimonial-image" />
            <div className="testimonial-titles">
              <h3 className="testimonial-product-name">{t.name}</h3>
              <div className="testimonial-rating">
                <span className="star filled"></span>
                <span className="star filled"></span>
                <span className="star filled"></span>
                <span className="star filled"></span>
                <span className="star"></span>
                <span className="rating-number">4.3 (4)</span>
              </div>
            </div>
            <p className="testimonial-text">
              Whether worn casually for a weekend outing or layered over a smart outfit for a relaxed office look, it fits almost any occasion.
            </p>
            <p className="testimonial-author">{t.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
