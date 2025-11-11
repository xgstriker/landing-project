'use client';

import ComparisonImage from "@/containers/ComparisonImage";
import DrinkingPatterns from "@/components/icons/DrinkingPatterns";
import Goal from "@/components/icons/Goal";

const QuizResults = () => {
    return (
        <div className="flex flex-col w-full gap-[24px]">
            <h1 className="text-[24px]/[28px] font-bold">Your personalized Alcohol-Free Plan is ready!</h1>
            {/*<DetailBox />*/}
            <div className="flex flex-row gap-[19.5px]">
                <div className="w-full flex flex-row gap-[8px] items-center">
                    <DrinkingPatterns/>
                    <div>
                        <p className="font-regular text-[10px]/[12px]">Drinking patterns</p>
                        <p className="font-bold text-[12px]/[14px]">Imbalanced</p>
                    </div>
                </div>

                <div className="w-[1px] h-[43px] bg-[#767AF9]"/>

                <div className="w-full flex flex-row gap-[8px] items-center">
                    <Goal className={"min-w-[32px]"} />
                    <div>
                        <p className="font-regular text-[10px]/[12px]">Goal</p>
                        <p className="font-bold text-[12px]/[14px]">Regain control and live alcohol-free</p>
                    </div>
                </div>

            </div>
            <ComparisonImage/>
        </div>
    );
};

export default QuizResults;
