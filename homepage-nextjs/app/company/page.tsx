'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { companyInfo, clients, partners, achievements } from '@/data/companyData';

export default function Company() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80"
            alt="Modern office building"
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
              会社案内
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light tracking-wide">
              Company Profile
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Overview Section */}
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
                会社概要
              </h2>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Company Overview
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <tbody>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 w-1/3 border-r border-gray-300">
                      会社名
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.name}</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      設立
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.founded}</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      資本金
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.capital}</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      従業員数
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.employees}名</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      代表取締役
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.ceo}</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      取締役
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.director}</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      所在地
                    </th>
                    <td className="px-6 py-4 text-gray-900">
                      <div>{companyInfo.address.postal}</div>
                      <div>{companyInfo.address.full}</div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      電話
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.contact.tel}</td>
                  </tr>
                  <tr className="border-b border-gray-300">
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      FAX
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.contact.fax}</td>
                  </tr>
                  <tr>
                    <th className="bg-gray-100 px-6 py-4 text-left font-semibold text-gray-700 border-r border-gray-300">
                      事業内容
                    </th>
                    <td className="px-6 py-4 text-gray-900">{companyInfo.business}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <motion.div
            className="mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                主要取引先
              </h2>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Major Clients
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 bg-white">
                <tbody>
                  {clients.map((client, index) => (
                    <tr key={index} className={index !== clients.length - 1 ? 'border-b border-gray-300' : ''}>
                      <td className="px-6 py-4 text-gray-900">{client}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
}
