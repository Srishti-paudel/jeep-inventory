export default function JeepList({ jeeps, onEdit, onDelete }) {
  if (!jeeps.length) {
    return <p className="empty-state">No jeeps in the garage yet. Add one above!</p>;
  }

  return (
    <div className="jeep-list">
      {jeeps.map((jeep) => (
        <div className="jeep-card" key={jeep._id}>
          <h3>
            {jeep.name} ({jeep.year})
          </h3>
          <p>
            <strong>Model:</strong> {jeep.model} | <strong>Color:</strong> {jeep.color} |{" "}
            <strong>Price:</strong> ${jeep.price}
          </p>
          <div className="tire-status">
            <span>🛞 FL: {jeep.tires?.frontLeft}</span>
            <span>🛞 FR: {jeep.tires?.frontRight}</span>
            <span>🛞 RL: {jeep.tires?.rearLeft}</span>
            <span>🛞 RR: {jeep.tires?.rearRight}</span>
          </div>
          <div className="card-actions">
            <button onClick={() => onEdit(jeep)}>Edit</button>
            <button onClick={() => onDelete(jeep._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
