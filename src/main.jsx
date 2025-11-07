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
import { AppkitProvider } from "@reown/appkit";
import {
  base,
  baseSepolia,
  celo,
  mainnet,
  optimism,
  arbitrum,
} from "viem/chains";

const rootElement = document.getElementById("root");

ReactDOM.createRoot(rootElement).render(
  <WalletSelectorContextProvider>
    <React.StrictMode>
      <AppkitProvider
        network={[baseSepolia, celo, mainnet, base, optimism, arbitrum]}
        projectId={import.meta.env.VITE_APPKIT_PROJECT_ID}
      >
        <ChakraProvider theme={theme}>
          <App />
        </ChakraProvider>
      </AppkitProvider>
    </React.StrictMode>
  </WalletSelectorContextProvider>
);
