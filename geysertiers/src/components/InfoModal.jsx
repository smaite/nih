import React, { useState } from 'react';
import { TITLE_THRESHOLDS, TIER_POINTS } from '../lib/constants';
import './InfoModal.css';

const TIERS_DATA = [
    { tier: 'HT1', pts: 60, color: '#22c55e' },
    { tier: 'LT1', pts: 45, color: '#3b82f6' },
    { tier: 'HT2', pts: 30, color: '#a855f7' },
    { tier: 'LT2', pts: 20, color: '#06b6d4' },
    { tier: 'HT3', pts: 10, color: '#eab308' },
    { tier: 'LT3', pts: 6, color: '#ec4899' },
    { tier: 'HT4', pts: 4, color: '#f97316' },
    { tier: 'LT4', pts: 3, color: '#64748b' },
    { tier: 'HT5', pts: 2, color: '#78716c' },
    { tier: 'LT5', pts: 1, color: '#57534e' },
];

export default function InfoModal({ onClose }) {
    const [tab, setTab] = useState('titles');

    return (
        <div className="info-overlay" onClick={onClose}>
            <div className="info-box" onClick={e => e.stopPropagation()}>
                <button className="info-close" onClick={onClose}>✕</button>
                <h2 className="info-title">ℹ️ How It Works</h2>

                <div className="info-tabs">
                    <button
                        className={`info-tab ${tab === 'titles' ? 'info-tab--active' : ''}`}
                        onClick={() => setTab('titles')}
                    >
                        Titles
                    </button>
                    <button
                        className={`info-tab ${tab === 'points' ? 'info-tab--active' : ''}`}
                        onClick={() => setTab('points')}
                    >
                        Points
                    </button>
                </div>

                {tab === 'titles' && (
                    <div className="info-content">
                        <p className="info-desc">Titles are assigned based on total points across all categories.</p>
                        <div className="info-list">
                            {TITLE_THRESHOLDS.map(t => (
                                <div key={t.title} className="info-item">
                                    <span className="info-icon">{t.icon}</span>
                                    <span className="info-title-name">{t.title}</span>
                                    <span className="info-pts">{t.min}+ pts</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {tab === 'points' && (
                    <div className="info-content">
                        <p className="info-desc">Each tier placement awards points that count toward your title.</p>
                        <div className="info-list">
                            {TIERS_DATA.map(t => (
                                <div key={t.tier} className="info-item">
                                    <span
                                        className="info-tier-dot"
                                        style={{ background: t.color }}
                                    >
                                        {t.tier}
                                    </span>
                                    <span className="info-pts">{t.pts} points</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
