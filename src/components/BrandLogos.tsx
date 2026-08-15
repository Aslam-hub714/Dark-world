import React from 'react';

interface BrandProps {
  onSelectBrand?: (brand: string) => void;
  selectedBrand?: string | null;
}

export const BrandLogos: React.FC<BrandProps> = ({ onSelectBrand, selectedBrand }) => {
  const brands = [
    {
      name: 'Nike',
      render: () => (
        <svg viewBox="0 0 100 40" className="h-6 md:h-7 w-auto fill-current">
          <path d="M12 28.5C6 31 1.5 28 0 25c1.5 2 7 3.5 13.5 1.5C27 22 84 5 99 0 85 8 36 21 21 26c-3.5 1.2-6.5 1.9-9 2.5z" />
          <text x="50" y="32" fontSize="13" fontWeight="900" fontStyle="italic" letterSpacing="1" fontFamily="Montserrat, sans-serif">NIKE</text>
        </svg>
      )
    },
    {
      name: 'Adidas',
      render: () => (
        <svg viewBox="0 0 100 45" className="h-7 md:h-8 w-auto fill-current">
          <g transform="translate(10, 0)">
            <path d="M18 24 L26 24 L14 5 L6 5 Z" />
            <path d="M30 24 L38 24 L29 11 L21 11 Z" />
            <path d="M42 24 L50 24 L44 16 L36 16 Z" />
            <text x="27" y="36" fontSize="12" fontWeight="800" textAnchor="middle" letterSpacing="0.5" fontFamily="Montserrat, sans-serif">adidas</text>
          </g>
        </svg>
      )
    },
    {
      name: 'Jordan',
      render: () => (
        <svg viewBox="0 0 60 50" className="h-7 md:h-8 w-auto fill-current">
          <path d="M29.5 2 C28.5 2 27.5 3 27.5 4 C27.5 5 28.5 6 29.5 6 C30.5 6 31.5 5 31.5 4 C31.5 3 30.5 2 29.5 2 Z M34 10 L27 10 L23 15 L14 17 L12 19 L21 18 L24 24 L19 33 L10 40 L11 42 L23 35 L26 27 L29 27 L33 36 L43 45 L46 44 L36 31 L35 22 L41 19 L52 23 L54 21 L43 16 L35 15 Z" />
        </svg>
      )
    },
    {
      name: 'New Balance',
      render: () => (
        <svg viewBox="0 0 120 40" className="h-6 md:h-7 w-auto fill-current">
          {/* NB icon */}
          <path d="M8 8 L22 8 L32 24 L32 8 L38 8 L38 32 L24 32 L14 16 L14 32 L8 32 Z" />
          <path d="M2 14 L12 14" stroke="currentColor" strokeWidth="2" />
          <path d="M0 20 L10 20" stroke="currentColor" strokeWidth="2" />
          <path d="M4 26 L14 26" stroke="currentColor" strokeWidth="2" />
          <text x="44" y="24" fontSize="11" fontWeight="700" fontFamily="Montserrat, sans-serif">new balance</text>
        </svg>
      )
    },
    {
      name: 'Puma',
      render: () => (
        <svg viewBox="0 0 100 40" className="h-6 md:h-7 w-auto fill-current">
          <path d="M22 6 C18 4 13 8 9 12 C13 13 17 11 20 8 C23 5 26 5 28 8 C31 12 34 14 36 15 C33 13 30 11 27 10 C25 9 23 8 22 6 Z" />
          <path d="M38 16 C33 15 28 17 24 20 L21 18 C25 15 31 13 37 14 C36 12 33 10 29 11 L31 9 C35 8 40 10 43 14 Z" />
          <text x="50" y="27" fontSize="14" fontWeight="900" letterSpacing="1" fontFamily="Montserrat, sans-serif">PUMA</text>
        </svg>
      )
    },
    {
      name: 'Converse',
      render: () => (
        <svg viewBox="0 0 120 40" className="h-6 md:h-7 w-auto fill-current">
          <path d="M12 14 L15 14 L16 11 L17 14 L20 14 L18 16 L19 19 L16 17 L13 19 L14 16 Z" />
          <path d="M6 15 L14 8 L22 8 L14 15 L22 22 L14 22 Z" />
          <text x="32" y="23" fontSize="12" fontWeight="800" letterSpacing="1" fontFamily="Montserrat, sans-serif">CONVERSE</text>
        </svg>
      )
    },
    {
      name: 'Vans',
      render: () => (
        <svg viewBox="0 0 100 45" className="h-7 md:h-8 w-auto fill-current">
          <text x="50" y="24" fontSize="18" fontWeight="900" textAnchor="middle" letterSpacing="0.5" fontFamily="Montserrat, sans-serif">VANS</text>
          <text x="50" y="36" fontSize="6.5" fontWeight="700" textAnchor="middle" letterSpacing="1" fontFamily="Montserrat, sans-serif">"OFF THE WALL"</text>
        </svg>
      )
    },
    {
      name: 'Reebok',
      render: () => (
        <svg viewBox="0 0 110 40" className="h-6 md:h-7 w-auto fill-current">
          <path d="M10 8 L24 22 L20 25 L8 13 Z" />
          <path d="M10 28 L24 14 L28 17 L14 31 Z" />
          <text x="36" y="25" fontSize="13" fontWeight="800" letterSpacing="0.5" fontFamily="Montserrat, sans-serif">Reebok</text>
        </svg>
      )
    },
  ];

  return (
    <div id="brands-row" className="w-full flex items-center justify-between gap-4 md:gap-8 overflow-x-auto py-4 scrollbar-none opacity-85 hover:opacity-100 transition-opacity">
      {brands.map((b) => {
        const isSelected = selectedBrand === b.name;
        return (
          <button
            key={b.name}
            id={`brand-btn-${b.name.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={() => onSelectBrand?.(isSelected ? '' : b.name)}
            title={`Filter by ${b.name}`}
            className={`flex-shrink-0 px-3 py-2 rounded-lg transition-all duration-200 flex items-center justify-center cursor-pointer ${
              isSelected
                ? 'text-[#E53935] scale-110 bg-red-50 ring-1 ring-[#E53935]/30'
                : 'text-[#111111] hover:text-[#E53935] hover:scale-105'
            }`}
          >
            {b.render()}
          </button>
        );
      })}
    </div>
  );
};
