"use client";

import NavbarProfile from "@/components/layout/NavbarProfile/NavbarProfile";
import Logo from "@/components/ui/logo";
import clsx from "clsx";
import { cn } from "@/lib/utils"

import { useState } from "react";

import { CaretDoubleLeft, CaretDoubleRight } from "phosphor-react";
import NavbarItem from "@/components/layout/NavbarItem/NavbarItem";
import { navbarItems } from "@/mocks/navbarItem.mock";

interface NavbarProps {
    isOpen: boolean;
}
const Navbar = ({ isOpen }: NavbarProps) => {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            <div
                className={cn(
                    "z-[1000] text-[20px] text-[10px] text-med-p fixed top-0 left-0 box-border h-screen shrink-0 overflow-y-auto border-r border-neutral-200 bg-white p-[12px] lg:sticky lg:translate-x-0 transition-transform duration-300 ",
                    isOpen ? "translate-x-0" : "-translate-x-full",
                    collapsed ? "w-[80px]" : "w-[248px]",
                )}
            >
                <Logo collapsed={collapsed} />
                <NavbarProfile collapsed={collapsed} />
                <div className="max-h-[55rem] overflow-y-auto py-[1.6rem]">
                    {navbarItems.map((item, index) => {
                        return (
                            <NavbarItem
                                key={index}
                                icon={item.icon}
                                label={item.label}
                                collapsed={collapsed}
                                submenu={item.submenu}
                            />
                        );
                    })}
                </div>

                <div className="fixed bottom-[1.6rem] left-1/2 box-border w-[calc(100%-3.2rem)] -translate-x-1/2 transform rounded-[1rem] border border-neutral-200 p-[.2rem]">
                    <button
                        onClick={() => setCollapsed((prev) => !prev)}
                        className={clsx(
                            "flex w-full cursor-pointer items-center justify-center gap-[.8rem] rounded-[.8rem] border-[0.5px] border-b-0 border-neutral-200 py-[.8rem] text-center",
                            collapsed ? "min-w-[4rem]" : "",
                        )}
                    >
                        {/* Icon + Text */}
                        {collapsed ? (
                            <CaretDoubleRight size={20} />
                        ) : (
                            <CaretDoubleLeft size={20} />
                        )}
                        <span
                            className={clsx(
                                "text-sxs-p font-semibold text-neutral-900 transition-opacity duration-300",
                                collapsed ? "hidden" : "inline-block",
                            )}
                        >
                            메뉴 접기
                        </span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default Navbar;
