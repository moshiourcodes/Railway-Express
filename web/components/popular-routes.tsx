
import Link from "next/link";

const popularRoutes = [
  {
    id: 1,
    from: "Dhaka",
    to: "Chattogram",
    subtitle: "ঢাকা → চট্টগ্রাম",
    description: "Subarna, Sonar Bangla",
    duration: "From 5h 10m",
    image: "/hero-train.jpg",
    className: "row-span-2 min-h-[300px]",
    featured: true,
  },
  {
    id: 2,
    from: "Dhaka",
    to: "Cox's Bazar",
    subtitle: "ঢাকা → কক্সবাজার",
    description: "Overnight to the beach",
    duration: "9h 50m",
    image: "https://images.unsplash.com/photo-1713015444125-66b88c1d7661?auto=format&fit=crop&fm=jpg&q=80&w=1200",
 
    className: "col-span-2 min-h-[145px]",
    featured: false,
  },
  {
    id: 3,
    from: "Dhaka",
    to: "Sylhet",
    subtitle: "ঢাকা → সিলেট",
    description: "Through the country",
    duration: "6h 40m",
    image:
      "https://images.unsplash.com/photo-1713015444125-66b88c1d7661?auto=format&fit=crop&fm=jpg&q=80&w=1200",
    className: "min-h-[145px]",
    featured: false,
  },
  {
    id: 4,
    from: "Dhaka",
    to: "Rajshahi",
    subtitle: "ঢাকা → রাজশাহী",
    description: "Silk City Express",
    duration: "6h 15m",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Rajshahi_Railway_Station.jpg/1280px-Rajshahi_Railway_Station.jpg",
    className: "min-h-[145px]",
    featured: false,
  },
];

export default function PopularRoutes() {
  return (
    <section className="bg-white px-5 py-16 transition-colors duration-300 dark:bg-[#0B1220] sm:px-8 lg:px-0 lg:py-20">
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#16845B] dark:text-[#21B8CF]">
              Popular Routes
            </span>

            <h2 className="max-w-md text-2xl font-bold leading-tight tracking-tight text-[#101E35] dark:text-white sm:text-3xl">
              Where are you heading
              <br className="hidden sm:block" /> today?
            </h2>
          </div>

          <Link
            href="/routes"
            className="mb-1 shrink-0 text-xs font-semibold text-[#123D32] transition-colors hover:text-[#2563EB] dark:text-[#21B8CF] dark:hover:text-white"
          >
            All routes
            <span className="ml-1" aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Route Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

          {/* Featured Route */}
          <RouteCard route={popularRoutes[0]} />

          {/* Right Side Routes */}
          <div className="grid grid-cols-2 gap-3">
            {popularRoutes.slice(1).map((route) => (
              <RouteCard key={route.id} route={route} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

type Route = (typeof popularRoutes)[number];

function RouteCard({ route }: { route: Route }) {
  return (
    <Link
      href="/routes"
      aria-label={`Explore ${route.from} to ${route.to} route`}
      className={`group relative isolate block overflow-hidden rounded-xl bg-[#101E35] ${route.className}`}
    >
      {/* Route Image */}
      <img
        src={route.image}
        alt={`${route.from} to ${route.to} railway route`}
        loading={route.featured ? "eager" : "lazy"}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#07111F]/90 via-[#07111F]/25 to-transparent" />

      {/* Route Information */}
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <h3
          className={`font-semibold leading-tight text-white ${
            route.featured ? "text-base sm:text-lg" : "text-xs sm:text-sm"
          }`}
        >
          {route.from} → {route.to}
        </h3>

        <p className="mt-1 text-[10px] text-white/75">
          {route.subtitle}
        </p>

        <p
          className={`mt-1 text-white/85 ${
            route.featured ? "text-[11px]" : "text-[9px]"
          }`}
        >
          {route.description} · {route.duration}
        </p>
      </div>

      {/* Hover Indicator */}
      <div className="absolute right-3 top-3 flex h-7 w-7 translate-y-1 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <span aria-hidden="true">↗</span>
      </div>
    </Link>
  );
}
