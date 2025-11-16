export function MushroomIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Mushroom cap - red with white spots */}
      <ellipse cx="16" cy="14" rx="12" ry="8" fill="#DC2626" />
      <circle cx="12" cy="12" r="1.5" fill="white" />
      <circle cx="18" cy="11" r="1.2" fill="white" />
      <circle cx="15" cy="16" r="1" fill="white" />
      <circle cx="20" cy="14" r="1.3" fill="white" />
      <circle cx="10" cy="16" r="0.8" fill="white" />
      
      {/* Mushroom stem - cream/white */}
      <path d="M 14 14 Q 14 22 14 25 L 18 25 Q 18 22 18 14 Z" fill="#F5F5DC" stroke="#E5E5CC" strokeWidth="0.5"/>
      
      {/* Base */}
      <ellipse cx="16" cy="25" rx="3" ry="1.5" fill="#E5E5CC" />
    </svg>
  );
}
