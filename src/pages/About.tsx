import React from 'react';
import { Award, Users, Globe, Heart, Target, Eye } from 'lucide-react';

const About: React.FC = () => {
  const milestones = [
    { year: '1985', event: 'Founded with a vision to redefine luxury hospitality' },
    { year: '1992', event: 'Opened our first international property in London' },
    { year: '2005', event: 'Reached 25 properties across 15 countries' },
    { year: '2015', event: 'Launched our sustainability initiative' },
    { year: '2020', event: 'Achieved carbon-neutral operations' },
    { year: '2024', event: 'Celebrating 50+ luxury properties worldwide' }
  ];

  const values = [
    {
      icon: Heart,
      title: 'Hospitality Excellence',
      description: 'We believe in creating memorable experiences through exceptional service and genuine care for every guest.'
    },
    {
      icon: Award,
      title: 'Uncompromising Quality',
      description: 'Every detail matters to us, from the finest linens to the most exquisite dining experiences.'
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'We celebrate local cultures while maintaining consistent luxury standards across all properties.'
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'We are committed to supporting local communities and creating positive social impact.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">Story</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              For over three decades, Paradise Hotels has been synonymous with luxury, 
              elegance, and exceptional hospitality experiences around the world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="mb-12">
                <div className="flex items-center mb-4">
                  <Target className="h-8 w-8 text-yellow-500 mr-3" />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  To create extraordinary experiences that exceed expectations, foster genuine connections, 
                  and leave lasting impressions on every guest who walks through our doors. We are committed 
                  to redefining luxury hospitality through innovation, sustainability, and unwavering dedication 
                  to excellence.
                </p>
              </div>
              
              <div>
                <div className="flex items-center mb-4">
                  <Eye className="h-8 w-8 text-yellow-500 mr-3" />
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  To be the world's most admired luxury hotel collection, setting new standards for 
                  hospitality excellence while creating meaningful impact in the communities we serve. 
                  We envision a future where every Paradise Hotels property becomes a destination in itself.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury Hotel Lobby"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-gradient-to-r from-yellow-400 to-yellow-600 p-6 rounded-xl text-white shadow-xl">
                <div className="text-3xl font-bold">39+</div>
                <div className="text-sm opacity-90">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do and shape every experience we create
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Key milestones that have shaped Paradise Hotels into what we are today
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-0.5 h-full w-0.5 bg-gradient-to-b from-yellow-400 to-yellow-600"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className={`relative flex items-center mb-8 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                    <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">
                      {milestone.year}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">
                      {milestone.event}
                    </p>
                  </div>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full border-4 border-white dark:border-slate-900"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Quote */}
      <section className="py-20 bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl md:text-3xl font-light italic mb-8 leading-relaxed">
            "At Paradise Hotels, we don't just provide accommodation; we create sanctuaries of 
            luxury where memories are made and dreams come true. Every guest is not just a 
            visitor, but a valued member of our extended family."
          </blockquote>
          <div className="flex items-center justify-center">
            <img
              src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=200"
              alt="CEO"
              className="w-16 h-16 rounded-full mr-4"
            />
            <div className="text-left">
              <div className="font-semibold text-lg">Sarah Mitchell</div>
              <div className="text-yellow-400">Chief Executive Officer</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;