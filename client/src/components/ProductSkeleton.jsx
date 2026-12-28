export default function ProductSkeleton() {
  return (
    <div className="card skeleton-card">
      <div className="card-img skeleton" />
      <div className="card-body">
        <div className="skeleton line short" />
        <div className="skeleton line" />
        <div className="skeleton line short" />
      </div>
    </div>
  );
}
