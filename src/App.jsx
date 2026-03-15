import { createBrowserRouter } from "react-router"
import { lazy, Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import RootLayout from "./components/RootLayout";
const Home = lazy(() => import("./pages/home/Home"));
const ProductList = lazy(() => import("./pages/products/ProductList"));


export default function App() {
  const router = createBrowserRouter([

    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "products",
          element: <ProductList />
        }
      ]
    }




  ]);
  return <Suspense fallback={<h1>Loading...</h1>}>
    <RouterProvider router={router} />
  </Suspense>


}
