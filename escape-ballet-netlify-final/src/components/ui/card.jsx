import React from 'react';
export function Card({className='',children}){return <div className={`rounded-2xl border border-white/10 bg-[#11152a] ${className}`}>{children}</div>}
export function CardHeader({children}){return <div className="px-4 pt-4">{children}</div>}
export function CardTitle({className='',children}){return <h3 className={`text-white font-semibold ${className}`}>{children}</h3>}
export function CardContent({className='',children}){return <div className={`px-4 pb-4 ${className}`}>{children}</div>}
