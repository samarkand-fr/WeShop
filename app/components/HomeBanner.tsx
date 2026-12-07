import Image from "next/image";
import Link from "next/link";

const HomeBanner = () => {
  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#111827] shadow-[0_24px_70px_-35px_rgba(15,23,42,0.65)]">
      <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-pink-500/20 blur-3xl" />
      <div className="absolute -bottom-36 left-1/4 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="relative grid min-h-[420px] items-center gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1.05fr_0.95fr] md:px-14 lg:min-h-[470px] lg:px-16">
        <div className="z-10 max-w-xl text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-pink-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-pink-300" />
            The smarter way to shop
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Technology that
            <span className="block bg-gradient-to-r from-pink-300 to-rose-100 bg-clip-text text-transparent">
              moves you forward.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-300 md:mx-0 md:text-lg">
            Discover everyday essentials and the latest tech, thoughtfully selected for the way you live.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <Link
              href="#catalogue"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold text-slate-950 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-pink-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore collection
              <span aria-hidden="true" className="ml-2">→</span>
            </Link>
            <span className="text-xs font-medium text-slate-400">Curated picks. Everyday value.</span>
          </div>
        </div>

        <div className="relative mx-auto aspect-[5/4] w-full max-w-[520px]">
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-pink-400/25 to-indigo-400/20 blur-2xl" />
          <Image
            src="/image-banner.png"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 45vw"
            alt="Selection of modern technology products"
            className="relative z-10 object-contain drop-shadow-[0_28px_35px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;
