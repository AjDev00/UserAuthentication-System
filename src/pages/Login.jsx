import { Link } from "react-router-dom";
import Logo from "../assets/log.jpg";
import Load from "../assets/load2.gif";
import { ArrowRightCircle, Lock, Mail } from "lucide-react";
import { FaG } from "react-icons/fa6";
import { useState } from "react";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  async function loginUsersViaGoogle() {
    window.location.href = "http://localhost:8000/auth/google/redirect";
  }

  return (
    <div className="poppins text-white bg-linear-to-bl from-violet-500 to-fuchsia-500 h-screen md:h-fit">
      <div className="flex justify-center py-6">
        {/* <img src={Logo} alt="" className="w-80" /> */}
      </div>

      {loading && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 fade-in">
          <div className="flex px-12">
            <img src={Load} alt="" className="w-32" />
          </div>
        </div>
      )}

      <div className="flex flex-col items-center justify-center">
        <div className="text-[22px]">Welcome Back</div>
        <div className="playwrite-font">Sign in to access your account</div>
      </div>

      <div className="mt-44">
        <div className="flex flex-col items-center justify-center">
          <div className="-mb-4">
            <input
              type="text"
              required
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="relative bottom-10 left-71">
              <Mail size={25} />
            </div>
          </div>
          <div>
            <input
              type="password"
              required
              placeholder="Password"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="relative bottom-10 left-71">
              <Lock size={25} />
            </div>
          </div>
        </div>

        <div className="flex flex-row justify-between md:gap-25 md:justify-center text-[12px] px-6 -mt-4">
          <div className="flex flex-row gap-1">
            <input type="checkbox" name="" id="" />
            <label>Remember Me</label>
          </div>
          <Link to="/forgot-password" className="underline">
            Forgot Password ?
          </Link>
        </div>

        <div className="mt-20 flex flex-col gap-2">
          <div className="flex justify-center">
            <div className="border-2 border-green-500 w-72 flex flex-row p-3 rounded-2xl justify-center items-center gap-2">
              <div className="">Next</div>
              <div>
                <ArrowRightCircle />
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div
              onClick={() => {
                setLoading(true);
                loginUsersViaGoogle();
              }}
              className="border-2 border-green-500 w-72 flex flex-row p-3 rounded-2xl justify-center items-center gap-2"
            >
              <div className="">Sign in with Google</div>
              <div>
                <FaG />
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2 justify-center text-[14px] mt-3 pb-10">
          <div>New Member? </div>
          <Link to="/register" className="underline">
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
}
