import { supabase } from './supabase';

export async function fetchPlayers() {
    const { data: players, error: pErr } = await supabase
        .from('players')
        .select('*')
        .order('points', { ascending: false });
    if (pErr) throw pErr;

    const { data: tiers, error: tErr } = await supabase
        .from('player_tiers')
        .select('*');
    if (tErr) throw tErr;

    return players.map((p, idx) => ({
        ...p,
        rank: idx + 1,
        tiers: tiers.filter(t => t.player_id === p.id),
    }));
}

export async function fetchTournaments() {
    const { data, error } = await supabase
        .from('tournaments')
        .select('*')
        .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
}

export async function fetchPolls() {
    const { data, error } = await supabase
        .from('polls')
        .select('*')
        .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
}

export async function fetchHallOfFame() {
    const { data, error } = await supabase
        .from('hall_of_fame')
        .select('*')
        .order('year', { ascending: false });
    if (error) throw error;
    return data;
}

export async function votePoll(pollId, optionIndex, currentVotes) {
    const updated = { ...currentVotes };
    updated[optionIndex] = (updated[optionIndex] || 0) + 1;
    const { error } = await supabase
        .from('polls')
        .update({ votes: updated })
        .eq('id', pollId);
    if (error) throw error;
    return updated;
}
