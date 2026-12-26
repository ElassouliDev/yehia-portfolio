import type { ReactNode } from "react";
import { Document, pageMetadata, pageViewport } from "../../components/document";

export const metadata = pageMetadata("ar");
export const viewport = pageViewport;

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return <Document locale="ar">{children}</Document>;
}
