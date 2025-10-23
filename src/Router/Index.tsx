import { createBrowserRouter } from "react-router";
import App from "../App";
import About from "../Pages/About";
import LoginPage from "../Pages/Login";
import Registration from "../Pages/Registration";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        element: <div>Home Page Coming Soon...</div>,
      },
      {
        path: "about",
        Component: About,
      },
    ],
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: Registration,
  },
]);
