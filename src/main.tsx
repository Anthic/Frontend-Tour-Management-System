import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router";
import { router } from "./Router/Index";
import { ThemeProvider } from "./Providers/Theme.Providers";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme" >
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>
);
