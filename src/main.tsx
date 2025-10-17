import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BlockchainWrapper } from "../provider/blockchainWrapper.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BlockchainWrapper>
      <App />
    </BlockchainWrapper>
  </StrictMode>
);
