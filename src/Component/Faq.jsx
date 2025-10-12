import React, { useState } from "react";
import { motion } from "framer-motion";
import AddIcon from "@mui/icons-material/Add";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import RemoveIcon from "@mui/icons-material/Remove";
const Faq = () => {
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
  return (
    <div>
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
    </div>
  );
};

export default Faq;
