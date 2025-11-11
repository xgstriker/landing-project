'use client';
import Image from 'next/image';
import {FC, useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import TextBlock from "@/components/TextBlock"
import GenderCard from "@/components/GenderCard";

type Gender = 'male' | 'female' | null;

const GENDER_COOKIE = 'gender';

const Landing: FC = () => {
    const [selected, setSelected] = useState<Gender>(null);
    const router = useRouter();

    const handleSelect = (value: Exclude<Gender, null>) => {
        setSelected(value);

        document.cookie = `${GENDER_COOKIE}=${value}; max-age=${
            60 * 60 * 24 * 365
        }; path=/`;

        router.push('/quiz/1');
    };

    return (
        <div className="grow flex flex-col w-full justify-between align-center gap-[24px]">
            <TextBlock heading={"What is your gender?"} comment={"We will use this to personalize your plan"} />
            <div className="grow flex flex-row gap-[12px] items-center">
                <GenderCard
                    onClick={() => handleSelect('male')}
                    gender={"male"}
                />
                <GenderCard
                    onClick={() => handleSelect('female')}
                    gender={"female"}
                />
            </div>
        </div>
    );
};

export default Landing;
