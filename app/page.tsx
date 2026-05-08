"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Navbar } from "@/components/navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const services = [
  {
    title: "Hair Styling",
    description: "Architectural cuts, sleek finishes, and editorial styling shaped around you.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Coloring",
    description: "Dimensional blondes, glosses, and custom color with luminous depth.",
    image:
      "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-1",
  },
  {
    title: "Treatments",
    description: "Restorative rituals for strength, shine, softness, and movement.",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-1",
  },
  {
    title: "Bridal",
    description: "Calm, refined occasion hair with long-wear polish.",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-1",
  },
];

const gallery = [
  {
    alt: "Glossy brunette bob hairstyle",
    src: "https://images.unsplash.com/photo-1595475884562-073c30d45670?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    alt: "Long blonde waves",
    src: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    alt: "Salon color detail",
    src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    alt: "Textured short cut",
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    alt: "Sleek salon styling",
    src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=85",
    className: "md:col-span-2 md:row-span-1",
  },
];

const reviews = [
  "The most refined color work I have ever had.",
  "Quiet luxury from the consultation to the final gloss.",
  "My cut still looks intentional six weeks later.",
  "A beautiful salon with genuinely excellent stylists.",
];

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.7 1.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M16.8 2c.34 2.34 1.67 3.74 4.02 3.9v3.32a7.5 7.5 0 0 1-4.08-1.26v6.82c0 4.43-3.8 7.3-7.78 6.05-5.55-1.75-4.97-9.8.8-10.78.73-.12 1.42-.08 2.12.1v3.48c-.32-.1-.65-.18-1.02-.18-2.68 0-3.68 3.57-1.38 4.91 1.52.9 3.7-.2 3.7-2.28V2h3.62Z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M12.15 2C6.58 2 3.7 5.58 3.7 9.48c0 1.82.96 4.08 2.5 4.8.24.12.38.07.44-.17.04-.18.26-1.05.36-1.46.03-.13.02-.24-.09-.37-.5-.6-.9-1.7-.9-2.72 0-2.73 2.08-5.37 5.62-5.37 3.06 0 5.2 2.09 5.2 5.08 0 3.37-1.7 5.7-3.9 5.7-1.21 0-2.12-1-1.83-2.24.35-1.47 1.02-3.06 1.02-4.12 0-.95-.5-1.74-1.57-1.74-1.25 0-2.25 1.29-2.25 3.02 0 1.1.37 1.85.37 1.85s-1.23 5.2-1.46 6.17c-.25 1.07-.15 2.58-.04 3.57.04.34.45.45.65.17.32-.42.84-1.25 1.1-2.28.09-.38.52-2.02.52-2.02.27.5 1.03.92 1.85.92 2.43 0 4.19-2.24 4.19-5.02 0-2.67-2.18-4.66-4.93-4.66Z" />
      </svg>
    ),
  },
];

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsBooked(true);
  }

  return (
    <main className="min-h-screen overflow-hidden bg-charcoal text-cream">
      <Navbar />

      <section id="home" className="relative flex min-h-screen items-end">
        <Image
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=2400&q=90"
          alt="Luxury hair salon interior"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/25" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-32 sm:px-8 lg:pb-28"
        >
          <p className="mb-5 text-sm uppercase tracking-[0.35em] text-gold">
            Atelier hair salon
          </p>
          <h1 className="max-w-4xl font-serif text-5xl leading-tight text-cream sm:text-7xl lg:text-8xl">
            Sculpting Your Identity
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-cream/78 sm:text-lg">
            Precision cuts, luminous color, and restorative rituals delivered
            inside an intimate, high-design salon experience.
          </p>
          <a
            href="#booking"
            className="mt-9 inline-flex rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-charcoal transition hover:bg-cream"
          >
            Book Now
          </a>
        </motion.div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="mb-12 grid gap-6 md:grid-cols-[0.9fr_1.1fr]"
        >
          <h2 className="font-serif text-4xl leading-tight text-cream sm:text-6xl">
            Signature services with a sculptural point of view.
          </h2>
          <p className="self-end text-base leading-8 text-cream/70">
            Every appointment begins with proportion, texture, tone, and the way
            your hair lives between visits. The result feels polished without
            feeling overworked.
          </p>
        </motion.div>

        <div className="grid auto-rows-[18rem] grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[16rem]">
          {services.map((service) => (
            <motion.article
              key={service.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.55 }}
              className={`group relative overflow-hidden rounded-lg border border-cream/10 bg-cream/5 ${service.className}`}
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-serif text-3xl text-cream">{service.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-cream/72">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="gallery" className="bg-cream py-24 text-charcoal lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <h2 className="max-w-2xl font-serif text-4xl leading-tight sm:text-6xl">
              A living collage of shape, gloss, and movement.
            </h2>
            <p className="max-w-md text-sm uppercase tracking-[0.28em] text-charcoal/55">
              Gallery / Recent work
            </p>
          </motion.div>

          <div className="grid auto-rows-[15rem] grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[13rem]">
            {gallery.map((image, index) => (
              <motion.figure
                key={image.src}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                className={`group relative overflow-hidden rounded-lg bg-charcoal shadow-2xl ${image.className} ${
                  index === 2 ? "md:-ml-8 md:mt-8" : ""
                } ${index === 4 ? "md:-mt-10" : ""}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="border-y border-cream/10 py-14">
        <div className="flex overflow-hidden whitespace-nowrap">
          {[...reviews, ...reviews].map((review, index) => (
            <p
              key={`${review}-${index}`}
              className="animate-marquee px-8 font-serif text-3xl text-cream/85 sm:text-5xl"
            >
              {review} <span className="text-gold">/</span>
            </p>
          ))}
        </div>
      </section>

      <section id="booking" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="grid items-center gap-10 md:grid-cols-[1fr_auto]"
        >
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-gold">
              Private appointments
            </p>
            <h2 className="max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
              Begin with a consultation, leave with hair that feels inevitable.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsBooked(false);
              setIsBookingOpen(true);
            }}
            className="inline-flex justify-center rounded-full border border-gold bg-gold px-8 py-4 text-sm font-semibold uppercase tracking-[0.22em] text-charcoal transition hover:bg-transparent hover:text-gold"
          >
            Schedule an Appointment
          </button>
        </motion.div>
      </section>

      <footer className="border-t border-cream/10 px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 text-sm text-cream/68 md:grid-cols-4">
          <div>
            <p className="font-serif text-2xl text-cream">Maison Luxe</p>
            <p className="mt-3 leading-6">High-end hair artistry in a calm, modern atelier.</p>
          </div>
          <div>
            <p className="mb-3 text-cream">Contact</p>
            <p>book@maisonluxe.example</p>
            <p>+1 212 555 0198</p>
          </div>
          <div>
            <p className="mb-3 text-cream">Hours</p>
            <p>Tue-Fri / 10am-7pm</p>
            <p>Sat / 9am-5pm</p>
          </div>
          <div>
            <p className="mb-3 text-cream">Social</p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  aria-label={social.label}
                  title={social.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/75 transition hover:border-gold hover:bg-gold hover:text-charcoal"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {isBookingOpen && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-charcoal/80 px-5 py-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="w-full max-w-xl rounded-lg border border-cream/10 bg-[#181818] p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-5">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.3em] text-gold">
                  Booking request
                </p>
                <h2 id="booking-title" className="font-serif text-4xl text-cream">
                  Schedule an Appointment
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingOpen(false)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-gold hover:text-gold"
                aria-label="Close booking form"
              >
                x
              </button>
            </div>

            {isBooked ? (
              <div className="rounded-lg border border-gold/35 bg-gold/10 p-5">
                <p className="font-serif text-3xl text-cream">Request received.</p>
                <p className="mt-3 leading-7 text-cream/70">
                  Thank you. Our salon coordinator will contact you shortly to
                  confirm your appointment time.
                </p>
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="mt-6 rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-charcoal transition hover:bg-cream"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    name="name"
                    placeholder="Full name"
                    className="rounded-md border border-cream/10 bg-charcoal px-4 py-3 text-sm text-cream outline-none transition placeholder:text-cream/35 focus:border-gold"
                  />
                  <input
                    required
                    name="phone"
                    placeholder="Phone number"
                    className="rounded-md border border-cream/10 bg-charcoal px-4 py-3 text-sm text-cream outline-none transition placeholder:text-cream/35 focus:border-gold"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <select
                    required
                    name="service"
                    defaultValue=""
                    className="rounded-md border border-cream/10 bg-charcoal px-4 py-3 text-sm text-cream outline-none transition focus:border-gold"
                  >
                    <option value="" disabled>
                      Select service
                    </option>
                    <option>Hair Styling</option>
                    <option>Coloring</option>
                    <option>Treatments</option>
                    <option>Bridal</option>
                  </select>
                  <input
                    required
                    name="date"
                    type="date"
                    className="rounded-md border border-cream/10 bg-charcoal px-4 py-3 text-sm text-cream outline-none transition focus:border-gold"
                  />
                </div>
                <textarea
                  name="notes"
                  placeholder="Notes or preferred time"
                  rows={4}
                  className="resize-none rounded-md border border-cream/10 bg-charcoal px-4 py-3 text-sm text-cream outline-none transition placeholder:text-cream/35 focus:border-gold"
                />
                <button
                  type="submit"
                  className="mt-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-charcoal transition hover:bg-cream"
                >
                  Send Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </main>
  );
}
