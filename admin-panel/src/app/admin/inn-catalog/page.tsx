'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Pill, Search, Plus, Filter, ShieldCheck, FileText, AlertCircle, CheckCircle2, Building, ArrowUpDown
} from 'lucide-react';

interface InnItem {
  id: string;
  innName: string;
  atcCode: string;
  category: string;
  maxDosagePerDay: string;
  contraindications: string[];
  registeredBrands: { name: string; manufacturer: string; avgPrice: number; inStock: boolean }[];
  status: 'APPROVED' | 'PENDING_REVIEW';
}

const INITIAL_INN_LIST: InnItem[] = [
  {
    id: 'inn-001',
    innName: 'Ibuprofen (Ибупрофен)',
    atcCode: 'M01AE01',
    category: 'Nosteroid yallig\'lanishga qarshi vositalar (NSAID)',
    maxDosagePerDay: '1200 mg / kun',
    contraindications: ['Oshqozon yarasi', 'Buyrak yetishmovchiligi', 'Homiladorlik (3-trimestr)'],
    registeredBrands: [
      { name: 'Ibuprofen Ozon', manufacturer: 'Ozon Farm', avgPrice: 12000, inStock: true },
      { name: 'Mig 400', manufacturer: 'Berlin-Chemie', avgPrice: 48000, inStock: true },
      { name: 'Nurofen Express', manufacturer: 'Reckitt Benckiser', avgPrice: 65000, inStock: true },
      { name: 'Advil', manufacturer: 'Pfizer', avgPrice: 85000, inStock: false },
    ],
    status: 'APPROVED',
  },
  {
    id: 'inn-002',
    innName: 'Paracetamol (Парацетамол)',
    atcCode: 'N02BE01',
    category: 'Analgetik va antipiretiklar',
    maxDosagePerDay: '4000 mg / kun',
    contraindications: ['Jigar etishmovchiligi', 'Surunkali alkogolizm'],
    registeredBrands: [
      { name: 'Paracetamol Borisov', manufacturer: 'Borisov', avgPrice: 5000, inStock: true },
      { name: 'Panadol Extra', manufacturer: 'GSK', avgPrice: 32000, inStock: true },
      { name: 'Efferalgan', manufacturer: 'UPSA', avgPrice: 28000, inStock: true },
    ],
    status: 'APPROVED',
  },
  {
    id: 'inn-003',
    innName: 'Amoxicillin (Амоксициллин)',
    atcCode: 'J01CA04',
    category: 'Antibiotiklar (Penitsillinlar)',
    maxDosagePerDay: '3000 mg / kun',
    contraindications: ['Penitsillinga allergiya', 'Infeatsion mononukleoz'],
    registeredBrands: [
      { name: 'Amoxicillin Sandoz', manufacturer: 'Sandoz', avgPrice: 35000, inStock: true },
      { name: 'Ospamox', manufacturer: 'Biochemie', avgPrice: 42000, inStock: true },
      { name: 'Amoxil', manufacturer: 'Hemofarm', avgPrice: 29000, inStock: false },
    ],
    status: 'APPROVED',
  },
  {
    id: 'inn-004',
    innName: 'Metformin (Метформин)',
    atcCode: 'A10BA02',
    category: 'Diabetga qarshi vositalar (Biguanidlar)',
    maxDosagePerDay: '2550 mg / kun',
    contraindications: ['Diabetik ketoatsidoz', 'Buyrak disfunksiyasi'],
    registeredBrands: [
      { name: 'Glucophage', manufacturer: 'Merck', avgPrice: 54000, inStock: true },
      { name: 'Siofor', manufacturer: 'Berlin-Chemie', avgPrice: 46000, inStock: true },
      { name: 'Metformin Richter', manufacturer: 'Gedeon Richter', avgPrice: 22000, inStock: true },
    ],
    status: 'APPROVED',
  },
];

export default function InnCatalogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [innList, setInnList] = useState<InnItem[]>(INITIAL_INN_LIST);
  const [selectedInn, setSelectedInn] = useState<InnItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredInn = innList.filter(item => {
    const matchesSearch = item.innName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.atcCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.registeredBrands.some(b => b.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCategory === 'ALL' || item.category.includes(selectedCategory);
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-transparent border border-blue-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                Arxiv — Global Data Core
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                UZINC MedArch Standard
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Yagona INN (XPN) Katalogi
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-2xl">
              Mamlakat bo'yicha ro'yxatga olingan Xalqaro Patentlanmagan Nomlar (INN) va ularga mos keladigan tijoriy brend analoglarining standartlashtirilgan milliy bazasi.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg shadow-blue-500/25 transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>Yangi INN Qo'shish</span>
          </button>
        </div>
      </div>

      {/* Stats Quick Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Jami INN Moddalari</p>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600">
              <Pill className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">1,482</p>
          <p className="text-xs text-emerald-500 mt-1 font-medium">↑ 100% Standartlashtirilgan</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Ro'yxatdagi Brendlar</p>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600">
              <Building className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">8,940</p>
          <p className="text-xs text-blue-500 mt-1 font-medium">Barcha dorixona omborlarida</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Korrupsiyadan Himoya</p>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">100% Active</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Brend yozish taqiqlangan</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">ATC Klassifikatsiya</p>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">14 Sinf</p>
          <p className="text-xs text-purple-500 mt-1 font-medium">WHO Standarti</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="glass-card p-4 rounded-2xl border border-gray-200/60 dark:border-gray-800 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="INN nomi, ATC kodi yoki brend bo'yicha..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs font-medium text-gray-600 dark:text-gray-300">
            <Filter className="w-4 h-4 text-blue-500" />
            <span>Toifa:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent focus:outline-none text-gray-900 dark:text-white font-semibold cursor-pointer"
            >
              <option value="ALL">Barchasi</option>
              <option value="Nosteroid">NSAID (Yallig'lanishga qarshi)</option>
              <option value="Analgetik">Analgetiklar</option>
              <option value="Antibiotiklar">Antibiotiklar</option>
              <option value="Diabetga">Diabet vositalari</option>
            </select>
          </div>
        </div>
      </div>

      {/* INN Directory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredInn.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 hover:border-blue-500/40 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-lg">
                    <Pill className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      {item.innName}
                    </h3>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                      ATC: {item.atcCode}
                    </span>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center gap-1 border border-emerald-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {item.status}
                </span>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">Farmakologik toifa:</span> {item.category}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">Maksimal sutkalik doza:</span> {item.maxDosagePerDay}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="text-[11px] text-rose-500 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> Qarshi ko'rsatmalar:
                  </span>
                  {item.contraindications.map((c, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[10px] bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Registered Commercial Brands Table */}
              <div className="mt-5 border-t border-gray-100 dark:border-gray-800 pt-3">
                <p className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center justify-between">
                  <span>Tizimda Ro'yxatdan O'tgan Tijoriy Brend Analoglar ({item.registeredBrands.length})</span>
                  <span className="text-[10px] text-gray-400 font-normal">MedArch POS Ombor Narxlari</span>
                </p>

                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {item.registeredBrands.map((brand, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800/40 text-xs border border-gray-100 dark:border-gray-800">
                      <div>
                        <span className="font-bold text-gray-900 dark:text-white">{brand.name}</span>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 block">{brand.manufacturer}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-blue-600 dark:text-blue-400">{brand.avgPrice.toLocaleString()} UZS</span>
                        <span className={`text-[10px] block font-medium ${brand.inStock ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {brand.inStock ? '● Omborda mavjud' : '○ Omborda tugagan'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedInn(item)}
              className="w-full mt-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/40 dark:bg-gray-800/40 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-xs font-semibold text-blue-600 dark:text-blue-400 transition-colors"
            >
              To'liq Farmakologik Malumotnomani Ko'rish
            </button>
          </motion.div>
        ))}
      </div>

      {/* Inn Detail Modal */}
      <AnimatePresence>
        {selectedInn && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card max-w-lg w-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl space-y-4"
            >
              <div className="flex justify-between items-start border-b border-gray-100 dark:border-gray-800 pb-3">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedInn.innName}</h3>
                  <p className="text-xs text-blue-500 font-mono">ATC KODI: {selectedInn.atcCode}</p>
                </div>
                <button
                  onClick={() => setSelectedInn(null)}
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-800"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300">Guruh:</h4>
                  <p className="text-gray-600 dark:text-gray-400">{selectedInn.category}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300">Tavsiya etilgan doza:</h4>
                  <p className="text-gray-600 dark:text-gray-400">{selectedInn.maxDosagePerDay}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300">Statistik Tijoriy Analoglar:</h4>
                  <div className="mt-2 space-y-2">
                    {selectedInn.registeredBrands.map((b, i) => (
                      <div key={i} className="flex justify-between p-2 rounded bg-gray-50 dark:bg-gray-800/60 text-xs">
                        <span>{b.name} ({b.manufacturer})</span>
                        <span className="font-bold text-blue-600">{b.avgPrice.toLocaleString()} UZS</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 dark:border-gray-800">
                <button
                  onClick={() => setSelectedInn(null)}
                  className="w-full py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700"
                >
                  Yopish
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
