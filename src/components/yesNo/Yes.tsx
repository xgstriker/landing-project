'use client';
import {FC} from 'react';

const Yes: FC<{
    className?: string,
    width?: number,
    height?: number
}> = ({
          className,
          width = 18,
          height = 16
      }) => (
    <svg width={width} height={height} className={className} viewBox="0 0 18 16" fill="none"
         xmlns="http://www.w3.org/2000/svg">
        <path d="M0.883911 8.4L6.48391 14L16.8839 2" stroke="currentColor" strokeWidth="2.5"/>
    </svg>


);

export default Yes;
