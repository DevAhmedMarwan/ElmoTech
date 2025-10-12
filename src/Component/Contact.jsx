import React from "react";
import { Link } from 'react-router';

const Contact = () => {
  return (
    <div>
      {/*Contact*/}
      <div
        id="contact"
        className="relative bg-[#032212]  rounded-[30px] overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            className="bg-cover bg-center w-full h-full"
            src="image/header-bg.avif"
            alt=""
          />
        </div>
        <div className="absolute md:-right-[10%] -right-[20%] md:-top-[25%] -top-[35%] w-[250px] h-[250px] rounded-full bg-[#aedf33] blur-[50px] z-20"></div>

        <div className="flex flex-col items-center h-[358px] !pt-[40px] rounded-[30px]">
          <h3 className="text-[60px] text-white font-bold text-center leading-[4rem] !pb-[10px]">
            Plans That Grow With Your <br /> Business.
          </h3>
          <p className="text-[20px] !mb-[0.25rem] text-center text-white max-w-[700px]">
            Flexible plans built to grow with you. Whether you're launching or
            expanding, we've got the right <br /> solution for your appointment
            needs.
          </p>
          <div className="!pt-[30px] flex justify-center items-center gap-3">
            <Link href="#">
              <button className="cursor-pointer h-[38px] border text-[#aedf33] text-[.875rem] font-[500] !px-[1.5rem] rounded-[38px]">
                Contact us
              </button>
            </Link>
            <Link href="#">
              <button className="cursor-pointer text-[.875rem] text-black font-[500] bg-[#aedf33] !px-[24px] rounded-[38px] h-[40px]">
                Start Now
              </button>
            </Link>
          </div>
        </div>
      </div>
      {/*Contact*/}
    </div>
  );
};

export default Contact;
