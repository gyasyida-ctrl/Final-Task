import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Clapperboard,
  CookingPot,
  Cpu,
  Leaf,
  Music2,
  Mountain,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";

type Club = {
  name: string;
  category: string;
  description: string;
  details: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
};

const clubs: Club[] = [
  {
    name: "Trail & Tide Outdoor Club",
    category: "Outdoors",
    description:
      "Find fresh air and good company on local trails, green spaces, and easy weekend adventures.",
    details:
      "A welcoming space for anyone who wants to spend more time outside. Come along for relaxed walks, beginner-friendly adventures, and practical tips for exploring responsibly.",
    image: "/club-outdoor.jpg",
    imageAlt: "Students with daypacks taking in a forest trail overlook",
    icon: Mountain,
  },
  {
    name: "Makers Lab Robotics",
    category: "Technology",
    description:
      "Turn big ideas into working prototypes with a curious, hands-on community of makers.",
    details:
      "Build, test, and improve projects together in a friendly workshop setting. You can bring experience or simply bring questions—there is always something new to try.",
    image: "/club-robotics.jpg",
    imageAlt: "Students collaborating on a small robot at a workbench",
    icon: Cpu,
  },
  {
    name: "Northfield Film Society",
    category: "Arts & Film",
    description:
      "Watch thoughtfully chosen films, trade recommendations, and make stories of your own.",
    details:
      "From laid-back movie nights to conversations about camera work and storytelling, the Film Society is a place to enjoy cinema and explore how it gets made.",
    image: "/club-film.jpg",
    imageAlt: "Film club members talking beside a cinema camera",
    icon: Clapperboard,
  },
  {
    name: "Greenhouse Collective",
    category: "Sustainability",
    description:
      "Get your hands in the soil and learn simple ways to grow greener habits together.",
    details:
      "Share a love of plants, learn the basics of growing, and work on small sustainability projects. All levels of gardening experience are welcome.",
    image: "/club-greenhouse.jpg",
    imageAlt: "Student volunteers tending seedlings in a sunlit greenhouse",
    icon: Leaf,
  },
  {
    name: "Campus Culinary Society",
    category: "Food & Culture",
    description:
      "Share recipes, learn kitchen skills, and celebrate the stories behind the food we love.",
    details:
      "Bring your appetite and your curiosity. Members explore new flavors, exchange family favorites, and enjoy making food together in a relaxed setting.",
    image: "/club-culinary.jpg",
    imageAlt: "Students preparing fresh ingredients together in a teaching kitchen",
    icon: CookingPot,
  },
  {
    name: "Night Owls Jazz Ensemble",
    category: "Music",
    description:
      "Find your rhythm with welcoming jam sessions, shared listening, and live music practice.",
    details:
      "The Night Owls bring musicians and music fans together to explore jazz. Join in to play, listen, learn a new part, or simply enjoy making music with other students.",
    image: "/club-jazz.jpg",
    imageAlt: "Student musicians rehearsing together in a campus music room",
    icon: Music2,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Campus Clubs | President University Pekanbaru" },
      {
        name: "description",
        content:
          "Discover student clubs and communities at President University Pekanbaru.",
      },
      { property: "og:title", content: "Campus Clubs | President University Pekanbaru" },
      {
        property: "og:description",
        content: "Find your people and explore campus clubs at President University Pekanbaru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [selectedClub, setSelectedClub] = useState<Club | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedClub && !dialog.open) dialog.showModal();
    if (!selectedClub && dialog.open) dialog.close();
  }, [selectedClub]);

  useEffect(() => {
    if (!selectedClub) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedClub]);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-primary-foreground/15 bg-primary text-primary-foreground shadow-sm">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <a href="#top" className="min-w-0 max-w-[210px] leading-tight" aria-label="President University Pekanbaru home">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              Student life
            </span>
            <span className="mt-1 block truncate text-sm font-semibold tracking-tight">
              President University Pekanbaru
            </span>
          </a>

          <nav aria-label="Main navigation" className="flex items-center gap-5">
            <a
              href="#clubs"
              aria-current="page"
              className="border-b border-primary-foreground/60 py-2 text-sm font-medium text-primary-foreground transition-colors hover:text-primary-foreground/75"
            >
              Campus Clubs
            </a>
            <a
              href="#clubs"
              className="hidden items-center gap-2 rounded-full bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              Explore clubs <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="border-b border-border bg-secondary/60">
          <div className="mx-auto grid max-w-7xl gap-9 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] md:items-end md:py-20">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                <Sparkles aria-hidden="true" className="size-3.5" /> Student life
              </p>
              <h1 className="mt-5 font-serif text-5xl leading-[0.98] tracking-[-0.045em] text-foreground sm:text-6xl">
                Campus Clubs
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">
                Find your people, follow a new curiosity, or bring an idea to life. Campus clubs make it easy to feel at home and make more of your time here.
              </p>
            </div>

            <div className="flex items-center gap-4 rounded-3xl border border-primary/10 bg-background p-5 shadow-sm sm:p-6">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-accent text-primary">
                <Leaf aria-hidden="true" className="size-6" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  Sample club listings
                </p>
                <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                  06 <span className="text-sm font-normal text-muted-foreground">ways to belong</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="clubs" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-16">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
                Discover your community
              </p>
              <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
                Start with what sparks you.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              From making and music to the outdoors, there is room to explore at your own pace.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {clubs.map((club, index) => {
              const ClubIcon = club.icon;
              return (
                <article
                  key={club.name}
                  className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-muted">
                    <img
                      src={club.image}
                      alt={club.imageAlt}
                      width={1536}
                      height={1024}
                      fetchPriority={index === 0 ? "high" : "auto"}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="size-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                      <ClubIcon aria-hidden="true" className="size-3.5 text-primary" />
                      {club.category}
                    </span>
                  </div>
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-card-foreground">
                      {club.name}
                    </h3>
                    <p className="mt-2 min-h-[3.5rem] text-sm leading-6 text-muted-foreground">
                      {club.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedClub(club)}
                      aria-label={`View details for ${club.name}`}
                      className="mt-5 inline-flex h-11 w-full items-center justify-between rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      View Details <ArrowUpRight aria-hidden="true" className="size-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16">
          <div className="flex flex-col gap-5 rounded-3xl bg-primary px-6 py-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:px-9 sm:py-9">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary-foreground/70">
                Your campus, your people
              </p>
              <h2 className="mt-2 font-serif text-2xl tracking-tight sm:text-3xl">
                There is always something to try.
              </h2>
            </div>
            <a
              href="#clubs"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-foreground px-5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              Browse the clubs <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-semibold text-foreground">President University Pekanbaru</span>
          <span>Campus Clubs · Student life</span>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        aria-labelledby={selectedClub ? `club-dialog-title-${clubs.indexOf(selectedClub)}` : undefined}
        onClose={() => setSelectedClub(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto max-h-[90vh] w-[min(92vw,640px)] overflow-y-auto rounded-3xl border-0 bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-foreground/60"
      >
        {selectedClub && (
          <div>
            <div className="relative aspect-[3/2] overflow-hidden bg-muted">
              <img
                src={selectedClub.image}
                alt={selectedClub.imageAlt}
                width={1536}
                height={1024}
                className="size-full object-cover"
              />
              <button
                type="button"
                aria-label="Close details"
                onClick={() => dialogRef.current?.close()}
                className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background/95 text-foreground shadow-sm transition-colors hover:bg-background"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <span className="inline-flex rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
                {selectedClub.category}
              </span>
              <h2
                id={`club-dialog-title-${clubs.indexOf(selectedClub)}`}
                className="mt-4 font-serif text-3xl leading-tight tracking-tight"
              >
                {selectedClub.name}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {selectedClub.details}
              </p>
              <p className="mt-5 rounded-2xl bg-secondary px-4 py-3 text-sm leading-6 text-secondary-foreground">
                Sample club listing — contact your campus student-life team for current meeting information.
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Close details
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
