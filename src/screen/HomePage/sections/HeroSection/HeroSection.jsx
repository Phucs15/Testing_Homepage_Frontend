import React from "react";

export const HeroSection = () => {
    const highlights = ["Well Maintained", "Low Mileage", "Detailed Documentation"];

    return (
        <section className="w-full max-w-2xl px-4 md:px-0 mx-auto translate-y-[-1rem] animate-fade-in opacity-0">
            <header className="mb-4 md:mb-6">
                <h2 className="font-inter font-bold text-[#d6482c] text-lg md:text-xl leading-snug md:leading-relaxed translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    Auction Highlights
                </h2>
            </header>

            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                {highlights.map((highlight, index) => (
                    <React.Fragment key={highlight}>
                        {index > 0 && (
                            <li className="w-[6px] h-[6px] bg-white rounded-full flex-shrink-0" />
                        )}
                        <li className="font-inter font-normal text-sm md:text-lg text-white leading-snug md:leading-relaxed whitespace-normal">
                            {highlight}
                        </li>
                    </React.Fragment>
                ))}
            </ul>
        </section>
    );
};
