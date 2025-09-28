'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from "@/components/ui/navbar-menu";

export default function WebDevPage() {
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
            <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-500">
              Web Apps That Win Markets.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              We don't code websites. We engineer weapons of mass disruption.
            </p>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              Our custom web applications are lightning-fast, beautifully designed, and architected to scale from MVP to millions. Built for resilience, speed, and impact.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Our Web Development Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Custom Web Applications</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Scalable, secure, and performant web applications built for your specific needs.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Enterprise Solutions</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Complex business applications that streamline operations and drive growth.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">E-commerce Platforms</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  High-converting online stores with seamless user experiences.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Progressive Web Apps</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Fast, reliable, and engaging web apps that work offline.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}