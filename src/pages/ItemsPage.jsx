import { useState } from "react";
import ItemCard from "../components/ItemCard.jsx";
import { items } from "../data/items.js";

function ItemsPage() {
  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>All Items</h1>

      <input
        type="text"
        className="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p className="count">
        Showing {filteredItems.length} of {items.length}
      </p>

      {filteredItems.length === 0 ? (
        <p className="empty">Nothing found. Try another name.</p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ItemsPage;
