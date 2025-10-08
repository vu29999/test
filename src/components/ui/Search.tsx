
import React from "react";
import { MagnifyingGlass } from "phosphor-react";


interface SearchProps {
    placeholder?: string;
}


const Search = ({ placeholder = "Search" }: SearchProps) => (
    <div className="flex items-center gap-[.8rem] bg-neutral-50 p-[1.2rem] border border-neutral-200 rounded-[1rem] w-full">
        <MagnifyingGlass size={20} weight="light" className="text-neutral-500" />
        <input
            type="text"
            placeholder={placeholder}
            className="bg-transparent border-none outline-none w-full font-normal text-med-p text-neutral-500 placeholder:text-neutral-500"
        />
    </div>
);

export default Search;
