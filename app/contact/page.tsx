'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from "@/components/ui/navbar-menu";
import { ContactCard } from "@/components/ui/contact-card";
import { MailIcon, PhoneIcon, MapPinIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full bg-white dark:bg-black text-black dark:text-white">
      <Navbar className="top-2" />

      <section className="relative min-h-screen flex items-center justify-center py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
                Your Future Clients Are Already Waiting.
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
                The question is—will they meet you or your competitors first?
              </p>
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
                Let's build what's next: smarter apps, frictionless experiences, and AI-fueled growth.
              </p>
            </div>

            <ContactCard
              title="Get in touch"
              description="Let's discuss how we can help you achieve your goals. Fill out the form below and we'll get back to you within 24 hours."
              contactInfo={[
                {
                  icon: MailIcon,
                  label: 'Email',
                  value: 'contact@21st.dev',
                },
                {
                  icon: PhoneIcon,
                  label: 'Phone',
                  value: '+92 312 1234567',
                },
                {
                  icon: MapPinIcon,
                  label: 'Address',
                  value: 'Faisalabad, Pakistan',
                  className: 'col-span-2',
                }
              ]}
            >
              <form className="w-full space-y-4">
                <div className="flex flex-col gap-2">
                  <Label>Name</Label>
                  <Input type="text" placeholder="Your name" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="your@email.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Phone</Label>
                  <Input type="tel" placeholder="Your phone number" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label>Message</Label>
                  <Textarea placeholder="Tell us about your project" />
                </div>
                <Button className="w-full" type="button">
                  Send Message
                </Button>
              </form>
            </ContactCard>
          </motion.div>
        </div>
      </section>
    </main>
  );
}