import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ayesha Khan',
    location: 'Sector 15',
    rating: 5,
    text: 'Always fresh and on time! The vegetables are as good as I would pick myself from the market.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100'
  },
  {
    id: 2,
    name: 'Rajesh Sharma',
    location: 'Model Town',
    rating: 5,
    text: 'Best bakery in town! Their morning fresh bread and cakes are absolutely delicious.',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Trusted by Locals</h2>
          <p className="text-xl text-gray-600">What our neighbors say about us</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative bg-white rounded-3xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-green-200 group">
              {/* Quote decoration */}
              <div className="absolute -top-4 -left-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white p-3 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Quote className="h-6 w-6" />
              </div>
              
              <div className="flex flex-col sm:flex-row items-start space-y-6 sm:space-y-0 sm:space-x-6 pt-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-20 w-20 rounded-full object-cover flex-shrink-0 shadow-lg border-4 border-white group-hover:border-green-200 transition-colors duration-300 mx-auto sm:mx-0"
                />
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-2 sm:space-y-0">
                    <div>
                      <h4 className="font-bold text-xl text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-green-600 font-medium">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center sm:justify-start mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                    ))}
                  </div>
                  
                  <p className="text-lg text-gray-600 italic leading-relaxed font-medium">"{testimonial.text}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-green-100 text-green-800 rounded-full text-lg font-semibold">
            ⭐ 4.9/5 rating from 500+ happy customers
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;