import Link from "next/link";

interface NullDataProps {
  title: string;
}

const NullData: React.FC<NullDataProps> = ({ title }) => {
  return (
    <div className="flex min-h-[36vh] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-[#E5E7EB] bg-white px-6 py-12 text-center shadow-card">
      <p className="text-lg font-medium text-[#18181B] md:text-xl">{title}</p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-xl bg-[#2D5A43] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#234735]"
      >
        Réinitialiser les filtres
      </Link>
    </div>
  );
};

export default NullData;
