import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, CheckCircle2, Globe, Cpu, Shield, LineChart, Code, Quote, Calendar as CalendarIcon } from "lucide-react";
import { Link } from "wouter";
import ManaraChat from "@/components/ManaraChat";

const stats = [
  { value: "3,000+", label: "Students Enrolled" },
  { value: "50+", label: "Academic Programs" },
  { value: "95%", label: "Employment Rate" },
  { value: "20+", label: "Years of Excellence" },
];

const domains = [
  {
    title: "AI & Data Science",
    description: "Master machine learning, big data analytics, and neural networks.",
    icon: Cpu,
    image: "/domain-ai.png"
  },
  {
    title: "Cybersecurity",
    description: "Protect digital infrastructure with advanced cryptographic techniques.",
    icon: Shield,
    image: "/domain-cyber.png"
  },
  {
    title: "Software Engineering",
    description: "Build scalable applications and modern software architectures.",
    icon: Code,
    image: "/about-campus.png"
  },
  {
    title: "Digital Marketing",
    description: "Lead growth through data-driven digital strategies and campaigns.",
    icon: LineChart,
    image: "/hero-campus.png"
  }
];

const testimonials = [
  {
    quote: "Horizon gave me the practical skills I needed to join a top European tech firm straight out of my Master's.",
    name: "Yassine B.",
    role: "Software Engineer at Spotify",
  },
  {
    quote: "The professors aren't just academics; they're industry leaders who brought real-world problems into the classroom.",
    name: "Amira T.",
    role: "Data Scientist at Instadeep",
  },
  {
    quote: "Thanks to the university's startup incubator, my graduation project turned into a funded cybersecurity company.",
    name: "Karim M.",
    role: "Founder & CEO, SecureTech",
  }
];

const news = [
  {
    title: "Horizon University partners with AWS for Cloud Computing Center",
    date: "Oct 12, 2024",
    category: "Partnerships",
  },
  {
    title: "Students win 1st place in the Mediterranean Hackathon",
    date: "Sep 28, 2024",
    category: "Student Success",
  },
  {
    title: "New AI Research Lab opens on the Berges du Lac campus",
    date: "Sep 15, 2024",
    category: "Campus News",
  }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section — two columns */}
      <section className="relative min-h-screen flex items-stretch overflow-hidden bg-secondary">
        {/* Background image (full bleed behind both columns) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-campus.png"
            alt="Horizon University Campus"
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/60" />
        </div>

        <div className="relative z-10 w-full container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-12 pt-28 pb-16">
          {/* Left column — headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex-1 text-white"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-semibold mb-6 uppercase tracking-wider backdrop-blur-sm">
              Tunisia's Leading Digital Tech University
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight tracking-tight">
              Forge The <br />
              <span className="text-primary">Future</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl font-light leading-relaxed">
              Step into a world-class institution where ambition meets cutting-edge technology. The next generation of digital leaders starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full h-14 px-8 text-base font-semibold w-full sm:w-auto"
                data-testid="button-hero-preregister"
              >
                <Link href="/admissions">
                  Pre-register for 2025
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full h-14 px-8 text-base font-semibold w-full sm:w-auto bg-transparent border-white/30 text-white hover:bg-white hover:text-secondary"
                data-testid="button-hero-programs"
              >
                <Link href="/programs">Explore Programs</Link>
              </Button>
            </div>
          </motion.div>

          {/* Right column — Manara chat */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full lg:w-[420px] xl:w-[460px] shrink-0 h-[520px]"
          >
            <ManaraChat />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative -mt-10 mx-4 md:mx-10 rounded-3xl shadow-xl z-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center px-4"
              >
                <div className="text-4xl md:text-5xl font-black text-secondary mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-gray-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Domains Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4 tracking-tight">Academic Domains</h2>
              <p className="text-lg text-gray-600">Comprehensive programs designed alongside industry leaders to guarantee your success in the digital economy.</p>
            </div>
            <Link href="/programs" className="group flex items-center text-primary font-semibold mt-6 md:mt-0 hover:text-secondary transition-colors" data-testid="link-view-all-programs">
              View all programs
              <ChevronRight className="ml-1 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {domains.map((domain, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img src={domain.image} alt={domain.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-8 relative z-20 bg-white -mt-10 mx-6 rounded-2xl shadow-sm mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 text-primary">
                    <domain.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">{domain.title}</h3>
                  <p className="text-gray-600 mb-6">{domain.description}</p>
                  <Link href="/programs" className="inline-flex items-center text-sm font-bold text-secondary group-hover:text-primary transition-colors" data-testid={`link-domain-${domain.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    Learn more <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Horizon Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6 tracking-tight">Why Choose Horizon?</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We don't just teach technology; we immerse you in it. Our campus is a hub of innovation where students, researchers, and tech companies collaborate daily.
              </p>

              <ul className="space-y-6">
                {[
                  "World-class faculty from top tech companies",
                  "State-of-the-art digital labs and research centers",
                  "Guaranteed internships through our 500+ corporate partners",
                  "International exchange programs in Europe and North America"
                ].map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="text-primary h-6 w-6 shrink-0 mr-4 mt-0.5" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <Button asChild className="mt-10 rounded-full h-12 px-8" data-testid="button-about-horizon">
                <Link href="/about">Discover Our Story</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src="/about-campus.png" alt="Students collaborating" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-secondary/10" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-secondary">
                    <Globe size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-black text-secondary">Global</div>
                    <div className="text-sm font-medium text-gray-500">Recognition</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Student Success</h2>
            <p className="text-lg text-gray-600">Hear from our alumni who are now leading digital transformation across the globe.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative"
              >
                <Quote className="text-primary/20 w-12 h-12 absolute top-6 left-6" />
                <div className="relative z-10 pt-4">
                  <p className="text-gray-700 italic mb-8 min-h-[80px]">"{test.quote}"</p>
                  <div>
                    <div className="font-bold text-secondary">{test.name}</div>
                    <div className="text-sm text-primary font-medium">{test.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-4">Latest Updates</h2>
              <p className="text-lg text-gray-600">News, events, and announcements from the Horizon community.</p>
            </div>
            <Button variant="outline" className="mt-6 md:mt-0 rounded-full font-bold text-secondary hover:text-primary">
              View All News
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {news.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="border-t-2 border-primary pt-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">{item.category}</span>
                    <span className="text-xs text-gray-400 flex items-center"><CalendarIcon size={12} className="mr-1" />{item.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors leading-tight">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Your Future Begins Here.</h2>
            <p className="text-xl text-gray-300 mb-10 font-light">
              Join the elite ranks of Horizon University. Pre-registration for the Fall 2025 semester is now open.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="rounded-full h-14 px-10 text-base font-bold bg-primary text-secondary hover:bg-white w-full sm:w-auto transition-colors" data-testid="button-cta-apply">
                <Link href="/admissions">Start Application</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-10 text-base font-bold bg-transparent border-white/30 text-white hover:bg-white/10 w-full sm:w-auto" data-testid="button-cta-contact">
                <Link href="/contact">Contact Admissions</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
