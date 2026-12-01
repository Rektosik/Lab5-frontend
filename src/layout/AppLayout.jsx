import { NavLink, Outlet } from 'react-router';
import './AppLayout.css';

function navClass({ isActive }) {
  return isActive ? 'app-nav__link app-nav__link--active' : 'app-nav__link';
}

function AppLayout() {
  return (
    <div className="app-layout">
      <header className="app-header">
        <strong className="app-header__title">Світлофор</strong>
        <nav className="app-nav">
          <NavLink to="/" end className={navClass}>
            Головна
          </NavLink>
          <NavLink to="/traffic-light" className={navClass}>
            Світлофор
          </NavLink>
          <NavLink to="/stats" className={navClass}>
            Статистика
          </NavLink>
        </nav>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;