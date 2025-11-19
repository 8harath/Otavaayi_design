"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import dynamic from "next/dynamic"
import HeroSection from "@/components/hero-section"
import PosterGallery from "@/components/poster-gallery"
import { useServiceWorker } from "@/hooks/use-service-worker"

// Code splitting for below-the-fold components
const VideoShowcase = dynamic(() => import("@/components/video-showcase"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-crimson-red">Loading...</div>
    </div>
  ),
  ssr: true
})

const AboutSection = dynamic(() => import("@/components/about-section"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-crimson-red">Loading...</div>
    </div>
  ),
  ssr: true
})

const ContactSection = dynamic(() => import("@/components/contact-section"), {
  loading: () => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-crimson-red">Loading...</div>
    </div>
  ),
  ssr: false // Contact form doesn't need SSR
})

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  // Register service worker for caching
  useServiceWorker()

  return (
    <div ref={containerRef} className="relative min-h-screen bg-paper-white overflow-x-hidden">
      {/* Animated background texture */}
      <motion.div className="fixed inset-0 opacity-10 pointer-events-none" style={{ y: backgroundY }}>
        <div className="absolute inset-0 bg-noise-texture" />
      </motion.div>

      <main className="relative z-10">
        <HeroSection />
        <PosterGallery />
        <VideoShowcase />
        {/* <ProjectsSection /> */}
        <AboutSection />
        <ContactSection />
      </main>
    </div>
  )
}
