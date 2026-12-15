import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Campus Connect" }, { name: "description", content: "Campus Connect university website." }] }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-4xl font-bold sm:text-5xl">Welcome to Campus Connect</h1>
        <p className="mt-4 text-muted-foreground">Everything students and parents need to know about campus life.</p>
        <Link to="/dormitory" className="mt-8 inline-flex rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90">Explore the Dormitory</Link>
      </main>
    </div>
  );
}
