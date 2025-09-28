'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from "@/components/ui/navbar-menu";

export default function AboutPage() {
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
              We Turn Ideas Into Digital Gravity.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              Brands don't just work with us—they orbit us.
            </p>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              We're the rare fusion of engineers, strategists, and AI whisperers. Our mission? Create software and learning ecosystems so magnetic, they pull users, revenue, and opportunity straight to you.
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
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Innovation</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Pushing boundaries and creating new possibilities.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Excellence</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Delivering quality that exceeds expectations.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Impact</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Creating solutions that make a difference.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}