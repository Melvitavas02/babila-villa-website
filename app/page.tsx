'use client'
import { useState } from "react"
import { useEffect } from "react"


import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Wifi,
  ParkingCircle,
  Wind,
  UtensilsCrossed,
  Users,
  MapPin,
  Phone,
  MessageCircle,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react"



export default function Page() {
    const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [showAllPhotos, setShowAllPhotos] = useState(false)
  useEffect(() => {
  if (selectedImage !== null || showAllPhotos) {
    document.body.style.overflow = "hidden"
  } else {
    document.body.style.overflow = "auto"
  }

  return () => {
    document.body.style.overflow = "auto"
  }
}, [selectedImage, showAllPhotos])

  const amenities = [
  {
    icon: Wifi,
    name: "Free WiFi",
    description: "High-speed internet access",
  },
  {
    icon: ParkingCircle,
    name: "Parking Facility",
    description: "Spacious and secure parking",
  },
  {
    icon: Wind,
    name: "4 AC Rooms",
    description: "Comfortable air-conditioned rooms",
  },
  {
    icon: UtensilsCrossed,
    name: "Catering Service",
    description: "Food service available for events",
  },
  {
    icon: Users,
    name: "Event Stages",
    description: "2 stages available for functions",
  },
]




const gallery = [
  { image: '/bedroom1.jpeg', alt: 'Bedroom', category: 'Bedroom' },
  { image: '/bedroom2.jpeg', alt: 'Bedroom', category: 'Bedroom' },
  { image: '/bedroom3.jpeg', alt: 'Bedroom', category: 'Bedroom' },

  { image: '/hall.jpeg', alt: 'Hall', category: 'Living Room' },
  { image: '/hall2.jpeg', alt: 'Hall', category: 'Living Room' },

  { image: '/kitchen.jpeg', alt: 'Kitchen', category: 'Kitchen' },
  { image: '/dining.jpeg', alt: 'Dining', category: 'Kitchen' },

  { image: '/bathroom1.jpeg', alt: 'Bathroom', category: 'Bathroom' },

  { image: '/outside1.jpeg', alt: 'Outside', category: 'Exterior' },
  { image: '/outside2.jpeg', alt: 'Outside', category: 'Exterior' },
]




  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
    <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-xl z-50 border-b border-gray-100">

  <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
    
    {/* Logo + Name */}
    <div className="flex items-center gap-3">
      <img src="/villalogo.jpeg" className="h-9 w-auto" />
     
    </div>

    {/* Menu */}
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
      <a href="#about" className="hover:text-black">About</a>
      <a href="#gallery" className="hover:text-black">Gallery</a>
      <a href="#contact" className="hover:text-black">Contact</a>
    </div>

    {/* CTA */}
    <Link href="#contact">
      <Button className="rounded-full px-6">
        Book Now
      </Button>
    </Link>

  </div>
</nav>


      {/* Hero Section */}
    {/* Hero Section */}
{/* Hero Section */}
<section className="pt-20 px-4">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">

    {/* LEFT CONTENT */}
    <div className="text-center md:text-left">
      <p className="text-sm tracking-widest text-gray-500 mb-2">
        PRIVATE VILLA STAY
      </p>

      <h1 className="text-4xl sm:text-5xl font-bold text-[#6f472c] leading-tight">
        BABILA VILLA
      </h1>

      <p className="mt-4 text-gray-600">
        Guest House & Homestay near Bambila Mosque.
        Experience comfort, space, and peaceful surroundings.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
        <Link href="#contact">
          <Button className="rounded-full px-6 bg-[#8b5e3c]">
            Book Your Stay
          </Button>
        </Link>

        <Link href="#gallery">
          <Button variant="outline" className="rounded-full px-6">
            View Gallery
          </Button>
        </Link>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="relative h-[260px] sm:h-[320px] md:h-[420px] rounded-2xl overflow-hidden shadow-lg">
     <Image
  src="/hero.jpeg"
  alt="BABILA VILLA"
  fill
  priority
  sizes="100vw"
  className="object-cover"
/>

    </div>

  </div>
</section>


      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Welcome to BABILA VILLA
          </h3>
        </div>
        <p className="text-base sm:text-lg text-muted-foreground text-center text-balance leading-relaxed">
          Experience the perfect blend of comfort and hospitality at BABILA VILLA. Our
          beautifully designed guest house offers a warm and welcoming atmosphere for families
          and travelers seeking a memorable stay. Located near Bambila Mosque on NH74 Main Road,
          we provide premium amenities and personalized service to make your visit unforgettable.
        </p>
      </section>

      {/* Amenities Section */}
     <section className="py-20 bg-white">

        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-12 text-balance">
            Our Amenities
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {amenities.map((amenity) => {
              const IconComponent = amenity.icon
              return (
                <Card
                  key={amenity.name}
              className="p-8 text-center rounded-3xl shadow-md hover:shadow-xl transition-all bg-[#faf8f6]"


                >
                  <div className="flex justify-center mb-4">
                    <IconComponent className="w-10 h-10 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">
                    {amenity.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {amenity.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
<section id="gallery" className="py-20 px-6 bg-[#faf8f6]">
  <div className="max-w-6xl mx-auto">
    <h3 className="text-4xl font-bold text-center mb-12">
      Villa Gallery
    </h3>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {gallery.slice(0, 4).map((item, idx) => (
        <div
          key={idx}
          onClick={() => setShowAllPhotos(true)}
          className="relative overflow-hidden rounded-2xl cursor-pointer group"
        >
        <Image
  src={item.image}
  alt={item.alt}
  width={800}
  height={600}
  sizes="(max-width: 768px) 100vw, 50vw"
  className="rounded-2xl object-cover w-full"
/>


          {/* hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition duration-300" />

          {/* Show more overlay */}
          {idx === 3 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="bg-white px-4 py-2 rounded-lg font-medium shadow-md group-hover:scale-105 transition">
                Show more photos
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
</section>




{/* Contact Section */}
<section
  id="contact"
  className="py-24 px-6 bg-gradient-to-b from-[#8b5e3c] to-[#6f472c] text-white"
>
  <div className="max-w-6xl mx-auto">

    <h3 className="text-4xl font-bold text-center mb-4">
      Contact BABILA VILLA
    </h3>

    <p className="text-center text-white/80 mb-16">
      We’re happy to help you plan your stay or event.
    </p>

    {/* Cards */}
    <div className="grid md:grid-cols-2 gap-8 mb-14">

      {/* Location Card */}
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="w-6 h-6" />
          <h4 className="text-xl font-semibold">Location</h4>
        </div>

        <p className="text-white/80 leading-relaxed">
          Near Bambila Mosque <br />
          NH74 Main Road
        </p>
      </div>

      {/* Phone Card */}
      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Phone className="w-6 h-6" />
          <h4 className="text-xl font-semibold">Contact Numbers</h4>
        </div>

        <div className="space-y-2 text-white/80">
          <a href="tel:7338533036" className="block hover:text-white">
            7338533036
          </a>
          <a href="tel:7022533036" className="block hover:text-white">
            7022533036
          </a>
        </div>
      </div>
    </div>

    {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row gap-6 justify-center">
      <Link href="https://wa.me/917338533036">
        <Button
  size="lg"
  variant="outline"
  className="rounded-full px-8 border-white text-[#6f472c] hover:bg-white/10"
>

          <MessageCircle className="w-5 h-5 mr-2" />
          Chat on WhatsApp
        </Button>
      </Link>

      <a href="tel:7338533036">
        <Button
          size="lg"
          variant="outline"
          className="rounded-full px-8 border-white text-[#6f472c] hover:bg-white/10"
        >
          <Phone className="w-5 h-5 mr-2" />
          Call Now
        </Button>
      </a>
    </div>

  </div>
</section>






{showAllPhotos && (
  <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
    <div className="max-w-6xl mx-auto p-10">

      {/* Close */}
     <button
  onClick={() => setShowAllPhotos(false)}
  className="mb-6 border px-4 py-2 rounded-lg"
>
  Close
</button>


      <h2 className="text-3xl font-bold mb-8">Photo tour</h2>

      {/* CATEGORY STRIP (AIRBNB STYLE) */}
    <div className="flex gap-6 overflow-x-auto pb-6 mb-10">
  {Array.from(new Set(gallery.map(g => g.category))).map((cat) => (
    <button
      key={cat}
      onClick={() =>
        document
          .getElementById(cat)
          ?.scrollIntoView({ behavior: "smooth" })
      }
      className="min-w-[140px] text-left"
    >
      <Image
        src={gallery.find(g => g.category === cat)!.image}
        alt={cat}
        width={160}
        height={110}
        className="rounded-xl object-cover shadow-sm hover:scale-105 transition"
      />

      <p className="text-sm mt-2 font-medium">{cat}</p>
    </button>
  ))}
</div>
{selectedImage !== null && (
  <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
    <button
      onClick={() => setSelectedImage(null)}
      className="absolute top-6 right-6 text-white"
    >
      <X size={32} />
    </button>

    <button
      onClick={() =>
       setSelectedImage(((selectedImage ?? 0) - 1 + gallery.length) % gallery.length)

      }
      className="absolute left-6 text-white"
    >
      <ChevronLeft size={40} />
    </button>

    <Image
     src={gallery[selectedImage!].image}

      alt="Preview"
      width={900}
      height={600}
      className="rounded-xl"
    />

    <button
      onClick={() => setSelectedImage(((selectedImage ?? 0) + 1) % gallery.length)
}
      className="absolute right-6 text-white"
    >
      <ChevronRight size={40} />
    </button>
  </div>
)}

      {/* SCROLL SECTIONS */}
      {Array.from(new Set(gallery.map(g => g.category))).map((cat) => (
        <div
          id={cat}
          key={cat}
          className="grid md:grid-cols-3 gap-8 mb-20 items-start"
        >
          {/* LEFT TITLE */}
          <div className="md:sticky md:top-24">
            <h3 className="text-2xl font-semibold">{cat}</h3>
            <p className="text-gray-500 mt-2">
              Photos of {cat.toLowerCase()}
            </p>
          </div>

          {/* RIGHT IMAGES */}
         {/* RIGHT IMAGES */}
<div className="md:col-span-2 grid gap-6">
  {gallery
    .filter((g) => g.category === cat)
    .map((item) => {
      const globalIndex = gallery.findIndex(
        g => g.image === item.image
      )

      return (
        <div
          key={item.image}
         onClick={() => setSelectedImage(globalIndex)}


          className="cursor-pointer group"
        >
          <Image
            src={item.image}
            alt={item.alt}
            width={800}
            height={600}
            className="rounded-2xl object-cover w-full group-hover:scale-[1.02] transition"
          />
        </div>
      )
    })}
</div>


        </div>
      ))}
    </div>
  </div>
)}




      {/* Footer */}
      <footer className="bg-foreground text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center text-white/70">
          <p>© 2024 BABILA VILLA. All rights reserved.</p>
          <p className="mt-2 text-sm">
            Experience luxury hospitality in the heart of nature
          </p>
        </div>
      </footer>
    </div>
  )
}
