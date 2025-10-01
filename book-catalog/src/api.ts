import axios from "axios";
import { Book } from "./types/Book";


const API_URL = "https://crudcrud.com/api/36857cf608314a7dab6a6d1910b0fa86";

export const getBooks = async () => {
  const response = await axios.get<Book[]>(API_URL);
  return response.data;
};

export const addBook = async (book: Book) => {
  const response = await axios.post<Book>(API_URL, book);
  return response.data;
};

export const deleteBook = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const updateBook = async (book: Book) => {
  if (!book._id) return;
  await axios.put(`${API_URL}/${book._id}`, book);
};
