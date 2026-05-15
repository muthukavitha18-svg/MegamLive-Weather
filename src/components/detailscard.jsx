function DetailsCard({ icon, caption, result }) {
  return (
    <div className="details-card">
      <p className="details-card-icon">{icon}</p>
      <p className="details-card-caption">{caption}</p>
      <p className="details-card-result">{result}</p>
    </div>
  );
}

export default DetailsCard;
