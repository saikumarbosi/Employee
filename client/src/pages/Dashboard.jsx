import { useEffect, useState } from "react";
import { API } from "../services/api";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeModal from "../components/EmployeeModal";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const load = async () => {
    const res = await API.get("/employees");
    setEmployees(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const closeModal = () => {
    setShowModal(false);
    setEditEmployee(null);
  };

  return (
    <div className="p-6">
      {/* TABLE */}
      <EmployeeTable
        employees={employees}
        reload={load}
        setEditEmployee={setEditEmployee}
        setShowModal={setShowModal}
        
      />

      {/* ADD / EDIT MODAL */}
      <EmployeeModal
        show={showModal}
        title={editEmployee ? "Edit Employee" : "Add Employee"}
        onClose={closeModal}
      >
        <EmployeeForm
          reload={load}
          editEmployee={editEmployee}
          clearEdit={closeModal}
        />
      </EmployeeModal>
    </div>
  );
}
