import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

function BookCard({ book }) {
  const { addBook, readingList } = useReadingList();

  const isAdded = readingList.some(
    (item) => item.id === book.id
  );

  return (
    <article className="book-card">
      <span className="book-genre">
        {book.genre?.name || 'Uncategorized'}
      </span>

      <Link to={`/books/${book.id}`} className="book-card-link">
        <h3>{book.title}</h3>

        <p className="book-author">By {book.author}</p>

        <p>{book.publishedYear}</p>

        <p>{book.totalCopies} copies available</p>

        <span className="view-details">View details →</span>
      </Link>

      <button
        type="button"
        className="reading-list-button"
        onClick={() => addBook(book)}
        disabled={isAdded}
      >
        {isAdded ? 'Added to Reading List' : 'Add to Reading List'}
      </button>
    </article>
  );
}

export default BookCard;