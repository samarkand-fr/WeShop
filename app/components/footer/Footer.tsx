import Container from "../Container";
import Link from "next/link";
import FooterList from "./FooterList";
import { MdFacebook } from "react-icons/md";
import { AiFillTwitterCircle, AiFillInstagram, AiFillYoutube } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_1fr] lg:gap-12">
          <FooterList>
            <h3 className="mb-3 text-sm font-semibold text-white">Shop categories</h3>
            <Link href="#">Phones</Link>
            <Link href="#">Laptops</Link>
            <Link href="#">Watches</Link>
            <Link href="#">TVs</Link>
            <Link href="#">Accessories</Link>
          </FooterList>

          <FooterList>
            <h3 className="mb-3 text-sm font-semibold text-white">Customer care</h3>
            <Link href="#">Contact us</Link>
            <Link href="#">Shipping information</Link>
            <Link href="#">Returns & exchanges</Link>
            <Link href="#">FAQs</Link>
          </FooterList>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">A little about WeShop</h3>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              We bring useful technology and everyday essentials together in one simple shopping experience.
              Explore a considered selection of products, with a checkout designed to stay clear and secure.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-white">Follow along</h3>
            <div className="flex items-center gap-3">
              <Link aria-label="Facebook" href="#" className="rounded-full border border-slate-700 p-2 transition hover:border-pink-400 hover:text-pink-300"><MdFacebook size={19} /></Link>
              <Link aria-label="Twitter" href="#" className="rounded-full border border-slate-700 p-2 transition hover:border-pink-400 hover:text-pink-300"><AiFillTwitterCircle size={19} /></Link>
              <Link aria-label="Instagram" href="#" className="rounded-full border border-slate-700 p-2 transition hover:border-pink-400 hover:text-pink-300"><AiFillInstagram size={19} /></Link>
              <Link aria-label="YouTube" href="#" className="rounded-full border border-slate-700 p-2 transition hover:border-pink-400 hover:text-pink-300"><AiFillYoutube size={19} /></Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-slate-800 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} WeShop. All rights reserved.</span>
          <span>Made for simpler everyday shopping.</span>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
