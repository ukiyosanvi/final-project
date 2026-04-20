export default function Logo({ className = '', textColor = '#0F172A' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 80" className={className}>
      {/* Sun base */}
      <path d="M 40 45 A 30 30 0 0 1 100 45 Z" fill="#FDE047" />
      
      {/* Left Road */}
      <path d="M 0 80 Q 40 45 70 45 Q 35 60 20 80 Z" fill="#0EA5E9" />
      
      {/* Right Road */}
      <path d="M 140 80 Q 100 45 70 45 Q 105 60 120 80 Z" fill="#0369A1" />

      {/* Center Road Cutout */}
      <path d="M 70 45 Q 65 60 55 80 L 85 80 Q 75 60 70 45 Z" fill="#0284C7" />
      <path d="M 70 45 Q 65 60 55 80 L 62 80 Q 70 60 70 45 Z" fill="#E0F2FE" />
      <path d="M 70 45 Q 75 60 85 80 L 78 80 Q 70 60 70 45 Z" fill="#E0F2FE" />
      
      {/* Center dashed line */}
      <path d="M 70 45 Q 70 60 70 80" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="6 6" opacity="0.4" />

      <text x="150" y="62" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="52" fill={textColor} letterSpacing="-1">BlissTrip</text>
    </svg>
  );
}
