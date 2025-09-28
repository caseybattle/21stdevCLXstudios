'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ContactCard } from '@/components/ui/contact-card';
import { MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Footer } from '@/components/ui/footer-section';
import HeroScrollVideo from '@/components/ui/hero-scroll-video';
import FlipGallery from '@/components/ui/flip-gallery';
import { ZoomParallax } from '@/components/ui/zoom-parallax';
import { cn } from '@/lib/utils';
import { HoveredLink, Menu, MenuItem, ProductItem } from '@/components/ui/navbar-menu';
import Lenis from '@studio-freight/lenis';

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className={cn("fixed top-10 inset-x-0 max-w-2xl mx-auto z-50", className)}>
      <Menu setActive={setActive}>
        <MenuItem setActive={setActive} active={active} item="Services">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/web-dev">Web Applications</HoveredLink>
            <HoveredLink href="/mobile-dev">Mobile Development</HoveredLink>
            <HoveredLink href="/ai-courses">AI Courses</HoveredLink>
            <HoveredLink href="/about">About Us</HoveredLink>
          </div>
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Products">
          <div className="text-sm grid grid-cols-2 gap-10 p-4">
            <ProductItem
              title="Algochurn"
              href="https://algochurn.com"
              src="https://assets.aceternity.com/demos/algochurn.webp"
              description="Prepare for tech interviews like never before."
            />
            <ProductItem
              title="Tailwind Master Kit"
              href="https://tailwindmasterkit.com"
              src="https://assets.aceternity.com/demos/tailwindmasterkit.webp"
              description="Production ready Tailwind css components for your next project"
            />
            <ProductItem
              title="Moonbeam"
              href="https://gomoonbeam.com"
              src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.51.31%E2%80%AFPM.png"
              description="Never write from scratch again. Go from idea to blog in minutes."
            />
            <ProductItem
              title="Rogue"
              href="https://userogue.com"
              src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.47.07%E2%80%AFPM.png"
              description="Respond to government RFPs, RFIs and RFQs 10x faster using AI"
            />
          </div>
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Pricing">
          <div className="flex flex-col space-y-4 text-sm">
            <HoveredLink href="/hobby">Hobby</HoveredLink>
            <HoveredLink href="/individual">Individual</HoveredLink>
            <HoveredLink href="/team">Team</HoveredLink>
            <HoveredLink href="/enterprise">Enterprise</HoveredLink>
          </div>
        </MenuItem>
      </Menu>
    </div>
  );
}

export default function Page() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => {
      lenis?.destroy?.();
    };
  }, []);

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Modern architecture building',
    },
    {
      src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Urban cityscape at sunset',
    },
    {
      src: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Abstract geometric pattern',
    },
    {
      src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Mountain landscape',
    },
    {
      src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Minimalist design elements',
    },
    {
      src: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Ocean waves and beach',
    },
    {
      src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1280&h=720&fit=crop&crop=entropy&auto=format&q=80',
      alt: 'Forest trees and sunlight',
    },
  ];

  return (
    <main className="min-h-screen w-full bg-white dark:bg-black text-black dark:text-white">
      <Navbar className="top-2" />
      
      <section className="relative">
        <HeroScrollVideo
          title="Code the Future. Own the Present."
          subtitle="We build blazing-fast web apps, addictive mobile experiences, and AI-powered learning platforms that don't just exist—they excel."
          meta="2025"
          credits={(
            <>
              <p>Powered by</p>
              <p>CLXSTUDIOS</p>
            </>
          )}
          media={{
            mp4: 'https://cdn.coverr.co/videos/coverr-a-laptop-on-a-table-4596/1080p.mp4',
            webm: 'https://cdn.coverr.co/videos/coverr-a-laptop-on-a-table-4596/1080p.webm'
          }}
          poster="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80&auto=format&fit=crop"
          overlay={{
            caption: "INNOVATION • EXCELLENCE",
            heading: "We Turn Ideas Into Digital Gravity",
            paragraphs: [
              "Brands don't just work with us—they orbit us.",
              "We're the rare fusion of engineers, strategists, and AI whisperers."
            ]
          }}
        />
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">Pocket-Sized Power. Planet-Sized Impact.</h2>
          <FlipGallery />
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">Learn AI. Lead Revolutions.</h2>
        </div>
        <ZoomParallax images={images} />
      </section>

      <section className="relative flex size-full min-h-screen w-full items-center justify-center p-4 bg-black overflow-hidden">
        {/* Right Spotlight effect */}
        <div
          className="absolute top-0 right-0 w-[800px] h-[800px] opacity-30"
          style={{
            background: 'radial-gradient(circle at center, #8B5CF6 0%, rgba(139, 92, 246, 0.1) 50%, transparent 80%)',
            transform: 'translate(25%, -25%)',
            filter: 'blur(40px)'
          }}
          aria-hidden="true"
        />
        {/* Right Secondary glow */}
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(circle at center, #7C3AED 0%, rgba(124, 58, 237, 0.2) 40%, transparent 70%)',
            transform: 'translate(40%, -20%)',
            filter: 'blur(30px)'
          }}
          aria-hidden="true"
        />
        {/* Left Spotlight effect */}
        <div
          className="absolute top-0 left-0 w-[800px] h-[800px] opacity-30"
          style={{
            background: 'radial-gradient(circle at center, #8B5CF6 0%, rgba(139, 92, 246, 0.1) 50%, transparent 80%)',
            transform: 'translate(-25%, -25%)',
            filter: 'blur(40px)'
          }}
          aria-hidden="true"
        />
        {/* Left Secondary glow */}
        <div
          className="absolute top-0 left-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(circle at center, #7C3AED 0%, rgba(124, 58, 237, 0.2) 40%, transparent 70%)',
            transform: 'translate(-40%, -20%)',
            filter: 'blur(30px)'
          }}
          aria-hidden="true"
        />
        {/* Bottom Right Spotlight effect */}
        <div
          className="absolute bottom-0 right-0 w-[800px] h-[800px] opacity-30"
          style={{
            background: 'radial-gradient(circle at center, #8B5CF6 0%, rgba(139, 92, 246, 0.1) 50%, transparent 80%)',
            transform: 'translate(25%, 25%)',
            filter: 'blur(40px)'
          }}
          aria-hidden="true"
        />
        {/* Bottom Right Secondary glow */}
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(circle at center, #7C3AED 0%, rgba(124, 58, 237, 0.2) 40%, transparent 70%)',
            transform: 'translate(40%, 20%)',
            filter: 'blur(30px)'
          }}
          aria-hidden="true"
        />
        {/* Bottom Left Spotlight effect */}
        <div
          className="absolute bottom-0 left-0 w-[800px] h-[800px] opacity-30"
          style={{
            background: 'radial-gradient(circle at center, #8B5CF6 0%, rgba(139, 92, 246, 0.1) 50%, transparent 80%)',
            transform: 'translate(-25%, 25%)',
            filter: 'blur(40px)'
          }}
          aria-hidden="true"
        />
        {/* Bottom Left Secondary glow */}
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] opacity-20"
          style={{
            background: 'radial-gradient(circle at center, #7C3AED 0%, rgba(124, 58, 237, 0.2) 40%, transparent 70%)',
            transform: 'translate(-40%, 20%)',
            filter: 'blur(30px)'
          }}
          aria-hidden="true"
        />
        <div className="mx-auto max-w-5xl relative z-10">
          <ContactCard
            title="Get in touch"
            description="If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day."
            contactInfo={[
              {
                icon: MailIcon,
                label: 'Email',
                value: 'aileadgenious@gmail.com',
              },
              {
                icon: PhoneIcon,
                label: 'Phone',
                value: '404-647-4698',
              }
            ]}
          >
            <form action="" className="w-full space-y-4">
              <div className="flex flex-col gap-2">
                <Label>Name</Label>
                <Input type="text" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Email</Label>
                <Input type="email" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Phone</Label>
                <Input type="phone" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Message</Label>
                <Textarea />
              </div>
              <Button className="w-full" type="button">
                Submit
              </Button>
            </form>
          </ContactCard>
        </div>
      </section>
    </main>
  );
}