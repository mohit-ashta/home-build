import { CheckCircle, Target, Heart, Shield } from 'lucide-react';

export function CompanyStory() {
  const milestones = [
    {
      year: '2008',
      title: 'Founded RealHome',
      description: 'Started with a vision to revolutionize real estate services',
    },
    {
      year: '2012',
      title: 'Expanded to 5 Cities',
      description: 'Grew our presence across major metropolitan areas expanding our client base',
    },
    {
      year: '2018',
      title: 'Digital Innovation',
      description: 'Launched cutting-edge technology platform for seamless transactions',
    },
    {
      year: '2024',
      title: 'Industry Leader',
      description: 'Recognized as the top real estate agency in luxury markets',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for perfection in every transaction and client interaction.',
    },
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Honest, transparent dealings that build lasting relationships.',
    },
    {
      icon: Shield,
      title: 'Trust',
      description: 'Your confidence in us is earned through consistent results.',
    },
    {
      icon: CheckCircle,
      title: 'Commitment',
      description: 'Dedicated to achieving your real estate goals and dreams.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Story */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Our Story
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Founded in 2008, RealHome emerged from a simple yet powerful vision: 
                to transform the real estate experience through exceptional service, cutting-edge technology, 
                and unwavering commitment to our clients' success.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, we're proud to be one of the most trusted names in luxury real estate, 
                with a team of expert agents who share our passion for excellence and dedication to helping 
                people find not just houses, but homes where memories are made.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
              alt="Company meeting"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl opacity-90"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl opacity-90"></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative group">
                <div className="bg-gradient-to-b from-blue-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-l-4 border-blue-600">
                  <div className="space-y-4">
                    <div className="text-2xl font-bold text-blue-600">{milestone.year}</div>
                    <h4 className="text-xl font-semibold text-gray-900">{milestone.title}</h4>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {value.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}