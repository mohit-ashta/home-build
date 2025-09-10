import { MapPin, Phone, Mail, Clock, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Office',
    primary: '123 Business District',
    secondary: 'New York, NY 10001',
    color: 'bg-blue-500',
  },
  {
    icon: Phone,
    title: 'Call Us',
    primary: '+1 (555) 123-4567',
    secondary: 'Available 24/7',
    color: 'bg-green-500',
  },
  {
    icon: Mail,
    title: 'Email Us',
    primary: 'info@eliteproperties.com',
    secondary: 'Quick response guaranteed',
    color: 'bg-purple-500',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    primary: 'Mon - Fri: 8AM - 8PM',
    secondary: 'Sat - Sun: 10AM - 6PM',
    color: 'bg-orange-500',
  },
];

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div className="text-center lg:text-left space-y-4">
        <h2 className="text-3xl font-bold text-gray-900">
          Contact Information
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed">
          Ready to start your real estate journey? We're here to help with any questions or to schedule a consultation.
        </p>
      </div>

      <div className="space-y-6">
        {contactInfo.map((info, index) => (
          <Card key={index} className="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 ${info.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors duration-300">
                    {info.title}
                  </h3>
                  <p className="text-gray-900 font-semibold">{info.primary}</p>
                  <p className="text-gray-600 text-sm">{info.secondary}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Card */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-800 border-0 text-white shadow-xl">
        <CardContent className="p-8 text-center space-y-4">
          <Calendar className="w-12 h-12 mx-auto text-blue-200" />
          <h3 className="text-2xl font-bold">Schedule a Consultation</h3>
          <p className="text-blue-100">
            Book a free consultation with one of our expert agents to discuss your real estate needs.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Book Appointment
          </button>
        </CardContent>
      </Card>
    </div>
  );
}