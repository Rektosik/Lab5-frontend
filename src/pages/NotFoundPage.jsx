import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <div className="page">
      <h1>404</h1>
      <p>Такої сторінки не існує.</p>
      <Link to="/">На головну</Link>
    </div>
  );
}

export default NotFoundPage;