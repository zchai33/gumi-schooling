'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';

const MONTH_NAMES = [
  { value: '01', label: 'Januari' },
  { value: '02', label: 'Februari' },
  { value: '03', label: 'Maret' },
  { value: '04', label: 'April' },
  { value: '05', label: 'Mei' },
  { value: '06', label: 'Juni' },
  { value: '07', label: 'Juli' },
  { value: '08', label: 'Agustus' },
  { value: '09', label: 'September' },
  { value: '10', label: 'Oktober' },
  { value: '11', label: 'November' },
  { value: '12', label: 'Desember' },
];

interface MonthYearPickerProps {
  showLabel?: boolean;
  className?: string;
}

export const MonthYearPicker: React.FC<MonthYearPickerProps> = ({
  showLabel = false,
  className = '',
}) => {
  const { selectedMonth, setSelectedMonth } = useApp();

  // Pecah "2026-12" menjadi tahun & bulan
  const now = new Date();
  const [rawYear, rawMonth] = (selectedMonth || '').split('-');
  const currentYear = Number(rawYear) || now.getFullYear();
  const currentMonth = rawMonth || String(now.getMonth() + 1).padStart(2, '0');

  // Daftar tahun dinamis: mulai 2025 sampai (tahun sekarang + 2)
  const startYear = 2025;
  const endYear = Math.max(now.getFullYear() + 2, currentYear + 1);
  const yearOptions: number[] = [];
  for (let y = startYear; y <= endYear; y++) {
    yearOptions.push(y);
  }

  const updatePeriod = (year: number, month: string) => {
    setSelectedMonth(`${year}-${month}`);
  };

  // Geser bulan mundur / maju 1 klik
  const handleStep = (delta: number) => {
    const mIndex = Number(currentMonth) - 1; // 0 - 11
    const date = new Date(currentYear, mIndex + delta, 1);
    const nextYear = date.getFullYear();
    const nextMonth = String(date.getMonth() + 1).padStart(2, '0');
    updatePeriod(nextYear, nextMonth);
  };

  return (
    <div
      className={`inline-flex items-center gap-1 bg-slate-50 border border-slate-200 px-2 py-1 rounded-xl shrink-0 ${className}`}
    >
      {showLabel && (
        <span className="text-xs font-medium text-slate-500 pl-1 pr-0.5 hidden sm:inline">
          Periode:
        </span>
      )}

      {/* Tombol Bulan Sebelumnya */}
      <button
        type="button"
        onClick={() => handleStep(-1)}
        title="Bulan Sebelumnya"
        className="w-6 h-6 flex items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-amber-600 hover:shadow-sm transition-all text-xs font-bold"
      >
        ‹
      </button>

      {/* Dropdown Bulan */}
      <select
        value={currentMonth}
        onChange={(e) => updatePeriod(currentYear, e.target.value)}
        className="bg-transparent text-xs font-bold text-slate-800 outline-none cursor-pointer px-1 py-0.5 rounded hover:bg-white transition-colors"
      >
        {MONTH_NAMES.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </select>

      {/* Dropdown Tahun */}
      <select
        value={currentYear}
        onChange={(e) => updatePeriod(Number(e.target.value), currentMonth)}
        className="bg-transparent text-xs font-bold text-slate-800 outline-none cursor-pointer px-1 py-0.5 rounded hover:bg-white transition-colors"
      >
        {yearOptions.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      {/* Tombol Bulan Berikutnya */}
      <button
        type="button"
        onClick={() => handleStep(1)}
        title="Bulan Berikutnya"
        className="w-6 h-6 flex items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-amber-600 hover:shadow-sm transition-all text-xs font-bold"
      >
        ›
      </button>
    </div>
  );
};
