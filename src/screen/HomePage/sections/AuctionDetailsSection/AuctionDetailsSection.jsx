import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const AuctionDetailsSection = () => {
    const auctionCategories = [
        {
            title: "Car Auctions",
            backgroundImage: "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-7.svg",
            delay: "0ms",
        },
        {
            title: "Animal Auctions",
            backgroundImage: "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-8.svg",
            delay: "150ms",
        },
        {
            title: "Electronic Auctions",
            backgroundImage: "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-9.svg",
            delay: "300ms",
        },
        {
            title: "Exotic Clothing Auction",
            backgroundImage: "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-10.svg",
            delay: "450ms",
        },
    ];

    return (
        <section className="w-full px-4 py-4 mt-12 sm:mt-16 lg:mt-28">
            {/* Title */}
            <h2
                className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]
        font-semibold text-black text-xl sm:text-2xl md:text-[22px] leading-normal
        font-inter mb-6 sm:mb-8 text-center md:text-left"
            >
                Auction Categories
            </h2>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {auctionCategories.map((category, index) => (
                    <Card
                        key={index}
                        role="button"
                        tabIndex={0}
                        className={`translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${category.delay}]
              group cursor-pointer overflow-hidden border-0 shadow-none
              transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#d6482c]`}
                    >
                        <CardContent className="p-0 relative min-h-[200px] sm:min-h-[240px] md:min-h-[270px] h-auto">
                            {/* Background */}
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${category.backgroundImage})` }}
                            >
                                <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20
                  rounded-md backdrop-blur-sm bg-gradient-to-t from-black/50 to-transparent" />
                            </div>

                            {/* Title */}
                            <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 px-2 sm:px-4">
                                <h3 className="font-inter font-medium text-white text-lg sm:text-xl md:text-[22px] text-center">
                                    {category.title}
                                </h3>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
};
