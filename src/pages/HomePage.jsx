import { Link } from 'react-router';

function HomePage() {
  return (
    <div className="page">
      <h1>Застосунок «Світлофор»</h1>
      <p>
        Керуйте світлофором вручну або запустіть автоматичний режим, а потім
        перегляньте статистику взаємодій.
      </p>
      <p>
        <Link to="/traffic-light">До світлофора</Link> ·{' '}
        <Link to="/stats">До статистики</Link>
      </p>
    </div>
  );
}

export default HomePage;