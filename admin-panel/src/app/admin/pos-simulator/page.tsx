'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  QrCode, Scan, AlertTriangle, CheckCircle2, ShoppingBag, ShieldAlert, DollarSign, RefreshCw, Printer, ArrowRight
} from 'lucide-react';

interface BrandAnalogue {
  id: string;
  brandName: string;
  manufacturer: string;
  unitPrice: number;
  stockQty: number;
  dosageMg: number;
}

const MOCK_PRESCRIPTION = {
  qrHash: 'MEDARCH-QR-9821-X',
  patientName: 'Jasur Rahimov',
  doctorName: 'Dr. Alisher Qodirov (Kardiolog)',
  innName: 'Ibuprofen (Ибупрофен)',
  prescribedDosage: '400 mg',
  maxAllowedQuantity: 10,
  instruction: 'Kuniga 2 mahal, ovqatdan so\'ng 20 minut o\'tib',
};

const MOCK_BRAND_ANALOGS: BrandAnalogue[] = [
  { id: 'b-1', brandName: 'Ibuprofen Ozon', manufacturer: 'Ozon Farm (Rossiya)', unitPrice: 12000, stockQty: 45, dosageMg: 400 },
  { id: 'b-2', brandName: 'Ibuprofen Borisov', manufacturer: 'Borisov (Belarus)', unitPrice: 15000, stockQty: 30, dosageMg: 400 },
  { id: 'b-3', brandName: 'Mig 400', manufacturer: 'Berlin-Chemie (Germaniya)', unitPrice: 48000, stockQty: 18, dosageMg: 400 },
  { id: 'b-4', brandName: 'Nurofen Express', manufacturer: 'Reckitt Benckiser (Buyuk Britaniya)', unitPrice: 65000, stockQty: 12, dosageMg: 400 },
];

export default function PosSimulatorPage() {
  const [isScanned, setIsScanned] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState<BrandAnalogue | null>(null);
  const [dispenseQty, setDispenseQty] = useState(1);
  const [dosageWarning, setDosageWarning] = useState(false);
  const [isDispensed, setIsDispensed] = useState(false);

  const handleScan = () => {
    setIsScanned(true);
    setSelectedBrand(MOCK_BRAND_ANALOGS[0]); // default cheapest
  };

  const handleQtyChange = (qty: number) => {
    setDispenseQty(qty);
    if (qty > MOCK_PRESCRIPTION.maxAllowedQuantity) {
      setDosageWarning(true);
    } else {
      setDosageWarning(false);
    }
  };

  const handleCompleteSale = () => {
    if (dispenseQty > MOCK_PRESCRIPTION.maxAllowedQuantity) {
      alert('Tizim retseptda ko\'rsatilgan dozadan ortiq dori berilishini avtomatik blokladi!');
      return;
    }
    setIsDispensed(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6 md:p-8 rounded-2xl bg-gradient-to-r from-amber-600/10 via-orange-600/5 to-transparent border border-amber-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                Apteka POS & CRM — Module 2.3
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                Automatic Dosage Control
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              MedArch POS va CRM Kassir Simulyatori
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 max-w-2xl">
              Retsept QR-kodi skanerlanganda kassir ekranida INN bo'yicha barcha tijoriy analoglar narxi bilan chiqadi. Tizim retsept dozasi va miqdoridan oshib ketishini avtomatik to'saydi.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: QR Scan & Prescription Data */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 text-center space-y-4">
            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center justify-center gap-2">
              <Scan className="w-5 h-5 text-amber-500" />
              Retsept QR-kodini Skanerlash
            </h3>

            {!isScanned ? (
              <div className="p-8 border-2 border-dashed border-amber-500/40 rounded-2xl bg-amber-500/5 space-y-3">
                <QrCode className="w-16 h-16 text-amber-500 mx-auto animate-pulse" />
                <p className="text-xs text-gray-500">Bemor ilovasidagi QR-kodni skaner lang</p>
                <button
                  onClick={handleScan}
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-500/20 transition-all"
                >
                  Simulyatsiya: Retseptni Skanerlash
                </button>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-left space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">QR Skanerlandi ✓</span>
                  <span className="font-mono text-[10px] text-gray-400">{MOCK_PRESCRIPTION.qrHash}</span>
                </div>
                <p><strong>Bemor:</strong> {MOCK_PRESCRIPTION.patientName}</p>
                <p><strong>Shifokor:</strong> {MOCK_PRESCRIPTION.doctorName}</p>
                <p className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                  INN Modda: {MOCK_PRESCRIPTION.innName}
                </p>
                <p><strong>Tavsiya etilgan doza:</strong> {MOCK_PRESCRIPTION.prescribedDosage} (Max: {MOCK_PRESCRIPTION.maxAllowedQuantity} dona)</p>
              </div>
            )}
          </div>
        </div>

        {/* Middle Column: Available Brand Analogs (Patient's Budget Choice) */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-gray-200/60 dark:border-gray-800 space-y-5">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                Ombordagi INN Tijoriy Analoglar
              </span>
              <span className="text-xs text-emerald-500 font-normal">Bemor Byudjetiga Mosini Tanlaydi</span>
            </h3>
          </div>

          {isScanned ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MOCK_BRAND_ANALOGS.map((brand) => (
                  <button
                    key={brand.id}
                    onClick={() => setSelectedBrand(brand)}
                    className={`p-4 rounded-xl border text-left transition-all relative ${
                      selectedBrand?.id === brand.id
                        ? 'border-amber-500 bg-amber-500/10 text-gray-900 dark:text-white font-bold ring-2 ring-amber-500/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {brand.unitPrice === 12000 && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500 text-white">
                        Eng Arzon Generic
                      </span>
                    )}
                    <h4 className="text-sm font-bold">{brand.brandName}</h4>
                    <p className="text-[11px] text-gray-500">{brand.manufacturer}</p>
                    <div className="flex justify-between items-center mt-3 border-t border-gray-100 dark:border-gray-800 pt-2 text-xs">
                      <span className="text-blue-600 dark:text-blue-400 font-bold">{brand.unitPrice.toLocaleString()} UZS</span>
                      <span className="text-gray-400 text-[10px]">Omborda: {brand.stockQty} dona</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Quantity & Dosage Check */}
              {selectedBrand && (
                <div className="p-4 rounded-2xl border border-gray-200/60 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/40 space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-gray-800 dark:text-gray-200">
                      Beriladigan Miqdor (dona):
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQtyChange(Math.max(1, dispenseQty - 1))}
                        className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 font-bold text-sm"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-extrabold text-sm">{dispenseQty}</span>
                      <button
                        onClick={() => handleQtyChange(dispenseQty + 1)}
                        className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-gray-700 font-bold text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Automatic Dosage Control Warning */}
                  {dosageWarning && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-600 dark:text-rose-400 text-xs font-bold animate-bounce">
                      <ShieldAlert className="w-5 h-5 flex-shrink-0" />
                      <span>BLOKLANDI: Miqdor shifokor tomonidan berilgan maksimal dozadan ({MOCK_PRESCRIPTION.maxAllowedQuantity} dona) oshib ketdi!</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2 border-t border-gray-200 dark:border-gray-700 text-sm font-bold">
                    <span>Jami Savdo Summasi:</span>
                    <span className="text-lg text-emerald-600 dark:text-emerald-400">
                      {(selectedBrand.unitPrice * dispenseQty).toLocaleString()} UZS
                    </span>
                  </div>

                  <button
                    disabled={dosageWarning || isDispensed}
                    onClick={handleCompleteSale}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                      dosageWarning
                        ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
                        : isDispensed
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg shadow-amber-500/20'
                    }`}
                  >
                    {isDispensed ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        <span>Savdo Bajarildi & Chek Chop Etildi</span>
                      </>
                    ) : (
                      <>
                        <Printer className="w-5 h-5" />
                        <span>Savdoni Yakunlash va Chek Yaratish</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-12 text-center text-gray-400 text-xs font-medium">
              Iltimos, dori analoglarini ko'rish uchun retsept QR-kodini skanerlang.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
