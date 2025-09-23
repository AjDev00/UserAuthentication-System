import { useContext, useEffect, useRef, useState } from "react";
import { FaLessThan } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Load from "../assets/load2.gif";
import { toast } from "react-toastify";
export default function EmailVerification() {
  const { user } = useContext(AppContext);
  const [code, setCode] = useState(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  //navigation
  const navigate = useNavigate();
  function goBack() {
    navigate(-1);
  }

  //timer
  const [timeLeft, setTimeLeft] = useState(30); // start at 30s
  const intervalRef = useRef(null);

  useEffect(() => {
    // tick every 1 second
    intervalRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // stop at 0
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  //verify code
  async function verifyCode() {
    setLoading(true);

    const res = await fetch("/api/auth/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: user?.email, code: code.join("") }),
    });

    const data = await res.json();
    if (data.status === true) {
      toast.success(data.message);
      navigate("/home");

      setLoading(false);
    } else {
      toast.error(data.message);
      setLoading(false);
      setCode(new Array(6).fill(""));
    }
    // console.log(code.join(""));
  }
  return (
    <div>
      {loading && (
        <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 fade-in">
          <div className="flex px-12">
            <img src={Load} alt="" className="w-32" />
          </div>
        </div>
      )}

      <div className="flex flex-col gap-8 poppins">
        <div className="mt-8 font-semibold text-[24px] px-4">Almost there</div>
        <div className="text-[14px] max-w-80 px-4">
          Please enter the <b>6-digit code</b> sent to your email{" "}
          <b>{user?.email}</b> for verification.
        </div>
        <div className="flex justify-center">
          <input
            type="text"
            maxLength={1}
            value={code[0]}
            onChange={(e) =>
              setCode([
                e.target.value,
                code[1],
                code[2],
                code[3],
                code[4],
                code[5],
              ])
            }
            className="p-2 w-12 text-center mx-1 border-2 border-gray-100 rounded-md bg-gray-100 focus:outline-none"
          />
          <input
            type="text"
            maxLength={1}
            value={code[1]}
            onChange={(e) =>
              setCode([
                code[0],
                e.target.value,
                code[2],
                code[3],
                code[4],
                code[5],
              ])
            }
            className="p-2 w-12 text-center mx-1 border-2 border-gray-100 rounded-md bg-gray-100 focus:outline-none"
          />
          <input
            type="text"
            maxLength={1}
            value={code[2]}
            onChange={(e) =>
              setCode([
                code[0],
                code[1],
                e.target.value,
                code[3],
                code[4],
                code[5],
              ])
            }
            className="p-2 w-12 text-center mx-1 border-2 border-gray-100 rounded-md bg-gray-100 focus:outline-none"
          />
          <input
            type="text"
            maxLength={1}
            value={code[3]}
            onChange={(e) =>
              setCode([
                code[0],
                code[1],
                code[2],
                e.target.value,
                code[4],
                code[5],
              ])
            }
            className="p-2 w-12 text-center mx-1 border-2 border-gray-100 rounded-md bg-gray-100 focus:outline-none"
          />
          <input
            type="text"
            maxLength={1}
            value={code[4]}
            onChange={(e) =>
              setCode([
                code[0],
                code[1],
                code[2],
                code[3],
                e.target.value,
                code[5],
              ])
            }
            className="p-2 w-12 text-center mx-1 border-2 border-gray-100 rounded-md bg-gray-100 focus:outline-none"
          />
          <input
            type="text"
            maxLength={1}
            value={code[5]}
            onChange={(e) =>
              setCode([
                code[0],
                code[1],
                code[2],
                code[3],
                code[4],
                e.target.value,
              ])
            }
            className="p-2 w-12 text-center mx-1 border-2 border-gray-100 rounded-md bg-gray-100 focus:outline-none"
          />
        </div>

        <div className="flex flex-col items-center justify-center mt-8">
          <button
            onClick={verifyCode}
            className="bg-green-500 hover:bg-green-600 duration-300 text-white rounded-lg w-72 p-3 font-bold"
          >
            VERIFY
          </button>

          <div className="text-[12px] font-semibold mt-12 mb-1">
            Didn't receive any code? Resend Again
          </div>
          <div className="text-[12px] text-gray-400">
            Request new code in 0:{timeLeft}s
          </div>
        </div>

        <div
          onClick={goBack}
          className="border border-gray-500 rounded-full w-fit p-4 ml-5 mt-32 bg-gray-600 hover:bg-gray-700 duration-300 cursor-pointer"
        >
          <FaLessThan size={20} className="text-white" />
        </div>
      </div>
    </div>
  );
}
