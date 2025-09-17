import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/log.jpg";
import { ArrowRightCircle, ArrowLeftCircle, Mail } from "lucide-react";
import { FaG } from "react-icons/fa6";

export default function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <div className="poppins text-white bg-linear-to-bl from-violet-500 to-fuchsia-500 h-screen">
      <div className="px-4 mb-4 pt-8">
        <div className="flex flex-row gap-4 items-center">
          <div onClick={() => navigate("/")}>
            <ArrowLeftCircle size={25} />
          </div>
          <div className="">Reset your Password</div>
        </div>
      </div>

      <div className="mt-56">
        <div className="flex flex-col gap-4 items-center justify-center">
          <div>
            <input
              type="text"
              required
              placeholder="Enter your email"
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="absolute right-8 top-73.5">
              <Mail size={25} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex justify-center">
            <div className="border-2 border-green-500 w-80 flex flex-row p-3 rounded-2xl justify-center items-center gap-2">
              <div className="">Confirm</div>
              <div>
                <ArrowRightCircle />
              </div>
            </div>
          </div>
        </div>
        {/* <div className="flex gap-2 justify-center text-[14px] mt-3">
          <div>New Member? </div>
          <Link to="/register" className="underline">
            Register Now
          </Link>
        </div> */}
      </div>
    </div>
  );
}
