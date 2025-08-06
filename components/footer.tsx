import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  // Tiktok,
  Youtube,
  Linkedin,
} from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-2xl font-bold text-[#FBC239] mb-4">
              WAFI PLUS CAR CARE
            </div>
            <p className="text-gray-400 mb-4">
              Professional car care services providing premium quality and
              trusted service for lasting performance.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://www.facebook.com/people/Wafi-Plus/61577399341584/"
                target="_blank"
              >
                <Facebook className="h-6 w-6 text-gray-400 hover:text-[#FBC239] cursor-pointer transition-colors" />
              </Link>
              <Link
                href="https://www.instagram.com/wafiplus_carcare/"
                target="_blank"
              >
                <Instagram className="h-6 w-6 text-gray-400 hover:text-[#FBC239] cursor-pointer transition-colors" />
              </Link>
              {/* <Link href="https://www.tiktok.com/@wafiplus" target="_blank">
                <Tiktok className="h-6 w-6 text-gray-400 hover:text-[#FBC239] cursor-pointer transition-colors" />
              </Link> */}
              <Link href=" https://www.youtube.com/@WafiPlus" target="_blank">
                <Youtube className="h-6 w-6 text-gray-400 hover:text-[#FBC239] cursor-pointer transition-colors" />
              </Link>
              <Link
                href=" https://www.linkedin.com/company/wafi-plus/"
                target="_blank"
              >
                <Linkedin className="h-6 w-6 text-gray-400 hover:text-[#FBC239] cursor-pointer transition-colors" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {services.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-[#FBC239] mr-2 mt-0.5" />
                <span className="text-gray-400">
                  Warsan, 3465 Road, Dubai, UAE
                </span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-[#FBC239] mr-2" />
                <span className="text-gray-400">+971 50 123 4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-[#FBC239] mr-2" />
                <span className="text-gray-400">info@wafipluscarcare.com</span>
              </div>
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-[#FBC239] mr-2 mt-0.5" />
                <div className="text-gray-400">
                  <div>Mon-Sat: 8:00 AM - 8:00 PM</div>
                  <div>Sunday: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 WAFI PLUS CAR CARE. All rights reserved. |
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              {" "}
              Privacy Policy
            </Link>{" "}
            |
            <Link href="/terms" className="hover:text-white transition-colors">
              {" "}
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
