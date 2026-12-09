import Container from "../components/Container";
import Heading from "../components/Heading";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="py-10">
      <Container>
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-card sm:p-10">
          <Heading title="Nous contacter" />
          <p className="text-sm leading-relaxed text-[#52525B]">
            Besoin d&apos;un conseil pour choisir un bras d&apos;écran compatible VESA,
            calculer la charge supportée ou équiper votre entreprise en
            télétravail ? Notre équipe vous répond sous 24h ouvrées.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-5">
              <h2 className="text-sm font-semibold text-[#18181B]">
                Support client &amp; commandes
              </h2>
              <p className="mt-1 text-sm text-[#2D5A43] font-medium">
                support@weshop-ergo.fr
              </p>
              <p className="mt-2 text-xs text-[#52525B]">
                Du lundi au vendredi, de 9h à 18h.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F7F4] p-5">
              <h2 className="text-sm font-semibold text-[#18181B]">
                Devis entreprises &amp; B2B
              </h2>
              <p className="mt-1 text-sm text-[#2D5A43] font-medium">
                b2b@weshop-ergo.fr
              </p>
              <p className="mt-2 text-xs text-[#52525B]">
                Équipement complet de postes de télétravail.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-[#2D5A43] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#234735]"
            >
              Retour au catalogue
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
