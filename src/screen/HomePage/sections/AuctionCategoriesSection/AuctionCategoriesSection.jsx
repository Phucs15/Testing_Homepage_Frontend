import React from "react";

export const AuctionCategoriesSection = () => {
    const keyFeatures = [
        "Iconic Design: The 1985 model",
        "Off-Road Mastery: 4x4 capabilities",
    ];

    return (
        <section className="w-full relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex flex-col gap-4">
                <h2 className="[font-family:'Inter',Helvetica] font-bold text-[#d6482c] text-xl tracking-[0] leading-[51px] whitespace-nowrap">
                    Key Features
                </h2>

                <div className="flex items-center gap-4">
                    {keyFeatures.map((feature, index) => (
                        <React.Fragment key={index}>
                            <div className="[font-family:'Inter',Helvetica] font-normal text-white text-lg tracking-[0] leading-[51px] whitespace-nowrap">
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
