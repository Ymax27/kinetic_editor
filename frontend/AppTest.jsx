import { useState } from "react";
import "./App.css";
function App() {

  const [open, setOpen] = useState(false)
  return (
    <div>
      {/* Navbar */}
      <div className="flex items-center justify-between h-12 bg-slate-900 text-white px-4">
        <div className="font-bold">Logo</div>
        {/* desctop Nav */}
        <div className="hidden sm:flex gap-2">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <button className="text-xl cursor-pointer"
         onClick={() => setOpen(!open)}
        >+</button>
        {/* Mobile Nav */}
        {open && (<div className=" flex gap-2">
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
        </div>)}

      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 text-center font-bold text-white p-6 gap-6 text-2xl sm:text-lg">
        <div className="bg-slate-500 p-4 rounded hover:bg-slate-600 hover:scale-[1.22] transition-all duration-1500">Feature One</div>
        <div className="bg-slate-500 p-4 rounded">Feature two</div>
        <div className="bg-slate-500 p-4 rounded">Feature three</div>
        <div className="bg-slate-500 p-4 rounded">Feature four</div>
        <div className="bg-slate-500 p-4 rounded">Feature five</div>
        <div className="bg-slate-500 p-4 rounded">Feature six</div>
      </div>
    </div>
  );
}

export default App;
