import { Suspense } from "react";

interface MixDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function MixDetailPage({ params }: MixDetailPageProps) {
  return (
    <Suspense fallback={<p>Mixtape 로딩 중...</p>}>
      <MixDetailContent params={params} />
    </Suspense>
  );
}

async function MixDetailContent({ params }: MixDetailPageProps) {
  const { id } = await params;

  return (
    <main>
      <h1>Mixtape 상세 페이지</h1>
      <p>Mixtape ID: {id}</p>
    </main>
  );
}
