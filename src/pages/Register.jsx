import { Link } from "react-router-dom";
import Logo from "../assets/log.jpg";
import { ArrowRightCircle, Lock, Mail, Phone, User } from "lucide-react";

export default function Register() {
  return (
    <div className="poppins text-white bg-linear-to-bl from-violet-500 to-fuchsia-500 h-fit">
      <div className="flex justify-center py-6">
        {/* <img src={Logo} alt="" className="w-80" /> */}
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="text-[22px]">Get Started</div>
        <div className="playwrite-font">By creating a free account with us</div>
      </div>

      <div className="mt-24">
        <div className="flex flex-col gap-4 items-center justify-center">
          <div>
            <input
              type="text"
              placeholder="Fullname"
              required
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="absolute right-8 top-53.5">
              <User size={25} />
            </div>
          </div>
          <div>
            <input
              type="text"
              placeholder="Valid Email"
              required
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="absolute right-8 top-70.5">
              <Mail size={25} />
            </div>
          </div>
          {/* <div>
            <input
              type="text"
              placeholder="Phone Number"
              required
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="absolute right-8 top-87">
              <Phone size={25} />
            </div>
          </div> */}
          <div>
            <input
              type="password"
              placeholder="Strong Password"
              required
              className="p-3 w-80 rounded-2xl border-white border-2 focus:outline-none"
            />
            <div className="absolute right-8 top-87.5">
              <Lock size={25} />
            </div>
          </div>
        </div>

        <div className="flex justify-center text-[12px] px-6 mt-4">
          <div className="flex flex-row gap-1">
            <input type="checkbox" name="" id="" />
            <label>
              By clicking the link you agree to our Terms and Conditions
            </label>
          </div>
        </div>

        <div className="flex justify-center mt-26">
          <div className="border-2 border-green-500 w-72 flex flex-row p-4 rounded-2xl justify-center items-center gap-4">
            <div className="">Next</div>
            <div>
              <ArrowRightCircle />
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
