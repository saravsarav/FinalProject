import React from 'react';
import { PlusCircle, MinusCircle, Edit3, List, ChevronRight } from 'lucide-react';

const DiffViewer = ({ diffs }) => {
    if (!diffs || diffs.length === 0) {
        return (
            <div style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
                No semantic changes detected in this version.
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {diffs.map((change, idx) => (
                <DiffItem key={idx} change={change} />
            ))}
        </div>
    );
};

const DiffItem = ({ change }) => {
    const path = change.path ? change.path.join('.') : 'root';

    const getBadge = (kind) => {
        switch (kind) {
            case 'N':
                return {
                    icon: <PlusCircle size={14} />,
                    label: 'Added',
                    color: 'var(--success)',
                    bg: 'rgba(16, 185, 129, 0.1)'
                };
            case 'D':
                return {
                    icon: <MinusCircle size={14} />,
                    label: 'Deleted',
                    color: 'var(--danger)',
                    bg: 'rgba(239, 68, 68, 0.1)'
                };
            case 'E':
                return {
                    icon: <Edit3 size={14} />,
                    label: 'Modified',
                    color: 'var(--warning)',
                    bg: 'rgba(245, 158, 11, 0.1)'
                };
            case 'A':
                return {
                    icon: <List size={14} />,
                    label: 'Array Change',
                    color: 'var(--accent)',
                    bg: 'rgba(139, 92, 246, 0.1)'
                };
            default: return { icon: <ChevronRight size={14} />, label: kind, color: 'var(--text-muted)', bg: 'var(--bg-input)' };
        }
    };

    const badge = getBadge(change.kind);

    const renderVal = (val) => {
        if (val === null) return 'null';
        if (val === undefined) return 'undefined';
        if (typeof val === 'object') return JSON.stringify(val);
        return String(val);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--bg-input)',
            borderRadius: '8px',
            overflow: 'hidden',
            border: '1px solid var(--border)'
        }}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem 1rem',
                borderBottom: '1px solid var(--border)',
                gap: '0.75rem',
                backgroundColor: 'rgba(255,255,255,0.02)'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: badge.color,
                    backgroundColor: badge.bg,
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    textTransform: 'uppercase'
                }}>
                    {badge.icon} {badge.label}
                </div>
                <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--text-main)'
                }}>
                    {path}
                </div>
            </div>

            <div style={{ padding: '1rem', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                {change.kind === 'E' && (
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div style={{ color: 'var(--danger)', backgroundColor: 'rgba(239, 68, 68, 0.05)', padding: '4px 8px', borderRadius: '4px', textDecoration: 'line-through', opacity: 0.7 }}>
                            {renderVal(change.lhs)}
                        </div>
                        <ChevronRight size={16} style={{ color: 'var(--text-muted)' }} />
                        <div style={{ color: 'var(--success)', backgroundColor: 'rgba(16, 185, 129, 0.05)', padding: '4px 8px', borderRadius: '4px' }}>
                            {renderVal(change.rhs)}
                        </div>
                    </div>
                )}
                {change.kind === 'N' && (
                    <div style={{ color: 'var(--success)', backgroundColor: 'rgba(16, 185, 129, 0.05)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' }}>
                        + {renderVal(change.rhs)}
                    </div>
                )}
                {change.kind === 'D' && (
                    <div style={{ color: 'var(--danger)', backgroundColor: 'rgba(239, 68, 68, 0.05)', padding: '4px 8px', borderRadius: '4px', textDecoration: 'line-through', display: 'inline-block', opacity: 0.7 }}>
                        - {renderVal(change.lhs)}
                    </div>
                )}
                {change.kind === 'A' && (
                    <div style={{ color: 'var(--accent)' }}>
                        Index {change.index}: {change.item.kind === 'N' ? 'Added' : 'Removed'} {renderVal(change.item.rhs || change.item.lhs)}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DiffViewer;
