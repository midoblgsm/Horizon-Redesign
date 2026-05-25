import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black text-secondary mb-6 tracking-tight">Contact Us</h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            Have questions about our programs, admissions, or campus? Our team is here to help. Reach out to us through any of the channels below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Details */}
          <div className="space-y-10">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <MapPin size={24} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">Campus</h3>
                <p className="text-gray-600 leading-relaxed">
                  Avenue de la Bourse<br />
                  Les Berges du Lac 2<br />
                  1053 Tunis, Tunisia
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <Phone size={24} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">Phone</h3>
                <p className="text-gray-600 leading-relaxed">
                  Admissions: +216 71 123 456<br />
                  Admin: +216 71 123 457
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <Mail size={24} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">Email</h3>
                <p className="text-gray-600 leading-relaxed">
                  contact@horizon.edu.tn<br />
                  admissions@horizon.edu.tn
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                  <Clock size={24} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">Hours</h3>
                <p className="text-gray-600 leading-relaxed">
                  Monday - Friday: 8am - 6pm<br />
                  Saturday: 8am - 1pm
                </p>
              </div>
            </div>
            
            {/* Map placeholder (styling a div to look nice) */}
            <div className="h-64 bg-gray-200 rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-secondary/10 flex items-center justify-center">
                <p className="text-gray-500 font-medium flex items-center gap-2">
                  <MapPin size={20} /> Interactive Map
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 h-fit">
            <h2 className="text-3xl font-bold text-secondary mb-8">Send a Message</h2>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Your name" className="bg-gray-50 border-transparent h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="your@email.com" className="bg-gray-50 border-transparent h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help?" className="bg-gray-50 border-transparent h-12" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Type your message here..." className="bg-gray-50 border-transparent min-h-[150px] resize-none" />
              </div>

              <Button type="submit" className="w-full h-14 text-lg font-bold rounded-full mt-4" data-testid="button-submit-contact">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}