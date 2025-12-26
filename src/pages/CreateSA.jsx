import React, { useState, useRef } from "react";
import { ArrowLeft, Upload, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CreateSA = () => {
  const navigate = useNavigate();

  const [examName, setExamName] = useState("");
  const [seatingType, setSeatingType] = useState("");
  const [selectedYears, setSelectedYears] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [studentFile, setStudentFile] = useState(null);
  const [hallFile, setHallFile] = useState(null);

  const studentInputRef = useRef(null);
  const hallInputRef = useRef(null);

  const years = [1, 2, 3, 4];

  const handleYearToggle = (year) => {
    setSelectedYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]
    );
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === "student") setStudentFile(file);
    else setHallFile(file);
  };

  const removeFile = (type) => {
    if (type === "student") {
      setStudentFile(null);
      studentInputRef.current.value = "";
    } else {
      setHallFile(null);
      hallInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-8 py-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <button
            onClick={() => navigate("/app")}
            className="p-2 rounded-lg hover:bg-[#F1F5F9]"
          >
            <ArrowLeft size={22} className="text-[#737373]" />
          </button>

          <h1 className="text-[24px] font-Pmed text-gray-900">
            CREATE A NEW SEATING ARRANGEMENT
          </h1>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-[#E6E6E6] rounded-lg p-8">
          <div className="grid grid-cols-2 gap-16">
            {/* Left Column */}
            <div className="space-y-9">
              {/* Exam Name */}
              <div>
                <label className="block text-[#262626] font-Pmed mb-2">
                  Name of the exam <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  placeholder="Enter exam name"
                  className="w-full px-4 py-3 border border-[#E6E6E6] rounded-lg font-Preg text-[14px] focus:outline-none focus:border-[#2D7FF9]"
                />
              </div>

              {/* Seating Type */}
              <div>
                <label className="block text-[#262626] font-Pmed mb-3">
                  Seating Type <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-6">
                  {["single", "series"].map((type) => (
                    <label
                      key={type}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        checked={seatingType === type}
                        onChange={() => {
                          setSeatingType(type);
                          if (type === "single") {
                            setEndDate(""); // reset end date for single exam
                          }
                        }}
                        className="accent-[#2D7FF9]"
                      />
                      <span className="font-Preg text-[#262626] capitalize">
                        {type} Exam
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Years */}
              <div>
                <label className="block text-[#262626] font-Pmed mb-3">
                  Years <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3">
                  {years.map((year) => (
                    <button
                      key={year}
                      type="button"
                      onClick={() => handleYearToggle(year)}
                      className={`px-6 py-2 rounded-lg text-[14px] font-Pmed transition-colors ${
                        selectedYears.includes(year)
                          ? "bg-[#2D7FF9] text-white"
                          : "border border-[#E6E6E6] text-[#737373] hover:border-[#2D7FF9]"
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#262626] font-Pmed mb-2">
                    Start Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-3 border border-[#E6E6E6] rounded-lg focus:outline-none focus:border-[#2D7FF9]"
                  />
                </div>

                <div>
                  <label className="block text-[#262626] font-Pmed mb-2">
                    End Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    disabled={seatingType === "single"} // disable for single exam
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none ${
                      seatingType === "single"
                        ? "border-[#E6E6E6] bg-gray-100 cursor-not-allowed"
                        : "border-[#E6E6E6] focus:border-[#2D7FF9] bg-white"
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-9">
              {/* Student File */}
              <div>
                <label className="block text-[#262626] font-Pmed mb-2">
                  Student Details <span className="text-red-500">*</span>
                </label>

                <div
                  className={`border border-dashed rounded-lg px-6 py-4 text-center transition-colors
                  ${
                    studentFile
                      ? "border-green-500 bg-green-50"
                      : "border-[#E6E6E6] hover:border-[#2D7FF9]"
                  }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file) setStudentFile(file);
                  }}
                >
                  {!studentFile ? (
                    <div className="flex flex-col items-center gap-1">
                      <Upload size={24} className="text-[#737373]" />

                      <p className="font-Pmed text-[#262626] text-[14px]">
                        Choose a file or drag & drop
                      </p>

                      <p className="text-[#737373] text-[12px] mb-2">
                        XLSX format, up to 20MB
                      </p>

                      <input
                        ref={studentInputRef}
                        type="file"
                        id="student-file"
                        accept=".xlsx,.xls"
                        onChange={(e) => handleFileUpload(e, "student")}
                        className="hidden"
                      />

                      <label
                        htmlFor="student-file"
                        className="px-4 py-1.5 border border-[#E6E6E6] rounded-lg text-[14px] cursor-pointer hover:bg-[#F1F5F9]"
                      >
                        Browse File
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-white border border-green-500 rounded-lg px-4 py-2">
                      <span className="text-[14px] text-green-700 truncate">
                        {studentFile.name}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFile("student")}
                        className="p-1 rounded hover:bg-green-100"
                      >
                        <X size={16} className="text-green-600" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Hall File */}
              <div>
                <label className="block text-[#262626] font-Pmed mb-2">
                  Hall Details
                </label>

                <div
                  className={`border border-dashed rounded-lg px-6 py-4 text-center transition-colors
                  ${
                    hallFile
                      ? "border-green-500 bg-green-50"
                      : "border-[#E6E6E6] hover:border-[#2D7FF9]"
                  }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files[0];
                    if (file) setHallFile(file);
                  }}
                >
                  {!hallFile ? (
                    <div className="flex flex-col items-center gap-1">
                      <Upload size={24} className="text-[#737373]" />

                      <p className="font-Pmed text-[#262626] text-[14px]">
                        Choose a file or drag & drop
                      </p>

                      <p className="text-[#737373] text-[12px] mb-2">
                        XLSX format, up to 20MB
                      </p>

                      <input
                        ref={hallInputRef}
                        type="file"
                        id="hall-file"
                        accept=".xlsx,.xls"
                        onChange={(e) => handleFileUpload(e, "hall")}
                        className="hidden"
                      />

                      <label
                        htmlFor="hall-file"
                        className="px-4 py-1.5 border border-[#E6E6E6] rounded-lg text-[14px] cursor-pointer hover:bg-[#F1F5F9]"
                      >
                        Browse File
                      </label>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-white border border-green-500 rounded-lg px-4 py-2">
                      <span className="text-[14px] text-green-700 truncate">
                        {hallFile.name}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFile("hall")}
                        className="p-1 rounded hover:bg-green-100"
                      >
                        <X size={16} className="text-green-600" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mt-8 pt-6 border-t border-[#E6E6E6]">
            <button className="px-4 py-1 border border-[#2D7FF9] text-[#2D7FF9] rounded-lg font-Pmed hover:bg-[#F1F5FF]">
              Save
            </button>
            <button className="px-4 py-1 bg-[#2D7FF9] text-white rounded-lg font-Pmed hover:bg-[#2750AE]">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateSA;