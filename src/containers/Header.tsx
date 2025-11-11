'use client';

import {FC} from 'react';
import Logo from "@/components/images/Logo";
import Back from "@/components/Back";
import Counter from "@/components/Counter";
import ProgressBar from "@/components/ProgressBar";
import Timer from "@/components/Timer";


interface HeaderProps {
    landing?: boolean;
    results?: boolean;
    page?: number;
}

const Header: FC<HeaderProps> = ({
                                     landing = false,
                                     results = false,
                                     page = 0,
                                 }) => {
    const totalPages = 6;
    const percentage = (page / totalPages) * 100;

    return (
        <>
            {landing ? (
                <header className="flex flex-row items-center justify-between w-[335px] pt-[24px] gap-[12px]">
                    <Logo className="grow"/>
                </header>
            ) : results ? (
                <header className="flex flex-row items-center justify-between w-full p-[20px] gap-[12px] bg-[#FFC633]">
                    <Logo/>
                    {results && <Timer/>}
                </header>
            ) : (
                <header className="flex flex-col w-[335px] pt-[24px] gap-[13px]">
                    <div className="flex flex-row items-center justify-between gap-[12px]">
                        <Back/>
                        <Logo className="grow"/>
                        {page && <Counter page={page} totalPages={totalPages}/>}
                    </div>

                    {percentage && <ProgressBar percentage={percentage}/>}
                </header>
            )}
        </>
    );

};

export default Header;
