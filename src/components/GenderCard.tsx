import Image from "next/image";

interface GenderCardProps {
    gender: string;
    onClick?: () => void;
}

function GenderCard({ gender, onClick }: GenderCardProps) {
    return (
        <div
            onClick={onClick}
            className="cursor-pointer rounded-[8px] w-[162px] shadow-[0_4px_16px_0_rgba(0,0,0,0.04)] transition hover:shadow-[0_4px_16px_0_rgba(0,0,0,0.1)]"
        >
            <div className="border-2 border-[#5349DB] bg-[#5349DB] rounded-[10px] overflow-hidden">
                <Image
                    src={`/${gender}.jpg`}
                    alt={gender}
                    width={160}
                    height={140}
                    className="object-cover object-top w-full h-auto"
                />
                <p className="text-[18px]/[22px] font-semibold text-white text-center p-[20.15px] capitalize">
                    {gender}
                </p>
            </div>
        </div>
    );
}

export default GenderCard;
