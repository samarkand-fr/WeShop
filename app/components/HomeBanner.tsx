import Image from "next/image";
import Link from "next/link";

const HomeBanner = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EEF4F0] via-[#F8F7F4] to-[#FAF1EB] border border-[#E5E7EB] mb-10 shadow-soft">
      <div className="mx-auto px-6 py-12 md:px-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-5 text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2D5A43] border border-[#E5E7EB] shadow-sm">
            Workspace Ergonomique &amp; Bien-être
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#18181B] leading-[1.15]">
            Travaillez mieux,{" "}
            <span className="text-[#2D5A43]">sans tensions</span> au quotidien.
          </h1>

          <p className="text-base md:text-lg text-[#52525B] max-w-xl leading-relaxed">
            Bras articulés VESA, supports laptop en aluminium, souris verticales
            et éclairage asymétrique pensés pour préserver votre posture et
            booster votre concentration en télétravail.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="#catalogue"
              className="inline-flex items-center justify-center rounded-xl bg-[#2D5A43] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#234735]"
            >
              Découvrir la collection
            </Link>
            <div className="flex items-center gap-2 text-xs font-medium text-[#52525B]">
              <span className="h-2 w-2 rounded-full bg-[#C27849]" />
              Conçu pour le télétravail &amp; le bureau
            </div>
          </div>
        </div>

        <div className="md:col-span-5 relative h-56 sm:h-64 md:h-72 w-full rounded-2xl bg-white/70 border border-[#E5E7EB] p-6 flex items-center justify-center">
          <Image
            src="/banner-image.png"
            fill
            alt="Poste de travail ergonomique"
            className="object-contain p-4"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;
