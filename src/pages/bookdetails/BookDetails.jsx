
import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../context/BookProvider";

// const booksPromise = fetch("/booksData.json").then((res) => res.json());

const BookDetails = () => {
    const {bookId} = useParams();
    // console.log(bookId,"Params")

    // const books = use(booksPromise)
    const books = useLoaderData();
    // console.log(books," All books")

    const wantedBook = books.find(book => book.bookId == bookId)
    // console.log(wantedBook)

const {handleRead,handleWish} = useContext(BookContext)
    return (
        <div className="grid grid-cols-2 bg-base-100 shadow-sm container mx-auto my-5">
  <figure className="flex items-center justify-center bg-gray-100 rounded-xl">
    <img
      src={wantedBook.image}
      alt={wantedBook.bookName} 
      className="h-100"/>
  </figure>
  <div className="card-body">
    <h2 className="card-title font-bold text-2xl">{wantedBook.bookName}</h2>
    <h4 className="text-lg font-medium">By : {wantedBook.author}</h4>
    <p className="border-y border-dashed border-gray-300 py-3 mt-2 text-lg">{wantedBook.category}</p>
    <p><span className="font-bold">Review : </span>{wantedBook.review}</p>
    <div className="flex items-center gap-4 border-b border-dashed border-gray-300 pb-5">
        <div className="font-bold">Tag</div>
         <div className="flex items-center gap-4">
                {wantedBook.tags.map((tag,index)=> (
                    <div key={index} className="badge badge-soft badge-success font-semibold">#
                     {tag}</div>
                    ))}
                </div>
    </div>
    <div className=" space-y-3">  
            <div className="flex justify-between items-center gap-2">
                <span>Number of Pages: </span> 
                <span>{wantedBook.totalPages} </span>
            </div>
            <div className="flex justify-between items-center gap-2">
                <span>Publisher </span> 
                <span>{wantedBook.publisher} </span>
            </div>
            <div className="flex justify-between items-center gap-2">
                <span> Year of Publishing </span> 
                <span> {wantedBook.yearOfPublishing}</span>
            </div>
            <div className="flex justify-between items-center gap-2">
                <span>Rating </span>
                 <span>{wantedBook.rating} </span>
            </div>
       <div className="flex items-center gap-2">
            <button 
            className="btn" 
            onClick={()=>handleRead(wantedBook)}>Read</button>
            <button 
            className="btn btn-primary"
            onClick={()=>handleWish(wantedBook)}
            >Wishlist</button>
       </div>
      
    </div>
  </div>
</div>
    );
};

export default BookDetails;