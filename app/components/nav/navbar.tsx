import Link from "next/link";
import Container from "../Container";
import { Redressed } from "next/font/google";
import CartCount from "./CartCount";
import UserMenu from "./UserMenu";
import getCurrentUser from "@/actions/getCurrentUser";
import Categories from "./Categories";
import SearchBar from "./SearchBar";

const redressed = Redressed({ subsets: ["latin"], weight: ["400"] });

const Navbar = async () => {
  const currentUser = await getCurrentUser();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 bg-white/95 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.35)] backdrop-blur-xl">
      <div className="hidden border-b border-slate-100 bg-slate-950 text-center text-[11px] font-medium tracking-wide text-slate-200 sm:block">
        Thoughtful tech. Better everyday essentials.
      </div>
      <div className="py-3 sm:py-4">
        <Container>
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              aria-label="WeShop home"
              className={`${redressed.className} text-3xl font-bold tracking-tight text-slate-950 transition hover:text-pink-600 sm:text-4xl`}
            >
              WeShop<span className="text-pink-500">.</span>
            </Link>
            <div className="hidden min-w-0 flex-1 justify-center px-8 md:flex">
              <SearchBar />
            </div>
            <div className="flex shrink-0 items-center gap-4 sm:gap-6">
              <CartCount />
              <UserMenu currentUser={currentUser} />
            </div>
          </div>
          <div className="mt-3 md:hidden">
            <SearchBar />
          </div>
        </Container>
      </div>
      <div className="border-t border-slate-100 bg-white">
        <Categories />
      </div>
    </header>
  );
};

export default Navbar;
