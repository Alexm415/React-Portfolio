import { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./assets/fonts.css";
import "./assets/card.css";
import App from "./App.jsx";

// Icon font is not needed for the first paint or LCP.
import("./assets/fa.css");
import Home from "./Pages/Home.jsx";

const Aboutme = lazy(() => import("./Pages/Aboutme.jsx"));
const Portfolio = lazy(() => import("./Pages/Portfolio.jsx"));
const Resume = lazy(() => import("./Pages/Resume.jsx"));
const Contact = lazy(() => import("./Pages/Contact.jsx"));

function withSuspense(element) {
  return <Suspense fallback={null}>{element}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "aboutme", element: withSuspense(<Aboutme />) },
      { path: "resume", element: withSuspense(<Resume />) },
      { path: "portfolio", element: withSuspense(<Portfolio />) },
      { path: "contact", element: withSuspense(<Contact />) },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
