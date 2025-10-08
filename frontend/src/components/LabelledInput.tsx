import type { ChangeEvent } from "react";

interface LabelledInputType {
    label: string;
    placeholder: string;
    onChange: (e:ChangeEvent<HTMLInputElement>) => void;
    type?: string;
}

export const LabelledInput =({label, placeholder, onChange, type}:LabelledInputType) => {
    return (
        <div>
            <label className="block mb-2 p-4 text-sm font-semibold text-black">{label}</label>
            <input placeholder={placeholder} onChange={onChange} type={type || "text"} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"></input>
        </div>
    )
}