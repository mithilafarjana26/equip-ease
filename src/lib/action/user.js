
import "server-only";

import { auth } from "../auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

// Get all users
export const getUsers = async () => {
    const res = await fetch(`${BASE_URL}/user`, {
        cache: "no-store",
    });

    return res.json();
};

// Required Role
export const requiredRole = async (role) => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect("/login");
    }

    if (session.user.role !== role) {
        redirect("/unauthorized");
    }

    return session;
};
