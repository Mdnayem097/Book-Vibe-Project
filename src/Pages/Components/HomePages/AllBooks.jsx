import React, { use } from "react";
import Book from "./Book";

const booksPromis = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(booksPromis);
  return (
    <div className="my-12 w-10/12 m-auto">
      <h2 className="font-semibold text-3xl text-center">Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-3">
        {books.map((book, ind) => (
          <Book key={ind} book={book}></Book>
        ))}
      </div>
    </div>
  );
};

export default AllBooks;
