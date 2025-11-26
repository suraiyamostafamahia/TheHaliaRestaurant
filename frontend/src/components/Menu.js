import React, { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { FaShoppingCart, FaCheck } from "react-icons/fa";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState({});
  const { addToCart } = useCart();
  const { user } = useAuth();

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/menu");
      setMenuItems(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching menu:", error);
      // Fallback data if API fails
      setMenuItems([
        {
          id: 1,
          name: "Espresso",
          description: "Strong and bold Italian coffee",
          price: 3.5,
          category: "Hot",
          image:
            "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500",
        },
        {
          id: 2,
          name: "Cappuccino",
          description: "Espresso with steamed milk and foam",
          price: 4.5,
          category: "Hot",
          image:
            "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500",
        },
        {
          id: 3,
          name: "Latte",
          description: "Smooth espresso with steamed milk",
          price: 4.75,
          category: "Hot",
          image:
            "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=500",
        },
        {
          id: 4,
          name: "Americano",
          description: "Espresso with hot water",
          price: 3.75,
          category: "Hot",
          image:
            "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500",
        },
        {
          id: 5,
          name: "Iced Coffee",
          description: "Chilled coffee with ice",
          price: 4.25,
          category: "Cold",
          image:
            "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
        },
        {
          id: 6,
          name: "Mocha",
          description: "Espresso with chocolate and steamed milk",
          price: 5.0,
          category: "Hot",
          image:
            "https://images.unsplash.com/photo-1571927614531-47e01c0a0a4a?w=500",
        },
      ]);
      setLoading(false);
    }
  };

  const categories = ["All", "Hot", "Cold"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4">
            Our Menu
          </h2>
          <div className="w-24 h-1 bg-coffee-light mx-auto mb-8"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our wide selection of premium coffee drinks
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12 flex-wrap gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? "bg-coffee-dark text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-coffee-dark"></div>
            <p className="mt-4 text-gray-600">Loading menu...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.image || "https://via.placeholder.com/400x300"}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold text-coffee-dark">
                      {item.name}
                    </h3>
                    <span className="text-coffee-light font-semibold">
                      $
                      {(() => {
                        const priceNum = parseFloat(item.price);
                        return isNaN(priceNum) ? "0.00" : priceNum.toFixed(2);
                      })()}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-block bg-coffee-light bg-opacity-20 text-coffee-dark px-3 py-1 rounded-full text-sm">
                      {item.category}
                    </span>
                    <button
                      onClick={async () => {
                        if (!user) {
                          alert("Please login to add items to cart");
                          return;
                        }
                        const result = await addToCart(item.id, 1);
                        if (result.success) {
                          setAddedItems({ ...addedItems, [item.id]: true });
                          setTimeout(() => {
                            setAddedItems({ ...addedItems, [item.id]: false });
                          }, 2000);
                        } else {
                          alert(result.error);
                        }
                      }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                        addedItems[item.id]
                          ? "bg-green-500 text-white"
                          : "bg-coffee-dark hover:bg-coffee-light text-white"
                      }`}
                    >
                      {addedItems[item.id] ? (
                        <>
                          <FaCheck /> Added!
                        </>
                      ) : (
                        <>
                          <FaShoppingCart /> Add to Cart
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
