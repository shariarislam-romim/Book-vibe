import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Homepage from "../pages/homepage/Homepage";
import Books from "../pages/books/Books";
import Error from "../errorpage/Error";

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
    ],
    errorElement: <Error/>,
  },
])