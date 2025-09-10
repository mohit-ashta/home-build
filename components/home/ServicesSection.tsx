import { Home, Key, TrendingUp, Shield, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const services = [
  {
    icon: Home,
    title: 'Property Sales',
    description: 'Expert guidance through every step of buying or selling your property with maximum value.',
    color: 'bg-blue-500',
  },
  {
    icon: Key,
    title: 'Property Rental',
    description: 'Find the perfect rental property or manage your investment with our comprehensive rental services.',
    color: 'bg-green-500',
  },
  {
    icon: TrendingUp,
    title: 'Investment Consulting',
    description: 'Strategic real estate investment advice to maximize your portfolio returns and minimize risks.',
    color: 'bg-purple-500',
  },
  {
    icon: Shield,
    title: 'Property Management',
    description: 'Full-service property management to protect and enhance your real estate investments.',
    color: 'bg-orange-500',
  },
  {
    icon: Users,
    title: 'Client Relations',
    description: 'Personalized service with dedicated agents who understand your unique needs and preferences.',
    color: 'bg-pink-500',
  },
  {
    icon: Award,
    title: 'Premium Service',
    description: 'Award-winning service excellence with a track record of successful transactions and satisfied clients.',
    color: 'bg-indigo-500',
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Premium Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive real estate solutions tailored to meet your every need with unparalleled expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-6">
                <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="pt-4">
                  <span className="text-blue-600 font-semibold group-hover:text-blue-800 transition-colors duration-300">
                    Learn More →
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}