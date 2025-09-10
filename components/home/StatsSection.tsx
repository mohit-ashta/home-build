import { TrendingUp, Home, Users, Award } from 'lucide-react';

const stats = [
  {
    icon: Home,
    number: '2,500+',
    label: 'Properties Listed',
    description: 'Active listings in prime locations',
    color: 'bg-blue-500',
  },
  {
    icon: Users,
    number: '5,000+',
    label: 'Happy Clients',
    description: 'Satisfied customers worldwide',
    color: 'bg-green-500',
  },
  {
    icon: TrendingUp,
    number: '$2.5B+',
    label: 'Properties Sold',
    description: 'Total value of transactions on property market',
    color: 'bg-purple-500',
  },
  {
    icon: Award,
    number: '50+',
    label: 'Awards Won',
    description: 'Industry recognition and excellence',
    color: 'bg-orange-500',
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-500 via-blue-800 to-blue-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Our numbers speak for themselves - years of excellence in real estate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group cursor-pointer"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-500 transform hover:-translate-y-2 border border-white/20">
                <div className={`w-16 h-16 ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="space-y-3">
                  <div className="text-4xl md:text-5xl font-bold text-white">
                    {stat.number}
                  </div>
                  <div className="text-xl font-semibold text-blue-100">
                    {stat.label}
                  </div>
                  <div className="text-blue-200 leading-relaxed">
                    {stat.description}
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