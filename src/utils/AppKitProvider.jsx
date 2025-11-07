/* eslint-disable react/prop-types */
import { createAppKit } from "@reown/appkit/react";

import { WagmiProvider } from "wagmi";
import {
  arbitrum,
  base,
  baseSepolia,
  celo,
  mainnet,
  optimism,
} from "@reown/appkit/networks";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";

// 0. Setup queryClient
const queryClient = new QueryClient();

// 1. Get projectId from https://dashboard.reown.com
const projectId = import.meta.env.VITE_APPKIT_PROJECT_ID;

// 2. Create a metadata object - optional
const metadata = {
  name: "Loozr",
  description: "Loozr AR Access Card minting experience",
  url: "https://loozr.io", // origin must match your domain & subdomain
  icons: ["https://loozr.io/icon.png"],
};

// 3. Set the networks
const networks = [baseSepolia, arbitrum, base, optimism, celo, mainnet];

// 4. Create Wagmi Adapter
const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: true,
});

// 5. Create modal
createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: {
    analytics: true, // Optional - defaults to your Cloud configuration
  },
});

export function AppKitProvider({ children }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
