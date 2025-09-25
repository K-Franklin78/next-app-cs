import Image from "next/image";

export default async function HomePage() {
  // Example of SSR fetch (disable cache to prove it’s server-rendered each request)
  const nowRes = await fetch("https://worldtimeapi.org/api/ip", {
    cache: "no-store",
  });
  const now = await nowRes.json();

  return (
    <section className="space-y-6">
      <header className="flex items-center gap-6">
        <Image
          src="/profile.jpg"
          width={96}
          height={96}
          alt="Profile"
          className="h-24 w-24 rounded-full object-cover"
          priority
        />
        <div>
          <h1 className="text-3xl font-bold">Your Name</h1>
          <p className="text-neutral-600">
            Frontend Developer • React • TypeScript • Next.js
          </p>
        </div>
      </header>

      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <p className="text-sm text-neutral-500">
          Server time (SSR fetch):{" "}
          <span className="font-mono">{now.datetime}</span>
        </p>
      </div>

      <section>
        <h2 className="mb-3 text-2xl font-semibold">About me</h2>
        <p className="max-w-prose text-neutral-700">
          Short intro about your experience, focus, and what you love to build.
        </p>
      </section>
    </section>
  );
}
