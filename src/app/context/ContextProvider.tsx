import { useState, type ReactNode } from "react";
import { GlobalContext } from "../hooks/useGlobals";
import type { Member } from "../../lib/types/member";
import { isObject, readStorage } from "../../lib/storage";

const readMember = (): Member | null => {
    // The saved member is valid only while the token cookie still exists
    if (!document.cookie.includes("accessToken=")) localStorage.removeItem("memberData");
    return readStorage<Member | null>("memberData", null, (value) =>
        isObject(value) && typeof value._id === "string" ? (value as unknown as Member) : null
    );
};

export default function ContextProvider({ children }: { children: ReactNode }) {
    const [authMember, setAuthMember] = useState<Member | null>(readMember);

    return (
        <GlobalContext.Provider value={{ authMember, setAuthMember }}>
            {children}
        </GlobalContext.Provider>
    );
}
