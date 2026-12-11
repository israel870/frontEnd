import { link, section } from "motion/react-client";
import React from "react";
import { Link } from "react-router-dom";
import Arrow from "../assets/left-arrow.png";
import galleryOne from "../assets/gallery_01.png";
import galleryTwo from "../assets/gallery_02.png";
import galleryThree from "../assets/gallery_03.png";
import { motion } from "motion/react";

const Gallery = () => {
  return (
    <main className="bg-[#E8DBC0]  pt-16 px-8 flex flex-col gap-7 md:h-[90vh] md:px-25">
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
         <motion.div className="flex flex-col justify-center items-start p-2 pb-5 bg-[#f3e8d4] w-45 h-58 " initial={{rotate:-6}}>
          <img src={galleryOne} alt="" width={"178px"} className="h-54" />
          <p className="handwritten text-black">01 / The face I remember</p>
        </motion.div>
        <motion.div className="flex flex-col justify-center items-start p-2 pb-5 bg-[#f3e8d4] w-45 h-58" initial={{rotate:6}}>
          <img src={galleryTwo} alt="" width={"178px"} className="h-54" />
          <p className="handwritten text-black">02 / A garden of thoughts</p>
        </motion.div>
       </div>
        <motion.div className="flex flex-col justify-center items-start p-2 pb-5 bg-[#f3e8d4] w-45 h-58" initial={{roatate:-6}}>
          <img src={galleryThree} alt="" width={"178px"} className="h-54" />
          <p className="handwritten text-black">03 / Things without names</p>
        </motion.div>
      </div>
    </main>
  );
};

export default Gallery;
