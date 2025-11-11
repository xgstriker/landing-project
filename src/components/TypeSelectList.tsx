import React, {FC} from "react";
import {useRouter} from "next/navigation";
import TypeSelect from '@/components/TypeSelect';

interface TypeSelectListProps {
    items: { icon: FC; type: string }[];
    page: number;
    results?: boolean;
}

const TypeSelectList: FC<TypeSelectListProps> = ({ items, page, results }) => {
    const router = useRouter();

    const handleSelect = () => {
        router.push(results ? '/results' : `/quiz/${page + 1}`);
    };

    return (
        <div className="grow flex flex-col gap-[8px] justify-end w-full">
            {items.map(({icon, type}) => (
                <TypeSelect
                    key={type}
                    icon={icon}
                    type={type}
                    onClick={handleSelect}
                />
            ))}
        </div>
    );
}

export default TypeSelectList;
