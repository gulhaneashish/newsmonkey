export default function SkeletonCard() {
  return (
    <div className="card news-card skeleton-card">
      <div className="skeleton skeleton-img" />

      <div className="card-body">
        <div className="skeleton skeleton-text short" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-text" />

        <div className="skeleton skeleton-btn" />
      </div>
    </div>
  );
}
