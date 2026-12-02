import { en } from "@/content/en";
import { pageMetadata, RootHtml } from "../shared";
import "../globals.css";

export const metadata = pageMetadata(en);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
