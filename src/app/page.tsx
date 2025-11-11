import Header from "@/containers/Header"
import Landing from "@/containers/Landing"

export default function Home() {
    return (
        <body className="flex flex-col w-[375px] h-[640px] justify-between items-center gap-[32px] px-[20px] pb-[20px]">
            <Header landing={true} />
            <Landing />
        </body>
    );
}
