import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, BookOpen, GraduationCap, FlaskConical, Globe2, Calculator, Cpu, Shield, Code, Wifi, Cloud, BarChart3, DollarSign, Users, TrendingUp, Landmark, Zap, Network, Lock } from "lucide-react";

const categories = [
  {
    id: "preparatory",
    label: "Preparatory",
    color: "bg-gray-100 text-gray-700",
    description: "A rigorous foundation year to prepare students for engineering and technology degrees.",
    tracks: [
      {
        label: null,
        programs: [
          { title: "Maths-Physics", duration: "1 Year", icon: FlaskConical, tags: ["Mathematics", "Physics", "Science"] },
        ],
      },
    ],
  },
  {
    id: "bachelors",
    label: "Bachelors",
    color: "bg-secondary text-white",
    description: "Three-year undergraduate degrees combining rigorous theory with hands-on industry projects.",
    tracks: [
      {
        label: "Tech",
        labelColor: "bg-secondary text-white",
        programs: [
          { title: "Automatic and Industrial Computing", duration: "3 Years", icon: Cpu, tags: ["Automation", "Embedded Systems", "IoT"] },
          { title: "Business Computing", duration: "3 Years", icon: Code, tags: ["Development", "IS", "Management"] },
          { title: "Computer Science", duration: "3 Years", icon: Network, tags: ["Algorithms", "Systems", "Software"] },
        ],
      },
      {
        label: "Business",
        labelColor: "bg-primary text-secondary",
        programs: [
          { title: "Finance", duration: "3 Years", icon: DollarSign, tags: ["Financial Markets", "Accounting", "Analytics"] },
          { title: "Management", duration: "3 Years", icon: Users, tags: ["Strategy", "Leadership", "Operations"] },
          { title: "Marketing", duration: "3 Years", icon: TrendingUp, tags: ["Digital Marketing", "Branding", "Growth"] },
        ],
      },
    ],
  },
  {
    id: "masters",
    label: "Masters",
    color: "bg-secondary text-white",
    description: "Advanced two-year degrees specializing in the technologies and business disciplines shaping tomorrow.",
    tracks: [
      {
        label: "Tech",
        labelColor: "bg-secondary text-white",
        programs: [
          { title: "Big Data & Data Science", duration: "2 Years", icon: BarChart3, tags: ["Machine Learning", "AI", "Analytics", "Python"] },
          { title: "Cybersecurity", duration: "2 Years", icon: Shield, tags: ["Network Security", "Zero Trust", "Incident Response"] },
          { title: "DevOps & SRE", duration: "2 Years", icon: Cloud, tags: ["Cloud", "CI/CD", "Reliability Engineering"] },
          { title: "Internet of Things (IoT)", duration: "2 Years", icon: Wifi, tags: ["Embedded", "Connected Devices", "Edge Computing"] },
          { title: "SE & DevOps", duration: "2 Years", icon: Code, tags: ["Software Engineering", "DevOps", "Architecture"] },
        ],
      },
      {
        label: "Business",
        labelColor: "bg-primary text-secondary",
        programs: [
          { title: "Accounting, Control and Audit", duration: "2 Years", icon: Calculator, tags: ["Audit", "Controlling", "IFRS"] },
          { title: "Digital Human Resource Management", duration: "2 Years", icon: Users, tags: ["HR Tech", "Talent", "People Analytics"] },
          { title: "Digital Corporate Management", duration: "2 Years", icon: Landmark, tags: ["Strategy", "Digital Transformation", "Leadership"] },
          { title: "Financial Engineering", duration: "2 Years", icon: DollarSign, tags: ["FinTech", "Derivatives", "Risk Management"] },
          { title: "International Commerce & Marketing", duration: "2 Years", icon: Globe2, tags: ["Export", "Digital Marketing", "International Trade"] },
        ],
      },
    ],
  },
  {
    id: "engineering",
    label: "Engineering",
    color: "bg-primary text-secondary",
    description: "Five-year engineering cycles producing highly qualified engineers across digital and industrial disciplines.",
    tracks: [
      {
        label: null,
        programs: [
          { title: "Business Computing", duration: "5 Years", icon: Code, tags: ["IS Engineering", "Enterprise Systems", "Business IT"] },
          { title: "Electromechanics", duration: "5 Years", icon: Zap, tags: ["Electrical Systems", "Mechanics", "Industrial"] },
          { title: "SE, DevOps & SRE", duration: "5 Years", icon: Cloud, tags: ["Software Engineering", "DevOps", "Site Reliability"] },
          { title: "Systems Security", duration: "5 Years", icon: Lock, tags: ["Cybersecurity", "Network Defense", "Threat Detection"] },
          { title: "Telecommunications", duration: "5 Years", icon: Network, tags: ["Networks", "Signal Processing", "5G"] },
        ],
      },
    ],
  },
  {
    id: "double-degree",
    label: "Double Degree",
    color: "bg-gray-800 text-white",
    description: "International double-degree partnerships giving students a diploma from Horizon and a prestigious global partner university.",
    tracks: [
      {
        label: null,
        programs: [
          { title: "France", duration: "Variable", icon: Globe2, tags: ["French Partner Universities", "Europe", "Erasmus"] },
          { title: "Beijing Polytechnic", duration: "Variable", icon: Globe2, tags: ["China", "Engineering", "Technology"] },
          { title: "Binzhou Polytechnic", duration: "Variable", icon: Globe2, tags: ["China", "Applied Sciences"] },
          { title: "Guizhou College", duration: "Variable", icon: Globe2, tags: ["China", "International Cooperation"] },
        ],
      },
    ],
  },
];

export default function Programs() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-black text-secondary mb-6 tracking-tight">Academic Programs</h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            From preparatory year to double-degree partnerships, Horizon offers a complete academic pathway designed around the skills the global digital economy demands.
          </p>
        </motion.div>

        {/* Program categories */}
        <div className="space-y-24">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              data-testid={`section-${cat.id}`}
            >
              {/* Category header */}
              <div className="flex items-center gap-4 mb-4">
                <span className={`px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${cat.color}`}>
                  {cat.label}
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
              <p className="text-gray-500 mb-10 max-w-2xl">{cat.description}</p>

              {/* Tracks */}
              <div className="space-y-12">
                {cat.tracks.map((track, trackIdx) => (
                  <div key={trackIdx}>
                    {track.label && (
                      <div className="flex items-center gap-3 mb-6">
                        <span className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider ${track.labelColor}`}>
                          {track.label}
                        </span>
                      </div>
                    )}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {track.programs.map((program, pIdx) => (
                        <motion.div
                          key={pIdx}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.35, delay: pIdx * 0.07 }}
                          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-250 group"
                          data-testid={`card-program-${program.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`}
                        >
                          <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-secondary transition-colors duration-200">
                            <program.icon size={22} />
                          </div>
                          <h3 className="font-bold text-secondary text-base mb-1 leading-snug">{program.title}</h3>
                          <p className="text-xs text-gray-400 mb-4 font-medium">{program.duration} · Full-time</p>
                          <div className="flex flex-wrap gap-1.5">
                            {program.tags.map(tag => (
                              <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 text-xs hover:bg-gray-200">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-28 bg-secondary rounded-3xl p-10 md:p-16 text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 bg-[url('/domain-cyber.png')] bg-cover bg-center mix-blend-overlay" />
          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen size={28} className="text-primary" />
              <GraduationCap size={28} className="text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to apply?</h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Pre-registration for the 2025–26 academic year is now open. Our admissions team is available to guide you to the right program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary text-secondary hover:bg-white rounded-full font-bold px-8" data-testid="button-programs-apply">
                <Link href="/admissions">Pre-register now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-transparent border-white/30 text-white hover:bg-white/10 rounded-full font-bold px-8" data-testid="button-programs-contact">
                <Link href="/contact">Talk to admissions</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
