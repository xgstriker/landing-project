import { FC } from "react";

interface ProgressBarProps {
    percentage: number;
    color?: string;
    height?: number;
}

const ProgressBar: FC<ProgressBarProps> = ({ percentage, color = "#767AF9", height = 3 }) => {
    const safePercent = Math.min(Math.max(percentage, 0), 100);

    return (
        <div
            className="w-full rounded-full overflow-hidden bg-[#E4E4E4]"
            style={{ height }}
        >
            <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                    width: `${safePercent}%`,
                    backgroundColor: color,
                }}
            />
        </div>
    );
};

export default ProgressBar;
