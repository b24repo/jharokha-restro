'use client'
import { Phone, MapPin, Clock, Star, Castle, Sparkles, GlassWater, MessageCircle } from 'lucide-react'

export default function Home() {
  const whatsappLink = "https://wa.me/919772500151?text=Hi!%20I%20found%20you%20on%20your%20website.%20I'd%20like%20to%20make%20a%20reservation."

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-900 via-yellow-800 to-orange-900">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-amber-900/80 to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <Castle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">Jharokha</h1>
          <p className="text-2xl md:text-3xl text-yellow-300 mb-4 font-light">The Heritage Restro</p>
          <p className="text-xl text-amber-200 mb-6">Where Tradition Meets Taste</p>
          
          <div className="flex items-center justify-center gap-2 text-yellow-400 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-current" />
            ))}
            <span className="text-white ml-2">4.7 • 655 Reviews</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappLink} target="_blank" className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
              <MessageCircle className="w-6 h-6" /> Reserve Now
            </a>
            <a href="tel:+919772500151" className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
              <Phone className="w-6 h-6" /> Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-900 mb-4">The Heritage Experience</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">Step into royal Rajasthani ambiance with authentic flavors</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Castle, title: 'Heritage Ambiance', desc: 'Traditional Rajasthani decor with jharokha windows' },
              { icon: Sparkles, title: 'Royal Cuisine', desc: 'Authentic Rajasthani & North Indian delicacies' },
              { icon: GlassWater, title: 'Fine Dining', desc: 'Premium dining experience with impeccable service' },
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-amber-50 to-yellow-50 p-8 rounded-2xl text-center hover:shadow-xl">
                <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 bg-amber-900 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {[
            { num: '655+', label: 'Reviews' },
            { num: '4.7★', label: 'Rating' },
            { num: 'Heritage', label: 'Location' },
            { num: 'Galta Gate', label: 'Landmark' },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl font-bold text-yellow-400 mb-2">{stat.num}</div>
              <div className="text-amber-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold text-center text-amber-900 mb-8">Find Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold">Address</h3>
                  <p className="text-gray-600">69, Surajpole Road, Galta Gate, opposite Bus Stand, Jaipur</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <a href="tel:+919772500151" className="text-amber-600">+91 97725 00151</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-bold">Hours</h3>
                  <p className="text-gray-600">11:00 AM - 10:30 PM</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <a href={whatsappLink} target="_blank" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2">
                <MessageCircle /> Book Your Table
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-white py-8 px-4 text-center">
        <Castle className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
        <p className="text-xl font-bold">Jharokha - The Heritage Restro</p>
        <p className="text-amber-300 mt-2">Royal Dining at Galta Gate, Jaipur</p>
        <p className="text-amber-400 text-sm mt-4">© 2024 All rights reserved.</p>
      </footer>
    </main>
  )
}
