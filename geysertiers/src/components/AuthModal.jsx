import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './AuthModal.css';

export default function AuthModal({ onClose }) {
    const { signIn, signUp } = useAuth();
    const [mode, setMode] = useState('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            if (mode === 'signin') {
                await signIn(email, password);
                onClose();
            } else {
                const data = await signUp(email, password);
                if (data.session) {
                    onClose();
                } else {
                    setSuccess('Check your email to confirm your account!');
                }
            }
        } catch (err) {
            setError(err.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-overlay" onClick={onClose}>
            <div className="auth-box" onClick={e => e.stopPropagation()}>
                <button className="auth-close" onClick={onClose}>✕</button>

                <div className="auth-header">
                    <div className="auth-logo">
                        <span className="auth-logo-g">Geyser</span>
                        <span className="auth-logo-t">Tiers</span>
                    </div>
                    <p className="auth-subtitle">
                        {mode === 'signin' ? 'Welcome back!' : 'Create your account'}
                    </p>
                </div>

                <div className="auth-tabs">
                    <button
                        className={`auth-tab ${mode === 'signin' ? 'auth-tab--active' : ''}`}
                        onClick={() => { setMode('signin'); setError(''); setSuccess(''); }}
                    >
                        Sign In
                    </button>
                    <button
                        className={`auth-tab ${mode === 'signup' ? 'auth-tab--active' : ''}`}
                        onClick={() => { setMode('signup'); setError(''); setSuccess(''); }}
                    >
                        Sign Up
                    </button>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label className="auth-label">Email</label>
                        <input
                            type="email"
                            className="auth-input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="auth-field">
                        <label className="auth-label">Password</label>
                        <input
                            type="password"
                            className="auth-input"
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            minLength={6}
                            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                        />
                    </div>

                    {error && <div className="auth-error">⚠ {error}</div>}
                    {success && <div className="auth-success">✓ {success}</div>}

                    <button type="submit" className="auth-submit" disabled={loading}>
                        {loading ? (
                            <span className="auth-spinner" />
                        ) : (
                            mode === 'signin' ? 'Sign In' : 'Create Account'
                        )}
                    </button>
                </form>

                <p className="auth-footer-text">
                    {mode === 'signin'
                        ? "Don't have an account? "
                        : "Already have an account? "}
                    <button
                        className="auth-switch"
                        onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); setSuccess(''); }}
                    >
                        {mode === 'signin' ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
    );
}
