import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Homepage from "../pages/homepage/Homepage";
import Books from "../pages/books/Books";
import Error from "../errorpage/Error";
import BookDetails from "../pages/bookdetails/BookDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children:[
      {
        index: true,
        element: <Homepage/>,
      },
      {
        path: "/books",
        element: <Books/>,
      },
      {
        path: "/bookDetails/:bookId",
        Component: BookDetails,
        loader: ()=> fetch('/booksData.json')
      }
    ],
    errorElement: <Error/>,
  },
])