'use client'
import { ChangeEvent, PropsWithChildren, Suspense } from "react";
import { BiSearchAlt2, BiSlider, BiSort } from "react-icons/bi";
import useFilterLogic from "../../hooks/use-filter-logic";
import { useMount } from "@repo/shared";
import { CgClose } from "react-icons/cg";
import SortingList from "./sorting-list";

export default function FiltersArea({ children }: PropsWithChildren) {
    return (
        <Suspense>
            <Content children={children} />
        </Suspense>
    )
}

function Content({ children }: PropsWithChildren) {
    const { mount } = useMount()
    const { search, setSearh, setIntracted, clearFilters } = useFilterLogic()
    const changeHandler = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        setIntracted(true)
        setSearh(e.target.value)
    }
    return (
        <div className="bg-base-200 shadow-inner border-b-2 border-base-content/10 fixed w-dvw z-50 top-15.5 md:top-16 h-11">
            <div className="container mx-auto flex items-center px-7">
                <BiSearchAlt2 />
                <input disabled={!mount} value={search} onChange={(e) => changeHandler(e)} className="w-full input input-ghost outline-0 bg-base-200 text-xs placeholder:text-xs p-0 ms-2" type="text" placeholder="Search product ..." />
                <div className="dropdown dropdown-end">
                    <button disabled={!mount} tabIndex={0} role="button" className="btn ring-0 border-0 outline-0 bg-transparent disabled:cursor-not-allowed"><BiSlider /></button>
                    <ul tabIndex={-1} className="text-xs border-2 top-8 border-base-content/20 dropdown-content menu bg-base-100 rounded-box z-1 w-37 p-2 duration-700">
                        <div className="p-1 font-semibold mb-1">Select category</div>
                        {children}
                    </ul>
                </div>
                <div className="dropdown dropdown-end">
                    <button disabled={!mount} tabIndex={0} role="button" className="btn ring-0 border-0 outline-0 bg-transparent disabled:cursor-not-allowed"><BiSort /></button>
                    <ul tabIndex={-1} className="text-xs border-2 top-8 border-base-content/20 dropdown-content menu bg-base-100 rounded-box z-1 w-37 p-2 duration-700">
                        <div className="p-1 font-semibold mb-1">Select category</div>
                        <SortingList />
                    </ul>
                </div>
                <button onClick={clearFilters} disabled={!mount} tabIndex={0} role="button" className="btn ring-0 border-0 outline-0 bg-transparent disabled:cursor-not-allowed"><CgClose /></button>
            </div>
        </div>
    )
}