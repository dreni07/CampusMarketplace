import { cn } from "@/lib/utils"

function Logo({ accent = false, small = false }) {
  return (
    <span className={cn("flex items-center gap-2.5 font-heading font-bold tracking-[-0.03em]", small ? "text-[19px] mobile:text-[18px]" : "text-[21px] mobile:gap-[9px] mobile:text-[19px]")}>
      <span className={cn("flex items-center justify-center bg-primary text-white", small ? "size-9 rounded-[11px] mobile:size-8 mobile:rounded-[10px]" : "size-[38px] rounded-[12px] mobile:size-[34px] mobile:rounded-[11px]")}>
        <svg className={small ? "size-[26px] mobile:size-[22px]" : "size-[27px] mobile:size-6"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 9.3A8 8 0 0 1 19.5 9.3M20.3 6.4L19.5 9.3L17.1 7.5M19.5 14.7A8 8 0 0 1 4.5 14.7M3.7 17.6L4.5 14.7L6.9 16.5" />
          <path d="M12 8.4L16 10.4L12 12.4L8 10.4Z" fill="currentColor" strokeWidth="1.4" />
          <path d="M9.9 11.5v1.9c0 .8 1 1.4 2.1 1.4s2.1-.6 2.1-1.4v-1.9" strokeWidth="1.6" />
        </svg>
      </span>
      <span>Campus<span className={accent ? "text-accentText" : undefined}>Swap</span></span>
    </span>
  )
}

export default Logo
