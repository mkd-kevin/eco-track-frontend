
import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div>
      <h2>Page not found</h2>

      <p>The page you are looking for does not exist.</p>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default NotFoundPage;
