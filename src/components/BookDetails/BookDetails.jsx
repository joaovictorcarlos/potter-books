import { useState } from 'react';
import './BookDetails.css';

function extractYear(releaseDate) {
  if (!releaseDate) return 'Ano não informado';
  const parsed = new Date(releaseDate);
  if (!Number.isNaN(parsed.getFullYear())) {
    return parsed.getFullYear();
  }
  const match = String(releaseDate).match(/\d{4}/);
  return match ? match[0] : 'Ano não informado';
}

function BookDetails({ book }) {
  const [failedCover, setFailedCover] = useState(null);

  if (!book) {
    return (
      <div className="book-details-empty">
        <p>Selecione um livro para visualizar os detalhes.</p>
      </div>
    );
  }

  const year = extractYear(book.releaseDate);
  const hasValidCover = Boolean(book.cover) && failedCover !== book.cover;

  return (
    <article className="book-card">
      <div className="book-cover-wrapper">
        {hasValidCover ? (
          <img
            src={book.cover}
            alt={`Capa do livro ${book.title}`}
            className="book-cover"
            onError={() => setFailedCover(book.cover)}
          />
        ) : (
          <div className="book-cover-fallback">
            <span>Capa indisponível</span>
          </div>
        )}
      </div>

      <div className="book-info">
        <h2>{book.title || 'Título não informado'}</h2>
        <p className="book-meta">
          <strong>Ano de publicação:</strong> {year}
        </p>
        <p className="book-meta">
          <strong>Número de páginas:</strong>{' '}
          {book.pages ? book.pages : 'Não informado'}
        </p>
        <p className="book-description">
          {book.description || 'Sem descrição disponível para este livro.'}
        </p>
      </div>
    </article>
  );
}

export default BookDetails;