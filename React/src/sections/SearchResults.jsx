import { formatPrice } from "@/utils/format"

function SearchResults({ results, onChoose }) {
  if (results.length === 0) {
    return <p role="status" className="px-3 py-4 text-center text-muted-foreground">Nothing yet</p>
  }

  return (
    <ul>
      {results.map((listing) => (
        <li key={listing.id}>
          <a
            href="#browse"
            onClick={onChoose}
            className="flex items-center justify-between gap-4 rounded-icon px-3 py-2.5 text-left transition-colors duration-200 hover:bg-alt focus-visible:bg-alt focus-visible:ring-0"
          >
            <span>
              <span className="block text-[15px] font-semibold">{listing.title}</span>
              <span className="block text-[13px] text-muted-foreground">
                {listing.cat} · {listing.cond}{listing.sold && " · Sold"}
              </span>
            </span>
            <span className="font-heading text-lg font-bold">{formatPrice(listing.price)}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SearchResults
