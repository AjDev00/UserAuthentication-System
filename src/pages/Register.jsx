import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/log.jpg";
import { ArrowRightCircle, Lock, Mail, Phone, User } from "lucide-react";
import { FaG } from "react-icons/fa6";
import { useContext, useState } from "react";
import Load from "../assets/load2.gif";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";

export default function Register() {
  const { setToken } = useContext(AppContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    agreeToTerms: false,
  });

  //switch checked value.
  const handleCheckedChange = (e) => {
    const { name, type, checked, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  //login via socials.
  async function loginUsersViaGoogle() {
    window.location.href = "http://localhost:8000/auth/google/redirect";
  }

  //login manually.
  async function loginUsersManually() {
    setLoading(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    if (data.errors && data.errors.email) {
      toast.error(data.errors.email[0]);
      setLoading(false);
    } else if (data.errors && data.errors.name) {
      toast.error(data.errors.name[0]);
      setLoading(false);
    } else if (data.errors && data.errors.password) {
      toast.error(data.errors.password[0]);
      setLoading(false);
    } else if (
      data.errors &&
      data.message === "The password field format is invalid."
    ) {
      toast.error(
        "Password must have at least one uppercase letter, one lowercase letter, one digit, and one special character."
      );
      setLoading(false);
    }
    if (data.status === true) {
      toast.success(data.message + "." + " Please Verify Email");
      navigate("/email-verification");
      sessionStorage.setItem("token", data.token);
      setToken(data.token);

      setLoading(false);
    }
    console.log(data);
  }

  return (
    <div className="poppins text-white bg-linear-to-bl from-violet-500 to-fuchsia-500 h-fit">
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
        <div className="text-[22px]">Get Started</div>
        <div className="playwrite-font">By creating a free account with us</div>
      </div>

      <div className="mt-24">
        <div className="flex flex-col items-center justify-center">
          <div className="-mb-2">
            <input
              type="text"
              placeholder="Fullname"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="relative bottom-10 left-71">
              <User size={25} />
            </div>
          </div>
          <div className="-mb-2">
            <input
              type="text"
              placeholder="Valid Email"
              required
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
          <div className="-mb-2">
            <input
              type="password"
              placeholder="Strong Password"
              required
              value={formData.password}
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

        <div className="flex justify-center text-[12px] px-6 mt-0 md:mt-2">
          <div className="flex flex-row gap-1">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleCheckedChange}
            />
            <label>
              By clicking the link you agree to our Terms and Conditions
            </label>
          </div>
        </div>

        <div className="mt-20 md:mt-10 flex flex-col gap-2">
          <div className="flex justify-center">
            <button
              onClick={loginUsersManually}
              disabled={!formData.agreeToTerms}
              className="disabled:cursor-not-allowed border-2 border-green-500 w-72 flex flex-row p-3 rounded-2xl justify-center items-center gap-2"
            >
              <div className="">Next</div>
              <div>
                <ArrowRightCircle />
              </div>
            </button>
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

        <div className="flex gap-2 justify-center text-[14px] mt-3 pb-20">
          <div>Already a Member? </div>
          <Link to="/" className="underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
