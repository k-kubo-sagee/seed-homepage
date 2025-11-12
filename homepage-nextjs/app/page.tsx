'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Code2,
  Cpu,
  Globe,
  Radio,
  Layout,
  Gauge,
  ArrowRight,
  Building2,
  Award,
} from 'lucide-react';
import { services, companyInfo } from '@/data/companyData';

export default function Home() {
  // サービスセクションの画像スモーク度合い (0-100, 数値が大きいほど暗い)
  const serviceSmokeIntensity = 50;

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const iconMap: { [key: string]: any } = {
    Layout,
    Code: Code2,
    Cpu,
    Globe,
    Radio,
    Gauge,
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1600&q=80"
            alt="City aerial view"
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/50"></div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black-900/70  to-black-900/70"></div>
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full filter blur-3xl float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full filter blur-3xl float" style={{ animationDelay: '2s' }}></div>

        <div className="container-custom relative z-10 py-16">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-medium text-white tracking-wider uppercase">
              Since 1987
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-6xl font-black mb-6 leading-tight text-white drop-shadow-2xl">
              技術と信頼でビジネスを支える<br />
            </h1>

            <p className="text-lg font-medium text-white tracking-wider uppercase">
              御社のビジネスに最適なソリューションを提供します
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-100 rounded-full filter blur-3xl opacity-20"></div>
        </div>

        {/* Section Header */}
        <motion.div
          className="text-center mb-24 md:mb-32 px-4 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
        >
          {/* English subtitle with decorative line */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400"></div>
            <p className="text-sm md:text-base font-semibold tracking-[0.3em] text-blue-600 uppercase">
              Services
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-400"></div>
          </motion.div>

          {/* Main title - Japanese with gradient */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-tight"
          >
            <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
              サービス
            </span>
          </motion.h2>


          {/* Description with enhanced styling */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium text-center"
          >
            幅広い分野でのシステム開発に対応し、お客様のビジネスを成功に導きます
          </motion.p>
        </motion.div>

        {/* Services List */}
        <div className="w-full">
          <div className="flex flex-col">
            {services.map((service, index) => {
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="w-full"
                >
                  <div className="group relative h-[600px] overflow-hidden bg-gray-900">
                    {/* Background Image */}
                    {service.image && (
                      <div className="absolute inset-0">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                        />
                        {/* Overlay - 全体スモーク */}
                        <div
                          className="absolute inset-0 bg-black transition-opacity duration-300"
                          style={{ opacity: serviceSmokeIntensity / 100 }}
                        ></div>
                        {/* Overlay gradient - テキスト部分をさらに暗く */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      </div>
                    )}

                    {/* Content overlay */}
                      <div className="relative h-full flex flex-col justify-start items-start p-6 md:p-12 max-w-7xl mx-auto">
                      {/* Title */}
                      <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 group-hover:translate-y-[-4px] transition-transform duration-300 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                        {service.title}
                      </h3>

                      {/* Subtitle */}
                      <p className="text-white/80 text-base md:text-lg lg:text-xl mb-6 md:mb-8 pr-4">
                        {service.subtitle}
                      </p>

                      {/* Items List */}
                      <div className="flex flex-col gap-4 w-full pr-4 translate-y-10">
                        {service.items.map((item, idx) => (
                          <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-4 md:p-5 hover:bg-white/15 transition-colors">
                            <h4 className="text-white font-semibold text-base md:text-lg lg:text-xl mb-2">
                              {item.title}
                            </h4>
                            <p className="text-white/80 text-sm md:text-base lg:text-lg leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Description Section */}
      <section className="">
        <div className="container-custom mb-50">
          <motion.div
            className="mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <h2 className="py-2 text-center text-3xl md:text-4xl font-black text-gray-900 mb-12 leading-tight tracking-tight">
              有限会社シードについて
            </h2>
            <div className="space-y-8">
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                有限会社シードは、1987年の創業以来35年以上にわたり、コンピュータ・ソフトウェアの設計および開発に特化し、
                多様な業界のシステム構築に携わってまいりました。<br />
                社会や産業の根幹を支えるシステムを数多く手がけ、確かな技術力と実績を積み重ねてきたことで、
                長年にわたりお客様から厚い信頼をいただいております。
              </p>

              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                当社は、組込み・制御系システムから業務系アプリケーション、Webシステムまで幅広い領域に対応しています。
                アセンブラ、COBOL、VB6などのレガシーな言語からJava､C#、Reactなどの多岐にわたるプログラミング言語を自在に操り、
                エンベデッドからクラウドまでを一貫してカバーできるのが大きな強みです。<br />
                三菱電機グループをはじめとする大手企業との長期的な取引の中で、開発品質の高さと堅実なプロジェクト遂行能力が評価され、
                現在に至るまで安定した信頼関係を築いております。
              </p>

              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                衛星通信や産業用機器制御、ネットワークシステムなど、
                高度な専門知識と正確性が求められる分野でも数多くの実績を有しています。
                長年の経験で培った設計力・検証力・問題解決力を活かし、単なる開発請負にとどまらず、
                お客様のビジネス課題を理解し、最適なソリューションを共に構築していく姿勢を大切にしています。<br />
                私たちはこれからも、時代の変化に応じて技術を磨き続け、
                "信頼される技術パートナー"として新しい価値を創造してまいります。
              </p>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
