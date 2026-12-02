import { ru } from "@/content/ru";
import { pageMetadata, RootHtml } from "../shared";
import "../globals.css";

export const metadata = pageMetadata(ru);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootHtml lang="ru">{children}</RootHtml>;
}
