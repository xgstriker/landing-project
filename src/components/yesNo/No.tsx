'use client';
import {FC} from 'react';

const No: FC<{
    className?: string,
    width?: number,
    height?: number
}> = ({
          className,
          width = 16,
          height = 16
      }) => (
    <svg width={width} height={height} className={className} viewBox="0 0 16 16" fill="none"
         xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="2"/>
        <path d="M2.8562 13.143L13.1419 2.8573" stroke="currentColor" strokeWidth="2"/>
    </svg>


);

export default No;
