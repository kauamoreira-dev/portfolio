import { buildMetadata, RootDocument } from "@/lib/site";

export const metadata = buildMetadata("pt");

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="pt">{children}</RootDocument>;
}
