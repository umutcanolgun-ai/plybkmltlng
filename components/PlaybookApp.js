'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

// ─── Chapter metadata: Turkish & English ──────────────────────────────────────
const CHAPTERS = [
  {
    id: 1, file: 'b1',
    emoji: '🚀',
    tr: { title: 'Giriş', subs: ['1.1 Marketing Playbook Nedir?','1.2 Bu Playbook\'un Amacı','1.3 Bu Dokümanı Kimler Kullanmalı?','1.4 Bu Playbook Nasıl Kullanılmalı?','1.5 Organizasyon İçinde Marketing\'in Rolü','1.6 Marketing Karar Prensipleri'] },
    en: { title: 'Introduction', subs: ['1.1 What Is a Marketing Playbook?','1.2 Purpose of This Playbook','1.3 Who Should Use This Document?','1.4 How Should This Playbook Be Used?','1.5 Marketing\'s Role Within the Organization','1.6 Marketing Decision Principles'] },
  },
  {
    id: 2, file: 'b2',
    emoji: '📊',
    tr: { title: 'Pazar Analizi', subs: ['2.1 Pazar Genel Bakış','2.2 Pazar Büyüklüğü (TAM, SAM, SOM)','2.3 Pazar Trendleri ve Dinamikler','2.4 Rekabet Analizi','2.5 SWOT Analizi','2.6 Pazar Fırsatları ve Boşluklar'] },
    en: { title: 'Market Analysis', subs: ['2.1 Market Overview','2.2 Market Size (TAM, SAM, SOM)','2.3 Market Trends & Dynamics','2.4 Competitive Analysis','2.5 SWOT Analysis','2.6 Market Opportunities & Gaps'] },
  },
  {
    id: 3, file: 'b3',
    emoji: '👥',
    tr: { title: 'Müşteri Analizi', subs: ['3.1 Hedef Kitle Segmentasyonu','3.2 İdeal Müşteri Profili (ICP)','3.3 Müşteri Personaları','3.4 Müşteri İhtiyaçları ve Pain Points','3.5 Müşteri Davranışı ve Karar Faktörleri','3.6 Müşteri Yolculuğu Haritası'] },
    en: { title: 'Customer Intelligence', subs: ['3.1 Target Audience Segmentation','3.2 Ideal Customer Profile (ICP)','3.3 Customer Personas','3.4 Customer Needs & Pain Points','3.5 Customer Behavior & Decision Factors','3.6 Customer Journey Mapping'] },
  },
  {
    id: 4, file: 'b4',
    emoji: '🎯',
    tr: { title: 'Marka ve Konumlandırma', subs: ['4.1 Marka Stratejisi','4.2 Marka Konumlandırma','4.3 Değer Önerisi','4.4 Mesajlaşma Framework\'ü','4.5 Marka Kişiliği ve Arketip','4.6 Görsel Kimlik Sistemi','4.7 Marka Rehberi ve Tutarlılık'] },
    en: { title: 'Branding & Positioning', subs: ['4.1 Brand Strategy','4.2 Brand Positioning','4.3 Value Proposition','4.4 Messaging Framework','4.5 Brand Personality & Archetype','4.6 Visual Identity System','4.7 Brand Guidelines & Consistency'] },
  },
  {
    id: 5, file: 'b5',
    emoji: '📦',
    tr: { title: 'Ürün ve Teklif Stratejisi', subs: ['5.1 Ürün-Pazar Uyumu (PMF)','5.2 Teklif Tasarımı','5.3 Fiyatlandırma Stratejisi','5.4 Paketleme & Bundle Stratejisi','5.5 Farklılaşma Stratejisi','5.6 Rekabet Avantajı (Moat)'] },
    en: { title: 'Product & Offer Strategy', subs: ['5.1 Product-Market Fit (PMF)','5.2 Offer Design','5.3 Pricing Strategy','5.4 Packaging & Bundle Strategy','5.5 Differentiation Strategy','5.6 Competitive Advantage (Moat)'] },
  },
  {
    id: 6, file: 'b6',
    emoji: '🗺️',
    tr: { title: 'Go-To-Market Stratejisi', subs: ['6.1 Hedef Pazar Seçimi','6.2 Go-To-Market Stratejisi','6.3 Kanal Stratejisi','6.4 Lansman Planlaması','6.5 Satış ve Marketing Uyumu'] },
    en: { title: 'Go-To-Market Strategy', subs: ['6.1 Target Market Selection','6.2 Go-to-Market Strategy','6.3 Channel Strategy','6.4 Launch Planning','6.5 Sales & Marketing Alignment'] },
  },
  {
    id: 7, file: 'b7',
    emoji: '⚙️',
    tr: { title: 'Marketing Sistemi', subs: ['7.1 Dijital Marketing Altyapısı','7.2 İçerik Stratejisi: Pillar-Cluster','7.3 SEO: Teknik Temel ve Otorite','7.4 Email: Segmentasyon ve Lifecycle','7.5 Performance Marketing','7.6 Sosyal Medya ve Topluluk','7.7 Partner ve Affiliate Marketing'] },
    en: { title: 'Marketing System', subs: ['7.1 Digital Marketing Infrastructure','7.2 Content Strategy: Pillar-Cluster Model','7.3 SEO: Technical Foundation & Authority','7.4 Email: Segmentation & Lifecycle','7.5 Performance Marketing','7.6 Social Media & Community','7.7 Partner & Affiliate Marketing'] },
  },
  {
    id: 8, file: 'b8',
    emoji: '🔥',
    tr: { title: 'Büyüme Motoru', subs: ['8.1 Marketing Funnel: Farkındalık → Dönüşüm','8.2 Lead Generation Sistemi','8.3 Dönüşüm Oranı Optimizasyonu (CRO)','8.4 Retention ve Lifecycle Marketing','8.5 Referral ve Viral Büyüme','8.6 Topluluk Odaklı Büyüme','8.7 Deneyler ve Büyüme Döngüleri'] },
    en: { title: 'Growth Engine', subs: ['8.1 Marketing Funnel: Awareness → Conversion → Loyalty','8.2 Lead Generation System','8.3 Conversion Rate Optimization (CRO)','8.4 Retention & Lifecycle Marketing','8.5 Referral & Viral Growth','8.6 Community-Led Growth','8.7 Experiments & Growth Loops'] },
  },
  {
    id: 9, file: 'b9',
    emoji: '✍️',
    tr: { title: 'İçerik ve İletişim Sistemi', subs: ['9.1 İçerik Stratejisi Framework\'ü','9.2 Hikaye Anlatımı ve Marka Hikayesi','9.3 İçerik Üretim Sistemi','9.4 Dağıtım Stratejisi','9.5 PR ve İtibar Yönetimi','9.6 İletişim Kanalları'] },
    en: { title: 'Content & Communications', subs: ['9.1 Content Strategy Framework','9.2 Storytelling & Brand Story','9.3 Content Production System','9.4 Distribution Strategy','9.5 PR & Reputation Management','9.6 Communication Channels'] },
  },
  {
    id: 10, file: 'b10',
    emoji: '📈',
    tr: { title: 'Data, Analitik ve Karar Alma', subs: ['10.1 Temel Metrikler ve KPI\'lar','10.2 Marketing Dashboard\'ları','10.3 Atıf Modelleri','10.4 Veri Analizi Framework\'ü','10.5 Deneyler ve A/B Testler','10.6 Karar Alma Mekanizması'] },
    en: { title: 'Data, Analytics & Decision Making', subs: ['10.1 Core Metrics & KPIs','10.2 Marketing Dashboards','10.3 Attribution Models','10.4 Data Analysis Framework','10.5 Experiments & A/B Tests','10.6 Decision-Making Mechanism'] },
  },
  {
    id: 11, file: 'b11',
    emoji: '🏗️',
    tr: { title: 'Marketing Operasyonları', subs: ['11.1 Ekip Yapısı ve Roller','11.2 İş Akışları ve Süreçler','11.3 Araçlar ve Teknoloji Stack\'i','11.4 Bütçe Planlaması','11.5 Kampanya Yönetimi','11.6 Dokümantasyon ve Bilgi Yönetimi'] },
    en: { title: 'Marketing Operations', subs: ['11.1 Team Structure & Roles','11.2 Workflows & Processes','11.3 Tools & Technology Stack','11.4 Budget Planning','11.5 Campaign Management','11.6 Documentation & Knowledge Management'] },
  },
  {
    id: 12, file: 'b12',
    emoji: '🤝',
    tr: { title: 'Ortaklıklar ve Ekosistem', subs: ['12.1 Stratejik Ortaklıklar','12.2 Influencer ve Yaratıcı Ortaklıklar','12.3 Affiliate Programları','12.4 B2B ve Çapraz Pazarlama','12.5 Topluluk ve Ağ Geliştirme'] },
    en: { title: 'Partnerships & Ecosystem', subs: ['12.1 Strategic Partnerships','12.2 Influencer & Creator Partnerships','12.3 Affiliate Programs','12.4 B2B & Cross-Marketing','12.5 Community & Network Development'] },
  },
  {
    id: 13, file: 'b13',
    emoji: '🚀',
    tr: { title: 'Ölçekleme ve Optimizasyon', subs: ['13.1 Ölçekleme Stratejisi','13.2 Yeni Pazarlara Giriş','13.3 Marka Evrimi','13.4 Performans Optimizasyonu','13.5 Otomasyon ve Yapay Zeka Kullanımı'] },
    en: { title: 'Scaling & Optimization', subs: ['13.1 Scaling Strategy','13.2 Entering New Markets','13.3 Brand Evolution','13.4 Performance Optimization','13.5 Automation & AI Usage'] },
  },
  {
    id: 14, file: 'b14',
    emoji: '⚖️',
    tr: { title: 'Yönetişim ve En İyi Uygulamalar', subs: ['14.1 Marketing Standartları','14.2 Marka Koruması','14.3 Uyumluluk ve Düzenlemeler','14.4 Risk Yönetimi','14.5 Kriz Yönetimi'] },
    en: { title: 'Governance & Best Practices', subs: ['14.1 Marketing Standards','14.2 Brand Protection','14.3 Compliance & Regulations','14.4 Risk Management','14.5 Crisis Management'] },
  },
  {
    id: 15, file: 'b15',
    emoji: '🗓️',
    tr: { title: 'Uygulama Yol Haritası', subs: ['15.1 Gün 0 Denetimi','15.2 İlk 30 Gün','15.3 Gün 30-60','15.4 Gün 60-90','15.5 Gün 90-180','15.6 Gün 180-365','15.7 Karar Ağaçları ve Pivot Kriterleri'] },
    en: { title: 'Execution Roadmap', subs: ['15.1 Day 0 Audit','15.2 First 30 Days','15.3 Days 30-60','15.4 Days 60-90','15.5 Days 90-180','15.6 Days 180-365','15.7 Decision Trees & Pivot Criteria'] },
  },
];

const UI = {
  tr: {
    subtitle: 'MARKETING PLAYBOOK',
    search: 'Ara...',
    glossary: 'Terimler Sözlüğü',
    references: 'Kaynakça',
    chapter: 'Bölüm',
    of: '/',
    tip: 'İpucu: Kısaltmaların üzerine gelerek açıklamalarını görebilirsiniz.',
    tipLink: 'Tüm terimleri gör →',
    glossaryTitle: 'Terimler Sözlüğü',
    referencesTitle: 'Kaynakça',
    noResults: 'Sonuç bulunamadı.',
    searchPlaceholder: 'Ara...',
    print: 'Yazdır',
  },
  en: {
    subtitle: 'MARKETING PLAYBOOK',
    search: 'Search...',
    glossary: 'Glossary',
    references: 'References',
    chapter: 'Chapter',
    of: '/',
    tip: 'Tip: Hover over abbreviations to see their definitions.',
    tipLink: 'View all terms →',
    glossaryTitle: 'Glossary',
    referencesTitle: 'References',
    noResults: 'No results found.',
    searchPlaceholder: 'Search...',
    print: 'Print',
  },
};

// ─── Glossary Tooltip ──────────────────────────────────────────────────────────
function addGlossaryTooltips(html, glossary) {
  if (!glossary || !html) return html;
  const terms = Object.keys(glossary).sort((a, b) => b.length - a.length);
  let result = html;
  for (const term of terms) {
    const def = glossary[term];
    const desc = def.description || def.tr || '';
    const escaped = desc.replace(/"/g, '&quot;');
    const regex = new RegExp(`\\b(${term})\\b(?![^<]*>)(?![^<]*</a)`, 'g');
    result = result.replace(regex,
      `<abbr title="${escaped}" class="glossary-term">${term}</abbr>`
    );
  }
  return result;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function PlaybookApp() {
  const [lang, setLang] = useState('tr');
  const [activeChapter, setActiveChapter] = useState(1);
  const [expandedChapters, setExpandedChapters] = useState({ 1: true });
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [glossary, setGlossary] = useState(null);
  const [references, setReferences] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchIndex, setSearchIndex] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [processedContent, setProcessedContent] = useState('');
  const contentRef = useRef(null);
  const searchRef = useRef(null);
  const ui = UI[lang];

  // Load glossary, references, search-index once
  useEffect(() => {
    fetch('/content/glossary.json').then(r => r.json()).then(setGlossary).catch(() => {});
    fetch('/content/references.json').then(r => r.json()).then(setReferences).catch(() => {});
    fetch('/content/search-index.json').then(r => r.json()).then(setSearchIndex).catch(() => {});
  }, []);

  // Load chapter content when lang or chapter changes
  useEffect(() => {
    const chapter = CHAPTERS.find(c => c.id === activeChapter);
    if (!chapter) return;
    setLoading(true);
    // TR (original): /content/b1.json  |  EN: /content/en/b1.json
    const path = lang === 'en'
      ? `/content/en/${chapter.file}.json`
      : `/content/${chapter.file}.json`;
    fetch(path)
      .then(r => { if (!r.ok) throw new Error('not found'); return r.json(); })
      .then(data => { setContent(data.html); setLoading(false); })
      .catch(() => {
        // fallback to base content if lang-specific not found
        fetch(`/content/${chapter.file}.json`)
          .then(r => r.json())
          .then(data => { setContent(data.html); setLoading(false); })
          .catch(() => setLoading(false));
      });
  }, [activeChapter, lang]);

  // Process content with glossary tooltips
  useEffect(() => {
    if (!content) return;
    setProcessedContent(glossary ? addGlossaryTooltips(content, glossary) : content);
  }, [content, glossary]);

  // Scroll to top on chapter change
  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [activeChapter]);

  // Scroll progress
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const onScroll = () => {
      const pct = el.scrollTop / (el.scrollHeight - el.clientHeight);
      setScrollProgress(Math.min(100, Math.max(0, pct * 100)));
    };
    el.addEventListener('scroll', onScroll);
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard shortcut Cmd/Ctrl+K → search
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowSearch(true);
        setTimeout(() => searchRef.current?.focus(), 50);
      }
      if (e.key === 'Escape') { setShowSearch(false); setSearchQuery(''); setSearchResults([]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Search
  const doSearch = useCallback((q) => {
    setSearchQuery(q);
    if (!q.trim() || !searchIndex) { setSearchResults([]); return; }
    const lower = q.toLowerCase();
    const results = searchIndex
      .filter(item => item.text.toLowerCase().includes(lower) || item.headings?.some(h => h.toLowerCase().includes(lower)))
      .slice(0, 8)
      .map(item => {
        const chapter = CHAPTERS.find(c => c.id === item.id);
        const idx = item.text.toLowerCase().indexOf(lower);
        const snippet = item.text.slice(Math.max(0, idx - 40), idx + 100).replace(/\s+/g, ' ');
        return { id: item.id, title: chapter?.[lang]?.title || '', snippet };
      });
    setSearchResults(results);
  }, [searchIndex, lang]);

  const goToChapter = (id) => {
    setActiveChapter(id);
    setExpandedChapters(prev => ({ ...prev, [id]: true }));
    setShowSearch(false);
    setShowGlossary(false);
    setShowReferences(false);
    setMobileSidebarOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const toggleChapter = (id) => {
    setExpandedChapters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const switchLang = (newLang) => {
    setLang(newLang);
    // content will reload via useEffect
  };

  const currentChapter = CHAPTERS.find(c => c.id === activeChapter);
  const currentTitle = currentChapter?.[lang]?.title || '';

  // ── Sidebar ──────────────────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E94560] to-[#1A1A2E] flex items-center justify-center">
            <span className="text-white text-sm font-bold">Z</span>
          </div>
          {!sidebarCollapsed && (
            <div>
              <div className="font-bold text-sm text-gray-900">Zeela Ventures</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest">{ui.subtitle}</div>
            </div>
          )}
        </div>
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="text-gray-400 hover:text-gray-600 hidden lg:block"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={sidebarCollapsed ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'} />
          </svg>
        </button>
        <button
          onClick={() => setMobileSidebarOpen(false)}
          className="text-gray-400 lg:hidden"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Lang Toggle */}
      {!sidebarCollapsed && (
        <div className="px-4 pt-3 pb-1">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => switchLang('tr')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${lang === 'tr' ? 'bg-white text-[#E94560] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              🇹🇷 TR
            </button>
            <button
              onClick={() => switchLang('en')}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${lang === 'en' ? 'bg-white text-[#E94560] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              🇬🇧 EN
            </button>
          </div>
        </div>
      )}

      {/* Search button */}
      {!sidebarCollapsed && (
        <div className="px-4 py-3">
          <button
            onClick={() => { setShowSearch(true); setTimeout(() => searchRef.current?.focus(), 50); }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-400 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="flex-1 text-left">{ui.search}</span>
            <kbd className="text-[10px] bg-gray-200 text-gray-500 px-1.5 py-0.5 rounded">⌘K</kbd>
          </button>
        </div>
      )}

      {/* Chapter list */}
      <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-0.5">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          const isExpanded = expandedChapters[ch.id];
          const chData = ch[lang];
          return (
            <div key={ch.id}>
              <button
                onClick={() => { goToChapter(ch.id); toggleChapter(ch.id); }}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#E94560]/10 text-[#E94560]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span className="text-base leading-none">{ch.emoji}</span>
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1 text-left truncate">{chData.title}</span>
                    <svg
                      className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </>
                )}
              </button>
              {isExpanded && !sidebarCollapsed && chData.subs.length > 0 && (
                <div className="ml-8 mt-1 mb-2 space-y-0.5 border-l-2 border-gray-100 pl-3">
                  {chData.subs.map((sub, i) => (
                    <button
                      key={i}
                      onClick={() => goToChapter(ch.id)}
                      className="block w-full text-left text-xs text-gray-500 hover:text-[#E94560] py-1 transition truncate"
                    >
                      <span className="font-medium text-gray-400 mr-1">{sub.split(' ')[0]}</span>
                      {sub.split(' ').slice(1).join(' ')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer links */}
      {!sidebarCollapsed && (
        <div className="border-t border-gray-100 px-3 py-3 space-y-1">
          <button
            onClick={() => { setShowGlossary(true); setShowReferences(false); }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition"
          >
            <span>📖</span>
            <span>{ui.glossary}</span>
            <span className="ml-auto text-xs text-gray-400">{glossary ? Object.keys(glossary).length : ''}</span>
          </button>
          <button
            onClick={() => { setShowReferences(true); setShowGlossary(false); }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition"
          >
            <span>🔗</span>
            <span>{ui.references}</span>
          </button>
        </div>
      )}

      {/* Progress */}
      {!sidebarCollapsed && (
        <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between text-xs text-gray-400">
          <span>{ui.chapter} {activeChapter}{ui.of}{CHAPTERS.length}</span>
          <span>{Math.round(scrollProgress)}%</span>
        </div>
      )}
    </div>
  );

  // ── Glossary panel ───────────────────────────────────────────────────────────
  const GlossaryPanel = () => (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📖 {ui.glossaryTitle}</h2>
        <button onClick={() => setShowGlossary(false)} className="text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      {glossary && (
        <div className="grid grid-cols-1 gap-3">
          {Object.entries(glossary).map(([term, def]) => (
            <div key={term} className="flex gap-4 py-3 border-b border-gray-100">
              <div className="w-20 flex-shrink-0">
                <span className="inline-block bg-[#E94560]/10 text-[#E94560] text-xs font-bold px-2 py-1 rounded">
                  {term}
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-800">{def.en}</div>
                <div className="text-xs text-gray-500 mt-0.5">{def.description || def.tr}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // ── References panel ─────────────────────────────────────────────────────────
  const ReferencesPanel = () => (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">🔗 {ui.referencesTitle}</h2>
        <button onClick={() => setShowReferences(false)} className="text-gray-400 hover:text-gray-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      {references && references.map((cat, i) => (
        <div key={i} className="mb-8">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
            {lang === 'en' ? cat.category : cat.category}
          </h3>
          <div className="space-y-4">
            {cat.items.map((item, j) => (
              <div key={j} className="flex gap-3">
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-800">
                    <a href={item.url} target="_blank" rel="noopener noreferrer"
                      className="hover:text-[#E94560] transition">{item.title}</a>
                    {item.author && item.author !== '—' && (
                      <span className="text-gray-400 font-normal"> — {item.author}</span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                  <div className="text-xs text-gray-300 mt-0.5">{item.ref}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        .glossary-term {
          text-decoration: underline dotted #E94560;
          cursor: help;
        }
        .content-area table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.25rem 0;
          font-size: 0.875rem;
        }
        .content-area table td, .content-area table th {
          border: 1px solid #e5e7eb;
          padding: 0.625rem 0.875rem;
          text-align: left;
          vertical-align: top;
        }
        .content-area table tr:first-child td {
          background: #f9fafb;
          font-weight: 600;
          color: #374151;
        }
        .content-area p { margin: 0.75rem 0; line-height: 1.7; color: #374151; }
        .content-area ul { margin: 0.75rem 0 0.75rem 1.5rem; }
        .content-area li { margin: 0.375rem 0; color: #374151; line-height: 1.6; }
        .content-area strong { color: #111827; font-weight: 600; }
        .content-area h2, .content-area h3 { margin: 1.5rem 0 0.5rem; color: #111827; }
        .content-area abbr { text-decoration-skip-ink: none; }
        @media print {
          aside, .no-print { display: none !important; }
          .content-area { padding: 0; }
        }
      `}</style>

      <div className="flex h-screen bg-white overflow-hidden">
        {/* Desktop sidebar */}
        <aside
          className={`hidden lg:flex flex-col border-r border-gray-200 bg-white transition-all duration-200 flex-shrink-0 ${
            sidebarCollapsed ? 'w-16' : 'w-72'
          }`}
        >
          <SidebarContent />
        </aside>

        {/* Mobile sidebar overlay */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div className="fixed inset-0 bg-black/30" onClick={() => setMobileSidebarOpen(false)} />
            <aside className="relative flex flex-col w-72 bg-white h-full z-50 shadow-xl">
              <SidebarContent />
            </aside>
          </div>
        )}

        {/* Main content area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Top bar */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-200 bg-white no-print flex-shrink-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <nav className="flex items-center gap-1.5 text-sm text-gray-500 min-w-0">
              <span className="font-medium text-gray-700 truncate">
                {lang === 'tr' ? 'Playbook' : 'Playbook'}
              </span>
              <span>/</span>
              <span className="text-[#E94560] font-semibold truncate">
                {currentChapter?.emoji} {lang === 'tr' ? `Bölüm ${activeChapter}: ${currentTitle}` : `Chapter ${activeChapter}: ${currentTitle}`}
              </span>
            </nav>
            <div className="ml-auto flex items-center gap-2">
              {/* Lang toggle — top bar version (mobile visible) */}
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5 lg:hidden">
                <button
                  onClick={() => switchLang('tr')}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${lang === 'tr' ? 'bg-white text-[#E94560] shadow-sm' : 'text-gray-500'}`}
                >
                  TR
                </button>
                <button
                  onClick={() => switchLang('en')}
                  className={`px-2 py-1 text-xs font-semibold rounded-md transition-all ${lang === 'en' ? 'bg-white text-[#E94560] shadow-sm' : 'text-gray-500'}`}
                >
                  EN
                </button>
              </div>
              <button
                onClick={() => window.print()}
                title={ui.print}
                className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
              </button>
              <button
                onClick={() => { setShowSearch(true); setTimeout(() => searchRef.current?.focus(), 50); }}
                className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-0.5 bg-gray-100 no-print flex-shrink-0">
            <div
              className="h-full bg-gradient-to-r from-[#E94560] to-[#1A1A2E] transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Content */}
          <div ref={contentRef} className="flex-1 overflow-y-auto">
            {showGlossary ? (
              <GlossaryPanel />
            ) : showReferences ? (
              <ReferencesPanel />
            ) : (
              <div className="max-w-3xl mx-auto px-6 py-8">
                {/* Glossary tip */}
                {glossary && (
                  <div className="mb-6 flex items-start gap-2 text-sm text-gray-500 bg-amber-50 border border-amber-100 rounded-lg px-4 py-3 no-print">
                    <span>💡</span>
                    <span>
                      <strong>{lang === 'tr' ? 'İpucu:' : 'Tip:'}</strong>{' '}
                      {lang === 'tr'
                        ? 'Kısaltmaların üzerine gelerek açıklamalarını görebilirsiniz. '
                        : 'Hover over abbreviations to see their definitions. '}
                      <button
                        onClick={() => setShowGlossary(true)}
                        className="text-[#E94560] hover:underline font-medium"
                      >
                        {ui.tipLink}
                      </button>
                    </span>
                  </div>
                )}

                {loading ? (
                  <div className="flex items-center justify-center py-24">
                    <div className="w-8 h-8 border-2 border-[#E94560] border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : (
                  <div
                    className="content-area prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: processedContent }}
                  />
                )}
              </div>
            )}
          </div>

          {/* Chapter nav arrows */}
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 bg-white no-print flex-shrink-0">
            <button
              onClick={() => activeChapter > 1 && goToChapter(activeChapter - 1)}
              disabled={activeChapter === 1}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {activeChapter > 1 && CHAPTERS.find(c => c.id === activeChapter - 1)?.[lang]?.title}
            </button>
            <button
              onClick={() => activeChapter < CHAPTERS.length && goToChapter(activeChapter + 1)}
              disabled={activeChapter === CHAPTERS.length}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition"
            >
              {activeChapter < CHAPTERS.length && CHAPTERS.find(c => c.id === activeChapter + 1)?.[lang]?.title}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </main>
      </div>

      {/* Search modal */}
      {showSearch && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => { setShowSearch(false); setSearchQuery(''); setSearchResults([]); }} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-xl overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
              <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={e => doSearch(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="flex-1 text-sm outline-none text-gray-700 placeholder-gray-400"
              />
              <kbd className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded">Esc</kbd>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {searchResults.length === 0 && searchQuery && (
                <div className="px-4 py-8 text-sm text-gray-400 text-center">{ui.noResults}</div>
              )}
              {searchResults.map((r, i) => (
                <button
                  key={i}
                  onClick={() => goToChapter(r.id)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-50 transition"
                >
                  <div className="text-sm font-semibold text-gray-800">
                    {CHAPTERS.find(c => c.id === r.id)?.emoji} {r.title}
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5 line-clamp-2">...{r.snippet}...</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
