import React from "react";

export const HeroSection = () => {
    const highlights = [
        "Well Maintained",
        "Low Mileage",
        "Detailed Documentation",
    ];

    return (
        <section className="w-full max-w-[567px] translate-y-[-1rem] animate-fade-in opacity-0">
            <header className="mb-6">
                <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#d6482c] text-xl tracking-[0] leading-[51px] whitespace-nowrap translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    Auction Highlights
                </h2>
            </header>

            <div className="flex flex-wrap items-center gap-x-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                {highlights.map((highlight, index) => (
                    <React.Fragment key={highlight}>
                        {index > 0 && (
                            <div className="w-[7px] h-1.5 bg-white rounded-[22px] -rotate-90 flex-shrink-0" />
                        )}
                        <span className="[font-family:'Inter',Helvetica] font-normal text-white text-lg tracking-[0] leading-[51px] whitespace-nowrap">
              {highlight}
            </span>
                    </React.Fragment>
                ))}
            </div>
        </section>
    );
};
