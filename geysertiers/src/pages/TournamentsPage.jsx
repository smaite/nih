import React, { useState, useEffect } from 'react';
import { fetchTournaments } from '../lib/api';
import './TournamentsPage.css';

const STATUS_STYLES = {
    'Open For Signup': { color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
    'Upcoming': { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    'Completed': { color: '#64748b', bg: 'rgba(100,116,139,0.1)' },
    'In Progress': { color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
};

export default function TournamentsPage() {
    const [tournaments, setTournaments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTournaments()
            .then(setTournaments)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="tourn-loading">
            <div className="tourn-spinner" />
            <span>Loading tournaments...</span>
        </div>
    );

    return (
        <div className="tourn-page">
            <h2 className="tourn-heading">Tournaments</h2>
            {tournaments.length === 0 ? (
                <div className="tourn-empty">
                    <span className="tourn-empty-icon">🏆</span>
                    <p>No tournaments scheduled yet.</p>
                </div>
            ) : (
                <div className="tourn-grid">
                    {tournaments.map(t => {
                        const statusStyle = STATUS_STYLES[t.status] || STATUS_STYLES['Upcoming'];
                        return (
                            <div key={t.id} className="tourn-card">
                                <div className="tourn-card__header">
                                    <span className="tourn-type-badge">{t.type}</span>
                                    <span
                                        className="tourn-status-badge"
                                        style={{ color: statusStyle.color, background: statusStyle.bg }}
                                    >
                                        {t.status}
                                    </span>
                                </div>

                                <h3 className="tourn-name">{t.name}</h3>
                                {t.description && <p className="tourn-desc">{t.description}</p>}

                                <div className="tourn-details">
                                    {t.date && (
                                        <div className="tourn-detail">
                                            <span className="tourn-detail__icon">📅</span>
                                            <span>{new Date(t.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                        </div>
                                    )}
                                    {t.prize_pool && (
                                        <div className="tourn-detail">
                                            <span className="tourn-detail__icon">🏅</span>
                                            <span>{t.prize_pool}</span>
                                        </div>
                                    )}
                                </div>

                                {t.status === 'Open For Signup' && (
                                    <button className="tourn-signup-btn">
                                        Sign Up →
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
