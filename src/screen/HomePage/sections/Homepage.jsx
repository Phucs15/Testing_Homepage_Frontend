import React, { useState, useEffect } from "react";
import { Button } from "../../../components/ui/button.jsx";
import { AuctionCategoriesSection } from "./AuctionCategoriesSection/AuctionCategoriesSection.jsx";
import { AuctionDetailsSection } from "./AuctionDetailsSection/AuctionDetailsSection";
import { AuctionItemSection } from "./AuctionItemSection/AuctionItemSection";
import { FeaturedAuctionsSection } from "./FeaturedAuctionsSection/FeaturedAuctionSection.jsx";
import { HeroSection } from "./HeroSection/HeroSection";
import { OnGoingAuctionsSection } from "./OnGoingAuctionsSection/OnGoingAuctionsSection";
import { UpcomingAuctionsSection } from "./UpcomingAuctionsSection/UpcomingAuctionsSection";

export const Homepage = () => {
    // Slides for OnGoing Auctions banner
    const slides = [
        {
            title: (
                <>
                    <span className="font-semibold text-white">Accelerate, Elevate, and </span>
                    <span className="font-semibold text-[#d6482c]">Innovate!</span>
                </>
            ),
            description:
                "Bid on Dream Cars, Exotic Animals, and Cutting-Edge Electronics in Our Unique Auctions!",
        },
        {
            title: (
                <>
                    <span className="font-semibold text-white">Discover Rare </span>
                    <span className="font-semibold text-[#d6482c]">Treasures!</span>
                </>
            ),
            description: "From luxury watches to fine art, bid on exclusive items every day!",
        },
        {
            title: (
                <>
                    <span className="font-semibold text-white">Join the Future of </span>
                    <span className="font-semibold text-[#d6482c]">Auctions!</span>
                </>
            ),
            description: "Experience fast, secure, and exciting bidding like never before.",
        },
    ];

    const [current, setCurrent] = useState(0);

    // Auto-rotate every 5s
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="bg-[#fcfcfc] w-full min-h-screen max-w-screen-xl mx-auto">
            <div className="w-full bg-[#fcfcfc] overflow-hidden">
                {/* Header Section */}
                <header className="w-full h-14 sm:h-16 md:h-20 bg-[#fcfcfc] shadow-elevation-8 translate-y-[-1rem] animate-fade-in opacity-0">
                    <FeaturedAuctionsSection />
                </header>

                {/* Hero Section with OnGoing Auctions */}
                <section className="relative w-full min-h-[350px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[607px] h-auto translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    <div className="relative w-full h-full bg-[url(https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-1.svg)] bg-cover bg-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-100" />

                        {/* Pass current slide to section */}
                        <OnGoingAuctionsSection
                            title={slides[current].title}
                            description={slides[current].description}
                        />

                        {/* Navigation Dots */}
                        <div className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 flex items-center gap-2 max-w-xs">
                            {slides.map((_, index) => (
                                <div
                                    key={index}
                                    onClick={() => setCurrent(index)}
                                    className={`cursor-pointer rounded-full transition-all ${
                                        index === current
                                            ? "w-2 h-3 sm:w-[9px] sm:h-4 bg-[#d6482c]"
                                            : "w-2 h-2 bg-white"
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Auction Details Section */}
                <section className="w-full pb-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                    <AuctionDetailsSection />
                </section>

                {/* Featured Auctions Heading */}
                <div className="w-full pt-12 pb-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                    <h2 className="font-semibold text-black text-lg sm:text-xl md:text-2xl lg:text-3xl leading-normal px-4 sm:px-8 md:px-12 lg:px-16">
                        Featured Auctions
                    </h2>
                </div>

                {/* Featured Auction Item Section */}
                <section className="w-full pb-12 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms] px-0">
                    <div className="relative w-full min-h-[350px] sm:min-h-[450px] md:min-h-[500px] lg:min-h-[526px] h-auto bg-[url(https://c.animaapp.com/mfkwrxnikNfmdD/img/rectangle-18.svg)] bg-cover bg-center rounded-md overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent rounded-md" />

                        {/* Sections within the featured auction */}
                        <div className="relative z-10 h-full">
                            <AuctionCategoriesSection />
                            <HeroSection />
                            <AuctionItemSection />
                        </div>

                        {/* Bid Button */}
                        <div className="absolute bottom-12 sm:bottom-24 left-6 sm:left-12 z-20">
                            <Button className="bg-[#d6482c] hover:bg-[#b83d26] text-white px-6 sm:px-8 py-2.5 rounded-[29px] h-auto shadow-elevation-8">
                <span className="font-medium text-sm sm:text-base md:text-lg lg:text-xl">
                  Bid In Auction
                </span>
                            </Button>
                        </div>

                        {/* Navigation Arrows (hidden on very small screens) */}
                        <button className="hidden sm:flex absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 w-8 h-8 sm:w-[43px] sm:h-[43px] items-center justify-center">
                            <img
                                className="w-full h-full"
                                alt="Next"
                                src="https://c.animaapp.com/mfkwrxnikNfmdD/img/---icon--arrow-back-ios-.png"
                            />
                        </button>

                        <button className="hidden sm:flex absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 w-8 h-8 sm:w-[43px] sm:h-[43px] items-center justify-center">
                            <img
                                className="w-full h-full"
                                alt="Previous"
                                src="https://c.animaapp.com/mfkwrxnikNfmdD/img/---icon--arrow-back-ios--1.png"
                            />
                        </button>
                    </div>
                </section>

                {/* Footer Section */}
                <footer className="w-full min-h-[150px] sm:h-[216px] bg-white shadow-elevation-3 relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
                    <UpcomingAuctionsSection />

                    {/* Copyright */}
                    <div className="absolute bottom-6 sm:bottom-12 left-1/2 transform -translate-x-1/2 text-center">
                        <p className="font-medium text-gray-500 text-sm sm:text-base">
                            Copyright ©2024 . All rights are reserved
                        </p>
                    </div>
                </footer>
            </div>
        </main>
    );
};
