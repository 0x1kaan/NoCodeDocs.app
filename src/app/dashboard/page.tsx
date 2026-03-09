import React from "react";
import DashboardClient from "./DashboardClient";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Manage your projects, documentation, and team wikis in NoDocs.",
    robots: { index: false, follow: false },
};

async function getProjects(userId: string) {
    try {
        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        );
        const { data, error } = await supabase
            .from("projects")
            .select("id, name, description, logo_url, created_at, updated_at")
            .eq("user_id", userId)
            .order("updated_at", { ascending: false });

        if (error) {
            console.error("Supabase error fetching projects:", error.message);
            return [];
        }
        return data || [];
    } catch (err) {
        console.error("Failed to fetch projects:", err);
        return [];
    }
}

export default async function DashboardPage() {
    const { userId } = auth();
    if (!userId) {
        redirect("/sign-in");
    }

    const initialProjects = await getProjects(userId!);

    return <DashboardClient initialProjects={initialProjects} />;
}
