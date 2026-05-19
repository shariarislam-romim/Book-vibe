// import React from 'react';

import { useContext } from "react";
import { BookContext } from "../../context/BookProvider";
import BookCard from "../ui/BookCard";

const WishList = () => {

        const {stored,wishList} = useContext(BookContext)
      console.log(stored,wishList,"context of book")

    if (wishList.length === 0) {
        return <div className="h-[50vh] bg-gray-100 flex items-center justify-center">
            <h2 className="font-bold text-3xl">NO WISH LIST BOOK</h2>
        </div>
    }

      return (
          <div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {
                  wishList.map((book) => 
                      <BookCard key={book.bookId} book={book}></BookCard>)
              }
              </div>
          </div>
      );
};

export default WishList;