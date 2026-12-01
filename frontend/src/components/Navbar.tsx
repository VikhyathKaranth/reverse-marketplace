
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar page-wrap" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Reverse Marketplace home">
          <span className="brand-mark">R</span>
          <span>reverse<span className="brand-light">market</span></span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/listings">Explore</NavLink>
          <NavLink to="/my-listings">My Listings</NavLink>
          <NavLink to="/matches">Matches</NavLink>
          <NavLink to="/notifications">Notifications</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </div>

        <Link className="button button-small button-accent nav-action" to="/create-listing">
          <span aria-hidden="true">+</span> Post an offer
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
