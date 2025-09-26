import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, BookOpen, Users } from "lucide-react";
import zenStones from "@/assets/zen-stones.png";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const floatingElements = [
    { icon: MessageCircle, delay: 0, position: "top-20 left-10" },
    { icon: Calendar, delay: 0.2, position: "top-32 right-16" },
    { icon: BookOpen, delay: 0.4, position: "bottom-32 left-16" },
    { icon: Users, delay: 0.6, position: "bottom-20 right-10" },
  ];

  return (
    <section className="relative min-h-screen bg-[url('./assets/bg_4.jpg')] bg-cover bg-center bg-no-repeat overflow-hidden">
      {/* Main Content */}
      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[80vh] ">
          {/* Left Content */}
          <motion.div
            className="flex-1 text-center lg:text-left max-w-2xl"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Your Mental Wellness{" "}
              <span className="text-healing-green">Journey</span> Starts Here
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-[#f3d5b5] mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Connect with AI-guided support, professional counselors, and a
              caring community. Access personalized mental health resources in
              your language, anytime you need them.
            </motion.p>

            {/* Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <Button
                variant="hero"
                size="xl"
                className="font-semibold"
                onClick={() => navigate("/chat")}
              >
                Start Free Chat
                <MessageCircle className="ml-2 h-5 w-5" />
              </Button>

              <Button
                variant="outline"
                size="xl"
                className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20"
                onClick={() => navigate("/Booking")}
              >
                Book a Session
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-6 mt-8 text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-[#20bf55] rounded-full"></div>
                <span>100% Confidential</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-[#efa00b] rounded-full"></div>
                <span>Available 24/7</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-5 h-5 bg-[#591f0a] rounded-full"></div>
                <span>Culturally Sensitive</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            className="flex-1 relative mt-12 lg:mt-0"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div className="relative">
              <motion.div
                className="w-full max-w-md mx-auto relative"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <img
                  src={zenStones}
                  alt="Mental wellness illustration"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                className="absolute -top-10 -right-10 w-20 h-20 bg-healing-green/20 rounded-full blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -bottom-10 -left-10 w-16 h-16 bg-calm-blue/20 rounded-full blur-xl"
                animate={{ scale: [1.2, 1, 1.2] }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-healing-green rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-calm-blue rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-warm-beige rounded-full blur-3xl"></div>
      </div>
    </section>
  );
};

export default HeroSection;
