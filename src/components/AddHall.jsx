import React, { useState, useEffect } from "react";
import { X, ChevronDown } from "lucide-react";

const AddHall = ({ onClose }) => {
  const [hallName, setHallName] = useState("");
  const [rows, setRows] = useState("");
  const [columns, setColumns] = useState("");
  const [status, setStatus] = useState("active");
  const [openStatus, setOpenStatus] = useState(false);

  // ✅ capacity derived from rows × columns
  const capacity = rows && columns ? rows * columns : "";

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Required field validation (capacity removed)
    if (!hallName || !rows || !columns) {
      alert("Please fill all required fields");
      return;
    }

    // Success → return to Hall Management
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white w-full max-w-md rounded-xl shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E6E6]">
          <h2 className="text-lg font-Pmed">Add New Hall</h2>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Hall Name */}
          <div>
            <label className="font-Pmed text-sm">
              Hall Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              autoFocus
              value={hallName}
              onChange={(e) => setHallName(e.target.value)}
              placeholder="Enter hall name"
              className="mt-2 w-full rounded-lg px-4 py-2 border border-[#E6E6E6] text-[#262626] placeholder-[#737373] outline-none focus:border-[#2D7FF9] focus:ring-1 focus:ring-[#2D7FF9] hover:border-[#2D7FF9]"
            />
          </div>

          {/* Rows & Columns */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-Pmed text-sm">
                No of Rows <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min={1}
                step={1}
                value={rows}
                onChange={(e) => setRows(e.target.value)}
                placeholder="Rows"
                className="mt-2 w-full rounded-lg px-4 py-2 border border-[#E6E6E6] text-[#262626] placeholder-[#737373] outline-none focus:border-[#2D7FF9] focus:ring-1 focus:ring-[#2D7FF9] hover:border-[#2D7FF9]"
              />
            </div>

            <div>
              <label className="font-Pmed text-sm">
                No of Columns <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min={1}
                step={1}
                value={columns}
                onChange={(e) => setColumns(e.target.value)}
                placeholder="Columns"
                className="mt-2 w-full rounded-lg px-4 py-2 border border-[#E6E6E6] text-[#262626] placeholder-[#737373] outline-none focus:border-[#2D7FF9] focus:ring-1 focus:ring-[#2D7FF9] hover:border-[#2D7FF9]"
              />
            </div>
          </div>

          {/* Capacity (auto-calculated) */}
          <div>
            <label className="font-Pmed text-sm">
              Capacity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={capacity}
              readOnly
              placeholder="Auto calculated"
              className="mt-2 w-full border border-[#E6E6E6] bg-[#F8FAFC] rounded-lg px-4 py-2 cursor-not-allowed"
            />
          </div>

          {/* Capacity info */}
          <p className="text-sm text-[#737373]">
            Capacity will be automatically calculated as{" "}
            <span className="font-Pmed">{capacity || 0}</span>
          </p>

          {/* Status */}
          <div>
            <label className="font-Pmed text-sm">
              Status <span className="text-red-500">*</span>
            </label>

            <div className="relative mt-2">
              <button
                type="button"
                onClick={() => setOpenStatus(!openStatus)}
                className="w-full flex items-center justify-between border border-[#E6E6E6] text-[#262626] placeholder-[#737373] outline-none focus:border-[#2D7FF9] focus:ring-1 focus:ring-[#2D7FF9] hover:border-[#2D7FF9] rounded-lg px-4 py-2"
              >
                <span
                  className={`font-Pmed ${
                    status === "active" ? "text-[#137333]" : "text-[#B3261E]"
                  }`}
                >
                  {status === "active" ? "Available" : "Maintenance"}
                </span>
                <ChevronDown size={18} />
              </button>

              {openStatus && (
                <div className="absolute mt-2 w-full bg-white border border-[#E6E6E6] rounded-lg shadow-lg z-10">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("active");
                      setOpenStatus(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-[#E6F4EA] text-[#137333]"
                  >
                    Available
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("inactive");
                      setOpenStatus(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-[#FDECEC] text-[#B3261E]"
                  >
                    Maintenance
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 pt-4 border-t border-[#E6E6E6]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1 border border-[#2D7FF9] text-[#2D7FF9] rounded-lg font-Pmed hover:bg-[#F1F5FF]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1 bg-[#2D7FF9] text-white rounded-lg font-Pmed hover:bg-[#2750AE]"
            >
              Add Hall
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddHall;
