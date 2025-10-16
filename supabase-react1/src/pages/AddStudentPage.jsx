import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, BookOpen, GraduationCap, Sparkles, Star, Zap } from "lucide-react";
import supabase from "../utils/supabase";

export default function AddStudentPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    yearLevel: "",
    course: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.firstName || !formData.lastName || !formData.yearLevel || !formData.course) {
      alert("Please fill out all fields.");
      return;
    }

    setIsSubmitting(true);

    const newStudent = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      yearLevel: parseInt(formData.yearLevel),
      course: formData.course,
      created_at: new Date().toISOString(),
    };

    try {
      const { data, error } = await supabase.from("students").insert([newStudent]);
      if (error) throw error;

      console.log("✅ Student added:", data);

      alert("Student added successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        yearLevel: "",
        course: "",
      });

      // optional: navigate back to student list after success
      navigate("/");
    } catch (error) {
      console.error("❌ Error adding student:", error.message);
      alert("Failed to add student. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div
          className="absolute top-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-full blur-md opacity-60 animate-bounce"></div>
        <div
          className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full blur-md opacity-60 animate-bounce"
          style={{ animationDelay: "1s" }}
        ></div>

        <div className="text-center mb-8">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full blur-xl animate-pulse"></div>
            <div className="relative inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-full shadow-2xl">
              <GraduationCap className="w-12 h-12 text-white" />
              <Sparkles
                className="w-6 h-6 text-yellow-300 absolute -top-2 -right-2 animate-spin"
                style={{ animationDuration: "3s" }}
              />
            </div>
          </div>
          <h1 className="text-5xl font-black text-white mb-3 tracking-tight">
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Student Portal
            </span>
          </h1>
          <p className="text-purple-200 text-lg font-medium">
            Begin your academic journey
          </p>
        </div>

        {/* Form Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-xl"></div>
          <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="space-y-6">
              {/* First Name */}
              <div className="relative">
                <label className="flex items-center gap-2 text-sm font-bold text-white mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="tracking-wide">FIRST NAME</span>
                  {focusedField === "firstName" && (
                    <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                  )}
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField("firstName")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-pink-400 focus:bg-white/30 transition-all outline-none text-white placeholder-white/50 font-medium shadow-lg"
                  placeholder="Enter your first name"
                />
              </div>

              {/* Last Name */}
              <div className="relative">
                <label className="flex items-center gap-2 text-sm font-bold text-white mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="tracking-wide">LAST NAME</span>
                  {focusedField === "lastName" && (
                    <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                  )}
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField("lastName")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-purple-400 focus:bg-white/30 transition-all outline-none text-white placeholder-white/50 font-medium shadow-lg"
                  placeholder="Enter your last name"
                />
              </div>

              {/* Year Level */}
              <div className="relative">
                <label className="flex items-center gap-2 text-sm font-bold text-white mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                    <BookOpen className="w-4 h-4 text-white" />
                  </div>
                  <span className="tracking-wide">YEAR LEVEL</span>
                  {focusedField === "yearLevel" && (
                    <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                  )}
                </label>
                <select
                  name="yearLevel"
                  value={formData.yearLevel}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField("yearLevel")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-blue-400 focus:bg-white/30 transition-all outline-none text-white font-medium shadow-lg appearance-none cursor-pointer"
                >
                  <option value="" className="bg-slate-800">
                    Select your year
                  </option>
                  <option value="1" className="bg-slate-800">
                    1st Year
                  </option>
                  <option value="2" className="bg-slate-800">
                    2nd Year
                  </option>
                  <option value="3" className="bg-slate-800">
                    3rd Year
                  </option>
                  <option value="4" className="bg-slate-800">
                    4th Year
                  </option>
                </select>
              </div>

              {/* Course */}
              <div className="relative">
                <label className="flex items-center gap-2 text-sm font-bold text-white mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                    <GraduationCap className="w-4 h-4 text-white" />
                  </div>
                  <span className="tracking-wide">COURSE</span>
                  {focusedField === "course" && (
                    <Star className="w-4 h-4 text-yellow-400 animate-spin" />
                  )}
                </label>
                <input
                  type="text"
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField("course")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full px-5 py-4 rounded-2xl bg-white/20 backdrop-blur-sm border-2 border-white/30 focus:border-cyan-400 focus:bg-white/30 transition-all outline-none text-white placeholder-white/50 font-medium shadow-lg"
                  placeholder="e.g., BSIT, BSCS"
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={
                  isSubmitting ||
                  !formData.firstName ||
                  !formData.lastName ||
                  !formData.yearLevel ||
                  !formData.course
                }
                className="relative w-full group mt-8"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl blur-lg group-hover:blur-xl transition-all opacity-75"></div>
                <div className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-black py-5 rounded-2xl transition-all shadow-2xl group-hover:shadow-pink-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 text-lg uppercase tracking-widest">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      PROCESSING...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 group-hover:animate-bounce" />
                      ENROLL NOW
                      <Zap className="w-5 h-5 group-hover:animate-bounce" />
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* Footer note */}
            <div className="mt-6 text-center">
              <p className="text-xs text-purple-200 font-medium">
                ✨ Your future starts here ✨
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
