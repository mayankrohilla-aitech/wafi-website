import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Clock, Shield, CheckCircle } from 'lucide-react'
import Image from "next/image"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function AboutPage() {
  const highlights = [
    {
      icon: Award,
      title: "Premium Products",
      description: "We use only the highest quality products and materials for exceptional results that last longer.",
    },
    {
      icon: Users,
      title: "Skilled Technicians",
      description: "Our professional team brings years of experience and attention to every detail of your vehicle.",
    },
    {
      icon: Clock,
      title: "Fast Service",
      description: "Quick and efficient service without compromising on quality or thoroughness.",
    },
    {
      icon: Shield,
      title: "Satisfaction Guaranteed",
      description: "100% satisfaction guarantee on all our services. Your happiness is our priority.",
    },
  ]

  const stats = [
    { number: "500+", label: "Happy Customers" },
    { number: "3", label: "Years of Service" },
    { number: "6", label: "Premium Services" },
    { number: "98%", label: "Satisfaction Rate" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white py-20">
        <div className="absolute inset-0 bg-black/50"></div>
        <Image
          src="/placeholder.svg?height=600&width=1200"
          alt="About Wafi Plus Car Care"
          fill
          className="object-cover -z-10"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Wafi Plus Car Care</h1>
          <p className="text-xl md:text-2xl text-[#FBC239] font-semibold">
            Premium Car Care. Trusted Service. Lasting Performance.
          </p>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-[#FBC239] text-black px-4 py-2 rounded-full text-sm font-semibold mb-6">
                OUR STORY
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Who We Are & What We Do</h2>
              <p className="text-lg text-gray-600 mb-6">
                WAFI PLUS CAR CARE was founded with a simple mission: to provide premium car care services that exceed
                expectations. Located in the heart of Dubai, we've been serving the community for over 3 years with
                dedication, professionalism, and an unwavering commitment to quality.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our team of skilled technicians combines traditional craftsmanship with modern techniques and premium
                products to deliver results that not only meet but surpass industry standards. We believe every vehicle
                deserves the finest care, regardless of make or model.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#0070EF] mr-3" />
                  <span className="text-gray-700">Professional team with 3+ years experience</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#0070EF] mr-3" />
                  <span className="text-gray-700">Premium products and advanced techniques</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-[#0070EF] mr-3" />
                  <span className="text-gray-700">Commitment to customer satisfaction</span>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="WAFI PLUS CAR CARE Team"
                width={600}
                height={500}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#FBC239] text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
              WHY TRUST US
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Makes Us Different</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We don't just wash cars – we provide comprehensive care that protects your investment and keeps your
              vehicle looking its absolute best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon
              return (
                <Card
                  key={index}
                  className="text-center group hover:shadow-xl transition-all duration-300 border-0 shadow-lg"
                >
                  <CardContent className="p-8">
                    <div className="bg-[#0070EF] p-4 rounded-full w-16 h-16 mx-auto mb-6 group-hover:bg-[#FBC239] transition-colors duration-300">
                      <IconComponent className="h-8 w-8 text-white group-hover:text-black" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{highlight.title}</h3>
                    <p className="text-gray-600">{highlight.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Track Record</h2>
            <p className="text-xl text-gray-300">Numbers that speak for our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[#FBC239] mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#FBC239] text-black px-4 py-2 rounded-full text-sm font-semibold mb-4">
              OUR TEAM
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Professional Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of car care professionals brings passion, expertise, and attention to detail to every
              service.
            </p>
          </div>

          <div className="relative">
            <Image
              src="/placeholder.svg?height=400&width=800"
              alt="WAFI PLUS CAR CARE Professional Team"
              width={800}
              height={400}
              className="w-full rounded-lg shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold mb-2">Dedicated to Excellence</h3>
              <p className="text-lg">Our team is committed to providing the best car care experience in Dubai</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#FBC239] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Ready to Experience the Difference?</h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied customers who trust WAFI PLUS CAR CARE for their vehicle's needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-black hover:bg-black/90 text-white font-semibold px-8 py-3">
              Book Your Appointment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white px-8 py-3 bg-transparent"
            >
              View Our Services
            </Button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  )
}
