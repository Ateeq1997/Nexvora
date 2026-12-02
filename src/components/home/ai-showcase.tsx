import { Eyebrow } from "@/components/ui/eyebrow";

import { AiDemos } from "./ai-demos";

/** "See AI work": short pitch and tabbed live demos of what we build. */
function AiShowcase() {
  return (
    <section id="ai-demos" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="aurora top-1/2 right-[-10rem] size-[40rem] -translate-y-1/2 bg-[radial-gradient(circle,rgb(155_107_255/0.16)_0%,transparent_62%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="reveal max-w-3xl">
          <Eyebrow>Live AI demos</Eyebrow>
          <h2 className="mt-5">
            See AI work.{" "}
            <span className="serif-accent text-gradient">Then imagine it on your site.</span>
          </h2>
        </div>

        <div className="reveal mt-12 md:mt-16">
          <AiDemos />
        </div>
      </div>
    </section>
  );
}

export { AiShowcase };
