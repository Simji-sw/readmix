interface BookListHeaderProps {
  title: string;
  description: string;
  count: number;
}

export default function BookListHeader({ title, description, count }: BookListHeaderProps) {
  return (
    <section className="mb-8 border-b border-[#EAE5DC] pb-6">
      <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#C16E43]">READMIX BOOKS</p>

      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>

      <p className="mt-3 text-sm text-[#88847C]">{description}</p>

      <p className="mt-6 text-sm">
        전체 <span className="font-bold">{count}</span>권
      </p>
    </section>
  );
}
