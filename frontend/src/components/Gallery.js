import React from 'react';

const Gallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600',
    'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600',
    'https://images.unsplash.com/photo-1511920170033-83939d9dcc28?w=600',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600',
    'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600',
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4">
            Gallery
          </h2>
          <div className="w-24 h-1 bg-coffee-light mx-auto"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4">
            Take a look at our cozy atmosphere and delicious coffee
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <img
                src={image}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

