"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { 
  ChevronDown, 
  Map, 
  LayoutDashboard, 
  Info,
  Sparkles,
  Menu,
  X
} from "lucide-react";
import { ModeToggle } from "./mode-toggle";

export default function Header() {
  const { isSignedIn } = useUser();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EAEAEA] dark:border-[#2F2F2F] bg-white/80 dark:bg-[#191919]/80 backdrop-blur-md">
      <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 bg-[#2F3437] dark:bg-white rounded flex items-center justify-center transition-transform group-hover:scale-105">
              <Map className="w-4 h-4 text-white dark:text-[#191919]" />
            </div>
            <span className="text-sm font-bold tracking-tight text-[#2F3437] dark:text-white">
              PlacementRoadmap
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link 
              href="/#how-it-works" 
              className="text-sm font-medium text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#252525] px-3 py-1.5 rounded-md transition-colors"
            >
              How it works
            </Link>
            <Link 
              href="/#about" 
              className="text-sm font-medium text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#252525] px-3 py-1.5 rounded-md transition-colors"
            >
              About
            </Link>
            {isSignedIn && (
              <Link 
                href="/dashboard" 
                className="text-sm font-medium text-[#787774] dark:text-[#919191] hover:text-[#2F3437] dark:hover:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#252525] px-3 py-1.5 rounded-md transition-colors flex items-center gap-2"
              >
                <LayoutDashboard size={14} />
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <ModeToggle />
          <div className="h-4 w-[1px] bg-[#EAEAEA] dark:bg-[#2F2F2F] hidden sm:block" />
          
          {isSignedIn ? (
            <div className="flex items-center gap-4">
              <UserButton 
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-8 h-8 rounded-md"
                  }
                }}
              />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                href="/sign-in" 
                className="text-sm font-medium text-[#2F3437] dark:text-white hover:bg-[#F7F7F5] dark:hover:bg-[#252525] px-3 py-1.5 rounded-md transition-colors"
              >
                Log in
              </Link>
              <Link 
                href="/sign-up" 
                className="text-sm font-medium bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] px-3 py-1.5 rounded-md hover:opacity-90 transition-opacity"
              >
                Get Started
              </Link>
            </div>
          )}

          <button 
            className="md:hidden p-1.5 text-[#787774] hover:bg-[#F7F7F5] dark:hover:bg-[#252525] rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#EAEAEA] dark:border-[#2F2F2F] bg-white dark:bg-[#191919] p-4 space-y-2">
          <Link 
            href="/#how-it-works" 
            className="block text-sm font-medium text-[#787774] px-3 py-2 rounded-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            How it works
          </Link>
          <Link 
            href="/#about" 
            className="block text-sm font-medium text-[#787774] px-3 py-2 rounded-md"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          {isSignedIn && (
            <Link 
              href="/dashboard" 
              className="block text-sm font-medium text-[#787774] px-3 py-2 rounded-md"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
