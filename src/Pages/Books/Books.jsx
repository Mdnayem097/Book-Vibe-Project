import React, { useState } from "react";
import ReadBooks from "./ReadBooks";



const Books = () => {
  const [tab, setTab] = useState("read");
  return (
    <div className="w-10/12 m-auto">
      <p className="text-center my-5 text-2xl font-bold">Books</p>
      <button
        className="btn bg-[#23BE0A] m-auto flex justify-center text-white mt-5 mb-10"
        type=""
      >
        Short By
      </button>
      <div>
        <button onClick={() => setTab("read")} className="btn">
          Read Books
        </button>

        <button onClick={() => setTab("wishlist")} className="btn">
          Wishlist Books
        </button>
      </div>
      <div className="mt-5">
        {tab === "read" && <p className="text-center text-2xl font-bold">No Data</p>}
        {tab === "wishlist" && <p className="text-center text-2xl font-bold">No Data</p>}
      </div>
    </div>
  );
};

export default Books;
