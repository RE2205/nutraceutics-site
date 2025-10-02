import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/HomeNeo.jsx";       // <— usa HomeNeo (el diseño oscuro)
import Conzilia from "./pages/Conzilia.jsx";  // <— con Z
import "./index.css";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/conzilia", element: <Conzilia /> },

  // Placeholders de otras líneas (los llenamos luego)
  { path: "/vision",     element: <div className="p-10 text-xl">Visión — próximamente</div> },
  { path: "/metabolico", element: <div className="p-10 text-xl">Metabólico — próximamente</div> },
  { path: "/hepatico",   element: <div className="p-10 text-xl">Hepático — próximamente</div> },
  { path: "/mujer",      element: <div className="p-10 text-xl">Mujer — próximamente</div> },
  { path: "/animo",      element: <div className="p-10 text-xl">Ánimo — próximamente</div> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

