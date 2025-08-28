import React from 'react';
export function Badge({variant='default',className='',children}){const cls=variant==='secondary'?'bg-white/10 text-white':'bg-amber-500/90 text-black';return <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${cls} ${className}`}>{children}</span>}
