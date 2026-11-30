import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || '';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const fetchBook = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Book not found.');
        }

        const result = await response.json();
        const bookData = result?.data ?? result;
        setBook(bookData || null);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="status-message">Loading book details...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!book) return <p className="status-message">Book not found.</p>;

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">← Back to catalog</Link>

      <div className="detail-card">
        <span className="book-genre">{book.genre?.name || 'Uncategorized'}</span>
        <h1>{book.title}</h1>
        <p className="detail-author">Written by {book.author}</p>

        <div className="detail-information">
          <p><strong>ISBN:</strong> {book.isbn}</p>
          <p><strong>Published:</strong> {book.publishedYear}</p>
          <p><strong>Genre:</strong> {book.genre?.name || 'Uncategorized'}</p>
          <p><strong>Total copies:</strong> {book.totalCopies}</p>
        </div>
      </div>
    </main>
  );
}

export default BookDetail;