// src/pages/NotFound.jsx
import { Link } from "react-router";

function NotFound() {
  return (
    <section>
      <h2>404 - Page Not Found</h2>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="btn">Go Back Home</Link>
    </section>
  );
}

export default NotFound;