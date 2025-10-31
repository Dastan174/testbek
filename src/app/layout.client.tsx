"use client";
import { FC, ReactNode } from "react";
import { ReactQueryProvider } from "../providers/ReactQueryProvider";
interface ILayoutClientProps {
  children: ReactNode;
}

export const LayoutClient: FC<ILayoutClientProps> = ({ children }) => {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
};
