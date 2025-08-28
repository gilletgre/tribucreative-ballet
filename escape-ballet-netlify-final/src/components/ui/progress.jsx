import React from 'react';
export function Progress({value=0}){const v=Math.max(0,Math.min(100,value));return(<div className="h-2 w-full rounded bg-white/10 overflow-hidden"><div className="h-full bg-emerald-500" style={{width:`${v}%`}}/></div>);}
