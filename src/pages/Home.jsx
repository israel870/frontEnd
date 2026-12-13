import React from 'react'
import rightArrowWhite from "../assets/right-arrow-white.png"
import { motion } from 'motion/react'

const Home = () => {
  return (
    <main className='flex flex-col bg-[#E9DCC1]'>
      <section className=' h-lvh w-full p-3'>
      <header className='flex justify-between w-full text-[#79694D] text-xs md:px-10 px-3 label'>
        <span>✳ THE ARTIST'S MIND</span>
        <span>UNIVERSITY EXHIBITION · 2026</span>
      </header>
      <div className='flex flex-col items-center mt-7 gap-3'>
        <span className='text-[#94724C] label text-xs'>A COLLECTION OF UNFINISHED THOUGHTS</span>
        <h1 className='text-[#302D25] md:text-[clamp(2rem,6vw,4.5rem)] text-5xl main-title text-center'>Inside the <span className='text-[#813F3C]'>artist's mind.</span></h1>
        <p className='handwritten text-xl text-[#79694D]'>Somewhere between memory and imagination...</p>
      </div>
      </section>

      <motion.button className='flex bg-[#813f3c] text-[#F3E5CE] w-25 h-10 label text-xs self-center mb-5 p-2 [clip-path:polygon(0_8%,97%_0,100%_92%,0_100%)] '>WANDER IN <img src={rightArrowWhite} alt="" className='size-3'/></motion.button>



        {/* footer */}
    <footer className="flex justify-center items-center text-xs label text-[#DDC9A7] bg-[#302d25] h-[7vh]">
      <p>THE ARTIST'S MIND ✳ · A UNIVERSITY ART EXHIBITION</p>
    </footer>
    </main>
  )
}

export default Home