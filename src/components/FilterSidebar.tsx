import { useState } from 'react';
import { useTranslation } from 'next-i18next';
import { Category, DayOfWeek, Neighborhood } from '@/types';

const CATEGORIES: Category[] = ['Run Club', 'Dinner Club', 'Book Club', 'Sports'];
const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const NEIGHBORHOODS: Neighborhood[] = ['Mitte', 'Prenzlauer Berg', 'Kreuzberg', 'Friedrichshain', 'Neukölln', 'Charlottenburg'];

export interface Filters {
  categories: Category[];
  days: DayOfWeek[];
  neighborhoods: Neighborhood[];
}

interface FilterSidebarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

interface FilterGroupProps {
  label: string;
  children: React.ReactNode;
}

function FilterGroup({ label, children }: FilterGroupProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-[#F0F0F0] pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-left mb-3"
      >
        <span className="text-xs font-bold uppercase tracking-widest text-off-black">
          {label}
        </span>
        <svg
          className={`w-3.5 h-3.5 text-[#A0A0A0] transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function CheckboxItem({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <div
        className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
          checked ? 'bg-off-black border-off-black' : 'border-[#D0D0D0] group-hover:border-off-black'
        }`}
        onClick={onChange}
      >
        {checked && (
          <svg className="w-2.5 h-2.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className="text-sm text-[#3A3A3A]">{label}</span>
    </label>
  );
}

export default function FilterSidebar({ filters, onChange }: FilterSidebarProps) {
  const { t } = useTranslation('common');

  const toggle = <T extends string>(arr: T[], item: T): T[] =>
    arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item];

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.days.length > 0 ||
    filters.neighborhoods.length > 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <span className="font-bold text-off-black text-sm">{t('browse.filters')}</span>
        {hasActiveFilters && (
          <button
            onClick={() => onChange({ categories: [], days: [], neighborhoods: [] })}
            className="text-xs text-[#A0A0A0] hover:text-off-black underline transition-colors"
          >
            {t('browse.clear_filters')}
          </button>
        )}
      </div>

      <FilterGroup label={t('browse.category')}>
        {CATEGORIES.map((cat) => (
          <CheckboxItem
            key={cat}
            label={t(`categories.${cat}`)}
            checked={filters.categories.includes(cat)}
            onChange={() =>
              onChange({ ...filters, categories: toggle(filters.categories, cat) })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup label={t('browse.day')}>
        {DAYS.map((day) => (
          <CheckboxItem
            key={day}
            label={t(`days.${day}`)}
            checked={filters.days.includes(day)}
            onChange={() =>
              onChange({ ...filters, days: toggle(filters.days, day) })
            }
          />
        ))}
      </FilterGroup>

      <FilterGroup label={t('browse.neighborhood')}>
        {NEIGHBORHOODS.map((hood) => (
          <CheckboxItem
            key={hood}
            label={t(`neighborhoods.${hood}`)}
            checked={filters.neighborhoods.includes(hood)}
            onChange={() =>
              onChange({ ...filters, neighborhoods: toggle(filters.neighborhoods, hood) })
            }
          />
        ))}
      </FilterGroup>
    </div>
  );
}
