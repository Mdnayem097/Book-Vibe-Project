// import React, { use } from 'react';
import { useLoaderData, useParams } from "react-router";

const BookDetails = () => {
  const { bookId } = useParams();
  const books = useLoaderData();

  const expectedBook = books.find((book) => book.bookId === Number(bookId));
  return (
    <>
      <div className="grid grid-cols-2 w-10/12 m-auto">
        <div>
          <img className="rounded-2xl h-8/12" src={expectedBook.image} alt="Album" />
        </div>
        <div>
          <h2 className="card-title">{expectedBook.bookName}</h2>
          <p className="mb-8">By : {expectedBook.publisher}</p>
          <p className="font-bold text-xl">Review</p>
          <p className="text-[#3D3D3D]">{expectedBook.review}</p>
          <div className="flex mt-10">
            <div className="text-[#3D3D3D]">
              <p>Namber Of Paigs: </p>
              <p>Publisher: </p>
              <p>Year of Publishing: </p>
              <p>Rating: </p>
            </div>
            <div className="ml-8">
              <p className="text-xl font-semibold ml-5">
                {expectedBook.totalPages}
              </p>
              <p className="text-xl font-semibold ml-5">
                {expectedBook.author}
              </p>
              <p className="text-xl font-semibold ml-5">
                {expectedBook.yearOfPublishing}
              </p>
              <p className="text-xl font-semibold ml-5">
                {expectedBook.rating} ☆
              </p>
            </div>
          </div>
          <div className="flex mt-10 gap-5">
            <button className="btn">Read</button>
            <button className="btn bg-[#50B1C9] text-white">Wishlist</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BookDetails;
