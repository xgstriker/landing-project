import React, {FC} from "react";

interface TypeSelectProps {
    icon: FC;
    type: string;
    onClick?: () => void;
}

const TypeSelect: FC<TypeSelectProps> = ({ icon: Icon, type, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="flex flex-row border-[1px] border-[#F1F1F1] rounded-[8px] w-full px-[12px] py-[16px] gap-[12px] bg-[#ffffff] hover:bg-[#767AF9] hover:text-white cursor-pointer">
            <Icon /> <p className="text-[16px]/[20px] font-semibold">{type}</p>
        </div>
    );
}

export default TypeSelect;
