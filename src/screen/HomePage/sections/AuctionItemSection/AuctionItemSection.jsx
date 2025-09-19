import React from "react";

export const AuctionItemSection = () => {
    return (
        <section className="w-full relative">
            <div className="relative w-full">
                <h1 className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] w-full [font-family:'Inter',Helvetica] font-normal text-transparent text-[32px] tracking-[0] leading-[51px]">
                    <span className="font-medium text-white">Classic 1985 Toyota</span>
                    <span className="font-semibold text-white">&nbsp;</span>
                    <span className="font-bold text-[#d6482c]">Land Cruiser.</span>
                </h1>

                <p className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] w-full mt-4 [font-family:'Inter',Helvetica] font-normal text-white text-[22px] tracking-[0] leading-[37px]">
                    This 1985 Toyota Land Cruiser is a testament to Toyota&#39;s legacy of
                    engineering excellence. Perfect for collectors, adventurers.
                </p>
            </div>
        </section>
    );
};
