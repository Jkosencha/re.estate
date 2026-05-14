export default function PropertyCard({ property, onDelete, onEdit }) {
  return (
    <div className="border rounded-xl p-4 shadow bg-white">
      <img src={property.image} className="h-40 w-full object-cover rounded" />

      <h2 className="font-bold mt-2">{property.title}</h2>
      <p>{property.description}</p>

      <p className="font-semibold">KES {property.price}</p>

      <p className="text-sm text-gray-500">
        Status: {property.status}
      </p>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => onEdit(property)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(property.id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}