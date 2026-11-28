import { Education } from "@/components/about/education";
import { PolaroidStrip } from "@/components/about/polaroid-strip";
import { Skills } from "@/components/about/skills";
import { Stack } from "@/components/about/stack";
import { ContactCard } from "@/components/contact/contact-card";
import { FadeIn } from "@/components/ui/motion-primitives";
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";
export const dynamic = "force-static";

export const metadata: Metadata = createMetadata({
  title: "About",
  description: "About me, background, and how to get in touch.",
  path: "/about",
});

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <section className="mx-auto w-full max-w-312 pt-40 sm:pt-56">
        <PolaroidStrip />
      </section>

      <section className="mx-auto w-full max-w-160 px-6 pt-20 pb-16 sm:px-10 sm:pt-28 sm:pb-24">
        <FadeIn delay={0.5}>
          <div className="rounded-4xl border border-foreground/5 bg-foreground/1.5 p-8 sm:p-12 dark:bg-foreground/3">
            <h1 className="font-serif text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
              Hello! I&rsquo;m <span className="border-b border-foreground/30 pb-0.5">Hiran Dharmapala</span>.
            </h1>
            <div className="mt-8 space-y-6 text-[17px] leading-[1.7] tracking-tight text-foreground/75 sm:text-[18px]">
              <p>
                An <strong className="font-semibold text-foreground">electrical and electronics engineering undergraduate</strong> specializing in <strong className="font-semibold text-foreground">Telecommunications Engineering</strong>, <strong className="font-semibold text-foreground">RF</strong>, <strong className="font-semibold text-foreground">wireless</strong>, and <strong className="font-semibold text-foreground">network systems</strong> passionate about turning signals in the air into reliable, production-grade communication. With hands-on experience spanning <strong className="font-semibold text-foreground">SDR spectrum analysis</strong>, <strong className="font-semibold text-foreground">AI-driven coverage mapping</strong>, and <strong className="font-semibold text-foreground">4G/5G network design</strong>, I bring a blend of simulation rigor and practical hardware execution to every project.
              </p>
              <p>
                My journey into wireless engineering began when I realized how much invisible infrastructure shapes everyday life and how much of it can be made smarter. That led me to embrace a <strong className="font-semibold text-foreground">build-first mindset</strong>: model it in HFSS, validate it on a Raspberry Pi, classify it with an ML pipeline, then ask what the result actually solves. Whether it&rsquo;s a <strong className="font-semibold text-foreground">LoRaWAN mesh for disaster rescue</strong> or a <strong className="font-semibold text-foreground">beam-steered patch array</strong>, I care about systems that work outside the lab.
              </p>
              <p>
                Currently pursuing my B.Sc. (Hons) at the <strong className="font-semibold text-foreground">University of Sri Jayewardenepura</strong>, I&rsquo;m always looking for opportunities to <strong className="font-semibold text-foreground">apply RF and network engineering to real-world problems</strong> and to keep learning from the people building them.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[40rem] px-6 pb-20 sm:px-10 sm:pb-28">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-10">
            <Education />
            <Skills />
            <Stack />
          </div>
        </FadeIn>
      </section>

      <ContactCard />
      <div className="h-12 sm:h-16" />
    </main>
  );
}
