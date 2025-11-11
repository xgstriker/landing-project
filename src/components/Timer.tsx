'use client';
import { useEffect, useState } from 'react';

const Timer = () => {
    const [timeLeft, setTimeLeft] = useState(15 * 60);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(prev => (prev <= 1 ? 15 * 60 : prev - 1));
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    return (
        <div className="flex flex-row gap-[10px] items-center">
            <p className="font-bold text-[18px]/[22px] align-middle">Reserved price for:</p>
            <div className="font-bold text-[24px]/[28px] text-[#6A61F1]">{formattedTime}</div>
        </div>
    );
};

export default Timer;
