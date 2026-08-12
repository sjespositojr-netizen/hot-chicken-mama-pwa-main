import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import { RESTAURANT } from "@/data/menu";

import "swiper/css";
import "swiper/css/pagination";

const BANNERS = [
  {
    id: 1,
    src: "/photos/lineup-1.jpg",
    alt: "Hot Chicken Mama",
    title: "Nashville Roots | New York Hot Chicken",
    subtitle: "Hot Chicken Mama • Blue Point, NY",
    link: "https://order.toasttab.com/online/hotchickenmama?utm_source=pwa_app&utm_medium=button&utm_campaign=order_online",
    active: true,
  },
  {
    id: 2,
    src: "/photos/merch_banner.png",
    alt: "Merch Store",
    title: "Check Out Our Merch Store!",
    subtitle: "Click here to shop our merch and support Hot Chicken Mama!",
    link: "https://hotchickenmama.myshopify.com/?utm_source=pwa_app&utm_medium=hero_banner&utm_campaign=merch_card",
    active: true,
  },
  {
    id: 3,
    src: "/photos/mac-cheese.jpg",
    alt: "Order Direct",
    title: "Skip the Third-Party Fees",
    subtitle: "Order directly through our app - Click 'Order Now' and select 'Delivery' at checkout!",
    link: "https://order.toasttab.com/online/hotchickenmama?utm_source=pwa_app&utm_medium=button&utm_campaign=order_online",
    active: true,
  },
  {
    id: 4,
    src: "/photos/drive-thru.jpg",
    alt: "Drive-Thru",
    title: "Drive-Up Pickup Window!",
    subtitle: "Order online, pick up at the window!",
    link: "https://order.toasttab.com/online/hotchickenmama?utm_source=pwa_app&utm_medium=button&utm_campaign=order_online",
    active: true,
  },
  {
    id: 5,
    src: "/photos/drive-thru.jpg",
    alt: "Drive-Thru",
    title: "Drive-Up Pickup Window!",
    subtitle: "Order online | Pick up at the window!",
    link: "https://order.toasttab.com/online/hotchickenmama?utm_source=pwa_app&utm_medium=button&utm_campaign=order_online",
    active: false,
  },
  {
    id: 6,
    src: "/photos/drive-thru.jpg",
    alt: "Drive-Thru",
    title: "Drive-Up Pickup Window!",
    subtitle: "Order online | Pick up at the window!",
    link: "https://order.toasttab.com/online/hotchickenmama?utm_source=pwa_app&utm_medium=button&utm_campaign=order_online",
    active: false,
  },
];

export function Hero() {
  const activeBanners = BANNERS.filter((banner) => banner.active);

  return (
    <section id="home" className="mx-auto mt-6 max-w-xl px-5">
<div className="overflow-hidden rounded-3xl border border-white/10 [&_.swiper-pagination-bullet]:!bg-white/50 [&_.swiper-pagination-bullet-active]:!bg-amber-500 [&_.swiper-pagination-bullet-active]:!w-5 [&_.swiper-pagination-bullet-active]:!rounded-full">        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={activeBanners.length > 1}
          className="w-full"
        >
          {activeBanners.map((banner) => {
  // Wrap in a link if banner.link exists, otherwise render a basic div
  const Wrapper = banner.link ? "a" : "div";
  const linkProps = banner.link
    ? {
        href: banner.link,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <SwiperSlide key={banner.id}>
      <Wrapper
        {...linkProps}
        className="group relative block h-[250px] w-full overflow-hidden"
      >
        <img
          src={banner.src}
          alt={banner.alt}
          width={1200}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dark gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/30 to-transparent" />

        {/* Text overlay */}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h2 className="text-2xl font-bold leading-tight text-foreground">
            {banner.title}
          </h2>
          <div className="mt-1 text-sm font-semibold text-amber-500">
            {banner.subtitle}
          </div>
        </div>
      </Wrapper>
    </SwiperSlide>
  );
})}
        </Swiper>
      </div>
    </section>
  );
}
