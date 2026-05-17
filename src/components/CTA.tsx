'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Phone, Calendar } from 'lucide-react'

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', program: '' })
  }

  return (
    <section className="section-padding bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your <span className="text-yellow-300">Journey</span>?
            </h2>
            <p className="text-xl mb-8 text-purple-100">
              Join thousands of students who have transformed their lives through education at JG University.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <Calendar className="w-6 h-6 mr-3" />
                <span>Next semester starts: January 2024</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-6 h-6 mr-3" />
                <span>Call us: +1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-6 h-6 mr-3" />
                <span>Email: admissions@jguniversity.edu</span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6">Apply Now</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/60"
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/60"
                  placeholder="john@example.com"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="program" className="block mb-2">Program of Interest</label>
                <select
                  id="program"
                  value={formData.program}
                  onChange={(e) => setFormData({...formData, program: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur border border-white/30 text-white focus:outline-none focus:border-white/60"
                  required
                >
                  <option value="">Select a program</option>
                  <option value="cs">Computer Science</option>
                  <option value="mba">MBA</option>
                  <option value="engineering">Engineering</option>
                  <option value="arts">Arts & Design</option>
                </select>
              </div>
              
              <button
                type="submit"
                className="w-full bg-white text-purple-600 font-bold py-4 rounded-lg hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105"
              >
                Submit Application
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}