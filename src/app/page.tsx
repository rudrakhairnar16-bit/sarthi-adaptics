/**
 * Sarthi Adaptics — Cinematic Landing Page
 * Motion-driven storytelling: "From Missed Dose to Resolved Barrier"
 * Accessibility-first: WCAG AAA, 20px text, 64px touch targets, Hindi/English
 */

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BigButton } from '@/components/ui';
import { useState, useEffect } from 'react';

/* ------------------------------------------------------------------ */
/*  Bilingual copy                                                    */
/* ------------------------------------------------------------------ */

type Language = 'en' | 'hi';

const COPY = {
  en: {
    heroTitle: 'Reminders only nudge.',
    heroTitleHighlight: 'Sarthi Adaptics resolves the barrier.',
    heroSubtitle:
      'Most apps stop at <strong>Missed dose.</strong> Sarthi starts there — from why it was missed, to caregiver action, to confirmed resolution the elder can see.',
    heroCtaElder: 'Try Elder Demo',
    heroCtaCaregiver: 'Caregiver Dashboard',
    heroCtaMotive: 'Our Motive',
    problemTitle: 'The Gap No Alarm Can Fill',
    problemIntro:
      '87% of missed doses aren’t about forgetting — they’re about barriers alarms can’t see.',
    barrier1Title: 'Alarms assume the problem is memory',
    barrier1Desc:
      '“Take your pill” notifications work for forgetting. They fail for side effects, cost, swallowing difficulty, fear, or “I feel fine today.” The elder marks “skipped” and the barrier stays invisible.',
    barrier2Title: 'Caregivers learn too late — or never',
    barrier2Desc:
      'By the time a pattern emerges (3 missed BP doses = dizziness risk), the elder may already be in crisis. No structured way to capture why, assign what to do, or track whether it worked.',
    barrier3Title: 'Doctor visits vanish into memory',
    barrier3Desc:
      '“Adjust the dose,” “Take with food,” “Stop this one” — critical instructions are spoken once, remembered partially, and never confirmed against current medications for overlaps.',
    barrier4Title: 'Fasting days become medication guessing games',
    barrier4Desc:
      'Ekadashi, Roza, Navratri — elders guess which medicines to skip, when to take with food, and which are dangerous on an empty stomach. No structured guidance tied to their actual prescriptions.',
    solutionTitle: 'Three Pillars. One Continuous Loop.',
    solutionIntro:
      'Each feature feeds the next. Barrier data → caregiver action → resolution timeline → elder reassurance → better adherence data.',
    pillar1Title: 'Kyun Chhoda? — Why Was It Skipped?',
    pillar1Desc:
      'When a dose is missed, Sarthi asks why — by voice, text, or 7 tap cards. AI classifies into 7 barrier categories with explainable fallback.',
    pillar2Title: 'Doctor Ki Baat — Memory Bridge',
    pillar2Desc:
      'Paste or dictate what the doctor said. Get 5 simple lines in the elder’s language, draft medicines for confirmation, and automatic overlap detection.',
    pillar3Title: 'Vrat-Roza-Tyohar Planner',
    pillar3Desc:
      'Select a fasting occasion. Get per-medicine guidance (with food / empty stomach OK / ask doctor) with specific questions for the doctor. Draft until confirmed.',
    loopTitle: 'The Continuous Resolution Loop',
    loopSubtitle: 'Each resolution becomes data. Next time the same barrier appears, the caregiver sees the history.',
    loopSteps: [
      { label: 'Missed Dose', detail: 'Elder marks skipped' },
      { label: 'Barrier Identified', detail: '7 categories, AI + fallback' },
      { label: 'Caregiver Action', detail: '6 action types + notes + follow-up' },
      { label: 'Resolved & Tracked', detail: 'Timeline with status + follow-up date' },
      { label: 'Elder Updated', detail: 'Sees resolution badge on medicine' },
    ],
    a11yTitle: 'Built for Elders, Not Just About Them',
    a11yIntro:
      'Accessibility isn’t a checklist — it’s the foundation. Every decision starts with: “Will a 75-year-old with tremor, presbyopia, and limited tech literacy succeed?”',
    footerTagline: 'From Missed Dose to Resolved Barrier.',
    footerDisclaimer:
      'Built for the Adaptics Open Innovation Hackathon. Not a medical device. Always consult your doctor. All data is fictional.',
  },
  hi: {
    heroTitle: 'रिमाइंडर बस टोकते हैं.',
    heroTitleHighlight: 'सार्थी अडैप्टिक्स बैरियर को हल करता है.',
    heroSubtitle:
      'ज़्यादातर ऐप्स <strong>मिस्ड डोज़</strong> पर रुक जाते हैं — सार्थी वहीं से शुरू करता है। दवा क्यों छूटी, देखभाल करने वाले का एक्शन, और बुजुर्ग के सामने पुष्टि तक का समाधान।',
    heroCtaElder: 'बुजुर्ग डेमो आज़माएं',
    heroCtaCaregiver: 'केयरगिवर डैशबोर्ड',
    heroCtaMotive: 'हमारा मकसद',
    problemTitle: 'वह खाली जगह जो अलार्म नहीं भर सकते',
    problemIntro:
      '87% छूटी हुई खुराकें भूलने की वजह से नहीं — वे बाधाओं की वजह से हैं जिन्हें अलार्म नहीं देख पाते।',
    barrier1Title: 'अलार्म मानते हैं कि समस्या याददाश्त की है',
    barrier1Desc:
      '“अपनी गोली लें” नोटिफिकेशन भूलने के लिए काम करते हैं। साइड इफेक्ट, लागत, निगलने में परेशानी, डर, या “मैं आज ठीक महसूस कर रहा हूँ” के लिए नाकाम। बुजुर्ग “छूटी” मार्क करता है और बाधा अदृश्य रहती है।',
    barrier2Title: 'केयरगिवर बहुत देर से सीखते हैं — या कभी नहीं',
    barrier2Desc:
      'जब तक पैटर्न सामने आता है (3 मिस्ड BP डोज़ = चक्कर का खतरा), बुजुर्ग संकट में आ चुका हो सकता है। क्यों पकड़ने, क्या करना है असाइन करने, या यह काम करा कि नहीं ट्रैक करने का कोई व्यवस्थित तरीका नहीं।',
    barrier3Title: 'डॉक्टर विजिट याददाश्त में गायब हो जाते हैं',
    barrier3Desc:
      '“डोज़ बदलें,” “भोजन के साथ लें,” “इसे रोक दें” — अहम निर्देश एक बार बोले जाते हैं, आंशिक रूप से याद रहते हैं, और ओवरलैप के लिए मौजूदा दवाओं के खिलाफ कभी पुष्टि नहीं होती।',
    barrier4Title: 'उपवास के दिन दवाओं का अनुमान खेल बन जाते हैं',
    barrier4Desc:
      'एकादशी, रोज़ा, नवरात्रि — बुजुर्ग अनुमान लगाते हैं कि कौन सी दवा छोड़नी है, कब भोजन के साथ लेनी है, और कौन सी खाली पेट खतरनाक है। उनकी वास्तविक पर्चियों से जुड़ा कोई व्यवस्थित मार्गदर्शन नहीं।',
    solutionTitle: 'तीन स्तंभ। एक सतत लूप।',
    solutionIntro:
      'हर फीचर अगले को खिलाता है। बाधा डेटा → केयरगिवर एक्शन → रेज़ोल्यूशन टाइमलाइन → बुजुर्ग को भरोसा → बेहतर अनुपालन डेटा।',
    pillar1Title: 'क्यों छोड़ा? — क्यों छूटी?',
    pillar1Desc:
      'जब खुराक छूटती है, सार्थी क्यों पूछता है — आवाज़, टेक्स्ट, या 7 टैप कार्ड्स से। AI 7 बाधा कैटेगरी में क्लासिफाई करता है, व्याख्या योग्य फॉलबैक के साथ।',
    pillar2Title: 'डॉक्टर की बात — मेमोरी ब्रिज',
    pillar2Desc:
      'डॉक्टर ने क्या कहा वो पेस्ट या बोलें। बुजुर्ग की भाषा में 5 सरल लाइनें, पुष्टि के लिए ड्राफ्ट दवाएं, और स्वचालित ओवरलैप डिटेक्शन।',
    pillar3Title: 'व्रत-रोज़ा-त्योहार प्लानर',
    pillar3Desc:
      'उपवास का अवसर चुनें। प्रति-दवा मार्गदर्शन (भोजन के साथ / खाली पेट ठीक है / डॉक्टर से पूछें) डॉक्टर के लिए विशिष्ट प्रश्नों के साथ। पुष्टि तक ड्राफ्ट।',
    loopTitle: 'सतत समाधान लूप',
    loopSubtitle: 'हर समाधान डेटा बन जाता है। अगली बार वही बाधा आए, तो केयरगिवर इतिहास देखे।',
    loopSteps: [
      { label: 'मिस्ड डोज़', detail: 'बुजुर्ग छूटी मार्क करता है' },
      { label: 'बाधा पहचानी गई', detail: '7 श्रेणियां, AI + फॉलबैक' },
      { label: 'केयरगिवर एक्शन', detail: '6 एक्शन प्रकार + नोट्स + फॉलो-अप' },
      { label: 'हल हुआ और ट्रैक किया गया', detail: 'स्थिति + फॉलो-अप तारीख के साथ टाइमलाइन' },
      { label: 'बुजुर्ग को अपडेट मिला', detail: 'दवा पर समाधान बैज देखता है' },
    ],
    a11yTitle: 'बुजुर्गों के लिए बनाया गया, उनके बारे में नहीं',
    a11yIntro:
      'एक्सेसिबिलिटी चेकलिस्ट नहीं — यह नींव है। हर निर्णय इससे शुरू होता है: “क्या 75 साल का बुजुर्ग जिसका हाथ कांपता है, प्रेसबायोपिया है और टेक साक्षरता सीमित है, सफल होगा?”',
    footerTagline: 'मिस्ड डोज़ से रेज़ोल्व्ड बैरियर तक।',
    footerDisclaimer:
      'अडैप्टिक्स ओपन इनोवेशन हैकाथॉन के लिए बनाया गया। मेडिकल डिवाइस नहीं। हमेशा अपने डॉक्टर से परामर्श लें। सारा डेटा काल्पनिक है।',
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Motion variants                                                   */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ------------------------------------------------------------------ */
/*  Sections                                                          */
/* ------------------------------------------------------------------ */

function Hero({ lang }: { lang: Language }) {
  const c = COPY[lang];
  return (
    <header className="relative flex-1 flex items-center py-16 lg:py-28 px-4" role="banner" aria-label="Hero">
      <div className="container mx-auto w-full">
        <motion.div
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
        >
          <div className="lg:w-1/2 text-center lg:text-left">
            <motion.p
              className="text-sm text-[var(--color-text-muted)] mb-6 tracking-wide font-medium"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Adaptics Open Innovation Hackathon Edition
            </motion.p>

            <motion.h1
              className="font-display font-medium leading-[1.05] mb-8 text-[var(--color-text-primary)] text-3xl lg:text-4xl xl:text-5xl tracking-tight"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8 } }}
              viewport={{ once: true }}
            >
              {c.heroTitle}
              <br />
              <span className="text-[var(--color-brand-primary)] block">{c.heroTitleHighlight}</span>
            </motion.h1>

            <motion.p
              className="text-lg lg:text-xl text-[var(--color-text-secondary)] mb-12 max-w-xl lg:max-w-none leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              dangerouslySetInnerHTML={{ __html: c.heroSubtitle }}
            />

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/login?redirect=/elder" className="w-full sm:w-auto">
                <BigButton size="xl" variant="primary" fullWidth>
                  {c.heroCtaElder}
                </BigButton>
              </Link>
              <Link href="/login?redirect=/caregiver" className="w-full sm:w-auto">
                <BigButton size="xl" variant="secondary" fullWidth>
                  {c.heroCtaCaregiver}
                </BigButton>
              </Link>
              <Link href="/motive" className="w-full sm:w-auto">
                <BigButton size="xl" variant="secondary" fullWidth>
                  {c.heroCtaMotive}
                </BigButton>
              </Link>
            </motion.div>

            <motion.div
              className="mt-12 flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 text-sm text-[var(--color-text-muted)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span>Offline-first, no API key needed</span>
              <span>WCAG AAA accessibility</span>
              <span>Hindi + English + Hinglish</span>
              <span>Human-in-the-loop safety</span>
              <span>Works without internet</span>
            </motion.div>
          </div>

          <div className="lg:w-1/2 flex justify-center lg:justify-end mt-8 lg:mt-0">
            <motion.div
              className="relative w-full max-w-md"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8 } }}
              viewport={{ once: true }}
            >
              <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] shadow-lg p-5 overflow-hidden">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-bg-tertiary)] flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-text-muted)]" aria-hidden="true">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-[var(--color-text-primary)] text-base">Kamla Ben</p>
                      <p className="text-[var(--color-text-muted)] text-xs">72 yrs • 3 medicines</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="relative inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--color-brand-primary-light)]/20 text-[var(--color-brand-primary)] text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]" aria-hidden="true"></span>
                      Morning
                    </span>
                  </div>
                </div>

                <div className="space-y-3" role="list" aria-label="Morning medicines">
                  {[
                    { name: 'Glycomet 500', sub: 'Metformin • Type 2 Diabetes', status: 'Taken', statusColor: 'brand-secondary' },
                    { name: 'Telma 40', sub: 'Telmisartan • Blood Pressure', status: 'Skipped', statusColor: 'brand-warning' },
                    { name: 'Ecosprin 75', sub: 'Aspirin • Heart Protection', status: 'Taken', statusColor: 'brand-secondary' },
                  ].map((med, i) => (
                    <motion.div
                      key={i}
                      className="bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[12px] p-4" role="listitem"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * i }}
                      animate={med.name === 'Telma 40' ? { scale: [1, 1.02, 1], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } } : undefined}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--color-text-primary)] text-base truncate">{med.name}</p>
                          <p className="text-[var(--color-text-muted)] text-sm">{med.sub}</p>
                        </div>
                        <span className={`flex-shrink-0 px-2 py-1 rounded-full bg-[var(--color-${med.statusColor})]/15 text-[var(--color-${med.statusColor})] text-xs font-medium`}>
                          {med.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[var(--color-text-secondary)]">08:00 AM • With breakfast</span>
                        <span className="text-[var(--color-text-muted)]">1 tablet</span>
                      </div>
                      {med.status === 'Skipped' && (
                        <div className="mt-3 flex items-center gap-2 text-xs">
                          <span className="relative inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[var(--color-brand-warning)]/15 text-[var(--color-brand-warning)] font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-warning)]" aria-hidden="true"></span>
                            In Progress
                          </span>
                          <span className="text-[var(--color-text-muted)]">Caregiver contacted doctor • Follow-up tomorrow</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--color-border-light)]">
                  <button className="w-full py-5 rounded-[12px] bg-[var(--color-brand-primary)] text-white font-medium text-base touch-target transition-colors" aria-label="Take my medicine">
                    Take My Medicine
                  </button>
                </div>
              </div>

              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-[var(--color-text-primary)]/5 rounded-full blur-2xl" aria-hidden="true" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

function ProblemSection({ lang }: { lang: Language }) {
  const c = COPY[lang];
  const barriers = [
    {
      title: c.barrier1Title,
      desc: c.barrier1Desc,
      color: 'brand-danger',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-danger)]" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      ),
    },
    {
      title: c.barrier2Title,
      desc: c.barrier2Desc,
      color: 'brand-warning',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-warning)]" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      ),
    },
    {
      title: c.barrier3Title,
      desc: c.barrier3Desc,
      color: 'brand-primary',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-primary)]" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
    {
      title: c.barrier4Title,
      desc: c.barrier4Desc,
      color: 'brand-secondary',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-brand-secondary)]" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-20 lg:py-28 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="problem-heading">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="problem-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
            {c.problemTitle}
          </h2>
          <motion.p
            className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            dangerouslySetInnerHTML={{ __html: `<strong>87% of missed doses</strong> aren’t about forgetting — they’re about barriers alarms can’t see.` }}
          />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {barriers.map((b, i) => (
            <motion.div
              key={i}
              className={`bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6 group hover:border-[var(--color-border-medium)] transition-colors duration-300 border-l-4 border-l-[var(--color-${b.color})]`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="flex items-start gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-[10px] bg-[var(--color-${b.color})]/10 flex items-center justify-center`} aria-hidden="true">
                  {b.icon}
                </div>
                <div>
                  <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-2">{b.title}</h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed" dangerouslySetInnerHTML={{ __html: b.desc }} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SolutionSection({ lang }: { lang: Language }) {
  const c = COPY[lang];
  const pillars = [
    {
      badge: 'Pillar 1',
      title: c.pillar1Title,
      desc: c.pillar1Desc,
      items: [
        { barrier: 'Forgot', action: 'Routine anchoring (chai, meals, bedtime)' },
        { barrier: 'Side Effect', action: 'Urgent doctor alert — never “stop on your own”' },
        { barrier: 'Feels Better', action: 'Education: “This keeps you well”' },
        { barrier: 'Cost / Stock', action: 'Caregiver refill alert + low-cost alternative question' },
        { barrier: 'Swallowing', action: 'Doctor question: syrup, smaller tablet, crushable?' },
        { barrier: 'Fear / Belief', action: 'Empathy + family heads-up for conversation' },
        { barrier: 'Other', action: 'Caregiver follow-up queued' },
      ],
      highlight: 'Every barrier creates a structured caregiver alert with specific action guidance',
      highlightColor: 'brand-secondary',
    },
    {
      badge: 'Pillar 2',
      title: c.pillar2Title,
      desc: c.pillar2Desc,
      items: [
        '5 plain-language lines in Hindi/English — no medical jargon',
        'Draft medicine list (status: draft) — caregiver/doctor must confirm',
        'Duplicate ingredient detection across all active + draft medicines',
        'Risky pair warnings: NSAID + anticoagulant, dual antihypertensives, etc.',
        'Pre-visit summary auto-generated for next appointment',
        'Versioned visit notes — full history preserved',
      ],
      highlight: 'Overlaps trigger automatic caregiver warnings — never silent',
      highlightColor: 'brand-primary',
    },
    {
      badge: 'Pillar 3',
      title: c.pillar3Title,
      desc: c.pillar3Desc,
      items: [
        { occasion: 'Ekadashi', guidance: 'Bi-weekly, grain-free' },
        { occasion: 'Navratri', guidance: '9 days, varied restrictions' },
        { occasion: 'Roza / Ramadan', guidance: 'Dawn to dusk, daily for 30 days' },
        { occasion: 'Paryushan', guidance: '8-10 days, Jain tradition' },
        { occasion: 'Karva Chauth', guidance: 'Sunrise to moonrise, single day' },
        { occasion: 'Custom', guidance: 'Any date, any rule set' },
      ],
      highlight: 'High-risk meds (insulin, anticoagulants, BP) always → “Ask your doctor”',
      highlightColor: 'brand-warning',
    },
  ];

  return (
    <section className="py-20 lg:py-28 px-4" aria-labelledby="solution-heading">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="solution-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
            {c.solutionTitle}
          </h2>
          <motion.p
            className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {c.solutionIntro}
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="mb-4">
                <span className={`px-3 py-1 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] text-sm font-medium`}>
                  {p.badge}
                </span>
              </div>
              <h3 className="font-medium text-[var(--color-text-primary)] text-2xl mb-4">{p.title}</h3>
              <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">{p.desc}</p>
              <ul className="space-y-3 mb-6" role="list">
                {p.items.map((item, j) => {
                  const isBarrier = typeof item === 'object' && item !== null && 'barrier' in item;
                  const isOccasion = typeof item === 'object' && item !== null && 'occasion' in item;
                  const barrierItem = item as { barrier: string; action: string };
                  const occasionItem = item as { occasion: string; guidance: string };
                  const label = isBarrier ? barrierItem.barrier : isOccasion ? occasionItem.occasion : (item as string);
                  const action = isBarrier ? `→ ${barrierItem.action}` : isOccasion ? `— ${occasionItem.guidance}` : '';
                  return (
                    <li key={j} className="flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] flex items-center justify-center text-xs font-mono font-medium tabular-nums`}>
                        {j + 1}
                      </span>
                      <div>
                        <span className="font-medium text-[var(--color-text-primary)]">{label}</span>
                        <span className="text-[var(--color-text-muted)] ml-2">{action}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className={`p-3 bg-[var(--color-${p.highlightColor})]/10 border border-[var(--color-${p.highlightColor})]/20 rounded-[10px]`}>
                <p className={`text-sm text-[var(--color-${p.highlightColor})] font-medium`} dangerouslySetInnerHTML={{ __html: `✓ ${p.highlight}` }} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="mt-16 p-8 bg-[var(--color-bg-secondary)] border border-[var(--color-border-light)] rounded-[16px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="font-medium text-[var(--color-text-primary)] text-2xl text-center mb-8">
            {c.loopTitle}
          </h3>
          <motion.div
            className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {/* Connecting lines between steps */}
            {c.loopSteps.slice(0, 4).map((_, i) => (
              <motion.div
                key={`line-${i}`}
                className="absolute top-[42px] left-1/2 w-[calc(50%-3rem)] h-1 bg-[var(--color-border-light)] lg:block hidden"
                initial={{ width: 0 }}
                whileInView={{ width: 'calc(50% - 3rem)', transition: { duration: 0.6, delay: 0.1 * i } }}
                aria-hidden="true"
              />
            ))}
            {c.loopSteps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-3 flex-1 text-center relative z-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] flex items-center justify-center relative" aria-hidden="true">
                  <span className="text-sm font-medium text-[var(--color-brand-primary)]">{i + 1}</span>
                </div>
                <div className="font-medium text-[var(--color-text-primary)] text-base">{step.label}</div>
                <div className="text-xs text-[var(--color-text-muted)] max-w-xs">{step.detail}</div>
              </motion.div>
            ))}
          </motion.div>
          <motion.p
            className="text-center text-[var(--color-text-secondary)] mt-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            dangerouslySetInnerHTML={{ __html: `<strong>${c.loopSubtitle.split('.')[0]}</strong>. ${c.loopSubtitle.split('.').slice(1).join('.')}` }}
          />
        </motion.div>
      </div>
    </section>
  );
}

function AccessibilitySection({ lang }: { lang: Language }) {
  const c = COPY[lang];
  const categories = [
    {
      title: 'Vision',
      items: [
        '20px minimum body text (not 14px)',
        'A / A+ / A++ text size toggle (1x / 1.25x / 1.5x)',
        'High contrast mode (WCAG AAA compliant)',
        'Read-aloud (speechSynthesis) on every screen',
        'Instrument Sans + Newsreader for readability',
      ],
    },
    {
      title: 'Motor & Cognitive',
      items: [
        '64px minimum tap targets (not 44px)',
        'No swipe, hover, or drag-only actions',
        'Single column, one task per screen',
        'Icon + label on every control',
        'Undo toast for every action (5s window)',
      ],
    },
    {
      title: 'Language & Voice',
      items: [
        'Hindi (Devanagari) + English + Hinglish',
        'Voice input via Web Speech API',
        '7 tap cards as voice fallback',
        'Mixed script understood (khaana, dawai, chai)',
        'Language persists across sessions',
      ],
    },
    {
      title: 'Safety & Reliability',
      items: [
        'AI never changes doses or schedules',
        'All AI outputs are drafts requiring confirmation',
        'Works offline (deterministic fallbacks)',
        'Rate limited (20/min) with clear headers',
        'Input sanitization on every API route',
      ],
    },
  ];

  return (
    <section className="py-20 lg:py-28 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="a11y-heading">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          className="text-center lg:text-left max-w-2xl mx-auto lg:mx-0 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="a11y-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
            {c.a11yTitle}
          </h2>
          <motion.p
            className="text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            dangerouslySetInnerHTML={{ __html: c.a11yIntro }}
          />
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <h3 className="font-medium text-[var(--color-text-primary)] text-xl mb-4">{cat.title}</h3>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                {cat.items.map((li, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="flex-shrink-0 text-[var(--color-brand-primary)]" aria-hidden="true">✓</span>
                    <span>{li}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CtaSection({ lang }: { lang: Language }) {
  const c = COPY[lang];
  return (
    <section className="py-20 lg:py-28 px-4 bg-[var(--color-bg-secondary)]" aria-labelledby="demo-heading">
      <div className="container mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 id="demo-heading" className="font-display font-medium leading-[1.15] mb-6 text-[var(--color-text-primary)] text-3xl lg:text-4xl">
            Try the Adaptics Demo
          </h2>
          <motion.p
            className="text-[var(--color-text-secondary)] mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Pre-seeded with fictional data: Kamla Ben (72), her son Rahul (caregiver), and Dr. Mehta.
            All flows work end-to-end without any setup.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-4 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-5 text-left">
            <p className="font-medium text-[var(--color-text-primary)] text-base">Elder View</p>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">/elder — 3 big buttons + dose preview</p>
          </div>
          <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border-light)] rounded-[16px] p-5 text-left">
            <p className="font-medium text-[var(--color-text-primary)] text-base">Caregiver View</p>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">/caregiver — Dashboard with resolution timeline</p>
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Link href="/login?redirect=/elder" className="w-full sm:w-auto">
            <BigButton size="xl" variant="primary" fullWidth>
              Open Elder Demo
            </BigButton>
          </Link>
          <Link href="/login?redirect=/caregiver" className="w-full sm:w-auto">
            <BigButton size="xl" variant="secondary" fullWidth>
              Open Caregiver Dashboard
            </BigButton>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function Footer({ lang }: { lang: Language }) {
  const c = COPY[lang];
  return (
    <footer className="py-12 px-4 bg-[var(--color-bg-secondary)] border-t border-[var(--color-border-light)]" role="contentinfo">
      <div className="container mx-auto max-w-4xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-medium text-[var(--color-text-primary)] text-base mb-4">Sarthi Adaptics</h3>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
              {c.footerTagline} Built for the Adaptics Open Innovation Hackathon.
              Not a medical device. Always consult your doctor.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-[var(--color-text-primary)] text-base mb-4">Three Pillars</h3>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li>Kyun Chhoda? — Barrier Identification</li>
              <li>Doctor Ki Baat — Memory Bridge</li>
              <li>Vrat Planner — Fasting Guidance</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-[var(--color-text-primary)] text-base mb-4">Links</h3>
            <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <li><a href="https://github.com/rudrakhairnar16-bit/sarthi-adaptics" className="hover:underline" target="_blank" rel="noopener">GitHub Repository</a></li>
              <li><a href="/api/health" className="hover:underline">Health Check</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-[var(--color-border-light)] text-center text-sm text-[var(--color-text-muted)]">
          <p>© 2025 Sarthi Adaptics. Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4.</p>
          <p className="mt-1">{c.footerDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                         */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const [lang, setLang] = useState<Language>('en');

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--color-brand-primary)] text-white rounded-lg"
      >
        Skip to main content
      </a>

      <nav aria-label="Primary" className="border-b border-[var(--color-border-light)] bg-[var(--color-bg-primary)] px-4 py-3 sticky top-0 z-40">
        <div className="container mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[var(--color-text-primary)]">
            <span className="w-8 h-8 rounded-full bg-[var(--color-brand-primary)] flex items-center justify-center text-[var(--color-text-primary-on-brand)] text-lg font-bold">
              S
            </span>
            Sarthi Adaptics
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline px-3 py-1 rounded-lg border border-[var(--color-border-light)] transition-colors"
              aria-pressed={lang === 'hi'}
            >
              {lang === 'en' ? 'हिंदी' : 'English'}
            </button>
            <Link href="/login?redirect=/caregiver" className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline">
              Caregiver Dashboard
            </Link>
            <Link href="/login?switch=1" className="px-4 py-2 rounded-lg bg-[var(--color-brand-primary)] text-white hover:opacity-90 transition-opacity touch-target">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      <main id="main-content" className="flex-1">
        <Hero lang={lang} />
        <ProblemSection lang={lang} />
        <SolutionSection lang={lang} />
        <AccessibilitySection lang={lang} />
        <CtaSection lang={lang} />
        <Footer lang={lang} />
      </main>
    </div>
  );
}
