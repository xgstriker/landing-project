import React, {FC} from "react";
import {useRouter} from "next/navigation";
import YesNoSelect from "@/components/YesNoSelect";
import Yes from "@/components/yesNo/Yes";
import ImNotSure from "@/components/yesNo/ImNotSure";
import No from "@/components/yesNo/No";

interface YesNoSelectListProps {
    page: number;
    results?: boolean;
}

const items = [
    {icon: Yes, type: 'Yes', color: "#289F67"},
    {icon: ImNotSure, type: 'I’m not sure', color: "#FFC633"},
    {icon: No, type: 'No', color: "#E35244"},
];

const YesNoSelectList: FC<YesNoSelectListProps> = ({ page, results }) => {
    const router = useRouter();

    const handleSelect = () => {
        router.push(results ? '/results' : `/quiz/${page + 1}`);
    };

    return (
        <div className="grow flex flex-col gap-[8px] justify-end w-full">
            {items.map(({icon, type, color}) => (
                <YesNoSelect
                    key={type}
                    icon={icon}
                    type={type}
                    color={color}
                    onClick={handleSelect}
                />
            ))}
        </div>
    );
}

export default YesNoSelectList;
