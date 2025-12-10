// src/web3/Web3Provider.jsx
import React from "react";
import { WagmiConfig, createConfig, http } from "wagmi";
import { mainnet } from "wagmi/chains";
import { ConnectKitProvider, getDefaultConfig } from "connectkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const config = createConfig(
  getDefaultConfig({
    chains: [mainnet],
    transports: {
      [mainnet.id]: http("https://eth-mainnet.g.alchemy.com/v2/5jVXYQiBzEE1j2NBJLxyG"), // replace with your Alchemy or Infura RPC
    },
    walletConnectProjectId: "a164602f51dca9fe4a592d01defa4898", // get from https://cloud.walletconnect.com
    appName: "Connect Wallet",
  })
);

export default function Web3Provider({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiConfig config={config}>
        <ConnectKitProvider>{children}</ConnectKitProvider>
      </WagmiConfig>
    </QueryClientProvider>
  );
}
