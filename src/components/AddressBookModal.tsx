import React from "react";
import { CloseIcon, UserIcon, ArrowRight } from "./Icons";

interface Contact {
  handle: string;
  address: string;
  name: string;
}

const MOCK_CONTACTS: Contact[] = [
  { name: "Alice", handle: "alice", address: "0x127f...gs11" },
  { name: "Bob", handle: "bob", address: "0x882a...kd99" },
  { name: "Charlie", handle: "charlie", address: "0x334b...mq22" },
  { name: "David", handle: "david", address: "0x991c...pp44" },
  { name: "Eve", handle: "eve", address: "0x556e...zz11" },
];

interface AddressBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (handle: string) => void;
}

const AddressBookModal: React.FC<AddressBookModalProps> = ({
  isOpen,
  onClose,
  onSelect,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-900/20 backdrop-blur-sm transition-all animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-white/90 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-white/60 overflow-hidden animate-in zoom-in-95 duration-200 ring-1 ring-white/50">
        <div className="p-5 border-b border-gray-100/50 flex justify-between items-center">
          <h3 className="text-lg font-display font-bold text-brand-900">
            Address Book
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto p-2 scrollbar-hide">
          {MOCK_CONTACTS.map((contact, idx) => (
            <button
              key={idx}
              onClick={() => {
                onSelect(contact.handle);
                onClose();
              }}
              className="w-full flex items-center justify-between p-3 hover:bg-white/60 hover:shadow-sm rounded-2xl transition-all group border border-transparent hover:border-white/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-brand-100 to-brand-50 border border-white flex items-center justify-center text-brand-500 shadow-sm group-hover:scale-105 transition-transform">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-brand-900">
                    @{contact.handle}
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {contact.address}
                  </div>
                </div>
              </div>
              <div className="text-gray-300 group-hover:text-brand-500 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          ))}

          {MOCK_CONTACTS.length === 0 && (
            <div className="text-center py-8 text-gray-400 text-sm">
              No contacts found
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100/50 bg-white/40">
          <button className="w-full py-3 rounded-xl border border-dashed border-brand-300 text-brand-600 font-bold text-xs uppercase tracking-wider hover:bg-brand-50 transition-colors">
            + Add New Contact
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressBookModal;
