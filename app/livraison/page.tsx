import Container from "../components/Container";
import Heading from "../components/Heading";
import Link from "next/link";

export default function LivraisonPage() {
  return (
    <main className="py-10">
      <Container>
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-card sm:p-10">
          <Heading title="Livraison & délais" />
          <div className="space-y-4 text-sm leading-relaxed text-[#52525B]">
            <p>
              Toutes les commandes passées avant 14h (jours ouvrés) pour des
              articles en stock sont préparées et expédiées le jour même.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-5">
                <h2 className="font-semibold text-[#18181B]">
                  France métropolitaine
                </h2>
                <p className="mt-1 text-xs">
                  Livraison standard suivie sous 24 à 48h ouvrées.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-5">
                <h2 className="font-semibold text-[#18181B]">
                  Belgique, Suisse &amp; Luxembourg
                </h2>
                <p className="mt-1 text-xs">
                  Livraison suivie sous 2 à 4 jours ouvrés.
                </p>
              </div>
            </div>
            <p>
              Vous pouvez suivre l&apos;avancement de votre expédition à tout
              moment depuis la page <strong className="text-[#18181B]">Mes commandes</strong>.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-[#2D5A43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#234735]"
          >
            Retour au catalogue
          </Link>
        </div>
      </Container>
    </main>
  );
}
