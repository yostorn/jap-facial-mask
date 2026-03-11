import { useState, useEffect, useRef } from 'react'
import heroImage from './assets/hero-mask.png'
import testimonialsImage from './assets/testimonials.png'

// ─── Shopee Link ─────────────────────────────────────────────────────────────
const SHOPEE_URL = 'https://shopee.co.th/'

// ─── useScrollReveal hook ─────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

// ─── Reveal wrapper ───────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'สินค้า', href: '#features' },
    { label: 'รีวิว', href: '#testimonials' },
    { label: 'คำถาม', href: '#faq' },
  ]

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal-900/95 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <span className="text-2xl">🌸</span>
          <div>
            <span className="font-serif text-xl text-cream-100 tracking-wide">SAKURA</span>
            <span className="font-serif text-xl text-gold-400 tracking-wide"> GLOW</span>
            <div className="text-[9px] tracking-[0.35em] text-gold-500/70 font-sans uppercase mt-[-2px]">
              Japanese Skin Ritual
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-cream-200/70 hover:text-gold-400 transition-colors duration-200 tracking-wide"
            >
              {l.label}
            </a>
          ))}
          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs py-2.5 px-6"
            id="nav-cta"
          >
            🛒 สั่งซื้อที่ Shopee
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-cream-200 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="mobile-menu-toggle"
        >
          <div className={`w-5 h-0.5 bg-current mb-1.5 transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <div className={`w-5 h-0.5 bg-current mb-1.5 transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
          <div className={`w-5 h-0.5 bg-current transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-64' : 'max-h-0'}`}>
        <div className="bg-charcoal-900/98 backdrop-blur-md px-6 pb-6 space-y-4 border-t border-white/[0.06]">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="block text-cream-200/70 hover:text-gold-400 py-2 border-b border-white/[0.04]"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs py-3 justify-center mt-2"
            id="nav-cta-mobile"
          >
            🛒 สั่งซื้อที่ Shopee
          </a>
        </div>
      </div>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background gradient layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal-950 via-charcoal-900 to-[#1a1510]" />

      {/* Decorative orbs */}
      <div className="orb w-96 h-96 bg-gold-500 top-20 -left-32" />
      <div className="orb w-80 h-80 bg-sakura-300 bottom-10 right-10" />
      <div className="orb w-64 h-64 bg-gold-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Japanese pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a96e' fill-opacity='1'%3E%3Cpath d='M30 0l5 10H25L30 0zm0 60l-5-10h10L30 60zM0 30l10-5v10L0 30zm60 0l-10 5V25l10 5z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left copy */}
          <div className="space-y-8">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="section-label">✦ นำเข้าจากญี่ปุ่นโดยตรง</span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="heading-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] font-bold">
                ผิวกระจ่างใส
                <br />
                <span className="shimmer-text">ระดับ Premium</span>
                <br />
                <span className="text-cream-200/80 font-light italic text-3xl sm:text-4xl lg:text-5xl">
                  จากญี่ปุ่น
                </span>
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-cream-200/60 text-lg leading-relaxed max-w-md font-light">
                มาส์กหน้าสูตรพิเศษจาก <span className="text-gold-400 font-normal">ซากุระและยูซุ</span> ผสานภูมิปัญญาดูแลผิวญี่ปุ่นโบราณ
                บำรุงล้ำลึก ให้ผิวฉ่ำขาวอิ่มน้ำภายในคืนเดียว
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={SHOPEE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  id="hero-cta-primary"
                >
                  🛒 เข้าไปสั่งซื้อสินค้าที่ Shopee
                </a>
                <a href="#features" className="btn-secondary">
                  ดูรายละเอียด ↓
                </a>
              </div>
              <p className="text-xs text-cream-200/30 mt-3 pl-1">
                ✓ จัดส่งฟรี &nbsp;✓ ของแท้ 100% &nbsp;✓ คืนสินค้าได้ภายใน 15 วัน
              </p>
            </Reveal>

            {/* Stats row */}
            <Reveal delay={400}>
              <div className="flex gap-8 pt-4 border-t border-white/[0.06]">
                {[
                  { num: '50,000+', label: 'ลูกค้าพอใจ' },
                  { num: '4.9★', label: 'คะแนนรีวิว' },
                  { num: 'ญี่ปุ่น', label: 'นำเข้าตรง' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-serif text-2xl text-gold-400 font-semibold">{s.num}</div>
                    <div className="text-xs text-cream-200/40 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right image */}
          <Reveal delay={200} className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold-500/20 to-sakura-300/10 blur-2xl scale-105" />
              <div className="relative rounded-3xl overflow-hidden border border-gold-500/10 shadow-2xl shadow-charcoal-950/80 animate-float">
                <img
                  src={heroImage}
                  alt="Sakura Glow มาส์กหน้าจากญี่ปุ่น"
                  className="w-full max-w-sm lg:max-w-md xl:max-w-lg object-cover"
                />
                {/* Badge overlay */}
                <div className="absolute top-5 right-5 bg-gold-500/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-charcoal-900 text-xs font-bold tracking-wide">
                  🇯🇵 Made in Japan
                </div>
              </div>

              {/* Floating info card */}
              <div className="absolute -bottom-6 -left-6 bg-charcoal-900/90 backdrop-blur-md border border-gold-500/20 rounded-2xl px-5 py-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gold-500/20 rounded-full flex items-center justify-center text-xl">🌸</div>
                  <div>
                    <div className="text-xs text-cream-200/50">ส่วนผสมหลัก</div>
                    <div className="text-sm text-cream-100 font-medium">Sakura + Yuzu Extract</div>
                    <div className="text-xs text-gold-400">ออร์แกนิค 95%</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── SOCIAL PROOF ─────────────────────────────────────────────────────────────
function SocialProof() {
  const logos = [
    { name: 'Vogue Thailand', emoji: '💎' },
    { name: 'Elle Beauty', emoji: '⭐' },
    { name: 'Allure Magazine', emoji: '🌟' },
    { name: 'Beauty Hunter TH', emoji: '🔬' },
    { name: 'iBeat Thailand', emoji: '📱' },
    { name: 'Cosme Japan', emoji: '🇯🇵' },
  ]

  return (
    <section className="relative py-14 border-y border-white/[0.05]">
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-charcoal-900/60 to-charcoal-950" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="text-center mb-8">
          <p className="section-label">เป็นที่ยอมรับโดย</p>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
            {logos.map((logo, i) => (
              <div
                key={logo.name}
                className="flex items-center gap-2 px-6 py-3 border border-white/[0.06] rounded-full bg-white/[0.02] hover:border-gold-500/30 hover:bg-gold-500/5 transition-all duration-300 cursor-default group"
              >
                <span className="text-lg">{logo.emoji}</span>
                <span className="text-sm text-cream-200/50 group-hover:text-cream-200/80 transition-colors font-medium tracking-wide">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── FEATURES ─────────────────────────────────────────────────────────────────
function Features() {
  const features = [
    {
      icon: '🌸',
      title: 'สูตรซากุระบริสุทธิ์',
      desc: 'สกัดจากดอกซากุระญี่ปุ่นแท้ ช่วยลดรอยหมอง คืนความกระจ่างใสให้ผิวอย่างไม่น่าเชื่อ',
    },
    {
      icon: '💧',
      title: 'Hyaluronic Acid 3D',
      desc: 'เทคโนโลยีมอยส์เจอไรเซอร์ 3 ระดับจากญี่ปุ่น บำรุงลึกถึงชั้นผิว ความชุ่มน้ำยาวนาน 72 ชั่วโมง',
    },
    {
      icon: '✨',
      title: 'เห็นผลใน 1 คืน',
      desc: 'โฟลิโอเล่บางพิเศษสไตล์ญี่ปุ่น ให้เซรั่มสัมผัสผิวอย่างเต็มที่ เปลี่ยนผิวได้จริงภายในคืนเดียว',
    },
    {
      icon: '🌿',
      title: 'ออร์แกนิค 95%',
      desc: 'ปราศจากพาราเบน แอลกอฮอล์ และสีสังเคราะห์ ปลอดภัยแม้สำหรับผิวแพ้ง่ายและผิวบอบบาง',
    },
    {
      icon: '🔬',
      title: 'ผ่านการทดสอบผิวแพทย์',
      desc: 'ได้รับการรับรองจากผิวแพทย์ชาวญี่ปุ่น Dermatologist-tested ปลอดภัย 100% มีเอกสารรับรอง',
    },
    {
      icon: '🇯🇵',
      title: 'นำเข้าตรงจากญี่ปุ่น',
      desc: 'สินค้าแท้ นำเข้าตรงจากโรงงานญี่ปุ่น พร้อม Certificate of Authenticity ทุกกล่อง',
    },
  ]

  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950 to-charcoal-900" />
      <div className="orb w-72 h-72 bg-gold-600 top-10 right-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="text-center mb-16">
          <p className="section-label mb-4">ทำไมถึงต้องเลือก Sakura Glow</p>
          <h2 className="heading-serif text-3xl md:text-4xl lg:text-5xl font-bold">
            สิ่งที่คุณจะได้รับ
          </h2>
          <div className="gold-divider" />
          <p className="text-cream-200/50 max-w-xl mx-auto leading-relaxed">
            ทุกแผ่นมาส์กถูกคัดสรรมาเพื่อผิวคนเอเชียโดยเฉพาะ
            ด้วยเทคโนโลยีสกินแคร์จากญี่ปุ่นที่ล้ำสมัยที่สุด
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="card-glass p-7 h-full group">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-2xl mb-5 group-hover:bg-gold-500/20 transition-colors duration-300">
                  {f.icon}
                </div>
                <h3 className="font-serif text-lg text-cream-100 font-semibold mb-3">
                  {f.title}
                </h3>
                <p className="text-cream-200/50 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  // Using thirds of the generated testimonials image
  const testimonials = [
    {
      quote:
        'ใช้มาส์กนี้ครั้งแรกก็ประทับใจมากเลยค่ะ ผิวชุ่มชื้นมาก กว่าที่เคยลองมาทุกเจ้า แถมกลิ่นซากุระหอมละมุน ตื่นเช้ามาผิวเด้งฉ่ำสุดๆ จะสั่งซ้ำแน่นอนค่ะ',
      name: 'คุณแพรวพรรณ วิจิตรสิน',
      title: 'ผู้บริหาร อายุ 38 ปี • กรุงเทพฯ',
      stars: 5,
      imgStyle: { objectPosition: '0% center' },
    },
    {
      quote:
        'เป็นบิวตี้บล็อกเกอร์มา 7 ปี ยังไม่เคยเจอมาส์กแผ่นไหนให้ผลเร็วขนาดนี้ แค่ 20 นาที ผิวหน้าสว่างจนแฟนทักว่า "ทำอะไรหน้านั้น" ต้องรีวิวให้ฟอลโลเวอร์รู้ด้วยแน่ๆ',
      name: 'คุณมินตรา โสภณ',
      title: 'Beauty Blogger • เชียงใหม่',
      stars: 5,
      imgStyle: { objectPosition: '50% center' },
    },
    {
      quote:
        'ผิวแพ้ง่ายมากค่ะ เคยลองมาส์กหลายเจ้าแล้วแดงทุกที แต่ Sakura Glow ไม่แพ้เลย สัมผัสผิวนุ่มมาก ตอนนี้ใช้เป็นประจำสัปดาห์ละ 3 ครั้ง ผิวดีขึ้นชัดเจนมาก',
      name: 'คุณสุภาพร ทวีสุข',
      title: 'นักวิทยาศาสตร์ อายุ 42 ปี • ขอนแก่น',
      stars: 5,
      imgStyle: { objectPosition: '100% center' },
    },
  ]

  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900 via-[#1a1610] to-charcoal-900" />
      <div className="orb w-80 h-80 bg-sakura-200 bottom-0 left-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="text-center mb-16">
          <p className="section-label mb-4">เสียงจากลูกค้าจริง</p>
          <h2 className="heading-serif text-3xl md:text-4xl lg:text-5xl font-bold">
            ผลลัพธ์ที่ลูกค้าสัมผัสได้
          </h2>
          <div className="gold-divider" />
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <div className="card-glass p-8 h-full flex flex-col relative overflow-hidden">
                {/* Quote mark */}
                <div className="absolute top-4 right-6 text-8xl text-gold-500/8 font-serif leading-none select-none">
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <span key={j} className="text-gold-400 text-sm">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-cream-200/70 text-sm leading-relaxed flex-1 italic">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 mt-6 pt-5 border-t border-white/[0.06]">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-500/20 flex-shrink-0">
                    <img
                      src={testimonialsImage}
                      alt={t.name}
                      className="w-[300%] h-full object-cover"
                      style={t.imgStyle}
                    />
                  </div>
                  <div>
                    <div className="text-sm text-cream-100 font-medium">{t.name}</div>
                    <div className="text-xs text-cream-200/40 mt-0.5">{t.title}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  const faqs = [
    {
      q: 'มาส์กนี้เหมาะกับผิวประเภทไหนบ้างคะ?',
      a: 'Sakura Glow เหมาะกับทุกสภาพผิว ไม่ว่าจะเป็นผิวมัน ผิวแห้ง ผิวผสม หรือผิวแพ้ง่าย สูตรพิเศษปราศจากส่วนผสมที่ก่อให้เกิดการระคายเคือง ผ่านการทดสอบทางผิวหนังจากผิวแพทย์ญี่ปุ่นแล้ว',
    },
    {
      q: 'ควรใช้มาส์กบ่อยแค่ไหนถึงจะได้ผลดีที่สุด?',
      a: 'แนะนำให้ใช้ 2-3 ครั้งต่อสัปดาห์เพื่อผลลัพธ์ที่ดีที่สุด สำหรับช่วงแรกอาจเริ่มที่ 3-4 ครั้งต่อสัปดาห์เพื่อให้ผิวปรับตัว จากนั้นลดเป็น 2 ครั้งต่อสัปดาห์เพื่อบำรุงรักษา',
    },
    {
      q: 'สินค้าของแท้หรือเปล่าคะ นำเข้าจากที่ไหน?',
      a: 'รับรองของแท้ 100% นำเข้าโดยตรงจากโรงงานในโอซาก้า ประเทศญี่ปุ่น ทุกกล่องมี Certificate of Authenticity พร้อม QR Code สำหรับตรวจสอบสินค้า',
    },
    {
      q: 'จัดส่งเมื่อไหร่ และใช้เวลานานแค่ไหนถึงจะได้รับสินค้า?',
      a: 'คำสั่งซื้อที่เข้ามาก่อน 14:00 น. จะจัดส่งในวันเดียวกัน ระยะเวลาจัดส่งภายในกรุงเทพ 1-2 วัน ต่างจังหวัด 2-3 วันทำการ สินค้าจัดส่งฟรีทั่วประเทศ',
    },
    {
      q: 'ถ้าซื้อไปแล้วไม่พอใจ สามารถคืนสินค้าได้ไหม?',
      a: 'คืนสินค้าได้ภายใน 15 วันหลังได้รับสินค้า หากสินค้ายังอยู่ในสภาพสมบูรณ์ ยังไม่เปิดใช้ ทางร้านจะคืนเงินเต็มจำนวนหรือเปลี่ยนสินค้าให้ตามที่ลูกค้าต้องการ',
    },
    {
      q: 'มีโปรโมชั่นสำหรับการสั่งซื้อจำนวนมากไหมคะ?',
      a: 'มีค่ะ ซื้อ 3 กล่องขึ้นไป ลดทันที 15% และซื้อ 6 กล่องขึ้นไป ลดทันที 25% พร้อมของแถมพิเศษ นอกจากนี้ยังมีโปรโมชั่นพิเศษบน Shopee อีกด้วย อย่าพลาด!',
    },
  ]

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="absolute inset-0 bg-charcoal-950" />

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <Reveal className="text-center mb-14">
          <p className="section-label mb-4">คำถามที่พบบ่อย</p>
          <h2 className="heading-serif text-3xl md:text-4xl lg:text-5xl font-bold">
            มีข้อสงสัยเพิ่มเติม?
          </h2>
          <div className="gold-divider" />
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 60}>
              <div
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIdx === i
                    ? 'border-gold-500/30 bg-gold-500/5'
                    : 'border-white/[0.07] bg-white/[0.02] hover:border-white/[0.12]'
                }`}
              >
                <button
                  id={`faq-${i}`}
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left group"
                >
                  <span className="text-cream-100/90 font-medium pr-4 text-sm md:text-base leading-snug">
                    {faq.q}
                  </span>
                  <span
                    className={`text-gold-400 text-xl flex-shrink-0 transition-transform duration-300 ${
                      openIdx === i ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <div className={`accordion-content ${openIdx === i ? 'open' : ''}`}>
                  <p className="px-6 pb-5 text-cream-200/55 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── BOTTOM CTA ───────────────────────────────────────────────────────────────
function BottomCTA() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1208] via-charcoal-900 to-[#0d0b08]" />

      {/* Ornamental lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
      </div>

      <div className="orb w-[500px] h-[500px] bg-gold-600 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <span className="text-4xl mb-4 block">🌸</span>
          <p className="section-label mb-5">พร้อมเปลี่ยนแปลงผิวของคุณแล้วหรือยัง?</p>
          <h2 className="heading-serif text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            เริ่มต้นการดูแลผิว
            <br />
            <span className="shimmer-text">สไตล์ญี่ปุ่น วันนี้</span>
          </h2>
          <div className="gold-divider" />
          <p className="text-cream-200/50 max-w-lg mx-auto leading-relaxed mb-10 text-lg">
            เข้าร่วมกับลูกค้ากว่า 50,000 คน ที่เลือก Sakura Glow เป็นส่วนหนึ่งของ
            Skincare Routine ประจำวัน
          </p>

          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base px-10 py-5 shadow-xl shadow-gold-500/20"
            id="bottom-cta"
          >
            🛒 เข้าไปสั่งซื้อสินค้าที่ Shopee
          </a>
          <p className="text-xs text-cream-200/25 mt-5">
            ✓ จัดส่งฟรีทั่วไทย &nbsp;✓ ของแท้ 100% &nbsp;✓ รับประกันคืนสินค้า 15 วัน
          </p>
        </Reveal>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const links = {
    สินค้า: ['มาส์กซากุระ', 'มาส์กยูซุ', 'มาส์กชาเขียว', 'ชุด Gift Set'],
    ข้อมูล: ['เกี่ยวกับเรา', 'วิธีใช้สินค้า', 'ส่วนผสม', 'บล็อก'],
    บริการ: ['ติดต่อเรา', 'นโยบายคืนสินค้า', 'วิธีสั่งซื้อ', 'ติดตามพัสดุ'],
  }

  const socials = [
    { label: 'Facebook', icon: 'f', href: '#' },
    { label: 'Instagram', icon: '◉', href: '#' },
    { label: 'TikTok', icon: '♪', href: '#' },
    { label: 'Line OA', icon: '◆', href: '#' },
  ]

  return (
    <footer className="relative border-t border-white/[0.06] bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">🌸</span>
              <div>
                <span className="font-serif text-xl text-cream-100">SAKURA</span>
                <span className="font-serif text-xl text-gold-400"> GLOW</span>
              </div>
            </div>
            <p className="text-cream-200/40 text-sm leading-relaxed max-w-xs mb-6">
              มาส์กหน้าพรีเมียมจากญี่ปุ่น ผสานเทคโนโลยีสกินแคร์ที่ล้ำสมัย
              กับความงามจากธรรมชาติ เพื่อผิวที่เปลี่ยนแปลงได้จริง
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 border border-white/[0.1] rounded-full flex items-center justify-center text-cream-200/40 hover:border-gold-500/40 hover:text-gold-400 transition-all duration-200 text-sm"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <h4 className="text-xs tracking-[0.25em] uppercase text-gold-500/80 font-medium mb-4">
                {heading}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-cream-200/40 hover:text-cream-200/80 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream-200/25">
            © 2026 Sakura Glow Thailand. สงวนลิขสิทธิ์ทุกประการ.
          </p>
          <div className="flex items-center gap-2 text-xs text-cream-200/25">
            <span>นโยบายความเป็นส่วนตัว</span>
            <span>·</span>
            <span>เงื่อนไขการใช้งาน</span>
            <span>·</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-charcoal-950 text-cream-100">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <Testimonials />
        <FAQ />
        <BottomCTA />
      </main>
      <Footer />
    </div>
  )
}
