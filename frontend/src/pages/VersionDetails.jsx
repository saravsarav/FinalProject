import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import DiffViewer from '../components/DiffViewer';
import { ArrowLeft, Clock, User, Hash, FileCode, CheckCircle } from 'lucide-react';

function VersionDetails() {
    const { versionId } = useParams();
    const [version, setVersion] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchVersion();
    }, [versionId]);

    const fetchVersion = async () => {
        try {
            const res = await api.get(`/versions/${versionId}`);
            setVersion(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <div className="loading-spinner" />
        </div>
    );

    if (!version) return <div>Version not found</div>;

    return (
        <div className="version-details">
            <div style={{ marginBottom: '1.5rem' }}>
                <Link to={`/projects/${version.project}`} className="btn btn-secondary" style={{ width: 'auto' }}>
                    <ArrowLeft size={16} />
                    <span>Back to Project</span>
                </Link>
            </div>

            <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backgroundColor: 'var(--secondary)',
                        color: 'var(--foreground)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontWeight: 600,
                        fontSize: '0.8125rem',
                        border: '1px solid var(--border)'
                    }}>
                        <Hash size={14} /> v{version.versionNumber}
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={14} /> {version.author}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={14} /> {new Date(version.createdAt).toLocaleString()}
                        </span>
                    </div>
                </div>

                <h1 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem', lineHeight: '1.3', color: 'var(--foreground)' }}>
                    {version.summary}
                </h1>

                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', fontSize: '1rem', fontWeight: 600 }}>
                        <CheckCircle size={16} className="text-success" />
                        Changes Analysis
                    </h2>
                    <div style={{ backgroundColor: '#000', borderRadius: 'var(--radius-md)', padding: '1.5rem', border: '1px solid var(--border)' }}>
                        <DiffViewer diffs={version.diff} />
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', fontSize: '1rem', fontWeight: 600 }}>
                    <FileCode size={16} className="text-muted" />
                    Complete Snapshot
                </h2>
                <div style={{ position: 'relative' }}>
                    <pre style={{
                        backgroundColor: '#000',
                        color: '#d4d4d8',
                        padding: '1.5rem',
                        borderRadius: 'var(--radius-lg)',
                        overflowX: 'auto',
                        fontSize: '0.8125rem',
                        margin: 0,
                        fontFamily: 'var(--font-mono)',
                        border: '1px solid var(--border)',
                        lineHeight: '1.6'
                    }}>
                        {JSON.stringify(version.data, null, 2)}
                    </pre>
                    <div style={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        fontSize: '10px',
                        color: 'var(--muted-foreground)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        backgroundColor: 'rgba(255,255,255,0.05)',
                        padding: '2px 6px',
                        borderRadius: '4px'
                    }}>
                        JSON
                    </div>
                </div>
            </div>
        </div>
    );
}

export default VersionDetails;
