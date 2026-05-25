import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Code, Shield, LineChart, Cpu, Terminal, Database, Cloud, Palette } from "lucide-react";

const programCategories = [
  {
    title: "Bachelor's Programs",
    description: "3-year intensive programs designed to build a strong foundation in digital technologies.",
    programs: [
      {
        id: "bsc-se",
        title: "BSc in Software Engineering",
        icon: Code,
        duration: "3 Years",
        tags: ["Development", "Architecture", "Web"],
      },
      {
        id: "bsc-ds",
        title: "BSc in Data Science & AI",
        icon: Database,
        duration: "3 Years",
        tags: ["Machine Learning", "Analytics", "Python"],
      },
      {
        id: "bsc-dm",
        title: "BSc in Digital Marketing",
        icon: LineChart,
        duration: "3 Years",
        tags: ["Growth", "SEO", "Strategy"],
      }
    ]
  },
  {
    title: "Master's Programs",
    description: "2-year advanced degrees focusing on specialization and leadership in tech.",
    programs: [
      {
        id: "msc-ai",
        title: "MSc in Artificial Intelligence",
        icon: Cpu,
        duration: "2 Years",
        tags: ["Deep Learning", "NLP", "Research"],
      },
      {
        id: "msc-cyber",
        title: "MSc in Cybersecurity",
        icon: Shield,
        duration: "2 Years",
        tags: ["Network Security", "Cryptography", "Ethical Hacking"],
      },
      {
        id: "msc-cloud",
        title: "MSc in Cloud Computing",
        icon: Cloud,
        duration: "2 Years",
        tags: ["AWS", "DevOps", "Infrastructure"],
      }
    ]
  }
];

export default function Programs() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black text-secondary mb-6 tracking-tight">Academic Programs</h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Discover our comprehensive range of degrees and certificates. Designed with industry partners, our programs equip you with the exact skills the global tech market demands.
          </p>
        </motion.div>

        <div className="space-y-24">
          {programCategories.map((category, idx) => (
            <div key={idx}>
              <div className="mb-10">
                <h2 className="text-3xl font-bold text-secondary mb-4">{category.title}</h2>
                <p className="text-gray-600 max-w-2xl">{category.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.programs.map((program, pIdx) => (
                  <motion.div
                    key={program.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: pIdx * 0.1 }}
                  >
                    <Card className="h-full border-transparent shadow-md hover:shadow-xl transition-all duration-300 group bg-white">
                      <CardHeader>
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-secondary transition-colors">
                          <program.icon size={24} />
                        </div>
                        <CardTitle className="text-xl text-secondary">{program.title}</CardTitle>
                        <CardDescription>{program.duration} • Full-time</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {program.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button variant="ghost" className="w-full justify-between text-secondary group-hover:text-primary transition-colors" data-testid={`button-program-${program.id}`}>
                          View Details <ArrowRight size={16} />
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Professional Certificates CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-secondary rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 bg-[url('/domain-cyber.png')] bg-cover bg-center mix-blend-overlay" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Looking for Short-term Certifications?</h2>
            <p className="text-gray-300 mb-10 text-lg">
              We offer specialized 3-6 month professional certificates in Web Development, UI/UX Design, and Data Analytics for working professionals.
            </p>
            <Button asChild size="lg" className="bg-primary text-secondary hover:bg-white rounded-full font-bold px-8">
              <Link href="/contact">Inquire About Certificates</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}