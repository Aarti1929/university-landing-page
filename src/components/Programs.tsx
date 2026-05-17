'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Code, Building, Palette, Atom, Users } from 'lucide-react'

const programs = [
  {
    category: 'Engineering',
    icon: Code,
    programs: [
      { name: 'Computer Science', duration: '4 Years', students: 1200 },
      { name: 'Mechanical Engineering', duration: '4 Years', students: 800 },
      { name: 'Electrical Engineering', duration: '4 Years', students: 900 },
    ],
    color: 'from-blue-500 to-blue-700',
  },
  {
    category: 'Business',
    icon: Building,
    programs: [
      { name: 'MBA', duration: '2 Years', students: 600 },
      { name: 'BBA', duration: '3 Years', students: 450 },
      { name: 'Finance', duration: '4 Years', students: 350 },
    ],
    color: 'from-purple-500 to-purple-700',
  },
  {
    category: 'Arts & Design',
    icon: Palette,
    programs: [
      { name: 'Fine Arts', duration: '4 Years', students: 300 },
      { name: 'Graphic Design', duration: '3 Years', students: 250 },
      { name: 'Digital Media', duration: '3 Years', students: 200 },
    ],
    color: 'from-pink-500 to-pink-700',
  },
  {
    category: 'Science',
    icon: Atom,
    programs: [
      { name: 'Biotechnology', duration: '4 Years', students: 400 },
      { name: 'Data Science', duration: '4 Years', students: 350 },
      { name: 'Physics', duration: '4 Years', students: 300 },
    ],
    color: 'from-green-500 to-green-700',
  },
];

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState(0);
  const ActiveIcon = programs[activeCategory].icon;

  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-purple-600">Programs</span>
          </h2>
          <p className="text-gray-600">
            Choose from our diverse educational programs.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {programs.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full ${
                activeCategory === index
                  ? `bg-gradient-to-r ${category.color} text-white`
                  : 'bg-gray-200'
              }`}
            >
              {category.category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs[activeCategory].programs.map((program, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${programs[activeCategory].color} flex items-center justify-center`}>
                  <ActiveIcon className="text-white" size={24} />
                </div>
                <span>{program.duration}</span>
              </div>

              <h3 className="text-xl font-bold mb-2">{program.name}</h3>

              <div className="flex items-center mb-4">
                <Users className="mr-2" size={16} />
                <span>{program.students}+ Students</span>
              </div>

              <button className="w-full bg-purple-600 text-white py-2 rounded-lg">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}