import React, { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./index.css";

export interface Book {
  _id: string;
  title: string;
  author: string;
  status: "Lido" | "Não lido";
}

const API_BASE = "https://crudcrud.com/api/36857cf608314a7dab6a6d1910b0fa86/books";

async function getBooks(): Promise<Book[]> {
  const res = await fetch(API_BASE);
  return res.json();
}

async function addBook(book: Omit<Book, "_id">): Promise<Book> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return res.json();
}

async function updateBook(book: Book): Promise<void> {
  const { _id, ...bookWithoutId } = book; 
  await fetch(`${API_BASE}/${_id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookWithoutId),
  });
}

async function deleteBook(book: Book): Promise<void> {
  await fetch(`${API_BASE}/${book._id}`, {
    method: "DELETE",
  });
}

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getBooks();
      setBooks(data);
    })();
  }, []);

  const handleAdd = async (title: string, author: string) => {
    const newBook: Omit<Book, "_id"> = { title, author, status: "Não lido" };
    const savedBook = await addBook(newBook);
    setBooks((prev) => [...prev, savedBook]);
  };

  const handleDelete = async (book: Book) => {
    if (!book._id) return;
    await deleteBook(book);
    setBooks((prev) => prev.filter((b) => b._id !== book._id));
  };

  const handleToggleStatus = async (book: Book) => {
    if (!book._id) return; 
    const updatedBook: Book = {
      ...book,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    };
    await updateBook(updatedBook);

    setBooks((prev: Book[]) =>
      prev.map((b: Book) => (b._id === book._id ? updatedBook : b))
    );
  };

  return (
    <div className="container">
      <h1>Catálogo de Livros</h1>
      <BookForm onAdd={handleAdd} />
      <BookList
        books={books}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
};

export default App;
