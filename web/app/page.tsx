import { Hero } from "@/components/hero"
import PopularRoutes from "@/components/popular-routes"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PopularRoutes></PopularRoutes>
      </main>
      <SiteFooter />
    </>
  )
}
