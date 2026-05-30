import { PageShell, SectionHeader } from "@/components/layout/page-shell";
import { MarketplaceGrid } from "@/components/marketplace/marketplace-grid";
import { getAssets } from "@/lib/data";

export const metadata = { title: "Fractionalize · Grail-X" };

export default async function FractionalizePage() {
  const assets = await getAssets();
  return (
    <PageShell>
      <SectionHeader
        eyebrow="Fractionalization Studio"
        title="Mint fractions of a legend"
        description="Pick a vaulted asset, set share supply, lock period and revenue share, then mint ERC-1155 fractions. Watch the tokens grow in real time and burst into the network on success."
      />
      <MarketplaceGrid assets={assets} />
    </PageShell>
  );
}
