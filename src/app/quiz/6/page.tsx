import Header from "@/containers/Header"
import Quiz from "@/containers/Quiz"

export default function Home() {
    const page = 6;
    return (
        <body
            className="flex flex-col w-[375px] h-[640px] justify-between items-center gap-[32px] px-[20px] pb-[20px]">
        <Header page={page}/>
        <Quiz text={"Do you often seek ways to relax or unwind after a long, stressful day?"} page={page}
              yesNoAnswer={true} results={true}/>
        </body>
    );
}
