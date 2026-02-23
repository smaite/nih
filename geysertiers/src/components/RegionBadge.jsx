import React from 'react';
import { REGION_COLORS } from '../lib/constants';
import './RegionBadge.css';

export default function RegionBadge({ region }) {
    if (!region) return null;
    const style = REGION_COLORS[region] || { bg: '#374151', text: '#fff' };
    return (
        <span className="region-badge" style={{ background: style.bg, color: style.text }}>
            {region}
        </span>
    );
}
