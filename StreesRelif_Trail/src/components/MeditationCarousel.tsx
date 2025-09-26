import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Volume2, Clock } from "lucide-react";
import { motion } from "framer-motion";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import meditationTypes from "@/assets/meditation-types.png";
import yogaPose1 from "@/assets/yoga-pose1.png";
import yogaPose2 from "@/assets/yoga-pose2.png";
import freedomSilhouette from "@/assets/freedom-silhouette.png";
import stressBall from "@/assets/stress-ball.png";

const MeditationCarousel = () => {
  const meditationSessions = [
    {
      id: 1,
      title: "Guided Mindfulness",
      description: "5-minute breathing meditation for instant calm",
      duration: "5 min",
      image: meditationTypes,
      type: "Breathing",
      difficulty: "Beginner"
    },
    {
      id: 2,
      title: "Stress Relief Yoga",
      description: "Gentle movements to release tension",
      duration: "10 min",
      image: yogaPose1,
      type: "Movement",
      difficulty: "Beginner"
    },
    {
      id: 3,
      title: "Body Scan Relaxation",
      description: "Progressive muscle relaxation technique",
      duration: "15 min",
      image: yogaPose2,
      type: "Body Scan",
      difficulty: "Intermediate"
    },
    {
      id: 4,
      title: "Freedom Meditation",
      description: "Release limiting thoughts and embrace possibility",
      duration: "12 min",
      image: freedomSilhouette,
      type: "Visualization",
      difficulty: "Intermediate"
    },
    {
      id: 5,
      title: "Stress Ball Technique",
      description: "Physical stress relief and grounding",
      duration: "8 min",
      image: stressBall,
      type: "Physical",
      difficulty: "Beginner"
    }
  ];

  return (
    <section className="py-20 bg-[#d8f3dc] overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollAnimationWrapper
          animation="fadeInUp"
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Guided <span className="text-healing-green">Meditation</span>{" "}
            Sessions
          </h2>
          <p className="text-lg text-[#8b5e34] max-w-2xl mx-auto">
            Choose from our collection of mindfulness practices designed to help
            you find peace, reduce stress, and improve your mental wellbeing.
          </p>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="scaleIn" delay={0.3}>
          <Swiper
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="meditation-swiper pb-12"
            style={
              {
                "--swiper-pagination-color": "hsl(var(--healing-green))",
                "--swiper-pagination-bullet-inactive-color":
                  "hsl(var(--muted-foreground))",
              } as any
            }
          >
            {meditationSessions.map((session, index) => (
              <SwiperSlide key={session.id} className="!w-80">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Card className="wellness-card overflow-hidden bg-[#d6d6d6] cursor-pointer group">
                    <div className="relative">
                      <img
                        src={session.image}
                        alt={session.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                      {/* Play Button */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <motion.div
                          className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 20,
                          }}
                        >
                          <Play className="w-6 h-6 text-healing-green ml-1" />
                        </motion.div>
                      </div>

                      {/* Duration Badge */}
                      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-white" />
                        <span className="text-xs text-white font-medium">
                          {session.duration}
                        </span>
                      </div>

                      {/* Type Badge */}
                      <div className="absolute top-4 left-4 bg-healing-green/90 backdrop-blur-sm rounded-full px-3 py-1">
                        <span className="text-xs text-white font-medium">
                          {session.type}
                        </span>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {session.title}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Volume2 className="w-4 h-4 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {session.difficulty}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4">
                        {session.description}
                      </p>

                      <motion.button
                        className="w-full bg-healing-green/10 hover:bg-healing-green/20 text-healing-green font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Start Session
                      </motion.button>
                    </CardContent>
                  </Card>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </ScrollAnimationWrapper>

        {/* Quick Stats */}
        <ScrollAnimationWrapper
          animation="fadeInUp"
          delay={0.5}
          className="mt-16"
        >
          <div className="px-1 py-3 grid grid-cols-2 md:grid-cols-4 gap-8 bg-[#d8f3dc] border-rounded-lg">
            {[
              { number: "50+", label: "Meditation Sessions" },
              { number: "10k+", label: "Happy Users" },
              { number: "15", label: "Languages Supported" },
              { number: "24/7", label: "Available Support" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="text-2xl md:text-3xl font-bold text-healing-green mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-[#006400]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
};

export default MeditationCarousel;