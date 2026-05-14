import { useEffect, useState } from "react";
import axios from "axios";

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    status: "",
    image: "",
  });

  // FETCH PROPERTIES
  const fetchProperties = async () => {
    try {
      const res = await axios.get("http://localhost:3001/properties");

      setProperties(res.data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // HANDLE INPUTS
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD PROPERTY
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3001/properties", {
        ...formData,
        price: Number(formData.price),
      });

      fetchProperties();

      setFormData({
        title: "",
        location: "",
        price: "",
        status: "",
        image: "",
      });

      setShowForm(false);
    } catch (error) {
      console.error("Error adding property:", error);
    }
  };

  // DELETE PROPERTY
  const deleteProperty = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/properties/${id}`);

      fetchProperties();
    } catch (error) {
      console.error("Error deleting property:", error);
    }
  };

  // STATUS COLORS
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "available":
        return "bg-green-100 text-green-700";

      case "sold":
        return "bg-red-100 text-red-700";

      case "pending":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Properties</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? "Close Form" : "+ Add Property"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-md mb-6 grid gap-4"
        >
          <input
            type="text"
            name="title"
            placeholder="Property Title"
            value={formData.title}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="text"
            name="image"
            placeholder="/images/house1.jpg"
            value={formData.image}
            onChange={handleChange}
            className="border p-3 rounded"
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          >
            <option value="">Select Status</option>

            <option value="Available">Available</option>

            <option value="Sold">Sold</option>

            <option value="Pending">Pending</option>
          </select>

          <button className="bg-green-600 text-white p-3 rounded">
            Save Property
          </button>
        </form>
      )}

      {/* PROPERTY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((property) => (
          <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden border group">
            {/* IMAGE */}
            <div className="relative overflow-hidden">
              <img
                src={property.image || "https://placehold.co/600x400"}
                className="w-full h-52 object-cover group-hover:scale-105 transition duration-300"
              />

              {/* STATUS BADGE */}
              <div
                className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full ${
                  property.status === "Sold"
                    ? "bg-green-100 text-green-700"
                    : property.status === "Available"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {property.status}
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-5">
              <h2 className="text-lg font-bold text-gray-800">
                {property.title}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                📍 {property.location}
              </p>

              <p className="text-2xl font-bold mt-3 text-cyan-900">
                Ksh {Number(property.price).toLocaleString()}
              </p>

              {/* ACTIONS */}
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => deleteProperty(property.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full transition"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
