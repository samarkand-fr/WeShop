import Link from "next/link";
import Container from "../Container";
import CartCount from "./CartCount";
import UserMenu from "./UserMenu";
import getCurrentUser from "@/actions/getCurrentUser";
import Categories from "./Categories";
import SearchBar from "./SearchBar";

const Navbar = async () => {
  const currentUser = await getCurrentUser();

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#E5E7EB] bg-white/95 shadow-soft backdrop-blur-xl">
      <div className="hidden border-b border-[#E5E7EB] bg-[#2D5A43] py-1.5 text-center text-[11px] font-medium tracking-wide text-[#F8F7F4] sm:block">
        Accessoires ergonomiques pour un télétravail sain &amp; durable.
      </div>
      <div className="py-3 sm:py-4">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              aria-label="Accueil WeShop"
              className="text-2xl font-bold tracking-tight text-[#18181B] transition hover:text-[#2D5A43] sm:text-3xl"
            >
              WeShop<span className="text-[#2D5A43]">.</span>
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
