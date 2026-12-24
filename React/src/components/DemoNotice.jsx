import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

function DemoNotice({ children }) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="gap-3 rounded-3xl bg-background p-7 sm:max-w-md mobile:p-5">
        <DialogTitle className="text-2xl font-semibold">Not part of this demo</DialogTitle>
        <DialogDescription className="text-base">
          This page is the React version of the CampusSwap landing page, so this part isn't built here. It works on the main site.
        </DialogDescription>
        <DialogClose asChild>
          <Button className="mt-2 justify-self-end mobile:w-full">Got it</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

export default DemoNotice
