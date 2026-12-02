import React from 'react';
import { TechItem } from '../../data/stack';

export const TechTile: React.FC<{ tech: TechItem }> = ({ tech }) => {
  const renderGlyph = () => {
    switch (tech.id) {
      case 'pytorch':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path
              d="M66 28C75 37 78 51 73 63C68 75 56 82 43 81C30 80 20 69 20 55C20 44 26 34 36 29L48 16L54 22L42 35C35 39 30 47 30 55C30 64 37 71 45 71C54 72 62 66 65 57C68 49 65 40 59 34L66 28Z"
              fill="#FB7185"
            />
            <circle cx="62" cy="23" r="5" fill="#F5C26B" />
          </svg>
        );
      case 'xgboost':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <rect x="14" y="18" width="72" height="64" rx="12" stroke="#5EEAD4" strokeWidth="3.5" />
            <path d="M28 34L44 50L28 66M44 34L28 50L44 66" stroke="#5EEAD4" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M54 36H72M54 50H68M54 64H72" stroke="#D7E2EA" strokeWidth="4" strokeLinecap="round" />
          </svg>
        );
      case 'ollama':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M35 28C35 18 43 16 45 24V34H55V24C57 16 65 18 65 28V44C71 49 74 58 72 67C69 78 60 84 50 84C40 84 31 78 28 67C26 58 29 49 35 44V28Z" stroke="#F5C26B" strokeWidth="3.5" fill="#F5C26B" fillOpacity="0.12" />
            <circle cx="42" cy="52" r="3.5" fill="#D7E2EA" />
            <circle cx="58" cy="52" r="3.5" fill="#D7E2EA" />
            <path d="M45 62C48 65 52 65 55 62" stroke="#5EEAD4" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case 'qdrant':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <polygon points="50,14 82,32 82,68 50,86 18,68 18,32" stroke="#FB7185" strokeWidth="3.5" fill="#FB7185" fillOpacity="0.1" />
            <polygon points="50,28 70,39 70,61 50,72 30,61 30,39" stroke="#D7E2EA" strokeWidth="2.5" />
            <path d="M56 64L74 80" stroke="#FB7185" strokeWidth="5" strokeLinecap="round" />
            <circle cx="50" cy="50" r="6" fill="#5EEAD4" />
          </svg>
        );
      case 'opencv':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M50 18A16 16 0 1 1 36 42" stroke="#FB7185" strokeWidth="7" strokeLinecap="round" />
            <path d="M24 56A16 16 0 1 1 44 74" stroke="#5EEAD4" strokeWidth="7" strokeLinecap="round" />
            <path d="M62 72A16 16 0 1 1 78 52" stroke="#8AA2FF" strokeWidth="7" strokeLinecap="round" />
          </svg>
        );
      case 'fastapi':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="36" stroke="#5EEAD4" strokeWidth="3.5" fill="#5EEAD4" fillOpacity="0.1" />
            <path d="M54 24L34 54H50L44 76L66 46H50L54 24Z" fill="#5EEAD4" />
          </svg>
        );
      case 'unity':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <polygon points="50,14 82,32 82,68 50,86 18,68 18,32" stroke="#F5C26B" strokeWidth="3.5" />
            <path d="M50 50V14M50 50L82 68M50 50L18 68" stroke="#D7E2EA" strokeWidth="3" />
            <circle cx="50" cy="50" r="7" fill="#F5C26B" />
          </svg>
        );
      case 'langgraph':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <circle cx="26" cy="50" r="10" stroke="#5EEAD4" strokeWidth="3.5" fill="#161D28" />
            <circle cx="74" cy="28" r="10" stroke="#8AA2FF" strokeWidth="3.5" fill="#161D28" />
            <circle cx="74" cy="72" r="10" stroke="#F5C26B" strokeWidth="3.5" fill="#161D28" />
            <path d="M36 46L64 31M36 54L64 69M74 38V62" stroke="#D7E2EA" strokeWidth="2.5" strokeDasharray="4 3" />
          </svg>
        );
      case 'electron':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="50" rx="40" ry="15" stroke="#8AA2FF" strokeWidth="3" transform="rotate(35 50 50)" />
            <ellipse cx="50" cy="50" rx="40" ry="15" stroke="#5EEAD4" strokeWidth="3" transform="rotate(-35 50 50)" />
            <circle cx="50" cy="50" r="7" fill="#D7E2EA" />
            <circle cx="24" cy="27" r="4" fill="#8AA2FF" />
            <circle cx="76" cy="73" r="4" fill="#5EEAD4" />
          </svg>
        );
      case 'docker':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M16 54H78C83 54 87 49 85 44C82 46 79 47 76 46C76 58 66 74 44 74C24 74 16 62 16 54Z" stroke="#8AA2FF" strokeWidth="3.5" fill="#8AA2FF" fillOpacity="0.14" />
            <rect x="26" y="40" width="10" height="10" stroke="#D7E2EA" strokeWidth="2.5" />
            <rect x="40" y="40" width="10" height="10" stroke="#D7E2EA" strokeWidth="2.5" />
            <rect x="54" y="40" width="10" height="10" stroke="#D7E2EA" strokeWidth="2.5" />
            <rect x="40" y="26" width="10" height="10" stroke="#5EEAD4" strokeWidth="2.5" />
          </svg>
        );
      case 'nextjs':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 180 180" fill="none">
            <circle cx="90" cy="90" r="86" stroke="#D7E2EA" strokeWidth="6" />
            <path d="M149 148L74 46H52V134H70V72L135 156C140 154 145 151 149 148Z" fill="#D7E2EA" />
            <rect x="110" y="46" width="18" height="64" fill="#D7E2EA" />
          </svg>
        );
      case 'react':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none" stroke="#D7E2EA">
            <ellipse cx="50" cy="50" rx="42" ry="16" strokeWidth="3" transform="rotate(0 50 50)" />
            <ellipse cx="50" cy="50" rx="42" ry="16" strokeWidth="3" transform="rotate(60 50 50)" />
            <ellipse cx="50" cy="50" rx="42" ry="16" strokeWidth="3" transform="rotate(120 50 50)" />
            <circle cx="50" cy="50" r="6" fill="#5EEAD4" />
          </svg>
        );
      case 'typescript':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <rect width="100" height="100" rx="16" fill="#161D28" stroke="#D7E2EA" strokeWidth="4" />
            <path d="M26 36H54M40 36V74" stroke="#D7E2EA" strokeWidth="6" strokeLinecap="round" />
            <path d="M58 64C62 70 70 72 76 68C82 64 80 54 72 52C64 50 60 44 64 38C68 32 76 34 80 38" stroke="#8AA2FF" strokeWidth="6" strokeLinecap="round" />
          </svg>
        );
      case 'tailwind':
        return (
          <svg className="w-[80px] h-[80px]" viewBox="0 0 24 24" fill="none">
            <path
              d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8 0.913 0.228 1.565 0.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-0.913-0.228-1.565-0.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8z"
              fill="#5EEAD4"
            />
            <path
              d="M6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8 0.913 0.228 1.565 0.89 2.288 1.624c1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-0.913-0.228-1.565-0.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"
              fill="#D7E2EA"
            />
          </svg>
        );
      case 'framer':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M20 15H80V50H50L80 85H20V50H50L20 15Z" fill="#D7E2EA" />
            <path d="M50 50L20 85V50H50Z" fill="#FB7185" />
          </svg>
        );
      case 'supabase':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M55 12L20 54H50L45 88L80 46H50L55 12Z" fill="#5EEAD4" />
          </svg>
        );
      case 'redis':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M50 15L85 32V68L50 85L15 68V32L50 15Z" stroke="#D7E2EA" strokeWidth="4" />
            <path d="M50 15V85M15 32L85 68M85 32L15 68" stroke="#FB7185" strokeWidth="2.5" />
          </svg>
        );
      case 'vercel':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <polygon points="50,15 90,85 10,85" fill="#D7E2EA" />
          </svg>
        );
      case 'oracle':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="28" rx="35" ry="12" stroke="#FB7185" strokeWidth="4" />
            <path d="M15 28V72C15 79 31 84 50 84C69 84 85 79 85 72V28" stroke="#FB7185" strokeWidth="4" />
            <path d="M15 50C15 57 31 62 50 62C69 62 85 57 85 50" stroke="#D7E2EA" strokeWidth="3" />
          </svg>
        );
      case 'python':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M48 15C32 15 33 22 33 22V29H49V31H26C26 31 16 30 16 45C16 60 23 58 23 58H28V51C28 51 28 42 37 42H53C53 42 61 42 61 35V22C61 22 62 15 48 15Z" fill="#F5C26B" />
            <path d="M52 85C68 85 67 78 67 78V71H51V69H74C74 69 84 70 84 55C84 40 77 42 77 42H72V49C72 49 72 58 63 58H47C47 58 39 58 39 65V78C39 78 38 85 52 85Z" fill="#8AA2FF" />
            <circle cx="39" cy="22" r="3" fill="#0C0C0C" />
            <circle cx="61" cy="78" r="3" fill="#0C0C0C" />
          </svg>
        );
      case 'scikit':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="38" stroke="#F5C26B" strokeWidth="3" />
            <circle cx="35" cy="45" r="14" fill="#F5C26B" fillOpacity="0.4" stroke="#D7E2EA" strokeWidth="2.5" />
            <circle cx="62" cy="56" r="18" fill="#8AA2FF" fillOpacity="0.4" stroke="#8AA2FF" strokeWidth="2.5" />
          </svg>
        );
      case 'numpy':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <rect x="20" y="20" width="60" height="60" rx="8" stroke="#8AA2FF" strokeWidth="3" />
            <path d="M20 40H80M20 60H80M40 20V80M60 20V80" stroke="#D7E2EA" strokeWidth="2" strokeOpacity="0.6" />
            <text x="50" y="58" textAnchor="middle" fill="#8AA2FF" fontSize="22" fontFamily="monospace" fontWeight="bold">
              NP
            </text>
          </svg>
        );
      case 'threejs':
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <path d="M50 14L86 76H14L50 14Z" stroke="#5EEAD4" strokeWidth="4" />
            <path d="M50 14V76M14 76L68 45M86 76L32 45" stroke="#D7E2EA" strokeWidth="2.5" />
          </svg>
        );
      default:
        return (
          <svg className="w-[92px] h-[92px]" viewBox="0 0 100 100" fill="none">
            <polygon points="50,15 85,35 85,65 50,85 15,65 15,35" stroke={tech.accent} strokeWidth="3.5" />
            <circle cx="50" cy="50" r="10" fill={tech.accent} />
          </svg>
        );
    }
  };

  return (
    <div
      className="group w-[300px] sm:w-[380px] md:w-[420px] h-[230px] sm:h-[260px] shrink-0 rounded-2xl p-6 sm:p-7 flex flex-col justify-between select-none relative overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-[#5EEAD4]/50"
      style={{
        backgroundColor: '#11161D',
        border: '1px solid #1E2733',
        backgroundImage: `radial-gradient(circle at 50% 0%, ${tech.accent}18 0%, transparent 72%)`,
      }}
    >
      {/* Top row: Status indicator + Tech Name */}
      <div className="flex items-center justify-between">
        <span className="text-lg sm:text-xl font-bold tracking-tight text-[#D7E2EA] font-sans group-hover:text-white transition-colors">
          {tech.name}
        </span>
        <span
          className="w-2.5 h-2.5 rounded-full transition-transform duration-300 group-hover:scale-125"
          style={{ backgroundColor: tech.accent, boxShadow: `0 0 10px ${tech.accent}` }}
        />
      </div>

      {/* Center Tech Glyph */}
      <div className="flex items-center justify-center my-auto transition-transform duration-300 group-hover:scale-105">
        <div className="w-[92px] h-[92px] flex items-center justify-center shrink-0">
          {renderGlyph()}
        </div>
      </div>

      {/* Bottom Mono Caption */}
      <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs text-[#D7E2EA]/60 border-t border-[#1E2733]/60 pt-3">
        <span className="truncate pr-2">{tech.caption}</span>
        <span className="text-[10px] text-white/30 shrink-0">#STACK</span>
      </div>
    </div>
  );
};
