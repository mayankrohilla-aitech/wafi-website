import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";
import { notFound } from "next/navigation";
import { WhatsAppButton } from "@/components/whatsapp-button";

interface ServicePageProps {
  params: {
    serviceId: string;
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = services.find((s) => s.id === params.serviceId);

  if (!service) {
    notFound();
  }

  const relatedServices = services
    .filter((s) => s.id !== service.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Service Hero Banner */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20">
        <div className="absolute inset-0 bg-black/50"></div>
        <Image
          src={
            service.image ||
            `/placeholder.svg?height=600&width=1200&query=${service.title}`
          }
          alt={service.title}
          fill
          className="object-cover -z-10"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="bg-[#FBC239] text-black font-semibold text-lg px-6 py-2 mb-6">
              SUV @ {service.price.suv} | Sedan @ {service.price.sedan}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {service.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              {service.description}
            </p>
            <div className="flex items-center justify-center mt-6">
              <Clock className="h-5 w-5 text-[#FBC239] mr-2" />
              <span className="text-lg">Duration: {service.duration}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column - Service Details */}
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Service Overview
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  {service.detailedDescription}
                </p>

                <div className="bg-gray-50 rounded-lg p-6 mb-8 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    What's Included:
                  </h3>
                  <ul className="space-y-3">
                    {service.process.map((step, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-[#0070EF] mr-3 mt-0.5" />
                        <span className="text-gray-700">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Image
                    src={`/placeholder.svg?height=300&width=400&query=${service.title}+process+step+1`}
                    alt={`${service.title} Process 1`}
                    width={400}
                    height={300}
                    className="rounded-lg shadow-lg"
                  />
                  <Image
                    src={`/placeholder.svg?height=300&width=400&query=${service.title}+process+step+2`}
                    alt={`${service.title} Process 2`}
                    width={400}
                    height={300}
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>

              <div className="bg-[#0070EF] text-white rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Why Choose This Service?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Professional Results</h4>
                    <p className="text-white/90">
                      Expert techniques and premium products ensure exceptional
                      outcomes.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">
                      Long-lasting Protection
                    </h4>
                    <p className="text-white/90">
                      Our treatments provide extended protection for your
                      investment.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Time Efficient</h4>
                    <p className="text-white/90">
                      Quick service without compromising on quality or attention
                      to detail.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">
                      Satisfaction Guaranteed
                    </h4>
                    <p className="text-white/90">
                      100% satisfaction guarantee on all our professional
                      services.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Related Services */}
            <div>
              <div className="sticky top-24">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Other Services You Might Like
                </h3>
                <div className="space-y-6">
                  {relatedServices.map((relatedService) => (
                    <Card
                      key={relatedService.id}
                      className="group hover:shadow-lg transition-all duration-300 border border-gray-200"
                    >
                      <CardContent className="p-4">
                        <div className="flex space-x-4">
                          <Image
                            src={relatedService.image || "/placeholder.svg"}
                            alt={relatedService.title}
                            width={80}
                            height={80}
                            className="rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-[#0070EF] transition-colors">
                              {relatedService.title}
                            </h4>
                            <p className="text-sm text-gray-600 mb-2">
                              {relatedService.description}
                            </p>
                            <div className="flex items-center justify-between">
                              <Link
                                href={`/services/${relatedService.id}`}
                                className="text-sm text-[#0070EF] hover:underline"
                              >
                                Learn More →
                              </Link>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-900 mb-3">
                    Need Help Choosing?
                  </h4>
                  <p className="text-gray-600 mb-4">
                    Our experts can help you select the perfect service for your
                    vehicle.
                  </p>
                  <Button className="w-full bg-[#0070EF] hover:bg-[#0070EF]/90 text-white">
                    Contact Our Experts
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#FBC239] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Book Your Appointment Today
          </h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Ready to give your vehicle the premium care it deserves? Schedule
            your {service.title.toLowerCase()} service now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-black hover:bg-black/90 text-white font-semibold px-8 py-3"
            >
              Book Now - SUV @ {service.price.suv} | Sedan @{" "}
              {service.price.sedan}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white px-8 py-3 bg-transparent"
            >
              Call Us: +971 50 123 4567
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
