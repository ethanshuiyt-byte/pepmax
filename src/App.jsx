import React, { useState } from "react";

export default function App() {
  const stripeLink = "https://buy.stripe.com/4gMbJ17Tc8tT8eg8lz3Je00";
  const formAction = "https://formspree.io/f/YOUR_FORM_ID";

  const handleEarlyAccessSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    try {
      await fetch(formAction, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
    } catch (error) {
      console.error("Form submission failed:", error);
    }

    window.location.href = stripeLink;
  };

  const [activeFeature, setActiveFeature] = useState("track");

  const featureScreens = {
    track: {
      label: "Track",
      title: "Complete Peptide Management",
      image: "/track.png",
    },
    database: {
      label: "Database",
      title: "Full Peptide Database",
      image: "/database.png",
    },
    choose: {
      label: "Choose",
      title: "Choose From 10+ Peptides & Stacks",
      image: "/choose.png",
    },
    transformation: {
      label: "Transform",
      title: "See Your Transformation",
      image: "/transformation.png",
    },
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F4F6] text-[#1E1E24]">
      <section className="relative px-6 py-8 md:px-12 lg:px-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(123,88,198,0.2),transparent_35%),radial-gradient(circle_at_top_left,rgba(16,165,139,0.2),transparent_35%)]" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-3xl border border-[#E1E3E8] bg-white px-5 py-4 shadow-sm">
          <div className="flex items-center">
            <img
              src="/icon.png"
              alt="PepMax app icon"
              className="h-12 w-12 rounded-2xl object-cover shadow-md"
            />
          </div>

          <a
            href="#reserve"
            className="rounded-2xl bg-gradient-to-r from-[#10A58B] via-[#6D8FB8] to-[#7B58C6] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
          >
            Save My Spot
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#CFE7E2] bg-[#EAF8F4] px-4 py-2 text-sm font-semibold text-[#10A58B]">
              ✦ Early access now open
            </div>

            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight text-[#1E1E24] md:text-7xl">
              Join early access for PepMax.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6F7480] md:text-xl">
              Early Premium Access To The Only Visual Transformative Peptide App. See How You Would Look With Any Peptide Stack.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#reserve"
                className="rounded-2xl bg-gradient-to-r from-[#10A58B] via-[#6D8FB8] to-[#7B58C6] px-7 py-4 text-center text-base font-semibold text-white shadow-lg transition hover:opacity-95"
              >
                Save My Spot →
              </a>
            </div>

            <p className="mt-5 max-w-xl text-xs leading-5 text-[#7B7F8A]">
              PepMax is for tracking, organization, and educational visualization only. It does not provide medical advice, diagnosis, treatment plans, dosing instructions, or product recommendations.
            </p>
          </div>

          <div id="reserve" className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-[#10A58B]/20 via-[#6D8FB8]/20 to-[#7B58C6]/20 blur-3xl" />
            <div className="relative rounded-[3rem] border border-[#E1E3E8] bg-white p-6 shadow-xl">
              <div className="mb-5">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#10A58B]">Early Access</p>
                <h3 className="mt-2 text-3xl font-black text-[#1E1E24]">Reserve your spot</h3>
                <p className="mt-2 text-sm leading-6 text-[#7B7F8A]">
                  Enter your name and email to reserve your PepMax early access spot.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleEarlyAccessSubmit}>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#4B4F5C]">Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="min-h-14 w-full rounded-2xl border border-[#D9DDE5] bg-white px-5 text-[#1E1E24] outline-none placeholder:text-[#9AA0AA] focus:border-[#10A58B]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#4B4F5C]">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="min-h-14 w-full rounded-2xl border border-[#D9DDE5] bg-white px-5 text-[#1E1E24] outline-none placeholder:text-[#9AA0AA] focus:border-[#10A58B]"
                  />
                </div>

                <input type="hidden" name="interest" value="PepMax Early Access" />

                <button
                  type="submit"
                  className="min-h-14 w-full rounded-2xl bg-gradient-to-r from-[#10A58B] via-[#6D8FB8] to-[#7B58C6] px-7 font-semibold text-white shadow-md transition hover:opacity-95"
                >
                  Save My Spot
                </button>
              </form>

              <p className="mt-4 text-center text-xs leading-5 text-[#7B7F8A]">
                After saving your spot, you’ll be redirected to complete early access.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="px-6 pb-20 pt-10 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#10A58B]">
              Features
            </p>
            <h2 className="text-4xl font-black tracking-tight text-[#1E1E24] md:text-5xl">
              Explore PepMax
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#6F7480]">
              Track peptides, browse the database, choose stacks, and preview your transformation.
            </p>
          </div>

          <div className="mx-auto mb-8 flex w-full max-w-3xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#E1E3E8] bg-white p-2 shadow-sm">
            {Object.entries(featureScreens).map(([key, item]) => (
              <button
                key={key}
                onClick={() => setActiveFeature(key)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  activeFeature === key
                    ? "bg-gradient-to-r from-[#10A58B] via-[#6D8FB8] to-[#7B58C6] text-white shadow-md"
                    : "bg-transparent text-[#6F7480] hover:bg-[#F2F4F7] hover:text-[#1E1E24]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#E1E3E8] bg-white p-4 shadow-xl">
            <div className="rounded-[1.5rem] bg-[#F4F4F6] p-3">
              <img
                src={featureScreens[activeFeature].image}
                alt={featureScreens[activeFeature].title}
                className="h-auto w-full rounded-[1.25rem] object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
