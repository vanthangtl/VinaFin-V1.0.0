import React from "react";

// 1. Vietcombank logo (VCB ribbon + text)
export const VcbLogo = () => (
  <div className="w-full h-full bg-[#1b2a18]/50 border border-green-500/25 flex items-center justify-center p-2 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 15 L78 35 C78 35, 68 50, 50 45 C32 40, 22 55, 22 55 L50 15 Z"
        fill="url(#vcb-grad-1)"
      />
      <path
        d="M50 45 C68 50, 78 35, 78 35 L68 75 L50 58 L32 75 L22 55 C22 55, 32 40, 50 45 Z"
        fill="url(#vcb-grad-2)"
        opacity="0.9"
      />
      <path
        d="M50 58 L68 75 L50 85 L32 75 L50 58 Z"
        fill="#77b300"
      />
      <defs>
        <linearGradient id="vcb-grad-1" x1="50" y1="15" x2="50" y2="55" gradientUnits="userSpaceOnUse">
          <stop stopColor="#99e600" />
          <stop offset="1" stopColor="#558000" />
        </linearGradient>
        <linearGradient id="vcb-grad-2" x1="50" y1="35" x2="50" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#77b300" />
          <stop offset="1" stopColor="#334d00" />
        </linearGradient>
      </defs>
      <text x="50" y="94" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif" letterSpacing="0.5">
        VCB
      </text>
    </svg>
  </div>
);

// 2. MoMo Logo (Solid Hot Pink app icon style)
export const MomoLogo = () => (
  <div className="w-full h-full bg-[#a50064] flex flex-col items-center justify-center p-1 rounded-xl shadow-[0_4px_12px_rgba(165,0,100,0.2)]">
    <span className="text-[12px] font-extrabold text-white leading-none tracking-tighter">mo</span>
    <span className="text-[12px] font-extrabold text-white leading-none tracking-tighter">mo</span>
  </div>
);

// 3. Techcombank Logo (Slate glass & Red diamonds)
export const TechcombankLogo = () => (
  <div className="w-full h-full bg-[#201010]/55 border border-red-500/25 flex flex-col items-center justify-center p-1.5 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="35" y="15" width="30" height="30" transform="rotate(45 50 30)" fill="#E02020" />
      <rect x="35" y="45" width="30" height="30" transform="rotate(45 50 60)" fill="#E02020" />
      <rect x="20" y="30" width="30" height="30" transform="rotate(45 35 45)" fill="#E02020" />
      <rect x="50" y="30" width="30" height="30" transform="rotate(45 65 45)" fill="#E02020" />
      <rect x="42.5" y="42.5" width="15" height="15" fill="#1e293b" />
      <text x="50" y="93" textAnchor="middle" fill="#E02020" fontSize="7" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.1">
        TECHCOMBANK
      </text>
    </svg>
  </div>
);

// 4. MB Bank Logo (Royal Blue app icon style)
export const MbLogo = () => (
  <div className="w-full h-full bg-[#003594] flex flex-col items-center justify-center p-1.5 rounded-xl shadow-[0_4px_12px_rgba(0,53,148,0.2)]">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 45 L42 25 L50 38 L58 25 L70 45 L58 45 L50 33 L42 45 Z" fill="#ffffff" />
      <path d="M50 42 L53 52 L62 52 L55 58 L57 68 L50 62 L43 68 L45 58 L38 52 L47 52 Z" fill="#ee0000" />
      <text x="50" y="86" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
        MB
      </text>
    </svg>
  </div>
);

// 5. VPBank Logo (Green lotus flower + glass backdrop)
export const VpbankLogo = () => (
  <div className="w-full h-full bg-[#002f1a]/50 border border-emerald-500/25 flex flex-col items-center justify-center p-2 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 12 C55 25 65 32 75 32 C65 32 55 39 50 52 C45 39 35 32 25 32 C35 32 45 25 50 12 Z" fill="#00a757" />
      <path d="M50 32 C53 42 61 47 69 47 C61 47 53 52 50 62 C47 52 39 47 31 47 C39 47 47 42 50 32 Z" fill="#f68b1e" opacity="0.9" />
      <text x="50" y="88" textAnchor="middle" fill="#00a757" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
        VPBank
      </text>
    </svg>
  </div>
);

// 6. ZaloPay Logo (Solid Zalo Blue style)
export const ZalopayLogo = () => (
  <div className="w-full h-full bg-[#008fe5] flex flex-col items-center justify-center p-1.5 rounded-xl shadow-[0_4px_12px_rgba(0,143,229,0.2)]">
    <span className="text-[10px] font-extrabold text-white leading-none tracking-wide">ZALO</span>
    <span className="text-[11px] font-extrabold text-[#ffde00] leading-none tracking-tight mt-0.5">PAY</span>
  </div>
);

// 7. TPBank Logo (Gradient violet-orange triangle)
export const TpbankLogo = () => (
  <div className="w-full h-full bg-gradient-to-tr from-[#3b0764] to-[#ea580c]/30 border border-orange-500/25 flex flex-col items-center justify-center p-2 rounded-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 15 L80 67 L20 67 Z" stroke="#ea580c" strokeWidth="8" strokeLinejoin="round" />
      <path d="M50 25 L70 60 L30 60 Z" stroke="#6b21a8" strokeWidth="8" strokeLinejoin="round" />
      <text x="50" y="92" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif">
        TPB
      </text>
    </svg>
  </div>
);

// 8. BIDV Logo (Teal/Blue solid app icon)
export const BidvLogo = () => (
  <div className="w-full h-full bg-[#0072bc] flex flex-col items-center justify-center p-1.5 rounded-xl shadow-[0_4px_12px_rgba(0,114,188,0.2)]">
    <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 20 L58 40 L80 40 L62 52 L70 72 L50 60 L30 72 L38 52 L20 40 L42 40 Z" fill="#f15a22" />
      <path d="M50 28 L55 42 L70 42 L58 50 L63 65 L50 56 L37 65 L42 50 L30 42 L45 42 Z" fill="#ffcb05" />
      <text x="50" y="90" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
        BIDV
      </text>
    </svg>
  </div>
);
