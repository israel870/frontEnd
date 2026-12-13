import { link, section } from "motion/react-client";
import React from "react";
import { Link } from "react-router-dom";
import Arrow from "../assets/left-arrow.png";
import galleryOne from "../assets/gallery_01.png";
import galleryTwo from "../assets/gallery_02.png";
import galleryThree from "../assets/gallery_03.png";
import rightArrow from "../assets/rightUpArrow.png"
import { motion } from "motion/react";

const Gallery = () => {
  return (
 <>
    <main className="bg-[#E8DBC0]  pt-16 px-8 flex flex-col gap-7 md:h-screen md:px-25">
      {/* link back */}
      <Link className="text-xl text-[#803E3B] handwritten flex gap-2" to={'/'}>
        <img src={Arrow} alt="" width={"20px"} />
        back
      </Link>

      {/* gallery label */}
      <p className="label text-xs text-[#94724C]">
        THE COLLECTION · ROOM WITHOUT WALLS
      </p>

      {/* gallery header */}
      <h1 className="text-[#813F3C] main-title text-5xl font-extralight md:text-[clamp(2rem,6vw,4.5rem)] md:w-6/10 xl:w-5/10">
        Fragments of another world
      </h1>
      {/* gallery description */}
      <p className="cormorant-italic text-[#76664D] text-[18px] md:w-5/12">
        Not everything belongs in a frame. Some things are memories, some are
        accidents, and some are waiting to be discovered.
      </p>

      {/* gallery */}
      <div className="flex flex-col md:flex-row  md:w-full justify-center items-center gap-6 md:justify-center self-center">
       <div className="flex flex-col sm:flex-row gap-8">
         <motion.div className="flex flex-col justify-center items-start p-2 pb-5 bg-[#f3e8d4] w-45 h-58 shadow-2xl" initial={{rotate:-6}} whileHover={{rotate:0}} transition={{ease:'easeIn',duration:0.5}}>
          <img src={galleryOne} alt="" width={"178px"} className="h-54" />
          <p className="handwritten text-black">01 / The face I remember</p>
        </motion.div>
        <motion.div className="flex flex-col justify-center items-start p-2 pb-5 bg-[#f3e8d4] w-45 h-58 shadow-2xl" initial={{rotate:6}} whileHover={{rotate:0}} transition={{ease:'easeIn',duration:0.5}}>
          <img src={galleryTwo} alt="" width={"178px"} className="h-54" />
          <p className="handwritten text-black">02 / A garden of thoughts</p>
        </motion.div>
       </div>
        <motion.div className="flex flex-col justify-center items-start p-2 pb-5 bg-[#f3e8d4] w-45 h-58 shadow-2xl" initial={{roatate:-8}} whileHover={{rotate:0}} transition={{ease:'easeIn',duration:0.5}}>
          <img src={galleryThree} alt="" width={"178px"} className="h-54" />
          <p className="handwritten text-black">03 / Things without names</p>
        </motion.div>
      </div>
      <Link to={'/registration'} className="text-[#803E3C] flex handwritten text-2xl underline decoration-wavy decoration-[3px] underline-offset-[5px] decoration-[#803E3C] mb-16">Perhaps you belong in this story too <img src={rightArrow} alt="" width={'20px'}  /></Link>
    </main>
    
    {/* footer */}
    <footer className="flex justify-center items-center text-xs label text-[#DDC9A7] bg-[#302d25] h-[7vh]">
      <p>THE ARTIST'S MIND ✳ · A UNIVERSITY ART EXHIBITION</p>
    </footer>
    </>
  );
};

export default Gallery;
