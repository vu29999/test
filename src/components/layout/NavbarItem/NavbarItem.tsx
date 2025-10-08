import clsx from "clsx";
import Link from "next/link";
import { CaretDown, CaretRight } from "phosphor-react";
import { useState } from "react";

interface SubmenuItem {
    label: string;
    href: string;
}
interface NavbarItemProps {
    icon: React.ReactNode;
    label: string;
    submenu?: SubmenuItem[];
    collapsed?: boolean;
}

const NavbarItem = ({ icon, label, submenu, collapsed }: NavbarItemProps) => {
    const [open, setOpen] = useState(false); // trạng thái submenu mở hay đóng
    const hasSubmenu = submenu && submenu.length > 0; // kiểm tra có submenu hay không

    const handleToggle = () => {
        if (hasSubmenu) setOpen(!open);
    };

    return (
        <>
            <div
                className={clsx(
                    "flex cursor-pointer items-center rounded-[.4rem] border-t border-transparent p-[.8rem] transition duration-300",
                    !collapsed ? "justify-baseline" : "justify-center",
                    {
                        "border-neutral-200 bg-primary-50": open, // giữ hover style khi mở
                        "hover:border-neutral-200 hover:bg-primary-50": !open, // chỉ hover khi chưa mở
                    },
                )}
                onClick={handleToggle}
            >
                {/* Arrow chỉ hiện nếu có submenu và không collapsed */}
                {!collapsed &&
                    hasSubmenu &&
                    (open ? (
                        <CaretDown size={20} weight="fill" className="pr-[.4rem]" />
                    ) : (
                        <CaretRight size={20} weight="fill" className="pr-[.4rem]" />
                    ))}

                <div className={clsx(!collapsed ? "pr-[.8rem]" : "pr-0")}>{icon}</div>
                {/* Label ẩn nếu collapsed */}
                {!collapsed && (
                    <p className="text-sx-p leading-[1] color-01">{label}</p>
                )}
            </div>
            {/* 
      !collapsed	Sidebar không bị thu gọn
      hasSubmenu	Menu hiện tại có submenu
       */}
            {!collapsed && hasSubmenu && (
                <ul
                    className={clsx(
                        "overflow-hidden pl-[4.8rem] transition-all duration-300 ease-in-out",
                        open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0",
                    )}
                >
                    {submenu?.map((item, index) => {
                        return (
                            <li key={index}>
                                <Link
                                    href={item.href}
                                    title={item.label}
                                    className="color-01 font-medium text-sx-p block p-[.8rem]"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </>
    );
};

export default NavbarItem;
