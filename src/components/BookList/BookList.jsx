import BookItem from '../BookItem/BookItem';
import './BookList.css';

function BookList({ books, selectedBook, onSelectBook, searched }) {
  if (!searched) {
    return (
      <p className="list-placeholder">
        Clique em <strong>Buscar Livros</strong> para carregar o catálogo.
      </p>
    );
  }

  if (books.length === 0) {
    return <p className="list-placeholder">Nenhum livro encontrado.</p>;
  }

  return (
    <ul className="book-list">
      {books.map((book, index) => {
        const key = book.number ?? book.title ?? index;
        const isSelected =
          selectedBook &&
          (selectedBook.number ?? selectedBook.title) ===
            (book.number ?? book.title);

        return (
          <BookItem
            key={key}
            book={book}
            isSelected={Boolean(isSelected)}
            onSelectBook={onSelectBook}
          />
        );
      })}
    </ul>
  );
}

export default BookList;