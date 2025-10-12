import { Link } from "react-router";
import { motion } from "framer-motion";
const Banner = () => {
  //Animation Home
  const floatAnimation = {
    y: [0, -20, 0], // تتحرك للأعلى 20px وترجع
    transition: {
      duration: 5, // مدة الحركة الكاملة
      repeat: Infinity, // تكرار لا نهائي
      ease: "easeInOut",
    },
  };
  //Animation Home
  return (
    <div>
      {/* Home */}
      <div
        id="home"
        className="relative bg-[#032212] h-[155vh] !pt-[100px] !mb-[500px] bg-[url('/image/header-bg.avif')] bg-cover bg-center rounded-b-[32px]"
      >
        <div className="absolute left-[-76px] top-[-80px] size-[224px] rounded-full bg-[#aedf33] blur-[80px]"></div>
        <div className="absolute right-[4%] bottom-[30%] size-[224px] rounded-full bg-[#aedf33] blur-[80px]"></div>
        <div className="relative flex flex-col items-center !pt-[90px]">
          <div className="text-center">
            <h1 className="text-[3.25rem] font-bold text-white">
              Scheduling That Fits Your <br /> Business
            </h1>
            <p className="!pt-[15px] text-[15px] font-bold text-white">
              A powerful, flexible platform that integrates seamlessly with your
              workflow and puts you in control of <br /> every appointment.
            </p>
            <div className="!pt-[30px] flex justify-center items-center gap-3">
              <Link>
                <button className="cursor-pointer h-[38px] border text-[#aedf33] text-[.875rem] font-[500] !px-[1.5rem] rounded-[38px]">
                  Contact us
                </button>
              </Link>
              <Link>
                <button className="cursor-pointer text-[.875rem] text-black font-[500] bg-[#aedf33] !px-[24px] rounded-[38px] h-[40px]">
                  Start Now
                </button>
              </Link>
            </div>
          </div>

          {/* الصور */}
          <div className="flex justify-center items-center !py-[120px] relative">
            <div className="relative w-[1155px] h-[838px]">
              <motion.div
                animate={floatAnimation}
                className="absolute inset-0 -top-10 -left-10 -right-10 -bottom-10 bg-[#ffffff1a] backdrop-blur-[30.25px] rounded-[1.25rem]"
              />
              <motion.div
                animate={floatAnimation}
                className="absolute inset-0 -top-5 -left-5 -right-5 -bottom-5 bg-[#ffffff1a] backdrop-blur-[30.25px] rounded-[1.25rem]"
              />
              <motion.div
                animate={floatAnimation}
                className="absolute inset-0 rounded-[1.25rem] overflow-hidden"
              >
                <img
                  src="/image/preview-image.avif"
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
        {/* //Home// */}
      </div>
      {/* Home */}
    </div>
  );
};

export default Banner;
