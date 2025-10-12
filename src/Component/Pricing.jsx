import React from "react";
import VerifiedIcon from "@mui/icons-material/Verified";
import DangerousIcon from "@mui/icons-material/Dangerous";
import { Link } from "react-router";
import { motion } from "framer-motion";
const Pricing = () => {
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
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
  // pricing//
  return (
    <div>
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
    </div>
  );
};

export default Pricing;
