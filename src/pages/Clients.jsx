import { useEffect, useState } from "react";
import axios from "axios";
import ClientForm from "../components/forms/ClientForm";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // FETCH CLIENTS
  const fetchClients = async () => {
    try {
      const res = await axios.get("http://localhost:3001/clients");
      setClients(res.data);
    } catch (error) {
      console.error("Error fetching clients:", error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  // ADD CLIENT
  const addClient = async (clientData) => {
    try {
      await axios.post("http://localhost:3001/clients", clientData);

      fetchClients();
      setShowForm(false);
    } catch (error) {
      console.error("Error adding client:", error);
    }
  };

  // DELETE CLIENT
  const deleteClient = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/clients/${id}`);

      fetchClients();
    } catch (error) {
      console.error("Error deleting client:", error);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Clients</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? "Close Form" : "+ Add Client"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <ClientForm
          onAdd={addClient}
          onClose={() => setShowForm(false)}
        />
      )}

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Phone</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {clients.map((client) => (
              <tr key={client.id} className="border-t">
                <td className="p-4">{client.name}</td>
                <td className="p-4">{client.email}</td>
                <td className="p-4">{client.phone}</td>

                <td className="p-4">
                  <button
                    onClick={() => deleteClient(client.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}