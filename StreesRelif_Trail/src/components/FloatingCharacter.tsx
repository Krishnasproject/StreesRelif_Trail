import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";

interface FloatingCharacterProps {
  imageSrc: string;
  alt: string;
  className?: string;
  scrollSpeed?: number;
}

const FloatingCharacter = ({ imageSrc, alt, className = "", scrollSpeed = 0.5 }: FloatingCharacterProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * scrollSpeed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360 * scrollSpeed]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // GSAP floating animation
    gsap.to(element, {
      y: "-=20",
      duration: 3,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
    });

    // Random gentle sway
    gsap.to(element, {
      x: "+=10",
      duration: 4,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
      delay: Math.random() * 2,
    });
  }, []);

  return (
    <motion.div
      ref={ref}
      className={`absolute pointer-events-none ${className}`}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <motion.img
        src={imageSrc}
        alt={alt}
        className="w-16 h-16 md:w-24 md:h-24 object-contain drop-shadow-lg"
        style={{ rotate }}
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      />
    </motion.div>
  );
};

export default FloatingCharacter;