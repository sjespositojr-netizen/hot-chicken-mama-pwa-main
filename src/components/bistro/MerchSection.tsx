import { ShoppingBag, ExternalLink } from "lucide-react";

// Replace or expand these item images and links with your official shopify products!
const MERCH_ITEMS = [
  {
    id: 1,
    name: "HCM Logo Apparel & Tees",
    price: "Shop Collection",
    image: "/photos/merch_banner.png",
    url: "https://hotchickenmama.myshopify.com/collections/all?utm_source=pwa_app&utm_medium=merch_section&utm_campaign=tees",
  },
  {
    id: 2,
    name: "Hats & Accessories",
    price: "Shop Collection",
    image: "/photos/lineup-1.jpg",
    url: "https://hotchickenmama.myshopify.com/collections/all?utm_source=pwa_app&utm_medium=merch_section&utm_campaign=hats",
  },
  {
    id: 3,
    name: "Official HCM Gear",
    price: "Shop All",
    image: "/photos/banner-2.jpg",
    url: "https://hotchickenmama.myshopify.com/?utm_source=pwa_app&utm_medium=merch_section&utm_campaign=all_gear",
  },
];

export function MerchSection() {
  return (
    <section className="mx-auto mt-8 max-w-xl px-5">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <ShoppingBag className="h-5 w-5 text-amber-500" />
            Official HCM Merch
          </h2>
          <p className="text-xs text-muted-foreground">
            Rep Hot Chicken Mama on the street
          </p>
        </div>

        <a
          href="https://hotchickenmama.myshopify.com/?utm_source=pwa_app&utm_medium=merch_section&utm_campaign=header_link"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs font-semibold text-amber-500 transition-colors hover:text-amber-400"
        >
          Visit Store <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Horizontal Scrollable Merch Cards */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
        {MERCH_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex-none w-44 rounded-2xl border border-white/10 bg-card p-3 text-card-foreground transition-all active:scale-95 hover:border-amber-500/50"
          >
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="mt-3">
              <h3 className="truncate text-sm font-semibold text-foreground">
                {item.name}
              </h3>
              <p className="mt-0.5 text-xs font-bold text-amber-500">
                {item.price} →
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}