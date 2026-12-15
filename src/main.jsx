import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { About } from "./Components/About/About.jsx";
import { Expriences } from "./Components/Expriences/Expriences.jsx";
import { Gallery } from "./Components/Gallery/Gallery.jsx";
import { Visit } from "./Components/Visit/Visit.jsx";
import { Landing } from "./Components/Landing/Landing.jsx";

import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "Landing", element: <Landing /> },
      { path: "/About", element: <About /> },
      { path: "/Experiences", element: <Expriences /> },
      { path: "/Gallery", element: <Gallery /> },
      { path: "/Visit", element: <Visit /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
