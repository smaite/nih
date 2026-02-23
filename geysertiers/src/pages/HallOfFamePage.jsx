import React, { useState, useEffect } from 'react';
import { fetchHallOfFame } from '../lib/api';
import './HallOfFamePage.css';

export default function HallOfFamePage() {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHallOfFame()
            .then(setEntries)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="hof-loading">
            <div className="hof-spinner" />
            <span>Loading...</span>
        </div>
    );

    return (
        <div className="hof-page">
            <div className="hof-hero">
                <span className="hof-hero__icon">🏛️</span>
                <h2 className="hof-hero__title">Hall of Fame</h2>
                <p className="hof-hero__sub">Legends who shaped the Geyser PvP scene</p>
            </div>

            {entries.length === 0 ? (
                <div className="hof-empty">
                    <span className="hof-empty-icon">🌟</span>
                    <p>No inductees yet. Legends will be recognized here.</p>
                </div>
            ) : (
                <div className="hof-grid">
                    {entries.map(entry => (
                        <div key={entry.id} className="hof-card">
                            <div className="hof-card__glow" />
                            <img
                                src={entry.avatar_url || `https://ui-avatars.com/api/?name=${entry.username}&background=1a1a2e&color=ffd700&size=80`}
                                alt={entry.username}
                                className="hof-avatar"
                                onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${entry.username}&background=1a1a2e&color=ffd700&size=80`; }}
                            />
                            <div className="hof-card__name">{entry.username}</div>
                            <div className="hof-card__achievement">{entry.achievement}</div>
                            {entry.description && (
                                <p className="hof-card__desc">{entry.description}</p>
                            )}
                            {entry.year && <div className="hof-card__year">Class of {entry.year}</div>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
