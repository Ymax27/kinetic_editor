import { FaExclamationCircle, FaRegCopy } from "react-icons/fa";
import { FiZap } from "react-icons/fi";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import CercleCSS from "./CercleCss";
import Button from "./Button";

export default function SideConten({iaResponse = {}}) {
   console.log("Le code suggerrerreee ",iaResponse?.refactored_code ?? "");
   
  return (
    <aside className=" bg-[#131313] w-full p-3.5 text-white text-[12px] gap-2.5 flex flex-col">

        <div className=" flex items-center justify-center flex-col gap-2 mb-15"><CercleCSS pourcentage={iaResponse?.score ?? 0} couleur="#"/>
         <p className=" w-95 text-center opacity-70">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla vel molestiae quibusdam.
         </p>
        </div>

      <h1 className=" text-white/30 uppercase ">
        &gt;&nbsp;Refactoring suggestions
      </h1>
      <div className="bg-[#1f2020] w-[calc(30px + 10vw)] p-3 rounded-[5px] flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <h3 className=" bg-[#7f2927] w-fit px-2 rounded-[100px] uppercase ">
            Critical
          </h3>
          <FaExclamationCircle color="#7f2927" />
        </div>

        <h5 className="text-[14px]">Bugs</h5>
           {(iaResponse?.bugs ?? []).map((item, index) =>(
            <p key={index} className="opacity-60 pb-3.5">{item.message}</p>
          ))}
        <h6 className="opacity-30">Line 6</h6>
      </div>

      <div className="bg-[#1f2020] w-[calc(30px + 10vw)] p-3 rounded-[5px] flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <h3 className=" bg-[#1c4a7d] w-fit px-2 rounded-[100px] uppercase ">
            Optimized
          </h3>
          <FiZap color="#1c4a7d" />
        </div>

        <h5 className="text-[14px]">Suggestions</h5>
              {(iaResponse?.suggestions ?? []).map((item, index) =>(
            <p key={index} className="opacity-60 pb-3.5">{item.message}</p>
          ))}
        
        <h6 className="opacity-30">Line 6</h6>
      </div>

      <div></div>
      <h1 className=" text-white/30 uppercase ">&gt;&nbsp;Suggested fix</h1>

      <div className="bg-[#1a1a2e] rounded-[5px]">
        <div className="bg-[#1f2020] p-2 rounded-[5px_5px_0_0] flex justify-between">
          <span className="text-[#9fcafd]">python</span>
          <FaRegCopy color="#aaa" className="cursor-pointer" />
        </div>
        <div>
          <SyntaxHighlighter
            language="javascript"
            style={vscDarkPlus}
            customStyle={{
              backgroundColor: "#yourColor", // Change uniquement le bg
              // Ou utilisez d'autres propriétés
              background: "#1a1a2e",
            }}
          >
            {/* {`import { FaExclamationCircle, FaRegCopy } from 'react-icons/fa'`} */}
            {iaResponse?.refactored_code ?? ""}
          </SyntaxHighlighter>
        </div>
      </div>
    </aside>
  );
}
