import React from 'react';
const variants={default:'bg-white/10 hover:bg-white/20 text-white border border-white/15',outline:'bg-transparent hover:bg-white/10 text-white border border-white/30',secondary:'bg-white/5 hover:bg-white/10 text-white border border-white/10'};
const sizes={sm:'px-2 py-1 text-sm',md:'px-3 py-2',lg:'px-4 py-2 text-lg'};
export function Button({variant='default',size='md',className='',...props}){const cls=`${variants[variant]||variants.default} ${sizes[size]||sizes.md} rounded-md transition ${className}`;return <button className={cls}{...props}/>}
