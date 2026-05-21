import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { services } from '../utils/constants';

const Services: React.FC = () => {
  const additionalServices = [
    {
      icon: 'Calendar',
      title: 'Event Planning',
      description: 'Professional event coordination for weddings, conferences, and special occasions.',
      features: ['Wedding Services', 'Corporate Events', 'Private Parties', 'Meeting Rooms']
    },
    {
      icon: 'Plane',
      title: 'Travel Services',
      description: 'Comprehensive travel assistance including flights, transfers, and local tours.',
      features: ['Airport Transfers', 'Flight Booking', 'Local Tours', 'Travel Insurance']
    },
    {
      icon: 'Baby',
      title: 'Family Services',
      description: 'Specialized services for families traveling with children of all ages.',
      features: ['Babysitting', 'Kids Club', 'Family Rooms', 'Child-Friendly Dining']
    },
    {
      icon: 'Briefcase',
      title: 'Executive Services',
      description: 'Premium business services for corporate travelers and executives.',
      features: ['Executive Lounge', 'Business Meetings', 'Secretary Services', 'VIP Check-in']
    }
  ];

  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] as LucideIcon;
    return IconComponent ? <IconComponent className="h-8 w-8 text-white" /> : null;
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Experience unparalleled luxury through our comprehensive range of premium services 
            designed to exceed your every expectation
          </p>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Core Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Essential services that form the foundation of our luxury hospitality experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="p-8">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    {renderIcon(service.icon)}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-700 px-8 py-4">
                  <button className="text-yellow-600 dark:text-yellow-400 font-semibold hover:text-yellow-700 dark:hover:text-yellow-300 transition-colors">
                    Learn More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Specialized Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Tailored services designed to meet your specific needs and preferences
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                    {renderIcon(service.icon)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                          <span className="text-sm text-gray-600 dark:text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Standards */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Our Service Standards
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Every service we provide is guided by our commitment to excellence, 
                attention to detail, and genuine care for our guests' well-being.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">24</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      24/7 Availability
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Our services are available around the clock to ensure your needs are met at any time.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icons.Award className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Award-Winning Quality
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Our commitment to excellence has been recognized with numerous industry awards.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icons.Users className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Personalized Approach
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Every service is tailored to your individual preferences and requirements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3201694/pexels-photo-3201694.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Service Excellence"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-xl">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Icons.Star className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">98%</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">Satisfaction Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-500 to-yellow-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Experience Our Premium Services
          </h2>
          <p className="text-xl text-yellow-100 mb-8">
            Let us create an unforgettable experience tailored specifically to your needs and preferences.
          </p>
          <button className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105">
            Contact Our Concierge
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;