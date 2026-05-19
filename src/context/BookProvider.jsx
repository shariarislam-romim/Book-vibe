import { createContext, useState } from "react";
import { toast } from "react-toastify";


export const BookContext =createContext();

const BookProvider = ({children}) => {
    const [stored,setStored] = useState([])
    const [wishList,setWishList] = useState([])

    const handleRead = (wantedBook)=>{
        // 1.store book id
        // 2.where to store-locally
        // 3. array or collection
        // 4.if the book already exist then show a alert or toast
        // 5.it not exist then add the book in the array or collection

        // console.log(wantedBook," book")

        const isExist = stored.find(book => book.bookId === wantedBook.bookId)

        if(isExist){
            toast.error("this book is already exist")
        }else{
            setStored([...stored,wantedBook])
            toast.success(`${wantedBook.bookName} is added to read list.`)
        }
    }

    const handleWish = (wantedBook)=>{

        const isExistInRead = stored.find((book)=>
            book.bookId === wantedBook.bookId);

        if(isExistInRead){
            toast.error("This book is already in read list");
            return;
        }

        const isExist = wishList.find(
            (book) => book.bookId === wantedBook.bookId);

        if (isExist){
            toast.error("This book is already exist")
        }else{
            setWishList([...wishList,wantedBook]);
            toast.success(`${wantedBook.bookName} is added to wish list`)
        }
    }

    const data = {
        stored,
        setStored,
        handleRead,
        wishList,
        setWishList,
        handleWish
    }
    return (
        <BookContext.Provider value={data}>
            {children}
        </BookContext.Provider>
    );
};

export default BookProvider;