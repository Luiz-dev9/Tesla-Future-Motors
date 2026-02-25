import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Tesla from "../assets/tesla.png"

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigate = [
    {linkHfref: "/", label: "home"},
    {linkHfref: "/test", label: "carros"},
    {linkHfref: "/", label: "Contatos"},
  ]

  
  return (
    <>
      {/* HEADER */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black text-white px-6 py-4 flex items-center justify-between">
        <img
        className="h-11 " 
        src={Tesla} alt="" />
        <button onClick={() => setOpen(true)} className=" text-2xl cursor-pointe font-bold text-yellow-400 hover:border border-blue-700 p-1 rounded-lg">
          ☰
        </button>
      </header>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-zinc-900 text-white
          transform transition-transform duration-300 z-50
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="p-5 flex items-center justify-between border-b border-zinc-700">
          <span className="text-lg font-bold">Menu</span>
          <button onClick={() => setOpen(false)} className="cursor-pointer text-yellow-400 font-bold text-xl">
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-4 p-5">
          {handleNavigate.map((item) => {
            return (
              <div key={item.label}>
                <a 
                  href={item.linkHfref} 
                  className="hover:text-yellow-500 transition"
                  onClick={(e) => {e.preventDefault();
                    navigate(item.linkHfref);
                  }}
                >
                  {item.label}
                </a>
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
