import { X } from "lucide-react"
import DemoNotice from "@/components/DemoNotice"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableRow } from "@/components/ui/table"
import { ListingBadges, SoldOverlay } from "@/sections/ListingCard"
import { formatPrice, timeAgo } from "@/utils/format"

function ListingDialog({ listing, onClose }) {
  if (!listing) return null

  const details = [
    ["Condition", listing.cond],
    ["Category", listing.cat],
    ["Swap", listing.swap ? "Open to swaps" : "Sale only"],
    ["Pickup", listing.where],
    ["Posted", timeAgo(listing.posted)],
    ["Status", listing.sold ? "Sold" : "Available"],
  ]

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        onCloseAutoFocus={() => document.getElementById(`listing-${listing.id}`).focus()}
        className="flex max-h-[90vh] w-[calc(100%-2rem)] max-w-4xl gap-0 overflow-y-auto rounded-3xl bg-background p-0 sm:max-w-4xl tablet:flex-col">
        <div className="relative w-1/2 shrink-0 bg-photo tablet:aspect-4/3 tablet:w-full">
          <img className="absolute inset-0 size-full object-cover" src={listing.image} alt={listing.alt} />
          {listing.sold && <SoldOverlay />}
        </div>

        <div className="flex flex-col gap-4 p-7 mobile:p-5">
          <p className="text-sm font-semibold text-accentText uppercase">{listing.cat}</p>
          <DialogTitle className="text-3xl font-semibold">{listing.title}</DialogTitle>
          <div>
            <ListingBadges listing={listing} />
          </div>
          <p className="font-heading text-4xl font-semibold mobile:text-3xl">{formatPrice(listing.price)}</p>
          <DialogDescription className="text-base">{listing.description}</DialogDescription>

          <Table>
            <TableBody>
              {details.map(([label, value]) => (
                <TableRow key={label}>
                  <TableHead scope="row" className="px-0 font-normal text-muted-foreground">{label}</TableHead>
                  <TableCell className="px-0 text-right font-semibold">{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {listing.sold ? (
            <div className="flex flex-col items-start gap-3 text-muted-foreground">
              <p>This item has found a new owner.</p>
              <DialogClose asChild>
                <Button variant="outline" className="mobile:w-full">Browse other listings</Button>
              </DialogClose>
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              <DemoNotice>
                <Button className="mobile:w-full">Buy for {formatPrice(listing.price)}</Button>
              </DemoNotice>
              {listing.swap && (
                <DemoNotice>
                  <Button variant="outline" className="mobile:w-full">Offer a swap</Button>
                </DemoNotice>
              )}
            </div>
          )}
        </div>

        <DialogClose asChild>
          <Button variant="outline" size="icon" className="absolute top-3 right-3 size-10 bg-card" aria-label="Close">
            <X className="size-[18px]" aria-hidden="true" />
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

export default ListingDialog
