import React from "react";
import { Link } from "react-router-dom";
import leftArrow from "../assets/left-arrow.png";

const Registration = () => {
  return (
    <main className="bg-[#d9c7a5] h-[90vh]">
      <Link to={"/"} className="handwritten flex text-[#803E3B] text-xl">
        <img src={leftArrow} alt="" width={"25px"} />
        wander back
      </Link>
      <p className=" label text-xs text-[#94724C]">
        A PERSONAL INVITATION{" "}
      </p>
      <h1 className="main-title text-[#813F3C] text-5xl">Come be part of the story.</h1>
      <p className="text-xl cormorant-italic text-[#76664D]">Twenty invitations. One unforgettable gathering.</p>

      {/* footer */}
      {/* <footer className="flex justify-center items-center text-xs label text-[#DDC9A7] bg-[#302d25] h-[7vh]">
      <p>THE ARTIST'S MIND ✳ · A UNIVERSITY ART EXHIBITION</p>
    </footer> */}
    </main>
  );
};

export default Registration;
