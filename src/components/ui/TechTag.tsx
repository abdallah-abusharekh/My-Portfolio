interface TechTagProps {
  label: string
}

export function TechTag({ label }: TechTagProps) {
  return (
    <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-mono font-medium tracking-wider uppercase border border-[#3a3a3a] text-[#b0b0b0] bg-[#111]">
      {label}
    </span>
  )
}
