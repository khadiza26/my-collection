import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

function ItemDetail() {
  const { id } = useParams();

  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <h1>Item not found</h1>
        <p>There is no item with id "{id}".</p>
        <Link to="/items" className="btn">← Back to list</Link>
      </div>
    );
  }

  return (
    <div className="detail">
      <h1>{item.name}</h1>
      <p><strong>ID:</strong> {item.id}</p>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Price:</strong> {item.price} Tk</p>
      <p><strong>Spice level:</strong> {item.spice} / 5</p>
      <Link to="/items" className="btn">← Back to list</Link>
    </div>
  );
}

export default ItemDetail;
