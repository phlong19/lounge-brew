export const heroStyles = {
  frame: "relative isolate w-full overflow-hidden bg-[#15201C] py-0 md:py-0 text-[#FFFAE7]",
  image: "absolute inset-0 -z-20 transition-opacity duration-1000 ease-out motion-reduce:transition-none",
  scrim: "pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-black/80 via-black/50 to-black/20",
  content: "flex min-h-[660px] flex-col justify-center pt-12 pb-44 sm:min-h-[700px] sm:pb-36 lg:min-h-[min(800px,calc(100svh-132px))] lg:py-28",
  controls: "absolute inset-x-0 bottom-7 sm:bottom-9",
  segment: "min-w-0 flex-1 flex-col items-start gap-3 rounded-none border-0 px-0 py-3 text-[#FFFAE7] hover:bg-transparent hover:opacity-100",
  progress: "absolute inset-0 origin-left bg-[#FFFCF2] transition-transform duration-350 ease-linear motion-reduce:transition-none",
  textLink: "inline-flex min-h-12 items-center gap-3 px-3 font-medium underline-offset-8 hover:underline",
} as const;

export const progressStyles = [
  "scale-x-0", "scale-x-[0.05]", "scale-x-[0.1]", "scale-x-[0.15]", "scale-x-[0.2]",
  "scale-x-[0.25]", "scale-x-[0.3]", "scale-x-[0.35]", "scale-x-[0.4]", "scale-x-[0.45]",
  "scale-x-50", "scale-x-[0.55]", "scale-x-[0.6]", "scale-x-[0.65]", "scale-x-[0.7]",
  "scale-x-75", "scale-x-[0.8]", "scale-x-[0.85]", "scale-x-[0.9]", "scale-x-[0.95]", "scale-x-100",
] as const;

export const homeStyles = {
  photoLink: "group relative block overflow-hidden bg-[#15201C] text-[#FFFAE7]",
  photo: "transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none",
  photoScrim: "pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent",
  photoCaption: "absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 md:p-8",
} as const;

export const photoSliderStyles = {
  mainButton: "group block h-auto w-full min-w-0 overflow-hidden rounded-none border-0 p-0",
  frame: "relative aspect-[4/3] w-full overflow-hidden bg-[#15201C] md:aspect-[16/9]",
  slide: "absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none",
  expand: "absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-black/60 text-white transition-colors group-hover:bg-black/80",
  thumbnail: "h-auto w-full min-w-0 overflow-hidden rounded-none border-0 p-0 transition-opacity motion-reduce:transition-none",
} as const;

export const footerStyles = {
  fanpageTitle: "text-lg md:text-xl",
  fanpageLink: "inline-flex items-center gap-2 underline-offset-4 hover:underline focus-visible:underline",
  fanpageEmbed: "w-full max-w-[280px]",
  frame: "bg-[#F1EEE7] text-[#15201C] pt-12 pb-4 md:pt-12 md:pb-4",
  contactLink: "inline-flex min-h-11 w-fit items-center gap-3 text-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4",
  navLink: "inline-flex min-h-11 items-center underline-offset-4 hover:underline",
} as const;

export const eventCardStyles = {
  base: "group block overflow-hidden rounded-none border-2 border-transparent transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-none",
  dark: "hover:border-[#FFFAE7] hover:bg-white/10 focus-visible:border-[#FFFAE7] focus-visible:bg-white/10",
  light: "hover:border-[#2E7017] hover:bg-[#2E7017]/5 focus-visible:border-[#2E7017] focus-visible:bg-[#2E7017]/5",
  title: "underline-offset-4 group-hover:underline group-focus-visible:underline",
  image: "transition-[filter] duration-200 group-hover:brightness-75 group-focus-visible:brightness-75 motion-reduce:transition-none",
  details: "w-fit rounded-sm px-2 py-1 -ml-2 transition-colors group-hover:bg-[#FFFCF2] group-hover:text-[#15201C] group-focus-visible:bg-[#FFFCF2] group-focus-visible:text-[#15201C] motion-reduce:transition-none",
  arrow: "transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none",
} as const;

export const showListingStyles = {
  card: "flex h-full flex-col overflow-hidden rounded-xl border border-[#D9DFD4] bg-white transition-colors hover:border-[#2E7017] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E7017] motion-reduce:transition-none",
  poster: "relative aspect-[5/6] overflow-hidden border-b border-[#D9DFD4]",
  footer: "grow justify-between p-4 lg:p-5",
  date: "min-h-7 flex-wrap text-[#255D14]",
  titleRow: "flex-nowrap justify-between",
  past: "rounded-full bg-[#EFECE4] px-2 py-1 text-[#554C3B] sm:text-[13px]",
  arrow: "grid size-9 shrink-0 place-items-center rounded-full border border-[#CCD9C7] text-[#255D14] transition-colors group-hover:bg-[#2E7017] group-hover:text-white group-focus-within:bg-[#2E7017] group-focus-within:text-white motion-reduce:transition-none",
} as const;

export const socialIconStyles = {
  facebook: "text-[#1877F2]",
  youtube: "text-[#FF0000]",
  instagram: "text-[#E4405F]",
  pinterest: "text-[#BD081C]",
} as const;

export const headerStyles = {
  frame: "sticky top-0 bg-white shadow-[0_4px_14px_-6px_rgba(0,0,0,0.18)]",
  announcementLink: "inline-flex min-h-9 items-center gap-2 rounded-none border-b-2 border-transparent text-sm transition-colors hover:border-[#2E7017] hover:text-[#2E7017]",
  navLink: "inline-flex min-h-11 items-center gap-2 rounded-none border-b-2 border-transparent py-2 text-sm font-medium text-[#15201C] transition-colors hover:border-[#2E7017] hover:text-[#2E7017] focus-visible:outline-none focus-visible:ring-0 focus-visible:border-[#2E7017] focus-visible:text-[#2E7017] aria-[current=page]:border-[#2E7017] aria-[current=page]:text-[#2E7017] motion-reduce:transition-none",
  trigger: "rounded-none border-0 border-b-2 bg-transparent px-0 font-medium hover:bg-transparent focus-visible:bg-transparent aria-[expanded=true]:border-[#2E7017] aria-[expanded=true]:text-[#2E7017]",
  locale: "rounded-none border-0 border-b-2 border-transparent bg-transparent px-2 font-normal hover:border-[#2E7017] hover:bg-transparent hover:text-[#2E7017] aria-pressed:border-[#2E7017] aria-pressed:font-semibold aria-pressed:text-[#2E7017]",
} as const;


export const dayStyles = {
  heading: "pt-10 pb-4 md:pt-12 md:pb-4",
  chapter: "scroll-mt-20 py-8 lg:scroll-mt-24 md:py-10",
  firstChapter: "pt-4 md:pt-4",
  grid: "items-center gap-8 lg:grid-cols-12 lg:gap-12",
  imageColumn: "lg:col-span-5",
  textColumn: "lg:col-span-7",
  fields: ["bg-white text-[#15201C]", "bg-[#F1EEE7] text-[#15201C]", "bg-[#152F28] text-[#FFFAE7]"],
  photo: "relative mx-auto w-full max-w-[480px] overflow-hidden",
  action: "inline-flex min-h-11 w-fit items-center gap-3 font-medium underline-offset-8 hover:underline",
} as const;

export const foodStyles = {
  section: "bg-white text-[#15201C]",
  item: "group min-w-0",
  trigger: "block h-auto w-full overflow-hidden rounded-none border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#2E7017]",
  photo: "relative aspect-[3/2] w-full overflow-hidden bg-[#F1EEE7]",
  title: "line-clamp-2 min-h-6 font-semibold transition-colors group-hover:text-[#2E7017] group-focus-within:text-[#2E7017] group-has-[[data-preview-open=true]]:text-[#2E7017] motion-reduce:transition-none",
  preview: "border-[#A6BCAF] bg-[#E5EEE8] text-[#152F28] shadow-xl",
  previewEye: "size-8 text-white",
  previewText: "gap-1",
  backLink: "inline-flex min-h-11 w-fit items-center gap-2 hover:underline",
  detailGrid: "items-center gap-8 lg:grid-cols-2 lg:gap-12",
  thumbnailOverlay: "pointer-events-none absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none",
  description: "line-clamp-2 min-h-[3.25em] text-[#15201C]/80",
} as const;


export const reservationStyles = {
  receiptHeading: "flex-nowrap gap-3",
  receiptIcon: "size-12 shrink-0 rounded-full bg-green-100 p-2 text-green-800",
  dialog: "max-w-2xl gap-0 overflow-hidden p-0",
  header: "shrink-0 px-5 pt-5 pb-4 md:px-6",
  body: "min-h-0 overflow-y-auto px-5 pb-5 md:px-6",
} as const;

export const videoStyles = {
  section: "bg-white py-6 md:py-8",
  frame: "mx-auto w-full scroll-mt-24 md:scroll-mt-32 lg:w-[calc((100%_-_4rem)*0.55)]",
  player: "aspect-video h-auto w-full bg-[#15201C]",
} as const;


export const archiveStyles = {
  trigger: "group relative block aspect-[4/3] h-auto w-full overflow-hidden rounded-none border-2 border-transparent bg-transparent p-0 hover:border-[#2E7017] hover:bg-transparent focus-visible:border-[#2E7017] focus-visible:outline-none",
  image: "transition-[filter] duration-200 group-hover:brightness-80 group-focus-visible:brightness-80 motion-reduce:transition-none",
  expand: "absolute right-3 bottom-3 size-9 bg-[#15201C]/75 p-2 text-white",
  dialog: "max-w-5xl gap-4 p-4 md:p-6",
  fullPhoto: "relative aspect-[4/3] max-h-[70dvh] w-full bg-[#15201C]",
} as const;

export const contactStyles = {
  section: "bg-[#FFFCF2] py-10 md:py-14",
  grid: "items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]",
  map: "h-[320px] w-full rounded-md md:h-[400px]",
  form: "rounded-lg border border-[#15201C]/15 bg-white p-5 md:p-8",
} as const;

export const demoNoticeStyles = {
  bar: "bg-[#152F28] py-2 text-center text-white",
} as const;
