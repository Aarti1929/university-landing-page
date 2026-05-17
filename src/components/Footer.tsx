'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  university: [
    { name: 'About Us', href: '#' },
    { name: 'History', href: '#' },
    { name: 'Leadership', href: '#' },
    { name: 'Accreditation', href: '#' },
  ],
  academics: [
    { name: 'Programs', href: '#' },
    { name: 'Admissions', href: '#' },
    { name: 'Faculty', href: '#' },
    { name: 'Research', href: '#' },
  ],
  resources: [
    { name: 'Library', href: '#' },
    { name: 'Student Portal', href: '#' },
    { name: 'Alumni Network', href: '#' },
    { name: 'Careers', href: '#' },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">

        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <h2 className="text-2xl font-bold mb-4">JG University</h2>
            <p className="text-gray-400">
              Excellence in education and innovation.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4 capitalize">{category}</h3>

              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-purple-600 p-6 rounded-xl mb-10">
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col md:flex-row gap-4"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-2 rounded text-black"
              required
            />

            <button
              type="submit"
              className="bg-white text-purple-600 px-6 py-2 rounded"
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center gap-2">
            <MapPin />
            <span>123 University Avenue</span>
          </div>

          <div className="flex items-center gap-2">
            <Phone />
            <span>+1 (555) 123-4567</span>
          </div>

          <div className="flex items-center gap-2">
            <Mail />
            <span>info@jguniversity.edu</span>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-gray-400">
          © 2024 JG University. All rights reserved.
        </div>

      </div>
    </footer>
  );
}