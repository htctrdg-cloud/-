interface DishCompassProps {
  azimuth: number;
  elevation: number;
  lnbSkew: number;
}

export function DishCompass({ azimuth, elevation, lnbSkew }: DishCompassProps) {
  const rad = ((azimuth - 90) * Math.PI) / 180;
  const cx = 100;
  const cy = 100;
  const r = 72;
  const tx = cx + r * Math.cos(rad);
  const ty = cy + r * Math.sin(rad);

  const skewRad = (lnbSkew * Math.PI) / 180;
  const sx = cx + 22 * Math.cos(skewRad);
  const sy = cy + 22 * Math.sin(skewRad);

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 200 200"
        className="w-48 h-48 select-none"
        role="img"
        aria-label={`بوصلة اتجاه الصحن ${azimuth} درجة`}
      >
        <circle cx={cx} cy={cy} r={86} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r={62} fill="none" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={cx} y1={18} x2={cx} y2={182} stroke="#E2E8F0" strokeWidth="1" />
        <line x1={18} y1={cy} x2={182} y2={cy} stroke="#E2E8F0" strokeWidth="1" />

        <text x={cx} y={28} textAnchor="middle" className="fill-rose-600 text-[12px] font-bold">
          N
        </text>
        <text x={174} y={cy + 4} textAnchor="middle" className="fill-slate-400 text-[11px] font-semibold">
          E
        </text>
        <text x={cx} y={178} textAnchor="middle" className="fill-slate-400 text-[11px] font-semibold">
          S
        </text>
        <text x={26} y={cy + 4} textAnchor="middle" className="fill-slate-400 text-[11px] font-semibold">
          W
        </text>

        <line
          x1={cx}
          y1={cy}
          x2={tx}
          y2={ty}
          stroke="#0F766E"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx={tx} cy={ty} r={6.5} fill="#D97706" />

        <line
          x1={cx}
          y1={cy}
          x2={sx}
          y2={sy}
          stroke="#0284C7"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r={5.5} fill="#0F172A" />
      </svg>
      <p className="mt-2 text-xs text-slate-500 tabular-nums">
        الشمال الحقيقي True North · الارتفاع {elevation}° · لف اللاقط {lnbSkew}°
      </p>
    </div>
  );
}
