'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Stethoscope, Pill, ShieldCheck, QrCode, Lock, CheckCircle2, FileSignature, AlertCircle, Plus, Search
} from 'lucide-react';

const INN_CATALOG_SELECT = [
  { id: 'inn-01', name: 'Ibuprofen (Ибупрофен)', atc: 'M01AE01', maxDose: '1200mg/kun' },
  { id: 'inn-02', name: 'Paracetamol (Парацетамол)', atc: 'N02BE01', maxDose: '4000mg/kun' },
  { id: 'inn-03', name: 'Amoxicillin (Амоксициллин)', atc: 'J01CA04', maxDose: '3000mg/kun' },
  { id: 'inn-04', name: 'Metformin (Метформин)', atc: 'A10BA02', maxDose: '2550mg/kun' },
];

export default function DoctorInnPrescriptionsPage() {
  const [patientId, setPatientId] = useState('PAT-88291');
  const [patientName, setPatientName] = useState('Jasur Rahimov');
  const [selectedInn, setSelectedInn] = useState(INN_CATALOG_SELECT[0]);
  const [dosage, setDosage] = useState('400 mg');
  const [quantity, setQuantity] = useState(10);
  const [instruction, setInstruction] = useState('Kuniga 2 mahal, ovqatdan so\'ng');
  const [isSigned, setIsSigned] = useState(false);
  const [qrHash, setQrHash] = useState('');
  const [showSignModal, setShowSignModal] = useState(false);

  const handleGeneratePrescription = () => {
    setShowSignModal(true);
  };

  const confirmDigitalSignature = () => {
    const hash = 'MEDARCH-QR-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    setQrHash(hash);
    setIsSigned(true);
    setShowSignModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 md:p-8 rounded-2xl bg-gradient-to-r from-blue-700/10 via-cyan-600/5 to-transparent border border-blue-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                Doktor Smart Interface — Module 2.2
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                Anti-Lobbying Guaranteed
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              XPN (INN) Asosida E-Prescription Yaratish
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-2xl">
              Shifokor tijoriy brend o'rniga yagona INN katalogidan ta'sir etuvchi dori moddasini tanlaydi. Tayyor retsept raqamli imzo bilan tasdiqlanib, bemorga QR-kod ko'rinishida yuboriladi.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 space-y-5">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-blue-600" />
            Retsept Ma'lumotlarini Kiritish
          </h3>

          {/* Patient Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Bemor Identifikatori (MEDARCH ID)</label>
              <div className="relative">
                <input
                  type="text"
                  value={patientId}
                  onChange={e => setPatientId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs font-mono font-bold"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Bemor F.I.Sh</label>
              <input
                type="text"
                value={patientName}
                onChange={e => setPatientName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs font-bold"
              />
            </div>
          </div>

          {/* INN Drug Compound Selection */}
          <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
            <label className="block text-xs font-bold text-gray-900 dark:text-white mb-2 flex items-center justify-between">
              <span>INN Katalogidan Dori Moddasini Tanlash (XPN)</span>
              <span className="text-[10px] text-blue-500">★ Brend yozish taqiqlangan</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INN_CATALOG_SELECT.map((inn) => (
                <button
                  type="button"
                  key={inn.id}
                  onClick={() => setSelectedInn(inn)}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    selectedInn.id === inn.id
                      ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-300 font-bold'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                  }`}
                >
                  <p className="text-xs font-bold">{inn.name}</p>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 mt-1">
                    <span>ATC: {inn.atc}</span>
                    <span>Max: {inn.maxDose}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Dosage & Quantity */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Bir martalik Doza</label>
              <input
                type="text"
                value={dosage}
                onChange={e => setDosage(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Umumiy Miqdor (dona/quti)</label>
              <input
                type="number"
                value={quantity}
                onChange={e => setQuantity(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Amal qilish muddati</label>
              <input
                type="text"
                readOnly
                value="10 kun"
                className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-xs font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Qabul Qilish Tartibi va Ko'rsatmalar</label>
            <textarea
              rows={2}
              value={instruction}
              onChange={e => setInstruction(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 text-xs"
            />
          </div>

          <button
            onClick={handleGeneratePrescription}
            className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
          >
            <FileSignature className="w-5 h-5" />
            <span>Raqamli Imzo Bilan Tasdiqlash va E-Prescription Yaratish</span>
          </button>
        </div>

        {/* Prescription Preview & Digital Signature Status */}
        <div className="glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <QrCode className="w-5 h-5 text-emerald-500" />
              Retsept Statusi & Live QR
            </h3>

            {isSigned ? (
              <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Raqamli Imzo Bilan Tasdiqlandi</span>
                </div>
                <div className="p-3 bg-white dark:bg-gray-900 rounded-xl flex flex-col items-center justify-center text-center">
                  <div className="w-36 h-36 border-4 border-emerald-500 rounded-xl flex items-center justify-center font-mono font-bold text-xs bg-gray-50 dark:bg-gray-800">
                    [QR CODE: {qrHash}]
                  </div>
                  <p className="text-[10px] font-mono text-gray-500 mt-2">{qrHash}</p>
                </div>
                <div className="text-[11px] text-gray-600 dark:text-gray-300 space-y-1">
                  <p><strong>Bemor:</strong> {patientName} ({patientId})</p>
                  <p><strong>INN Modda:</strong> {selectedInn.name}</p>
                  <p><strong>Doza:</strong> {dosage} ({quantity} dona)</p>
                </div>
              </div>
            ) : (
              <div className="mt-6 p-8 rounded-xl border border-dashed border-gray-300 dark:border-gray-700 text-center space-y-2">
                <Lock className="w-8 h-8 text-gray-400 mx-auto" />
                <p className="text-xs font-semibold text-gray-500">Retsept kutilmoqda</p>
                <p className="text-[10px] text-gray-400">Raqamli imzo tasdiqlangach unikal QR-kod yaratiladi.</p>
              </div>
            )}
          </div>

          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-xs text-blue-700 dark:text-blue-300">
            <strong>Eslatma:</strong> Ushbu retsept bo'yicha dorixonada faqat INN asosidagi analoglar taqdim etiladi.
          </div>
        </div>
      </div>

      {/* Digital Signature Confirmation Modal */}
      <AnimatePresence>
        {showSignModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card max-w-md w-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-2xl space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">Shifokor Raqamli Imzosi</h3>
                  <p className="text-xs text-gray-500">RSA 2048-bit Shifrlangan Tasdiq</p>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-xs space-y-1.5 font-mono">
                <p><strong>Doctor ID:</strong> DOC-99201</p>
                <p><strong>INN Selected:</strong> {selectedInn.name}</p>
                <p><strong>Hash Preview:</strong> SHA256:{Math.random().toString(36).substring(2, 12)}</p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setShowSignModal(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 font-semibold text-xs"
                >
                  Bekor Qilish
                </button>
                <button
                  onClick={confirmDigitalSignature}
                  className="w-1/2 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                >
                  Imzolash va Yuborish
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
