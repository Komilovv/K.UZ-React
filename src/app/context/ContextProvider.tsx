import { useState, type ReactNode } from "react";
import { GlobalContext } from "../hooks/useGlobals";
import type { Member } from "../../lib/types/member";

const readMember = (): Member | null => {
    // The saved member is valid only while the token cookie still exists
    if (!document.cookie.includes("accessToken=")) localStorage.removeItem("memberData");
    const data = localStorage.getItem("memberData");
    return data ? JSON.parse(data) : null;
};

export default function ContextProvider({ children }: { children: ReactNode }) {
    const [authMember, setAuthMember] = useState<Member | null>(readMember);

    return (
        <GlobalContext.Provider value={{ authMember, setAuthMember }}>
            {children}
        </GlobalContext.Provider>
    );
}
