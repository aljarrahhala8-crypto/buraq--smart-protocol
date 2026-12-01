import Link from 'next/link';

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={diagonal ? 'icon diagonal' : 'icon'} fill="none">
    {diagonal ? <path d="M7 17 17 7M7 7h10v10" /> : <path d="M19 12H5m0 0 7 7m-7-7 7-7" />}
  </svg>
);

const Star = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="star-icon" fill="none">
    <path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Z" />
  </svg>
);

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="#home" className={`brand ${light ? 'brand-light' : ''}`} aria-label="البُراق - الرئيسية">
      <span className="brand-mark"><span>ب</span></span>
      <span className="brand-word">البُراق<span className="brand-dot">.</span><small>SMART PROTOCOL</small></span>
    </Link>
  );
}

const events = [
  { tag: 'موسيقى', title: 'ليلة على إيقاع الحياة', place: 'الرياض · مسرح العُلا', date: '٢٤ أكتوبر', price: '١٨٠', color: 'event-purple', symbol: '♪' },
  { tag: 'ثقافة', title: 'حكاية فنّ… وحضارة', place: 'جدة · حي جميل', date: '٢٧ أكتوبر', price: '٩٥', color: 'event-sand', symbol: '✳' },
  { tag: 'مغامرة', title: 'فوق قمم السحاب', place: 'أبها · جبل السودة', date: '٠٢ نوفمبر', price: '٢٤٠', color: 'event-green', symbol: '↗' },
];

export default function Home() {
  return (
    <main id="home">
      <header className="site-header">
        <div className="header-inner container">
          <Brand />
          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            <Link href="#experiences">اكتشف التجارب</Link>
            <Link href="#how">كيف يعمل؟</Link>
            <Link href="#about">عن البُراق</Link>
          </nav>
          <div className="header-actions">
            <Link className="login-link" href="#contact">تسجيل الدخول</Link>
            <Link className="button button-dark header-cta" href="#experiences">ابدأ رحلتك <Arrow /></Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-grid container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> تجارب تستحق أن تُعاش</div>
            <h1>موعدك مع<br /><span>الاستثنائي.</span></h1>
            <p className="hero-description">من أول فكرة… إلى لحظة الوصول. البُراق يقرّبك من تجاربك المفضلة، بحجز أذكى ورحلة أسهل.</p>
            <div className="hero-buttons">
              <Link className="button button-gold" href="#experiences">اكتشف التجارب <Arrow /></Link>
              <Link className="text-link" href="#how">كيف يعمل البُراق؟ <span>←</span></Link>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true"><span>م</span><span>ن</span><span>ر</span><span>+</span></div>
              <div><div className="proof-stars">★★★★★ <b>٤٫٩</b></div><p>تجارب صنعت ذكريات أجمل</p></div>
            </div>
          </div>
          <div className="hero-art" aria-label="تصميم فني تجريدي مستوحى من الحركة والسفر">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="art-sun" />
            <div className="art-ribbon ribbon-back" />
            <div className="art-ribbon ribbon-front" />
            <div className="art-label label-top"><span className="live-dot" /> رحلتك تبدأ الآن</div>
            <div className="art-label label-bottom"><span className="label-icon">✦</span><div><b>البُراق يوصّلك</b><small>لتجربتك القادمة</small></div></div>
            <div className="art-caption">اصنع لحظتك<br />على طريقتك<span>.</span></div>
            <div className="art-index">٠١ <i /> ٠٣</div>
          </div>
        </div>
        <div className="hero-footer container"><span>تجارب مختارة بعناية</span><span className="footer-line" /><span>من المكان… إلى الذكرى</span><span className="footer-scroll">اكتشف المزيد ↓</span></div>
      </section>

      <section className="trust-strip" aria-label="مميزات البُراق">
        <div className="container trust-inner"><div><span className="trust-icon">✳</span> حجز سريع وآمن</div><div><span className="trust-icon">◇</span> تذاكر رقمية فورية</div><div><span className="trust-icon">↗</span> تجارب من حولك</div><div><span className="trust-icon">♡</span> لحظات لا تُنسى</div></div>
      </section>

      <section className="experiences section-pad" id="experiences">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> اختيارات البُراق</div><h2>وش ودّك <span>تعيش؟</span></h2></div>
            <Link className="text-link all-link" href="#contact">كل التجارب <Arrow /></Link>
          </div>
          <div className="events-grid">
            {events.map((event, index) => (
              <article className="event-card" key={event.title}>
                <div className={`event-art ${event.color}`}>
                  <span className="event-number">٠{index + ١}</span><span className="event-symbol">{event.symbol}</span>
                  <span className="event-tag">{event.tag}</span>
                  <span className="event-art-caption">عِشها<br />بكاملها.</span>
                  <span className="event-art-ring" />
                </div>
                <div className="event-info"><div className="event-date">{event.date}</div><h3>{event.title}</h3><div className="event-meta"><span>{event.place}</span><span>يبدأ من <b>{event.price} ر.س</b></span></div><Link href="#contact" className="event-link" aria-label={`اكتشف ${event.title}`}><Arrow diagonal /></Link></div>
              </article>
            ))}
          </div>
          <div className="browse-row"><span>عالم كامل من التجارب بانتظارك</span><Link href="#contact">استكشف جميع الفعاليات <Arrow /></Link></div>
        </div>
      </section>

      <section className="manifesto" id="about">
        <div className="container manifesto-inner"><div className="manifesto-stamp"><Star /><span>البُراق<br />للتجارب</span></div><div className="manifesto-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> مو مجرد تذكرة</div><h2>كل لحظة حلوة<br />تستاهل <em>بداية أسهل.</em></h2><p>نؤمن أن أجمل الذكريات تبدأ بخطوة بسيطة. جمعنا لك تجارب تستحق وقتك، وخليّنا الوصول لها أسرع، أذكى، وأقرب مما تتخيل.</p><Link className="text-link text-link-light" href="#how">قصتنا ورؤيتنا <Arrow /></Link></div><div className="manifesto-decoration"><span>BURAAQ</span><div className="deco-orbit" /></div></div>
      </section>

      <section className="how section-pad" id="how">
        <div className="container">
          <div className="section-heading how-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> خطوتك الجاية</div><h2>من هنا… تبدأ <span>الحكاية.</span></h2></div><p>ثلاث خطوات بسيطة تفصلك عن تجربة جديدة وذكرى تعيش معك.</p></div>
          <div className="steps-grid"><article className="step"><span className="step-index">١</span><div className="step-icon">⌕</div><h3>اكتشف</h3><p>تصفّح تجارب منتقاة تناسب ذوقك ومزاجك.</p><span className="step-line" /></article><article className="step"><span className="step-index">٢</span><div className="step-icon">▣</div><h3>احجز</h3><p>اختر موعدك وأكمل حجزك بكل سهولة وأمان.</p><span className="step-line" /></article><article className="step"><span className="step-index">٣</span><div className="step-icon">✦</div><h3>عِش اللحظة</h3><p>تذكرتك توصلك فورًا… والباقي يصير ذكرى.</p><span className="step-line" /></article></div>
        </div>
      </section>

      <section className="closing-cta" id="contact"><div className="container closing-inner"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> مكانك جاهز</div><h2>اللحظة الحلوة<br /><span>تبدأ بخطوة.</span></h2></div><Link className="button button-gold" href="#experiences">يلا نبدأ <Arrow /></Link><span className="closing-star">✳</span></div></section>

      <footer className="site-footer"><div className="container footer-main"><Brand light /><p>من أول فكرة… إلى أجمل ذكرى.<br />خلّ البُراق يوصّلك.</p><nav aria-label="روابط التذييل"><Link href="#about">عن البُراق</Link><Link href="#experiences">التجارب</Link><Link href="#contact">تواصل معنا</Link><Link href="#how">الأسئلة الشائعة</Link></nav><div className="socials"><Link href="#contact" aria-label="إنستغرام">ig</Link><Link href="#contact" aria-label="إكس">X</Link><Link href="#contact" aria-label="سناب شات">sc</Link></div></div><div className="container footer-bottom"><span>© ٢٠٢٦ البُراق. جميع الحقوق محفوظة.</span><span>صُنع لتعيش أكثر <b>✳</b></span></div></footer>
    </main>
  );
}
