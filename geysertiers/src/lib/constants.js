export const CATEGORIES = ['Overall', 'UHC', 'Sword', 'Axe', 'Mace', 'Diasmp', 'SMP', 'Nethpot', 'Diapot', 'Crystal', 'TNT Cart'];

export const TIER_COLORS = {
    HT1: { bg: '#22c55e', text: '#fff', label: 'HT1' },
    LT1: { bg: '#3b82f6', text: '#fff', label: 'LT1' },
    HT2: { bg: '#a855f7', text: '#fff', label: 'HT2' },
    LT2: { bg: '#06b6d4', text: '#fff', label: 'LT2' },
    HT3: { bg: '#eab308', text: '#000', label: 'HT3' },
    LT3: { bg: '#ec4899', text: '#fff', label: 'LT3' },
    HT4: { bg: '#f97316', text: '#fff', label: 'HT4' },
    LT4: { bg: '#64748b', text: '#fff', label: 'LT4' },
    HT5: { bg: '#78716c', text: '#fff', label: 'HT5' },
    LT5: { bg: '#57534e', text: '#fff', label: 'LT5' },
    // Retired variants
    RHT1: { bg: '#166534', text: '#fff', label: 'RHT1', retired: true },
    RLT1: { bg: '#1d4ed8', text: '#fff', label: 'RLT1', retired: true },
    RHT2: { bg: '#7e22ce', text: '#fff', label: 'RHT2', retired: true },
    RLT2: { bg: '#0e7490', text: '#fff', label: 'RLT2', retired: true },
};

export const TIER_POINTS = {
    HT1: 60, LT1: 45,
    HT2: 30, LT2: 20,
    HT3: 10, LT3: 6,
    HT4: 4, LT4: 3,
    HT5: 2, LT5: 1,
    RHT1: 60, RLT1: 45,
    RHT2: 30, RLT2: 20,
};

export const TITLE_THRESHOLDS = [
    { min: 400, title: 'Combat Grandmaster', icon: '💎' },
    { min: 250, title: 'Combat Master', icon: '💎' },
    { min: 100, title: 'Combat Ace', icon: '⚡' },
    { min: 50, title: 'Combat Specialist', icon: '🛡️' },
    { min: 20, title: 'Combat Cadet', icon: '⚔️' },
    { min: 10, title: 'Combat Novice', icon: '🗡️' },
    { min: 0, title: 'Rookie', icon: '🌱' },
];

export const getTitle = (points) => {
    return TITLE_THRESHOLDS.find(t => points >= t.min) || TITLE_THRESHOLDS[TITLE_THRESHOLDS.length - 1];
};

export const CATEGORY_ICONS = {
    'UHC': '❤️',
    'Sword': '⚔️',
    'Axe': '🪓',
    'Mace': '🔨',
    'Diasmp': '💀',
    'SMP': '🌿',
    'Nethpot': '🧪',
    'Diapot': '💊',
    'Crystal': '💎',
    'TNT Cart': '💣',
};

export const REGIONS = ['NA', 'EU', 'OCE', 'ASIA'];

export const REGION_COLORS = {
    NA: { bg: '#1e40af', text: '#fff' },
    EU: { bg: '#065f46', text: '#fff' },
    OCE: { bg: '#7c3aed', text: '#fff' },
    ASIA: { bg: '#c2410c', text: '#fff' },
};
