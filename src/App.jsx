import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Heart,
  Leaf,
  Menu,
  Truck,
  Utensils,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import tiffgoLogo from "./assets/tiffgo-logo.png";
import { Routes, Route } from "react-router-dom";
import Survey from "./pages/Survey.jsx";

const meals = [
  {
    name: "Veg Meal",
    description: "A satisfying everyday meal with fresh, homestyle flavours.",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
    tags: ["Rice", "Chapati", "Dal", "Vegetable"],
  },
  {
    name: "Non-Veg Meal",
    description:
      "A hearty meal prepared to bring comfort to your everyday routine.",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=85",
    tags: ["Rice", "Chapati", "Curry", "Accompaniments"],
  },
  {
    name: "Special Meal",
    description:
      "Enjoy a little extra variety with meals planned around your needs.",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    tags: ["Freshly prepared", "Balanced", "Filling"],
  },
];

const benefits = [
  {
    icon: Heart,
    title: "Homestyle Comfort",
    description: "Everyday meals inspired by the comfort of home.",
  },
  {
    icon: Utensils,
    title: "Affordable Meals",
    description: "Good food at prices that respect your daily budget.",
  },
  {
    icon: Clock,
    title: "Everyday Convenience",
    description: "Spend less time worrying about your next meal.",
  },
  {
    icon: Truck,
    title: "Doorstep Delivery",
    description: "Convenient meal delivery planned around your location.",
  },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Our Meals", "#meals"],
    ["How It Works", "#how-it-works"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-cream text-dark">
      {/* NAVBAR */}
      <header className="fixed top-0 z-50 w-full border-b border-green-900/10 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" onClick={closeMenu} className="flex items-center">
            <img
              src={tiffgoLogo}
              alt="TiffGo - The Tiffin of Goa"
              className="h-20 w-20 rounded-xl bg-white object-contain"
            />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map(([label, link]) => (
              <a
                key={label}
                href={link}
                className="text-sm font-semibold text-dark/75 transition hover:text-primary"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-secondary md:flex"
          >
            Get Started <ArrowRight size={16} />
          </a>

          <button
            className="rounded-lg p-2 text-primary md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-green-900/10 bg-cream px-6 py-5 md:hidden">
            {navLinks.map(([label, link]) => (
              <a
                key={label}
                href={link}
                onClick={closeMenu}
                className="block border-b border-green-900/10 py-3 font-semibold"
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-4 block rounded-full bg-primary px-5 py-3 text-center font-bold text-white"
            >
              Get Started
            </a>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[760px] items-center pt-24"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=90"
            alt="Freshly prepared Indian meal"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102D1D]/95 via-[#102D1D]/75 to-[#102D1D]/20" />
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <Leaf size={16} className="text-lime-300" />
              Your everyday meal partner
            </span>

            <h2 className="font-heading text-5xl font-extrabold leading-[1.15] text-white md:text-7xl">
              Good Food.
              <br />
              Fair Prices.
              <br />
              <span className="text-orange-400">Every Day.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-white/85 md:text-lg">
              Your daily meals, made simple. TiffGo brings affordable,
              homestyle-inspired food closer to the people who need it.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-amber-600"
              >
                Explore TiffGo <ArrowRight size={18} />
              </a>
              <a
                href="#meals"
                className="rounded-full border border-white/60 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-primary"
              >
                Explore Meals
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-7 text-sm font-medium text-white/90">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-lime-300" /> Affordable
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-lime-300" /> Convenient
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-lime-300" />{" "}
                Everyday Food
              </span>
            </div>
          </motion.div>

          <div className="hidden md:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="ml-auto max-w-sm rounded-3xl border border-white/30 bg-white/10 p-4 shadow-2xl backdrop-blur-md"
            >
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85"
                alt="Indian thali meal"
                className="h-72 w-full rounded-2xl object-cover"
              />
              <div className="p-4 text-white">
                <p className="font-heading text-xl font-bold">
                  A taste of home.
                </p>
                <p className="mt-2 text-sm text-white/75">
                  Simple meals. Everyday comfort.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="bg-primary px-5 py-7 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 text-center md:justify-between md:text-left">
          <p className="font-heading text-xl font-bold">
            Good food should be accessible to everyone.
          </p>
          <span className="text-sm font-medium text-white/75">
            A better everyday meal experience starts here.
          </span>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-8"
      >
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh home-style food"
            className="h-[430px] w-full rounded-[2rem] object-cover shadow-xl"
          />
          <div className="absolute -bottom-6 -right-3 rounded-2xl bg-accent p-6 text-white shadow-xl md:-right-6">
            <p className="font-heading text-2xl font-extrabold">TiffGo</p>
            <p className="text-sm font-medium">The Tiffin of Goa</p>
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-extrabold uppercase tracking-[3px] text-secondary">
            Who We Are
          </p>
          <h2 className="font-heading text-4xl font-extrabold leading-tight md:text-5xl">
            A little taste of <span className="text-primary">home,</span>{" "}
            wherever you are.
          </h2>
          <p className="mt-6 leading-8 text-muted">
            We understand that finding affordable, satisfying everyday food can
            be difficult when you are away from home. That's where TiffGo comes
            in.
          </p>
          <p className="mt-4 leading-8 text-muted">
            TiffGo aims to make daily meals convenient and accessible through
            affordable meal options and a simple subscription experience.
            Because everyone deserves a good meal.
          </p>
          <a
            href="#how-it-works"
            className="mt-8 inline-flex items-center gap-2 font-bold text-primary hover:gap-4"
          >
            Discover how it works <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* MEALS */}
      <section id="meals" className="bg-white px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[3px] text-secondary">
              What's Cooking?
            </p>
            <h2 className="font-heading text-4xl font-extrabold md:text-5xl">
              Everyday meals, <span className="text-primary">made better.</span>
            </h2>
            <p className="mt-5 leading-7 text-muted">
              Simple, satisfying meal options designed around your everyday
              needs.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {meals.map((meal, index) => (
              <motion.div
                key={meal.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="overflow-hidden rounded-3xl border border-green-900/10 bg-cream shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="h-64 w-full object-cover"
                />
                <div className="p-7">
                  <h3 className="font-heading text-2xl font-bold">
                    {meal.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {meal.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {meal.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="mt-7 flex items-center justify-between border-t border-green-900/10 pt-5 font-bold text-primary"
                  >
                    Enquire Now <ChevronRight size={20} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted">
            Meal selections and availability will depend on the operating menu
            and location.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="px-5 py-24 md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[3px] text-secondary">
              Simple & Convenient
            </p>
            <h2 className="font-heading text-4xl font-extrabold md:text-5xl">
              How TiffGo works
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {[
              [
                "01",
                "Choose Your Meal",
                "Explore available meal options and select what works for you.",
                Utensils,
              ],
              [
                "02",
                "Choose Your Plan",
                "Share your meal requirements and select a suitable subscription.",
                CheckCircle2,
              ],
              [
                "03",
                "Enjoy Your Meals",
                "Receive your meals conveniently at your designated location.",
                Truck,
              ],
            ].map(([number, title, description, Icon]) => (
              <div
                key={number}
                className="relative rounded-3xl bg-white p-9 text-center shadow-sm"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-primary">
                  <Icon size={30} />
                </div>
                <p className="mt-6 text-sm font-extrabold tracking-widest text-accent">
                  {number}
                </p>
                <h3 className="mt-3 font-heading text-2xl font-bold">
                  {title}
                </h3>
                <p className="mt-4 leading-7 text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#153D29] px-5 py-24 text-white md:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[3px] text-lime-300">
              The TiffGo Difference
            </p>
            <h2 className="font-heading text-4xl font-extrabold md:text-5xl">
              More than just a meal.
            </h2>
            <p className="mt-5 leading-7 text-white/65">
              We want to make your everyday food experience easier, better and
              more dependable.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/15 bg-white/5 p-7 transition hover:bg-white/10"
              >
                <Icon size={32} className="text-lime-300" />
                <h3 className="mt-6 font-heading text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-extrabold uppercase tracking-[3px] text-secondary">
              Made For Everyday Life
            </p>
            <h2 className="font-heading text-4xl font-extrabold leading-tight md:text-5xl">
              Whoever you are,{" "}
              <span className="text-primary">
                there's a place at our table.
              </span>
            </h2>
            <p className="mt-6 leading-8 text-muted">
              Whether you're working long shifts, studying, living away from
              family or simply looking for a convenient everyday meal, TiffGo
              wants to make food one less thing to worry about.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              "Working Professionals",
              "Students",
              "Bachelors",
              "Workers & Staff",
            ].map((item, index) => (
              <div
                key={item}
                className={`flex min-h-36 items-end rounded-2xl p-5 font-heading text-lg font-bold text-white shadow-lg ${
                  index % 2 === 0 ? "bg-primary" : "bg-secondary"
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="bg-accent px-5 py-20 text-center text-white md:px-8"
      >
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-extrabold uppercase tracking-[3px]">
            Let's Get Started
          </p>
          <h2 className="font-heading text-4xl font-extrabold leading-tight md:text-6xl">
            Your everyday meal is just around the corner.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-white/90">
            Interested in TiffGo? Get in touch and tell us what kind of meals
            you need. We would love to hear from you.
          </p>
          <a
            href="mailto:hello@tiffgo.in"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-primary shadow-lg transition hover:-translate-y-1"
          >
            Get in Touch <ArrowRight size={19} />
          </a>
          <p className="mt-5 text-xs text-white/80">
            Contact details and enquiry options will be updated before launch.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#102D1D] px-5 pb-8 pt-16 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          <div>
            <h2 className="font-heading text-3xl font-extrabold">
              TiffGo<span className="text-accent">.</span>
            </h2>
            <p className="mt-2 text-xs font-semibold tracking-[3px] text-white/50">
              THE TIFFIN OF GOA
            </p>
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
              Good food. Fair prices. Every day. Making everyday meals simpler
              and more accessible.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold">Quick Links</h3>
            <div className="mt-5 grid grid-cols-2 gap-4 text-sm text-white/60">
              {navLinks.map(([label, link]) => (
                <a
                  key={label}
                  href={link}
                  className="transition hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold">Stay Connected</h3>
            <p className="mt-5 text-sm leading-7 text-white/60">
              Have questions or want to know more about TiffGo?
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-lime-300"
            >
              Contact Us <ArrowRight size={16} />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-white/40">
          © {new Date().getFullYear()}{" "}
          TiffGo – The Tiffin of Goa. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/survey" element={<Survey />} />
    </Routes>
  );
}
