import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { education, type EducationItem } from "../../data/education";

type FilterCategory = "all" | "training" | "bootcamp" | "awards" | "ai" | "language";

const filters: { category: FilterCategory; label: string }[] = [
  { category: "all", label: "All" },
  { category: "training", label: "Trainings" },
  { category: "bootcamp", label: "Bootcamps" },
  { category: "awards", label: "Awards" },
  { category: "ai", label: "Courses" },
  { category: "language", label: "Language" },
];

const categoryLabels: Record<Exclude<EducationItem["category"], "degree">, string> = {
  training: "Training",
  bootcamp: "Bootcamp",
  awards: "Award",
  ai: "Courses",
  language: "Language",
};

const orderedCredentials = (
  ["training", "bootcamp", "awards", "ai", "language"] as const
).flatMap((category) =>
  education.filter((item) => item.category === category),
);

const AUTO_SLIDE_MS = 3000;

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <path
        d={direction === "left" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PausePlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4" fill="currentColor">
      {playing ? (
        <>
          <rect x="4" y="3.5" width="2.5" height="9" rx="0.75" />
          <rect x="9.5" y="3.5" width="2.5" height="9" rx="0.75" />
        </>
      ) : (
        <path d="M4.5 3.5a.5.5 0 0 1 .76-.43l7 4.5a.5.5 0 0 1 0 .86l-7 4.5a.5.5 0 0 1-.76-.43v-9Z" />
      )}
    </svg>
  );
}

function CertificateArtwork({ item }: { item: EducationItem }) {
  return (
    <div className="relative flex flex-col justify-between bg-[radial-gradient(ellipse_at_top_right,rgba(115,161,177,0.16),transparent_55%),#111] p-6 sm:p-8 border border-[#4a7a7c]/40 rounded-xl w-full h-full overflow-hidden">
      <span
        aria-hidden="true"
        className="top-4 right-4 absolute border-[#7a9fa0]/60 border-t border-r rounded-tr-xl w-12 h-12"
      />
      <span
        aria-hidden="true"
        className="bottom-4 left-4 absolute border-[#7a9fa0]/60 border-b border-l rounded-bl-xl w-12 h-12"
      />
      <p className="font-mono text-[#9bc2cf] text-sm uppercase tracking-[0.2em]">
        {item.issuer ?? "Certificate"}
      </p>
      <h3 className="max-w-xl font-display font-bold text-white text-2xl sm:text-3xl leading-tight">
        {item.title}
      </h3>
      {item.date && <p className="text-[#b0b0b0] text-base">{item.date}</p>}
    </div>
  );
}

export function Education() {
  const reduceMotion = useReducedMotion() ?? false;
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(!reduceMotion);
  const [isInteracting, setIsInteracting] = useState(false);
  const [missingImages, setMissingImages] = useState<Set<string>>(
    () => new Set(),
  );
  const [lightboxItem, setLightboxItem] = useState<EducationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const degree = education.find((item) => item.category === "degree");
  const visibleItems =
    activeFilter === "all"
      ? orderedCredentials
      : orderedCredentials.filter((item) => item.category === activeFilter);
  const safeIndex =
    visibleItems.length > 0 ? activeIndex % visibleItems.length : 0;
  const current = visibleItems[safeIndex];
  const currentLink =
    current?.credentialType === "verify"
      ? current.credentialUrl
      : current?.pdfUrl;

  const isAutoPlaying =
    autoPlayEnabled &&
    !reduceMotion &&
    !isInteracting &&
    !lightboxItem &&
    visibleItems.length > 1;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % visibleItems.length);
    }, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, visibleItems.length, safeIndex]);

  useEffect(() => {
    if (visibleItems.length < 2) return;
    const nextItem = visibleItems[(safeIndex + 1) % visibleItems.length];
    if (nextItem?.image && !missingImages.has(nextItem.id)) {
      const preload = new Image();
      preload.src = nextItem.image;
    }
  }, [safeIndex, visibleItems, missingImages]);

  useEffect(() => {
    if (lightboxItem && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      closeRef.current?.focus();
    }
  }, [lightboxItem]);

  const markImageMissing = (id: string) => {
    setMissingImages((currentMissing) => new Set(currentMissing).add(id));
  };

  const goToPrev = () => {
    if (visibleItems.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
  };

  const goToNext = () => {
    if (visibleItems.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % visibleItems.length);
  };

  const handleFilterChange = (category: FilterCategory) => {
    setActiveFilter(category);
    setActiveIndex(0);
  };

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToNext();
    }
  };

  return (
    <section id="education" className="px-6 md:px-12 lg:px-20 pb-28 md:pb-40">
      <div className="mx-auto max-w-7xl">
        <motion.p
          className="flex items-center gap-2 mb-6 font-mono text-[#8f8f8f] text-label"
          initial={reduceMotion ? false : { opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{ duration: reduceMotion ? 0 : 0.5 }}
        >
          <span className="text-[#8f8f8f]">/ EDUCATION & CERTIFICATIONS</span>
        </motion.p>
        <motion.h2
          className="mb-14 text-headline text-white"
          initial={reduceMotion ? false : { y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -60px 0px" }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: [0.215, 0.61, 0.355, 1],
          }}
        >
          My Learning Journey
        </motion.h2>

        {degree && (
          <div className="relative flex sm:flex-row flex-col sm:justify-between sm:items-center gap-5 bg-[#121617] shadow-[0_0_36px_rgba(115,161,177,0.08)] mb-5 px-6 sm:px-8 py-5 border border-[#4a7a7c]/50 rounded-2xl overflow-hidden">
            <span
              aria-hidden="true"
              className="-top-16 -right-12 absolute bg-[#4a7a7c]/10 blur-3xl rounded-full w-48 h-48 pointer-events-none"
            />
            <div className="relative min-w-0">
              <p className="mb-1 font-mono text-[#9bc2cf] text-sm uppercase tracking-widest">
                Bachelor Degree
              </p>
              <h3 className="font-display font-bold text-white text-xl sm:text-2xl">
                {degree.title}
              </h3>
              {(degree.issuer || degree.location) && (
                <p className="mt-1 text-[#c0c0c0] text-base">
                  {[degree.issuer, degree.location].filter(Boolean).join(" · ")}
                </p>
              )}
              {degree.date && (
                <p className="mt-1 text-[#b0b0b0] text-base">{degree.date}</p>
              )}
              {degree.grade && (
                <span className="inline-flex bg-[#4a7a7c]/20 mt-3 px-4 py-2 border border-[#4a7a7c]/50 rounded-full font-bold text-[#bfe0e1] text-lg">
                  {degree.grade}
                </span>
              )}
              {degree.pdfUrl && (
                <a
                  href={degree.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center hover:bg-[#243233] mt-4 px-4 border border-[#4a7a7c]/60 rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-fit min-h-11 font-medium text-[#c5e0e2] text-base transition-colors"
                >
                  Download PDF
                </a>
              )}
            </div>
            {degree.image && !missingImages.has(degree.id) && (
              <button
                type="button"
                onClick={() => setLightboxItem(degree)}
                aria-label={`Open full certificate image: ${degree.imageAlt ?? degree.title}`}
                className="group relative bg-[#101010] border border-[#4a7a7c]/40 hover:border-[#7a9fa0]/70 rounded-xl focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-full sm:w-52 aspect-[4/3] overflow-hidden transition-colors shrink-0"
              >
                <img
                  src={degree.image}
                  alt={degree.imageAlt ?? `Certificate for ${degree.title}`}
                  className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform motion-reduce:transition-none duration-300"
                  onError={() => markImageMissing(degree.id)}
                />
              </button>
            )}
          </div>
        )}

        {current && (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Certifications showcase"
            onFocusCapture={(event) => {
              if (
                event.target instanceof HTMLElement &&
                event.target.matches(":focus-visible")
              ) {
                setIsInteracting(true);
              }
            }}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setIsInteracting(false);
              }
            }}
            onKeyDown={handleStageKeyDown}
            className="bg-[#111] p-4 sm:p-6 lg:p-8 border border-[#292929] rounded-2xl"
          >
            {/* Top toolbar: category filters & slide controls */}
            <div className="flex flex-wrap justify-between items-center gap-4 mb-5 sm:mb-6">
              <div
                role="group"
                aria-label="Filter certificates by category"
                className="flex flex-wrap items-center gap-2"
              >
                {filters.map((filter) => {
                  const count =
                    filter.category === "all"
                      ? orderedCredentials.length
                      : orderedCredentials.filter(
                          (item) => item.category === filter.category,
                        ).length;
                  const isActive = activeFilter === filter.category;
                  return (
                    <button
                      key={filter.category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleFilterChange(filter.category)}
                      className={`min-h-10 px-3.5 rounded-full border text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9bc2cf] ${
                        isActive
                          ? "bg-[#1b2425] border-[#4a7a7c]/70 text-[#c5e0e2]"
                          : "bg-transparent border-[#292929] text-[#a0a0a0] hover:text-white hover:border-[#3d3d3d]"
                      }`}
                    >
                      {filter.label}{" "}
                      <span className="font-mono text-xs opacity-75">
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <span className="mr-1 font-mono text-[#9f9f9f] text-sm tabular-nums">
                  {String(safeIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleItems.length).padStart(2, "0")}
                </span>

                {!reduceMotion && visibleItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setAutoPlayEnabled((prev) => !prev)}
                    aria-pressed={autoPlayEnabled}
                    aria-label={
                      autoPlayEnabled
                        ? "Pause certificate auto-slide"
                        : "Play certificate auto-slide"
                    }
                    className="flex justify-center items-center bg-[#181818] hover:bg-[#222] border border-[#2f2f2f] rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-10 h-10 text-[#c5e0e2] transition-colors"
                  >
                    <PausePlayIcon playing={autoPlayEnabled} />
                  </button>
                )}

                <button
                  type="button"
                  onClick={goToPrev}
                  disabled={visibleItems.length <= 1}
                  aria-label="Previous certificate"
                  className="flex justify-center items-center bg-[#181818] hover:bg-[#222] disabled:opacity-40 border border-[#2f2f2f] rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-10 h-10 text-white transition-colors disabled:pointer-events-none"
                >
                  <ChevronIcon direction="left" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  disabled={visibleItems.length <= 1}
                  aria-label="Next certificate"
                  className="flex justify-center items-center bg-[#181818] hover:bg-[#222] disabled:opacity-40 border border-[#2f2f2f] rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-10 h-10 text-white transition-colors disabled:pointer-events-none"
                >
                  <ChevronIcon direction="right" />
                </button>
              </div>
            </div>

            {/* Stage */}
            <div
              aria-live={isAutoPlaying ? "off" : "polite"}
              className="mx-auto max-w-4xl"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                >
                  <div className="flex justify-center items-center w-full h-[300px] sm:h-[440px] lg:h-[520px]">
                    {current.image && !missingImages.has(current.id) ? (
                      <button
                        type="button"
                        onClick={() => setLightboxItem(current)}
                        aria-label={`Open full certificate image: ${current.imageAlt ?? `${current.title}${current.date ? `, ${current.date}` : ""}`}`}
                        className="group relative bg-[#0c0c0c] border border-[#222] hover:border-[#4a7a7c]/60 rounded-xl focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 max-w-full max-h-full overflow-hidden transition-colors"
                      >
                        <img
                          src={current.image}
                          alt={
                            current.imageAlt ??
                            `Certificate of completion, ${current.issuer ?? ""} ${current.title}${current.date ? `, ${current.date}` : ""}`
                          }
                          className="block w-auto max-w-full h-auto max-h-[300px] sm:max-h-[440px] lg:max-h-[520px] object-contain group-hover:scale-[1.015] transition-transform motion-reduce:transition-none duration-300"
                          onError={() => markImageMissing(current.id)}
                        />
                      </button>
                    ) : (
                      <div className="w-full max-w-[680px] aspect-[4/3] max-h-full">
                        <CertificateArtwork item={current} />
                      </div>
                    )}
                  </div>

                  {/* Slim caption & action bar */}
                  <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-4 mt-5 pt-5 border-[#222] border-t">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {current.category !== "degree" && (
                          <span className="font-mono text-[#9bc2cf] text-xs uppercase tracking-[0.16em]">
                            {categoryLabels[current.category]}
                          </span>
                        )}
                        {current.date && (
                          <span className="font-mono text-[#8f8f8f] text-xs">
                            · {current.date}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display font-bold text-white text-xl sm:text-2xl">
                        {current.title}
                      </h3>
                      {current.issuer && (
                        <p className="mt-0.5 text-[#c0c0c0] text-base">
                          {current.issuer}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {currentLink && (
                        <a
                          href={currentLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center bg-[#182021] hover:bg-[#243233] px-4 border border-[#4a7a7c]/60 rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 min-h-11 font-medium text-[#c5e0e2] text-base transition-colors"
                        >
                          {current.credentialType === "verify"
                            ? "Verify credential"
                            : "Download PDF"}
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress dots */}
            {visibleItems.length > 1 && (
              <div
                className="flex justify-center items-center gap-1 mt-6"
                aria-label="Certificate slides"
              >
                {visibleItems.map((item, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show certificate ${idx + 1} of ${visibleItems.length}: ${item.title}`}
                      aria-current={isCurrent ? "true" : undefined}
                      className="flex justify-center items-center p-1.5 rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isCurrent
                            ? "w-7 bg-[#7a9fa0]"
                            : "w-2 bg-[#333] hover:bg-[#555]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={
          lightboxItem
            ? `${lightboxItem.title} certificate`
            : "Certificate image"
        }
        onClose={() => setLightboxItem(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="bg-[#111] backdrop:bg-black/80 m-auto p-3 border border-[#333] rounded-2xl max-w-[92vw] max-h-[92vh] text-white"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="flex hover:bg-white/10 mb-3 ml-auto px-3 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 min-h-11 text-white text-base"
        >
          Close
        </button>
        {lightboxItem &&
          (lightboxItem.image && !missingImages.has(lightboxItem.id) ? (
            <img
              src={lightboxItem.image}
              alt={
                lightboxItem.imageAlt ??
                `Certificate of completion, ${lightboxItem.issuer ?? ""} ${lightboxItem.title}${lightboxItem.date ? `, ${lightboxItem.date}` : ""}`
              }
              className="max-w-[88vw] max-h-[82vh] object-contain"
              onError={() => markImageMissing(lightboxItem.id)}
            />
          ) : (
            <div className="w-[min(88vw,720px)] aspect-[4/3]">
              <CertificateArtwork item={lightboxItem} />
            </div>
          ))}
      </dialog>
    </section>
  );
}
