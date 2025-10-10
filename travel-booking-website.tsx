import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Star, Plane, Hotel, Package, Menu, X, ChevronRight } from 'lucide-react';

export default function TravelBookingWebsite() {
  const [activeTab, setActiveTab] = useState('flights');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  const destinations = [
    {
      id: 1,
      name: 'Paris, France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      price: 599,
      rating: 4.8,
      reviews: 2341,
      description: 'City of lights and romance'
    },
    {
      id: 2,
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      price: 799,
      rating: 4.9,
      reviews: 1876,
      description: 'Tropical paradise awaits'
    },
    {
      id: 3,
      name: 'Tokyo, Japan',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
      price: 899,
      rating: 4.7,
      reviews: 3102,
      description: 'Modern meets traditional'
    },
    {
      id: 4,
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80',
      price: 699,
      rating: 4.9,
      reviews: 2654,
      description: 'Stunning Aegean views'
    },
    {
      id: 5,
      name: 'Dubai, UAE',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
      price: 749,
      rating: 4.6,
      reviews: 1923,
      description: 'Luxury and innovation'
    },
    {
      id: 6,
      name: 'New York, USA',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
      price: 649,
      rating: 4.8,
      reviews: 4201,
      description: 'The city that never sleeps'
    }
  ];

  const packages = [
    {
      id: 1,
      title: 'European Adventure',
      destinations: 'Paris • Rome • Barcelona',
      duration: '10 Days',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80'
    },
    {
      id: 2,
      title: 'Asian Wonders',
      destinations: 'Tokyo • Bangkok • Singapore',
      duration: '12 Days',
      price: 2199,
      image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=80'
    },
    {
      id: 3,
      title: 'Beach Escape',
      destinations: 'Maldives • Bali • Phuket',
      duration: '8 Days',
      price: 1599,
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Plane className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">WanderLust</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition">Home</a>
              <a href="#destinations" className="text-gray-700 hover:text-blue-600 transition">Destinations</a>
              <a href="#packages" className="text-gray-700 hover:text-blue-600 transition">Packages</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition">About</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">Contact</a>
            </div>

            <button className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
              Sign In
            </button>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block text-gray-700 hover:text-blue-600">Home</a>
              <a href="#destinations" className="block text-gray-700 hover:text-blue-600">Destinations</a>
              <a href="#packages" className="block text-gray-700 hover:text-blue-600">Packages</a>
              <a href="#about" className="block text-gray-700 hover:text-blue-600">About</a>
              <a href="#contact" className="block text-gray-700 hover:text-blue-600">Contact</a>
              <button className="w-full bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700">
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="relative h-screen mt-16" id="home">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/60"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Explore the World
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Discover amazing destinations and create unforgettable memories
            </p>
            
            {/* Booking Widget */}
            <div className="bg-white rounded-2xl shadow-2xl p-6 mt-12">
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={() => setActiveTab('flights')}
                  className={`flex items-center px-4 py-2 rounded-lg transition ${
                    activeTab === 'flights' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <Plane className="w-4 h-4 mr-2" />
                  Flights
                </button>
                <button
                  onClick={() => setActiveTab('hotels')}
                  className={`flex items-center px-4 py-2 rounded-lg transition ${
                    activeTab === 'hotels' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <Hotel className="w-4 h-4 mr-2" />
                  Hotels
                </button>
                <button
                  onClick={() => setActiveTab('packages')}
                  className={`flex items-center px-4 py-2 rounded-lg transition ${
                    activeTab === 'packages' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  <Package className="w-4 h-4 mr-2" />
                  Packages
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="From"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="To"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <input
                    type="date"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  />
                </div>
                <div className="relative">
                  <Users className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                  <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900">
                    <option>1 Traveler</option>
                    <option>2 Travelers</option>
                    <option>3 Travelers</option>
                    <option>4+ Travelers</option>
                  </select>
                </div>
              </div>

              <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center">
                <Search className="w-5 h-5 mr-2" />
                Search {activeTab}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Destinations */}
      <section className="py-20 px-4" id="destinations">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Destinations</h2>
            <p className="text-gray-600 text-lg">Discover the most loved travel destinations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination) => (
              <div
                key={destination.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => setSelectedDestination(destination)}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
                    ${destination.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{destination.name}</h3>
                  <p className="text-gray-600 mb-4">{destination.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      <span className="ml-1 text-gray-900 font-semibold">{destination.rating}</span>
                      <span className="ml-1 text-gray-500 text-sm">({destination.reviews})</span>
                    </div>
                    <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center">
                      View Details
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-20 px-4 bg-gray-100" id="packages">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tour Packages</h2>
            <p className="text-gray-600 text-lg">Curated experiences for the perfect getaway</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm font-semibold">{pkg.duration}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                  <p className="text-gray-600 mb-4 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {pkg.destinations}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-500">Starting from</span>
                      <p className="text-3xl font-bold text-blue-600">${pkg.price}</p>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Plane className="h-8 w-8 text-blue-400" />
              <span className="ml-2 text-2xl font-bold">WanderLust</span>
            </div>
            <p className="text-gray-400">Your gateway to unforgettable adventures around the world.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-white transition">Home</a></li>
              <li><a href="#destinations" className="hover:text-white transition">Destinations</a></li>
              <li><a href="#packages" className="hover:text-white transition">Packages</a></li>
              <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe for exclusive deals and travel tips</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
              />
              <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2025 WanderLust. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}