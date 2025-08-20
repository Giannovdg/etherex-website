"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Smartphone, TrendingUp, Menu, X } from "lucide-react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Environment } from "@react-three/drei"
import type * as THREE from "three"

function InteractiveSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { mouse, viewport } = useThree()

  useFrame((state) => {
    if (meshRef.current) {
      const x = (mouse.x * viewport.width) / 2
      const y = (mouse.y * viewport.height) / 2

      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2 + y * 0.1
      meshRef.current.rotation.y += 0.01 + Math.abs(x) * 0.02
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1

      // Interactive scaling based on mouse proximity
      const distance = Math.sqrt(x * x + y * y)
      const scale = 1 + Math.sin(distance * 0.5 + state.clock.elapsedTime) * 0.1
      meshRef.current.scale.setScalar(scale)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
      <Sphere ref={meshRef} args={[1.2, 128, 128]} scale={2.5}>
        <MeshDistortMaterial
          color="#1a1a1a"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          envMapIntensity={1.5}
          transparent
          opacity={0.95}
        />
      </Sphere>
    </Float>
  )
}

function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
      },
      { threshold: 0.1, ...options },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return [ref, isIntersecting] as const
}

export default function EtherexHomepage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [servicesRef, servicesInView] = useIntersectionObserver()

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const services = [
    {
      icon: Code,
      title: "Website Development",
      description: "Cutting-edge web solutions built with modern frameworks and optimized for performance.",
      gradient: "from-gray-900 to-black",
    },
    {
      icon: Smartphone,
      title: "App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
      gradient: "from-black to-gray-800",
    },
    {
      icon: TrendingUp,
      title: "Social Media Management & Marketing",
      description: "Strategic digital marketing campaigns that amplify your brand and drive engagement.",
      gradient: "from-gray-800 to-gray-900",
    },
  ]

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-black">Etherex</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#services" className="text-black hover:text-gray-600 transition-colors">
                  Services
                </a>
                <a href="#about" className="text-black hover:text-gray-600 transition-colors">
                  About
                </a>
                <a href="#contact" className="text-black hover:text-gray-600 transition-colors">
                  Contact
                </a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-b border-gray-200">
              <a href="#services" className="block px-3 py-2 text-black hover:text-gray-600 transition-colors">
                Services
              </a>
              <a href="#about" className="block px-3 py-2 text-black hover:text-gray-600 transition-colors">
                About
              </a>
              <a href="#contact" className="block px-3 py-2 text-black hover:text-gray-600 transition-colors">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen py-20">
            {/* Left side - Text content */}
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-black/5 border border-black/10 text-black text-sm font-medium">
                <span className="w-2 h-2 bg-black rounded-full mr-2 animate-pulse"></span>
                Pioneering Digital Innovation
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-black leading-tight">
                Digital
                <span className="block">Excellence</span>
                <span className="block text-gray-600">Redefined</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                We craft premium digital experiences that elevate your brand and drive innovation in the modern tech
                landscape. Transform your vision into reality.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 bg-black text-white hover:bg-gray-800 transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6 border-2 border-black text-black hover:bg-black hover:text-white transition-all duration-300 bg-transparent"
                >
                  View Our Work
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-black mb-1">100+</div>
                  <div className="text-sm text-gray-600">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-black mb-1">50+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
              </div>
            </div>

            {/* Right side - Interactive 3D Sphere */}
            <div className="relative h-[600px] w-full">
              <Canvas
                camera={{ position: [0, 0, 5], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: "transparent" }}
              >
                <Environment preset="city" />
                <ambientLight intensity={0.3} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
                <spotLight position={[0, 10, 0]} intensity={1} angle={0.3} penumbra={1} />

                <InteractiveSphere />

                <OrbitControls
                  enableZoom={false}
                  autoRotate
                  autoRotateSpeed={0.5}
                  enablePan={false}
                  maxPolarAngle={Math.PI / 1.8}
                  minPolarAngle={Math.PI / 3}
                  enableDamping
                  dampingFactor={0.05}
                />
              </Canvas>

              <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-black rounded-full animate-pulse opacity-60" />
              <div
                className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-gray-800 rounded-full animate-pulse opacity-40"
                style={{ animationDelay: "1.5s" }}
              />
              <div
                className="absolute top-2/3 left-1/2 w-1 h-1 bg-black rounded-full animate-pulse opacity-80"
                style={{ animationDelay: "3s" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-32 h-32 border border-black rotate-45"></div>
          <div className="absolute bottom-40 right-20 w-24 h-24 border border-black rounded-full"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-black transform rotate-12"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div ref={servicesRef} className="text-center mb-24">
            <div className="inline-block mb-6">
              <span className="text-sm font-medium tracking-widest uppercase text-gray-500 mb-4 block">What We Do</span>
              <h2 className="text-6xl md:text-7xl font-bold text-black leading-none">
                Our
                <span className="block text-gray-300">Services</span>
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Premium digital solutions crafted with precision and innovation
            </p>
          </div>

          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={index} className={`flex items-center ${index % 2 === 1 ? "flex-row-reverse" : ""}`}>
                <div className="flex-1 space-y-8">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-300">
                      <service.icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="h-px bg-gradient-to-r from-black to-transparent flex-1"></div>
                    <span className="text-sm font-mono text-gray-400">0{index + 1}</span>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-4xl md:text-5xl font-bold text-black leading-tight">{service.title}</h3>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-lg">{service.description}</p>
                  </div>

                  <div className="flex items-center space-x-4 group cursor-pointer">
                    <span className="text-lg font-medium text-black group-hover:text-gray-600 transition-colors">
                      Learn More
                    </span>
                    <div className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 flex justify-center items-center">
                  <div className="text-[12rem] md:text-[16rem] font-bold text-gray-100 leading-none select-none">
                    0{index + 1}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-32">
            <div className="inline-flex items-center space-x-8">
              <div className="h-px bg-black w-24"></div>
              <Button
                size="lg"
                className="text-lg px-12 py-6 bg-black text-white hover:bg-gray-800 transition-all duration-300 rounded-full"
              >
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <div className="h-px bg-black w-24"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left side - Text content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="text-sm font-medium tracking-widest uppercase text-gray-500 mb-4 block">
                    About Etherex
                  </span>
                  <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                    <span className="text-black">Innovation</span>
                    <span className="block text-gray-400">Meets</span>
                    <span className="block text-black">Excellence</span>
                  </h2>
                </div>

                <div className="w-24 h-1 bg-black"></div>
              </div>

              <div className="space-y-6">
                <p className="text-xl text-gray-600 leading-relaxed">
                  At Etherex, we believe in pushing the boundaries of what's possible in digital technology. Our team of
                  experts combines cutting-edge innovation with proven methodologies.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  From startups to enterprise clients, we've helped businesses transform their digital presence and
                  achieve remarkable growth through strategic technology implementations.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-8 py-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-black mb-2">5+</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">Years</div>
                </div>
                <div className="text-center border-x border-gray-200">
                  <div className="text-4xl font-bold text-black mb-2">24/7</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-black mb-2">100%</div>
                  <div className="text-sm text-gray-600 uppercase tracking-wide">Dedicated</div>
                </div>
              </div>

              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2 border-black text-black hover:bg-black hover:text-white bg-transparent transition-all duration-300"
              >
                Learn More About Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Right side - Simple image placeholder */}
            <div className="relative flex items-center justify-center h-[500px]">
              <img
                src="/placeholder.svg?height=400&width=400"
                alt="Innovation and Excellence"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-12">
            <div className="space-y-8">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-black text-white text-sm font-medium">
                <span className="w-2 h-2 bg-white rounded-full mr-3 animate-pulse"></span>
                Ready to Elevate Your Business?
              </div>

              <h2 className="text-6xl md:text-7xl font-bold leading-tight">
                <span className="text-black">Transform</span>
                <span className="block text-gray-400">Your Digital</span>
                <span className="block text-black">Presence</span>
              </h2>

              <div className="w-32 h-1 bg-gradient-to-r from-black to-gray-400 mx-auto"></div>

              <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
                Partner with us to create exceptional digital experiences that drive growth, engage audiences, and
                establish your brand as an industry leader in today's competitive market.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Button
                  size="lg"
                  className="text-lg px-12 py-6 bg-black text-white hover:bg-gray-800 transition-all duration-300 group rounded-full"
                >
                  Start Your Project Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-12 py-6 border-2 border-black text-black hover:bg-black hover:text-white bg-transparent transition-all duration-300 rounded-full"
                >
                  Schedule Free Consultation
                </Button>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-8 pt-8">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <span className="text-gray-600 font-medium">Free Consultation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <span className="text-gray-600 font-medium">24/7 Support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <span className="text-gray-600 font-medium">Fast Delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <span className="text-gray-600 font-medium">100% Satisfaction</span>
                </div>
              </div>

              <div className="pt-8">
                <div className="inline-flex items-center space-x-4 text-sm text-gray-500">
                  <span>Trusted by 50+ companies worldwide</span>
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span>5+ years of excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-black mb-4">Etherex</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Premium digital solutions for the modern business. We transform ideas into exceptional digital
                experiences.
              </p>
              <div className="text-sm text-gray-600">© 2024 Etherex. All rights reserved.</div>
            </div>
            <div>
              <h4 className="font-semibold text-black mb-4">Services</h4>
              <ul className="space-y-2 text-gray-600">
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    App Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors">
                    Digital Marketing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-black mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-600">
                <li>hello@etherex.com</li>
                <li>+1 (555) 123-4567</li>
                <li>San Francisco, CA</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
