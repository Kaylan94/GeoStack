// sections/Contact.tsx
export default function Contact() {
  return (
    <section
      id="contact"
      className="py-32 px-6 bg-linear-to-b from-black to-neutral-950"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-semibold">
          Let’s Build or Fix Something That Matters
        </h2>

        <p className="text-white/70 max-w-2xl mx-auto">
          I collaborate with teams solving complex problems in geospatial
          systems, platform engineering, and applied AI.
        </p>

        <div className="flex justify-center gap-6 pt-6">
          <a
            href="mailto:kaylan@yourdomain.dev"
            className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition"
          >
            Email Me
          </a>

          <a
            href="https://linkedin.com/in/kaylan-palmer-76905a137"
            target="_blank"
            className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
