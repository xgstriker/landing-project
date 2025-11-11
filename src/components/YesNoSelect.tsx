import {FC, useState} from "react";

interface YesNoSelectProps {
    icon: FC<{ className?: string }>;
    type: string;
    color: string;
    onClick?: () => void;
}

const YesNoSelect: FC<YesNoSelectProps> = ({icon: Icon, type, color, onClick}) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="group flex flex-row items-center border rounded-[8px] w-full px-[20px] py-[16px] gap-[16px] cursor-pointer transition-colors"
            style={{
                borderColor: color,
                backgroundColor: hovered ? color : '#ffffff',
            }}
        >
            <div
                className="transition-colors"
                style={{color: hovered ? '#ffffff' : color}}
            >
                <Icon/>
            </div>
            <p
                className="text-[16px]/[20px] font-semibold transition-colors"
                style={{color: hovered ? '#ffffff' : '#303030'}}
            >
                {type}
            </p>
        </div>
    )
        ;
}

export default YesNoSelect;
