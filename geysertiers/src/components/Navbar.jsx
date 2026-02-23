import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';
import './Navbar.css';

export default function Navbar() {
    const { user, signOut } = useAuth();
    const [showAuth, setShowAuth] = useState(false);

    return (
        <>
            <nav className="navbar">
                <div className="navbar__logo">
                    <span className="navbar__logo-geyser">Geyser</span>
                    <span className="navbar__logo-tiers">Tiers</span>
                </div>
                <div className="navbar__actions">
                    <a
                        href="https://discord.gg/geysertiers"
                        target="_blank"
                        rel="noreferrer"
                        className="navbar__btn navbar__btn--join"
                    >
                        <span className="navbar__btn-icon">🎮</span>
                        Join Server
                    </a>
                    <a
                        href="https://cpvp.top"
                        target="_blank"
                        rel="noreferrer"
                        className="navbar__btn navbar__btn--cpvp"
                    >
                        Cpvp TL
                    </a>

                    {user ? (
                        <div className="navbar__user">
                            <span className="navbar__user-email">
                                {user.email?.split('@')[0]}
                            </span>
                            <button className="navbar__btn navbar__btn--signout" onClick={signOut}>
                                Sign Out
                            </button>
                        </div>
                    ) : (
                        <button
                            className="navbar__btn navbar__btn--signin"
                            onClick={() => setShowAuth(true)}
                        >
                            <span className="navbar__signin-icon">→</span>
                            Sign In
                        </button>
                    )}
                </div>
            </nav>
            {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
        </>
    );
}
