"use client";
import "@rainbow-me/rainbowkit/styles.css";
import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import {
  bsc,
  bscTestnet,
} from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Fragment, ReactNode } from "react";

const queryClient = new QueryClient();

const config = getDefaultConfig({
  appName: "My RainbowKit App",
  projectId: "bd682e2457633b8755ee89d61169f2a3",
  chains: [bsc, bscTestnet],
  ssr: true,
});

interface BlockchainWrapperProps {
  children: ReactNode;
}

export const BlockchainWrapper: React.FC<BlockchainWrapperProps> = ({ children }) => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <Fragment>{children}</Fragment>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};
