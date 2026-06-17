import React, { useState } from "react";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Box, Stack } from "@mui/material";
import Header from "../../components/Header";

// بيانات الأسئلة (أسئلة واقعية ومفيدة)
const faqData = [
  {
    id: "panel1",
    title: "What is this platform about?",
    subtitle: "Learn web development step by step",
    details:
      "This platform is designed to help you learn web development from scratch. You will start with the basics of computer science, then move on to HTML, CSS, JavaScript, and later advanced frameworks like React and Node.js.",
  },
  {
    id: "panel2",
    title: "Do I need prior experience?",
    subtitle: "Beginner friendly",
    details:
      "No prior programming knowledge is required. The courses are structured for complete beginners, but they also include advanced tracks for experienced learners who want to improve their skills.",
  },
  {
    id: "panel3",
    title: "How can I track my progress?",
    subtitle: "Save your learning journey",
    details:
      "Your progress is automatically saved as you complete lessons and quizzes. You can always continue where you left off, and check your learning dashboard for detailed statistics.",
  },
  {
    id: "panel4",
    title: "Will I get a certificate?",
    subtitle: "Proof of completion",
    details:
      "Yes, after successfully completing a course or track, you will receive a certificate of completion that you can download and share on LinkedIn or with potential employers.",
  },
  {
    id: "panel5",
    title: "Is the platform free?",
    subtitle: "Pricing information",
    details:
      "Most of the beginner-level content is free. Advanced courses, mentorship, and project reviews may require a paid subscription. We also offer scholarships for students in need.",
  },
];

const FAQ = () => {
  const [expanded, setExpanded] = useState(faqData[0].id);

  // للتحكم في فتح/إغلاق الـ Accordion
  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box>
      {/* عنوان الصفحة */}
      <Header title="FAQ" subTitle="Frequently Asked Questions Page" />

      {/* قائمة الأسئلة */}
      <Stack direction="column" gap={2}>
        {faqData.map((item, index) => (
          <Accordion
            key={item.id}
            expanded={expanded === item.id}
            defaultExpanded={index === 0} // أول سؤال يكون مفتوح افتراضياً
            onChange={handleChange(item.id)}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`${item.id}-content`}
              id={`${item.id}-header`}
            >
              {/* العنوان */}
              <Typography sx={{ width: "33%", flexShrink: 0 }}>
                {item.title}
              </Typography>

              {/* الوصف الصغير */}
              <Typography sx={{ color: "text.secondary" }}>
                {item.subtitle}
              </Typography>
            </AccordionSummary>

            {/* التفاصيل */}
            <AccordionDetails>
              <Typography>{item.details}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    </Box>
  );
};

export default FAQ;
