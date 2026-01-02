import React from "react";
import { motion } from "framer-motion";
import AcUnitIcon from "@mui/icons-material/AcUnit";
const Features = () => {
  return (
    <div>
      {/* Features */}
      <div id="features" className="!mt-[100px] !mb-[200px]">
        <div className="">
          <p className="bg-[#aedf33] !px-[1rem] !py-[.5rem] rounded-[38px] border border-[#032212] inline">
            Features
          </p>
          <h1 className="!py-[8px] text-[3.75rem] font-bold">
            Focused Features, Real Impact.
          </h1>
          <h2 className="!pb-[70px] font-[400] text-[1.25rem]">
            Streamline your business operations with our powerful booking
            system, designed to enhance efficiency and customer satisfaction.
          </h2>
        </div>
        <div className="border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !mb-[30px] overflow-hidden">
          <motion.div className="flex justify-between rounded-[20px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.01]">
            {/* النص */}
            <motion.div
              className="!p-[20px]"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <div className="bg-[oklch(20.8%_.042_265.755)] rounded-[10px] !py-[15px] !px-[18px] inline-block text-[#aedf33]">
                <AcUnitIcon />
              </div>
              <h3 className="!py-[17px] font-bold text-4xl">Truck</h3>
              <p className="w-[400px] text-lg font-medium text-[oklch(55.4%_.046_257.417)]">
                Streamline your business operations with our powerful booking
                system, designed to enhance efficiency and customer
                satisfaction.
              </p>
            </motion.div>

            {/* الصور */}
            <motion.div
              className="relative flex justify-center !px-[40px] !pt-[79px] overflow-hidden"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {/* الصورة الأساسية */}
              <motion.img
                className="w-[917px] h-[407px] relative z-30 rounded-tl-3xl rounded-tr-3xl shadow-[0_10px_40px_rgba(174,223,51,0.3)] object-cover"
                src="/image/Features-Track (1).webp"
                alt="Main Feature"
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* الصورة اليمين */}
              <motion.img
                className="w-[90%] absolute top-[140px] rotate-6 z-20 shadow-[0_4px_20px_rgba(174,223,51,0.2)] object-cover"
                src="/image/Features-Track (2).webp"
                alt="Feature Right"
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* الصورة الشمال */}
              <motion.img
                className="w-[90%] absolute top-[140px] -rotate-6 z-20 shadow-[0_4px_20px_rgba(174,223,51,0.2)] object-cover"
                src="/image/Features-Track (3).webp"
                alt="Feature Left"
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ################################################## */}
        <div className="flex gap-6">
          {/* ====== الديف الأول - ييجي من الشمال ====== */}
          <motion.div
            className="relative overflow-hidden flex flex-col gap-10 border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !p-[20px]"
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {/* خلفيات وزينة */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#3333332c] to-transparent"></div>
            <div className="absolute -right-[10%] -bottom-[10%] z-1 size-[224px] rounded-full bg-[#aedf33] blur-[80px]"></div>

            {/* المحتوى الرئيسي */}
            <div>
              <div className="bg-[oklch(20.8%_.042_265.755)] rounded-[10px] !py-[15px] !px-[18px] inline-block text-[#aedf33]">
                <AcUnitIcon />
              </div>
              <h3 className="!py-[5px] font-bold text-4xl">Custom Colors</h3>
              <p className="w-[750px] text-lg font-medium text-[oklch(55.4%_.046_257.417)]">
                Streamline your business operations with our powerful booking
                system, designed to enhance efficiency and customer
                satisfaction.
              </p>
            </div>

            {/* ====== الألوان - تطلع من تحت بعد الديف ====== */}
            <motion.div
              className="flex gap-13 justify-end"
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }} // بعد الديف
              viewport={{ once: true }}
            >
              {[
                "rgb(0,85,204)",
                "rgb(130,112,219)",
                "rgb(179,134,0)",
                "rgb(229,105,16)",
                "rgb(205,81,157)",
                "rgb(201,55,44)",
              ].map((color, index) => (
                <motion.div
                  key={index}
                  style={{ backgroundColor: color }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.1 * index,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  whileHover={{ scale: 1.15 }}
                  className="w-6 h-6 rounded-full cursor-pointer"
                />
              ))}
            </motion.div>

            {/* ====== الصور تحت الكورة - ييجي من الشمال ====== */}
            <motion.div
              className="flex justify-end gap-3"
              initial={{ x: -80, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.8, ease: "easeOut" }} // بعد الكور
              viewport={{ once: true }}
            >
              <motion.img
                className="w-[128px] h-[90px]"
                src="/image/serv_1.webp"
                alt=""
              />
              <motion.img
                className="w-[128px] h-[90px]"
                src="/image/serv_2.webp"
                alt=""
              />
              <motion.img
                className="w-[128px] h-[90px]"
                src="/image/serv_3.webp"
                alt=""
              />
            </motion.div>
          </motion.div>

          {/* ====== الديف الثاني - ييجي من اليمين ====== */}
          <motion.div
            className="flex border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !p-[20px] w-[850px] justify-between"
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <div>
              <div className="bg-[oklch(20.8%_.042_265.755)] rounded-[10px] !py-[15px] !px-[18px] inline-block text-[#aedf33]">
                <AcUnitIcon />
              </div>
              <h3 className="!py-[6px] font-bold text-4xl">Responsive</h3>
              <p className="w-[280px] text-lg font-medium text-[oklch(55.4%_.046_257.417)]">
                Streamline your business operations with our powerful booking
                system, designed to enhance efficiency and customer
                satisfaction.
              </p>
            </div>
            <div className="flex !pt-[80px]">
              <img
                className="w-[372px] h-[278px]"
                src="/image/responsive.webp"
                alt=""
              />
            </div>
          </motion.div>
        </div>
      </div>
      {/* Features */}
    </div>
  );
};

export default Features;
