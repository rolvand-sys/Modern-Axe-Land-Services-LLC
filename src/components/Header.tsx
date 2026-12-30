import { useState } from 'react';
import { Globe, Menu, Phone, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

export function Header() {
  const { language, toggleLanguage, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const navLinks = [
    { href: '#estimator', label: t.nav.estimator },
    { href: '#schedule', label: t.nav.schedule },
    { href: '#services', label: t.nav.services },
    { href: '#our-work', label: t.nav.ourWork },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#faq', label: t.nav.faq },
  ];

  const closeMenu = () => setMobileMenuOpen(false);
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E0DBD5] text-[#1A1918]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Brand Logo & Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-none lg:shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07900] rounded-md"
        >
          {biz.logoUrl && !logoFailed ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center rounded-lg bg-[#000000] border border-[#F07900]/45 p-0.5 shadow-sm shrink-0 overflow-hidden">
                <img
                  src={resolveAssetUrl(biz.logoUrl)}
                  alt={biz.businessName}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-9 w-9 sm:h-11 sm:w-11 object-contain"
                />
              </span>
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-display font-extrabold text-sm sm:text-base lg:text-[1.05rem] tracking-tight text-[#121212] truncate whitespace-nowrap">
                  <span className="sm:hidden">{biz.shortName}</span>
                  <span className="hidden sm:inline">{biz.businessName}</span>
                </span>
                <span className="text-[11px] font-medium text-[#55504B] hidden sm:block mt-0.5 whitespace-nowrap truncate">
                  {language === 'es'
                    ? 'Fort Myers y Suroeste de Florida · SWFL'
                    : 'Fort Myers & Southwest Florida · SWFL'}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandMark size="md" variant="light" />
              <div className="flex flex-col leading-none min-w-0">
                <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#121212] truncate whitespace-nowrap">
                  <span className="sm:hidden">{biz.shortName}</span>
                  <span className="hidden sm:inline">{biz.businessName}</span>
                </span>
                <span className="text-[11px] font-medium text-[#55504B] hidden sm:block mt-0.5 whitespace-nowrap truncate">
                  {language === 'es'
                    ? 'Fort Myers y Suroeste de Florida'
                    : 'Fort Myers & Southwest Florida'}
                </span>
              </div>
            </div>
          )}
          <span className="sr-only">{biz.businessName}</span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-semibold text-[#1A1918]/85 shrink-0"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#C25900] transition-colors whitespace-nowrap py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Action Cluster: Bilingual Toggle + Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Cambiar a Español' : 'Switch to English'}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 h-9 px-2 sm:px-2.5 rounded-md border border-[#E0DBD5] hover:border-[#F07900] bg-[#F7F6F4] text-xs font-semibold text-[#1A1918] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#C25900] shrink-0" aria-hidden="true" />
            <span>{language === 'en' ? 'ES' : 'EN'}</span>
          </button>

          {hasPhone ? (
            <a
              href={biz.phoneHref}
              onClick={(e) => {
                e.preventDefault();
                openCallModal();
              }}
              aria-label={`${t.nav.callNow} ${biz.phone}`}
              className="inline-flex items-center justify-center gap-1.5 bg-[#C25900] hover:bg-[#9E4400] text-white font-semibold text-xs sm:text-sm h-9 w-9 sm:w-auto sm:px-4 rounded-md transition-colors duration-150 whitespace-nowrap shadow-sm shrink-0"
            >
              <Phone className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline font-mono tabular-nums">{biz.phone}</span>
            </a>
          ) : (
            <a
              href="#site-visit-form"
              className="inline-flex items-center justify-center gap-1.5 bg-[#C25900] hover:bg-[#9E4400] text-white font-semibold text-xs sm:text-sm h-9 px-3 sm:px-4 rounded-md transition-colors duration-150 whitespace-nowrap shadow-sm shrink-0"
            >
              <span>{t.nav.schedule}</span>
            </a>
          )}

          {/* Mobile Hamburger Menu Button (< lg) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E0DBD5] bg-white text-[#1A1918] hover:border-[#F07900] transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E0DBD5] bg-[#F7F6F4] px-4 py-4 space-y-3 shadow-lg">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="px-3 py-2.5 rounded-md bg-white border border-[#E0DBD5] text-sm font-semibold text-[#1A1918] hover:border-[#F07900] text-center truncate"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {hasPhone && (
            <a
              href={biz.phoneHref}
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                openCallModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#C25900] hover:bg-[#9E4400] text-white font-semibold text-sm px-4 py-3 rounded-md transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {t.nav.callNow} · <span className="font-mono tabular-nums">{biz.phone}</span>
              </span>
            </a>
          )}
        </div>
      )}
    </header>
  );
}
