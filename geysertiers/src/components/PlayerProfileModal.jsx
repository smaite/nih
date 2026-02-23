import React from 'react';
import { CATEGORIES, CATEGORY_ICONS, TIER_COLORS, getTitle } from '../lib/constants';
import RegionBadge from './RegionBadge';
import TierBadge from './TierBadge';
import './PlayerProfileModal.css';

const PLATFORM_COLORS = {
    Bedrock: '#43b581',
    Java: '#f0c040',
};

const DEVICE_ICONS = {
    Mobile: '📱',
    PC: '🖥️',
    Console: '🎮',
};

export default function PlayerProfileModal({ player, onClose }) {
    if (!player) return null;
    const title = getTitle(player.points);

    const getTierForCategory = (cat) => {
        const t = player.tiers?.find(t => t.category === cat);
        return t ? t.tier : null;
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>✕</button>

                <h2 className="modal-title">Player Profile</h2>

                <div className="modal-avatar-wrap">
                    <img
                        src={player.avatar_url || `https://ui-avatars.com/api/?name=${player.username}&background=1e293b&color=fff&size=120`}
                        alt={player.username}
                        className="modal-avatar"
                        onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${player.username}&background=1e293b&color=fff&size=120`; }}
                    />
                </div>

                <div className="modal-username">{player.username}</div>
                <div className="modal-title-row">
                    <span className="modal-title-icon">{title.icon}</span>
                    <span className="modal-title-text">{title.title}</span>
                </div>
                <div className="modal-points">{player.points} points</div>

                <div className="modal-tags">
                    <RegionBadge region={player.region} />
                    <span
                        className="modal-tag"
                        style={{ background: PLATFORM_COLORS[player.platform] || '#374151' }}
                    >
                        {player.platform}
                    </span>
                    <span className="modal-tag modal-tag--device">
                        {DEVICE_ICONS[player.device] || '❓'} {player.device}
                    </span>
                </div>

                <div className="modal-tiers-heading">Tiers</div>
                <div className="modal-tiers-grid">
                    {CATEGORIES.filter(c => c !== 'Overall').map(cat => {
                        const tier = getTierForCategory(cat);
                        return (
                            <div
                                key={cat}
                                className={`modal-tier-card ${tier ? '' : 'modal-tier-card--empty'}`}
                            >
                                <span className="modal-tier-card__icon">{CATEGORY_ICONS[cat] || '🎮'}</span>
                                <span className="modal-tier-card__cat">{cat}</span>
                                <span className="modal-tier-card__tier">
                                    {tier || '—'}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
