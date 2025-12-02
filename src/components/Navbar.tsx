import React, { useState, useRef, useEffect } from "react";
import { MenuIcon, ChevronDown, CopyIcon, DisconnectIcon } from "./Icons";
import type { User, View } from "../types";

interface NavbarProps {
  user: User;
  currentView: View;
  onViewChange: (view: View) => void;
  onConnectWallet: () => void;
  onOpenActivity: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  user,
  currentView,
  onViewChange,
  onConnectWallet,
  onOpenActivity,
}) => {
  const isLanding = currentView === "LANDING";
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="w-full flex justify-between items-center py-6 px-6 md:px-12 z-50 relative">
      <div
        className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
        onClick={() => onViewChange("LANDING")}
      >
        {/* <LogoIcon className="w-10 h-10 text-brand-600 drop-shadow-md" /> */}
        <img
          src="/logo.png"
          alt="Silo"
          className="w-10 h-10 text-brand-600 drop-shadow-md"
        />
        <span className="font-display font-bold text-2xl tracking-tight text-brand-900 hidden sm:block">
          Silo
        </span>
      </div>

      {/* Navigation Tabs - Glassmorphism Refined */}
      {!isLanding && (
        <div className="absolute left-1/2 transform -translate-x-1/2 items-center bg-white/40 backdrop-blur-xl rounded-full p-1.5 border border-white/50 shadow-[0_4px_20px_0_rgba(0,0,0,0.05)] hidden md:flex ring-1 ring-white/30">
          <button
            onClick={() => onViewChange("SEND")}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
              currentView === "SEND"
                ? "bg-white shadow-sm text-brand-950"
                : "text-brand-900/60 hover:text-brand-900 hover:bg-white/30"
            }`}
          >
            Send
          </button>
          <button
            onClick={() => onViewChange("REGISTER")}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
              currentView === "REGISTER"
                ? "bg-white shadow-sm text-brand-950"
                : "text-brand-900/60 hover:text-brand-900 hover:bg-white/30"
            }`}
          >
            Register
          </button>
        </div>
      )}

      <div className="flex items-center gap-4">
        {isLanding ? (
          <button
            onClick={onConnectWallet}
            className="hidden sm:block px-6 py-2.5 bg-brand-600/90 backdrop-blur-sm text-white font-bold rounded-full hover:bg-brand-600 transition-all shadow-lg hover:shadow-brand-500/30 text-sm border border-brand-500/50"
          >
            Connect Wallet
          </button>
        ) : (
          <div className="relative" ref={dropdownRef}>
            {/* User Button */}
            <button
              onClick={() => setIsAccountOpen(!isAccountOpen)}
              className={`
                hidden sm:flex items-center gap-3 border rounded-full py-1.5 pl-1.5 pr-3 shadow-sm hover:bg-white/40 transition-all cursor-pointer ring-1 ring-white/20 group
                ${
                  isAccountOpen
                    ? "bg-brand-600 text-white border-brand-500"
                    : "bg-white/30 backdrop-blur-xl border-white/40 text-brand-900"
                }
              `}
            >
              <div className="relative">
                <img
                  src={user.avatarUrl}
                  alt={user.handle}
                  className="w-8 h-8 rounded-full border border-white/80 shadow-sm"
                />
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-black/5"></div>
              </div>
              <span
                className={`font-bold text-sm transition-colors ${
                  isAccountOpen
                    ? "text-white"
                    : "text-brand-900 group-hover:text-brand-700"
                }`}
              >
                Account #1
              </span>
              <ChevronDown
                className={`w-4 h-4 ml-1 transition-transform duration-200 ${
                  isAccountOpen ? "rotate-180 text-white" : "text-brand-500"
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isAccountOpen && (
              <div className="absolute top-full right-0 mt-3 w-[280px] bg-white rounded-2xl shadow-xl shadow-brand-900/10 border-2 border-brand-500 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-brand-900">
                      Account #1
                    </h3>
                    <ChevronDown className="w-5 h-5 text-brand-600 rotate-180" />
                  </div>

                  <p className="text-brand-600 font-medium text-sm mb-4 truncate">
                    {user.address}
                  </p>

                  <button className="w-full mb-4 py-2.5 rounded-xl bg-linear-to-r from-blue-600 to-cyan-400 text-white font-bold text-sm shadow-md shadow-blue-500/20 hover:opacity-90 transition-opacity">
                    View names you own
                  </button>

                  <div className="flex gap-3">
                    <button className="flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors group">
                      <CopyIcon className="w-5 h-5 text-gray-600 group-hover:text-brand-600 mb-0.5" />
                      <span className="text-xs font-bold text-gray-600 group-hover:text-brand-600">
                        Copy
                      </span>
                    </button>
                    <button className="flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-xl border border-gray-200 hover:bg-red-50 hover:border-red-100 transition-colors group">
                      <DisconnectIcon className="w-5 h-5 text-gray-600 group-hover:text-red-500 mb-0.5" />
                      <span className="text-xs font-bold text-gray-600 group-hover:text-red-500">
                        Disconnect
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <button
          onClick={onOpenActivity}
          className="p-2 rounded-full hover:bg-white/20 transition-colors text-brand-900"
        >
          <MenuIcon className="w-8 h-8 drop-shadow-sm" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
