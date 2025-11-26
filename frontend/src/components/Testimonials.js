import React, { useState, useEffect } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import axios from 'axios';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/testimonials');
      setTestimonials(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      // Fallback data if API fails
      setTestimonials([
        {
          id: 1,
          name: 'Sarah Johnson',
          rating: 5,
          comment: 'The best coffee I\'ve ever had! The atmosphere is cozy and the staff is friendly.',
          image: 'https://i.pravatar.cc/150?img=1',
        },
        {
          id: 2,
          name: 'Michael Chen',
          rating: 5,
          comment: 'Amazing coffee and excellent service. I come here every morning before work.',
          image: 'https://i.pravatar.cc/150?img=12',
        },
        {
          id: 3,
          name: 'Emily Davis',
          rating: 5,
          comment: 'Love the variety of coffee options. The cappuccino is absolutely perfect!',
          image: 'https://i.pravatar.cc/150?img=47',
        },
        {
          id: 4,
          name: 'David Wilson',
          rating: 5,
          comment: 'Great place to work and enjoy quality coffee. Highly recommended!',
          image: 'https://i.pravatar.cc/150?img=33',
        },
      ]);
      setLoading(false);
    }
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (loading) {
    return (
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-coffee-dark"></div>
        </div>
      </section>
    );
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4">
            What Our Customers Say
          </h2>
          <div className="w-24 h-1 bg-coffee-light mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 relative">
            <FaQuoteLeft className="text-coffee-light text-4xl mb-6" />
            <p className="text-xl text-gray-700 mb-6 italic leading-relaxed">
              "{currentTestimonial.comment}"
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  className="w-16 h-16 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-bold text-coffee-dark text-lg">
                    {currentTestimonial.name}
                  </h4>
                  <div className="flex text-yellow-400">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={prevTestimonial}
                  className="p-2 rounded-full bg-coffee-light bg-opacity-20 text-coffee-dark hover:bg-opacity-30 transition-all"
                >
                  <FaChevronLeft />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2 rounded-full bg-coffee-light bg-opacity-20 text-coffee-dark hover:bg-opacity-30 transition-all"
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-coffee-dark w-8'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

