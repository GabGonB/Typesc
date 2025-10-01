import React from "react";
import { Book } from "../types/Book";

interface BookItemProps {
  book: Book;
  onDelete: (_id: string) => void;
  onToggleStatus?: (book: Book) => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  return (
    <div className="book-item" style={{ marginBottom: "10px" }}>
      <strong>{book.title}</strong> por {book.author} - Status: {book.status}
      <button onClick={() => onDelete(book._id!)} style={{ marginLeft: "10px" }}>Excluir</button>
      {onToggleStatus && (
        <button
          onClick={() => onToggleStatus(book)}
          style={{ marginLeft: "10px" }}
        >
          {book.status === "Lido" ? "Marcar como Não lido" : "Marcar como Lido"}
        </button>
      )}
    </div>
  );
};

export default BookItem;
