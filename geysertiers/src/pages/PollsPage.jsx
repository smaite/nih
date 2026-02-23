import React, { useState, useEffect } from 'react';
import { fetchPolls, votePoll } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from '../components/AuthModal';
import './PollsPage.css';

export default function PollsPage() {
    const { user } = useAuth();
    const [polls, setPolls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [voted, setVoted] = useState({});
    const [showAuth, setShowAuth] = useState(false);

    useEffect(() => {
        fetchPolls()
            .then(setPolls)
            .finally(() => setLoading(false));
    }, []);

    const handleVote = async (poll, optionIdx) => {
        if (!user) {
            setShowAuth(true);
            return;
        }
        if (voted[poll.id] !== undefined) return;
        try {
            const updated = await votePoll(poll.id, optionIdx, poll.votes);
            setPolls(prev => prev.map(p => p.id === poll.id ? { ...p, votes: updated } : p));
            setVoted(prev => ({ ...prev, [poll.id]: optionIdx }));
        } catch (e) {
            console.error(e);
        }
    };

    const getTotalVotes = (votes) => Object.values(votes || {}).reduce((s, v) => s + v, 0);

    if (loading) return (
        <div className="polls-loading">
            <div className="polls-spinner" />
            <span>Loading polls...</span>
        </div>
    );

    return (
        <div className="polls-page">
            <h2 className="polls-heading">Community Polls</h2>

            {!user && (
                <div className="polls-signin-banner">
                    <span>🗳️</span>
                    <span>Sign in to vote on polls</span>
                    <button className="polls-signin-btn" onClick={() => setShowAuth(true)}>Sign In</button>
                </div>
            )}

            {polls.length === 0 ? (
                <div className="polls-empty">
                    <span className="polls-empty-icon">🗳️</span>
                    <p>No active polls at the moment.</p>
                </div>
            ) : (
                <div className="polls-list">
                    {polls.map(poll => {
                        const total = getTotalVotes(poll.votes);
                        const isActive = poll.active && new Date(poll.end_date) > new Date();
                        const myVote = voted[poll.id];

                        return (
                            <div key={poll.id} className={`poll-card ${!isActive ? 'poll-card--closed' : ''}`}>
                                <div className="poll-header">
                                    <span className={`poll-badge ${isActive ? 'poll-badge--active' : 'poll-badge--ended'}`}>
                                        {isActive ? '● Active' : '⬜ Ended'}
                                    </span>
                                    {poll.end_date && (
                                        <span className="poll-date">
                                            {isActive ? 'Ends' : 'Ended'}: {new Date(poll.end_date).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>

                                <h3 className="poll-question">{poll.question}</h3>
                                <div className="poll-options">
                                    {(poll.options || []).map((opt, idx) => {
                                        const voteCount = poll.votes?.[idx] || 0;
                                        const pct = total > 0 ? Math.round((voteCount / total) * 100) : 0;
                                        const isChosen = myVote === idx;
                                        const hasVoted = myVote !== undefined;

                                        return (
                                            <button
                                                key={idx}
                                                className={`poll-option ${isChosen ? 'poll-option--chosen' : ''} ${!isActive ? 'poll-option--disabled' : ''}`}
                                                onClick={() => isActive && handleVote(poll, idx)}
                                                disabled={hasVoted || !isActive}
                                            >
                                                <div className="poll-option__bar" style={{ width: `${pct}%` }} />
                                                <span className="poll-option__label">{opt}</span>
                                                {(hasVoted || !isActive) && (
                                                    <span className="poll-option__pct">{pct}%</span>
                                                )}
                                                {isChosen && <span className="poll-option__check">✓</span>}
                                            </button>
                                        );
                                    })}
                                </div>
                                <div className="poll-footer">{total} votes</div>
                            </div>
                        );
                    })}
                </div>
            )}

            {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
        </div>
    );
}
