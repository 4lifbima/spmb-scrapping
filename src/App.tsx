import { useState, useEffect, useMemo } from 'react';
import { Moon, Sun, Search, GraduationCap, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import rawData from './data.json';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [page, setPage] = useState(1);
  const itemsPerPage = 21;

  const filteredData = useMemo(() => {
    let result = rawData;
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = rawData.filter(item => item.name.toLowerCase().includes(lowerSearch));
    }
    return result;
  }, [search]);

  const displayedData = useMemo(() => {
    return filteredData.slice(0, page * itemsPerPage);
  }, [filteredData, page]);

  // Reset pagination when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemAnim = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen text-foreground selection:bg-primary-600/30">
      {/* Navbar */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "glass-panel rounded-b-3xl border-t-0" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-600/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">SPMB Sulteng</h1>
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider">Dinas Pendidikan</p>
            </div>
          </div>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={cn(
              "p-2.5 rounded-full border shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary-500",
              isScrolled ? "glass-panel-hover" : "hover:bg-card border-transparent hover:border"
            )}
            style={{ borderColor: isScrolled ? 'var(--border)' : 'transparent' }}
          >
            <AnimatePresence mode="wait">
              {darkMode ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Sun className="w-5 h-5 text-yellow-400" />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Moon className="w-5 h-5 text-slate-700" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block py-1 px-3 rounded-full bg-primary-50 text-primary-600 text-xs font-semibold tracking-wide uppercase mb-6 dark:bg-primary-900/30 dark:text-primary-400 border border-primary-100 dark:border-primary-800">
              Tahun Ajaran Baru
            </span>
          </motion.div>
          <motion.h2 
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight mb-6"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          >
            Rincian Daya Tampung <span className="text-primary-600 italic">Sekolah</span>
          </motion.h2>
          <motion.p 
            className="text-text-muted text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
          >
            Kapasitas per sekolah berdasarkan Jalur Pendaftaran yang disahkan oleh Dinas Pendidikan Provinsi Sulawesi Tengah.
          </motion.p>
        </div>

        {/* Controls Section */}
        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Search */}
          <div className="relative w-full sm:max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-text-muted" />
            </div>
            <input
              type="text"
              placeholder="Cari nama sekolah..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border rounded-2xl leading-5 glass-panel placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all shadow-sm"
              style={{ borderColor: 'var(--border)' }}
            />
          </div>

          {/* View Toggle */}
          <div className="hidden sm:flex glass-panel p-1 rounded-xl border shadow-sm" style={{ borderColor: 'var(--border)' }}>
            <button
              onClick={() => setViewMode('table')}
              className={cn(
                "p-2 rounded-lg flex items-center transition-all",
                viewMode === 'table' ? "bg-white/50 dark:bg-black/20 shadow-sm text-primary-600" : "text-text-muted hover:text-foreground"
              )}
            >
              <List className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Table</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-lg flex items-center transition-all",
                viewMode === 'grid' ? "bg-white/50 dark:bg-black/20 shadow-sm text-primary-600" : "text-text-muted hover:text-foreground"
              )}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Grid</span>
            </button>
          </div>
        </motion.div>

        {/* Render Data */}
        <AnimatePresence mode="wait">
          {displayedData.length === 0 ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-20 h-20 rounded-full glass-panel border flex items-center justify-center mb-4" style={{ borderColor: 'var(--border)' }}>
                <Search className="w-8 h-8 text-text-muted opacity-50" />
              </div>
              <h3 className="text-xl font-medium mb-2">Sekolah tidak ditemukan</h3>
              <p className="text-text-muted">Gunakan kata kunci lain atau periksa ejaan Anda.</p>
            </motion.div>
          ) : viewMode === 'table' ? (
            <motion.div 
              key="table"
              className="glass-panel rounded-3xl border overflow-hidden hidden sm:block"
              style={{ borderColor: 'var(--border)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                      <th className="py-5 px-6 font-semibold text-sm uppercase tracking-wider text-text-muted w-16">No</th>
                      <th className="py-5 px-6 font-semibold text-sm uppercase tracking-wider text-text-muted">Nama Sekolah</th>
                      <th className="py-5 px-6 font-semibold text-sm text-center uppercase tracking-wider text-text-muted border-l" style={{ borderColor: 'var(--border)' }}>Total<br/><span className="text-xs opacity-70">Kelas</span></th>
                      <th className="py-5 px-6 font-semibold text-sm text-center uppercase tracking-wider text-primary-600 bg-primary-50/50 dark:bg-primary-900/10">Daya<br/><span className="text-xs opacity-70">Tampung</span></th>
                      <th className="py-5 px-6 font-semibold text-sm text-center uppercase tracking-wider text-text-muted border-l" style={{ borderColor: 'var(--border)' }}>Domisili<br/><span className="text-xs opacity-70">35%</span></th>
                      <th className="py-5 px-6 font-semibold text-sm text-center uppercase tracking-wider text-text-muted">Prestasi<br/><span className="text-xs opacity-70">30%</span></th>
                      <th className="py-5 px-6 font-semibold text-sm text-center uppercase tracking-wider text-text-muted">Afirmasi<br/><span className="text-xs opacity-70">30%</span></th>
                      <th className="py-5 px-6 font-semibold text-sm text-center uppercase tracking-wider text-text-muted">Mutasi<br/><span className="text-xs opacity-70">5%</span></th>
                    </tr>
                  </thead>
                  <motion.tbody variants={container} initial="hidden" animate="show" className="divide-y" style={{ divideColor: 'var(--border)' }}>
                    {displayedData.map((item, idx) => (
                      <motion.tr variants={itemAnim} key={item.no} className="hover:bg-primary-50/30 dark:hover:bg-primary-900/10 transition-colors group">
                        <td className="py-5 px-6 text-sm text-text-muted font-mono">{item.no}</td>
                        <td className="py-5 px-6 border-r" style={{ borderColor: 'var(--border)' }}>
                          <span className="font-semibold text-foreground group-hover:text-primary-600 transition-colors">{item.name}</span>
                        </td>
                        <td className="py-5 px-6 text-center border-r bg-black/5 dark:bg-white/5" style={{ borderColor: 'var(--border)' }}>
                          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg glass-panel font-mono text-sm">{item.totalKelas}</span>
                        </td>
                        <td className="py-5 px-6 text-center border-r bg-primary-50/30 dark:bg-primary-900/10" style={{ borderColor: 'var(--border)' }}>
                          <span className="font-bold text-primary-600 text-lg font-mono">{item.totalDayaTampung}</span>
                        </td>
                        <td className="py-5 px-6 text-center"><span className="text-sm font-mono text-text-muted group-hover:text-foreground transition-colors">{item.kuotaDomisili}</span></td>
                        <td className="py-5 px-6 text-center"><span className="text-sm font-mono text-text-muted group-hover:text-foreground transition-colors">{item.kuotaPrestasi}</span></td>
                        <td className="py-5 px-6 text-center"><span className="text-sm font-mono text-text-muted group-hover:text-foreground transition-colors">{item.kuotaAfirmasi}</span></td>
                        <td className="py-5 px-6 text-center"><span className="text-sm font-mono text-text-muted group-hover:text-foreground transition-colors">{item.kuotaMutasi}</span></td>
                      </motion.tr>
                    ))}
                  </motion.tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="grid"
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayedData.map((item, idx) => (
                <GridCard key={item.no} item={item} idx={idx} />
              ))}
            </motion.div>
          )}

          {/* Render Mobile View Always Below (Hidden on Desktop) */}
          {displayedData.length > 0 && viewMode === 'table' && (
            <motion.div 
              key="mobile-grid"
              variants={container}
              initial="hidden"
              animate="show"
              className="sm:hidden grid grid-cols-1 gap-4"
            >
              {displayedData.map((item, idx) => (
                <GridCard key={item.no} item={item} idx={idx} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load More Button */}
        {displayedData.length < filteredData.length && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setPage(p => p + 1)}
              className="px-8 py-3 rounded-2xl glass-panel-hover border transition-all font-medium text-sm text-primary-600"
              style={{ borderColor: 'var(--border)' }}
            >
              Tampilkan Lebih Banyak
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

function GridCard({ item, idx }: { item: any; idx: number }) {
  const itemAnim = {
    hidden: { opacity: 0, y: 15, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={itemAnim} className="glass-panel glass-panel-hover rounded-[2rem] p-6 transition-all duration-300 group">
      <div className="flex gap-4 items-start mb-6">
        <div className="w-12 h-12 shrink-0 rounded-2xl bg-primary-50 dark:bg-primary-900/40 text-primary-600 flex flex-col items-center justify-center border border-primary-100 dark:border-primary-800/50">
          <span className="text-[9px] uppercase font-bold tracking-widest opacity-60">No</span>
          <span className="font-bold text-sm font-mono leading-none">{item.no}</span>
        </div>
        <div className="pt-1">
          <h3 className="font-serif font-bold text-xl leading-tight group-hover:text-primary-600 transition-colors">{item.name}</h3>
        </div>
      </div>

      <div className="flex items-center justify-between p-5 bg-black/5 dark:bg-white/5 rounded-2xl border mb-6" style={{ borderColor: 'var(--border)' }}>
        <div>
          <p className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-1.5">DT Keseluruhan</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-light font-mono text-primary-600 tracking-tight">{item.totalDayaTampung}</span>
            <span className="text-xs text-text-muted font-medium uppercase">Siswa</span>
          </div>
        </div>
        <div className="h-12 w-[1px] bg-border mx-4" style={{ backgroundColor: 'var(--border)' }}></div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-semibold text-text-muted uppercase tracking-widest mb-1.5">Kelas</span>
          <span className="text-xl font-medium font-mono text-foreground">{item.totalKelas}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <MiniStat label="Domisili (35%)" value={item.kuotaDomisili} />
        <MiniStat label="Prestasi (30%)" value={item.kuotaPrestasi} />
        <MiniStat label="Afirmasi (30%)" value={item.kuotaAfirmasi} />
        <MiniStat label="Mutasi (5%)" value={item.kuotaMutasi} />
      </div>
    </motion.div>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-black/5 dark:bg-white/5 border rounded-2xl px-4 py-3 flex flex-col justify-between items-start gap-1 p-3 transition-colors group-hover:bg-white/40 dark:group-hover:bg-black/40" style={{ borderColor: 'var(--border)' }}>
      <span className="text-[9px] uppercase font-bold text-text-muted tracking-wider">{label}</span>
      <span className="font-mono text-lg text-foreground font-medium">{value}</span>
    </div>
  );
}
