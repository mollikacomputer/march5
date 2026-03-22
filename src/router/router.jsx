import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Home from "../pages/Home/Home/Home";
import Contact from "../pages/Contact";
import About from "../pages/About";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../pages/Authentication/Login";
import Registration from "../pages/Authentication/Registration";

export const router = createBrowserRouter([
  {
    // no path on this parent route, just the component
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "contact", Component: Contact },
      { path: "about", Component: About },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Registration,
      },
    ],
  },
]);
