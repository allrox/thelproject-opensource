"use client";

import Link from "next/link";
import { menuItems } from "./menuData";
import { useState } from "react";
import { List, X } from "phosphor-react"; // ícone hambúrguer e ícone fechar

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const brand = "TheLProject";

  return (
    <div className="absolute top-0 left-0 w-full z-20">
      <div className="container">
        {/* botão hambúrguer só aparece no mobile */}
        <div className="flex justify-end px-6 mt-6 md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <X size={32} className="text-neutral-300" />
            ) : (
              <List size={32} className="text-neutral-300" />
            )}
          </button>
        </div>

        {/* menu desktop */}
        <ul className="hidden md:flex text-base flex-row justify-center gap-10 py-4 px-16 mt-12 bg-[var(--background)]/40 w-fit mx-auto radius-sm backdrop-blur-lg">
          {brand && (
            <p className="text-[var(--primary)] !font-bold whitespace-nowrap">
              {brand}
            </p>
          )}
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.url}
                className="text-[var(--text-foreground)] hover:text-[var(--primary)]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* menu mobile (aparece apenas se menuOpen for true) */}
        {menuOpen && (
          <ul className="md:hidden flex flex-col items-center gap-6 py-8 px-10 mt-4 bg-[var(--background)]/33 w-4/5 mx-auto radius-sm backdrop-blur-lg absolute left-1/2 transform -translate-x-1/2 z-30">
            {brand && (
              <p className="text-[var(--primary)] font-bold">{brand}</p>
            )}
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link
                  href={item.url}
                  className="text-lg text-white hover:text-[var(--primary)]"
                  onClick={() => setMenuOpen(false)} // fecha o menu ao clicar
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
