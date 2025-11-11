import Header from "@/containers/Header"
import Quiz from "@/containers/Quiz"

export default function Home() {
    const page = 4;
    return (
        <body
            className="flex flex-col w-[375px] h-[640px] justify-between items-center gap-[32px] px-[20px] pb-[20px]">
        <Header page={page}/>
        <Quiz
            text={"Do you sometimes feel like you're missing out if you don't participate in group activities or social events?"}
            page={page} yesNoAnswer={true}/>
        </body>
    );
}
