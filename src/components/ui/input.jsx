import React from 'react';
export function Input(props){return <input {...props} className={`w-full rounded-md border border-white/20 bg-transparent px-3 py-2 text-white placeholder-white/50 ${props.className||''}`}/>}
