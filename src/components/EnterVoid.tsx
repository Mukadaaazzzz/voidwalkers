export default function EnterVoid() {
  return (
    <section id="void" className="relative border-t border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="section-label mb-4">Enter the Void</p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              It&apos;s about
              <br />
              <span className="text-lime">identity.</span>
            </h2>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-dim sm:text-lg lg:col-span-8">
            <p className="text-white/90">
              Voidwalkers isn&apos;t about saving the world.
              <br />
              It isn&apos;t about conquering galaxies.
              <br />
              <span className="font-medium text-lime">It&apos;s about identity.</span>
            </p>
            <p>
              Every Voidwalker represents a different personality hidden behind
              a simple pixel face. Some are loud. Some are silent. Some stand
              out. Others disappear into the crowd.
            </p>
            <p>
              The Void isn&apos;t a place.
              <br />
              <span className="font-medium text-white">It&apos;s a state of mind.</span>
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "No Leaders",
                  body: "No hierarchy to climb—only identities to hold.",
                },
                {
                  title: "No Followers",
                  body: "No crowd to join. Presence is enough.",
                },
                {
                  title: "Only Walkers",
                  body: "3456 paths. One void. Your face among them.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/8 bg-surface px-5 py-5"
                >
                  <p className="font-display text-sm font-semibold tracking-wide text-lime">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-dim">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
