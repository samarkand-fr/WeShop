
"use client";

import { useCallback, useState } from "react";
import { AiFillCaretDown } from "react-icons/ai";
import Avatar from "../Avatar";
import Link from "next/link";
import MenuItem from "./MenuItem";
import { signOut } from "next-auth/react";
import BackDrop from "./BackDrop";
import { SafeUser } from "@/types";

interface UserMenuProps {
  currentUser: SafeUser | null | undefined;
}

const UserMenu: React.FC<UserMenuProps> = ({ currentUser }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return (
    <>
      <div className="relative z-30">
        <button
          type="button"
          onClick={toggleOpen}
          className="flex flex-row items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-sm text-[#18181B] shadow-sm transition hover:border-[#2D5A43]/40 hover:shadow-soft cursor-pointer"
        >
          <Avatar src={currentUser?.image} />

          {currentUser?.name && (
            <span className="hidden sm:inline-block max-w-[120px] truncate text-sm font-medium text-[#18181B]">
              {currentUser.name}
            </span>
          )}

          <AiFillCaretDown
            size={12}
            className={`text-[#52525B] transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-12 w-[220px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-1.5 text-sm shadow-soft flex flex-col">
            {currentUser ? (
              <div className="flex flex-col gap-0.5">
                <div className="px-3 py-2 border-b border-[#E5E7EB] mb-1">
                  <p className="text-xs font-semibold text-[#18181B] truncate">
                    {currentUser.name}
                  </p>
                  <p className="text-[11px] text-[#52525B] truncate">
                    {currentUser.email}
                  </p>
                </div>

                {currentUser.role !== "ADMIN" && (
                  <Link href="/orders" className="rounded-xl overflow-hidden">
                    <MenuItem onClick={toggleOpen}>
                      Mes commandes
                    </MenuItem>
                  </Link>
                )}

                <div className="my-1 border-t border-[#E5E7EB]" />

                <div className="rounded-xl overflow-hidden text-red-600">
                  <MenuItem
                    onClick={async () => {
                            toggleOpen();
                            await signOut({
                            callbackUrl: "/",
                            redirect: true,
                  });
                      }}
                  >
                    Se déconnecter
                  </MenuItem>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-0.5">
                <Link href="/login" className="rounded-xl overflow-hidden">
                  <MenuItem onClick={toggleOpen}>
                    Se connecter
                  </MenuItem>
                </Link>

                <Link href="/register" className="rounded-xl overflow-hidden">
                  <MenuItem onClick={toggleOpen}>
                    Créer un compte
                  </MenuItem>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {isOpen && <BackDrop onClick={toggleOpen} />}
    </>
  );
};

export default UserMenu;
