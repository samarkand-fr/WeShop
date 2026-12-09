import Container from "../components/Container";
import Heading from "../components/Heading";
import Link from "next/link";

export default function RetoursGarantiePage() {
  return (
    <main className="py-10">
      <Container>
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-card sm:p-10">
          <Heading title="Retours & garantie" />
          <div className="space-y-4 text-sm leading-relaxed text-[#52525B]">
            <p>
              Testez votre matériel ergonomique en toute sérénité : vous
              disposez de <strong className="text-[#18181B]">30 jours</strong>{" "}
              après réception pour retourner un article qui ne correspondrait pas
              à votre poste de travail.
            </p>
            <p>
              Chaque produit bénéficie d&apos;une garantie fabricant de{" "}
              <strong className="text-[#18181B]">2 à 5 ans</strong> couvrant les
              vérins à gaz, mécanismes d&apos;inclinaison, composants électroniques et
              structures en aluminium.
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
