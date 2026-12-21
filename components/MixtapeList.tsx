import type { Mixtape } from "@/types/mixtape";
import MixtapeCard from "@/components/MixtapeCard";

interface Props {
  mixtapes: Mixtape[];
}

export default function MixtapeList({ mixtapes }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
      {mixtapes.map((mixtape) => (
        <MixtapeCard key={mixtape.id} mixtape={mixtape} />
      ))}
    </div>
  );
}
