import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

export const AuctionDetailsSection = () => {
    const auctionCategories = [
        {
            title: "Car Auctions",
            backgroundImage:
                "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-7.svg",
            delay: "0ms",
        },
        {
            title: "Animal Auctions",
            backgroundImage:
                "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-8.svg",
            delay: "200ms",
        },
        {
            title: "Electronic Auctions",
            backgroundImage:
                "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-9.svg",
            delay: "400ms",
        },
        {
            title: "Exotic Clothing Auction",
            backgroundImage:
                "https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-10.svg",
            delay: "600ms",
        },
    ];

    return (
        <section className="w-full px-4 py-8">
            <h2 className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] font-semibold text-black text-[22px] leading-normal [font-family:'Inter',Helvetica] tracking-[0] mb-8">
                Auction Categories
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {auctionCategories.map((category, index) => (
                    <Card
                        key={index}
                        className={`translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:${category.delay}] group cursor-pointer overflow-hidden border-0 shadow-none transition-transform hover:scale-105`}
                    >
                        <CardContent className="p-0 relative h-[270px]">
                            <div
                                className="absolute inset-0 bg-cover bg-center bg-[50%_50%]"
                                style={{ backgroundImage: `url(${category.backgroundImage})` }}
                            >
                                <div className="absolute bottom-0 left-0 right-0 h-20 rounded-md backdrop-blur-[4.5px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(4.5px)_brightness(100%)] bg-[linear-gradient(0deg,rgba(0,0,0,0.5)_19%,rgba(0,0,0,0)_100%)]" />
                            </div>

                            <div className="absolute bottom-6 left-0 right-0 px-4">
                                <h3 className="[font-family:'Inter',Helvetica] font-medium text-white text-[22px] tracking-[0] leading-normal text-center">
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
