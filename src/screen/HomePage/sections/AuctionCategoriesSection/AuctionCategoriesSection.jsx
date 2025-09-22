import React from "react";

export const AuctionCategoriesSection = () => {
    const keyFeatures = [
        "Iconic Design: The 1985 model",
        "Off-Road Mastery: 4x4 capabilities",
    ];

    return (
        <section className="w-full relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex flex-col gap-3 sm:gap-4">
                {/* Heading */}
                <h2 className="font-inter font-bold text-[#d6482c] text-lg sm:text-xl md:text-2xl leading-snug sm:leading-7 md:leading-8">
                    Key Features
                </h2>

                {/* Features List */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    {keyFeatures.map((feature, index) => (
                        <React.Fragment key={index}>
                            <div className="font-inter font-normal text-white text-sm sm:text-base md:text-lg leading-snug sm:leading-7 md:leading-8">
                                {feature}
                            </div>
                            {index < keyFeatures.length - 1 && (
                                <div className="w-1.5 h-1.5 bg-white rounded-full" />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};
