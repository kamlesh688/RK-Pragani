import React from 'react';
import { Users, Lightbulb } from 'lucide-react';

const LocalStory: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Local Story */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-green-200">
            <div className="flex flex-col sm:flex-row items-start space-y-6 sm:space-y-0 sm:space-x-6">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 p-4 rounded-full flex-shrink-0 shadow-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Meet Our Local Baker</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Sadi has been our head baker for 15 years, creating fresh cakes and bread every morning at 5 AM. 
                  His secret? Using only the finest ingredients and traditional recipes passed down through generations.
                </p>
                <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-2xl">
                  <img
                    src="https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100"
                    alt="Ramesh, our baker"
                    className="h-16 w-16 rounded-full object-cover shadow-lg border-2 border-white"
                  />
                  <div>
                    <p className="font-bold text-lg text-gray-900">Ashwin Kumar</p>
                    <p className="text-sm text-green-600 font-medium">Head Baker since 2009</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Health Tip */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-yellow-200">
            <div className="flex flex-col sm:flex-row items-start space-y-6 sm:space-y-0 sm:space-x-6">
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 p-4 rounded-full flex-shrink-0 shadow-lg">
                <Lightbulb className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Health Tip of the Day</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Store your leafy greens fresh for up to 5 days! Wash them gently, pat dry with paper towels, 
                  and store in airtight containers with a paper towel to absorb excess moisture.
                </p>
                <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-2xl border border-yellow-200">
                  <p className="text-base text-gray-700 font-medium">
                    💡 <strong>Pro tip:</strong> Keep herbs like cilantro and mint in water, like flowers in a vase!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocalStory;