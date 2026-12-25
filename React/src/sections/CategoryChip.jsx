function CategoryChip({ icon: Icon, label, ...props }) {
  return (
    <a
      href="#browse"
      className="inline-flex items-center gap-2 rounded-full border bg-white px-3.5 py-2 text-sm/[25.6px] font-medium whitespace-nowrap transition duration-200 hover:border-primary motion-safe:hover:-translate-y-px motion-reduce:transition-none mobile:text-sm/[24.8px]"
      {...props}
    >
      <Icon size={16} className="text-primary" aria-hidden="true" />
      {label}
    </a>
  )
}

export default CategoryChip
