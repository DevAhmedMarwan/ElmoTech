import React, { useState } from "react";
import { Link } from "react-router";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import VerifiedIcon from "@mui/icons-material/Verified";
import DangerousIcon from "@mui/icons-material/Dangerous";
import AddIcon from "@mui/icons-material/Add";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import RemoveIcon from "@mui/icons-material/Remove";
import { motion } from "framer-motion";
//pricing//
const containerVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
      staggerChildren: 0.1, // كل عنصر يظهر بعد التاني
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};
// pricing//

export default function Home() {
  //faq//
  const [expanded, setExpanded] = useState({
    1: false,
    2: false,
    3: false,
    4: false,
    5: false,
  });

  const faqs = [
    {
      question: "How do I create a new appointment?",
      answer:
        "You can create a new appointment by clicking the 'Add New Appointment' button, filling in the details such as date, time, and client information, then saving it.",
    },
    {
      question: "What are the steps to reschedule an appointment?",
      answer:
        "To reschedule an appointment, go to your appointments list, select the appointment you want to change, click 'Reschedule', choose the new date and time, then confirm the changes.",
    },
    {
      question: "How can I cancel an existing appointment?",
      answer:
        "You can cancel an appointment by opening your appointments list, selecting the appointment, and clicking the 'Cancel' button. Confirm the cancellation to complete the process.",
    },
    {
      question: "Where can I find my upcoming appointments?",
      answer:
        "You can find your upcoming appointments in the 'My Appointments' section of your account, where they are listed with details such as date, time, and location.",
    },
    {
      question: "What if I forget my appointment?",
      answer:
        "If you forget your appointment, contact the service provider as soon as possible to explain the situation and see if you can reschedule.",
    },
  ];

  // faq//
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
    <>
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

            {/* ====== الصور تحت الكور - ييجي من الشمال ====== */}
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
            className="flex border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !p-[20px]"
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
      {/* Pricing */}
      <div id="pricing" className="bg-[#333333]/4 !my-[50px] !py-[100px]">
        <div className="">
          <p className="bg-[#aedf33] !px-[1rem] !py-[.5rem] rounded-[38px] border border-[#032212] inline">
            Pricing
          </p>
          <h1 className="!py-[5px] text-[3.4rem] font-bold">
            Choose the Plan That Fits Your Growth.
          </h1>
          <h2 className="!pb-[50px] font-[400] text-[1.25rem]">
            Whether you're just starting out or managing thousands of
            appointments, our pricing adapts to your business.
          </h2>
        </div>

        <div className="flex gap-4 justify-center">
          {/* ===== كارت 1 ===== */}
          <motion.div
            className="border border-[oklch(92.9%_.013_255.508)] relative rounded-[1.5rem] !p-[1.5rem] w-[487px] min-h-[668px] bg-white overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="absolute -right-[15%] -top-[15%] size-[200px] rounded-full bg-[#aedf33] blur-[80px]"></div>

            <motion.div variants={itemVariants}>
              <h2 className="font-bold text-[1.875rem] !mb-[0.5rem]">
                Starter plan
              </h2>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="text-[1.125rem] !mb-[0.5rem] text-[oklch(55.4%_.046_257.417)]">
                Perfect for small business and personal appointments.
                description text
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="font-bold text-[1.875rem] text-[oklch(55.4%_.046_257.417)] !mb-[10px]">
                EGP 499 / Monthly
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link>
                <button className="w-full cursor-pointer !mb-[20px] text-[#aedf33] font-bold text-[16px] !px-[1.5rem] bg-[#032212] rounded-[38px] block !py-[0.5rem] text-center">
                  Start Now
                </button>
              </Link>
            </motion.div>

            {/* الميزات */}
            <div className="flex flex-col gap-2">
              {[
                "+2000 appointment in month.",
                "More than 5 devices.",
                "100% increase in user engagement.",
                "Monthly revenue exceeded projections.",
                "Launch of 3 new features.",
                "10% decrease in churn rate.",
                "Expanded market reach to 4 new regions.",
                "Over 1 million downloads.",
                "Introduced AI-driven recommendations.",
                "Enhanced user satisfaction ratings.",
              ].map((text, i) => (
                <motion.div
                  key={i}
                  className="flex gap-1.5 items-center"
                  variants={itemVariants}
                >
                  <VerifiedIcon />
                  <div className="text-[16px] font-[600]">{text}</div>
                </motion.div>
              ))}

              {/* عناصر DangerousIcon */}
              {[
                "Secured partnerships with 5 major brands.",
                "Completed user research with 500 participants.",
                "Achieved 99.9% uptime over the last quarter.",
              ].map((text, i) => (
                <motion.div
                  key={i}
                  className="flex gap-1.5 items-center"
                  variants={itemVariants}
                >
                  <DangerousIcon />
                  <div className="text-[16px] font-[600]">{text}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== كارت 2 ===== */}
          <motion.div
            className="border border-[oklch(92.9%_.013_255.508)] relative rounded-[1.5rem] !p-[1.5rem] w-[487px] min-h-[668px] bg-[#032212] overflow-hidden"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="absolute -right-[15%] -top-[15%] size-[200px] rounded-full bg-[#aedf33] blur-[80px]"></div>

            <motion.div variants={itemVariants}>
              <h2 className="font-bold text-[1.875rem] !mb-[0.5rem] text-white">
                Professional plan
              </h2>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="text-[1.125rem] !mb-[0.5rem] text-white">
                Built for businesses that manage multiple services, staff, and
                clients with ease.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="font-bold text-[1.875rem] text-[oklch(55.4%_.046_257.417)] !mb-[10px]">
                EGP <span className="text-white">999</span> / Monthly
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link>
                <button className="w-full cursor-pointer !mb-[20px] bg-[#aedf33] font-bold text-[16px] !px-[1.5rem] text-[#032212] rounded-[38px] block !py-[0.5rem] text-center">
                  Start Now
                </button>
              </Link>
            </motion.div>

            {/* الميزات */}
            <div className="flex flex-col gap-2">
              {[
                "+2000 appointment in month.",
                "More than 5 devices.",
                "100% increase in user engagement.",
                "Monthly revenue exceeded projections.",
                "Launch of 3 new features.",
                "10% decrease in churn rate.",
                "Expanded market reach to 4 new regions.",
                "Over 1 million downloads.",
                "Introduced AI-driven recommendations.",
                "Enhanced user satisfaction ratings.",
                "Secured partnerships with 5 major brands.",
              ].map((text, i) => (
                <motion.div
                  key={i}
                  className="flex gap-1.5 items-center"
                  variants={itemVariants}
                >
                  <VerifiedIcon />
                  <div className="text-[16px] font-[600] text-white">
                    {text}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== كارت 3 ===== */}
          <motion.div
            className="border border-[oklch(92.9%_.013_255.508)] w-[487px] min-h-[668px] rounded-[1.5rem] !p-[1.5rem] bg-white overflow-hidden relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="absolute -right-[15%] -top-[15%] size-[200px] rounded-full bg-[#aedf33] blur-[80px]"></div>

            <motion.div variants={itemVariants}>
              <h2 className="font-bold text-[1.875rem] !mb-[0.5rem]">
                Custom plan
              </h2>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="text-[1.125rem] !mb-[0.5rem] text-[oklch(55.4%_.046_257.417)]">
                Built for organizations that need more than a standard solution.
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <p className="font-bold text-[1.875rem] text-[oklch(55.4%_.046_257.417)] !mb-[10px]">
                Custom / Monthly
              </p>
            </motion.div>
            <motion.div variants={itemVariants}>
              <Link>
                <button className="w-full cursor-pointer !mb-[20px] text-[#aedf33] font-bold text-[16px] !px-[1.5rem] bg-[#032212] rounded-[38px] block !py-[0.5rem] text-center">
                  Custom
                </button>
              </Link>
            </motion.div>

            {/* الميزات */}
            <div className="flex flex-col gap-2">
              {[
                "Unlimited appointments per month",
                "100%+ user engagement boost",
                "3+ new features launched",
              ].map((text, i) => (
                <motion.div
                  key={i}
                  className="flex gap-1.5 items-center"
                  variants={itemVariants}
                >
                  <VerifiedIcon />
                  <div className="text-[16px] font-[600]">{text}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      {/*Pricing*/}
      {/*FAQ*/}
      <div id="faq" className="!mb-[10rem] !mt-[120px]">
        <div className="">
          <p className="bg-[#aedf33] !px-[1rem] !py-[.5rem] rounded-[38px] border border-[#032212] inline">
            FAQ
          </p>
          <h1 className="!py-[5px] text-[3.4rem] font-bold">
            Frequently asked questions.
          </h1>
          <h2 className="!pb-[50px] font-[400] text-[1.25rem]">
            Whether you're just starting out or managing thousands of
            appointments, our pricing adapts to your business.
          </h2>
        </div>

        <motion.div
          className="Accordion"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: "easeOut" },
                },
              }}
            >
              <Accordion
                expanded={expanded[index + 1]}
                onChange={() =>
                  setExpanded((prev) => ({
                    ...prev,
                    [index + 1]: !prev[index + 1],
                  }))
                }
                className="!mb-[20px] border border-[oklch(92.9%_.013_255.508)] !py-[1rem] !px-[1.5rem] !rounded-[16px]"
                sx={{
                  "& .MuiAccordionSummary-root": {
                    padding: 0,
                    minHeight: "unset",
                  },
                  "& .MuiAccordionSummary-content": {
                    margin: 0,
                    alignItems: "center",
                  },
                  "&.Mui-expanded .MuiAccordionSummary-root": {
                    minHeight: "unset",
                  },
                }}
              >
                <AccordionSummary>
                  <div className="flex gap-3 items-center">
                    {expanded[index + 1] ? (
                      <div className="text-black bg-[#aedf33] !py-[6px] !px-[8px] rounded-[6px]">
                        <RemoveIcon />
                      </div>
                    ) : (
                      <AddIcon />
                    )}
                    <Typography
                      component="span"
                      className="!text-[1.875rem] !font-bold"
                    >
                      {faq.question}
                    </Typography>
                  </div>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography component="p" className="!text-[1.5rem]">
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          ))}
        </motion.div>
      </div>
      {/*FAQ*/}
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
    </>
  );
}
