import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { education, type EducationItem } from "../../data/education";

const credentialItems = education.filter((item) => item.category !== "degree");
const groups = [
  { category: "program", label: "PROGRAMS" },
  { category: "ai", label: "AI · ANTHROPIC" },
  { category: "language", label: "LANGUAGE" },
] as const;

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4" fill="none">
      <path
        d="m3.5 8 3 3 6-6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VerifiedChip() {
  return (
    <span className="inline-flex items-center gap-1 bg-teal/10 px-3 py-1.5 border border-teal/40 rounded-full font-medium text-[#9bc2cf] text-sm">
      <CheckIcon /> Verified
    </span>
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

function CredentialPreview({
  item,
  reduceMotion,
  hasImage,
  pdfAvailable,
  onImageError,
  onOpenImage,
}: {
  item: EducationItem;
  reduceMotion: boolean;
  hasImage: boolean;
  pdfAvailable: boolean | undefined;
  onImageError: () => void;
  onOpenImage: () => void;
}) {
  const link =
    item.credentialType === "verify" ? item.credentialUrl : item.pdfUrl;
  const canShowLink =
    item.credentialType === "verify"
      ? Boolean(link)
      : Boolean(link && pdfAvailable);

  return (
    <motion.div
      key={item.id}
      aria-live="polite"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="flex flex-col gap-5"
    >
      <div className="bg-[#101010] rounded-xl w-full aspect-[4/3] overflow-hidden">
        {item.image && hasImage ? (
          <button
            type="button"
            onClick={onOpenImage}
            aria-label={`Open full certificate image: ${item.imageAlt ?? `${item.title}${item.date ? `, ${item.date}` : ""}`}`}
            className="group flex justify-center items-center rounded-xl focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-full h-full"
          >
            <img
              src={item.image}
              alt={
                item.imageAlt ??
                `Certificate of completion, ${item.issuer ?? ""} ${item.title}${item.date ? `, ${item.date}` : ""}`
              }
              className="w-full h-full object-contain group-hover:scale-[1.015] transition-transform motion-reduce:transition-none duration-300"
              onError={onImageError}
            />
          </button>
        ) : (
          <CertificateArtwork item={item} />
        )}
      </div>

      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display font-bold text-white text-xl sm:text-2xl">
            {item.title}
          </h3>
          {item.credentialType === "verify" && link && (
            <span className="shrink-0"><VerifiedChip /></span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[#c0c0c0] text-base">
          {item.issuer && <span>{item.issuer}</span>}
          {item.date && <span className="text-[#b0b0b0]">{item.date}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-4 min-h-11">
          {canShowLink && link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#182021] hover:bg-[#243233] px-4 border border-[#4a7a7c]/60 rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 min-h-11 font-medium text-[#c5e0e2] text-base transition-colors"
            >
              {item.credentialType === "verify"
                ? "Verify credential"
                : "Download PDF"}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Education() {
  const reduceMotion = useReducedMotion() ?? false;
  const firstProgram = credentialItems.find(
    (item) => item.category === "program",
  );
  const [selectedId, setSelectedId] = useState(
    firstProgram?.id ?? credentialItems[0]?.id ?? "",
  );
  const [missingImages, setMissingImages] = useState<Set<string>>(
    () => new Set(),
  );
  const [pdfAvailability, setPdfAvailability] = useState<
    Record<string, boolean>
  >({});
  const [lightboxItem, setLightboxItem] = useState<EducationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const rowRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const selected =
    credentialItems.find((item) => item.id === selectedId) ??
    credentialItems[0];
  const degree = education.find((item) => item.category === "degree");

  useEffect(() => {
    const pending = education.filter((item) => item.pdfUrl);
    pending.forEach((item) => {
      fetch(item.pdfUrl!, { method: "HEAD" })
        .then((response) =>
          setPdfAvailability((current) => ({
            ...current,
            [item.id]: response.ok,
          })),
        )
        .catch(() =>
          setPdfAvailability((current) => ({ ...current, [item.id]: false })),
        );
    });
  }, []);

  useEffect(() => {
    if (lightboxItem && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
      closeRef.current?.focus();
    }
  }, [lightboxItem]);

  const markImageMissing = (id: string) => {
    setMissingImages((current) => new Set(current).add(id));
  };

  const handleRowKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    id: string,
  ) => {
    const currentIndex = credentialItems.findIndex((item) => item.id === id);
    let nextIndex = currentIndex;
    if (event.key === "ArrowDown")
      nextIndex = Math.min(credentialItems.length - 1, currentIndex + 1);
    else if (event.key === "ArrowUp") nextIndex = Math.max(0, currentIndex - 1);
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = credentialItems.length - 1;
    else return;

    event.preventDefault();
    const next = credentialItems[nextIndex];
    setSelectedId(next.id);
    rowRefs.current[next.id]?.focus();
  };

  const renderPreview = (item: EducationItem) => (
    <AnimatePresence mode="wait" initial={false}>
      <CredentialPreview
        key={item.id}
        item={item}
        reduceMotion={reduceMotion}
        hasImage={!missingImages.has(item.id)}
        pdfAvailable={pdfAvailability[item.id]}
        onImageError={() => markImageMissing(item.id)}
        onOpenImage={() => setLightboxItem(item)}
      />
    </AnimatePresence>
  );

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
          Where I've learned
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
              {degree.pdfUrl && pdfAvailability[degree.id] && (
                <a
                  href={degree.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-fit items-center hover:bg-[#243233] px-4 border border-[#4a7a7c]/60 rounded-full focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 min-h-11 font-medium text-[#c5e0e2] text-base"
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
                className="relative bg-[#101010] border border-[#4a7a7c]/40 rounded-xl focus-visible:outline-none focus-visible:ring-[#9bc2cf] focus-visible:ring-2 w-full sm:w-52 aspect-[4/3] overflow-hidden shrink-0"
              >
                <img
                  src={degree.image}
                  alt={degree.imageAlt ?? `Certificate for ${degree.title}`}
                  className="w-full h-full object-contain"
                  onError={() => markImageMissing(degree.id)}
                />
              </button>
            )}
          </div>
        )}

        <div className="lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] bg-[#111] border border-[#292929] rounded-2xl lg:min-h-[680px]">
          <div className="p-4 sm:p-5 lg:p-6 lg:border-[#292929] lg:border-r lg:h-[680px] lg:overflow-y-auto">
            <div
              role="list"
              aria-label="Education credentials"
              className="space-y-6"
            >
              {groups.map((group) => {
                const items = credentialItems.filter(
                  (item) => item.category === group.category,
                );
                return (
                  <section
                    key={group.category}
                    aria-label={`${group.label} (${items.length})`}
                  >
                    <h3 className="mb-2 px-2 font-mono text-[#8f8f8f] text-xs tracking-[0.16em]">
                      {group.label} ({items.length})
                    </h3>
                    <div className="space-y-1">
                      {items.map((item) => {
                        const isSelected = item.id === selected?.id;
                        return (
                          <div key={item.id} role="listitem">
                            <button
                              ref={(node) => {
                                rowRefs.current[item.id] = node;
                              }}
                              type="button"
                              aria-pressed={isSelected}
                              tabIndex={isSelected ? 0 : -1}
                              onClick={() => setSelectedId(item.id)}
                              onKeyDown={(event) =>
                                handleRowKeyDown(event, item.id)
                              }
                              className={`flex h-20 w-full items-center gap-3 rounded-lg border-l-2 px-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#9bc2cf] ${isSelected ? "border-l-[#7a9fa0] bg-[#1b2425]" : "border-l-transparent hover:bg-white/[0.04]"}`}
                            >
                              <span className="flex-1 min-w-0">
                                <span className="block font-semibold text-white text-base truncate">
                                  {item.title}
                                </span>
                                <span className="flex items-center gap-2 mt-1 min-w-0 text-[#b0b0b0] text-base">
                                  {item.issuer && (
                                    <span className="truncate">
                                      {item.issuer}
                                    </span>
                                  )}
                                  {item.date && (
                                    <span className="shrink-0">
                                      {item.date}
                                    </span>
                                  )}
                                </span>
                              </span>
                              {item.credentialType === "verify" && (
                                <span className="text-[#9bc2cf]">
                                  <CheckIcon />
                                </span>
                              )}
                            </button>
                            {isSelected && (
                              <div className="lg:hidden px-2 pt-2 pb-4">
                                {renderPreview(item)}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>

          <div
            className="hidden lg:block lg:top-6 lg:sticky p-5 lg:p-7 min-w-0 lg:h-fit"
            aria-label="Selected credential preview"
          >
            {selected && renderPreview(selected)}
          </div>
        </div>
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
        {lightboxItem?.image && !missingImages.has(lightboxItem.id) && (
          <img
            src={lightboxItem.image}
            alt={
              lightboxItem.imageAlt ??
              `Certificate of completion, ${lightboxItem.issuer ?? ""} ${lightboxItem.title}${lightboxItem.date ? `, ${lightboxItem.date}` : ""}`
            }
            className="max-w-[88vw] max-h-[82vh] object-contain"
            onError={() => markImageMissing(lightboxItem.id)}
          />
        )}
      </dialog>
    </section>
  );
}
