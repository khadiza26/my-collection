import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div>
      <h1>404 - Page not found</h1>
      <p>Sorry, this page does not exist.</p>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}

export default NotFound;
