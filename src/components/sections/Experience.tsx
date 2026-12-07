import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { ReadMore, mobileClamp } from "../ui/ReadMore";
import { experiences, type Experience as ExperienceItem } from "../../data/experience";

function ExperienceEntry({ item, index }: { item: ExperienceItem; index: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="relative"
      initial={reduceMotion ? false : { opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: reduceMotion ? 0 : 0.7, delay: index * 0.15, ease: [0.215, 0.61, 0.355, 1.0] }}
    >
      <motion.div
        className="top-1.5 -left-[2.35rem] absolute bg-[#0a0a0a] border-[#4a7a7c] border-2 rounded-full w-2.5 h-2.5"
        initial={reduceMotion ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.4, delay: index * 0.15 + 0.3, ease: "backOut" }}
      />
      <div className="flex sm:flex-row flex-col sm:justify-between sm:items-start gap-1 mb-1">
        <h3 className="font-bold text-white text-xl md:text-2xl">{item.title}</h3>
        <span className="sm:mt-1 text-[#8f8f8f] text-label shrink-0">{item.dateRange}</span>
      </div>
      <p className="mb-3 text-[#7a9fa0] text-sm">
        {item.company}{item.location ? ` / ${item.location}` : ""}
      </p>
      <ReadMore buttonClassName="pl-6">
        {(expanded) => (
          <ul className="space-y-2 max-w-3xl">
            {item.bullets.map((bullet, bulletIndex) => (
              <motion.li
                key={bulletIndex}
                className={`items-start gap-3 text-[#fafafa]/80 text-sm ${expanded || bulletIndex === 0 ? "flex" : "hidden sm:flex"}`}
                initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.4, delay: index * 0.15 + bulletIndex * 0.07 + 0.4 }}
              >
                <span className="mt-0.5 font-mono text-[#8f8f8f] text-xs shrink-0">-</span>
                <span className={mobileClamp(expanded)}>{bullet}</span>
              </motion.li>
            ))}
          </ul>
        )}
      </ReadMore>
    </motion.div>
  );
}

export function Experience() {
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();
  const visibleExperiences = experiences.filter((item) =>
    ["taqat-software-engineering-intern", "masar-frontend-developer", "gaza-sky-geeks-frontend-engineer"].includes(item.id),
  );
  const hiddenExperiences = [
    "gaza-sky-geeks-react-developer",
    "areisto-full-stack-intern",
  ].flatMap((id) => experiences.filter((item) => item.id === id));

  return (
    <section id="experience" className="px-6 md:px-12 lg:px-20 pb-28 md:pb-40">
      <div className="mx-auto max-w-7xl">
        <SectionLabel text="Experience" />
        <motion.h2
          className="mb-16 text-headline text-white"
          initial={reduceMotion ? false : { y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.215, 0.61, 0.355, 1.0] }}
        >
          Where I’ve made an impact
        </motion.h2>

        <div className="relative">
          <motion.div
            className="top-2 bottom-2 left-[5px] absolute bg-[#222] w-px"
            initial={reduceMotion ? false : { scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeOut", delay: 0.2 }}
          />
          <div className="space-y-10 pl-10">
            {visibleExperiences.map((item, index) => (
              <ExperienceEntry key={item.id} item={item} index={index} />
            ))}
            <AnimatePresence initial={false}>
              {showAll && hiddenExperiences.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <ExperienceEntry item={item} index={index + visibleExperiences.length} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
        <div className="flex justify-center mt-12">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="group inline-flex items-center gap-3 bg-bluegray-900/75 hover:bg-bluegray-900 hover:shadow-[0_0_28px_rgba(115,161,177,0.2)] px-7 py-3.5 border border-bluegray-700 hover:border-teal/60 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-light/70 font-medium text-bluegray-300 hover:text-white text-sm transition-all duration-300 motion-reduce:transition-none"
          >
            {showAll ? "Show less" : `Show ${hiddenExperiences.length} more`}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
              className={`transition-transform duration-300 motion-reduce:transition-none ${showAll ? "rotate-180" : ""}`}
            >
              <path d="M2 4.5L6 8.5L10 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
