export function HeroIllustration() {
  return (
    <svg viewBox="0 0 400 460" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      {/* Background pattern */}
      <rect width="400" height="460" rx="22" fill="#F3F3F3"/>
      <circle cx="340" cy="60" r="80" fill="#B9FF66" opacity="0.3"/>
      <circle cx="50" cy="410" r="60" fill="#B9FF66" opacity="0.2"/>
      
      {/* Laptop/desk */}
      <rect x="100" y="280" width="200" height="120" rx="8" fill="#191A23"/>
      <rect x="110" y="292" width="180" height="60" rx="4" fill="#B9FF66"/>
      <rect x="110" y="360" width="180" height="4" rx="2" fill="#555A6E"/>
      <rect x="140" y="250" width="120" height="34" rx="4" fill="#191A23"/>
      
      {/* Person silhouette - left */}
      <circle cx="150" cy="150" r="32" fill="#191A23"/>
      <path d="M100 260C100 230 122 215 150 215C178 215 200 230 200 260V270H100V260Z" fill="#191A23"/>
      
      {/* Person silhouette - right */}
      <circle cx="260" cy="120" r="28" fill="#555A6E"/>
      <path d="M215 220C215 195 233 180 260 180C287 180 305 195 305 220V230H215V220Z" fill="#555A6E"/>
      
      {/* Code lines */}
      <rect x="135" y="302" width="90" height="6" rx="3" fill="#191A23" opacity="0.3"/>
      <rect x="135" y="315" width="70" height="6" rx="3" fill="#191A23" opacity="0.2"/>
      <rect x="135" y="328" width="100" height="6" rx="3" fill="#191A23" opacity="0.15"/>
      
      {/* Floating elements */}
      <g transform="translate(315, 200)">
        <rect width="70" height="28" rx="14" fill="#191A23"/>
        <circle cx="18" cy="14" r="6" fill="#B9FF66"/>
        <rect x="30" y="11" width="30" height="6" rx="3" fill="#F3F3F3"/>
      </g>
      
      <g transform="translate(15, 90)">
        <rect width="80" height="28" rx="14" fill="#191A23"/>
        <circle cx="16" cy="14" r="6" fill="#B9FF66"/>
        <rect x="28" y="11" width="40" height="6" rx="3" fill="#F3F3F3"/>
      </g>
      
      {/* Sparkles */}
      <text x="370" y="140" fontSize="24" fill="#191A23">✦</text>
      <text x="30" y="330" fontSize="20" fill="#191A23">✦</text>
    </svg>
  );
}

export function AboutIllustration() {
  return (
    <svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}>
      <rect width="600" height="400" rx="22" fill="#F3F3F3"/>
      <circle cx="60" cy="60" r="80" fill="#B9FF66" opacity="0.25"/>
      <circle cx="540" cy="340" r="90" fill="#B9FF66" opacity="0.2"/>
      
      {/* Chart */}
      <rect x="120" y="120" width="360" height="200" rx="12" fill="#191A23"/>
      <rect x="140" y="140" width="320" height="160" rx="8" fill="#F3F3F3"/>
      
      {/* Chart bars */}
      <rect x="170" y="260" width="30" height="40" rx="4" fill="#B9FF66"/>
      <rect x="220" y="230" width="30" height="70" rx="4" fill="#B9FF66"/>
      <rect x="270" y="200" width="30" height="100" rx="4" fill="#B9FF66"/>
      <rect x="320" y="170" width="30" height="130" rx="4" fill="#B9FF66"/>
      <rect x="370" y="140" width="30" height="160" rx="4" fill="#B9FF66"/>
      <rect x="420" y="110" width="30" height="190" rx="4" fill="#B9FF66"/>
      
      {/* Chart line */}
      <path d="M185 260L235 230L285 200L335 170L385 140L435 110" stroke="#191A23" strokeWidth="3" fill="none"/>
      
      {/* Floating circles */}
      <circle cx="100" cy="180" r="40" fill="#B9FF66" opacity="0.4"/>
      <circle cx="100" cy="180" r="20" fill="#B9FF66"/>
      <circle cx="520" cy="140" r="30" fill="#191A23"/>
      <circle cx="520" cy="140" r="15" fill="#B9FF66"/>
      
      {/* Sparkle */}
      <text x="90" y="330" fontSize="28" fill="#191A23">✦</text>
      <text x="510" y="80" fontSize="22" fill="#191A23">✦</text>
    </svg>
  );
}

export function ProcessIllustration() {
  return (
    <svg viewBox="0 0 500 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
      <rect width="500" height="320" fill="#D8CDBF"/>
      
      {/* Gear/code illustration */}
      <circle cx="120" cy="160" r="50" fill="#F3F3F3" opacity="0.5"/>
      <circle cx="120" cy="160" r="25" fill="#191A23"/>
      
      <circle cx="380" cy="120" r="40" fill="#F3F3F3" opacity="0.5"/>
      <circle cx="380" cy="120" r="20" fill="#B9FF66"/>
      
      {/* Code window */}
      <rect x="180" y="80" width="200" height="160" rx="10" fill="#191A23"/>
      <rect x="190" y="90" width="180" height="140" rx="6" fill="#F3F3F3"/>
      <circle cx="210" cy="105" r="5" fill="#FF6B6B"/>
      <circle cx="230" cy="105" r="5" fill="#FFD93D"/>
      <circle cx="250" cy="105" r="5" fill="#6BCB77"/>
      <rect x="205" y="125" width="120" height="6" rx="3" fill="#B9FF66"/>
      <rect x="205" y="140" width="90" height="6" rx="3" fill="#191A23" opacity="0.2"/>
      <rect x="205" y="155" width="140" height="6" rx="3" fill="#191A23" opacity="0.15"/>
      <rect x="205" y="170" width="100" height="6" rx="3" fill="#191A23" opacity="0.3"/>
      
      {/* Arrows */}
      <path d="M390 220C410 220 420 230 420 245" stroke="#191A23" strokeWidth="3" strokeLinecap="round"/>
      <path d="M412 240L422 245L415 252" stroke="#191A23" strokeWidth="3" strokeLinecap="round"/>
      
      {/* Sparkles */}
      <text x="60" y="280" fontSize="22" fill="#191A23">✦</text>
      <text x="450" y="80" fontSize="18" fill="#191A23">✦</text>
    </svg>
  );
}

export function TestimonialIllustration() {
  return (
    <svg viewBox="0 0 300 150" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
      <rect width="300" height="150" fill="#E9E3D6"/>
      <circle cx="80" cy="75" r="35" fill="#191A23"/>
      <circle cx="80" cy="60" r="14" fill="#B9FF66"/>
      <path d="M50 95C50 85 62 78 80 78C98 78 110 85 110 95V105H50V95Z" fill="#B9FF66"/>
      
      <circle cx="220" cy="60" r="25" fill="#555A6E"/>
      <circle cx="220" cy="48" r="10" fill="#F3F3F3"/>
      <path d="M198 78C198 70 207 64 220 64C233 64 242 70 242 78V85H198V78Z" fill="#F3F3F3"/>
      
      <text x="140" y="130" fontSize="20" fill="#191A23">✦</text>
    </svg>
  );
}

export function ContactIllustration() {
  return (
    <svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '10%', display: 'block' }}>
      <rect width="300" height="400" fill="#F3F3F3"/>
      <circle cx="240" cy="60" r="70" fill="#B9FF66" opacity="0.25"/>
      <circle cx="50" cy="340" r="50" fill="#B9FF66" opacity="0.2"/>
      
      {/* Speech bubble */}
      <rect x="60" y="100" width="180" height="120" rx="16" fill="#191A23"/>
      <path d="M100 220L80 250L125 220" fill="#191A23"/>
      <rect x="75" y="120" width="150" height="12" rx="6" fill="#B9FF66"/>
      <rect x="75" y="142" width="120" height="12" rx="6" fill="#F3F3F3" opacity="0.7"/>
      <rect x="75" y="164" width="140" height="12" rx="6" fill="#F3F3F3" opacity="0.5"/>
      
      {/* Paper plane */}
      <path d="M150 260L260 160L210 280L150 260Z" fill="#B9FF66"/>
      <path d="M150 260L210 280L195 250" fill="#A3E635"/>
      
      {/* Envelope */}
      <rect x="90" y="270" width="120" height="80" rx="8" fill="#F3F3F3" stroke="#191A23" strokeWidth="3"/>
      <path d="M90 270L150 320L210 270" stroke="#191A23" strokeWidth="3" fill="none"/>
      
      {/* Sparkles */}
      <text x="40" y="80" fontSize="20" fill="#191A23">✦</text>
      <text x="270" y="250" fontSize="16" fill="#191A23">✦</text>
    </svg>
  );
}

export function FacilitatorAvatar({ variant = 1 }) {
  const colors = [
    { bg: '#B9FF66', fg: '#191A23' },
    { bg: '#191A23', fg: '#B9FF66' },
    { bg: '#A3E635', fg: '#191A23' },
    { bg: '#555A6E', fg: '#B9FF66' },
  ];
  const c = colors[variant % colors.length];
  
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
      <rect width="200" height="200" fill={c.bg}/>
      <circle cx="100" cy="80" r="35" fill={c.fg}/>
      <circle cx="100" cy="68" r="8" fill={c.bg}/>
      <path d="M55 140C55 120 75 108 100 108C125 108 145 120 145 140V160H55V140Z" fill={c.fg}/>
      <circle cx="55" cy="55" r="8" fill={c.bg} opacity="0.6"/>
      <circle cx="165" cy="150" r="6" fill={c.bg} opacity="0.6"/>
    </svg>
  );
}

export function WhoForIllustration() {
  return (
    <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
      <rect width="400" height="200" fill="#E9E3D6"/>
      {/* Group of people */}
      <circle cx="100" cy="80" r="25" fill="#191A23"/>
      <path d="M65 130C65 118 80 110 100 110C120 110 135 118 135 130V140H65V130Z" fill="#191A23"/>
      
      <circle cx="200" cy="70" r="22" fill="#555A6E"/>
      <path d="M170 120C170 110 183 103 200 103C217 103 230 110 230 120V130H170V120Z" fill="#555A6E"/>
      
      <circle cx="300" cy="85" r="20" fill="#A3E635"/>
      <path d="M274 130C274 122 286 116 300 116C314 116 326 122 326 130V138H274V130Z" fill="#A3E635"/>
      
      {/* Connecting lines */}
      <path d="M130 90Q150 60 175 75" stroke="#191A23" strokeWidth="2" strokeDasharray="4" fill="none"/>
      <path d="M225 70Q255 55 278 80" stroke="#191A23" strokeWidth="2" strokeDasharray="4" fill="none"/>
      
      {/* Sparkle */}
      <text x="360" y="40" fontSize="16" fill="#191A23">✦</text>
    </svg>
  );
}

export function NotForYouIllustration() {
  return (
    <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', objectFit: 'cover' }}>
      <rect width="400" height="200" fill="#E9E3D6"/>
      {/* Person sitting alone */}
      <circle cx="200" cy="80" r="28" fill="#191A23"/>
      <circle cx="200" cy="66" r="7" fill="#F3F3F3"/>
      <path d="M160 135C160 122 178 113 200 113C222 113 240 122 240 135V145H160V135Z" fill="#191A23"/>
      
      {/* Table */}
      <rect x="140" y="145" width="120" height="8" rx="4" fill="#555A6E"/>
      <rect x="145" y="153" width="6" height="30" fill="#555A6E"/>
      <rect x="249" y="153" width="6" height="30" fill="#555A6E"/>
      
      {/* Laptop */}
      <rect x="165" y="130" width="70" height="4" fill="#191A23"/>
      
      {/* "X" symbol */}
      <path d="M330 60L350 80M350 60L330 80" stroke="#191A23" strokeWidth="4" strokeLinecap="round"/>
      <text x="330" y="40" fontSize="16" fill="#191A23">✕</text>
      
      {/* Sparkle */}
      <text x="60" y="40" fontSize="16" fill="#191A23">✦</text>
    </svg>
  );
}