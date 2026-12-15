"use client";
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
export default function Reveal({children,className='',delay=0,hero=false}:{children:ReactNode;className?:string;delay?:number;hero?:boolean}){
 const reduced=useReducedMotion();
 const initial=reduced?false:{opacity:0,y:18};
 const visible={opacity:1,y:0};
 return <motion.div className={className} initial={initial} animate={hero?visible:undefined} whileInView={hero?undefined:visible} viewport={{once:true,amount:0.12}} transition={{duration:reduced?0:.5,delay:reduced?0:delay}}>{children}</motion.div>
}
