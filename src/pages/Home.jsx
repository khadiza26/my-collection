import { Link } from "react-router-dom";
import { items } from "../data/items.js";

function Home() {
  return (
    <div>
      <h1>Welcome to My Collection</h1>
      <p>This website shows my favourite foods of Chittagong.</p>
      <p className="big">I have {items.length} items in my collection.</p>
      <Link to="/items" className="btn">Browse the collection</Link>
    </div>
  );
}

export default Home;
