// Version Material Design
import { MdTerminal } from "react-icons/md";


function NavBar({language, handleLanguageChange}) {
   
   let tab = [

    {language:"python", extention:"py"},
    {language:"c", extention:"c"},
    {language:"javascript", extention:"js"},
    {language:"php", extention:"php"},
    {language:"java", extention:"java"},
    
  ];
  return (
    <nav className="bg-[#0c0c0c] fixed h-12 inset-0 nav px-[2vw] flex justify-between text-[13px] z-2026">

      <div className="logo flex items-center gap-2  w-fit h-full">
        <MdTerminal color="#9fcafd" className="font-bold text-2xl" />
        <span className=" text-white/80 font-semibold">The kinetic editor</span>
      </div>

      <div className="text-white h-full content-center text-center">
        <label htmlFor="pays">{""}</label>
        <select value={language} onChange={handleLanguageChange} id="language" name="language" className=" text-[#9fcafd] font-semibold bg-[#1f2020] rounded-xs p-1">
         {tab.map((item, index) => (
            <option key={index} value={item.language}>  {/* key obligatoire */}
              {item.language}
           </option>
          ))}
        </select>
      </div>

    </nav>
  );
}

export default NavBar;
