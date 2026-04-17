import React from "react";
import HeroImg from "./hero_img.jpg";
import AllBooks from "./AllBooks";

const HomePages = () => {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 w-10/12 m-auto items-center">
        <div className="py-16 md:py-32 px-4 md:px-20 order-2 md:order-1">
          <p className="text-3xl md:text-5xl font-semibold">
            Books to freshen up your bookshelf
          </p>
          <button className="btn bg-[#23BE0A] mt-6 md:mt-10">
            <small>View The List</small>
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl order-1 md:order-2">
          <img
            src={HeroImg}
            className="rounded-2xl w-full object-cover my-10 md:my-20"
          />
        </div>
      </div>
      <AllBooks></AllBooks>
    </>
  );
};

export default HomePages;
