import React from 'react'

const Home = () => {
  return (
    <main className='flex flex-col'>
      <section className='bg-[#E9DCC1] h-lvh w-full p-3'>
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
    </main>
  )
}

export default Home