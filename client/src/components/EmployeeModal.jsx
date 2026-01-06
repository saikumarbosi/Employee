export default function EmployeeModal({ show, title, children, onClose }) {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white w-[450px] rounded p-5 relative">
        <h2 className="text-lg font-bold mb-3">{title}</h2>

        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-xl"
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}
