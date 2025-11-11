import React, {FC} from "react";
import ProgressBar from "@/components/ProgressBar";

interface SummaryPointProps {
    icon: FC;
    type: string;
    name: string;
    percentage: number;
}

const SummaryPoint: FC<SummaryPointProps> = ({icon: Icon, type, name, percentage}) => {
    const typeColors: Record<string, { bg: string; }> = {
        Strong: {bg: "#289F67"},
        High: {bg: "#E35244"},
        Moderate: {bg: "#FFC633"},
    };

    const colors = typeColors[type] || {bg: "#CCCCCC"};

    return (
        <div className="flex flex-row w-full border border-[#767AF9] gap-[12px] px-[12px] py-[15px] rounded-[8px]">
            <Icon/>
            <div className="flex flex-row w-full gap-[10px] h-[40px] justify-between">
                <div className="flex flex-col justify-between">
                    <p
                        className="w-fit px-[4px] py-[2px] bg-[#289F67] rounded-[4px] font-bold text-[10px]/[12px] text-white uppercase"
                        style={{backgroundColor: colors.bg}}
                    >
                        {type}
                    </p>
                    <p className="font-bold text-[16px]/[20px]">{name}</p>
                </div>
                <div className="grow flex flex-row justify-end items-center gap-[12px] max-w-[128px]">
                    <ProgressBar percentage={percentage} color={typeColors[type].bg} height={6} />
                    <p className="font-bold text-[14px]/[16px] uppercase">{percentage}%</p>
                </div>
            </div>
        </div>
    );
}

export default SummaryPoint;
