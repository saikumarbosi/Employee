

import { API } from "../services/api";

export default function EmployeeTable({
  employees,
  reload,
  setEditEmployee,
  setShowModal
}) {

  const del = async (id) => {
    if (window.confirm("Delete employee?")) {
      await API.delete(`/employees/${id}`);
      reload();
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  /* 🔁 Toggle Active / Inactive */
  const toggleStatus = async (emp) => {
    await API.put(`/employees/${emp._id}`, {
      isActive: !emp.isActive
    });
    reload();
  };

  /* 📊 Active Count */
  const activeCount = employees.filter(e => e.isActive).length;

  return (
    <>
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-xl font-bold">Employees</h1>
          <p className="text-sm text-gray-600">
            Active Employees: <b>{activeCount}</b>
          </p>
        </div>

        <div className="space-x-3">
          <button
            onClick={() => {
              setEditEmployee(null);
              setShowModal(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Add Employee
          </button>

          <button
            onClick={logout}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      {/* TABLE */}
      <table className="w-full border border-gray-300 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Employee ID</th>
            <th className="border p-2">Profile</th>
            <th className="border p-2">Full Name</th>
            <th className="border p-2">Gender</th>
            <th className="border p-2">DOB</th>
            <th className="border p-2">State</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id} className="text-center">
              <td className="border p-2">{emp._id.slice(-6)}</td>

              <td className="border p-2">
                <img
                  src={`http://localhost:5000/${emp.profileImage}`}
                  alt="profile"
                  className="w-10 h-10 rounded-full mx-auto"
                />
              </td>

              <td className="border p-2">{emp.fullName}</td>
              <td className="border p-2">{emp.gender}</td>
              <td className="border p-2">
                {emp.dob ? emp.dob.slice(0, 10) : "-"}
              </td>
              <td className="border p-2">{emp.state}</td>

              {/* 🔘 TOGGLE */}
              <td className="border p-2">
                <button
                  onClick={() => toggleStatus(emp)}
                  className={`px-3 py-1 rounded-full text-white text-xs ${
                    emp.isActive ? "bg-green-500" : "bg-gray-500"
                  }`}
                >
                  {emp.isActive ? "Active" : "Inactive"}
                </button>
              </td>

              <td className="border p-2 space-x-2">
                <button
                  onClick={() => {
                    setEditEmployee(emp);
                    setShowModal(true);
                  }}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => del(emp._id)}
                  className="text-red-600"
                >
                  Delete
                </button>

                <button
                  onClick={() => window.print()}
                  className="text-gray-700"
                >
                  Print
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

