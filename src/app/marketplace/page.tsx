import { PageShell, SectionHeader } from "@/components/layout/page-shell";
import { MarketplaceGrid } from "@/components/marketplace/marketplace-grid";
import { getAssets } from "@/lib/data";

export const metadata = { title: "Marketplace · Grail-X" };

export default async function MarketplacePage() {
  const assets = await getAssets();
  return (
    <PageShell>
      <SectionHeader
        eyebrow="Marketplace"
        title="Own fractions of legend"
        description="Graded TCG, grail watches and blue-chip art — vaulted, appraised and fractionalized on-chain. Tap any asset to open the Fractionalization Studio."
      />
      <MarketplaceGrid assets={assets} />
    </PageShell>
  );
}
