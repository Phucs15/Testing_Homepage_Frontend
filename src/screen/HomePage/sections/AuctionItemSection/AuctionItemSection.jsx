import React from "react";

export const AuctionItemSection = () => {
    return (
        <section className="w-full relative px-4 md:px-8 lg:px-12">
            <div className="relative w-full">
                {/* Title */}
                <h2 className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]
          w-full font-inter leading-tight md:leading-[51px]
          text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                    <span className="font-medium text-white">Classic 1985 Toyota</span>
                    <span className="font-semibold text-white">&nbsp;</span>
                    <span className="font-bold text-[#d6482c]">Land Cruiser.</span>
                </h2>

                {/* Description */}
                <p className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]
          w-full mt-3 md:mt-4 font-inter font-normal text-white
          text-base sm:text-lg md:text-xl lg:text-2xl
          leading-relaxed md:leading-[37px]">
                    This 1985 Toyota Land Cruiser is a testament to Toyota&#39;s legacy of
                    engineering excellence. Perfect for collectors, adventurers.
                </p>
            </div>
        </section>
    );
};
