import React, {FC} from "react";
import SummaryPoint from "@/components/SummaryPoint";

interface SummaryPointListProps {
    items: { icon: FC; type: string; name: string; percentage: number; }[];
}

const SummaryPointList: FC<SummaryPointListProps> = ({ items }) => {
    return (
        <div className="grow flex flex-col w-full justify-between items-center gap-[8px]">
            {items.map(({icon, type, name, percentage}) => (
                <SummaryPoint
                    key={name}
                    icon={icon}
                    type={type}
                    name={name}
                    percentage={percentage}
                />
            ))}
        </div>
    );
}

export default SummaryPointList;
