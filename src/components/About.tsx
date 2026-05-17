'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Award, Users, Globe, BookOpen } from 'lucide-react'

const counters = [
  { target: 50000, label: 'Alumni' },
  { target: 150, label: 'Programs' },
  { target: 95, label: 'Placement %' },
  { target: 500, label: 'Faculty' },
]

export default function About() {
  const [countersData, setCountersData] = useState(
    counters.map(c => ({ ...c, current: 0 }))
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setCountersData(prev => 
        prev.map(counter => {
          if (counter.current < counter.target) {
            return {
              ...counter,
              current: Math.min(counter.current + Math.ceil(counter.target / 50), counter.target)
            }
          }
          return counter
        })
      )
    }, 30)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">JG University</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A premier institution dedicated to excellence in education, research, and innovation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="text-purple-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To provide world-class education that empowers students to become leaders in their fields and contribute meaningfully to society.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Globe className="text-blue-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To be a globally recognized center of excellence in education, research, and innovation that transforms lives and communities.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <Award className="text-indigo-600" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Values</h3>
            <p className="text-gray-600">
              Integrity, Innovation, Excellence, and Diversity are the core values that guide everything we do at JG University.
            </p>
          </motion.div>
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {countersData.map((counter, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                {counter.current}{counter.label === 'Placement %' ? '%' : '+'}
              </div>
              <div className="text-gray-600 font-medium">{counter.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}