'use client';

import { LucideIcon } from 'lucide-react';
import React from 'react';

interface ContactInfo {
  icon: LucideIcon;
  label: string;
  value: string;
  className?: string;
}

interface ContactCardProps {
  title: string;
  description: string;
  contactInfo: ContactInfo[];
  children?: React.ReactNode;
}

export function ContactCard({
  title,
  description,
  contactInfo,
  children,
}: ContactCardProps) {
  return (
    <div className="w-full bg-white dark:bg-black rounded-3xl border border-neutral-200 dark:border-neutral-800">
      <div className="px-8 py-12">
        <div className="space-y-6">
          <div
            className="inline-block rounded-full px-3 py-1 text-sm dark:text-neutral-200
              bg-neutral-100 dark:bg-neutral-800"
          >
            {title}
          </div>
          <p className="text-neutral-600 dark:text-neutral-300 max-w-xl">
            {description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {contactInfo.map((info, index) => (
            <div key={index} className={info.className}>
              <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-300">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800">
                  <info.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs">{info.label}</p>
                  <p className="font-medium">{info.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">{children}</div>
      </div>
    </div>
  );
}