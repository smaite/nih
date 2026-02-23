import React from 'react';
import { TIER_COLORS, CATEGORY_ICONS } from '../lib/constants';
import './TierBadge.css';

export default function TierBadge({ tier, category, size = 'sm' }) {
    if (!tier) return null;
    const style = TIER_COLORS[tier] || { bg: '#374151', text: '#9ca3af', label: tier };
    const isRetired = style.retired;

    return (
        <div
            className={`tier-badge tier-badge--${size} ${isRetired ? 'tier-badge--retired' : ''}`}
            style={{ background: style.bg, color: style.text }}
            title={category ? `${category}: ${tier}` : tier}
        >
            {category && size === 'sm' && (
                <span className="tier-badge__icon">{CATEGORY_ICONS[category] || '🎮'}</span>
            )}
            {category && size === 'md' && (
                <span className="tier-badge__icon tier-badge__icon--lg">{CATEGORY_ICONS[category] || '🎮'}</span>
            )}
            <span className="tier-badge__label">{tier}</span>
        </div>
    );
}
