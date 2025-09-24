import React from "react";
import { Separator } from "../../../components/ui/separator.jsx";

function VSeparator() {
    return <Separator orientation="vertical" className="hidden lg:block h-[126px] mx-8" />;
}

export default function Footer({
                                   links = [
                                       { text: "Terms & Conditions", href: "#" },
                                       { text: "Privacy Policy", href: "#" },
                                       { text: "Contact Us", href: "#" },
                                   ],
                                   socials = [
                                       {
                                           src: "https://c.animaapp.com/mfkwrxnikNfmdD/img/image-1.png",
                                           alt: "Facebook",
                                           href: "#",
                                       },
                                       {
                                           src: "https://c.animaapp.com/mfkwrxnikNfmdD/img/image-2.png",
                                           alt: "Twitter / X",
                                           href: "#",
                                       },
                                       {
                                           src: "https://c.animaapp.com/mfkwrxnikNfmdD/img/image-4.png",
                                           alt: "Instagram",
                                           href: "#",
                                       },
                                   ],
                               }) {
    const year = new Date().getFullYear();

    return (
        <footer className="w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-t border-gray-200">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-8 lg:px-16 py-4">
                <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-4 lg:gap-8">
                    {/* Logo */}
                    <a href="#" className="shrink-0" aria-label="Go to homepage">
                        <img
                            className="w-36 sm:w-44 lg:w-52 h-auto"
                            alt="Logo"
                            src="https://c.animaapp.com/mfkwrxnikNfmdD/img/logo-5-1.svg"
                        />
                    </a>

                    <VSeparator />

                    {/* Links */}
                    <nav aria-label="footer-nav" className="flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-5">
                        {links.map((l) => (
                            <a
                                key={l.text}
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                className="font-medium text-[#394149] text-sm sm:text-base hover:text-[#FF3B30] transition-colors"
                            >
                                {l.text}
                            </a>
                        ))}
                    </nav>

                    <VSeparator />

                    {/* Socials */}
                    <div className="flex flex-col items-center gap-2">
                        <h3 className="font-semibold text-[#FF3B30] text-base sm:text-lg text-center">
                            Social Accounts
                        </h3>
                        <div className="flex items-center gap-2.5">
                            {socials.map((s) => (
                                <a
                                    key={s.alt}
                                    href="#"
                                    onClick={(e) => e.preventDefault()}
                                    className="inline-flex rounded-md hover:scale-105 transition-transform"
                                    aria-label={s.alt}
                                    title={s.alt}
                                >
                                    <img
                                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-md object-cover"
                                        alt={s.alt}
                                        src={s.src}
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 text-center text-gray-500 text-xs sm:text-sm">
                    Copyright ©{year}. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
