import type { ReactNode } from "react";
import { Document, pageMetadata, pageViewport } from "../components/document";

export const metadata = pageMetadata("en");
export const viewport = pageViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
