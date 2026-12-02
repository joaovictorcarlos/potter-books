import { useState } from 'react';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(
        'https://potterapi-fedeperin.vercel.app/en/books'
      );

      if (!response.ok) {
        throw new Error('Não foi possível consultar os livros.');
      }

      const data = await response.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.message || 'Ocorreu um erro ao conectar com o servidor.'
      );
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Catálogo de Livros Harry Potter</h1>
        <button
          type="button"
          className="fetch-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          Buscar Livros
        </button>
      </header>

      {loading && (
        <p className="status-message loading" role="status">
          Carregando livros...
        </p>
      )}

      {error && (
        <p className="status-message error" role="alert">
          {error}
        </p>
      )}

      <main className="content-grid">
        <section className="list-section" aria-label="Lista de livros">
          <h2>Livros</h2>
          <BookList
            books={books}
            selectedBook={selectedBook}
            onSelectBook={setSelectedBook}
            searched={searched}
          />
        </section>

        <section className="details-section" aria-label="Detalhes do livro">
          <h2>Detalhes</h2>
          <BookDetails book={selectedBook} />
        </section>
      </main>
    </div>
  );
}

export default App;