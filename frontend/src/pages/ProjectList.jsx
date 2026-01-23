import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { FolderPlus, Clock, Search, Plus, X, Folder } from 'lucide-react';

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [isModalOpen, setModalOpen] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [description, setDescription] = useState('');
    const [filter, setFilter] = useState('');

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await api.get('/projects');
            setProjects(res.data);
        } catch (err) {
            console.error('Error fetching projects:', err);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newProjectName) return;
        try {
            await api.post('/projects', { name: newProjectName, description });
            setNewProjectName('');
            setDescription('');
            setModalOpen(false);
            fetchProjects();
        } catch (err) {
            console.error(err);
            alert('Failed to create project');
        }
    };

    const filteredProjects = projects.filter(p =>
        p.name.toLowerCase().includes(filter.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(filter.toLowerCase()))
    );

    return (
        <div>
            <div className="page-header">
                <div>
                    <h1 className="page-title">Projects</h1>
                    <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}> Manage and track your document versions.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setModalOpen(true)}>
                    <Plus size={16} />
                    <span>New Project</span>
                </button>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <div style={{ position: 'relative', maxWidth: 400 }}>
                    <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} />
                    <input
                        className="input"
                        style={{ paddingLeft: '2.5rem' }}
                        placeholder="Search projects..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-2">
                {filteredProjects.map(project => (
                    <Link to={`/projects/${project._id}`} key={project._id} className="card project-card" style={{ textDecoration: 'none', display: 'block' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <div className="flex-between" style={{ marginBottom: '1rem' }}>
                                <div style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: '6px',
                                    backgroundColor: 'var(--secondary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--foreground)'
                                }}>
                                    <Folder size={16} />
                                </div>
                                <div className="text-muted" style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <Clock size={12} />
                                    {new Date(project.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                </div>
                            </div>
                            <h3 style={{ margin: '0 0 0.5rem 0', color: 'var(--foreground)', fontSize: '1rem', fontWeight: 600 }}>{project.name}</h3>
                            <p className="text-muted" style={{ fontSize: '0.8125rem', marginBottom: '1.5rem', flex: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                {project.description || 'No description provided.'}
                            </p>
                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
                                <span style={{ color: 'var(--foreground)', fontSize: '0.75rem', fontWeight: 500 }}>Open Project →</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {filteredProjects.length === 0 && (
                <div style={{ textAlign: 'center', padding: '6rem 2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--card)' }}>
                    <Folder size={40} style={{ color: 'var(--muted)', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>No projects found</h3>
                    <p className="text-muted" style={{ maxWidth: 400, margin: '0 auto 1.5rem' }}>
                        {filter ? `We couldn't find any projects matching "${filter}"` : "Get started by creating your first project to track document versions."}
                    </p>
                    <button className="btn btn-secondary" onClick={() => setModalOpen(true)}>
                        <Plus size={16} /> Create Project
                    </button>
                </div>
            )}

            {/* Create Project Modal */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={() => setModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, margin: 0 }}>Create Project</h2>
                                <p className="text-muted" style={{ fontSize: '0.8125rem', marginTop: '0.25rem' }}>Enter details for your new version track.</p>
                            </div>
                            <button className="btn btn-secondary btn-icon" onClick={() => setModalOpen(false)}>
                                <X size={16} />
                            </button>
                        </div>
                        <form onSubmit={handleCreate}>
                            <div className="form-group">
                                <label className="label">Project Name</label>
                                <input
                                    className="input"
                                    value={newProjectName}
                                    onChange={(e) => setNewProjectName(e.target.value)}
                                    placeholder="e.g. Authentication Service"
                                    autoFocus
                                />
                            </div>
                            <div className="form-group">
                                <label className="label">Description</label>
                                <textarea
                                    className="input"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Describe what this project tracks..."
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
                                <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={!newProjectName}>Create Project</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProjectList;
