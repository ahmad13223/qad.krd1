import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-pages'
import { translations, type Language, isRTL, getDirection, getLangName } from './data/translations'
import { episodes, getLatestEpisode, getAllThemes, getAllSeasons } from './data/episodes'
import { guests, getGuestById } from './data/guests'
import { socialLinks } from './data/socials'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic())

// Brand tokens
const brand = {
  colors: {
    charcoal: '#26211E',
    beige: '#E4E1D6',
    warmGray: '#A4A199',
    secondaryGray: '#5F5B55',
    white: '#FEFEFE',
    accent: '#3D3630'
  },
  fonts: {
    heading: "'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif",
    body: "'Noto Naskh Arabic', 'Noto Sans Arabic', sans-serif"
  }
}

// Helper to get current language
const getLang = (c: any): Language => {
  const lang = c.req.query('lang') || 'ckb'
  return ['ckb', 'ar', 'en'].includes(lang) ? lang as Language : 'ckb'
}

// Helper to format date
const formatDate = (dateStr: string, lang: Language): string => {
  const date = new Date(dateStr)
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }
  const locale = lang === 'ckb' ? 'ckb' : lang === 'ar' ? 'ar' : 'en'
  return date.toLocaleDateString(locale, options)
}

// Common head with fonts and styles
const getHead = (title: string, lang: Language, description?: string) => `
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | QAD Podcast</title>
  <meta name="description" content="${description || 'QAD Podcast - History In One Page'}">
  
  <!-- OG Tags -->
  <meta property="og:title" content="${title} | QAD Podcast">
  <meta property="og:description" content="${description || 'QAD Podcast - History In One Page'}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="/static/images/qad-logo.png">
  
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  
  <!-- Icons -->
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet">
  
  <!-- Favicon -->
  <link rel="icon" type="image/png" href="/static/images/qad-logo.png">
`

// Navigation component
const getNav = (lang: Language, t: typeof translations.ckb, currentPage: string) => `
  <nav class="nav" id="mainNav">
    <div class="nav-container">
      <a href="/?lang=${lang}" class="nav-logo">
        <img src="/static/images/qad-logo.png" alt="QAD Podcast" class="logo-img">
        <span class="logo-text">QAD</span>
      </a>
      
      <button class="nav-toggle" onclick="toggleMenu()" aria-label="Toggle menu">
        <span class="hamburger"></span>
      </button>
      
      <div class="nav-menu" id="navMenu">
        <a href="/?lang=${lang}" class="nav-link ${currentPage === 'home' ? 'active' : ''}">${t.nav.home}</a>
        <a href="/episodes?lang=${lang}" class="nav-link ${currentPage === 'episodes' ? 'active' : ''}">${t.nav.episodes}</a>
        <a href="/guests?lang=${lang}" class="nav-link ${currentPage === 'guests' ? 'active' : ''}">${t.nav.guests}</a>
        <a href="/about?lang=${lang}" class="nav-link ${currentPage === 'about' ? 'active' : ''}">${t.nav.about}</a>
        <a href="/contact?lang=${lang}" class="nav-link ${currentPage === 'contact' ? 'active' : ''}">${t.nav.contact}</a>
        
        <div class="lang-switcher">
          <button class="lang-btn" onclick="toggleLangMenu()">
            <i class="fas fa-globe"></i>
            <span>${getLangName(lang)}</span>
          </button>
          <div class="lang-dropdown" id="langDropdown">
            <a href="?lang=ckb" class="${lang === 'ckb' ? 'active' : ''}">کوردی</a>
            <a href="?lang=ar" class="${lang === 'ar' ? 'active' : ''}">العربية</a>
            <a href="?lang=en" class="${lang === 'en' ? 'active' : ''}">English</a>
          </div>
        </div>
      </div>
    </div>
  </nav>
`

// Footer component
const getFooter = (lang: Language, t: typeof translations.ckb) => `
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-main">
        <div class="footer-brand">
          <img src="/static/images/qad-logo.png" alt="QAD Podcast" class="footer-logo">
          <p class="footer-tagline">${t.hero.tagline}</p>
        </div>
        
        <div class="footer-links">
          <div class="footer-col">
            <h4>${t.nav.home}</h4>
            <a href="/?lang=${lang}">${t.nav.home}</a>
            <a href="/episodes?lang=${lang}">${t.nav.episodes}</a>
            <a href="/guests?lang=${lang}">${t.nav.guests}</a>
          </div>
          <div class="footer-col">
            <h4>${t.about.title}</h4>
            <a href="/about?lang=${lang}">${t.nav.about}</a>
            <a href="/contact?lang=${lang}">${t.nav.contact}</a>
          </div>
          <div class="footer-col">
            <h4>${t.footer.followUs}</h4>
            <div class="footer-socials">
              ${socialLinks.map(s => `
                <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label[lang]}">
                  <i class="${s.icon}"></i>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} QAD Podcast. ${t.footer.rights}.</p>
        <p>${t.footer.foundation}</p>
      </div>
    </div>
  </footer>
`

// Loading animation
const getLoader = () => `
  <div class="loader" id="loader">
    <div class="loader-vinyl">
      <div class="vinyl-outer"></div>
      <div class="vinyl-inner"></div>
      <div class="vinyl-center">
        <img src="/static/images/qad-logo.png" alt="Loading">
      </div>
    </div>
  </div>
`

// Main CSS styles
const getStyles = (lang: Language) => `
<style>
  :root {
    --charcoal: ${brand.colors.charcoal};
    --beige: ${brand.colors.beige};
    --warm-gray: ${brand.colors.warmGray};
    --secondary-gray: ${brand.colors.secondaryGray};
    --white: ${brand.colors.white};
    --accent: ${brand.colors.accent};
    --font-heading: ${brand.fonts.heading};
    --font-body: ${brand.fonts.body};
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html {
    scroll-behavior: smooth;
  }
  
  body {
    font-family: var(--font-body);
    background: var(--white);
    color: var(--charcoal);
    line-height: 1.7;
    direction: ${getDirection(lang)};
    overflow-x: hidden;
  }
  
  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-heading);
    font-weight: 700;
    line-height: 1.3;
  }
  
  h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); }
  h2 { font-size: clamp(2rem, 4vw, 3rem); }
  h3 { font-size: clamp(1.5rem, 3vw, 2rem); }
  h4 { font-size: clamp(1.25rem, 2vw, 1.5rem); }
  
  a {
    color: inherit;
    text-decoration: none;
    transition: all 0.3s ease;
  }
  
  img {
    max-width: 100%;
    height: auto;
  }
  
  /* Loader */
  .loader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    transition: opacity 0.5s ease, visibility 0.5s ease;
  }
  
  .loader.hidden {
    opacity: 0;
    visibility: hidden;
  }
  
  .loader-vinyl {
    width: 150px;
    height: 150px;
    position: relative;
    animation: spin 2s linear infinite;
  }
  
  .vinyl-outer {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: linear-gradient(135deg, #1a1715 0%, #3d3630 50%, #1a1715 100%);
    box-shadow: 0 0 40px rgba(0,0,0,0.5);
  }
  
  .vinyl-inner {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 60%;
    height: 60%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: var(--beige);
  }
  
  .vinyl-center {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 40%;
    height: 40%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .vinyl-center img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  /* Navigation */
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 1000;
    background: transparent;
    padding: 1.5rem 0;
    transition: all 0.3s ease;
  }
  
  .nav.scrolled {
    background: rgba(38, 33, 30, 0.95);
    backdrop-filter: blur(10px);
    padding: 1rem 0;
    box-shadow: 0 4px 30px rgba(0,0,0,0.1);
  }
  
  .nav-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .nav-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  
  .logo-img {
    width: 50px;
    height: 50px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }
  
  .nav-logo:hover .logo-img {
    transform: rotate(15deg);
  }
  
  .logo-text {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--beige);
  }
  
  .nav-menu {
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  
  .nav-link {
    color: var(--beige);
    font-family: var(--font-heading);
    font-weight: 500;
    font-size: 1rem;
    position: relative;
    padding: 0.5rem 0;
  }
  
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    ${isRTL(lang) ? 'right' : 'left'}: 0;
    width: 0;
    height: 2px;
    background: var(--beige);
    transition: width 0.3s ease;
  }
  
  .nav-link:hover::after,
  .nav-link.active::after {
    width: 100%;
  }
  
  .nav-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
  }
  
  .hamburger {
    display: block;
    width: 25px;
    height: 3px;
    background: var(--beige);
    position: relative;
    transition: all 0.3s ease;
  }
  
  .hamburger::before,
  .hamburger::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    background: var(--beige);
    transition: all 0.3s ease;
  }
  
  .hamburger::before { top: -8px; }
  .hamburger::after { bottom: -8px; }
  
  .lang-switcher {
    position: relative;
  }
  
  .lang-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(228, 225, 214, 0.1);
    border: 1px solid rgba(228, 225, 214, 0.3);
    color: var(--beige);
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    font-family: var(--font-body);
    font-size: 0.9rem;
    transition: all 0.3s ease;
  }
  
  .lang-btn:hover {
    background: rgba(228, 225, 214, 0.2);
  }
  
  .lang-dropdown {
    position: absolute;
    top: calc(100% + 0.5rem);
    ${isRTL(lang) ? 'left' : 'right'}: 0;
    background: var(--charcoal);
    border: 1px solid rgba(228, 225, 214, 0.2);
    border-radius: 8px;
    overflow: hidden;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s ease;
    min-width: 120px;
  }
  
  .lang-dropdown.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  
  .lang-dropdown a {
    display: block;
    padding: 0.75rem 1rem;
    color: var(--beige);
    transition: background 0.2s ease;
  }
  
  .lang-dropdown a:hover,
  .lang-dropdown a.active {
    background: rgba(228, 225, 214, 0.1);
  }
  
  /* Hero Section */
  .hero {
    min-height: 100vh;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }
  
  .hero::before {
    content: '';
    position: absolute;
    width: 800px;
    height: 800px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(228, 225, 214, 0.05) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  
  .hero-content {
    text-align: center;
    max-width: 900px;
    padding: 2rem;
    position: relative;
    z-index: 1;
  }
  
  .hero-logo {
    width: 180px;
    height: 180px;
    margin: 0 auto 2rem;
    animation: float 6s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  
  .hero-title {
    color: var(--beige);
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
  }
  
  .hero-tagline {
    font-family: var(--font-heading);
    font-size: clamp(1.5rem, 3vw, 2.5rem);
    color: var(--warm-gray);
    margin-bottom: 1.5rem;
    font-weight: 500;
  }
  
  .hero-mission {
    color: var(--secondary-gray);
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto 2.5rem;
    line-height: 1.8;
  }
  
  .hero-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
  
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem 2rem;
    border-radius: 50px;
    font-family: var(--font-heading);
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
  }
  
  .btn-primary {
    background: var(--beige);
    color: var(--charcoal);
  }
  
  .btn-primary:hover {
    background: var(--white);
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(228, 225, 214, 0.3);
  }
  
  .btn-secondary {
    background: transparent;
    color: var(--beige);
    border: 2px solid var(--beige);
  }
  
  .btn-secondary:hover {
    background: var(--beige);
    color: var(--charcoal);
    transform: translateY(-3px);
  }
  
  /* Sections */
  .section {
    padding: 6rem 2rem;
  }
  
  .section-dark {
    background: var(--charcoal);
    color: var(--beige);
  }
  
  .section-beige {
    background: var(--beige);
  }
  
  .container {
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .section-header {
    text-align: center;
    margin-bottom: 4rem;
  }
  
  .section-title {
    margin-bottom: 1rem;
  }
  
  .section-subtitle {
    color: var(--secondary-gray);
    font-size: 1.1rem;
  }
  
  .section-dark .section-subtitle {
    color: var(--warm-gray);
  }
  
  /* Latest Episode */
  .latest-episode {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  
  .video-wrapper {
    position: relative;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 30px 60px rgba(0,0,0,0.3);
    aspect-ratio: 16/9;
    background: var(--charcoal);
  }
  
  .video-wrapper iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
  }
  
  .episode-info {
    background: var(--beige);
    padding: 3rem;
    border-radius: 16px;
    position: relative;
  }
  
  .episode-number {
    font-family: var(--font-heading);
    font-size: 0.9rem;
    color: var(--secondary-gray);
    margin-bottom: 0.5rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  
  .episode-title {
    color: var(--charcoal);
    margin-bottom: 1rem;
  }
  
  .episode-guest {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .guest-avatar {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--beige);
    font-size: 1.5rem;
  }
  
  .guest-details h4 {
    color: var(--charcoal);
    font-size: 1.1rem;
  }
  
  .guest-details span {
    color: var(--secondary-gray);
    font-size: 0.9rem;
  }
  
  .episode-description {
    color: var(--secondary-gray);
    margin-bottom: 2rem;
    line-height: 1.8;
  }
  
  .episode-meta {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--secondary-gray);
    font-size: 0.9rem;
  }
  
  .meta-item i {
    color: var(--charcoal);
  }
  
  /* Episodes Grid */
  .episodes-timeline {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    gap: 2rem;
  }
  
  .episode-card {
    background: var(--white);
    border-radius: 16px;
    overflow: hidden;
    transition: all 0.3s ease;
    border: 1px solid rgba(38, 33, 30, 0.1);
  }
  
  .episode-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(38, 33, 30, 0.15);
  }
  
  .episode-card-img {
    aspect-ratio: 16/9;
    background: var(--charcoal);
    position: relative;
    overflow: hidden;
  }
  
  .episode-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .episode-card-play {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60px;
    height: 60px;
    background: var(--beige);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--charcoal);
    font-size: 1.25rem;
    opacity: 0;
    transition: all 0.3s ease;
  }
  
  .episode-card:hover .episode-card-play {
    opacity: 1;
  }
  
  .episode-card-content {
    padding: 1.5rem;
  }
  
  .episode-card-number {
    font-family: var(--font-heading);
    font-size: 0.8rem;
    color: var(--secondary-gray);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 0.5rem;
  }
  
  .episode-card-title {
    font-size: 1.25rem;
    margin-bottom: 0.75rem;
    color: var(--charcoal);
  }
  
  .episode-card-guest {
    color: var(--secondary-gray);
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }
  
  .episode-card-meta {
    display: flex;
    justify-content: space-between;
    color: var(--warm-gray);
    font-size: 0.85rem;
  }
  
  /* Guests Section */
  .guests-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .guest-card {
    background: var(--beige);
    border-radius: 16px;
    padding: 2rem;
    text-align: center;
    transition: all 0.3s ease;
  }
  
  .guest-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(38, 33, 30, 0.15);
  }
  
  .guest-card-img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: var(--charcoal);
    margin: 0 auto 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--beige);
    font-size: 3rem;
    overflow: hidden;
  }
  
  .guest-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .guest-card-name {
    color: var(--charcoal);
    margin-bottom: 0.5rem;
  }
  
  .guest-card-title {
    color: var(--secondary-gray);
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }
  
  .guest-card-episodes {
    color: var(--warm-gray);
    font-size: 0.85rem;
  }
  
  /* About Section */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
  }
  
  .about-image {
    position: relative;
  }
  
  .about-image img {
    border-radius: 16px;
    box-shadow: 0 30px 60px rgba(0,0,0,0.2);
  }
  
  .about-content h2 {
    margin-bottom: 1.5rem;
  }
  
  .about-content p {
    color: var(--secondary-gray);
    margin-bottom: 1.5rem;
    line-height: 1.8;
  }
  
  .values-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
    margin-top: 2rem;
  }
  
  .value-item {
    background: var(--beige);
    padding: 1.5rem;
    border-radius: 12px;
    text-align: center;
  }
  
  .value-item i {
    font-size: 2rem;
    color: var(--charcoal);
    margin-bottom: 1rem;
  }
  
  .value-item h4 {
    color: var(--charcoal);
    margin-bottom: 0.5rem;
  }
  
  /* Contact Form */
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
  
  .contact-form {
    background: var(--white);
    padding: 3rem;
    border-radius: 16px;
    box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  }
  
  .form-group {
    margin-bottom: 1.5rem;
  }
  
  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: var(--charcoal);
  }
  
  .form-group input,
  .form-group textarea,
  .form-group select {
    width: 100%;
    padding: 1rem;
    border: 2px solid var(--beige);
    border-radius: 8px;
    font-family: var(--font-body);
    font-size: 1rem;
    transition: all 0.3s ease;
    background: var(--white);
  }
  
  .form-group input:focus,
  .form-group textarea:focus,
  .form-group select:focus {
    outline: none;
    border-color: var(--charcoal);
  }
  
  .form-group textarea {
    min-height: 150px;
    resize: vertical;
  }
  
  .contact-info {
    padding: 2rem;
  }
  
  .contact-info h3 {
    margin-bottom: 1.5rem;
  }
  
  .contact-socials {
    display: flex;
    gap: 1rem;
    margin-top: 2rem;
    flex-wrap: wrap;
  }
  
  .contact-social-link {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--beige);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--charcoal);
    font-size: 1.25rem;
    transition: all 0.3s ease;
  }
  
  .contact-social-link:hover {
    background: var(--charcoal);
    color: var(--beige);
    transform: translateY(-5px);
  }
  
  /* Footer */
  .footer {
    background: var(--charcoal);
    color: var(--beige);
    padding: 4rem 2rem 2rem;
  }
  
  .footer-container {
    max-width: 1400px;
    margin: 0 auto;
  }
  
  .footer-main {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 4rem;
    padding-bottom: 3rem;
    border-bottom: 1px solid rgba(228, 225, 214, 0.1);
  }
  
  .footer-brand {
    text-align: ${isRTL(lang) ? 'right' : 'left'};
  }
  
  .footer-logo {
    width: 80px;
    height: 80px;
    margin-bottom: 1rem;
  }
  
  .footer-tagline {
    color: var(--warm-gray);
  }
  
  .footer-links {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
  
  .footer-col h4 {
    margin-bottom: 1rem;
    font-size: 1rem;
  }
  
  .footer-col a {
    display: block;
    color: var(--warm-gray);
    margin-bottom: 0.5rem;
    transition: color 0.2s ease;
  }
  
  .footer-col a:hover {
    color: var(--beige);
  }
  
  .footer-socials {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }
  
  .footer-socials a {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(228, 225, 214, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  }
  
  .footer-socials a:hover {
    background: var(--beige);
    color: var(--charcoal);
  }
  
  .footer-bottom {
    padding-top: 2rem;
    display: flex;
    justify-content: space-between;
    color: var(--secondary-gray);
    font-size: 0.9rem;
  }
  
  /* Filters */
  .filters {
    display: flex;
    gap: 1rem;
    margin-bottom: 3rem;
    flex-wrap: wrap;
    justify-content: center;
  }
  
  .filter-btn {
    padding: 0.75rem 1.5rem;
    border: 2px solid var(--charcoal);
    background: transparent;
    border-radius: 50px;
    font-family: var(--font-heading);
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s ease;
    color: var(--charcoal);
  }
  
  .filter-btn:hover,
  .filter-btn.active {
    background: var(--charcoal);
    color: var(--beige);
  }
  
  /* Page Headers */
  .page-header {
    background: var(--charcoal);
    padding: 10rem 2rem 5rem;
    text-align: center;
  }
  
  .page-header h1 {
    color: var(--beige);
    margin-bottom: 1rem;
  }
  
  .page-header p {
    color: var(--warm-gray);
    max-width: 600px;
    margin: 0 auto;
  }
  
  /* Guest Detail Page */
  .guest-detail-header {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 3rem;
    margin-bottom: 4rem;
  }
  
  .guest-detail-img {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--beige);
    font-size: 6rem;
    overflow: hidden;
  }
  
  .guest-detail-info h1 {
    margin-bottom: 0.5rem;
  }
  
  .guest-detail-title {
    color: var(--secondary-gray);
    font-size: 1.25rem;
    margin-bottom: 2rem;
  }
  
  .guest-bio {
    line-height: 1.8;
    margin-bottom: 2rem;
  }
  
  .guest-highlights {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
  }
  
  .highlight-tag {
    background: var(--beige);
    padding: 0.5rem 1rem;
    border-radius: 50px;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .guest-quotes {
    background: var(--beige);
    padding: 2rem;
    border-radius: 16px;
    margin-bottom: 2rem;
  }
  
  .quote-item {
    font-style: italic;
    font-size: 1.1rem;
    padding: 1rem 0;
    border-bottom: 1px solid rgba(38, 33, 30, 0.1);
    position: relative;
    padding-${isRTL(lang) ? 'right' : 'left'}: 2rem;
  }
  
  .quote-item:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  
  .quote-item::before {
    content: '"';
    position: absolute;
    ${isRTL(lang) ? 'right' : 'left'}: 0;
    top: 1rem;
    font-size: 2rem;
    color: var(--charcoal);
    font-family: Georgia, serif;
  }
  
  /* Episode Detail */
  .episode-detail-hero {
    background: var(--charcoal);
    padding: 10rem 2rem 5rem;
  }
  
  .episode-detail-content {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 3rem;
  }
  
  .episode-detail-main h1 {
    color: var(--beige);
    margin-bottom: 1rem;
  }
  
  .episode-detail-sidebar {
    background: var(--beige);
    padding: 2rem;
    border-radius: 16px;
    height: fit-content;
  }
  
  .chapters-list {
    list-style: none;
  }
  
  .chapters-list li {
    padding: 1rem 0;
    border-bottom: 1px solid rgba(38, 33, 30, 0.1);
    display: flex;
    gap: 1rem;
    align-items: flex-start;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  
  .chapters-list li:hover {
    color: var(--charcoal);
    padding-${isRTL(lang) ? 'right' : 'left'}: 0.5rem;
  }
  
  .chapter-time {
    background: var(--charcoal);
    color: var(--beige);
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    font-family: monospace;
    white-space: nowrap;
  }
  
  /* Navigation Buttons */
  .episode-nav {
    display: flex;
    justify-content: space-between;
    gap: 2rem;
    margin-top: 3rem;
    padding-top: 3rem;
    border-top: 1px solid var(--beige);
  }
  
  .episode-nav-btn {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1.5rem;
    background: rgba(228, 225, 214, 0.1);
    border-radius: 12px;
    transition: all 0.3s ease;
  }
  
  .episode-nav-btn:hover {
    background: rgba(228, 225, 214, 0.2);
  }
  
  .episode-nav-btn.next {
    flex-direction: row-reverse;
    text-align: ${isRTL(lang) ? 'left' : 'right'};
  }
  
  .episode-nav-btn span {
    color: var(--warm-gray);
    font-size: 0.9rem;
  }
  
  .episode-nav-btn strong {
    display: block;
    color: var(--beige);
    margin-top: 0.25rem;
  }
  
  /* Share Buttons */
  .share-buttons {
    display: flex;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }
  
  .share-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid var(--charcoal);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    cursor: pointer;
    background: transparent;
    color: var(--charcoal);
  }
  
  .share-btn:hover {
    background: var(--charcoal);
    color: var(--beige);
  }
  
  /* Responsive */
  @media (max-width: 1024px) {
    .latest-episode {
      grid-template-columns: 1fr;
    }
    
    .about-grid,
    .contact-grid {
      grid-template-columns: 1fr;
    }
    
    .footer-main {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
    
    .guest-detail-header {
      grid-template-columns: 1fr;
      text-align: center;
    }
    
    .guest-detail-img {
      margin: 0 auto;
    }
    
    .episode-detail-content {
      grid-template-columns: 1fr;
    }
  }
  
  @media (max-width: 768px) {
    .nav-menu {
      position: fixed;
      top: 0;
      ${isRTL(lang) ? 'left' : 'right'}: 0;
      width: 80%;
      max-width: 300px;
      height: 100vh;
      background: var(--charcoal);
      flex-direction: column;
      padding: 5rem 2rem;
      transform: translateX(${isRTL(lang) ? '-100%' : '100%'});
      transition: transform 0.3s ease;
      gap: 1rem;
    }
    
    .nav-menu.open {
      transform: translateX(0);
    }
    
    .nav-link {
      font-size: 1.25rem;
    }
    
    .nav-toggle {
      display: block;
    }
    
    .hero-logo {
      width: 140px;
      height: 140px;
    }
    
    .footer-links {
      grid-template-columns: 1fr;
      text-align: center;
    }
    
    .footer-bottom {
      flex-direction: column;
      text-align: center;
      gap: 0.5rem;
    }
    
    .episodes-timeline {
      grid-template-columns: 1fr;
    }
    
    .guests-grid {
      grid-template-columns: 1fr;
    }
    
    .values-grid {
      grid-template-columns: 1fr;
    }
    
    .episode-nav {
      flex-direction: column;
    }
    
    .guest-detail-img {
      width: 200px;
      height: 200px;
      font-size: 4rem;
    }
  }
  
  /* Animation Classes */
  .fade-in {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }
  
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
  
  .slide-in-left {
    opacity: 0;
    transform: translateX(-50px);
    transition: all 0.6s ease;
  }
  
  .slide-in-left.visible {
    opacity: 1;
    transform: translateX(0);
  }
  
  .slide-in-right {
    opacity: 0;
    transform: translateX(50px);
    transition: all 0.6s ease;
  }
  
  .slide-in-right.visible {
    opacity: 1;
    transform: translateX(0);
  }
</style>
`

// JavaScript for interactions
const getScripts = () => `
<script>
  // Hide loader when page is loaded
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader')?.classList.add('hidden');
    }, 800);
  });
  
  // Navbar scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 50) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
    lastScroll = window.scrollY;
  });
  
  // Mobile menu toggle
  function toggleMenu() {
    document.getElementById('navMenu')?.classList.toggle('open');
  }
  
  // Language dropdown toggle
  function toggleLangMenu() {
    document.getElementById('langDropdown')?.classList.toggle('show');
  }
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.lang-switcher')) {
      document.getElementById('langDropdown')?.classList.remove('show');
    }
    if (!e.target.closest('.nav-toggle') && !e.target.closest('.nav-menu')) {
      document.getElementById('navMenu')?.classList.remove('open');
    }
  });
  
  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
    observer.observe(el);
  });
  
  // Filter functionality
  function filterEpisodes(theme) {
    const cards = document.querySelectorAll('.episode-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.theme === theme) {
        btn.classList.add('active');
      }
    });
    
    cards.forEach(card => {
      if (theme === 'all' || card.dataset.themes?.includes(theme)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }
  
  // Share functionality
  function shareEpisode(platform, url, title) {
    let shareUrl = '';
    switch(platform) {
      case 'twitter':
        shareUrl = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
        break;
      case 'facebook':
        shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
        break;
      case 'linkedin':
        shareUrl = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
        break;
      case 'whatsapp':
        shareUrl = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
        break;
    }
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  }
  
  // Contact form handling
  function handleSubmit(e) {
    e.preventDefault();
    // Here you would typically send the form data to an API
    alert('Thank you! Your message has been sent.');
    e.target.reset();
    return false;
  }
</script>
`

// ==================== ROUTES ====================

// Home Page
app.get('/', (c) => {
  const lang = getLang(c)
  const t = translations[lang]
  const latestEp = getLatestEpisode()
  const guest = getGuestById(latestEp.guestId)

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(t.hero.title, lang, t.hero.mission)}
      ${getStyles(lang)}
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'home')}
      
      <!-- Hero Section -->
      <section class="hero">
        <div class="hero-content">
          <img src="/static/images/qad-logo.png" alt="QAD Podcast" class="hero-logo">
          <h1 class="hero-title">${t.hero.title}</h1>
          <p class="hero-tagline">${t.hero.tagline}</p>
          <p class="hero-mission">${t.hero.mission}</p>
          <div class="hero-buttons">
            <a href="https://youtube.com/@qadpodcast" target="_blank" class="btn btn-primary">
              <i class="fab fa-youtube"></i>
              ${t.hero.watchYoutube}
            </a>
            <a href="https://www.youtube.com/watch?v=YLGS-aJp_iY&t=5s" target="_blank" class="btn btn-secondary">
              <i class="fas fa-play"></i>
              ${t.hero.latestEpisode}
            </a>
          </div>
        </div>
      </section>
      
      <!-- Latest Episode Section -->
      <section class="section section-dark">
        <div class="container">
          <div class="section-header fade-in">
            <h2 class="section-title">${t.hero.latestEpisode}</h2>
            <p class="section-subtitle">${latestEp.title[lang]}</p>
          </div>
          
          <div class="latest-episode">
            <div class="video-wrapper fade-in">
              <iframe 
                src="https://www.youtube.com/embed/${latestEp.youtubeId}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            
            <div class="episode-info slide-in-right">
              <span class="episode-number">${t.episodes.episode} ${latestEp.number}</span>
              <h3 class="episode-title">${latestEp.title[lang]}</h3>
              
              <div class="episode-guest">
                <div class="guest-avatar">
                  <i class="fas fa-user"></i>
                </div>
                <div class="guest-details">
                  <h4>${latestEp.guestName[lang]}</h4>
                  ${guest ? `<span>${guest.title[lang]}</span>` : ''}
                </div>
              </div>
              
              <p class="episode-description">${latestEp.description[lang]}</p>
              
              <div class="episode-meta">
                <span class="meta-item">
                  <i class="far fa-calendar"></i>
                  ${formatDate(latestEp.date, lang)}
                </span>
                <span class="meta-item">
                  <i class="far fa-clock"></i>
                  ${latestEp.duration}
                </span>
              </div>
              
              <a href="/episode/${latestEp.id}?lang=${lang}" class="btn btn-primary">
                <i class="fas fa-play"></i>
                ${t.episodes.watch}
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Episodes Timeline Section -->
      <section class="section section-beige">
        <div class="container">
          <div class="section-header fade-in">
            <h2 class="section-title">${t.episodes.title}</h2>
            <p class="section-subtitle">${t.episodes.subtitle}</p>
          </div>
          
          <div class="episodes-timeline">
            ${episodes.slice(0, 6).map((ep, i) => `
              <a href="/episode/${ep.id}?lang=${lang}" class="episode-card fade-in" style="transition-delay: ${i * 0.1}s" data-themes="${ep.themes.join(',')}">
                <div class="episode-card-img">
                  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
                    <img src="/static/images/qad-logo.png" alt="${ep.title[lang]}" style="width:60%;height:auto;opacity:0.5;">
                  </div>
                  <div class="episode-card-play">
                    <i class="fas fa-play"></i>
                  </div>
                </div>
                <div class="episode-card-content">
                  <span class="episode-card-number">${t.episodes.episode} ${ep.number}</span>
                  <h3 class="episode-card-title">${ep.title[lang]}</h3>
                  <p class="episode-card-guest">${ep.guestName[lang]}</p>
                  <div class="episode-card-meta">
                    <span>${formatDate(ep.date, lang)}</span>
                    <span>${ep.duration}</span>
                  </div>
                </div>
              </a>
            `).join('')}
          </div>
          
          <div style="text-align:center;margin-top:3rem;">
            <a href="/episodes?lang=${lang}" class="btn btn-primary">
              ${t.common.viewAll}
              <i class="fas fa-arrow-${isRTL(lang) ? 'left' : 'right'}"></i>
            </a>
          </div>
        </div>
      </section>
      
      <!-- Guests Spotlight Section -->
      <section class="section">
        <div class="container">
          <div class="section-header fade-in">
            <h2 class="section-title">${t.guests.title}</h2>
            <p class="section-subtitle">${t.guests.subtitle}</p>
          </div>
          
          <div class="guests-grid">
            ${guests.slice(0, 6).map((g, i) => `
              <a href="/guest/${g.id}?lang=${lang}" class="guest-card fade-in" style="transition-delay: ${i * 0.1}s">
                <div class="guest-card-img">
                  <i class="fas fa-user"></i>
                </div>
                <h3 class="guest-card-name">${g.name[lang]}</h3>
                <p class="guest-card-title">${g.title[lang]}</p>
                <p class="guest-card-episodes">${g.episodeIds.length} ${t.guests.episodes}</p>
              </a>
            `).join('')}
          </div>
          
          <div style="text-align:center;margin-top:3rem;">
            <a href="/guests?lang=${lang}" class="btn btn-secondary" style="border-color:var(--charcoal);color:var(--charcoal);">
              ${t.common.viewAll}
              <i class="fas fa-arrow-${isRTL(lang) ? 'left' : 'right'}"></i>
            </a>
          </div>
        </div>
      </section>
      
      <!-- About Preview Section -->
      <section class="section section-dark">
        <div class="container">
          <div class="about-grid">
            <div class="about-image slide-in-left">
              <img src="/static/images/qad-logo.png" alt="QAD Podcast" style="width:80%;margin:0 auto;display:block;">
            </div>
            <div class="about-content slide-in-right">
              <h2>${t.about.title}</h2>
              <p>${t.about.story}</p>
              <a href="/about?lang=${lang}" class="btn btn-primary">
                ${t.common.readMore}
                <i class="fas fa-arrow-${isRTL(lang) ? 'left' : 'right'}"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// Episodes Archive Page
app.get('/episodes', (c) => {
  const lang = getLang(c)
  const t = translations[lang]
  const themes = getAllThemes()

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(t.episodes.title, lang, t.episodes.subtitle)}
      ${getStyles(lang)}
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'episodes')}
      
      <header class="page-header">
        <h1>${t.episodes.title}</h1>
        <p>${t.episodes.subtitle}</p>
      </header>
      
      <section class="section section-beige">
        <div class="container">
          <div class="filters fade-in">
            <button class="filter-btn active" data-theme="all" onclick="filterEpisodes('all')">${t.episodes.filter.all}</button>
            ${themes.map(theme => `
              <button class="filter-btn" data-theme="${theme}" onclick="filterEpisodes('${theme}')">${theme}</button>
            `).join('')}
          </div>
          
          <div class="episodes-timeline">
            ${episodes.map((ep, i) => `
              <a href="/episode/${ep.id}?lang=${lang}" class="episode-card fade-in" style="transition-delay: ${i * 0.05}s" data-themes="${ep.themes.join(',')}">
                <div class="episode-card-img">
                  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
                    <img src="/static/images/qad-logo.png" alt="${ep.title[lang]}" style="width:60%;height:auto;opacity:0.5;">
                  </div>
                  <div class="episode-card-play">
                    <i class="fas fa-play"></i>
                  </div>
                </div>
                <div class="episode-card-content">
                  <span class="episode-card-number">${t.episodes.episode} ${ep.number} • ${t.episodes.filter.season} ${ep.season}</span>
                  <h3 class="episode-card-title">${ep.title[lang]}</h3>
                  <p class="episode-card-guest">${ep.guestName[lang]}</p>
                  <div class="episode-card-meta">
                    <span>${formatDate(ep.date, lang)}</span>
                    <span>${ep.duration}</span>
                  </div>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// Episode Detail Page
app.get('/episode/:id', (c) => {
  const lang = getLang(c)
  const t = translations[lang]
  const id = c.req.param('id')
  const ep = episodes.find(e => e.id === id)

  if (!ep) {
    return c.notFound()
  }

  const guest = getGuestById(ep.guestId)
  const epIndex = episodes.findIndex(e => e.id === id)
  const prevEp = epIndex < episodes.length - 1 ? episodes[epIndex + 1] : null
  const nextEp = epIndex > 0 ? episodes[epIndex - 1] : null

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(ep.title[lang], lang, ep.description[lang])}
      ${getStyles(lang)}
      <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "PodcastEpisode",
        "name": "${ep.title[lang]}",
        "description": "${ep.description[lang]}",
        "datePublished": "${ep.date}",
        "duration": "${ep.duration}",
        "episodeNumber": ${ep.number},
        "partOfSeries": {
          "@type": "PodcastSeries",
          "name": "QAD Podcast"
        }
      }
      </script>
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'episodes')}
      
      <header class="episode-detail-hero">
        <div class="episode-detail-content">
          <div class="episode-detail-main">
            <span class="episode-number" style="color:var(--warm-gray);">${t.episodes.episode} ${ep.number} • ${t.episodes.filter.season} ${ep.season}</span>
            <h1>${ep.title[lang]}</h1>
            
            <div class="episode-guest" style="margin:1.5rem 0;">
              <div class="guest-avatar">
                <i class="fas fa-user"></i>
              </div>
              <div class="guest-details">
                <h4 style="color:var(--beige);">${ep.guestName[lang]}</h4>
                ${guest ? `<span style="color:var(--warm-gray);">${guest.title[lang]}</span>` : ''}
              </div>
            </div>
            
            <div class="episode-meta" style="margin-bottom:2rem;">
              <span class="meta-item" style="color:var(--warm-gray);">
                <i class="far fa-calendar" style="color:var(--beige);"></i>
                ${formatDate(ep.date, lang)}
              </span>
              <span class="meta-item" style="color:var(--warm-gray);">
                <i class="far fa-clock" style="color:var(--beige);"></i>
                ${ep.duration}
              </span>
            </div>
            
            <div class="video-wrapper" style="margin-bottom:2rem;">
              <iframe 
                src="https://www.youtube.com/embed/${ep.youtubeId}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            
            <p style="color:var(--warm-gray);line-height:1.8;margin-bottom:2rem;">${ep.description[lang]}</p>
            
            <div class="share-buttons">
              <button class="share-btn" onclick="shareEpisode('twitter', window.location.href, '${ep.title[lang]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-x-twitter"></i>
              </button>
              <button class="share-btn" onclick="shareEpisode('facebook', window.location.href, '${ep.title[lang]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-facebook-f"></i>
              </button>
              <button class="share-btn" onclick="shareEpisode('linkedin', window.location.href, '${ep.title[lang]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-linkedin-in"></i>
              </button>
              <button class="share-btn" onclick="shareEpisode('whatsapp', window.location.href, '${ep.title[lang]}')" style="border-color:var(--beige);color:var(--beige);">
                <i class="fab fa-whatsapp"></i>
              </button>
            </div>
            
            <!-- Episode Navigation -->
            <div class="episode-nav">
              ${prevEp ? `
                <a href="/episode/${prevEp.id}?lang=${lang}" class="episode-nav-btn">
                  <i class="fas fa-arrow-${isRTL(lang) ? 'right' : 'left'}" style="color:var(--beige);"></i>
                  <div>
                    <span>${t.episodes.previous}</span>
                    <strong>${prevEp.title[lang]}</strong>
                  </div>
                </a>
              ` : '<div></div>'}
              ${nextEp ? `
                <a href="/episode/${nextEp.id}?lang=${lang}" class="episode-nav-btn next">
                  <i class="fas fa-arrow-${isRTL(lang) ? 'left' : 'right'}" style="color:var(--beige);"></i>
                  <div>
                    <span>${t.episodes.next}</span>
                    <strong>${nextEp.title[lang]}</strong>
                  </div>
                </a>
              ` : '<div></div>'}
            </div>
          </div>
          
          <div class="episode-detail-sidebar">
            <h4 style="margin-bottom:1rem;">${t.episodes.chapters}</h4>
            <ul class="chapters-list">
              ${ep.chapters.map(ch => `
                <li>
                  <span class="chapter-time">${ch.time}</span>
                  <span>${ch.title[lang]}</span>
                </li>
              `).join('')}
            </ul>
            
            ${guest ? `
              <div style="margin-top:2rem;padding-top:2rem;border-top:1px solid rgba(38,33,30,0.1);">
                <h4 style="margin-bottom:1rem;">${t.guests.bio}</h4>
                <a href="/guest/${guest.id}?lang=${lang}" style="display:flex;align-items:center;gap:1rem;">
                  <div style="width:60px;height:60px;border-radius:50%;background:var(--charcoal);display:flex;align-items:center;justify-content:center;color:var(--beige);font-size:1.5rem;">
                    <i class="fas fa-user"></i>
                  </div>
                  <div>
                    <strong style="display:block;">${guest.name[lang]}</strong>
                    <span style="color:var(--secondary-gray);font-size:0.9rem;">${guest.title[lang]}</span>
                  </div>
                </a>
              </div>
            ` : ''}
          </div>
        </div>
      </header>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// Guests Page
app.get('/guests', (c) => {
  const lang = getLang(c)
  const t = translations[lang]

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(t.guests.title, lang, t.guests.subtitle)}
      ${getStyles(lang)}
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'guests')}
      
      <header class="page-header">
        <h1>${t.guests.title}</h1>
        <p>${t.guests.subtitle}</p>
      </header>
      
      <section class="section">
        <div class="container">
          <div class="guests-grid">
            ${guests.map((g, i) => `
              <a href="/guest/${g.id}?lang=${lang}" class="guest-card fade-in" style="transition-delay: ${i * 0.1}s">
                <div class="guest-card-img">
                  <i class="fas fa-user"></i>
                </div>
                <h3 class="guest-card-name">${g.name[lang]}</h3>
                <p class="guest-card-title">${g.title[lang]}</p>
                <p class="guest-card-episodes">${g.episodeIds.length} ${t.guests.episodes}</p>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// Guest Detail Page
app.get('/guest/:id', (c) => {
  const lang = getLang(c)
  const t = translations[lang]
  const id = c.req.param('id')
  const guest = guests.find(g => g.id === id)

  if (!guest) {
    return c.notFound()
  }

  const guestEpisodes = episodes.filter(ep => guest.episodeIds.includes(ep.id))

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(guest.name[lang], lang, guest.bio[lang])}
      ${getStyles(lang)}
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'guests')}
      
      <header class="page-header">
        <div class="container">
          <div class="guest-detail-header fade-in">
            <div class="guest-detail-img">
              <i class="fas fa-user"></i>
            </div>
            <div class="guest-detail-info">
              <h1>${guest.name[lang]}</h1>
              <p class="guest-detail-title">${guest.title[lang]}</p>
              
              <p class="guest-bio" style="color:var(--warm-gray);">${guest.bio[lang]}</p>
              
              <div class="guest-highlights">
                ${guest.highlights[lang].map(h => `
                  <span class="highlight-tag">
                    <i class="fas fa-check-circle" style="color:var(--charcoal);"></i>
                    ${h}
                  </span>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <section class="section section-beige">
        <div class="container">
          <h2 style="margin-bottom:2rem;">${t.guests.quotes}</h2>
          <div class="guest-quotes fade-in">
            ${guest.quotes[lang].map(q => `
              <div class="quote-item">${q}</div>
            `).join('')}
          </div>
        </div>
      </section>
      
      <section class="section">
        <div class="container">
          <h2 style="margin-bottom:2rem;">${t.guests.episodes}</h2>
          <div class="episodes-timeline">
            ${guestEpisodes.map((ep, i) => `
              <a href="/episode/${ep.id}?lang=${lang}" class="episode-card fade-in" style="transition-delay: ${i * 0.1}s">
                <div class="episode-card-img">
                  <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
                    <img src="/static/images/qad-logo.png" alt="${ep.title[lang]}" style="width:60%;height:auto;opacity:0.5;">
                  </div>
                  <div class="episode-card-play">
                    <i class="fas fa-play"></i>
                  </div>
                </div>
                <div class="episode-card-content">
                  <span class="episode-card-number">${t.episodes.episode} ${ep.number}</span>
                  <h3 class="episode-card-title">${ep.title[lang]}</h3>
                  <div class="episode-card-meta">
                    <span>${formatDate(ep.date, lang)}</span>
                    <span>${ep.duration}</span>
                  </div>
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      </section>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// About Page
app.get('/about', (c) => {
  const lang = getLang(c)
  const t = translations[lang]

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(t.about.title, lang, t.about.story)}
      ${getStyles(lang)}
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'about')}
      
      <header class="page-header">
        <h1>${t.about.title}</h1>
        <p>${t.about.subtitle}</p>
      </header>
      
      <section class="section">
        <div class="container">
          <div class="about-grid">
            <div class="about-image slide-in-left">
              <img src="/static/images/qad-logo.png" alt="QAD Podcast" style="width:80%;margin:0 auto;display:block;">
            </div>
            <div class="about-content slide-in-right">
              <h2>${t.about.story}</h2>
              <p style="margin-top:1.5rem;">${t.about.foundationDesc}</p>
            </div>
          </div>
        </div>
      </section>
      
      <section class="section section-beige">
        <div class="container">
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:3rem;">
            <div class="fade-in">
              <h3 style="margin-bottom:1rem;display:flex;align-items:center;gap:0.75rem;">
                <i class="fas fa-eye" style="color:var(--charcoal);"></i>
                ${t.about.vision}
              </h3>
              <p style="color:var(--secondary-gray);line-height:1.8;">${t.about.visionDesc}</p>
            </div>
            <div class="fade-in" style="transition-delay:0.1s;">
              <h3 style="margin-bottom:1rem;display:flex;align-items:center;gap:0.75rem;">
                <i class="fas fa-bullseye" style="color:var(--charcoal);"></i>
                ${t.about.mission}
              </h3>
              <p style="color:var(--secondary-gray);line-height:1.8;">${t.about.missionDesc}</p>
            </div>
          </div>
          
          <div style="margin-top:4rem;">
            <h3 style="text-align:center;margin-bottom:2rem;">${t.about.values}</h3>
            <div class="values-grid">
              ${t.about.valuesList.map((v, i) => `
                <div class="value-item fade-in" style="transition-delay:${i * 0.1}s;">
                  <i class="fas fa-${['heart', 'medal', 'handshake', 'lightbulb'][i] || 'star'}"></i>
                  <h4>${v}</h4>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
      
      <section class="section section-dark">
        <div class="container" style="text-align:center;">
          <h2 style="margin-bottom:1rem;">${t.about.foundation}</h2>
          <p style="color:var(--warm-gray);max-width:600px;margin:0 auto 2rem;line-height:1.8;">${t.about.foundationDesc}</p>
          <a href="https://qadfoundation.org" target="_blank" class="btn btn-primary">
            ${t.common.readMore}
            <i class="fas fa-external-link-alt"></i>
          </a>
        </div>
      </section>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// Contact Page
app.get('/contact', (c) => {
  const lang = getLang(c)
  const t = translations[lang]

  return c.html(`
    <!DOCTYPE html>
    <html lang="${lang}" dir="${getDirection(lang)}">
    <head>
      ${getHead(t.contact.title, lang, t.contact.subtitle)}
      ${getStyles(lang)}
    </head>
    <body>
      ${getLoader()}
      ${getNav(lang, t, 'contact')}
      
      <header class="page-header">
        <h1>${t.contact.title}</h1>
        <p>${t.contact.subtitle}</p>
      </header>
      
      <section class="section">
        <div class="container">
          <div class="contact-grid">
            <form class="contact-form fade-in" onsubmit="return handleSubmit(event)">
              <div class="form-group">
                <label for="name">${t.contact.name}</label>
                <input type="text" id="name" name="name" required>
              </div>
              <div class="form-group">
                <label for="email">${t.contact.email}</label>
                <input type="email" id="email" name="email" required>
              </div>
              <div class="form-group">
                <label for="subject">${t.contact.subject}</label>
                <select id="subject" name="subject" required>
                  <option value="general">General</option>
                  <option value="guest">${t.contact.suggestGuest}</option>
                  <option value="topic">${t.contact.suggestTopic}</option>
                </select>
              </div>
              <div class="form-group">
                <label for="message">${t.contact.message}</label>
                <textarea id="message" name="message" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">
                <i class="fas fa-paper-plane"></i>
                ${t.contact.send}
              </button>
            </form>
            
            <div class="contact-info slide-in-right">
              <h3>${t.footer.followUs}</h3>
              <p style="color:var(--secondary-gray);margin-bottom:1.5rem;line-height:1.8;">
                ${t.contact.subtitle}
              </p>
              
              <div class="contact-socials">
                ${socialLinks.map(s => `
                  <a href="${s.url}" target="_blank" rel="noopener" class="contact-social-link" aria-label="${s.label[lang]}">
                    <i class="${s.icon}"></i>
                  </a>
                `).join('')}
              </div>
              
              <div style="margin-top:3rem;padding:2rem;background:var(--beige);border-radius:16px;">
                <h4 style="margin-bottom:1rem;"><i class="fas fa-lightbulb" style="margin-${isRTL(lang) ? 'left' : 'right'}:0.5rem;"></i>${t.contact.suggestGuest}</h4>
                <p style="color:var(--secondary-gray);font-size:0.95rem;line-height:1.7;">
                  ${lang === 'en'
      ? 'Have someone in mind who would make a great guest? We\'d love to hear your suggestions!'
      : lang === 'ar'
        ? 'هل لديك شخص في ذهنك سيكون ضيفاً رائعاً؟ نحب سماع اقتراحاتك!'
        : 'کەسێکت هەیە لە بیرتدا کە میوانێکی باش دەبێت؟ حەز دەکەین پێشنیارەکانت ببیستین!'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      ${getFooter(lang, t)}
      ${getScripts()}
    </body>
    </html>
  `)
})

// API endpoints
app.get('/api/episodes', (c) => {
  return c.json(episodes)
})

app.get('/api/guests', (c) => {
  return c.json(guests)
})

app.get('/api/episode/:id', (c) => {
  const id = c.req.param('id')
  const ep = episodes.find(e => e.id === id)
  if (!ep) return c.json({ error: 'Not found' }, 404)
  return c.json(ep)
})

app.get('/api/guest/:id', (c) => {
  const id = c.req.param('id')
  const g = guests.find(guest => guest.id === id)
  if (!g) return c.json({ error: 'Not found' }, 404)
  return c.json(g)
})

export default app
