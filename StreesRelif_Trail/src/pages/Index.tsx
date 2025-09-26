import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import MeditationCarousel from "@/components/MeditationCarousel";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <MeditationCarousel />

        {/* Call to Action Section */}
        <section className="py-20 bg-gradient-healing text-[#fffdf7]">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 ">
                Take the First Step Today
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Mental health support shouldn't wait. Connect with our AI
                assistant now for immediate support, or schedule a session with
                a professional counselor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="/chat"
                  className="inline-flex items-center justify-center px-8 py-3 bg-white text-healing-green font-semibold rounded-lg hover:bg-white/90 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Free Chat
                </motion.a>
                <motion.a
                  href="/booking"
                  className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#74c69d] text-white font-semibold rounded-lg hover:bg-white/10 transition-colors duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Session
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
