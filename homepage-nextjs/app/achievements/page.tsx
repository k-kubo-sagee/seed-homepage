'use client';

import { motion } from 'framer-motion';
import { achievements } from '@/data/companyData';

export default function Achievements() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80"
            alt="Business meeting"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-black/70"></div>
        </div>

        <div className="container-custom relative z-10 py-16">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-black mb-4 text-white drop-shadow-2xl">
              制作実績
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light tracking-wide">
              Project Achievements
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                実績一覧
              </h2>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Achievement List
              </p>
            </div>

            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-50 rounded-lg p-6 md:p-8 shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <h3 className="text-2xl font-bold text-blue-600 mb-6">
                    {achievement.client}
                  </h3>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300 bg-white">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="px-6 py-3 text-left font-semibold text-gray-700 border-r border-gray-300 w-1/3">
                            システム名
                          </th>
                          <th className="px-6 py-3 text-left font-semibold text-gray-700">
                            担当内容
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {achievement.projects.map((project, projectIndex) => (
                          <tr
                            key={projectIndex}
                            className={projectIndex !== achievement.projects.length - 1 ? 'border-b border-gray-300' : ''}
                          >
                            <td className="px-6 py-4 text-gray-900 font-medium border-r border-gray-300">
                              {project.name}
                            </td>
                            <td className="px-6 py-4 text-gray-700">
                              {project.detail || '-'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
