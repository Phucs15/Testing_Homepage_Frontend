import React from "react";
import { Button } from "../../../../components/ui/button";

export const OnGoingAuctionsSection = ({ title, description }) => {
    return (
        <section className="w-full max-w-2xl relative px-4 md:px-0">
            <div className="w-full">
                <h1 className="font-normal text-transparent text-3xl sm:text-4xl md:text-6xl [font-family:'Inter',Helvetica] leading-snug sm:leading-[50px] md:leading-[60px]">
                    {title}
                </h1>
                <p className="mt-6 sm:mt-10 md:mt-[72px] text-base sm:text-xl md:text-2xl [font-family:'Inter',Helvetica] font-normal text-white leading-relaxed sm:leading-[30px] md:leading-[38px]">
                    {description}
                </p>
            </div>
            <div className="mt-8 sm:mt-12 md:mt-[104px] inline-flex items-center justify-center gap-3 shadow-elevation-8">
                <Button className="h-auto px-5 py-2 sm:px-6 sm:py-2.5 md:px-[18px] md:py-2.5 bg-[#d6482c] hover:bg-[#b83d29] rounded-[29px] font-medium text-white text-sm sm:text-base md:text-[17px] [font-family:'Inter',Helvetica] transition-colors">
                    Check Auctions
                </Button>
            </div>
        </section>
    );
};
