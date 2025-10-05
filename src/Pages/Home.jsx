import React from "react";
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
export default function Home() {
  const [expanded1, setExpanded1] = React.useState(false);
  const [expanded2, setExpanded2] = React.useState(false);
  const [expanded3, setExpanded3] = React.useState(false);
  const [expanded4, setExpanded4] = React.useState(false);
  const [expanded5, setExpanded5] = React.useState(false);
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
          <div className="flex justify-center items-center !py-[120px]">
            <div className="relative w-[1155px] h-[838px]">
              {/* الأصفر */}
              <div className="absolute inset-0 -top-10 -left-10 -right-10 -bottom-10 bg-[#ffffff1a] backdrop-blur-[30.25px] rounded-[1.25rem]"></div>

              {/* الأزرق */}
              <div className="absolute inset-0 -top-5 -left-5 -right-5 -bottom-5 bg-[#ffffff1a] backdrop-blur-[30.25px] rounded-[1.25rem]"></div>

              {/* الصورة الأصلية */}
              <div className="absolute inset-0 rounded-[1.25rem] overflow-hidden">
                <img
                  src="/image/preview-image.avif"
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
        {/* //Home// */}
      </div>
      {/* Home */}
      {/* Features */}
      <div id="features" className="!mt-[100px]">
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
        <div className="flex border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !mb-[30px] justify-between">
          <div className="!p-[20px]">
            <div className="bg-[oklch(20.8%_.042_265.755)] rounded-[10px] !py-[15px] !px-[18px] inline-block text-[#aedf33]">
              <AcUnitIcon />
            </div>
            <h3 className="!py-[17px] font-bold text-4xl">Truck</h3>
            <p className="w-[400px] text-lg font-medium text-[oklch(55.4%_.046_257.417)]">
              Streamline your business operations with our powerful booking
              system, designed to enhance efficiency and customer satisfaction.
            </p>
          </div>
          <div className="relative flex justify-center !px-[40px] !pt-[79px] overflow-hidden">
            <img
              className="w-[917px] h-[407px] relative z-30 rounded-tl-3xl rounded-tr-3xl shadow-[0_10px_40px_rgba(174,223,51,0.3)]"
              src="/image/Features-Track (1).webp"
              alt="Main Feature"
            />

            <img
              className="w-[90%] absolute top-[140px] rotate-6 z-20 shadow-[0_4px_20px_rgba(174,223,51,0.2)]"
              src="/image/Features-Track (2).webp"
              alt="Feature Right"
            />

            <img
              className="w-[90%] absolute top-[140px] -rotate-6 z-20 shadow-[0_4px_20px_rgba(174,223,51,0.2)]"
              src="/image/Features-Track (3).webp"
              alt="Feature Left"
            />
          </div>
        </div>
        <div className="flex gap-6">
          <div className="relative overflow-hidden flex flex-col gap-10 border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !p-[20px]">
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#3333332c] to-transparent"></div>
            <div className="absolute -right-[10%] -bottom-[10%] z-1 size-[224px] rounded-full bg-[#aedf33] blur-[80px]"></div>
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
            <div className="">
              <div className="flex gap-13 justify-end !pb-[13px]">
                <div className="w-6 h-6 rounded-full bg-[rgb(0,_85,_204)]"></div>
                <div className="w-6 h-6 rounded-full bg-[rgb(130,_112,_219)]"></div>
                <div className="w-6 h-6 rounded-full bg-[rgb(179,_134,_0)]"></div>
                <div className="w-6 h-6 rounded-full bg-[rgb(229,_105,_16)]"></div>
                <div className="w-6 h-6 rounded-full bg-[rgb(205,_81,_157)]"></div>
                <div className="w-6 h-6 rounded-full bg-[rgb(201,_55,_44)]"></div>
              </div>
              <div className="flex justify-end gap-3">
                <div>
                  <img
                    className="w-[128px] h-[90px]"
                    src="public\image\serv_1.webp"
                    alt=""
                  />
                </div>
                <div>
                  <img
                    className="w-[128px] h-[90px]"
                    src="public\image\serv_2.webp"
                    alt=""
                  />
                </div>
                <div>
                  <img
                    className="w-[128px] h-[90px]"
                    src="public\image\serv_3.webp"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="flex border border-[oklch(92.9%_.013_255.508)] rounded-[20px] !p-[20px]">
            <div className="">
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
                src="public\image\responsive.webp"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      {/* Features */}
      {/* Pricing */}
      <div id="pricing" className="bg-[#333333]/4 !my-[50px] !py-[50px]">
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
        <div className="flex gap-4">
          <div className="border border-[oklch(92.9%_.013_255.508)] relative rounded-[1.5rem] !p-[1.5rem] w-[487px] min-h-[668px] bg-white overflow-hidden">
            <div className="absolute -right-[15%] -top-[15%] size-[200px] rounded-full bg-[#aedf33] blur-[80px]"></div>
            <div>
              <h2 className="font-bold text-[1.875rem] !mb-[0.5rem] ">
                Starter plan
              </h2>
              <p className="text-[1.125rem] !mb-[0.5rem] text-[oklch(55.4%_.046_257.417)]">
                Perfect for small business and personal appointments.
                description text
              </p>
              <p className="font-bold text-[1.875rem] text-[oklch(55.4%_.046_257.417)] !mb-[10px]">
                EGP 499 / Monthly
              </p>
              <Link className="">
                <button className="!mb-[20px] text-[#aedf33] font-bold text-[16px] !px-[1.5rem] bg-[#032212] rounded-[38px] block !py-[0.5rem] text-center">
                  Start Now
                </button>
              </Link>
            </div>
            <div className="flex flex-col gap-2 !pb-[15px]">
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  {" "}
                  +2000 appointment in month.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  More than 5 devices.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  100% increase in user engagement.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Monthly revenue exceeded projections.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Launch of 3 new features.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  10% decrease in churn rate.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Expanded market reach to 4 new regions.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Over 1 million downloads.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Introduced AI-driven recommendations.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Enhanced user satisfaction ratings.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <DangerousIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Secured partnerships with 5 major brands.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <DangerousIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Completed user research with 500 participants.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <DangerousIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Achieved 99.9% uptime over the last quarter.
                </div>
              </div>
            </div>
          </div>
          <div className="border border-[oklch(92.9%_.013_255.508)] relative rounded-[1.5rem] !p-[1.5rem] w-[487px] min-h-[668px] bg-[#032212] overflow-hidden">
            <div className="absolute -right-[15%] -top-[15%] size-[200px] rounded-full bg-[#aedf33] blur-[80px]"></div>
            <div>
              <h2 className="font-bold text-[1.875rem] !mb-[0.5rem] text-white">
                Professional plan
              </h2>
              <p className="text-[1.125rem] !mb-[0.5rem] text-white">
                Built for businesses that manage multiple services, staff, and
                clients with ease.
              </p>
              <p className="font-bold text-[1.875rem] text-[oklch(55.4%_.046_257.417)] !mb-[10px]">
                EGP <span className="text-white">999</span> / Monthly
              </p>
              <Link>
                <button className="!mb-[20px] bg-[#aedf33] font-bold text-[16px] !px-[1.5rem] text-[#032212] rounded-[38px] block !py-[0.5rem] text-center">
                  Start Now
                </button>
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  +2000 appointment in month.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  More than 5 devices.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  100% increase in user engagement.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Monthly revenue exceeded projections.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Launch of 3 new features.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  10% decrease in churn rate.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Expanded market reach to 4 new regions.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Over 1 million downloads.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Introduced AI-driven recommendations.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Enhanced user satisfaction ratings.
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600] text-white">
                  Secured partnerships with 5 major brands.
                </div>
              </div>
            </div>
          </div>
          <div className="border border-[oklch(92.9%_.013_255.508)] w-[487px] min-h-[668px] rounded-[1.5rem] !p-[1.5rem] bg-white overflow-hidden relative">
            <div className="absolute -right-[15%] -top-[15%] size-[200px] rounded-full bg-[#aedf33] blur-[80px]"></div>
            <div>
              <h2 className="font-bold text-[1.875rem] !mb-[0.5rem] ">
                Custom plan
              </h2>
              <p className="text-[1.125rem] !mb-[0.5rem] text-[oklch(55.4%_.046_257.417)]">
                Built for organizations that need more than a standard solution.
              </p>
              <p className="font-bold text-[1.875rem] text-[oklch(55.4%_.046_257.417)] !mb-[10px]">
                Custom / Monthly
              </p>
              <Link>
                <button className="!mb-[20px] text-[#aedf33] font-bold text-[16px] !px-[1.5rem] bg-[#032212] rounded-[38px] block !py-[0.5rem] text-center">
                  Custom
                </button>
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  Unlimited appointments per month
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  100%+ user engagement boost
                </div>
              </div>
              <div className="flex gap-1.5 items-center">
                <div>
                  <VerifiedIcon />
                </div>
                <div className="text-[16px] font-[600]">
                  3+ new features launched
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*Pricing*/}
      {/*FAQ*/}
      <div id="faq" className="!mb-[10rem]">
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
        <div className="Accordion">
          <Accordion
            expanded={expanded1}
            onChange={() => setExpanded1((prev) => !prev)}
            className="!mb-[20px] border border-[oklch(92.9%_.013_255.508)] !py-[1rem] !px-[1.5rem] !my-0 !rounded-[16px]"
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
            <AccordionSummary aria-controls="panel1-content" id="panel1-header">
              <div className="flex gap-3 items-center">
                {expanded1 ? (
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
                  How do I create a new appointment?
                </Typography>
              </div>
            </AccordionSummary>

            <AccordionDetails>
              <Typography component="p" className="!text-[1.5rem]">
                You can create a new appointment by clicking the 'Add New
                Appointment' button, filling in the details such as date, time,
                and client information, then saving it.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded2}
            onChange={() => setExpanded2((prev) => !prev)}
            className="!mb-[20px] border border-[oklch(92.9%_.013_255.508)] !py-[1rem] !px-[1.5rem] !my-0 !rounded-[16px]"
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
            <AccordionSummary aria-controls="panel1-content" id="panel1-header">
              <div className="flex gap-3 items-center">
                {expanded2 ? (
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
                  What are the steps to reschedule an appointment?
                </Typography>
              </div>
            </AccordionSummary>

            <AccordionDetails>
              <Typography component="p" className="!text-[1.5rem]">
                To reschedule an appointment, go to your appointments list,
                select the appointment you want to change, click 'Reschedule',
                choose the new date and time, then confirm the changes.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded3}
            onChange={() => setExpanded3((prev) => !prev)}
            className="!mb-[20px] border border-[oklch(92.9%_.013_255.508)] !py-[1rem] !px-[1.5rem] !my-0 !rounded-[16px]"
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
            <AccordionSummary aria-controls="panel1-content" id="panel1-header">
              <div className="flex gap-3 items-center">
                {expanded3 ? (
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
                  How can I cancel an existing appointment?
                </Typography>
              </div>
            </AccordionSummary>

            <AccordionDetails>
              <Typography component="p" className="!text-[1.5rem]">
                You can cancel an appointment by opening your appointments list,
                selecting the appointment, and clicking the 'Cancel' button.
                Confirm the cancellation to complete the process.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded4}
            onChange={() => setExpanded4((prev) => !prev)}
            className="!mb-[20px] border border-[oklch(92.9%_.013_255.508)] !py-[1rem] !px-[1.5rem] !my-0 !rounded-[16px]"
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
            <AccordionSummary aria-controls="panel1-content" id="panel1-header">
              <div className="flex gap-3 items-center">
                {expanded4 ? (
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
                  Where can I find my upcoming appointments?{" "}
                </Typography>
              </div>
            </AccordionSummary>

            <AccordionDetails>
              <Typography component="p" className="!text-[1.5rem]">
                You can find your upcoming appointments in the 'My Appointments'
                section of your account, where they are listed with details such
                as date, time, and location.
              </Typography>
            </AccordionDetails>
          </Accordion>

          <Accordion
            expanded={expanded5}
            onChange={() => setExpanded5((prev) => !prev)}
            className="!mb-[20px] border border-[oklch(92.9%_.013_255.508)] !py-[1rem] !px-[1.5rem] !my-0 !rounded-[16px]"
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
            <AccordionSummary aria-controls="panel1-content" id="panel1-header">
              <div className="flex gap-3 items-center">
                {expanded5 ? (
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
                  Where can I find my upcoming appointments?{" "}
                </Typography>
              </div>
            </AccordionSummary>

            <AccordionDetails>
              <Typography component="p" className="!text-[1.5rem]">
                If you forget your appointment, contact the service provider as
                soon as possible to explain the situation and see if you can
                reschedule.
              </Typography>
            </AccordionDetails>
          </Accordion>
        </div>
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
