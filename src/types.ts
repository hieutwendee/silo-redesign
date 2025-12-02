import React from "react";

export interface Token {
  id: string;
  symbol: string;
  name: string;
  balance: number;
  price: number; // USD price
  iconUrl: string;
}

export interface User {
  handle: string;
  address: string;
  avatarUrl: string;
}

export const Step = {
  INPUT: "INPUT",
  CONFIRM: "CONFIRM",
  SUCCESS: "SUCCESS",
} as const;

export type Step = (typeof Step)[keyof typeof Step];

export type View = "LANDING" | "SEND" | "REGISTER";

export interface Transaction {
  id: string;
  type: "CONFIRMED" | "SENT" | "RECEIVED";
  title: string;
  subtitle: string;
  amount?: string;
  tokenSymbol?: string;
  date: string;
  icon?: React.ReactNode;
}

