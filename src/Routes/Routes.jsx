import { createBrowserRouter } from "react-router";
import HomePages from "../Pages/Components/HomePages/HomePages";
import MainLayout from "../assets/Layout/MainLayout";
import Books from "../Pages/Books/Books";
import BookDetails from "../Pages/BookDetails/BookDetails";
import ReadBooks from "../Pages/Books/ReadBooks";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        element: <HomePages></HomePages>
      },
      {
        path: "/Books",
        element: <Books></Books>
      },
      {
        path: "/BookDetails/:bookId",
        element: <BookDetails></BookDetails>,
        loader: () => fetch('../../public/booksData.json'),
      }
    ]
  },
]);