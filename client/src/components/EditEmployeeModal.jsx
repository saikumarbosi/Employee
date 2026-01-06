import { useEffect, useState } from "react";
import { API } from "../services/api";

export default function EditEmployeeModal({
  show,
  employee,
  closeModal,
  reload
}) {
  const [form, setForm] = useState({});
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (employee) {
      setForm({
        fullName: employee.fullName,
        gender: employee.gender,
        dob: employee.dob?.slice(0, 10),
        state: employee.state,
        isActive: employee.isActive,
      });
    }
  }, [employee]);

  if (!show) return null;

  const update = async () => {
    const data = new FormData();
    Object.keys(form).forEach(key => data.append(key, form[key]));
    if (file) data.append("profileImage", file);

    await API.put(`/employees/${employee._id}`, data);
    reload();
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-[400px]">
        <h2 className="text-lg font-bold mb-4">Edit Employee</h2>

        <input
          className="border p-2 mb-2 w-full"
          value={form.fullName || ""}
          onChange={e => setForm({ ...form, fullName: e.target.value })}
          placeholder="Full Name"
        />

        <select
          className="border p-2 mb-2 w-full"
          value={form.gender || ""}
          onChange={e => setForm({ ...form, gender: e.target.value })}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <input
          type="date"
          className="border p-2 mb-2 w-full"
          value={form.dob || ""}
          onChange={e => setForm({ ...form, dob: e.target.value })}
        />

        <input
          className="border p-2 mb-2 w-full"
          value={form.state || ""}
          onChange={e => setForm({ ...form, state: e.target.value })}
          placeholder="State"
        />

        <input type="file" onChange={e => setFile(e.target.files[0])} />

        <div className="flex justify-end mt-4 space-x-3">
          <button
            onClick={closeModal}
            className="px-4 py-2 border"
          >
            Cancel
          </button>

          <button
            onClick={update}
            className="bg-blue-600 text-white px-4 py-2"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
