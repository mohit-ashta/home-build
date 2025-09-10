'use client';

import { useState } from 'react';
import { MapPin, Bed, Bath, Square, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const properties = [
  {
    id: 1,
    title: 'Modern Luxury Villa',
    location: 'Beverly Hills, CA',
    price: '$2,850,000',
    beds: 5,
    baths: 4,
    sqft: 4500,
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    featured: true,
  },
  {
    id: 2,
    title: 'Downtown Penthouse',
    location: 'Manhattan, NY',
    price: '$3,200,000',
    beds: 3,
    baths: 3,
    sqft: 2800,
    image: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    featured: true,
  },
  {
    id: 3,
    title: 'Waterfront Estate',
    location: 'Miami Beach, FL',
    price: '$4,100,000',
    beds: 6,
    baths: 5,
    sqft: 5200,
    image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    featured: true,
  },
  {
    id: 4,
    title: 'Contemporary Townhouse',
    location: 'San Francisco, CA',
    price: '$1,950,000',
    beds: 4,
    baths: 3,
    sqft: 3200,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    featured: false,
  },
  {
    id: 5,
    title: 'Garden View Apartment',
    location: 'Seattle, WA',
    price: '$850,000',
    beds: 2,
    baths: 2,
    sqft: 1800,
    image: 'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    featured: false,
  },
  {
    id: 6,
    title: 'Historic Brownstone',
    location: 'Boston, MA',
    price: '$1,350,000',
    beds: 4,
    baths: 3,
    sqft: 2900,
    image: 'https://images.pexels.com/photos/1475938/pexels-photo-1475938.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
    featured: false,
  },
];

export function FeaturedProperties() {
  const [filter, setFilter] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProperties = properties.filter(property => {
    if (filter === 'featured') return property.featured;
    if (filter === 'luxury') return parseInt(property.price.replace(/[$,]/g, '')) > 2000000;
    return true;
  });

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our handpicked selection of premium properties in the most desirable locations
          </p>
          
          {/* Filter Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            {[
              { key: 'all', label: 'All Properties' },
              { key: 'featured', label: 'Featured' },
              { key: 'luxury', label: 'Luxury ($2M+)' },
            ].map((filterOption) => (
              <Button
                key={filterOption.key}
                variant={filter === filterOption.key ? 'default' : 'outline'}
                onClick={() => setFilter(filterOption.key)}
                className="px-6 py-3 rounded-full font-semibold transition-all duration-300"
              >
                {filterOption.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => (
            <Card key={property.id} className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(property.id);
                    }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      favorites.includes(property.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/90 text-gray-700 hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart className="w-5 h-5" fill={favorites.includes(property.id) ? 'currentColor' : 'none'} />
                  </button>
                  <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-gray-700 hover:bg-blue-500 hover:text-white transition-all duration-300">
                    <Eye className="w-5 h-5" />
                  </button>
                </div>

                {/* Featured Badge */}
                {property.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Featured
                    </span>
                  </div>
                )}

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-white/95 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-lg font-bold text-xl shadow-lg">
                    {property.price}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mt-2">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span>{property.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Bed className="w-4 h-4" />
                      <span className="text-sm">{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bath className="w-4 h-4" />
                      <span className="text-sm">{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Square className="w-4 h-4" />
                      <span className="text-sm">{property.sqft.toLocaleString()} sqft</span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
}