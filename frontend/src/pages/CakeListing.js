import cakes from '../Data/Cakes';
import CakeCard from '../Components/CakeCard';

export default function CakeListing({ cursor }) {
  return (
    <div className="page">
      <div className="filter-bar">
        <div>📅 Delivery Date</div>
        <div>₹ Filter By Price</div>
        <div>⇅ Sort By</div>
      </div>

      <div className="cake-grid">
        {cakes.map(cake => (
          <CakeCard
            key={cake.id}
            cake={cake}
            cursor={cursor}
          />
        ))}
      </div>
    </div>
  );
}
