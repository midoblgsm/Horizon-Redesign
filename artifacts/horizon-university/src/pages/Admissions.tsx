import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, FileText, CheckCircle } from "lucide-react";

export default function Admissions() {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-black text-secondary mb-6 tracking-tight">Admissions 2025</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Take the first step towards your career in digital technologies. Pre-register now to secure your spot for the upcoming academic year.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Info Side */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-secondary mb-6 flex items-center gap-3">
                <Calendar className="text-primary" /> Key Dates
              </h3>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-gray-50 pb-4">
                  <span className="font-medium text-gray-700">Pre-registration Opens</span>
                  <span className="text-secondary font-bold">Mar 1, 2025</span>
                </li>
                <li className="flex justify-between items-center border-b border-gray-50 pb-4">
                  <span className="font-medium text-gray-700">Orientation Day</span>
                  <span className="text-secondary font-bold">Sep 15, 2025</span>
                </li>
                <li className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">Classes Begin</span>
                  <span className="text-secondary font-bold">Oct 1, 2025</span>
                </li>
              </ul>
            </div>

            <div className="bg-secondary p-8 rounded-3xl text-white">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <FileText className="text-primary" /> Requirements
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary shrink-0 mt-1" size={18} />
                  <span className="text-gray-300">Tunisian Baccalaureate (Math, Science, or IT) or equivalent</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary shrink-0 mt-1" size={18} />
                  <span className="text-gray-300">Transcripts for the last 3 years of high school</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-primary shrink-0 mt-1" size={18} />
                  <span className="text-gray-300">Copy of National ID or Passport</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="text-3xl font-bold text-secondary mb-8">Pre-registration Form</h2>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Ahmed" className="bg-gray-50 border-transparent h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Ben Ali" className="bg-gray-50 border-transparent h-12" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="ahmed@example.com" className="bg-gray-50 border-transparent h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+216 XX XXX XXX" className="bg-gray-50 border-transparent h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="program">Program of Interest</Label>
                  <Select>
                    <SelectTrigger className="bg-gray-50 border-transparent h-12">
                      <SelectValue placeholder="Select a program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bsc-se">BSc in Software Engineering</SelectItem>
                      <SelectItem value="bsc-ds">BSc in Data Science & AI</SelectItem>
                      <SelectItem value="msc-cyber">MSc in Cybersecurity</SelectItem>
                      <SelectItem value="other">Other / Not Sure Yet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Additional Information (Optional)</Label>
                  <Textarea id="message" placeholder="Tell us about your background or ask any questions..." className="bg-gray-50 border-transparent min-h-[120px] resize-none" />
                </div>

                <Button type="submit" className="w-full h-14 text-lg font-bold rounded-full mt-4" data-testid="button-submit-preregistration">
                  Submit Pre-registration
                </Button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  By submitting this form, you agree to our privacy policy and consent to being contacted regarding your admission.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}