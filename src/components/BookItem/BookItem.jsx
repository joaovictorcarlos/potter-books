import './BookItem.css';

function extractYear(releaseDate) {
  if (!releaseDate) return 'Ano não informado';
  const parsed = new Date(releaseDate);
  if (!Number.isNaN(parsed.getFullYear())) {
    return parsed.getFullYear();
  }
  const match = String(releaseDate).match(/\d{4}/);
  return match ? match[0] : 'Ano não informado';
}

function BookItem({ book, isSelected, onSelectBook }) {
  const year = extractYear(book.releaseDate);

  return (
    <li className="book-item">
      <button
        type="button"
        className={`book-item-button ${isSelected ? 'selected' : ''}`}
        onClick={() => onSelectBook(book)}
      >
        <strong className="book-item-title">{book.title}</strong>
        <span className="book-item-year">{year}</span>
      </button>
    </li>
  );
}

export default BookItem;