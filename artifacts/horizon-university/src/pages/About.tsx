import { motion } from "framer-motion";
import { Building, Users, Award, BookOpen } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/about-campus.png" 
            alt="About Horizon University" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center text-white pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Our Story</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto font-light">
              Pioneering digital education in North Africa. Building a bridge between academic rigor and technological innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">A Legacy of Excellence in Tunisia</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2004, Horizon University emerged from a simple but powerful vision: to position Tunisia as a major hub for technological talent in the Mediterranean region and beyond.
                </p>
                <p>
                  What began as a specialized institute for software engineering has grown into a comprehensive digital technologies university. We have consistently anticipated industry trends, being the first in the region to launch dedicated degrees in Artificial Intelligence and Cybersecurity.
                </p>
                <p>
                  Our pedagogical approach is unique. We believe that technology cannot be taught purely through theory. Our students spend 60% of their time in practical labs, working on real-world problems provided by our network of over 500 corporate partners.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="space-y-6">
                <div className="bg-gray-50 p-8 rounded-3xl">
                  <Building className="text-primary w-10 h-10 mb-4" />
                  <div className="text-3xl font-black text-secondary mb-2">2</div>
                  <div className="text-sm font-medium text-gray-500">Modern Campuses</div>
                </div>
                <div className="bg-secondary p-8 rounded-3xl text-white">
                  <Users className="text-primary w-10 h-10 mb-4" />
                  <div className="text-3xl font-black mb-2">15,000+</div>
                  <div className="text-sm font-medium text-gray-300">Global Alumni</div>
                </div>
              </div>
              <div className="space-y-6 mt-12">
                <div className="bg-primary p-8 rounded-3xl text-secondary">
                  <Award className="text-secondary w-10 h-10 mb-4" />
                  <div className="text-3xl font-black mb-2">Top 5</div>
                  <div className="text-sm font-medium text-secondary/80">Tech Universities in Africa</div>
                </div>
                <div className="bg-gray-50 p-8 rounded-3xl">
                  <BookOpen className="text-primary w-10 h-10 mb-4" />
                  <div className="text-3xl font-black text-secondary mb-2">120+</div>
                  <div className="text-sm font-medium text-gray-500">Expert Faculty Members</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Core Values</h2>
            <p className="text-gray-600 text-lg">The principles that guide our academic community and shape our culture.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Innovation First", desc: "We constantly update our curriculum to reflect the latest technological advancements." },
              { title: "Global Perspective", desc: "Preparing students to compete and collaborate on an international scale." },
              { title: "Ethical Tech", desc: "Ensuring our graduates understand the social impact of the digital tools they create." }
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center"
              >
                <h3 className="text-2xl font-bold text-secondary mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}