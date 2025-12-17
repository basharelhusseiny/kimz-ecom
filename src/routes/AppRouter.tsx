import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "@/layout/root/RootLayout";
import Home from "@/pages/Home";
import Categories from "@/pages/Categories";
import Products from "@/pages/Products";
import AboutUs from "@/pages/AboutUs";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Error from "@/pages/Error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "/products/:prefix",
        loader: ({ params }) => {
          if (
            typeof params.prefix !== "string" ||
            /^\d+$/.test(params.prefix)
          ) {
            throw new Response("Invalid prefix", {
              statusText: "Invalid prefix",
              status: 400,
            });
          }
          return true;
        },
        element: <Products />,
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
