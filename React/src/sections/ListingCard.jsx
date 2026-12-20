import { ArrowLeftRight, Check, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { formatPrice, timeAgo } from "@/utils/format"

const badge = "h-auto rounded-full px-2.5 py-[3px] text-xs font-semibold mobile:px-2 mobile:py-0.5 mobile:text-[11px]"

export function ListingBadges({ listing }) {
  return (
    <div className="mt-auto flex flex-wrap gap-1.5 mobile:gap-1">
      <Badge className={cn(badge, "bg-accentText text-offWhiteAlt")}>{listing.cond}</Badge>
      {listing.swap && (
        <Badge variant="outline" className={cn(badge, "border-borderStrong text-accentText")}>
          <ArrowLeftRight className="mobile:hidden" />
          Swap<span className="mobile:hidden"> available</span>
        </Badge>
      )}
    </div>
  )
}

export function SoldOverlay() {
  return (
    <>
      <div className="absolute inset-0 bg-background opacity-55" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 mobile:gap-1.5">
        <span className="flex -rotate-4 items-center gap-2 rounded-full bg-foreground py-1.5 pr-4 pl-1.5 text-[13px] font-bold tracking-[0.14em] text-background uppercase shadow-stamp mobile:gap-1.5 mobile:py-1 mobile:pr-3 mobile:pl-1 mobile:text-[11px] mobile:shadow-stampMobile">
          <span className="flex size-6 items-center justify-center rounded-full bg-primary text-onAccent mobile:size-5">
            <Check size={13} />
          </span>
          Sold
        </span>
        <Badge className={cn(badge, "bg-card text-muted-foreground shadow-label mobile:hidden")}>Found a new owner</Badge>
      </div>
    </>
  )
}

function ListingCard({ listing, saved, onToggleSave, onOpen }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-card transition duration-250 hover:-translate-y-[3px] hover:shadow-card has-[.listing-open:focus-visible]:ring-4 has-[.listing-open:focus-visible]:ring-ring mobile:rounded-cardMobile">
      <div className="relative aspect-4/3 bg-photo mobile:aspect-square">
        <img className="absolute inset-0 size-full object-cover" src={listing.image} alt={listing.alt} width="800" height="600" loading="lazy" />
        {listing.sold && <SoldOverlay />}
        <button
          type="button"
          aria-label={`Save ${listing.title} to favorites`}
          aria-pressed={saved}
          onClick={onToggleSave}
          className={cn(
            "absolute top-2.5 right-2.5 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-card shadow-fav transition duration-200 hover:scale-108 hover:text-accentText mobile:top-2 mobile:right-2 mobile:size-8",
            saved && "bg-primary text-white hover:text-white"
          )}
        >
          <Heart size={18} className="mobile:size-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-[18px] pt-4 pb-[18px] mobile:gap-1.5 mobile:px-3 mobile:pt-2.5 mobile:pb-3">
        <p className="flex justify-between gap-2 text-[13px] text-muted-foreground mobile:text-xs">
          <span>{listing.cat}</span>
          <span className="mobile:hidden">{timeAgo(listing.posted)}</span>
        </p>
        <h3 className="font-sans text-base leading-[1.35] font-semibold tracking-normal mobile:text-sm mobile:leading-[1.3]">
          <button id={`listing-${listing.id}`} type="button" onClick={onOpen} className="listing-open cursor-pointer text-left after:absolute after:inset-0 focus-visible:ring-0">
            {listing.title}
          </button>
        </h3>
        <ListingBadges listing={listing} />
        <div className="flex items-center justify-between gap-2 border-t border-border pt-3 mobile:border-t-0 mobile:pt-0">
          <span className="font-heading text-[21px] font-bold mobile:text-[19px]">{formatPrice(listing.price)}</span>
          <span className="text-[13px] text-muted-foreground mobile:hidden">{listing.where}</span>
        </div>
      </div>
    </article>
  )
}

export default ListingCard
