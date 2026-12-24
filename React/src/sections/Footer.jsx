import DemoNotice from "@/components/DemoNotice"
import Logo from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const columns = [
  {
    title: "Marketplace",
    items: [
      { label: "Browse listings", href: "#browse" },
      { label: "How it works", href: "#how" },
      { label: "Swaps", href: "#swap" },
      { label: "Post an item", href: "#sell" },
    ],
  },
  {
    title: "Safety tips",
    items: [
      { label: "Meet in busy public spots on campus" },
      { label: "Check the item before you pay" },
      { label: "Keep offers inside CampusSwap" },
    ],
    moreTips: true,
  },
  {
    title: "Contact",
    items: [
      { label: "University of Prishtina · Student project team" },
      { label: "FAQ & help", href: "#how" },
    ],
  },
]

const socialIcon = "flex size-10 items-center justify-center rounded-full border border-onDarkBorderStrong transition-colors duration-200 hover:bg-onDarkHover mobile:size-11"

function Footer() {
  return (
    <footer className="bg-dark pt-16 pb-8 text-onDark [--ring:var(--color-ringOnDark)] mobile:pt-9 mobile:pb-7">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-4 gap-x-10 px-6 tablet:grid-cols-2 mobile:grid-cols-1 mobile:px-5">
        <div className="flex flex-col gap-4 mobile:contents">
          <div className="flex flex-col gap-4">
            <Logo small />
            <p className="text-[15px] text-onDarkMuted mobile:text-sm/[1.55]">
              The marketplace where university students buy, sell and swap used textbooks, notes, electronics and dorm essentials.
            </p>
          </div>

          <div className="flex gap-2.5 mobile:order-last mobile:mt-4 mobile:gap-2 mobile:justify-self-center">
            <a className={socialIcon} href="https://instagram.com" aria-label="CampusSwap on Instagram" target="_blank" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a className={socialIcon} href="https://tiktok.com" aria-label="CampusSwap on TikTok" target="_blank" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
          </div>
        </div>

        {columns.map((column, index) => (
          <div key={column.title} className={cn("flex flex-col gap-3 mobile:mt-8", index > 0 && "tablet:mt-10")}>
            <h3 className="font-sans text-[15px] tracking-normal">{column.title}</h3>
            <ul className="flex flex-col gap-3 text-onDarkMuted">
              {column.items.map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a className="transition-colors duration-200 hover:text-onDark" href={item.href}>{item.label}</a>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
            {column.moreTips && (
              <DemoNotice>
                <Button variant="ghost" className="min-h-0 self-start rounded-[4px] border-0 px-0 text-[length:inherit] leading-[inherit] hover:bg-transparent hover:underline hover:shadow-none motion-safe:hover:translate-y-0 mobile:min-h-0">
                  All safety tips →
                </Button>
              </DemoNotice>
            )}
          </div>
        ))}

        <Separator className="col-span-full mt-12 bg-onDarkDivider mobile:mt-8" />
        <p className="col-span-full pt-6 text-sm/[1.6] text-onDarkMuted mobile:justify-self-center mobile:text-center mobile:text-xs/[1.55]">
          © {new Date().getFullYear()} CampusSwap · A university team project
        </p>
      </div>
    </footer>
  )
}

export default Footer
