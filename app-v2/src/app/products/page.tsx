import type { Metadata } from "next";

import { Breadcrumbs, Container, CtaBand, PageHeader } from "@/components/shell/section";
import { ProductsGrid } from "@/components/sections/products-grid";

export const metadata: Metadata = {
  title: "Products",
  description:
    "The four addV Innovations products: Rawen, 483 Lens, Stylezion and DMFs and Dossiers — across education, pharmaceuticals and commerce.",
};

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs page="Products" />
      <PageHeader
        eyebrow="Portfolio"
        title="Four products. Four brands."
        lede="Three are live under their own names. One is an internal product still in development. Each card carries the product's own colour — and its own proof point."
      />

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <Container>
          <ProductsGrid />
        </Container>
      </section>

      <CtaBand
        eyebrow="Next"
        title="Where these products came from."
        body="Each of the four started the same way — with a problem somebody had to solve by hand. The approach page walks through the five stages."
        primary={{ href: "/approach", label: "Read the approach" }}
        secondary={{ href: "/focus", label: "See the focus domains" }}
      />
    </>
  );
}
