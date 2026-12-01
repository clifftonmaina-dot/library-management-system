import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        My Library
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/space-booking">Book a Space</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

        <span className="reading-count">
          Reading List ({readingList.length})
        </span>
      </div>
    </nav>
  );
}

export default Navbar;