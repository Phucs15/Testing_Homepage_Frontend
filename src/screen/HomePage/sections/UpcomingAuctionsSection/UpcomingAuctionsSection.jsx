import React from "react";
import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";

export const UpcomingAuctionsSection = () => {
    const navigationLinks = [
        { text: "Terms & Condition", href: "#" },
        { text: "Privacy Policy", href: "#" },
        { text: "Contact Us", href: "#" },
    ];

    const socialIcons = [
        {
            src: "https://c.animaapp.com/mfkwrxnikNfmdD/img/image-1.png",
            alt: "Social media icon 1",
        },
        {
            src: "https://c.animaapp.com/mfkwrxnikNfmdD/img/image-2.png",
            alt: "Social media icon 2",
        },
        {
            src: "https://c.animaapp.com/mfkwrxnikNfmdD/img/image-4.png",
            alt: "Social media icon 3",
        },
    ];

    return (
        <footer className="w-full py-6 px-4 sm:px-8 lg:px-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-6 lg:gap-12 w-full max-w-[1135px] mx-auto">

                {/* Logo Section */}
                <div className="flex-shrink-0">
                    <img
                        className="w-40 sm:w-52 lg:w-[254px] h-auto"
                        alt="Logo"
                        src="https://c.animaapp.com/mfkwrxnikNfmdD/img/logo-5-1.svg"
                    />
                </div>

                {/* Separator (hidden on mobile) */}
                <Separator orientation="vertical" className="hidden lg:block h-[126px] mx-8" />

                {/* Navigation Links */}
                <nav className="flex flex-wrap justify-center lg:justify-start items-center gap-4 sm:gap-6">
                    {navigationLinks.map((link, index) => (
                        <Button
                            key={index}
                            variant="ghost"
                            className="h-auto p-0 font-medium text-[#394149] text-base sm:text-lg [font-family:'Inter',Helvetica] hover:text-[#d6482c] transition-colors"
                        >
                            {link.text}
                        </Button>
                    ))}
                </nav>

                {/* Separator (hidden on mobile) */}
                <Separator orientation="vertical" className="hidden lg:block h-[126px] mx-8" />

                {/* Social Accounts Section */}
                <div className="flex flex-col items-center gap-3">
                    <h3 className="font-semibold text-[#d6482c] text-lg sm:text-xl text-center [font-family:'Inter',Helvetica]">
                        Social Accounts
                    </h3>
                    <div className="flex items-center gap-3.5">
                        {socialIcons.map((icon, index) => (
                            <Button
                                key={index}
                                variant="ghost"
                                size="icon"
                                className="w-8 h-8 sm:w-[38px] sm:h-[38px] p-0 rounded-md hover:scale-105 transition-transform"
                            >
                                <img
                                    className="w-full h-full rounded-md object-cover"
                                    alt={icon.alt}
                                    src={icon.src}
                                />
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
