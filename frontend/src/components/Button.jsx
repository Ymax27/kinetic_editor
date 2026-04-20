
export default function Button({handleClick}) {
  return (
    <>
      <button 
      onClick={handleClick}
      className=' cursor-pointer rounded-[3px] border-green-500/50 border-1 text-white/70 text-[15px] w-20 px-2 py-1 hover:bg-green-500/50 transition-all ease-in-out'
      >
        Analyser
      </button>
    </>
  )
}
