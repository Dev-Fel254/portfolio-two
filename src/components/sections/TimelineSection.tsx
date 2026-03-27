import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const timelineEvents = [
  {
    date: "January 2026 - Present",
    title: "Graduate ICT Trainee - Kenya Leather Development Council",
    description:
      "Provided full IT operations support for the entire company's infrastructure, managed Microsoft 365 and Active Directory accounts, kept an eye on network performance, and fixed technical problems to make sure the system was always available.",
  },
  {
    date: "May 2025 - Present",
    title: "Ministry of Foreign Affairs – ICT Department",
    description:
      "Set up a ticketing system to make ICT support tasks easier, gave first-line technical support, and kept the ministry's network infrastructure up to date.",
  },
  {
    date: "June 2024 - April 2025",
    title: "Royal Smiles Dental Clinic – ICT Support Officer",
    description:
      "Provided technical help to staff, kept the clinic's systems and networks running, and ran digital platforms to make sure everything went smoothly.",
  },
];

const TimelineSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
  });

  return (
    <section id="timeline" ref={ref} className="py-16 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-center mb-8"
        >
          My Timeline
        </motion.h2>
        <VerticalTimeline lineColor={"hsl(var(--border))"}>
          {timelineEvents.map((event, index) => (
            <VerticalTimelineElement
              key={index}
              className="vertical-timeline-element--work"
              date={event.date}
              iconStyle={{ background: 'hsl(var(--orange))', color: 'hsl(var(--card-foreground))' }}
              contentStyle={{ background: 'hsl(var(--card))', color: 'hsl(var(--card-foreground))' }}
              contentArrowStyle={{ borderRight: '7px solid  hsl(var(--card))' }}
            >
              <h3 className="vertical-timeline-element-title">
                {event.title}
              </h3>
              <p>{event.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </section>
  );
};

export default TimelineSection;
