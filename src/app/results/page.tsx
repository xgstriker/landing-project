import Header from "@/containers/Header"
import Quiz from "@/containers/Quiz"
import Results from "@/containers/Results";

export default function Home() {
    return (
        <body
            className="flex flex-col w-[375px]">
        <Header results={true}/>
        <Results/>
        </body>
    );
}
