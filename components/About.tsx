import Image from "next/image";
import { profile } from "@/lib/profile";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-square">
                <div className="absolute inset-0 rotate-6 rounded-3xl bg-gradient-to-br from-primary-400 to-accent-500" />
                <Image
                  src="/me12.jpg"
                  alt={profile.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="relative z-10 rounded-3xl object-cover shadow-2xl"
                />
              </div>
              <div className="absolute -left-4 -top-4 h-24 w-24 animate-pulse-slow rounded-full bg-accent-400 opacity-20" />
              <div
                className="absolute -bottom-4 -right-4 h-32 w-32 animate-pulse-slow rounded-full bg-primary-400 opacity-20"
                style={{ animationDelay: "1s" }}
              />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h2 className="mb-6 font-heading text-4xl font-bold md:text-5xl">
              About <span className="text-primary-600 dark:text-primary-400">Me</span>
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="mb-2 text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {profile.yearsExperience}
                </div>
                <div className="text-neutral-600 dark:text-neutral-400">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="mb-2 text-3xl font-bold text-primary-600 dark:text-primary-400">
                  {profile.projectsCompleted}
                </div>
                <div className="text-neutral-600 dark:text-neutral-400">Projects Completed</div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 font-semibold text-primary-600 dark:text-primary-400">
                  Location
                </h4>
                <p className="text-neutral-600 dark:text-neutral-300">{profile.location}</p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-primary-600 dark:text-primary-400">Email</h4>
                <p className="text-neutral-600 dark:text-neutral-300">{profile.email}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
