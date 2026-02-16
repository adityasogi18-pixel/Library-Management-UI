import React from "react";
import "./Book.css";

function BookItem({ book, deleteBook }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p>by {book.author}</p>
      <button onClick={() => deleteBook(book.id)}>Remove</button>
    </div>
  );
}

export default BookItem;
