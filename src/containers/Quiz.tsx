'use client';

import React, {FC} from 'react';
import TextBlock from '@/components/TextBlock';
import TypeSelectList from "@/components/TypeSelectList";
import YesNoSelectList from "@/components/YesNoSelectList";

interface QuizProps {
    text: string;
    items?: { icon: FC; type: string }[];
    yesNoAnswer?: boolean;
    page: number;
    results?: boolean;
}

const Quiz: FC<QuizProps> = ({text, items, yesNoAnswer, page, results}) => {
    return (
        <div className="grow flex flex-col w-full justify-between items-center gap-[24px]">
            <TextBlock heading={text}/>
            {items && <TypeSelectList items={items} page={page} results={results} />}
            {yesNoAnswer && <YesNoSelectList page={page} results={results} />}
        </div>
    );
};

export default Quiz;
