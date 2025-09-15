import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "animate.css";
import App from "./App.jsx";
import "remixicon/fonts/remixicon.css";
import PreLoader from "./components/PreLoader.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import { DarkModeProvider } from "./utils/context/DarkModeContext.jsx";
AOS.init();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PreLoader />
    <DarkModeProvider>
      <App />
    </DarkModeProvider>
  </StrictMode>
);
