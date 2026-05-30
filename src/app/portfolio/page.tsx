import { PageShell, SectionHeader } from "@/components/layout/page-shell";
import { PortfolioDashboard } from "@/components/portfolio/portfolio-dashboard";
import { getPositions } from "@/lib/data";

export const metadata = { title: "Portfolio · Grail-X" };

export default async function PortfolioPage() {
  const positions = await getPositions();
  return (
    <PageShell>
      <SectionHeader
        eyebrow="Dashboard"
        title="Your fractional empire"
        description="Live ownership breakdown, waterfall revenue attribution and portfolio velocity — with a connection-health orb pulsing on your wallet status."
      />
      <PortfolioDashboard positions={positions} />
    </PageShell>
  );
}
