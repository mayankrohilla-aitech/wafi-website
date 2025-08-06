"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data";
import Image from "next/image";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-[#0070EF]">
              <Image
                src="/logo.png"
                alt="Wafi Plus Car Care Logo"
                width={200}
                height={80}
                className="h-14 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="/about"
                className="text-gray-700 hover:text-[#0070EF] px-3 py-2 text-sm font-medium transition-colors"
              >
                About
              </Link>
              <div className="relative group">
                <button className="text-gray-700 hover:text-[#0070EF] px-3 py-2 text-sm font-medium flex items-center transition-colors">
                  Services <ChevronDown className="ml-1 h-4 w-4" />
                </button>
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    {services.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <Link
                href="/gallery"
                className="text-gray-700 hover:text-[#0070EF] px-3 py-2 text-sm font-medium transition-colors"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-[#0070EF] px-3 py-2 text-sm font-medium transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="hidden md:block">
            <Link href="/contact">
              <Button className="bg-[#FBC239] hover:bg-[#FBC239]/90 text-black font-semibold">
                Get Appointment
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#0070EF] p-2"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/about"
              className="block px-3 py-2 text-gray-700 hover:text-[#0070EF]"
            >
              About
            </Link>
            <div className="px-3 py-2">
              <div className="text-gray-700 font-medium mb-2">Services</div>
              <div className="pl-4 space-y-1">
                {services.slice(0, 4).map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="block py-1 text-sm text-gray-600 hover:text-[#0070EF]"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/gallery"
              className="block px-3 py-2 text-gray-700 hover:text-[#0070EF]"
            >
              Gallery
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 text-gray-700 hover:text-[#0070EF]"
            >
              Contact
            </Link>
            <div className="px-3 py-2">
              <Link href="/contact">
                <Button className="w-full bg-[#FBC239] hover:bg-[#FBC239]/90 text-black font-semibold">
                  Get Appointment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
