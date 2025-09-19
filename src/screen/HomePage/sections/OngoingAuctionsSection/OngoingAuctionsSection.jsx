import React from "react";
import { Button } from "../../../../components/ui/button";

export const OnGoingAuctionsSection = () => {
    return (
        <section className="w-full max-w-[583px] relative">
            <div className="w-full">
                <h1 className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] w-full max-w-[461px] [font-family:'Inter',Helvetica] font-normal text-transparent text-[46px] tracking-[0] leading-[60px]">
          <span className="font-semibold text-white">
            Accelerate, Elevate, and{" "}
          </span>
                    <span className="font-semibold text-[#d6482c]">Innovate!</span>
                </h1>

                <p className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] w-full max-w-[583px] mt-[72px] [font-family:'Inter',Helvetica] font-normal text-white text-2xl tracking-[0] leading-[38px]">
                    Bid on Dream Cars, Exotic Animals, and Cutting-Edge Electronics in Our
                    Unique Auctions!
                </p>
            </div>

            <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms] mt-[104px] inline-flex items-center justify-center gap-3 shadow-elevation-8">
                <Button className="h-auto inline-flex justify-center gap-2.5 px-[18px] py-2.5 bg-[#d6482c] hover:bg-[#b83d29] rounded-[29px] items-center [font-family:'Inter',Helvetica] font-medium text-white text-[17px] tracking-[0] leading-[normal]">
                    Check Auctions
                </Button>
            </div>
        </section>
    );
};
