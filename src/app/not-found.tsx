import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteAtmosphere } from "@/components/SiteAtmosphere";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <SiteAtmosphere />
      <Header />
      <main id="main" className="relative">
        <section className="section-pad relative pt-28 sm:pt-32">
          <Container>
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
                404
              </p>
              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                Page not found
              </h1>
              <p className="mt-3 text-pretty text-base leading-relaxed text-fg/65 sm:text-lg">
                That URL doesn’t exist on this site. Head back home to explore our
                services and work.
              </p>
              <div className="mt-8 flex justify-center">
                <Button href="/" size="lg">
                  Back to homepage
                </Button>
              </div>
              <p className="mt-6 text-sm text-fg/45">
                Or{" "}
                <Link
                  href="/#contact"
                  className="font-medium text-cyan underline-offset-2 hover:underline"
                >
                  contact us
                </Link>{" "}
                if you need help.
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
