
import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div>
      <header>
        <h1>EcoTrack</h1>

        <nav>
          <NavLink to="/">Home</NavLink>
          {" | "}
          <NavLink to="/residents">Residents</NavLink>
          {" | "}
          <NavLink to="/collectors">Collectors</NavLink>
          {" | "}
          <NavLink to="/waste-types">Waste types</NavLink>
          {" | "}
          <NavLink to="/collection-areas">Collection areas</NavLink>
          {" | "}
          <NavLink to="/collection-requests">
            Collection requests
          </NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
