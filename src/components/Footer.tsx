import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  MODERN_AXE_FACEBOOK_URL,
  MODERN_AXE_GOOGLE_PROFILE_URL,
  MODERN_AXE_INSTAGRAM_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const SERVICE_BASE_TAG = 'Fort Myers · Cape Coral · Naples · SWFL';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : [
          'Fort Myers',
          'Cape Coral',
          'Naples',
          'Bonita Springs',
          'Estero',
          'Lehigh Acres',
          'Punta Gorda',
          'Lee County',
          'Collier County',
          'Charlotte County',
        ];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[#121212] text-[#F7F6F4] border-t border-[#F07900]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Service Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <span className="inline-flex items-center justify-center rounded-lg bg-[#000000] border border-[#F07900]/50 p-1 shadow-sm shrink-0 overflow-hidden">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-14 w-14 object-contain"
                  />
                </span>
              ) : (
                <BrandMark size="md" />
              )}
            </div>
            <div>
              <p className="font-display font-extrabold text-lg text-white leading-tight">
                {biz.businessName}
              </p>
              <p className="text-xs text-[#FF9B38] font-medium mt-0.5">
                {SERVICE_BASE_TAG}
              </p>
            </div>
            <p className="text-sm text-[#F7F6F4]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#FF9B38]">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F6F4]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[#FF9B38] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#FF9B38] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#FF9B38] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[#FFBC7A] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#F7F6F4]/85">
                <MapPin className="w-4 h-4 text-[#FF9B38] shrink-0 mt-0.5" aria-hidden="true" />
                <span>2614 Larmie Street, Fort Myers, FL 33907</span>
              </li>

              <li className="flex items-center gap-2 text-[#F7F6F4]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[#FFBC7A] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  {language === 'es'
                    ? 'Empresa Familiar · USDOT 4051861'
                    : 'Family-Operated · USDOT 4051861'}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#FF9B38]">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#F7F6F4]/90">
              <Clock
                className="w-4 h-4 text-[#FFBC7A] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#F7F6F4]/75 mt-1">
                  {language === 'es'
                    ? 'Domingos cerrado · Entregas el mismo día disponibles.'
                    : 'Closed Sunday · Same-day dumpster deliveries available.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              <a
                href={MODERN_AXE_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#FF9B38] hover:text-white transition-colors"
              >
                <span>Google</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={MODERN_AXE_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#FFBC7A] hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <span className="text-white/25" aria-hidden="true">
                ·
              </span>
              <a
                href={MODERN_AXE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#FFBC7A] hover:text-white transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#FF9B38]">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#F7F6F4]/85">
              <li>
                <a href="#estimator" className="hover:text-[#FF9B38] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#FF9B38] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF9B38] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#FF9B38] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#FF9B38] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage Card */}
        <div className="bg-[#1A1A1A] border border-[#F07900]/35 rounded-xl overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-display font-bold text-white">
              <MapPin className="w-4 h-4 text-[#FF9B38]" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · Lee, Collier, Charlotte, Sarasota, Hendry &amp; Glades
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={MODERN_AXE_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#C25900] hover:bg-[#9E4400] border border-[#F07900] text-white px-3 py-1.5 text-xs font-display font-bold transition-colors"
              >
                <span>{language === 'es' ? 'Perfil Google' : 'Google Business'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={MODERN_AXE_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#FF9B38]/35 hover:border-[#FF9B38] text-[#F7F6F4] hover:text-[#FF9B38] px-3 py-1.5 text-xs font-display font-bold transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={MODERN_AXE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#FF9B38]/35 hover:border-[#FF9B38] text-[#F7F6F4] hover:text-[#FF9B38] px-3 py-1.5 text-xs font-display font-bold transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0B0B0B] via-[#121212] to-[#1E1E1E]">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-medium text-white">
                {language === 'es'
                  ? 'Limpieza de terrenos, desbroce forestal FAE, contenedores de 15–30 yardas, árboles y tocones, demolición de concreto, limpieza de tormentas, tierra y cercas rurales.'
                  : 'Land clearing, FAE forestry mulching, 15–30 yd roll-off dumpsters, tree & stump removal, concrete demolition, storm clean-up, dirt work & rural fencing.'}
              </p>
              <p className="text-xs text-[#F7F6F4]/75">
                {language === 'es'
                  ? 'Agenda tu visita gratuita en el calendario o llama/escribe al (239) 246-4518.'
                  : 'Book your free on-site walk-through on the calendar or call/text (239) 246-4518.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cityBadges.map((city) => (
                <span
                  key={city}
                  className="rounded bg-[#121212]/90 border border-white/15 px-2.5 py-1 text-xs font-medium text-[#F7F6F4]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Credits (ONLY company name changed per instructions) + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#FFBC7A]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#F7F6F4]/85">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[#C25900] hover:bg-[#9E4400] border border-[#F07900]/70 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-[#FFBC7A]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#1E1E1E] hover:bg-[#C25900] border border-white/15 hover:border-[#F07900] px-3 py-1.5 text-xs font-semibold text-[#F7F6F4] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F6F4]/85 hover:text-[#FF9B38] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F7F6F4]/85 hover:text-[#FF9B38] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
