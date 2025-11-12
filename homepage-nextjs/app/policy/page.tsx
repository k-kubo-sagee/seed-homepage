'use client';

import { motion } from 'framer-motion';

export default function Policy() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80"
            alt="Privacy and security"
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
              プライバシーポリシー
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-light tracking-wide">
              Privacy Policy
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="prose prose-lg max-w-none">
              {/* Introduction */}
              <div className="mb-12">
                <p className="text-gray-700 leading-relaxed">
                  株式会社オフィス・シード（以下「当社」といいます）は、お客様の個人情報の保護に細心の注意を払い、以下のプライバシーポリシーに従って適切に取り扱います。
                </p>
              </div>

              {/* Section 1 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  1. 個人情報の定義
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  個人情報とは、お客様個人に関する情報であって、当該情報に含まれる氏名、生年月日、電話番号、メールアドレス、その他の記述等により特定の個人を識別できるもの、または他の情報と容易に照合することができ、それにより特定の個人を識別できるものをいいます。
                </p>
              </div>

              {/* Section 2 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  2. 個人情報の収集
                </h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  当社は、以下の目的のために必要な範囲で個人情報を収集することがあります。
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>お問い合わせへの対応</li>
                  <li>サービスの提供</li>
                  <li>各種ご案内の送付</li>
                  <li>サービスの改善および新サービスの開発</li>
                  <li>統計データの作成</li>
                </ul>
              </div>

              {/* Section 3 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  3. 個人情報の利用目的
                </h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  当社は、収集した個人情報を以下の目的で利用いたします。
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>お客様からのお問い合わせに対する回答</li>
                  <li>サービスに関する情報のご提供</li>
                  <li>サービスの運営、維持、改善</li>
                  <li>新サービスの案内</li>
                  <li>キャンペーンやアンケートのご案内</li>
                  <li>利用規約違反等への対応</li>
                </ul>
              </div>

              {/* Section 4 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  4. 個人情報の第三者提供
                </h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  当社は、以下の場合を除き、お客様の個人情報を第三者に提供することはありません。
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>お客様の同意がある場合</li>
                  <li>法令に基づく場合</li>
                  <li>人の生命、身体または財産の保護のために必要がある場合であって、お客様の同意を得ることが困難である場合</li>
                  <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合であって、お客様の同意を得ることが困難である場合</li>
                  <li>国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合であって、お客様の同意を得ることにより当該事務の遂行に支障を及ぼすおそれがある場合</li>
                </ul>
              </div>

              {/* Section: 個人情報の取扱いの委託 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  ５. 個人情報の取扱いの委託
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  当社は、業務の一部を外部に委託する場合があります。この場合、委託先が適切に個人情報を取り扱うよう、契約による義務付けや管理・監督を行います。
                </p>
              </div>

              {/* Section 5 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  ６. 個人情報の管理
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  当社は、お客様の個人情報を正確かつ最新の状態に保ち、個人情報への不正アクセス・紛失・破損・改ざん・漏洩などを防止するため、セキュリティシステムの維持・管理体制の整備・社員教育の徹底等の必要な措置を講じ、安全対策を実施し個人情報の厳重な管理を行います。
                </p>
              </div>

              {/* Section 6 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  ７. 個人情報の開示・訂正・削除
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  お客様が個人情報の開示・訂正・削除を希望される場合には、ご本人であることを確認の上、対応させていただきます。
                </p>
              </div>

              {/* Section 7 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  ８. Cookie（クッキー）について
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  当社のウェブサイトでは、利便性の向上やアクセス状況の把握のためにCookieを使用することがあります。Cookieの使用を希望されない場合は、ブラウザの設定により、Cookieの受け取りを拒否することができます。ただし、Cookieを無効にすると、一部のサービスが正常にご利用いただけない場合があります。
                </p>
              </div>

              {/* Section 8 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  ９. 法令の遵守と見直し
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  当社は、保有する個人情報に関して適用される日本の法令、その他規範を遵守するとともに、本ポリシーの内容を適宜見直し、その改善に努めます。
                </p>
              </div>

              {/* Section 10 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  １０. プライバシーポリシーの変更
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  当社は、法令の変更や事業内容の変更等に伴い、本ポリシーを予告なく変更することがあります。変更後のプライバシーポリシーは、当ウェブサイトに掲載した時点から効力を生じるものとします。最新のプライバシーポリシーをご確認いただくため、定期的に当ページをご覧いただくことをお勧めいたします。
                </p>
              </div>

              {/* Section 11 */}
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  １１. お問い合わせ窓口
                </h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  個人情報の取扱いに関するお問い合わせは、以下の窓口までご連絡ください。
                </p>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <p className="text-gray-900 font-semibold mb-2">株式会社オフィス・シード</p>
                  <p className="text-gray-700 mb-1">〒791-1114</p>
                  <p className="text-gray-700 mb-1">愛媛県松山市井門町77番地1</p>
                  <p className="text-gray-700 mb-1">電話：089-958-6066</p>
                  <p className="text-gray-700 mb-1">FAX：089-958-6067</p>
                  <p className="text-gray-700">メール：お問い合わせフォームよりご連絡ください</p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* Security Policy Section */}
      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                情報セキュリティ基本方針
              </h2>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Information Security Policy
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="mb-12">
                <p className="text-gray-700 leading-relaxed">
                  株式会社オフィス・シード（以下、「当社」といいます。）は、情報資産を適切に保護し、安全かつ信頼できるサービスを提供するため、以下の基本方針を定めます。
                </p>
              </div>

              <div className="mb-10">
                <ul className="space-y-4 text-gray-700">
                  <li className="pl-2">
                    <strong className="text-gray-900">1. 情報資産の保護：</strong> 業務に関わるすべての情報資産を適切に管理し、漏洩・改ざん・紛失等のリスクから保護します。
                  </li>
                  <li className="pl-2">
                    <strong className="text-gray-900">2. 法令・規範の遵守：</strong> 情報セキュリティに関する法令、指針、その他の規範を遵守します。
                  </li>
                  <li className="pl-2">
                    <strong className="text-gray-900">3. 教育・啓発：</strong> 役員および従業員に対し、情報セキュリティの重要性を理解させるための教育・啓発活動を実施します。
                  </li>
                  <li className="pl-2">
                    <strong className="text-gray-900">4. 事故発生時の対応：</strong> 情報セキュリティ上の事故が発生した場合、迅速に原因を究明し、被害の最小化および再発防止に努めます。
                  </li>
                  <li className="pl-2">
                    <strong className="text-gray-900">5. 継続的改善：</strong> 情報セキュリティ管理体制を定期的に見直し、継続的な改善を行います。
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Anti-Social Forces Policy Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                反社会的勢力に対する基本方針
              </h2>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Policy Against Anti-Social Forces
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="mb-12">
                <p className="text-gray-700 leading-relaxed">
                  株式会社オフィス・シードは、社会の秩序や安全に脅威を与える反社会的勢力に対して、以下の方針に基づき一切の関係を遮断します。
                </p>
              </div>

              <div className="mb-10">
                <ul className="list-disc list-inside space-y-3 text-gray-700 ml-4">
                  <li>反社会的勢力との関係を一切持ちません。</li>
                  <li>不当要求には断固として対応し、民事および刑事の両面から法的措置を講じます。</li>
                  <li>反社会的勢力による不当要求に備え、警察・弁護士等の外部専門機関と連携体制を構築します。</li>
                  <li>取引先にも、反社会的勢力との関係遮断を求めます。</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Terms of Use Section */}
      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">
                サイト利用条件
              </h2>
              <p className="text-lg text-gray-600 font-light tracking-wide">
                Terms of Use
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="mb-12">
                <p className="text-gray-700 leading-relaxed">
                  当ウェブサイト（以下、「本サイト」といいます。）は、株式会社オフィス・シード（以下、「当社」といいます。）が運営しています。本サイトをご利用いただく際は、以下の条件に同意されたものとみなします。
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  1. 免責事項
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  当社は、本サイトに掲載する情報の正確性・安全性について万全を期しておりますが、その内容を保証するものではありません。本サイトの利用により発生した損害について、当社は一切の責任を負いません。
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  2. 著作権
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  本サイトに掲載されている文章・画像・デザイン等の著作権は、当社または正当な権利者に帰属します。無断転載・複製を禁止します。
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  3. 個人情報の取扱い
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  本サイトにおける個人情報の取扱いについては、本ページ上部の「プライバシーポリシー」に従います。
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  4. リンクについて
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  本サイトへのリンクは原則として自由ですが、以下の場合はリンクをお断りいたします。
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li>公序良俗に反するサイトからのリンク</li>
                  <li>当社の信用を毀損するおそれのあるサイトからのリンク</li>
                  <li>法令に違反するサイトからのリンク</li>
                  <li>フレーム内で本サイトを表示するリンク</li>
                </ul>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  5. 外部リンク
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  本サイトから外部サイトへのリンクについて、当社はそのサイトの内容について一切責任を負いません。外部サイトの利用は、各サイトの利用規約に従ってください。
                </p>
              </div>

              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                  6. 準拠法および管轄裁判所
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  本サイトの利用に関しては、日本法を準拠法とします。また、本サイトに関する紛争が生じた場合は、当社本社所在地を管轄する裁判所を第一審の専属的合意管轄裁判所とします。
                </p>
              </div>

              {/* Effective Date */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-gray-600 text-right">
                  制定日：1987年11月6日<br />
                  最終改定日：2025年11月1日<br />
                  株式会社オフィス・シード
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
