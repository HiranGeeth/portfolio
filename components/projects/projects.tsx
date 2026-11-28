import {
  Antenna,
  ArrowRight,
  Bot,
  Compass,
  LineChart,
  Network,
  Wifi,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/ui/motion-primitives";


type Project = {
  id: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
};

const PROJECTS: Project[] = [
  {
    id: "rescue-mesh",
    icon: Compass,
    iconLabel: "Rescue Mesh",
    title:
      "Infrastructure-independent LoRaWAN mesh for disaster rescue communication",
    description:
      "Semi-finalist project at the SLIoT Competition. Achieved infrastructure-independent communication via a long-range, ultra-low-power WAN network with a custom protocol layer, encryption, AI-based filtering, and a centralized database over a LoRaWAN mesh.",
    meta: "SLIoT Competition Semi-Finalist, 2026",
    imageRatio: 1024 / 768,
    image: "/portfolio/rescue_mesh.png",
    imageAlt: "Rescue Mesh LoRaWAN self-healing network architecture",
  },
  {
    id: "ai-coverage-mapping",
    icon: LineChart,
    iconLabel: "AI Based Coverage Mapping",
    title: "RSSI-based network coverage mapping with Gaussian Process Regression",
    description:
      "Implemented an RSSI-based model that collects signal strength, generates coverage heatmaps, and models signal propagation using Gaussian Process Regression.",
    meta: "AI / Wireless, 2026",
    imageRatio: 1024 / 768,
    image: "/portfolio/ai-coverage-mapping.png",
    imageAlt: "AI-based network coverage heatmap using Gaussian Process Regression",
  },
  {
    id: "4g-enterprise-network",
    icon: Network,
    iconLabel: "4G Enterprise Network",
    title: "Multi-area OSPF enterprise network with 3G/4G cellular backhaul",
    description:
      "Successfully deployed a multi-area OSPF enterprise network with 3G/4G cellular backhaul and a WPA2-secured wireless LAN in Cisco Packet Tracer.",
    meta: "Cisco Packet Tracer, 2026",
    imageRatio: 1024 / 768,
    image: "/portfolio/4g-enterprise-network.png",
    imageAlt: "4G enterprise network topology in Cisco Packet Tracer",
  },
  {
    id: "ai-based-network-failure-prediction",
    icon: Bot,
    iconLabel: "AI based Network Failure Prediction",
    title: "AI based Wireless network failure prediction on Raspberry Pi",
    description:
      "Achieved 90% accuracy using an XGBoost regression model to predict upcoming wireless network failures. Running on a Raspberry Pi, it analyses signal strength patterns and outputs the predicted time until the next failure.",
    meta: "XGBoost · Raspberry Pi, 2026",
    imageRatio: 1024 / 768,
    image: "/portfolio/ai-failure-prediction.jpeg",
    imageAlt: "AI-based wireless network failure prediction model on Raspberry Pi",
  },
  {
    id: "5g-beamforming-array",
    icon: Antenna,
    iconLabel: "5G Beamforming Array",
    title:
      "3x3 microstrip patch array with electronic beam steering at 2.888 GHz",
    description:
      "Successfully modeled and steered the radiation of a 3x3 microstrip patch array at 2.888 GHz using Ansys HFSS, demonstrating a clear beam tilt via uniform phase excitation and progressive phase gradients.",
    meta: "Ansys HFSS, 2026",
    imageRatio: 1024 / 768,
    image: "/portfolio/hfss-array.png",
    imageAlt: "3x3 microstrip patch antenna array beam steering in Ansys HFSS",
  },
  {
    id: "sdr-ml-spectrum-analyzer",
    icon: Wifi,
    iconLabel: "SDR-ML Spectrum Analyzer",
    title: "RTL-SDR real-time RF modulation classifier and spectrum analyzer",
    description:
      "RTL-SDR-v3 based real-time RF modulation classifier and spectrum analyzer. Achieved a 0.36% accuracy increment over a conventional CNN by using a CNN + Random Forest ensemble.",
    meta: "RTL-SDR · CNN + Random Forest, 2026",
    imageRatio: 1024 / 768,
    image: "/portfolio/sdr-ml-spectrum-analyzer.png",
    imageAlt: "SDR-ML based real-time RF modulation classifier and spectrum analyzer",
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 4) : PROJECTS;

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              From RF and SDR experiments to AI-driven wireless systems, a look at the
              work that has shaped my journey in Electrical, Electronics & Telecom Engineering.
            </p>
          </FadeIn>
        ) : null}

        <div className="columns-1 gap-6 md:columns-2 md:gap-7">
          {items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}): ReactNode {
  const Icon = project.icon;
  return (
    <FadeIn
      delay={Math.min(index * 0.06, 0.3)}
      className="mb-6 break-inside-avoid md:mb-7"
    >
      <article className="project-card flex cursor-pointer flex-col gap-4 rounded-3xl border border-foreground/8 bg-background p-3 sm:p-3.5">
        <header className="flex items-center gap-2.5 px-1 pt-2">
          <span className="border-foreground/10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-background">
            <Icon className="h-3.5 w-3.5 text-foreground" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium tracking-tight text-foreground">
            {project.iconLabel}
          </span>
        </header>

        <div
          className="project-card__image ring-foreground/5 relative w-full overflow-hidden rounded-2xl bg-foreground/5 ring-1"
          style={{ aspectRatio: project.imageRatio }}
        >
          <div className="project-card__image-inner">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
              priority={index < 2}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 px-1 pb-1">
          <h3 className="text-[20px] font-medium leading-[1.2] tracking-tight text-foreground sm:text-[22px]">
            {project.title}
          </h3>
          <p className="text-[14px] leading-normal tracking-tight text-foreground/65 sm:text-[15px]">
            {project.description}
          </p>
        </div>

        <p className="px-1 pb-2 text-[12px] tracking-tight text-foreground/50">
          {project.meta}
        </p>
      </article>
    </FadeIn>
  );
}