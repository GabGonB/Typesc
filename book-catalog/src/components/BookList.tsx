
import React from "react";
import { Book } from "../App";

interface BookListProps {
  books: Book[];
  onDelete: (book: Book) => void;
  onToggleStatus: (book: Book) => void;
}

const BookList: React.FC<BookListProps> = ({
  books,
  onDelete,
  onToggleStatus,
}) => {
  if (books.length === 0) return <p>Nenhum livro cadastrado.</p>;

  return (
    <ul>
      {books.map((book) => (
        <li key={book._id} style={{ marginBottom: "10px" }}>
          <strong>{book.title}</strong> - {book.author} - {book.status}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => onToggleStatus(book)}
          >
            Trocar Status
          </button>
          <button
            style={{ marginLeft: "5px" }}
            onClick={() => onDelete(book)}
          >
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
};

export default BookList;
