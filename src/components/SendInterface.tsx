import React, { useState } from "react";
import { type Token, Step } from "../types";
import { ChevronDown, ScanIcon, CheckCircle, ArrowRight } from "./Icons";
import TokenSelectModal from "./TokenSelectModal";
import ReviewTransactionModal from "./ReviewTransactionModal";
import WalletNotification from "./WalletNotification";
import AddressBookModal from "./AddressBookModal";

const MOCK_TOKENS: Token[] = [
  {
    id: "sui",
    symbol: "SUI",
    name: "Sui",
    balance: 2540.5,
    price: 1.85,
    iconUrl: "https://cryptologos.cc/logos/sui-sui-logo.png?v=029",
  },
  {
    id: "usdc",
    symbol: "USDC",
    name: "USD Coin",
    balance: 120.0,
    price: 1.0,
    iconUrl: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png?v=029",
  },
  {
    id: "eth",
    symbol: "ETH",
    name: "Ethereum",
    balance: 0.45,
    price: 3200.0,
    iconUrl: "https://cryptologos.cc/logos/ethereum-eth-logo.png?v=029",
  },
];

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  delay: number;
  scale: number;
}

const ConfettiBurst = () => {
  const [particles] = useState<Particle[]>(() =>
    // Generate particles only once on mount
    Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 600, // Spread X
      y: (Math.random() - 0.5) * 600, // Spread Y
      color: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"][
        Math.floor(Math.random() * 5)
      ],
      delay: Math.random() * 0.2,
      scale: 0.5 + Math.random() * 0.5,
    }))
  );

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-visible z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute w-3 h-3 rounded-full opacity-0 animate-confetti"
          style={
            {
              "--tw-translate-x": `${p.x}px`,
              "--tw-translate-y": `${p.y}px`,
              backgroundColor: p.color,
              animationDelay: `${p.delay}s`,
              width: `${10 * p.scale}px`,
              height: `${10 * p.scale}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

const SendInterface: React.FC = () => {
  const [step, setStep] = useState<Step>(Step.INPUT);
  const [selectedToken, setSelectedToken] = useState<Token>(MOCK_TOKENS[0]);
  const [amount, setAmount] = useState<string>("");
  const [recipient, setRecipient] = useState<string>("");
  const [isTokenModalOpen, setIsTokenModalOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isWalletNotificationVisible, setIsWalletNotificationVisible] =
    useState(false);
  const [isAddressBookOpen, setIsAddressBookOpen] = useState(false);

  // Validate Amount Logic
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === "" || /^\d*\.?\d*$/.test(val)) {
      setAmount(val);
    }
  };

  const getUsdValue = () => {
    const num = parseFloat(amount);
    if (isNaN(num)) return 0;
    return num * selectedToken.price;
  };

  const handleReview = () => {
    setIsReviewOpen(true);
  };

  const handleConfirmReview = () => {
    setIsReviewOpen(false);
    // Simulate wallet popup delay
    setTimeout(() => {
      setIsWalletNotificationVisible(true);
    }, 300);
  };

  const handleWalletApprove = () => {
    setIsWalletNotificationVisible(false);
    // Transition to success after approval
    setStep(Step.SUCCESS);
  };

  const isFormValid = parseFloat(amount) > 0 && recipient.length > 2;

  if (step === Step.SUCCESS) {
    return (
      <div className="w-full max-w-[550px] mx-auto relative">
        <ConfettiBurst />

        <div className="relative bg-white/60 backdrop-blur-3xl rounded-[2.5rem] p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] border border-white/60 flex flex-col items-center justify-center text-center min-h-[400px] animate-in zoom-in-95 duration-500 ring-1 ring-white/30 z-10">
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-green-500/30 rounded-full blur-xl animate-pulse"></div>
            <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 border border-green-500/20 backdrop-blur-sm relative z-10 animate-bounce">
              <CheckCircle className="w-12 h-12 drop-shadow-sm" />
            </div>
          </div>

          <h2 className="text-4xl font-display font-bold text-brand-900 mb-3 drop-shadow-sm">
            Sent!
          </h2>
          <p className="text-brand-900/70 mb-8 max-w-[80%] text-lg">
            You successfully sent{" "}
            <span className="font-bold text-brand-800">
              {amount} {selectedToken.symbol}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-brand-900 bg-white/50 px-2 py-0.5 rounded shadow-sm border border-white/40">
              @{recipient}
            </span>
          </p>

          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={() => {
                setStep(Step.INPUT);
                setAmount("");
                setRecipient("");
              }}
              className="w-full py-4 rounded-2xl bg-brand-600 text-white font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-0.5"
            >
              Send Again
            </button>
            <button className="text-sm font-bold text-brand-600 hover:text-brand-800 transition-colors py-2">
              View on Explorer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[550px] mx-auto relative group">
      {/* Decorative Blur behind card - softened */}
      <div className="absolute -inset-0.5 bg-linear-to-r from-blue-300 to-indigo-300 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>

      {/* Main Glass Card */}
      <div className="relative bg-white/60 backdrop-blur-2xl rounded-[2.5rem] p-6 sm:p-10 shadow-[0_8px_40px_0_rgba(31,38,135,0.05)] border border-white/40 ring-1 ring-white/20">
        {/* Token Selection / Amount Input Section - Nested Glass */}
        <div className="bg-linear-to-br from-white/70 to-white/30 backdrop-blur-md rounded-3xl p-6 border border-white/50 mb-4 transition-colors hover:border-white/70 shadow-inner">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold tracking-wider text-brand-900/70 uppercase">
              You Send
            </span>
            <div className="flex flex-col items-end">
              <button
                onClick={() => setIsTokenModalOpen(true)}
                className="flex items-center gap-2 bg-white/80 backdrop-blur-sm pl-2 pr-3 py-1.5 rounded-full shadow-sm hover:shadow-md transition-all border border-white/60 hover:bg-white"
              >
                <img
                  src={selectedToken.iconUrl}
                  className="w-6 h-6 rounded-full"
                  alt="token"
                />
                <span className="font-bold text-gray-900">
                  {selectedToken.symbol}
                </span>
                <ChevronDown className="text-gray-600 w-4 h-4" />
              </button>
              <span className="text-xs text-brand-900/70 mt-1 font-medium">
                Balance: {selectedToken.balance}
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-1 relative">
            <input
              type="text"
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={handleAmountChange}
              className="w-full bg-transparent text-5xl sm:text-6xl font-display font-bold text-brand-900 placeholder-brand-900/20 outline-none drop-shadow-sm z-10 relative"
            />
          </div>
          <div className="mt-2 text-sm font-medium text-brand-900/60">
            ≈ $
            {getUsdValue().toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            USD
          </div>
        </div>

        {/* Recipient Section - Nested Glass - Increased Contrast */}
        <div className="bg-white/50 backdrop-blur-md rounded-3xl p-4 border border-white/50 mb-6 flex items-center gap-4 focus-within:ring-2 focus-within:ring-brand-500/20 focus-within:bg-white/70 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-full bg-white/80 border border-white/60 flex items-center justify-center shrink-0 text-brand-700 shadow-sm">
            <span className="text-xl font-bold text-brand-900/60">@</span>
          </div>
          <div className="flex-1">
            <label className="text-[10px] font-bold text-brand-900/60 uppercase tracking-wide block mb-0.5">
              Recipient
            </label>
            <input
              type="text"
              placeholder="handle or address"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full bg-transparent font-medium text-brand-900 placeholder-brand-900/40 outline-none text-lg"
            />
          </div>
          <button
            onClick={() => setIsAddressBookOpen(true)}
            className="p-2 text-brand-500 hover:text-brand-700 hover:bg-white/60 rounded-xl transition-colors"
          >
            <ScanIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Action Button */}
        <button
          onClick={handleReview}
          disabled={!isFormValid}
          className={`
            w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 transform
            ${
              isFormValid
                ? "bg-brand-600 hover:bg-brand-700 text-white shadow-xl shadow-brand-500/20 translate-y-0 backdrop-blur-sm"
                : "bg-gray-100/60 text-gray-400 cursor-not-allowed border border-white/30"
            }
          `}
        >
          {isFormValid ? "Review Transaction" : "Enter details"}
          {isFormValid && <ArrowRight />}
        </button>
      </div>

      <TokenSelectModal
        isOpen={isTokenModalOpen}
        onClose={() => setIsTokenModalOpen(false)}
        tokens={MOCK_TOKENS}
        onSelect={setSelectedToken}
      />

      <AddressBookModal
        isOpen={isAddressBookOpen}
        onClose={() => setIsAddressBookOpen(false)}
        onSelect={(handle) => setRecipient(handle)}
      />

      <ReviewTransactionModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onConfirm={handleConfirmReview}
        amount={amount}
        token={selectedToken}
        recipient={recipient}
      />

      <WalletNotification
        isVisible={isWalletNotificationVisible}
        onApprove={handleWalletApprove}
        onCancel={() => setIsWalletNotificationVisible(false)}
      />
    </div>
  );
};

export default SendInterface;
