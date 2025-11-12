'use client';

import Link from 'next/link';
import { MapPin, Phone, Mail, Code2, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Code2 className="w-8 h-8 text-gray-400" />
              <div>
                <h3 className="text-white font-bold text-lg">有限会社シード</h3>
                <p className="text-xs text-gray-400">Software Development</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              兵庫県明石市を拠点に、コンピュータ・ソフトウェアのシステム開発と設計及び作成を行っています。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">クイックリンク</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-white transition-colors">
                  HOME
                </Link>
              </li>
              <li>
                <Link href="/company" className="text-sm hover:text-white transition-colors">
                  会社案内
                </Link>
              </li>
              <li>
                <Link href="/performance" className="text-sm hover:text-white transition-colors">
                  制作実績
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-white transition-colors">
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link href="/policy" className="text-sm hover:text-white transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">サービス</h4>
            <ul className="space-y-2 text-sm">
              <li>システム設計</li>
              <li>WEB開発</li>
              <li>組込みシステム開発</li>
              <li>通信システム開発</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">お問い合わせ</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  〒674-0058<br />
                  兵庫県明石市大久保町駅前1-5-6<br />
                  アルファⅡ大久保3F
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <a href="tel:078-934-4744" className="text-sm hover:text-white transition-colors">
                  
                  TEL: 078-934-4744
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="text-sm">FAX: 078-934-4743</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-center md:text-left">
            Copyright &copy; {new Date().getFullYear()} 有限会社シード All Rights Reserved.<br />
            <span className="text-xs text-gray-500">
              掲載の記事・写真・イラストなどの無断複写・転載等を禁じます
            </span>
          </p>

          {/* Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-all duration-300 group"
            aria-label="ページトップへ"
          >
            <ArrowUp className="w-5 h-5 text-white group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
