import { PageShell, SectionHeader } from "@/components/layout/page-shell";
import { PredictionCard } from "@/components/prediction/prediction-card";
import { getMarkets } from "@/lib/data";

export const metadata = { title: "Predict · Grail-X" };

export default async function PredictPage() {
  const markets = await getMarkets();
  return (
    <PageShell>
      <SectionHeader
        eyebrow="Prediction Arena"
        title="Trade the outcome"
        description="Live markets on TCG drops, Rolex auctions, sports and pop culture. Prices flow with velocity; positions resolve through a secure oracle handshake."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {markets.map((m) => (
          <PredictionCard key={m.id} market={m} />
        ))}
      </div>
    </PageShell>
  );
}
