import React, { useState } from "react";
import Navbar from "./components/Navbar";
import SendInterface from "./components/SendInterface";
import HandleSearchInterface from "./components/HandleSearchInterface";
import LandingPage from "./components/LandingPage";
import ConnectWalletModal from "./components/ConnectWalletModal";
import ActivityDrawer from "./components/ActivityDrawer";
import type { User, View } from "./types";

const MOCK_USER: User = {
  handle: "alice",
  address: "0x123...abc",
  avatarUrl: "https://picsum.photos/200/200",
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>("LANDING");
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isActivityDrawerOpen, setIsActivityDrawerOpen] = useState(false);

  return (
    <div className="h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-white selection:bg-brand-200 flex flex-col relative overflow-hidden">
      {/* Enhanced Abstract Background Shapes with Re-entry Animation */}
      <div
        key={currentView}
        className="fixed inset-0 overflow-hidden pointer-events-none animate-in fade-in zoom-in-105 duration-1000"
      >
        <div
          className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-linear-to-br from-blue-400/30 to-purple-400/30 rounded-full blur-[100px] mix-blend-multiply animate-pulse"
          style={{ animationDuration: "4s" }}
        ></div>
        <div
          className="absolute top-[20%] right-[-20%] w-[60%] h-[60%] bg-linear-to-bl from-cyan-400/20 to-brand-500/20 rounded-full blur-[80px] mix-blend-multiply animate-pulse"
          style={{ animationDuration: "5s", animationDelay: "0.5s" }}
        ></div>
        <div
          className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-indigo-400/20 rounded-full blur-[100px] mix-blend-multiply animate-pulse"
          style={{ animationDuration: "6s", animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <Navbar
          user={MOCK_USER}
          currentView={currentView}
          onViewChange={setCurrentView}
          onConnectWallet={() => setIsWalletModalOpen(true)}
          onOpenActivity={() => setIsActivityDrawerOpen(true)}
        />

        <main className="flex-1 flex flex-col w-full relative overflow-hidden">
          {currentView === "LANDING" && (
            <LandingPage
              onLaunch={() => setCurrentView("SEND")}
              onClaim={() => setCurrentView("REGISTER")}
            />
          )}

          {currentView === "SEND" && (
            <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 px-4 sm:px-6 py-8 overflow-y-auto">
              {/* Hero Text */}
              <div className="text-center mb-10 max-w-2xl mx-auto shrink-0">
                <h1 className="text-4xl sm:text-6xl font-display font-bold text-brand-900 mb-6 tracking-tight leading-[1.1] drop-shadow-sm">
                  SEND CRYPTO,
                  <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-600 to-indigo-600">
                    PRIVATELY
                  </span>
                </h1>
                <p className="text-lg text-brand-900/60 font-medium leading-relaxed max-w-lg mx-auto">
                  Pay anyone using an{" "}
                  <span className="text-brand-600 font-bold bg-white/50 border border-white/60 px-1.5 py-0.5 rounded shadow-sm">
                    @handle
                  </span>{" "}
                  or wallet address. Silo handles chains, routing, and privacy
                  for you.
                </p>
              </div>

              {/* Main Interface */}
              <div className="w-full shrink-0">
                <SendInterface />
              </div>

              <footer className="py-6 text-center text-brand-900/40 text-sm font-medium mt-auto shrink-0">
                &copy; 2024 Silo Finance. Built with Privacy.
              </footer>
            </div>
          )}

          {currentView === "REGISTER" && (
            <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 px-4 sm:px-6 py-8 overflow-y-auto">
              <div className="text-center mb-10 max-w-2xl mx-auto shrink-0">
                <h1 className="text-4xl sm:text-5xl font-display font-bold text-brand-900 mb-4 tracking-tight drop-shadow-sm">
                  CLAIM YOUR
                  <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-600 to-indigo-600">
                    WEB3 IDENTITY
                  </span>
                </h1>
                <p className="text-lg text-brand-900/60 font-medium">
                  Search for your unique handle and secure it on the network.
                </p>
              </div>

              <div className="w-full shrink-0">
                <HandleSearchInterface
                  onConnectWallet={() => setIsWalletModalOpen(true)}
                />
              </div>

              <footer className="py-6 text-center text-brand-900/40 text-sm font-medium mt-auto shrink-0">
                &copy; 2024 Silo Finance. Built with Privacy.
              </footer>
            </div>
          )}
        </main>
      </div>

      {/* Global Modals */}
      <ConnectWalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
      />

      <ActivityDrawer
        isOpen={isActivityDrawerOpen}
        onClose={() => setIsActivityDrawerOpen(false)}
        user={MOCK_USER}
      />
    </div>
  );
};

export default App;
