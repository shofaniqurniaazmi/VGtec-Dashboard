import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigate = useNavigate();

  // Dummy data user untuk login (ganti dengan API real di production)
  const users = [{ email: "admin@gmail.com", password: "admin123" }];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => { // Fix: Tambah tipe untuk e dan return void
    e.preventDefault();

    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      // Simpan data user di localStorage (simple auth)
      localStorage.setItem("user", JSON.stringify({ email: foundUser.email }));
      // alert("Login berhasil!"); // Optional: Ganti dengan toast untuk better UX
      navigate("/"); // Fix: Navigate ke home (/) bukan /dashboard
    } else {
      // alert("Email atau password salah!"); // Optional: Ganti dengan error message di UI
    }
  };

  return (
    <div className="flex flex-col flex-1 bg-white">
      {/* Hapus back link karena di halaman signin, linking ke dirinya sendiri useless.
           Jika butuh back dari layout lain, tambah di AuthLayout. */}

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm sm:text-title-md">
              Sign In
            </h1>
            <p className="text-sm text-gray-500">
              Enter your email and password to sign in!
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <Label>
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} // Optional: Tambah tipe untuk onChange jika Input butuh
                  placeholder="info@gmail.com"
                  required
                />
              </div>

              <div>
                <Label>
                  Password <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} // Optional: Tambah tipe untuk onChange
                    placeholder="Enter your password"
                    required
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-gray-500 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 size-5" />
                    )}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Checkbox checked={isChecked} onChange={setIsChecked} />
                  <span className="block font-normal text-gray-700 text-theme-sm">
                    Keep me logged in {/* Tambah logic: misal set expiry di localStorage jika checked */}
                  </span>
                </div>
                <Link
                  to="/reset-password" // Tambah route ini di App.tsx jika butuh (misal <Route path="/reset-password" element={<ResetPassword />} />)
                  className="text-sm text-teal-600 hover:text-teal-700"
                >
                  Forgot password?
                </Link>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-2 text-white bg-[#1C545C] rounded-md hover:bg-teal-600 transition-colors"
                >
                  Sign In
                </button>
              </div>
            </div>
          </form>

          <div className="mt-5">
            <p className="text-sm font-normal text-center text-gray-700 sm:text-start">
              Don&apos;t have an account?{" "}
              <Link to="/signup" className="text-teal-600 hover:text-teal-700">
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 