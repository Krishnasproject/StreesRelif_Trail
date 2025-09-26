import { useState } from "react";
import { Clock, BarChart3, Puzzle, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { MessageCircle, Calendar, BookOpen, Users, BarChart, Shield, Globe, Heart } from "lucide-react";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import DoorOpen from "@/assets/DoorOpen.png";
import Operate_assumptions from "@/assets/Operate_assumptions.png";
import impact_impressions from "@/assets/imptact_impression.png";
import { useNavigate } from "react-router-dom";
import img1 from "@/assets/img1.png";
import img2 from "@/assets/img2.png";
import img3 from "@/assets/img3.png";
import img5 from "@/assets/img5.png";
import yourDostImg from "@/assets/img4.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
// import "swiper/css/navigation";

const testimonials = [
  {
    name: "Chaitali Gala, HR",
    companyLogo: img1,
    testimonial:
      "The guided meditation sessions on Saathi have been a game-changer for me. I've been struggling with anxiety, and the calming voice and clear instructions have made it so much easier to find a moment of peace in my day.",
    company: "Turtlemint",
  },
  {
    name: "Aman Kumar, Head - Shared Services (HR & Admin)",
    companyLogo: img2,
    testimonial:
      "I really appreciate the variety of content on the app. The breathing exercises are perfect for when I'm in a stressful situation and need a quick fix, and the sleep stories help me wind down at the end of a long day. It feels like a complete toolkit for managing my mental well-being.",
    company: "Amara Raja",
  },
  {
    name: "Shilpa Sharma, HRBP",
    companyLogo: img3,
    testimonial:
      "I was a bit skeptical at first, but the 'listening ear' feature on Saathi is a lifeline. Just knowing there's someone empathetic and non-judgmental to talk to when I'm feeling overwhelmed has made a huge difference. It's a great alternative to therapy when you just need to vent.",
    company: "Birlasoft",
  },
  {
    name: "Jonson yez, Head HR - COE",
    companyLogo: img5,
    testimonial:
      "Saathi has helped me be more mindful of my thoughts and feelings. The journaling prompts and mood tracker have given me a new way to understand what triggers my stress, and the app's gentle reminders to take a break or do a quick check-in are incredibly helpful.",
    company: "TVS Supply Chain Solutions",
  },
];

const yourDostTestimonials = [
  {
    name: "Sridevi",
    text: "Saathi helped me work on my listening skills and everything at work improved drastically. I learnt how to work together and achieve team targets.",
    bg: "bg-[#bcb8ea]",
  },
  {
    name: "Ajay",
    text: "Saathi helped me navigate the transition from college to the corporate world. I discovered techniques that helped me regulate my emotions and analyse my feelings before acting on them.",
    bg: "bg-[#ffb37b]",
  },
  {
    name: "Forum",
    text: "ADHD and overthinking made it difficult for me to make decisions and believe in myself. With Saathi by my side, I am in the process of rebuilding myself and shifting my identity.",
    bg: "bg-[#bcb8ea]",
  },
  {
    name: "Mohammed Khaja",
    text: "I was unsure if I could succeed in civil engineering or if I should change my career. Saathi helped me gain a shift in mindset which increased my confidence and helped me develop a positive outlook.",
    bg: "bg-[#ffb37b]",
  },
  {
    name: "Somashree",
    text: "Saathi helped me speak up confidently and voice opinions wherever needed. I was able to let go of thoughts that were holding me back.",
    bg: "bg-[#bcb8ea]",
  },
  {
    name: "Rakshitha",
    text: "Managing a full-time job, personal life, preparing for higher studies, and job applications was very tough. Saathi helped me boost my self-esteem drastically and change my lifestyle.",
    bg: "bg-[#ffb37b]",
  },
];

const FeaturesSection = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const navigate = useNavigate();

  const features = [
    {
      icon: MessageCircle,
      title: "AI-Guided First Aid",
      description:
        "Instant support with personalized coping strategies and professional referrals when needed.",
      color: "healing-green",
      gradient: "from-healing-green/20 to-healing-green-light/10",
    },
    {
      icon: Calendar,
      title: "Confidential Booking",
      description:
        "Secure appointment scheduling with on-campus counselors and mental health professionals.",
      color: "calm-blue",
      gradient: "from-calm-blue/20 to-calm-blue-light/10",
    },
    {
      icon: BookOpen,
      title: "Resource Hub",
      description:
        "Comprehensive library of videos, audio guides, and wellness content in regional languages.",
      color: "warm-beige-dark",
      gradient: "from-warm-beige/30 to-warm-beige-light/10",
    },
    {
      icon: Users,
      title: "Peer Support",
      description:
        "Moderated community platform with trained student volunteers for peer-to-peer support.",
      color: "healing-green-light",
      gradient: "from-healing-green-light/20 to-healing-green/10",
    },
    {
      icon: BarChart,
      title: "Admin Analytics",
      description:
        "Real-time anonymous data insights to help institutions recognize trends and plan interventions.",
      color: "calm-blue-dark",
      gradient: "from-calm-blue-dark/20 to-calm-blue/10",
    },
    {
      icon: Globe,
      title: "Cultural Context",
      description:
        "Culturally sensitive support tailored to regional contexts and local mental health practices.",
      color: "warm-beige-dark",
      gradient: "from-warm-beige-dark/20 to-warm-beige/10",
    },
  ];

  const additionalFeatures = [
    { icon: Shield, text: "100% Anonymous & Secure" },
    { icon: Heart, text: "Trained Professionals" },
    { icon: Globe, text: "Multi-language Support" },
  ];

  const handlePrev = () => {
    setTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const handleNext = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 bg-[#f0ead2] relative overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollAnimationWrapper
          animation="fadeInUp"
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for{" "}
            <span className="text-healing-green">Mental Wellness</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our platform combines AI technology, professional expertise, and
            community support to provide comprehensive mental health care
            tailored to your cultural context and needs.
          </p>
        </ScrollAnimationWrapper>

        {/* Why Choose Us Section */}
        <ScrollAnimationWrapper animation="fadeInUp" delay={0.4}>
          <div className="mt-16 bg-[#e7bc91] mb-16 rounded-2xl p-8 shadow-gentle">
            <h1 className="italic text-6xl  font-extrabold text-center mb-12 text-[#0a0908]">
              WHY CHOOSE US
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {/* Card 1 */}
              <div className="flex flex-col items-center">
                <img
                  src={DoorOpen}
                  alt="Always There For You"
                  className="w-80 h-80 rounded-full shadow-md mb-6"
                />
                <h4 className="text-lg font-semibold mb-2">
                  My door is always open
                </h4>
                <p className="text-gray-500 max-w-xs">
                  Connect with psychologists 24x7, in less than 30 seconds
                </p>
              </div>
              {/* Card 2 */}
              <div className="flex flex-col items-center">
                <img
                  src={Operate_assumptions}
                  alt="Always There For You"
                  className="w-80 h-80 rounded-full shadow-md mb-6"
                />
                <h4 className="text-lg font-semibold mb-2">
                  We operate on data, not assumptions
                </h4>
                <p className="text-gray-500 max-w-xs">
                  Outcome based approach for individual and organisations
                  wellness
                </p>
              </div>
              {/* Card 3 */}
              <div className="flex flex-col items-center">
                <img
                  src={impact_impressions}
                  alt="Always There For You"
                  className="w-80 h-80 rounded-full shadow-md mb-6"
                />
                <h4 className="text-lg font-semibold mb-2">
                  We focus on impact, not impressions
                </h4>
                <p className="text-gray-500 max-w-xs">
                  Get support that's tailored to your unique challenges, from
                  leading experts
                </p>
              </div>
            </div>
          </div>
        </ScrollAnimationWrapper>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <ScrollAnimationWrapper
              key={feature.title}
              animation={index % 2 === 0 ? "slideInLeft" : "slideInRight"}
              delay={index * 0.1}
            >
              <Card className="wellness-card group shadow-lg cursor-pointer h-full bg-[#b7e4c7] hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl mb-2">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    className="w-full justify-start p-0 h-auto text-healing-green hover:text-emerald-600 hover:bg-background hover:scale-110"
                  >
                    Learn More →
                  </Button>
                </CardContent>
              </Card>
            </ScrollAnimationWrapper>
          ))}
        </div>

        {/* TESTIMONIALS SLIDER */}
        <ScrollAnimationWrapper animation="fadeInUp" delay={0.2}>
          <div className="relative max-w-4xl mx-auto my-20">
            <button
              className="absolute left-[-40px] top-1/2 -translate-y-1/2 w-16 h-16 rounded-l-full bg-[#e7bc91] flex items-center justify-center shadow-md z-10"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-8 h-8 text-[#0a0908]" />
            </button>
            <Card className="mx-auto px-6 py-10 shadow-lg bg-[#90e0ef] transition-all duration-500">
              <CardContent>
                <p className="text-lg text-[#22223b] italic mb-6">
                  "{testimonials[testimonialIndex].testimonial}"
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#432818] text-lg">
                    {testimonials[testimonialIndex].name}
                  </span>
                  <img
                    src={testimonials[testimonialIndex].companyLogo}
                    alt={testimonials[testimonialIndex].company}
                    className="w-28 h-28 object-contain"
                  />
                </div>
              </CardContent>
            </Card>
            <button
              className="absolute right-[-40px] top-1/2 -translate-y-1/2 w-16 h-16 rounded-r-full bg-[#e7bc91] flex items-center justify-center shadow-md z-10"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-8 h-8 text-[#0a0908]" />
            </button>
          </div>
        </ScrollAnimationWrapper>

        {/* Additional Features */}
        <ScrollAnimationWrapper animation="fadeInUp" delay={0.3}>
          <div className="bg-[#e7bc91] backdrop-blur-sm rounded-2xl p-8 shadow-gentle">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {additionalFeatures.map((item, index) => (
                <motion.div
                  key={item.text}
                  className="flex items-center gap-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <div className="w-10 h-10 bg-healing-green/10 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-healing-green" />
                  </div>
                  <span className="font-medium text-foreground">
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollAnimationWrapper>

        {/* CTA Section */}
        <ScrollAnimationWrapper
          animation="scaleIn"
          delay={0.5}
          className="text-center mt-16"
        >
          <div className="bg-gradient-healing rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Start Your Wellness Journey?
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have found support, guidance, and
              healing through our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                className="bg-[#d8f3dc] text-healing-green hover:bg-[#b7e4c7=]"
                onClick={() => navigate("/chat")}
              >
                Start Free Chat
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white  text-white bg-transparent hover:bg-white/10"
                onClick={() => navigate("/NotFound")}
              >
                View Resources
              </Button>
            </div>
          </div>
        </ScrollAnimationWrapper>
      </div>

      {/* Saathi Swiper Testimonials Section */}
      <div className="py-16 bg-[#fffafc]">
        <div className="max-w-full mx-auto px-4">
          <h3 className="text-2xl font-bold text-center mb-12 text-[#3d2c8d]">
            And our 100,000+ happy users
          </h3>
          <div className="relative">
            <Swiper
              modules={[Navigation]}
              navigation={{
                nextEl: ".testimonial-next",
                prevEl: ".testimonial-prev",
              }}
              slidesPerView={3}
              spaceBetween={40}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1200: { slidesPerView: 3 },
              }}
              className="pb-12"
            >
              {yourDostTestimonials.map((t, idx) => (
                <SwiperSlide key={idx}>
                  <div
                    className={`flex flex-col items-center rounded-2xl p-6 shadow-md min-h-[400px] ${t.bg}`}
                  >
                    <div className="w-80 h-48 rounded-3xl overflow-hidden mb-4 bg-[#ddd] flex items-center justify-center">
                      <img
                        src={img5}
                        alt={t.name}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <p className="text-[16px] italic text-[#22223b] mb-4 text-center">
                      {t.text}
                    </p>
                    <span className="font-semibold text-lg mt-auto text-[#3d2c8d]">
                      {t.name}
                    </span>
                  </div>
                </SwiperSlide>
              ))}
              <button className="testimonial-prev absolute left-[-30px] top-1/2 -translate-y-1/2 w-14 h-14 rounded-l-full bg-[#bcb8ea] flex items-center justify-center shadow z-10">
                <ChevronLeft className="w-8 h-8 text-[#3d2c8d]" />
              </button>
              <button className="testimonial-next absolute right-[-30px] top-1/2 -translate-y-1/2 w-14 h-14 rounded-r-full bg-[#ffb37b] flex items-center justify-center shadow z-10">
                <ChevronRight className="w-8 h-8 text-[#3d2c8d]" />
              </button>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
