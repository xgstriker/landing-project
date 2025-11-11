import Header from "@/containers/Header"
import Quiz from "@/containers/Quiz"
import Health from '@/components/icons/Health';
import Relationships from '@/components/icons/Relationships';
import Control from '@/components/icons/Control';
import Money from '@/components/icons/Money';
import Performance from '@/components/icons/Performance';
import RoleModel from '@/components/icons/RoleModel';

const items = [
    { icon: Health,        type: 'Health' },
    { icon: Relationships, type: 'Relationships' },
    { icon: Control,       type: 'Control' },
    { icon: Money,         type: 'Money' },
    { icon: Performance,   type: 'Performance' },
    { icon: RoleModel,     type: 'Role model' },
];

export default function Home() {
    const page = 1;
    return (
        <body
            className="flex flex-col w-[375px] h-[640px] justify-between items-center gap-[32px] px-[20px] pb-[20px]">
            <Header page={page}/>
            <Quiz text={"What is your main reason for wanting to quit drinking?"} items={items} page={page} />
        </body>
    );
}
