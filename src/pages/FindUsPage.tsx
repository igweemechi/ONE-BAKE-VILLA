import { useMemo, useState } from 'react';
import { Clock, ExternalLink, MapPin, Navigation, Phone, Search } from 'lucide-react';
import { STORE_OUTLETS } from '../data/stores';
import { usePageMeta } from '../context/StoreContext';

const REGIONS = ['All', 'Lagos Mainland', 'Lagos Island', 'Ogun State', 'Port Harcourt', 'Uyo'] as const;

export function FindUsPage() {
  usePageMeta(
    'Find Our Outlets | OneBakeVilla Locations',
    'Visit any OneBakeVilla bakery outlet across Lagos Mainland, Lagos Island, Magboro, Port Harcourt, and Uyo. View opening hours and get directions.'
  );

  const [region, setRegion] = useState<(typeof REGIONS)[number]>('All');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(STORE_OUTLETS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORE_OUTLETS.filter((o) => {
      if (region !== 'All' && o.region !== region) return false;
      if (q && !`${o.name} ${o.address} ${o.region}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [region, query]);

  const activeOutlet = STORE_OUTLETS.find((o) => o.id === selectedId) ?? filtered[0] ?? STORE_OUTLETS[0];

  const mapsUrl = (outlet: (typeof STORE_OUTLETS)[number]) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `OneBakeVilla ${outlet.address}`
    )}`;

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#47180e] dark:text-[#E8A889] mb-1.5">
            Store Directory
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1715] dark:text-[#F5EFEA]">
            Find a OneBakeVilla Outlet
          </h1>
          <p className="text-sm sm:text-base text-[#6B625B] dark:text-[#BFAEA6] mt-2">
            Walk in for ready-today celebration cakes, banana loaves, and cupcakes, or select an outlet for free 45-minute pickup.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#6B625B] dark:text-[#BFAEA6] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search street or area..."
            aria-label="Search store locations"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#120B09] text-[#1A1715] dark:text-[#F5EFEA] text-sm"
          />
        </div>
      </div>

      {/* Region Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              region === r
                ? 'bg-[#47180e] dark:bg-[#7D2E1D] text-white'
                : 'bg-[#F8F4EE] dark:bg-[#1D1310] text-[#6B625B] dark:text-[#BFAEA6] hover:text-[#1A1715] dark:hover:text-[#F5EFEA]'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Outlet List */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((outlet) => {
            const isSelected = outlet.id === activeOutlet.id;
            return (
              <div
                key={outlet.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'border-[#47180e] dark:border-[#E8A889] bg-[#F8F4EE] dark:bg-[#271A16]'
                    : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#1A110E] hover:border-black/25 dark:hover:border-white/25'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#47180e] dark:text-[#E8A889]">
                        {outlet.region} {outlet.isFlagship ? '· Flagship' : ''}
                      </p>
                      <h2 className="font-display text-base font-bold text-[#1A1715] dark:text-[#F5EFEA] mt-0.5">
                        {outlet.name}
                      </h2>
                    </div>
                  </div>
                  <p className="text-xs text-[#6B625B] dark:text-[#BFAEA6] flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="w-3.5 h-3.5 text-[#47180e] dark:text-[#E8A889] shrink-0 mt-0.5" />
                    <span>{outlet.address}</span>
                  </p>
                  <p className="text-xs text-[#6B625B] dark:text-[#BFAEA6] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{outlet.hours}</span>
                  </p>
                  <p className="text-xs text-[#1A1715] dark:text-[#F5EFEA] flex items-center gap-1.5 font-medium">
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{outlet.phone}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-black/[0.07] dark:border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setSelectedId(outlet.id)}
                    className="flex-1 py-2 px-3 rounded-lg bg-white dark:bg-[#120B09] border border-black/10 dark:border-white/15 hover:border-black/30 dark:hover:border-white/30 text-xs font-semibold text-[#1A1715] dark:text-[#F5EFEA] cursor-pointer"
                  >
                    Preview Map
                  </button>
                  <a
                    href={mapsUrl(outlet)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-2 px-3 rounded-lg bg-[#47180e] hover:bg-[#5E2215] dark:bg-[#7D2E1D] dark:hover:bg-[#943824] text-white text-xs font-semibold"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Map Focus Panel */}
        <aside className="lg:col-span-5 bg-[#F8F4EE] dark:bg-[#1D1310] rounded-3xl border border-black/10 dark:border-white/10 overflow-hidden lg:sticky lg:top-28">
          <div className="aspect-[4/3] w-full bg-[#EFE8DC] dark:bg-[#271A16] relative">
            <iframe
              title={`Map of ${activeOutlet.name}`}
              src={`https://maps.google.com/maps?q=${activeOutlet.coordinates.lat},${activeOutlet.coordinates.lng}&z=15&output=embed`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="p-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#47180e] dark:text-[#E8A889]">
              Selected Outlet · {activeOutlet.pickupReady}
            </p>
            <h3 className="font-display text-xl font-bold text-[#1A1715] dark:text-[#F5EFEA]">{activeOutlet.name}</h3>
            <p className="text-sm text-[#6B625B] dark:text-[#BFAEA6]">{activeOutlet.address}</p>
            <p className="text-xs text-[#6B625B] dark:text-[#BFAEA6]">{activeOutlet.hours}</p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={mapsUrl(activeOutlet)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#47180e] hover:bg-[#5E2215] dark:bg-[#7D2E1D] text-white text-xs font-semibold"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`tel:${activeOutlet.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-[#120B09] border border-black/15 dark:border-white/15 text-xs font-semibold text-[#1A1715] dark:text-[#F5EFEA]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{activeOutlet.phone}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
