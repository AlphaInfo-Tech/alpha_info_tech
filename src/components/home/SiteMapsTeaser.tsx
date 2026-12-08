import Image from "next/image";
import Container from "../Container";
import SectionHeading from "../SectionHeading";
import { Button } from "../Button";
import { siteMaps } from "@/lib/content";

export default function SiteMapsTeaser() {
  return (
    <section className="bg-white py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-[240px] lg:order-2">
            <div className="rounded-[2rem] border border-black/10 bg-navy p-2.5 shadow-xl">
              <Image
                src="/3d-site-maps/demo-phone.jpg"
                alt="A 3D site map of a plot layout on a phone, with one plot selected and an Enquire on WhatsApp button."
                width={585}
                height={1266}
                sizes="240px"
                className="h-auto w-full rounded-[1.6rem]"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="New · 3D Site Maps"
              title="3D Site Maps for Plot Layouts"
              description="Turn your DTCP map into a live 3D site buyers can explore on their phone, with plot status, facing and one-tap WhatsApp enquiry."
            />
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/3d-site-maps">See how it works</Button>
              <Button href={siteMaps.demoUrl} variant="secondary">
                Try the Live Demo
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
