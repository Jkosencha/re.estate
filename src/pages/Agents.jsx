import { useEffect, useState } from "react";
import axios from "axios";
import AgentForm from "../components/forms/AgentForm";

export default function Agents() {
  const [agents, setAgents] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // FETCH AGENTS
  const fetchAgents = async () => {
    try {
      const res = await axios.get("http://localhost:3001/agents");
      setAgents(res.data);
    } catch (error) {
      console.error("Error fetching agents:", error);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  // ADD AGENT
  const addAgent = async (agentData) => {
    try {
      await axios.post("http://localhost:3001/agents", agentData);

      fetchAgents();
      setShowForm(false);
    } catch (error) {
      console.error("Error adding agent:", error);
    }
  };

  // DELETE AGENT
  const deleteAgent = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/agents/${id}`);

      fetchAgents();
    } catch (error) {
      console.error("Error deleting agent:", error);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Agents</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? "Close Form" : "+ Add Agent"}
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <AgentForm
          onAdd={addAgent}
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
            {agents.map((agent) => (
              <tr key={agent.id} className="border-t">
                <td className="p-4">{agent.name}</td>
                <td className="p-4">{agent.email}</td>
                <td className="p-4">{agent.phone}</td>

                <td className="p-4">
                  <button
                    onClick={() => deleteAgent(agent.id)}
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
