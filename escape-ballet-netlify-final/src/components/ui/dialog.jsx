import React, {useState} from 'react';
export function Dialog({children}){return <>{children}</>}
export function DialogTrigger({asChild=false,children,onClick}){const child=React.Children.only(children);const props={...(child.props||{}),onClick:(e)=>{child.props?.onClick?.(e);onClick?.(e);}};return asChild?React.cloneElement(child,props):<button onClick={onClick}>{children}</button>}
export function DialogContent({children,className=''}){return(<div className="fixed inset-0 z-50 flex items-center justify-center"><div className="absolute inset-0 bg-black/60"/><div className={`relative z-10 w-[90vw] max-w-3xl rounded-xl border border-white/15 bg-[#0f1220] p-4 ${className}`}>{children}</div></div>)}
export function DialogHeader({children}){return <div className="mb-2">{children}</div>}
export function DialogTitle({children}){return <div className="text-lg font-semibold text-white">{children}</div>}
