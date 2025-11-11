import Header from "@/containers/Header"
import Quiz from "@/containers/Quiz"
import StressOrAnxiety from "@/components/icons/StressOrAnxiety";
import Socializing from "@/components/icons/Socializing";
import Relaxation from "@/components/icons/Relaxation";
import EmotionalEscape from "@/components/icons/EmotionalEscape";
import Habit from "@/components/icons/Habit";
import ConfidenceBoost from "@/components/icons/ConfidenceBoost";

const items = [
    {icon: StressOrAnxiety, type: 'Stress or anxiety'},
    {icon: Socializing, type: 'Socializing'},
    {icon: Relaxation, type: 'Relaxation'},
    {icon: EmotionalEscape, type: 'Emotional escape'},
    {icon: Habit, type: 'Habit'},
    {icon: ConfidenceBoost, type: 'Confidence boost'},
];

export default function Home() {
    const page = 2;
    return (
        <body
            className="flex flex-col w-[375px] h-[640px] justify-between items-center gap-[32px] px-[20px] pb-[20px]">
        <Header page={page}/>
        <Quiz text={"What do you think is the main reason you drink?"} items={items} page={page}/>
        </body>
    );
}
