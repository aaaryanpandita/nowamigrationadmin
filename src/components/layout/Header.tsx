"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import React from "react";

const Header: React.FC = () => {
  return (
    <header className="border-b border-gray-800 bg-[#0A0A0A]/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0">
          {/* Left side (Title + Subtitle) */}
          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              Admin Dashboard
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">
              NOWA Migration
            </p>
          </div>

          {/* Right side (Wallet Button) */}
          <div className="flex justify-end sm:justify-end items-center">
            <ConnectButton
              showBalance={true}

            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
