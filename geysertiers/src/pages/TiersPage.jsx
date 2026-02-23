import React, { useState, useEffect, useMemo } from 'react';
import { fetchPlayers } from '../lib/api';
import { CATEGORIES, CATEGORY_ICONS, getTitle } from '../lib/constants';
import TierBadge from '../components/TierBadge';
import RegionBadge from '../components/RegionBadge';
import PlayerProfileModal from '../components/PlayerProfileModal';
import InfoModal from '../components/InfoModal';
import './TiersPage.css';

export default function TiersPage() {
    const [players, setPlayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeCategory, setActiveCategory] = useState('Overall');
    const [search, setSearch] = useState('');
    const [selectedPlayer, setSelectedPlayer] = useState(null);
    const [showInfo, setShowInfo] = useState(false);

    useEffect(() => {
        fetchPlayers()
            .then(setPlayers)
            .catch(e => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    const filtered = useMemo(() => {
        let list = players;
        if (search.trim()) {
            list = list.filter(p =>
                p.username.toLowerCase().includes(search.toLowerCase())
            );
        }
        // Sort by category tier if not overall
        if (activeCategory !== 'Overall') {
            list = [...list].sort((a, b) => {
                const ta = a.tiers?.find(t => t.category === activeCategory)?.tier || 'ZZ';
                const tb = b.tiers?.find(t => t.category === activeCategory)?.tier || 'ZZ';
                const TIER_ORDER = ['HT1', 'LT1', 'HT2', 'LT2', 'HT3', 'LT3', 'HT4', 'LT4', 'HT5', 'LT5', 'RHT1', 'RLT1', 'RHT2', 'RLT2', 'ZZ'];
                return TIER_ORDER.indexOf(ta) - TIER_ORDER.indexOf(tb);
            });
        }
        return list;
    }, [players, search, activeCategory]);

    const getTierForCategory = (player, cat) => {
        return player.tiers?.find(t => t.category === cat)?.tier;
    };

    return (
        <div className="tiers-page">
            {/* Category Tabs */}
            <div className="cat-tabs-wrapper">
                <div className="cat-tabs">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat}
                            className={`cat-tab ${activeCategory === cat ? 'cat-tab--active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat !== 'Overall' && <span>{CATEGORY_ICONS[cat]}</span>}
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Search + Info */}
            <div className="tiers-controls">
                <div className="tiers-search-wrap">
                    <span className="tiers-search-icon">🔍</span>
                    <input
                        type="text"
                        className="tiers-search"
                        placeholder="Search player..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                    {search && (
                        <button className="tiers-search-clear" onClick={() => setSearch('')}>✕</button>
                    )}
                </div>
                <button className="tiers-info-btn" onClick={() => setShowInfo(true)} title="How it works">ⓘ</button>
            </div>

            {/* Table */}
            {loading ? (
                <div className="tiers-loading">
                    <div className="tiers-spinner" />
                    <span>Loading players...</span>
                </div>
            ) : error ? (
                <div className="tiers-error">⚠️ {error}</div>
            ) : (
                <div className="tiers-table-wrap">
                    <table className="tiers-table">
                        <thead>
                            <tr>
                                <th className="col-rank">#</th>
                                <th className="col-player">Player</th>
                                <th className="col-region">Region</th>
                                <th className="col-tiers">
                                    {activeCategory === 'Overall' ? 'Tiers' : activeCategory}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((player, idx) => {
                                const title = getTitle(player.points);
                                return (
                                    <tr
                                        key={player.id}
                                        className="tiers-row"
                                        onClick={() => setSelectedPlayer(player)}
                                    >
                                        <td className="col-rank">
                                            <span className={`rank-num rank-num--${idx < 3 ? idx + 1 : 'default'}`}>
                                                {idx + 1}.
                                            </span>
                                        </td>
                                        <td className="col-player">
                                            <div className="player-cell">
                                                <img
                                                    src={player.avatar_url || `https://ui-avatars.com/api/?name=${player.username}&background=1e293b&color=fff&size=40`}
                                                    alt={player.username}
                                                    className="player-avatar"
                                                    onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${player.username}&background=1e293b&color=fff&size=40`; }}
                                                />
                                                <div className="player-info">
                                                    <span className="player-name">{player.username}</span>
                                                    <span className="player-title">
                                                        {title.icon} {title.title}
                                                        <span className="player-pts"> ({player.points} pts)</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="col-region">
                                            <RegionBadge region={player.region} />
                                        </td>
                                        <td className="col-tiers">
                                            <div className="tier-row">
                                                {activeCategory === 'Overall'
                                                    ? CATEGORIES.filter(c => c !== 'Overall').map(cat => {
                                                        const tier = getTierForCategory(player, cat);
                                                        return tier ? (
                                                            <TierBadge key={cat} tier={tier} category={cat} size="sm" />
                                                        ) : null;
                                                    })
                                                    : (() => {
                                                        const tier = getTierForCategory(player, activeCategory);
                                                        return tier ? <TierBadge tier={tier} size="sm" /> : <span className="no-tier">—</span>;
                                                    })()
                                                }
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="no-results">No players found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedPlayer && (
                <PlayerProfileModal
                    player={selectedPlayer}
                    onClose={() => setSelectedPlayer(null)}
                />
            )}
            {showInfo && <InfoModal onClose={() => setShowInfo(false)} />}
        </div>
    );
}
