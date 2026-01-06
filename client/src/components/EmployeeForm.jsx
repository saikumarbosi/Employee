
// import { useEffect, useState } from "react";
// import { API } from "../services/api";
// import Select from "react-select";
// import { indianStates } from "../utils/indianStates";


// export default function EmployeeForm({ reload, editEmployee, clearEdit }) {
//   const [form, setForm] = useState({
//     fullName: "",
//     gender: "",
//     dob: "",
//     state: "",
//     isActive: true,
//   });

//   const [file, setFile] = useState(null);

//   // Prefill form when editing
//   useEffect(() => {
//     if (editEmployee) {
//       setForm({
//         fullName: editEmployee.fullName,
//         gender: editEmployee.gender,
//         dob: editEmployee.dob?.slice(0, 10),
//         state: editEmployee.state,
//         isActive: editEmployee.isActive,
//       });
//     }
//   }, [editEmployee]);

//   const submit = async () => {
//     const data = new FormData();
//     Object.keys(form).forEach(key => data.append(key, form[key]));
//     if (file) data.append("profileImage", file);

//     if (editEmployee) {
//       // UPDATE
//       await API.put(`/employees/${editEmployee._id}`, data);
//       clearEdit();
//     } else {
//       // ADD
//       await API.post("/employees", data);
//     }

//     reload();
//     setForm({ fullName: "", gender: "", dob: "", state: "", isActive: true });
//   };

//   return (
//     <div className="p-4 border rounded mb-6">
//       <h2 className="font-bold mb-2">
//         {editEmployee ? "Edit Employee" : "Add Employee"}
//       </h2>

//       <input
//         className="border p-2 mb-2 w-full"
//         placeholder="Full Name"
//         value={form.fullName}
//         onChange={e => setForm({ ...form, fullName: e.target.value })}
//       />

//       <select
//         className="border p-2 mb-2 w-full"
//         value={form.gender}
//         onChange={e => setForm({ ...form, gender: e.target.value })}
//       >
//         <option value="">Select Gender</option>
//         <option>Male</option>
//         <option>Female</option>
//       </select>

//       <input
//         type="date"
//         className="border p-2 mb-2 w-full"
//         value={form.dob}
//         onChange={e => setForm({ ...form, dob: e.target.value })}
//       />

//       <Select
//         options={indianStates}
//         placeholder="Select State"
//         value={
//           form.state
//             ? { label: form.state, value: form.state }
//             : null
//         }
//         onChange={(selected) =>
//           setForm({ ...form, state: selected.value })
//         }
//         className="mb-2"
//       />

//       <input type="file" onChange={e => setFile(e.target.files[0])} />

//       <button
//         onClick={submit}
//         className="bg-green-600 text-white px-4 py-2 mt-3"
//       >
//         {editEmployee ? "Update Employee" : "Add Employee"}
//       </button>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import Select from "react-select";
import { API } from "../services/api";

/* 🇮🇳 Indian States */
const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry",
  "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Lakshadweep", "Andaman and Nicobar Islands"
].map(state => ({ label: state, value: state }));

export default function EmployeeForm({ reload, editEmployee, clearEdit }) {
  const [form, setForm] = useState({
    fullName: "",
    gender: "",
    dob: "",
    state: "",
    isActive: true
  });

  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});

  /* Prefill when editing */
  useEffect(() => {
    if (editEmployee) {
      setForm({
        fullName: editEmployee.fullName,
        gender: editEmployee.gender,
        dob: editEmployee.dob?.slice(0, 10),
        state: editEmployee.state,
        isActive: editEmployee.isActive
      });
    }
  }, [editEmployee]);

  /* ✅ Validation */
  const validate = () => {
    let err = {};

    if (!form.fullName.trim()) err.fullName = "Full name is required";
    if (!form.gender) err.gender = "Gender is required";
    if (!form.dob) err.dob = "Date of birth is required";
    if (!form.state) err.state = "State is required";
    if (!editEmployee && !file)
      err.profileImage = "Profile image is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  /* ✅ Submit */
  const submit = async () => {
    if (!validate()) return;

    const data = new FormData();
    Object.keys(form).forEach(key => data.append(key, form[key]));
    if (file) data.append("profileImage", file);

    if (editEmployee) {
      await API.put(`/employees/${editEmployee._id}`, data);
      clearEdit();
    } else {
      await API.post("/employees", data);
      clearEdit();
    }

    reload();
    setForm({ fullName: "", gender: "", dob: "", state: "", isActive: true });
    setFile(null);
    setErrors({});
  };

  return (
    <div className="p-6 bg-white rounded shadow w-full max-w-md mx-auto">
      <h2 className="text-lg font-semibold mb-4">
        {editEmployee ? "Edit Employee" : "Add Employee"}
      </h2>

      {/* Full Name */}
      <input
        className="border p-2 w-full mb-1"
        placeholder="Full Name"
        value={form.fullName}
        onChange={e => setForm({ ...form, fullName: e.target.value })}
      />
      {errors.fullName && <p className="text-red-500 text-xs mb-2">{errors.fullName}</p>}

      {/* Gender */}
      <select
        className="border p-2 w-full mb-1"
        value={form.gender}
        onChange={e => setForm({ ...form, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>
      {errors.gender && <p className="text-red-500 text-xs mb-2">{errors.gender}</p>}

      {/* DOB */}
      <input
        type="date"
        className="border p-2 w-full mb-1"
        value={form.dob}
        onChange={e => setForm({ ...form, dob: e.target.value })}
      />
      {errors.dob && <p className="text-red-500 text-xs mb-2">{errors.dob}</p>}

      {/* State (Searchable) */}
      <Select
        options={indianStates}
        placeholder="Select State"
        value={form.state ? { label: form.state, value: form.state } : null}
        onChange={opt => setForm({ ...form, state: opt.value })}
      />
      {errors.state && <p className="text-red-500 text-xs mb-2">{errors.state}</p>}

      {/* Profile Image */}
      <input
        type="file"
        className="mt-3"
        onChange={e => setFile(e.target.files[0])}
      />
      {errors.profileImage && (
        <p className="text-red-500 text-xs mt-1">{errors.profileImage}</p>
      )}

      {/* Submit */}
      <button
        onClick={submit}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 mt-4 w-full rounded"
      >
        {editEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </div>
  );
}

