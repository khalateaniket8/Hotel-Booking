
import { useClerk, UserButton, useUser } from "@clerk/react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Hotels", path: "/rooms" },
        { name: "Experience", path: "/experience" },
        { name: "About", path: "/about" },
    ];

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { openSignIn } = useClerk();
    const { user } = useUser();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <nav
                className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-10 lg:px-16 xl:px-24 z-50 border-b border-slate-200/70 backdrop-blur-xl transition-all duration-300 ${
                    isScrolled
                        ? "bg-white/95 shadow-md py-3"
                        : "bg-white/90 shadow-sm py-4 md:py-5"
                }`}
            >
                {/* RapidStayNight Logo */}
                <a
                    href="/"
                    aria-label="RapidStayNight home"
                    className="flex items-center gap-2.5 shrink-0"
                >
                    <svg
                        width="44"
                        height="44"
                        viewBox="0 0 44 44"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="shrink-0"
                        role="img"
                        aria-label="RapidStayNight logo"
                    >
                        <rect width="44" height="44" rx="14" fill="#0F766E" />

                        {/* Moon */}
                        <path
                            d="M29 8.5C29.5 14 25.5 18 20.5 18.5C15.5 19 11.5 15.5 11 11C8.5 17 12 23.5 18.5 25C25 26.5 31 21.5 31 15C31 12.5 30.5 10.5 29 8.5Z"
                            fill="#FDE68A"
                        />

                        {/* Hotel */}
                        <path
                            d="M10 34V25C10 23.9 10.9 23 12 23H32C33.1 23 34 23.9 34 25V34"
                            stroke="white"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />

                        <path
                            d="M8 34H36"
                            stroke="white"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                        />

                        <rect x="14" y="26" width="5" height="5" rx="1" fill="#FDE68A" />
                        <rect x="25" y="26" width="5" height="5" rx="1" fill="#FDE68A" />
                    </svg>

                    <span className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap text-slate-900">
                        RapidStay
                        <span className="text-teal-700">Night</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-4 lg:gap-7">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.path}
                            className="group flex flex-col gap-1 text-sm lg:text-base font-medium text-slate-700 hover:text-teal-700 transition-colors"
                        >
                            {link.name}

                            <span className="h-0.5 w-0 bg-teal-700 group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}

                    <a
                        href="/owner"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate("/owner");
                        }}
                        className="border border-slate-300 text-slate-700 px-4 py-2 text-sm rounded-full transition-all hover:bg-teal-700 hover:text-white hover:border-teal-700"
                    >
                        Dashboard
                    </a>
                </div>

                {/* Desktop Right Section */}
                <div className="hidden md:flex items-center gap-4">
                    <button
                        type="button"
                        aria-label="Search hotels"
                        onClick={() => navigate("/rooms")}
                        className="text-slate-700 hover:text-teal-700 transition-colors"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </button>

                    {user ? (
                        <UserButton>
                            <UserButton.MenuItems>
                                <UserButton.Action
                                    label="My-Bookings"
                                    labelIcon={
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
                                        </svg>
                                    }
                                    onClick={() => navigate("/my-booking")}
                                />
                            </UserButton.MenuItems>
                        </UserButton>
                    ) : (
                        <button
                            type="button"
                            onClick={() => openSignIn()}
                            className="px-7 py-2.5 rounded-full font-medium bg-teal-700 text-white hover:bg-teal-800 shadow-sm transition-all duration-300"
                        >
                            Login
                        </button>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 transition-colors"
                >
                    {isMenuOpen ? (
                        <svg
                            className="h-7 w-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        <svg
                            className="h-7 w-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <line x1="4" y1="6" x2="20" y2="6" />
                            <line x1="4" y1="12" x2="20" y2="12" />
                            <line x1="4" y1="18" x2="20" y2="18" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            <div
                className={`fixed inset-0 z-40 bg-white text-slate-800 flex flex-col items-center justify-center gap-7 font-medium transition-transform duration-300 md:hidden ${
                    isMenuOpen ? "translate-x-0" : "-translate-x-full"
                }`}
                aria-hidden={!isMenuOpen}
            >
                {/* Mobile Logo */}
                <a
                    href="/"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 mb-4"
                >
                    <span className="text-2xl font-bold text-slate-900">
                        RapidStay
                        <span className="text-teal-700">Night</span>
                    </span>
                </a>

                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        tabIndex={isMenuOpen ? 0 : -1}
                        className="text-lg text-slate-700 hover:text-teal-700 transition-colors"
                    >
                        {link.name}
                    </a>
                ))}

                {user && (
                    <a
                        href="/owner"
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={(e) => {
                            e.preventDefault();
                            setIsMenuOpen(false);
                            navigate("/owner");
                        }}
                        className="border border-slate-300 text-slate-700 px-6 py-2 rounded-full hover:bg-teal-700 hover:text-white transition-all"
                    >
                        Dashboard
                    </a>
                )}

                {!user && (
                    <button
                        type="button"
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={() => {
                            setIsMenuOpen(false);
                            openSignIn();
                        }}
                        className="bg-teal-700 text-white px-8 py-3 rounded-full hover:bg-teal-800 transition-all"
                    >
                        Login
                    </button>
                )}
            </div>
        </>
    );
};

export default Navbar;
