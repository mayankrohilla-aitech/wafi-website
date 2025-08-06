"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Shield, Users, Clock, Award, Instagram } from "lucide-react";
import Image from "next/image";
import { services, testimonials } from "@/lib/data";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Link from "next/link";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function WafiPlusCarCare() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white min-h-screen flex items-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <Image
          src="/placeholder.svg?height=800&width=1200"
          alt="Premium Car Care Facility"
          fill
          className="object-cover -z-10"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Professional Car Care
              <br />
              <span className="text-[#FBC239]">Wash & Detailing</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-300">
              Experience premium car washing and detailing services with our
              team of professional technicians. From 15-minute express washes to
              comprehensive ceramic coating, we keep your vehicle looking its
              best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#FBC239] hover:bg-[#FBC239]/90 text-black font-semibold px-8 py-3"
              >
                Our Services
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black px-8 py-3 bg-transparent"
              >
                Book Now →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#FBC239] text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
              OUR SERVICES
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Premium Car Care Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the finest in automotive care with our premium
              services. Each treatment is performed with meticulous attention to
              detail using only the highest quality products and techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.slice(0, 8).map((service, index) => (
              <Link key={index} href={`/services/${service.id}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg cursor-pointer">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <Button
                      variant="outline"
                      className="w-full border-[#0070EF] text-[#0070EF] hover:bg-[#0070EF] hover:text-white bg-transparent"
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Wafi Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Professional Car Care Team"
                width={600}
                height={400}
                className="rounded-lg shadow-xl"
              />
            </div>
            <div>
              <div className="inline-block bg-[#FBC239] text-black px-4 py-2 rounded-full text-sm font-semibold mb-6">
                WHY CHOOSE US
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Premium Car Care Services You Can Trust
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                GOT Services has been providing premium car care solutions with
                our team of 3 dedicated professionals. Our experienced
                technicians are committed to delivering exceptional results
                using only the finest products for washing and detailing
                services.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="bg-[#0070EF] p-2 rounded-lg">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Premium Products
                    </h3>
                    <p className="text-gray-600 text-sm">
                      We use only the highest quality products for the best
                      results.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-[#0070EF] p-2 rounded-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Skilled Technicians
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Our professional team is attention to every detail.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-[#0070EF] p-2 rounded-lg">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Fast Service
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Quick and efficient service without compromising quality.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-[#0070EF] p-2 rounded-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      Satisfaction Guaranteed
                    </h3>
                    <p className="text-gray-600 text-sm">
                      100% satisfaction guarantee on all our services.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link href="/about">
                  <Button className="bg-[#FBC239] hover:bg-[#FBC239]/90 text-black font-semibold px-8 py-3">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-300">
              Don't just take our word for it. Here's what our customers
              consistently have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-slate-800 border-slate-700 text-white"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 text-[#FBC239] fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic">
                    "{testimonial.review}"
                  </p>
                  <div className="flex items-center">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full mr-3"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-400">
                        Verified Customer
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-block bg-[#FBC239] text-black px-6 py-3 rounded-lg">
              <div className="text-sm font-semibold mb-1">
                Join Our Happy Customers!
              </div>
              <div className="text-xs">
                Experience the GOT difference for yourself
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8 mt-8 max-w-md mx-auto">
              <div>
                <div className="text-2xl font-bold text-[#FBC239]">5000+</div>
                <div className="text-sm text-gray-400">Happy Customers</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#FBC239]">4.9</div>
                <div className="text-sm text-gray-400">Average Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-[#FBC239]">98%</div>
                <div className="text-sm text-gray-400">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Feed Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Follow Our Work
            </h2>
            <p className="text-xl text-gray-600">
              See our latest car care transformations on Instagram
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="aspect-square bg-gray-200 rounded-lg overflow-hidden group cursor-pointer"
              >
                <Image
                  src={`/placeholder.svg?height=300&width=300&query=car+wash+transformation+${item}`}
                  alt={`Instagram post ${item}`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="https://www.instagram.com/wafiplus_carcare/"
              target="_blank"
            >
              <Button className="bg-[#0070EF] hover:bg-[#0070EF]/90 text-white font-semibold px-8 py-3">
                Follow @wafiplus_carcare
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#FBC239] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Ready to Transform Your Car?
          </h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Book an appointment today and experience the GOT difference. Our
            professional team is ready to give your vehicle the care it
            deserves.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-black hover:bg-black/90 text-white font-semibold px-8 py-3"
              >
                Book Now
              </Button>
            </Link>
            <Link href="tel:+971557706778">
              <Button
                size="lg"
                variant="outline"
                className="border-black text-black hover:bg-black hover:text-white px-8 py-3 bg-transparent"
              >
                Call Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
