'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BellRing, CheckCircle2, Clock, Calendar, Plus, Pill, ShieldCheck, AlertCircle, Trash2, Award
} from 'lucide-react';

interface PillSchedule {
  id: string;
  drugName: string;
  innName: string;
  dosage: string;
  timeSlot: 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
  time: string;
  instruction: string;
  taken: boolean;
  daysRemaining: number;
}

const INITIAL_PILLS: PillSchedule[] = [
  {
    id: 'p-01',
    drugName: 'Mig 400',
    innName: 'Ibuprofen',
    dosage: '1 tabletka (400mg)',
    timeSlot: 'MORNING',
    time: '08:00',
    instruction: 'Ovqatdan so\'ng 20 minut o\'tib',
    taken: true,
    daysRemaining: 4,
  },
  {
    id: 'p-02',
    drugName: 'Amoxicillin Sandoz',
    innName: 'Amoxicillin',
    dosage: '1 kapsula (500mg)',
    timeSlot: 'AFTERNOON',
    time: '14:00',
    instruction: 'Ko\'p suv bilan ichilsin',
    taken: false,
    daysRemaining: 2,
  },
  {
    id: 'p-03',
    drugName: 'Panadol Extra',
    innName: 'Paracetamol',
    dosage: '1 tabletka',
    timeSlot: 'EVENING',
    time: '20:00',
    instruction: 'Tana harorati 38°C dan oshganda',
    taken: false,
    daysRemaining: 5,
  },
];

export default function PillReminderPage() {
  const [pills, setPills] = useState<PillSchedule[]>(INITIAL_PILLS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDrug, setNewDrug] = useState({ drugName: '', dosage: '', time: '09:00', instruction: '' });

  const toggleTake = (id: string) => {
    setPills(prev => prev.map(p => p.id === id ? { ...p, taken: !p.taken } : p));
  };

  const deletePill = (id: string) => {
    setPills(prev => prev.filter(p => p.id !== id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDrug.drugName) return;
    const item: PillSchedule = {
      id: `p-${Date.now()}`,
      drugName: newDrug.drugName,
      innName: newDrug.drugName,
      dosage: newDrug.dosage || '1 tabletka',
      timeSlot: 'MORNING',
      time: newDrug.time,
      instruction: newDrug.instruction || 'Belgilangan tartibda',
      taken: false,
      daysRemaining: 7,
    };
    setPills(prev => [...prev, item]);
    setShowAddModal(false);
    setNewDrug({ drugName: '', dosage: '', time: '09:00', instruction: '' });
  };

  const takenCount = pills.filter(p => p.taken).length;
  const compliancePercentage = pills.length > 0 ? Math.round((takenCount / pills.length) * 100) : 100;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="glass-card p-6 md:p-8 rounded-2xl bg-gradient-to-r from-emerald-600/10 via-teal-600/5 to-transparent border border-emerald-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                Bemor SuperApp — Module 2.1
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                Pill Reminder System
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Aqlli Dori Eslatmalari (Pill Reminder)
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-2xl">
              Dorilarni vaqtida va belgilangan dozada qabul qilish uchun shaxsiy jadval va doza intizomi ko'rsatkichi.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium shadow-lg shadow-emerald-500/25 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span>Yangi Dori Qo'shish</span>
          </button>
        </div>
      </div>

      {/* Compliance Indicator Banner */}
      <div className="glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-extrabold text-2xl border border-emerald-500/20">
            {compliancePercentage}%
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              Bugungi Qabul Intizomi <Award className="w-5 h-5 text-amber-500" />
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
              Rejalashtirilgan {pills.length} ta doridan {takenCount} tasini vaqtida qabul qildingiz.
            </p>
          </div>
        </div>

        <div className="w-full md:w-64 bg-gray-100 dark:bg-gray-800 rounded-full h-3 overflow-hidden p-0.5 border border-gray-200 dark:border-gray-700">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${compliancePercentage}%` }}
          />
        </div>
      </div>

      {/* Daily Pill Timeline */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-500" />
          Bugungi Dori Qabul qilish Jadvali
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pills.map((pill) => (
            <motion.div
              key={pill.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`glass-card p-5 rounded-2xl border transition-all relative ${
                pill.taken
                  ? 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-gray-200/60 dark:border-gray-800'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    pill.taken ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 text-emerald-600'
                  }`}>
                    <Pill className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{pill.drugName}</h4>
                    <span className="text-[11px] text-gray-500 font-mono">XPN: {pill.innName}</span>
                  </div>
                </div>

                <button
                  onClick={() => deletePill(pill.id)}
                  className="text-gray-400 hover:text-rose-500 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <span className="text-gray-500 font-medium">Vaqti & Dozasi:</span>
                  <span className="font-bold text-gray-900 dark:text-white">{pill.time} | {pill.dosage}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">Ko'rsatma:</span> {pill.instruction}
                </p>
                <div className="flex justify-between items-center text-[11px] text-gray-400 pt-1">
                  <span>Qolgan kunlar: {pill.daysRemaining} kun</span>
                </div>
              </div>

              <button
                onClick={() => toggleTake(pill.id)}
                className={`w-full mt-4 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-2 ${
                  pill.taken
                    ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{pill.taken ? 'Qabul Qilindi ✓' : 'Qabul Qildim deb Belgilash'}</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Pill Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card max-w-md w-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl space-y-4"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Yangi Dori Eslatmasi Qo'shish</h3>
              <form onSubmit={handleAdd} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1">Dori / INN Nomi</label>
                  <input
                    type="text"
                    required
                    placeholder="Masalan: Ibuprofen 400mg"
                    value={newDrug.drugName}
                    onChange={e => setNewDrug({ ...newDrug, drugName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1">Dozasi</label>
                  <input
                    type="text"
                    placeholder="Masalan: 1 tabletka"
                    value={newDrug.dosage}
                    onChange={e => setNewDrug({ ...newDrug, dosage: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1">Qabul Vaqti</label>
                  <input
                    type="time"
                    value={newDrug.time}
                    onChange={e => setNewDrug({ ...newDrug, time: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-semibold mb-1">Qabul Yo'riqnomasi</label>
                  <input
                    type="text"
                    placeholder="Masalan: Ovqatdan so'ng"
                    value={newDrug.instruction}
                    onChange={e => setNewDrug({ ...newDrug, instruction: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                  />
                </div>
                <div className="flex gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="w-1/2 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 font-semibold"
                  >
                    Bekor Qilish
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
                  >
                    Saqlash
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
