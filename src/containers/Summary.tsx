'use client';

import SummaryPointList from "@/components/SummaryPointList";
import DesireToChange from "@/components/icons/DesireToChange";
import Cravings from "@/components/icons/Cravings";
import MentalBlocks from "@/components/icons/MentalBlocks";
import Stress from "@/components/icons/Stress";

const items = [
    {icon: DesireToChange, type: 'Strong', name: 'Desire to change', percentage: 92},
    {icon: Cravings, type: 'High', name: 'Cravings', percentage: 84},
    {icon: MentalBlocks, type: 'High', name: 'Mental blocks', percentage: 74},
    {icon: Stress, type: 'Moderate', name: 'Stress', percentage: 52},
];

const Summary = () => {
    return (
        <div className="grow flex flex-col w-full justify-between items-center gap-[24px] ">
            <h1 className="font-bold text-[24px]/[28px] text-left w-full">Your Personal Summary</h1>
            <SummaryPointList items={items}/>
        </div>
    );
};

export default Summary;
