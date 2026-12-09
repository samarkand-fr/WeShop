import Container from "../Container";
import Link from "next/link";
import FooterList from "./FooterList";
import {
  MdFacebook,
  MdLocalShipping,
  MdLockOutline,
  MdSupportAgent,
  MdVerifiedUser,
} from "react-icons/md";
import {
  AiFillInstagram,
  AiFillTwitterCircle,
  AiFillYoutube,
} from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-[#E5E7EB] bg-white text-[#52525B]">
      {/* Bandeau de réassurance */}
      <div className="border-b border-[#E5E7EB] bg-[#F8F7F4]/80">
        <Container>
          <div className="grid grid-cols-1 gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#2D5A43]">
                <MdLocalShipping size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">
                  Expédition 24/48h
                </p>
                <p className="text-xs text-[#52525B]">
                  Livraison suivie en France &amp; Europe
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#2D5A43]">
                <MdVerifiedUser size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">
                  Garantie 2 à 5 ans
                </p>
                <p className="text-xs text-[#52525B]">
                  Matériaux durables &amp; testés
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#2D5A43]">
                <MdLockOutline size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">
                  Paiement sécurisé
                </p>
                <p className="text-xs text-[#52525B]">
                  Transactions chiffrées via Stripe
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4F0] text-[#2D5A43]">
                <MdSupportAgent size={21} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#18181B]">
                  Conseil ergonomique
                </p>
                <p className="text-xs text-[#52525B]">
                  Support dédié télétravail &amp; bureau
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 space-y-3">
            <Link
              href="/"
              className="inline-block text-xl font-bold tracking-tight text-[#18181B]"
            >
              WeShop<span className="text-[#2D5A43]">.</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
              Spécialiste de l&apos;aménagement ergonomique pour le télétravail
              et les bureaux modernes. Chaque accessoire est sélectionné pour
              préserver votre posture et votre confort visuel.
            </p>
          </div>

          <div className="lg:col-span-3">
            <FooterList>
              <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Catégories
              </h3>
              <Link
                href="/?category=Bras+d%27%C3%A9cran"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Bras d&apos;écran
              </Link>
              <Link
                href="/?category=Rehausseurs+laptop"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Rehausseurs laptop
              </Link>
              <Link
                href="/?category=Souris+verticales"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Souris verticales
              </Link>
              <Link
                href="/?category=Claviers+split"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Claviers split
              </Link>
              <Link
                href="/?category=Repose-poignets"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Repose-poignets
              </Link>
              <Link
                href="/?category=%C3%89clairage+de+bureau"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Éclairage de bureau
              </Link>
            </FooterList>
          </div>

          <div className="lg:col-span-3">
            <FooterList>
              <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                Service client
              </h3>
              <Link
                href="/contact"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Nous contacter
              </Link>
              <Link
                href="/livraison"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Livraison &amp; délais
              </Link>
              <Link
                href="/retours-garantie"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Retours &amp; garantie
              </Link>
              <Link
                href="/faq"
                className="text-sm text-[#52525B] transition hover:text-[#2D5A43]"
              >
                Questions fréquentes
              </Link>
            </FooterList>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#18181B]">
              Suivez-nous
            </h3>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                aria-label="Facebook"
                href="#"
                className="rounded-full border border-[#E5E7EB] p-2.5 text-[#52525B] transition hover:border-[#2D5A43] hover:text-[#2D5A43]"
              >
                <MdFacebook size={18} />
              </Link>
              <Link
                aria-label="Twitter"
                href="#"
                className="rounded-full border border-[#E5E7EB] p-2.5 text-[#52525B] transition hover:border-[#2D5A43] hover:text-[#2D5A43]"
              >
                <AiFillTwitterCircle size={18} />
              </Link>
              <Link
                aria-label="Instagram"
                href="#"
                className="rounded-full border border-[#E5E7EB] p-2.5 text-[#52525B] transition hover:border-[#2D5A43] hover:text-[#2D5A43]"
              >
                <AiFillInstagram size={18} />
              </Link>
              <Link
                aria-label="YouTube"
                href="#"
                className="rounded-full border border-[#E5E7EB] p-2.5 text-[#52525B] transition hover:border-[#2D5A43] hover:text-[#2D5A43]"
              >
                <AiFillYoutube size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#E5E7EB] py-6 text-xs text-[#52525B] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} WeShop Ergonomie. Tous droits réservés.
          </span>
          <span>Conçu pour un télétravail sain et durable.</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
