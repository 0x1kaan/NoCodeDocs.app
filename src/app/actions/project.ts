"use server";

import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@supabase/supabase-js';

// Admin client — service role key bypasses RLS, no Clerk JWT template needed
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

export async function deleteProject(formData: FormData) {
    const { userId } = auth();
    if (!userId) return;

    const projectId = formData.get('projectId') as string;
    if (!projectId) return;

    const { error } = await supabaseAdmin
        .from('projects')
        .delete()
        .eq('id', projectId)
        .eq('user_id', userId);

    if (error) console.error("Error deleting project:", error.message);

    revalidatePath('/dashboard');
}

export async function createProject(data?: { name?: string, description?: string, logoUrl?: string }) {
    const { userId } = auth();

    if (!userId) {
        return { error: 'Unauthorized' };
    }

    const projectName = data?.name?.trim() || 'Untitled Project';
    const projectDesc = data?.description?.trim() || null;
    const projectLogo = data?.logoUrl?.trim() || null;

    const { data: insertedData, error } = await supabaseAdmin
        .from('projects')
        .insert({
            user_id: userId,
            name: projectName,
            description: projectDesc,
            logo_url: projectLogo,
            slug: `${projectName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
        })
        .select()
        .single();

    if (error) {
        console.error("Failed to create project:", error.message);
        return { error: `Failed to create project: ${error.message}` };
    }

    return { redirect: `/projects/${insertedData.id}` };
}
