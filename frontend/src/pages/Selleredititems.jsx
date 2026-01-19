import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditItem() {
  const { id } = useParams(); // Get the item ID from the URL
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: null, // Initialize with null
  });

  // Fetch item details
  useEffect(() => {
    const fetchItemDetails = async () => {
      try {
        const response = await axios.get(`/api/v1/seller/items/${id}`);
        const fetchedItem = response.data.product;
        setFormData({
          name: fetchedItem.name,
          description: fetchedItem.description,
          price: fetchedItem.price,
          image: null, // Keep image null since the user may not update it
        });
      } catch (err) {
        console.error("Error fetching item details:", err);
        setError("Failed to fetch item details.");
      } finally {
        setLoading(false);
      }
    };

    fetchItemDetails();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
  };

  const handleSave = async () => {
    try {
      const updateData = new FormData();
      updateData.append("name", formData.name);
      updateData.append("description", formData.description);
      updateData.append("price", formData.price);
      if (formData.image) {
        updateData.append("image", formData.image); // Only append the image if it exists
      }

      // Replace ':id' with the actual ID
      const response = await axios.put(
        `/api/v1/seller/items/${id}`,
        updateData,
        {
          headers: {
            "Content-Type": "multipart/form-data", // Important for file uploads
          },
        }
      );

      alert(response.data.message);
      navigate('/dashboard'); // Redirect to the dashboard after success
    } catch (err) {
      console.error("Error updating item:", err);
      alert("Failed to update the item.");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500 text-center mt-20">{error}</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#DDE5D7] font-sans text-[#3E4A3D]">
      <h1 className="text-3xl font-semibold mb-4 text-[#3E4A3D]">Edit Item</h1>
      <div className="bg-[#F5F7F2] p-8 rounded-xl shadow-2xl w-full max-w-lg border border-white relative overflow-hidden">
        <form className="space-y-6">
          <div>
            <label className="block font-semibold mb-1 text-[#3E4A3D]">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-xl bg-white text-[#3E4A3D] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8FA189] shadow-lg transition-all duration-300 border border-[#8FA189]/30"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-[#3E4A3D]">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="6"
              className="w-full px-5 py-4 rounded-xl bg-white text-[#3E4A3D] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8FA189] shadow-lg transition-all duration-300 border border-[#8FA189]/30"
            ></textarea>
          </div>
          <div>
            <label className="block font-semibold mb-1 text-[#3E4A3D]">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-5 py-4 rounded-xl bg-white text-[#3E4A3D] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8FA189] shadow-lg transition-all duration-300 border border-[#8FA189]/30"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-[#3E4A3D]">Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-5 py-4 rounded-xl bg-white text-[#3E4A3D] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#8FA189] shadow-lg transition-all duration-300 border border-[#8FA189]/30 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#8FA189] file:text-white hover:file:bg-[#8FA189]/80"
            />
          </div>
          <button
            type="button"
            onClick={handleSave}
            className="w-full bg-[#8FA189] text-white py-3 rounded-xl font-bold hover:bg-[#8FA189]/80 transition-all shadow-lg shadow-[#8FA189]/20"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditItem;
