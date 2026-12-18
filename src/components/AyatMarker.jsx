// Penanda nomor ayat: ring emas berlubang dengan ornamen mahkota atas & bawah.
const AyatMarker = ({ children, className = "" }) => {
   const crown = (
      <>
         <path
            d="M60 8 C68 17 77 20 86 19 C96 18 104 25 108 36 C102 38 97 43 91 44 C83 45 75 39 67 38 C64 37.5 62 37 60 37 C58 37 56 37.5 53 38 C45 39 37 45 29 44 C23 43 18 38 12 36 C16 25 24 18 34 19 C43 20 52 17 60 8 Z"
            fill="#CDD15A"
            stroke="#161616"
            strokeWidth="3.5"
            strokeLinejoin="round"
         />
         <circle cx="60" cy="26" r="5" fill="#161616" />
         <path d="M34 34 Q41 29 48 31" fill="none" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
         <path d="M72 31 Q79 29 86 34" fill="none" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" />
      </>
   );

   return (
      <span className={`relative mx-1 inline-flex h-[1.5em] w-[1.5em] shrink-0 items-center justify-center align-middle ${className}`} aria-hidden="true">
         <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
            <path
               d="M60 20 a40 40 0 1 0 0.01 0 Z M60 29 a31 31 0 1 0 0.01 0 Z"
               fill="#CDD15A"
               fillRule="evenodd"
               stroke="#161616"
               strokeWidth="3.5"
            />
            {crown}
            <g transform="translate(0 120) scale(1 -1)">{crown}</g>
         </svg>
         <span className="relative z-10 font-arabic text-[0.52em] leading-none">{children}</span>
      </span>
   );
};

export default AyatMarker;
