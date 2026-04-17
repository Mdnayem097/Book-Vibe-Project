import React from "react";
import { Link } from "react-router";

const Book = ({ book }) => {
  return (
    <Link to={`/BookDetails/${book.bookId}`}>
      <div className="card bg-base-100 shadow-sm p-8">
        <figure className="p-8">
          <img src={book.image} alt={book.bookName} className="rounded-xl h-80" />
        </figure>
        <div className="card-body">
            <div className="flex justify-between">
                {book.tags.map((tag, ind) => (<div key={ind} className="badge badge-soft badge-success">{tag}</div>))}
            </div>
          <h2 className="card-title">{book.bookName}</h2>
          <p className="text-[#424242]">{book.author}</p>
          <div className="card-actions justify-between mt-6">
            <div className="font-semibold">{book.category}</div>
            <div className="font-semibold">{book.rating} ☆</div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
