import { SearchIcon, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";

export const FeaturedAuctionsSection = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const navigationItems = [
        { label: "Home", href: "#", active: true },
        { label: "On-going Auctions", href: "#ongoing", active: false },
        { label: "Upcoming Auctions", href: "#upcoming", active: false },
    ];

    return (
        <header className="w-full bg-white shadow-md translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <nav className="flex items-center justify-between px-4 py-3 md:px-8 max-w-7xl mx-auto">
                {/* Logo */}
                <div className="flex-shrink-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                    <img
                        className="h-8 md:h-10"
                        alt="Logo"
                        src="https://c.animaapp.com/mfkwrxnikNfmdD/img/logo-5.svg"
                    />
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
                    {navigationItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className={`font-semibold text-sm md:text-[17px] font-inter leading-normal transition-colors hover:text-[#d6482c] ${
                                item.active
                                    ? "text-[#d6482c]"
                                    : "text-[#394149] hover:text-[#d6482c]"
                            }`}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4 md:gap-7 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
                    {/* Search Icon */}
                    <button
                        className="flex-shrink-0 hover:opacity-80 transition-opacity"
                        aria-label="Search"
                    >
                        <SearchIcon className="w-6 h-6 md:w-[38px] md:h-[38px] text-gray-600" />
                    </button>

                    {/* Auth Buttons (hidden on mobile) */}
                    <div className="hidden md:flex items-center gap-3">
                        <Button className="bg-[#d6482c] hover:bg-[#b83d26] text-white font-medium text-sm md:text-[17px] font-inter px-4 md:px-[18px] py-2 rounded-[29px] h-auto transition-colors">
                            Login
                        </Button>
                        <Button
                            variant="outline"
                            className="bg-white hover:bg-gray-50 text-black font-medium text-sm md:text-[17px] font-inter px-4 md:px-[18px] py-2 rounded-[29px] shadow-sm border-gray-200 h-auto transition-colors"
                        >
                            Register
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden flex items-center justify-center p-2"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? (
                            <X className="w-6 h-6 text-gray-700" />
                        ) : (
                            <Menu className="w-6 h-6 text-gray-700" />
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 space-y-3">
                    {navigationItems.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            className={`block w-full text-left font-semibold text-sm font-inter py-2 transition-colors hover:text-[#d6482c] ${
                                item.active
                                    ? "text-[#d6482c]"
                                    : "text-[#394149] hover:text-[#d6482c]"
                            }`}
                        >
                            {item.label}
                        </a>
                    ))}

                    {/* Auth Buttons (stacked for mobile) */}
                    <div className="flex flex-col gap-2 pt-2">
                        <Button className="bg-[#d6482c] hover:bg-[#b83d26] text-white font-medium text-sm font-inter px-4 py-2 rounded-[29px] h-auto">
                            Login
                        </Button>
                        <Button
                            variant="outline"
                            className="bg-white hover:bg-gray-50 text-black font-medium text-sm font-inter px-4 py-2 rounded-[29px] border-gray-200 h-auto"
                        >
                            Register
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};
