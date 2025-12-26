import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) return;

    // TEMP AUTH (frontend)
    localStorage.setItem("cecgrid-auth", "true");

    // Prevent back navigation
    navigate("/app/seating-arrangements", { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-white">

      {/* LEFT – FORM */}
      <div className="w-1/2 flex items-center justify-center px-20">
        <div className="w-full max-w-md">

          {/* Email */}
          <div className="mb-6">
            <label className="block text-[#4F46E5] font-semibold mb-2 text-lg">
              Email
            </label>
            <input
              type="email"
              placeholder="cecgrid@ceconline.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-4 border-2 border-[#4F46E5] rounded-xl outline-none text-gray-600"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-[#4F46E5] font-semibold mb-2 text-lg">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="cecgrid@123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 border-2 border-[#4F46E5] rounded-xl outline-none text-gray-600 pr-12"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Forgot */}
          <div className="text-right mb-6">
            <button className="text-[#4F46E5] font-medium hover:underline">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-[#4F46E5] hover:bg-[#4338CA] text-white py-4 rounded-full text-lg font-semibold shadow-lg transition"
          >
            Login
          </button>

        </div>
      </div>

      {/* RIGHT – IMAGE */}
      <div className="w-1/2 p-10">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&auto=format&fit=crop"
          alt="College"
          className="w-full h-full object-cover rounded-[40px]"
        />
      </div>

    </div>
  );
}
