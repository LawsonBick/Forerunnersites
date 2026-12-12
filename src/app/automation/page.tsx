import type { Metadata } from "next";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink, ArrowLink } from "@/components/button";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { automationFaqs } from "@/content/automation";
import { site } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { faqSchema, webPageSchema } from "@/lib/schema";

const page = {
  title: "Minor Website Automations for Restaurants & Small Businesses",
  description: "Website design comes first. Explore small website add-ons such as form confirmation emails and inquiry notifications, scoped to your project.",
  path: "/automation",
};
export const metadata: Metadata = buildMetadata(page);

export default function AutomationPage() {
  return (
    <>
      <section>
        <Container className="pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
          <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <SectionHeading as="h1" entrance="rise" eyebrow="Minor website automations"
              title={<>Great websites.<br /><em>Small time-savers.</em></>} />
            <div className="rise max-w-xl">
              <p className="text-lg leading-relaxed text-ink-soft">
                We focus on designing and building websites for restaurants and
                small businesses. Alongside your site, we can scope minor
                automations that make everyday website tasks a little easier.
              </p>
              <ButtonLink href="/contact?package=automation" className="mt-7">
                Discuss your website <span aria-hidden="true">↗</span>
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <section id="plans" className="border-y border-line bg-wash">
        <Container className="py-16 lg:py-20">
          <SectionHeading eyebrow="Simple, useful additions" title="Built around your website." />
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {[
              ["Form confirmation emails", "A short confirmation after someone submits a website inquiry, so they know their message went through."],
              ["Inquiry notifications", "Send website inquiries to the right business inbox, with the details you need to respond."],
            ].map(([title, copy]) => (
              <div key={title} className="border-t border-line pt-6" data-reveal="">
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-ink-soft">{copy}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-soft">
            These are examples of small additions we can discuss. Features,
            setup, ongoing support, and any third-party costs are confirmed in
            your proposal. Website build and hosting prices remain separate.
          </p>
          <div className="mt-6"><ArrowLink href="/pricing">See website packages</ArrowLink></div>
        </Container>
      </section>
      <section id="faq" className="scroll-mt-24">
        <Container className="grid gap-8 py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-24">
          <SectionHeading eyebrow="Before we start" title="A few useful answers." />
          <FaqList faqs={automationFaqs} />
        </Container>
      </section>
      <JsonLd data={[webPageSchema({ ...page, dateModified: site.contentUpdated }), faqSchema(automationFaqs, page.path)]} />
    </>
  );
}
