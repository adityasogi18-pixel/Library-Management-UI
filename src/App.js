import React, { useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Mathematics for Machine Learning", author: "Marc Peter Deisenroth, A. Aldo Faisal, & Cheng Soon Ong" },
    { id: 2, title: "Deep Learning with Python", author: "François Chollet" },
  ]);

  const [search, setSearch] = useState("");

  const addBook = (book) => {
    setBooks([...books, { ...book, id: Date.now() }]);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="main-heading">📚 Library Management UI</h1>

      <input
        type="text"
        placeholder="Search books..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <BookForm addBook={addBook} />
      <BookList books={filteredBooks} deleteBook={deleteBook} />
    </div>
  );
}

export default App;
