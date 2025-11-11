'use client';


import GetImage from "@/functions/GetImage";
import Transition from "@/components/icons/Transition";

const ComparisonImage = () => {
    return (
        <div className="relative flex flex-row w-full rounded-[8px] overflow-hidden">
            <GetImage comparison={"Before"} />
            <div className="absolute px-[12px] py-[4px] bg-white/60 rounded-[4px] bottom-[10px] left-[10px] font-semibold text-[14px]/[18px]">Before</div>
            <Transition className={"absolute left-50 -translate-x-15"} />
            <GetImage comparison={"After"} />
            <div className="absolute px-[12px] py-[4px] bg-white/60 rounded-[4px] bottom-[10px] right-[10px] font-semibold text-[14px]/[18px]">After</div>
        </div>
    );
};

export default ComparisonImage;
