'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import {
  TrendingUp, MapPin, Database, Award, Download, Calendar, Filter, Zap
} from 'lucide-react';

const REGIONAL_INN_DEMAND = [
  { region: 'Toshkent sh.', nsaid: 4500, antibiotics: 3200, analgesics: 6800, diabetes: 2100 },
  { region: 'Samarqand', nsaid: 3800, antibiotics: 2900, analgesics: 5400, diabetes: 1800 },
  { region: 'Farg\'ona', nsaid: 3200, antibiotics: 3100, analgesics: 4900, diabetes: 1650 },
  { region: 'Andijon', nsaid: 2900, antibiotics: 2700, analgesics: 4300, diabetes: 1400 },
  { region: 'Buxoro', nsaid: 2100, antibiotics: 1900, analgesics: 3600, diabetes: 1200 },
  { region: 'Xorazm', nsaid: 1800, antibiotics: 1600, analgesics: 2900, diabetes: 950 },
];

const E_PRESCRIPTION_VS_BRAND = [
  { month: 'Yan', innPrescriptions: 1200, brandSavings: 450 },
  { month: 'Fev', innPrescriptions: 1800, brandSavings: 680 },
  { month: 'Mar', innPrescriptions: 2600, brandSavings: 980 },
  { month: 'Apr', innPrescriptions: 3400, brandSavings: 1350 },
  { month: 'May', innPrescriptions: 4900, brandSavings: 1920 },
  { month: 'Iyun', innPrescriptions: 6800, brandSavings: 2750 },
  { month: 'Iyul', innPrescriptions: 8900, brandSavings: 3600 },
];

const DISEASE_PIE = [
  { name: 'Nafas yo\'li kasalliklari', value: 38, color: '#3B82F6' },
  { name: 'Yurak-qon tomir', value: 24, color: '#EC4899' },
  { name: 'Oshqozon-ichak', value: 18, color: '#10B981' },
  { name: 'Endokrin (Diabet)', value: 12, color: '#F59E0B' },
  { name: 'Boshqa', value: 8, color: '#8B5CF6' },
];

export default function BigDataAnalyticsPage() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('2026');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="glass-card p-6 md:p-8 rounded-2xl bg-gradient-to-r from-purple-900/20 via-blue-900/10 to-transparent border border-purple-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30">
                Arxiv — Big Data Core
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-600 dark:text-blue-300 border border-blue-500/30">
                B2B & Government Intelligence
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Big Data & Epidemiologik Analitika
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-2xl">
              Hududlar bo'yicha INN guruhlariga bo'lgan real ehtiyojlar tahlili, elektron retseptlar dinamikasi va xalq salomatligi tahliliy xaritasi.
            </p>
          </div>

          <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium shadow-lg shadow-purple-500/25 transition-all">
            <Download className="w-5 h-5" />
            <span>B2B Anonimlashtirilgan Hisobot (CSV/PDF)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Jami INN Retseptlar</p>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">29,600</p>
          <p className="text-xs text-emerald-500 mt-1 font-medium">↑ 48% ushbu oyda</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Bemorlar Tejagan Mablag'</p>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-2">11.6 Mln UZS</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">INN analoglar tanlovi evaziga</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Faol Hududlar</p>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600">
              <MapPin className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">14 Viloyat</p>
          <p className="text-xs text-purple-500 mt-1 font-medium">100% Real-time qamrov</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-gray-200/60 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Farm Lobbizm Kamayishi</p>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-600">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-2">- 84%</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">Shifokor-Brend tijorati</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Regional Demand */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Hududlar bo'yicha INN Guruhlariga Bo'lgan Ehtiyoj</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">Har bir viloyatdagi dori moddalariga bo'lgan oylik talab (birlikda)</p>
            </div>
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={REGIONAL_INN_DEMAND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="region" stroke="#888888" fontSize={11} />
                <YAxis stroke="#888888" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="nsaid" name="Yallig'lanishga qarshi" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="antibiotics" name="Antibiotiklar" fill="#EF4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="analgesics" name="Analgetiklar" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="diabetes" name="Diabet vositalari" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Disease Structure Pie */}
        <div className="glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Kasalliklar Tuzilmasi (Big Data)</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">MedArch tizimiga tushgan umumiy tashxislar taqsimoti</p>
          </div>

          <div className="h-64 w-full my-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={DISEASE_PIE} innerRadius={60} outerRadius={80} paddingAngle={4} dataKey="value">
                  {DISEASE_PIE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '12px', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 text-xs">
            {DISEASE_PIE.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-gray-900 dark:text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chart 3: E-Prescription Growth and Savings */}
      <div className="glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Elektron Retseptlar O'sishi va Aholining Iqtisodiy Tejamkorligi</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400">Oylar kesimida INN retseptlar soni (birlikda) va bemorlar tomonidan tejalgan mablag' (Mln UZS)</p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={E_PRESCRIPTION_VS_BRAND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorInn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" stroke="#888888" fontSize={11} />
              <YAxis stroke="#888888" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: 'none', borderRadius: '12px', color: '#fff' }} />
              <Area type="monotone" dataKey="innPrescriptions" name="INN Retseptlar (soni)" stroke="#3B82F6" fillOpacity={1} fill="url(#colorInn)" strokeWidth={2} />
              <Area type="monotone" dataKey="brandSavings" name="Tejalgan Mablag' (Mln UZS)" stroke="#10B981" fillOpacity={1} fill="url(#colorSavings)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
