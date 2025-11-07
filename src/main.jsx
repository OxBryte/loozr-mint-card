import { Buffer } from "buffer";
window.Buffer = Buffer;
import * as React from "react";
import ReactDOM from "react-dom";
import { ChakraProvider } from "@chakra-ui/react";
import "./index.css";
import App from "./App";
import theme from "./theme";
import "@near-wallet-selector/modal-ui-js/styles.css";
import { WalletSelectorContextProvider } from "./context/WalletSelectorContext";
import { AppKitProvider } from "./utils/AppKitProvider";

const rootElement = document.getElementById("root");

ReactDOM.createRoot(rootElement).render(
  <WalletSelectorContextProvider>
    <React.StrictMode>
      <AppKitProvider>
        <ChakraProvider theme={theme}>
          <App />
        </ChakraProvider>
      </AppKitProvider>
    </React.StrictMode>
  </WalletSelectorContextProvider>
);
