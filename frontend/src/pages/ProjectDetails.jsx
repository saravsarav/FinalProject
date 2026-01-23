import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';
import { GitCommit, ArrowRight, ArrowLeft, History, Plus, X, User, Calendar, CheckCircle2, AlertCircle, Sparkles, FileJson } from 'lucide-react';
import { processNaturalLanguageChange } from '../utils/aiSimulator';

function ProjectDetails() {
    const { projectId } = useParams();
    const [project, setProject] = useState(null);
    const [history, setHistory] = useState([]);
    const [newData, setNewData] = useState('{\n  "title": "My Document"\n}');
    const [loading, setLoading] = useState(true);
    const [isCommitModalOpen, setCommitModalOpen] = useState(false);
    const [jsonError, setJsonError] = useState(null);
    const [mode, setMode] = useState('english'); // 'english' | 'json'
    const [instruction, setInstruction] = useState('');
    const [isProcessingAI, setIsProcessingAI] = useState(false);

    useEffect(() => {
        fetchData();
    }, [projectId]);

    const fetchData = async () => {
        try {
            const [_project, _history] = await Promise.all([
                api.get(`/projects/${projectId}`),
                api.get(`/projects/${projectId}/history`)
            ]);
            setProject(_project.data);
            setHistory(_history.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    const validateJson = (value) => {
        setNewData(value);
        try {
            if (value.trim()) {
                JSON.parse(value);
                setJsonError(null);
            }
        } catch (e) {
            setJsonError(e.message);
        }
    };

    const handleCreateVersion = async () => {
        if (jsonError) return;
        try {
            const parsedData = JSON.parse(newData);
            await api.post(`/projects/${projectId}/versions`, {
                data: parsedData,
                author: 'Developer'
            });
            setCommitModalOpen(false);
            fetchData();
        } catch (err) {
            alert('Error: ' + err.message);
        }
    };

    const handleOpenCommitModal = async () => {
        if (history.length > 0) {
            try {
                // Fetch latest version data to allow editing
                const latestId = history[0]._id;
                const res = await api.get(`/versions/${latestId}`);
                if (res.data && res.data.data) {
                    setNewData(JSON.stringify(res.data.data, null, 2));
                }
            } catch (e) {
                console.error("Failed to fetch latest version", e);
            }
        }
        setCommitModalOpen(true);
        setMode('english');
        setInstruction('');
    };

    const handleApplyInstruction = () => {
        if (!instruction.trim()) return;
        setIsProcessingAI(true);

        try {
            const currentData = JSON.parse(newData);
            // Simulate AI processing
            setTimeout(() => {
                const updatedData = processNaturalLanguageChange(currentData, instruction);
                setNewData(JSON.stringify(updatedData, null, 2));
                setIsProcessingAI(false);
                setInstruction(''); // Clear instruction after apply
            }, 600); // Fake delay for emphasis
        } catch (e) {
            alert("Current JSON is invalid. Please fix it before using AI.");
            setIsProcessingAI(false);
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <div className="loading-spinner" />
        </div>
    );

    if (!project) return <div>Project not found</div>;

    return (
        <div>
            <div style={{ marginBottom: '1.5rem' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--muted-foreground)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500 }}>
                    <ArrowLeft size={14} />
                    Back to Dashboard
                </Link>
            </div>

            <div className="page-header">
                <div>
                    <h1 className="page-title">{project.name}</h1>
                    <p className="text-muted" style={{ marginTop: '0.25rem', fontSize: '0.875rem' }}>{project.description}</p>
                </div>
                <button className="btn btn-primary" onClick={handleOpenCommitModal}>
                    <Plus size={16} />
                    <span>New Version</span>
                </button>
            </div>

            <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <History size={16} className="text-muted" />
                <h2 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>Version History</h2>
            </div>

            <div className="timeline">
                {history.map((ver, idx) => (
                    <div key={ver._id} className="timeline-item">
                        <div className="timeline-dot" />
                        <Link to={`/versions/${ver._id}`} className="card timeline-card" style={{ textDecoration: 'none', display: 'block' }}>
                            <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{
                                        backgroundColor: 'var(--secondary)',
                                        color: 'var(--foreground)',
                                        padding: '2px 8px',
                                        borderRadius: '4px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        border: '1px solid var(--border)'
                                    }}>
                                        v{ver.versionNumber}
                                    </span>
                                    <h3 style={{ margin: 0, color: 'var(--foreground)', fontSize: '0.9375rem', fontWeight: 600 }}>{ver.summary}</h3>
                                </div>
                                <div style={{ display: 'flex', alignment: 'center', gap: '1rem', color: 'var(--muted-foreground)', fontSize: '0.75rem' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <User size={12} /> {ver.author}
                                    </span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Calendar size={12} /> {new Date(ver.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                <span style={{ color: 'var(--muted-foreground)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 500 }}>
                                    View changes <ArrowRight size={12} />
                                </span>
                            </div>
                        </Link>
                    </div>
                ))}

                {history.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--card)' }}>
                        <History size={40} style={{ color: 'var(--muted)', marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>No history yet</h3>
                        <p className="text-muted" style={{ maxWidth: 400, margin: '0 auto 1.5rem', fontSize: '0.875rem' }}>
                            This project doesn't have any versions tracked. Create your first version to start capturing snapshots.
                        </p>
                        <button className="btn btn-primary" onClick={handleOpenCommitModal}>
                            <Plus size={16} /> Make your first commit
                        </button>
                    </div>
                )}
            </div>

            {/* Commit Version Modal */}
            {isCommitModalOpen && (
                <div className="modal-overlay" onClick={() => setCommitModalOpen(false)}>
                    <div className="modal-content" style={{ maxWidth: 640 }} onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Commit Changes</h2>
                                <p className="text-muted" style={{ fontSize: '0.8125rem', marginTop: '0.25rem' }}>Capture a new snapshot of your document.</p>
                            </div>
                            <button className="btn btn-secondary btn-icon" onClick={() => setCommitModalOpen(false)}>
                                <X size={16} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                            <button
                                className={`tab-btn ${mode === 'english' ? 'active' : ''}`}
                                onClick={() => setMode('english')}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderBottom: mode === 'english' ? '2px solid var(--primary)' : '2px solid transparent',
                                    background: 'none',
                                    border: 'none',
                                    color: mode === 'english' ? 'var(--foreground)' : 'var(--muted-foreground)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontWeight: 500
                                }}
                            >
                                <Sparkles size={14} /> AI Assistant
                            </button>
                            <button
                                className={`tab-btn ${mode === 'json' ? 'active' : ''}`}
                                onClick={() => setMode('json')}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderBottom: mode === 'json' ? '2px solid var(--primary)' : '2px solid transparent',
                                    background: 'none',
                                    border: 'none',
                                    color: mode === 'json' ? 'var(--foreground)' : 'var(--muted-foreground)',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontWeight: 500
                                }}
                            >
                                <FileJson size={14} /> Raw JSON
                            </button>
                        </div>

                        {mode === 'english' ? (
                            <div className="form-group">
                                <label className="label">Describe your changes</label>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <textarea
                                        className="input"
                                        value={instruction}
                                        onChange={(e) => setInstruction(e.target.value)}
                                        placeholder="e.g. Change the title to 'Q1 Report' and add 'draft' tag"
                                        style={{ minHeight: '80px', flex: 1 }}
                                    />
                                    <button
                                        className="btn btn-primary"
                                        onClick={handleApplyInstruction}
                                        disabled={isProcessingAI || !instruction.trim()}
                                        style={{ alignSelf: 'flex-start' }}
                                    >
                                        {isProcessingAI ? '...' : <ArrowRight size={16} />}
                                    </button>
                                </div>

                                <label className="label" style={{ marginTop: '1rem' }}>Current State (JSON Preview)</label>
                                <div style={{
                                    backgroundColor: 'var(--bg-input)',
                                    padding: '1rem',
                                    borderRadius: 'var(--radius-md)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.75rem',
                                    maxHeight: '200px',
                                    overflowY: 'auto',
                                    whiteSpace: 'pre-wrap',
                                    color: 'var(--text-muted)'
                                }}>
                                    {newData}
                                </div>
                            </div>
                        ) : (
                            <div className="form-group">
                                <label className="label">Structured Data (JSON)</label>
                                <div style={{ position: 'relative' }}>
                                    <textarea
                                        className={`input code-editor ${jsonError ? 'error' : ''}`}
                                        value={newData}
                                        onChange={(e) => validateJson(e.target.value)}
                                        placeholder='{&#10;  "key": "value"&#10;}'
                                        spellCheck="false"
                                        style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8125rem',
                                            minHeight: '300px',
                                            backgroundColor: '#000',
                                            lineHeight: '1.6',
                                            padding: '1.25rem',
                                            border: '1px solid var(--border)',
                                            borderRadius: 'var(--radius-md)'
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 12,
                                        right: 12,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        backgroundColor: jsonError ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                        color: jsonError ? '#ef4444' : '#10b981',
                                        fontSize: '0.7rem',
                                        fontWeight: 600,
                                        border: `1px solid ${jsonError ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`
                                    }}>
                                        {jsonError ? (
                                            <><AlertCircle size={12} /> Invalid JSON</>
                                        ) : (
                                            <><CheckCircle2 size={12} /> Valid JSON</>
                                        )}
                                    </div>
                                </div>
                                {jsonError && (
                                    <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.5rem', fontFamily: 'var(--font-mono)' }}>
                                        {jsonError}
                                    </p>
                                )}
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
                            <button type="button" className="btn btn-secondary" onClick={() => setCommitModalOpen(false)}>Cancel</button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={handleCreateVersion}
                                disabled={!!jsonError || !newData.trim()}
                            >
                                <GitCommit size={16} />
                                Commit Version
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{
                __html: `
        .timeline {
          position: relative;
          padding-left: 1.5rem;
        }
        .timeline::before {
          content: '';
          position: absolute;
          left: 0.35rem;
          top: 0;
          bottom: 0;
          width: 1px;
          background-color: var(--border);
        }
        .timeline-item {
          position: relative;
          margin-bottom: 1rem;
        }
        .timeline-dot {
          position: absolute;
          left: -1.45rem;
          top: 1.25rem;
          width: 0.625rem;
          height: 0.625rem;
          background-color: var(--background);
          border: 1px solid var(--border);
          border-radius: 50%;
          z-index: 1;
        }
        .timeline-item:hover .timeline-dot {
            border-color: var(--muted-foreground);
        }
        .code-editor.error {
          border-color: #ef4444;
        }
        @media (max-width: 768px) {
          .timeline { padding-left: 0; }
          .timeline::before { display: none; }
          .timeline-dot { display: none; }
        }
      `}} />
        </div>
    );
}

export default ProjectDetails;
