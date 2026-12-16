import { Link } from "react-router-dom";

// The card receives ONE item as a prop.
function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p className="tag">{item.category}</p>
      <p>Price: {item.price} Tk</p>
      <p>Spice level: {item.spice} / 5</p>
      <Link to={`/items/${item.id}`} className="btn">View details</Link>
    </div>
  );
}

export default ItemCard;
