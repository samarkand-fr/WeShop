import Container from "../components/Container";
import Heading from "../components/Heading";
import Link from "next/link";

const faqs = [
  {
    q: "Comment vérifier si mon écran est compatible VESA ?",
    a: "Vérifiez l'espacement entre les 4 trous de fixation à l'arrière de votre moniteur : nos bras d'écran prennent en charge les standards 75×75 mm et 100×100 mm.",
  },
  {
    q: "Quelle charge maximale choisir pour un bras articulé ?",
    a: "Additionnez le poids de votre écran (sans son pied d'origine) et choisissez un bras dont la charge max en kg est supérieure d'au moins 1 à 2 kg.",
  },
  {
    q: "Pourquoi utiliser une souris verticale ou un clavier compact ?",
    a: "Une souris inclinée à 57° maintient l'avant-bras dans une position neutre, tandis qu'un clavier compact rapproche la souris de l'axe de l'épaule.",
  },
  {
    q: "Comment fonctionne la lampe de bureau asymétrique ?",
    a: "Son optique dirige la lumière uniquement sur le clavier et le bureau, sans projeter de reflet sur votre écran.",
  },
];

export default function FaqPage() {
  return (
    <main className="py-10">
      <Container>
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-card sm:p-10">
          <Heading title="Questions fréquentes" />
          <div className="divide-y divide-[#E5E7EB]">
            {faqs.map((item) => (
              <div key={item.q} className="py-4 first:pt-0 last:pb-0">
                <h2 className="text-sm font-semibold text-[#18181B]">
                  {item.q}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52525B]">
                  {item.a}
                </p>
              </div>
            ))}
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
