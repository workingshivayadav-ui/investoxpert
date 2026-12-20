import type { DeveloperLogo } from "@/types/homepage";

interface TrustedDevelopersProps {
  developers: DeveloperLogo[];
}

export function TrustedDevelopers({ developers }: TrustedDevelopersProps) {
  return (
    <section className="w-full bg-[#F7F8F8] py-7 sm:py-8">
      <div className="mx-auto flex w-full max-w-[1160px] flex-col items-start gap-6 px-4 sm:px-6 xl:flex-row xl:items-center xl:justify-between xl:px-5">
        <div className="flex shrink-0 items-center gap-6 xl:pr-6">
          <p className="text-xs font-medium uppercase leading-snug tracking-wide text-[#222222] sm:text-[13px]">
            OUR TRUSTED
            <br />
            DEVELOPERS
          </p>
          <div className="hidden h-11 w-px bg-[#717171]/40 xl:block" aria-hidden="true" />
        </div>

        <div className="grid w-full grid-cols-2 place-items-center gap-x-6 gap-y-5 sm:grid-cols-4 xl:flex xl:flex-1 xl:items-center xl:justify-between xl:gap-x-6">
          {developers.map((dev) => (
            <div
              key={dev.id}
              className="flex h-10 w-full items-center justify-center opacity-90 transition hover:opacity-100 xl:w-auto"
            >
              <img
                src={dev.logoSrc}
                alt={dev.name}
                className="h-7 w-auto max-w-[115px] object-contain sm:h-8 xl:h-9"
              />
            </div>
          ))}

          <a
            href="#featured-projects"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-black px-4 text-xs font-medium text-[#111111] transition hover:bg-black hover:text-white sm:text-sm"
          >
            &amp; 50+ More
          </a>
        </div>
      </div>
    </section>
  );
}

