import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch buyer's orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("/api/v1/buyer/myorders");
        // Backend should filter by logged-in buyer using JWT or session
        setOrders(res.data.orders || []);
      } catch (err) {
        setError("Failed to fetch orders.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-[#DDE5D7] text-[#3E4A3D] flex flex-col font-sans">
      <Navbar /> {/* Add Navbar for consistency */}
      <div className="flex-grow p-10 md:p-16 max-w-[1200px] mx-auto w-full">
        <h1 className="text-4xl font-semibold text-[#3E4A3D] mb-8 text-center" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          My Orders
        </h1>

        {loading ? (
          <p className="text-center text-lg">Loading orders...</p>
        ) : error ? (
          <p className="text-red-600 text-center text-lg">{error}</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-lg">No orders found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white p-6 rounded-2xl shadow-lg flex flex-col border border-[#8FA189]/10 hover:shadow-xl transition-all"
              >
                <p className="text-gray-500 mb-2 text-sm">
                  Status: <span className="font-medium text-[#3E4A3D]">{order.orderStatus}</span>
                </p>
                <p className="text-gray-500 mb-4 text-sm">
                  Ordered on: <span className="font-medium text-[#3E4A3D]">{new Date(order.orderedAt).toLocaleDateString()}</span>
                </p>

                {/* Order Items */}
                <div className="space-y-4 flex-grow">
                  {order.items.map((item) => (
                    <div
                      key={item.product ? item.product._id : `missing-product-${item._id}`}
                      className="flex items-center gap-4 bg-[#F5F7F2] p-3 rounded-lg border border-[#8FA189]/5"
                    >
                      {/* Product Image */}
                      {item.product && item.product.image ? (
                        <img
                          src={`http://localhost:4000/${item.product.image.replace(
                            /\\\\/g,
                            "/"
                          )}`}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-md border border-[#8FA189]/30"
                        />
                      ) : (
                        <div className="w-20 h-20 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-sm">
                          No Image
                        </div>
                      )}
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#3E4A3D]">{item.product ? item.product.name : "Unknown Product"}</h3>
                        <p className="text-gray-500 text-sm">
                          Quantity: {item.quantity}
                        </p>
                        <p className="text-[#8FA189] font-bold">
                          NPR {item.price ? item.price : "N/A"}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          Seller: {item.seller ? (item.seller.username || item.seller.email) : "Unknown Seller"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-xl font-bold text-[#3E4A3D] self-end">
                  Total: <span className="text-[#8FA189]">NPR {order.totalAmount}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default MyOrders;