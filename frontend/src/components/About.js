import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-coffee-light mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Coffee shop interior"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h3 className="text-3xl font-bold text-coffee-dark mb-6">
              Our Story
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Welcome to The Halia Restaurant, where passion meets perfection. Since
              2010, we've been serving the finest coffee blends sourced from
              the best coffee regions around the world and we also serve pizza burger etc.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Our expert baristas craft each cup with care, ensuring you get the
              perfect coffee experience every time. We believe in creating a
              warm, welcoming atmosphere where friends can gather, ideas can
              flow, and memories can be made.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              From our signature espresso to our seasonal specials, every drink
              is made with love and the finest ingredients. Come visit us and
              taste the difference!
            </p>
            <div className="grid grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-coffee-dark">13+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-coffee-dark">50+</div>
                <div className="text-gray-600">Coffee Varieties</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-coffee-dark">1000+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

