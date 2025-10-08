import { BookOpenTextIcon } from "lucide-react";
import {
    ChatsTeardrop,
    Question,
    GraduationCap,
    TreeStructure,
} from "phosphor-react";

export const navbarItems = [
    {
        label: "커뮤니티",
        href: "#",
        icon: <ChatsTeardrop size={20} />,
        submenu: [
            {
                label: "오늘의 SAP",
                href: "#",
            },
            {
                label: "IT 개발 이야기",
                href: "#",
            },
        ],
    },
    {
        label: "Q&A",
        href: "#",
        icon: <Question size={20} />,
        submenu: [
            {
                label: "SAP Tech",
                href: "#",
            },
            {
                label: "커리어",
                href: "#",
            },
        ],
    },
    {
        label: "지식",
        href: "#",
        icon: <GraduationCap size={20} />,
        submenu: [
            {
                label: "SAP 뉴스",
                href: "#",
            },
            {
                label: "정보",
                href: "#",
            },
            {
                label: "Onepaper",
                href: "#",
            },
            {
                label: "트렌드",
                href: "#",
            },
            {
                label: "팁",
                href: "#",
            },
        ],
    },
    {
        label: "교육",
        href: "#",
        icon: <BookOpenTextIcon size={20} />,
        submenu: [
            {
                label: "자격증 / 강좌 정보",
                href: "#",
            },
        ],
    },
    {
        label: "ABAP 3.0",
        icon: <TreeStructure size={20} />,
        submenu: [
            {
                label: "저자에게 남기는 질문",
                href: "#",
            },
            {
                label: "교재 소스",
                href: "#",
            },
        ],
    },
];
