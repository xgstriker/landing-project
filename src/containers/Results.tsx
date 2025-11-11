'use client';

import QuizResults from "@/containers/QuizResults";
import Summary from "@/containers/Summary";


const Results = () => {
    return (
        <div className="grow flex flex-col w-full justify-between items-center gap-[40px] px-[20px] py-[40px]">
            <QuizResults />
            <Summary />
        </div>
    );
};

export default Results;
