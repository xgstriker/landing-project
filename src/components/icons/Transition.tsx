'use client';
import {FC} from 'react';

const Transition: FC<{
    className?: string,
    width?: number,
    height?: number
}> = ({
          className,
          width = 59,
          height = 240
      }) => (
    <svg width={width} height={height} className={className} viewBox="0 0 59 240" fill="none"
         xmlns="http://www.w3.org/2000/svg">
        <path d="M2 90L26 120.631L2 150" stroke="white" strokeWidth="4" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path d="M18 90L41 120.631L18 150" stroke="white" strokeWidth="4" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path d="M33 90L57 120.631L33 150" stroke="white" strokeWidth="4" strokeLinecap="round"
              strokeLinejoin="round"/>
    </svg>


);

export default Transition;
