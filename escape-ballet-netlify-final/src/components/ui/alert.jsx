import React from 'react';
export function Alert({variant='default',className='',children}){const border=variant==='secondary'?'border-white/15':'border-emerald-600';return <div className={`rounded-lg border ${border} bg-white/5 p-3 ${className}`}>{children}</div>}
export function AlertTitle({children}){return <div className="font-semibold text-white">{children}</div>}
export function AlertDescription({children}){return <div className="text-sm text-white/80">{children}</div>}
