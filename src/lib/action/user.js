
'use server'

import { json } from "better-auth";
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

// Get Token
export const getToken = async () => {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session?.user) {
        redirect("/login");
    }

    return session.session.token;
};

// Auth Fetch
export const authFetch = async (api) => {
    const token = await getToken();

    const res = await fetch(api, {
        headers: {
            authorization: `Bearer ${token}`,
        },
        cache: "no-store",
    });
  if(res.status===401 || res.status===403){
       redirect("/unauthorized");
    }
    return res;
};

export const protectedMutation= async(api,method,data) =>{
    const token=await getToken()
    const res=await fetch(api,{
        method:method,
        headers:{
            authorization:`Bearer ${token}`,
            "content-type":"application/json"
        },
        body: JSON.stringify(data)
    })
    if(res.status===401 || res.status===403){
       redirect("/unauthorized");
    }
    return res
}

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
