'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Navbar } from "@/components/ui/navbar-menu";

export default function AiCoursesPage() {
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
              Learn AI. Lead Revolutions.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-6">
              AI isn't the future. It's the currency of power.
            </p>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
              Our AI courses cut through the noise—no hype, no fluff—just actionable skills that give professionals and entrepreneurs an unfair edge. Build expertise recruiters crave, clients demand, and investors bet on.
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
              Featured Courses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">AI Fundamentals</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Master the core concepts of artificial intelligence and machine learning.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Deep Learning Mastery</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Advanced neural networks and deep learning architectures.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">AI for Business</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Implementing AI solutions for real business challenges.
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Natural Language Processing</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Building intelligent text and language processing systems.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}