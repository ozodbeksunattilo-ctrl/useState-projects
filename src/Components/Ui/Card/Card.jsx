import React, { useState } from "react";
import { FaBell, FaEye } from "react-icons/fa";
import { BiSolidBellOff } from "react-icons/bi";
import { IoMdEyeOff } from "react-icons/io";

function Card() {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [bell, setBell] = useState(true);
  const [eye, setEye] = useState(true);
  const [them, setThem] = useState(true);

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-8 transition-all duration-500  ${
        them
          ? "bg-[#09090F]"
          : "bg-gradient-to-br from-slate-100 to-slate-300"
      }`}
    >
      <div
        className="
          w-full
          mt-[150px]
           mb-[150px]
          max-w-[650px]
          rounded-[32px]
          border
          border-white/10
          bg-gradient-to-br
          from-[#111827]
          via-[#0B1020]
          to-[#09090F]
          p-14
          shadow-[0_0_80px_rgba(139,92,246,0.15)]
        "
      >
        {/* Top */}
        <div className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,1)]"></div>

            <h2 className="uppercase tracking-[4px] text-gray-400 font-bold">
              useState
            </h2>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setBell(!bell)}
              className="
                w-14 h-14
                rounded-2xl
                bg-white/5
                border border-white/10
                flex items-center justify-center
                text-white
                hover:border-violet-500
                transition
              "
            >
              {bell ? <FaBell /> : <BiSolidBellOff />}
            </button>

            <button
              onClick={() => setThem(!them)}
              className="
                px-8
                rounded-2xl
                bg-white/5
                border border-white/10
                text-white
                hover:border-violet-500
                transition
              "
            >
              {them ? "LIGHT" : "DARK"}
            </button>
          </div>
        </div>

        {/* Title */}
        <p className="uppercase tracking-[4px] text-violet-500 font-semibold mb-4">
          React Hooks
        </p>

        <h1 className="text-6xl font-bold text-white">
          Salom,{" "}
          <span className="bg-gradient-to-r from-violet-500 to-blue-500 bg-clip-text text-transparent">
            {value || "Stranger"}
          </span>
        </h1>

        <p className="text-gray-400 mt-4 text-xl">
          useState bilan interaktiv UI yaratish
        </p>

        {/* Input */}
        <div className="mt-14">
          <p className="text-gray-400 uppercase tracking-[3px] font-semibold mb-4">
            Ismingiz
          </p>

          <input
            type="text"
            placeholder="Ismingizni kiriting..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="
              w-full
              rounded-3xl
              bg-white/5
              border border-white/10
              px-8 py-5
              text-white
              outline-none
              focus:border-violet-500
              focus:shadow-[0_0_25px_rgba(139,92,246,0.4)]
              transition-all
            "
          />
        </div>

        {/* Password */}
        <div className="relative mt-8">
          <input
            type={eye ? "password" : "text"}
            placeholder="Password kiriting..."
            className="
              w-full
              rounded-3xl
              bg-white/5
              border border-white/10
              px-8 py-5
              text-white
              outline-none
              focus:border-violet-500
            "
          />

          <button
            onClick={() => setEye(!eye)}
            className="
              absolute
              right-6
              top-1/2
              -translate-y-1/2
              text-gray-400
              text-xl
            "
          >
            {eye ? <FaEye /> : <IoMdEyeOff />}
          </button>
        </div>

        {/* State */}
        <div
          className="
            mt-12
            rounded-3xl
            border border-violet-500/30
            bg-violet-500/5
            p-6
          "
        >
          <p className="uppercase tracking-[3px] text-violet-500 text-sm font-bold">
            Joriy holat (State)
          </p>

          <h2 className="text-2xl text-gray-300 mt-2">
            {value || "Hali kiritilmadi..."}
          </h2>
        </div>

        {/* Button */}
        <button
          onClick={() => setShow(!show)}
          className="
            w-full
            mt-10
            rounded-3xl
            py-5
            bg-white/5
            border border-white/10
            text-white
            text-xl
            hover:bg-violet-500/10
            hover:border-violet-500/40
            transition-all
          "
        >
          {show ? "Yashirish ▲" : "Ko'rsatish ▼"}
        </button>

        {show && (
          <div className="mt-6 rounded-3xl bg-white/5 p-6 border border-white/10">
            <h2 className="text-white text-xl">
              🚀 Men useState orqali ko‘rinyapman!
            </h2>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center mt-16">
          <p className="text-gray-500">
            React · {them ? "Dark mode" : "Light mode"} · Bell{" "}
            {bell ? "ON" : "OFF"}
          </p>

          <div className="px-5 py-2 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400 font-bold ">
            USESTATE
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;