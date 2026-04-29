import { Link } from "react-router-dom";
export default function Menu() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <a className="navbar-brand" href="#">
        Navbar
      </a>
      <button
        className="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item active">
            <Link className="nav-link" to="/">
              Acceuil
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/question3">
              question 3
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/question4">
              question 4
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/question5">
              question 5
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/question6">
              question 6
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/question7">
              question 7
            </Link>
          </li>
         
        </ul>
      </div>
    </nav>
  );
}
