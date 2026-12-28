export default function Stars({ rating = 0, count }) {
  const full = Math.round(rating);
  return (
    <span className="stars">
      <span className="stars-icons">
        {"★".repeat(full)}
        <span className="stars-empty">{"★".repeat(5 - full)}</span>
      </span>
      <span className="stars-text">
        {Number(rating).toFixed(1)}
        {count !== undefined && ` (${count.toLocaleString("en-IN")})`}
      </span>
    </span>
  );
}
