import { Target, Users, Lightbulb, Globe } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To provide exceptional real estate services that exceed expectations and create lasting relationships built on trust, integrity, and results.',
    gradient: 'from-blue-500 to-blue-700',
  },
  {
    icon: Users,
    title: 'Our Vision',
    description: 'To be the most trusted and innovative real estate company, setting new standards for excellence in property services worldwide.',
    gradient: 'from-green-500 to-green-700',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We leverage cutting-edge technology and innovative approaches to streamline the real estate process and deliver superior outcomes.',
    gradient: 'from-purple-500 to-purple-700',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'With an extensive network of partners and agents, we connect clients with opportunities across local and international markets.',
    gradient: 'from-orange-500 to-orange-700',
  },
];

export function ValuesSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Values & Vision
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The principles that guide everything we do and shape our commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 h-full">
                <div className="flex items-start space-x-6">
                  <div className={`w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg flex-shrink-0`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}