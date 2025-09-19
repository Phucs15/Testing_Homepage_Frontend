import { SearchIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

export const FeaturedAuctionsSection = () => {
    const navigationItems = [
        { label: "Home", active: true },
        { label: "On-going Auctions", active: false },
        { label: "Upcoming Auctions", active: false },
    ];

    return (
        <header className="w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <nav className="flex items-center justify-between px-4 py-3.5 max-w-7xl mx-auto">
                {/* Logo */}
                <div className="flex-shrink-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    <img
                        className="h-auto"
                        alt="Logo"
                        src="https://c.animaapp.com/mfkwrxnikNfmdD/img/logo-5.svg"
                    />
                </div>

                {/* Navigation Menu */}
                <div className="hidden md:flex items-center gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                    {navigationItems.map((item, index) => (
                        <button
                            key={item.label}
                            className={`font-semibold text-[17px] [font-family:'Inter',Helvetica] tracking-[0] leading-normal transition-colors hover:text-[#d6482c] ${
                                item.active
                                    ? "text-[#d6482c]"
                                    : "text-[#394149] hover:text-[#d6482c]"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* SearchIcon and Auth Buttons */}
                <div className="flex items-center gap-7 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                    {/* SearchIcon Icon */}
                    <button className="flex-shrink-0 hover:opacity-80 transition-opacity">
                        <SearchIcon className="w-[38px] h-[38px] text-gray-600" />
                    </button>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-3">
                        <Button className="bg-[#d6482c] hover:bg-[#b83d26] text-white font-medium text-[17px] [font-family:'Inter',Helvetica] px-[18px] py-2.5 rounded-[29px] h-auto transition-colors">
                            Login
                        </Button>

                        <Button
                            variant="outline"
                            className="bg-white hover:bg-gray-50 text-black font-medium text-[17px] [font-family:'Inter',Helvetica] px-[18px] py-2.5 rounded-[29px] shadow-elevation-outlined-light border-gray-200 h-auto transition-colors"
                        >
                            Register
                        </Button>
                    </div>
                </div>
            </nav>
        </header>
    );
};
