import { motion } from "framer-motion";
import {
  Snowflake,
  FileText,
  BadgeCheck,
  Wallet,
  MapPin,
  Radio,
} from "lucide-react";
import GiantWord from "./GiantWord";
import SectionHead from "./SectionHead";
import Tilt from "./Tilt";
import AmbientBackground from "./AmbientBackground";
import Media from "./Media";

const FEATURES = [
  {
    icon: Snowflake,
    title: "Continuous cooling",
    desc: "Industrial reefers, temperature logged every 30 seconds — never a warm minute.",
  },
  {
    icon: FileText,
    title: "Auto documentation",
    desc: "Digital waybills, temperature logs and delivery proofs, generated automatically.",
  },
  {
    icon: BadgeCheck,
    title: "Verified drivers",
    desc: "Government-authenticated IDs and inspected vehicles only. No exceptions.",
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    desc: "Price per km, upfront. Our quote is your invoice — zero hidden fees.",
  },
  {
    icon: MapPin,
    title: "Smart routing",
    desc: "Routes optimised for traffic, temperature and delivery windows.",
  },
  {
    icon: Radio,
    title: "Real-time tracking",
    desc: "Live GPS and temperature. Always know exactly where your goods are.",
  },
];

export default function FeaturesGrid() {
  return (
    <section
      id="features"
      className="section-pad relative overflow-hidden bg-black"
    >
      <AmbientBackground />
      <GiantWord
        text="EXCELLENCE"
        anim="diag"
        parallax="0.28"
        className="left-[1%] top-[7%] text-[clamp(150px,22vw,360px)] text-[#141414]"
      />
      <div className="container-x relative z-10">
        <SectionHead
          label="Capabilities"
          title="Precision, built into every mile."
          dark
          reveal="char"
        />

        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const fromTop = i % 2 === 0;
            return (
              <Tilt
                key={f.title}
                max={6}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] transition-colors duration-300 hover:border-green-500 hover:bg-green-500"
              >
                <motion.div
                  initial={{ opacity: 0, y: fromTop ? -50 : 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  className="p-7"
                >
                  <f.icon className="h-6 w-6 text-white" strokeWidth={1.75} />
                  <h3 className="mt-10 text-lg font-semibold tracking-tight text-white">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/65 transition-colors duration-600 group-hover:text-white">
                    {f.desc}
                  </p>
                </motion.div>
              </Tilt>
            );
          })}
        </div>

        <Media
          src="/images/network-earth.jpg"
          ratio="21 / 9"
          overlay="full"
          reveal
          parallax={0.12}
          alt="Earth at night, city lights glowing — a connected global network"
          className="mt-16 rounded-2xl"
          sizes="100vw"
        >
          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
            <p className="eyebrow justify-center text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Always on
            </p>
            <p className="mt-4 font-display text-2xl font-semibold text-white md:text-4xl">
              Live GPS &amp; temperature, logged every 30 seconds.
            </p>
          </div>
        </Media>
      </div>
    </section>
  );
}
