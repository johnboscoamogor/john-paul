import { supabase, isSupabaseConfigured } from './supabase';
import { MobileWorker } from '../types';

if (!isSupabaseConfigured || !supabase) {
    console.error("Supabase is not configured. Worker service will not function.");
}

const getAllWorkers = async (): Promise<MobileWorker[]> => {
    if (!supabase) return [];
    const { data, error } = await supabase.from('mobile_workers').select('*');
    if (error) {
        console.error("Error fetching workers:", error);
        return [];
    }
    return data || [];
};

const toggleVerifiedStatus = async (workerId: string, newStatus: boolean): Promise<MobileWorker | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase
        .from('mobile_workers')
        .update({ verified: newStatus })
        .eq('id', workerId)
        .select()
        .single();
    
    if (error) {
        console.error("Error updating worker status:", error);
        return null;
    }
    return data;
};

// Add other functions that might be used by MobileWorkersStudio
const addWorker = async (worker: Omit<MobileWorker, 'id' | 'created_at' | 'verified'>): Promise<MobileWorker | null> => {
    if (!supabase) return null;
    const { data, error } = await supabase
        .from('mobile_workers')
        .insert({ ...worker, verified: false }) // New workers are not verified by default
        .select()
        .single();

    if (error) {
        console.error("Error adding worker:", error);
        return null;
    }
    return data;
};

const findWorkers = async (skill: string, location: string): Promise<MobileWorker[]> => {
    if (!supabase) return [];
    // A simple search: skill must match, and location must be a substring.
    // A more advanced implementation might use full-text search or location-based queries.
    const { data, error } = await supabase
        .from('mobile_workers')
        .select('*')
        .eq('skill_category', skill)
        .ilike('location', `%${location}%`)
        .eq('verified', true); // Only find verified workers

    if (error) {
        console.error("Error finding workers:", error);
        return [];
    }
    return data || [];
};


export const workerService = {
    getAllWorkers,
    toggleVerifiedStatus,
    addWorker,
    findWorkers,
};
