import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <span className="book-genre">
        {book.genre?.name || 'Uncategorized'}
      </span>

      <h3>{book.title}</h3>

      <p className="book-author">By {book.author}</p>

      <p>{book.publishedYear}</p>

      <p>{book.totalCopies} copies available</p>

      <span className="view-details">View details →</span>
    </Link>
  );
}

export default BookCard;