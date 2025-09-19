import React from "react";
import { Button } from "../../../components/ui/button.jsx";
import { AuctionCategoriesSection } from "./AuctionCategoriesSection/AuctionCategoriesSection.jsx";
import { AuctionDetailsSection } from "./AuctionDetailsSection/AuctionDetailsSection";
import { AuctionItemSection } from "./AuctionItemSection/AuctionItemSection";
import { FeaturedAuctionsSection } from "./FeaturedAuctionsSection/FeaturedAuctionSection.jsx";
import { HeroSection } from "./HeroSection/HeroSection";
import { OnGoingAuctionsSection } from "./OnGoingAuctionsSection/OnGoingAuctionsSection";
import { UpcomingAuctionsSection } from "./UpcomingAuctionsSection/UpcomingAuctionsSection";

export const Homepage = () => {
    const navigationDots = [
        { active: true },
        { active: false },
        { active: false },
    ];

    return (
        <main className="bg-[#fcfcfc] w-full min-h-screen" data-model-id="18:8">
            <div className="max-w-[1280px] mx-auto bg-[#fcfcfc] overflow-hidden">
                {/* Header Section */}
                <header className="w-full h-20 bg-[#fcfcfc] shadow-elevation-8 translate-y-[-1rem] animate-fade-in opacity-0">
                    <FeaturedAuctionsSection />
                </header>

                {/* Hero Section with OnGoing Auctions */}
                <section className="relative w-full h-[607px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    <div className="relative w-full h-full bg-[url(https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-1.svg)] bg-cover bg-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-100" />
                        <OnGoingAuctionsSection />

                        {/* Navigation Dots */}
                        <div className="absolute bottom-[43px] left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                            {navigationDots.map((dot, index) => (
                                <div
                                    key={index}
                                    className={`w-2 h-2 rounded-full ${
                                        dot.active ? "w-[9px] h-4 bg-[#d6482c]" : "bg-white"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Auction Details Section */}
                <section className="px-[62px] pb-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                    <AuctionDetailsSection />
                </section>

                {/* Featured Auctions Heading */}
                <div className="px-[62px] pt-[62px] pb-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                    <h2 className="[font-family:'Inter',Helvetica] font-semibold text-black text-[22px] leading-normal">
                        Featured Auctions
                    </h2>
                </div>

                {/* Featured Auction Item Section */}
                <section className="px-[62px] pb-[62px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
                    <div className="relative w-full h-[526px] bg-[url(https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-18.svg)] bg-cover bg-center rounded-md overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent rounded-md" />

                        {/* Sections within the featured auction */}
                        <div className="relative z-10 h-full">
                            <AuctionCategoriesSection />
                            <HeroSection />
                            <AuctionItemSection />
                        </div>

                        {/* Bid Button */}
                        <div className="absolute bottom-[96px] left-[67px] z-20">
                            <Button className="bg-[#d6482c] hover:bg-[#b83d26] text-white px-[18px] py-2.5 rounded-[29px] h-auto shadow-elevation-8">
                <span className="[font-family:'Inter',Helvetica] font-medium text-[17px]">
                  Bid In Auction
                </span>
                            </Button>
                        </div>

                        {/* Navigation Arrows */}
                        <button className="absolute top-1/2 -translate-y-1/2 right-0 w-[43px] h-[43px] flex items-center justify-center">
                            <img
                                className="w-[43px] h-[43px]"
                                alt="Next"
                                src="https://c.animaapp.com/mfkwrxnikNfmdD/img/---icon--arrow-back-ios-.png"
                            />
                        </button>

                        <button className="absolute top-1/2 -translate-y-1/2 left-0 w-[43px] h-[43px] flex items-center justify-center">
                            <img
                                className="w-[43px] h-[43px]"
                                alt="Previous"
                                src="https://c.animaapp.com/mfkwrxnikNfmdD/img/---icon--arrow-back-ios--1.png"
                            />
                        </button>
                    </div>
                </section>

                {/* Footer Section */}
                <footer className="w-full h-[216px] bg-white shadow-elevation-3 relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
                    <UpcomingAuctionsSection />

                    {/* Copyright */}
                    <div className="absolute bottom-[46px] left-1/2 transform -translate-x-1/2">
                        <p className="[font-family:'Inter',Helvetica] font-medium text-[#394149a3] text-base whitespace-nowrap">
                            Copyright @2024 . All rights are reserved
                        </p>
                    </div>
                </footer>
            </div>
        </main>
    );
};
