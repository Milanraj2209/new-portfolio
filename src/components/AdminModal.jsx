import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  Save,
  RotateCcw,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Check,
  User,
  Sliders,
  Briefcase,
  Layers,
  Sparkles,
  Download,
  Upload,
  Wrench,
  Cpu,
  Flame,
  Repeat
} from 'lucide-react';
import { usePortfolio, mergeWithDefaults } from '../context/PortfolioContext.jsx';

const PILLAR_ICONS = ['Brain', 'Code', 'Cpu', 'Target', 'Shield', 'Layers', 'Rocket', 'Zap'];
const CIRCUIT_ICONS = ['Brain', 'Building2', 'Code2', 'Cpu', 'GraduationCap', 'Rocket', 'Shield', 'Sparkles'];

export default function AdminModal() {
  const {
    data,
    defaultData,
    updateData,
    resetToDefault,
    isAdminOpen,
    setIsAdminOpen,
    isAuthenticated,
    loginAdmin,
    logoutAdmin
  } = usePortfolio();

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);
  const [activeTab, setActiveTab] = useState('entrance');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [importNotice, setImportNotice] = useState('');
  const [formData, setFormData] = useState(data);
  const fileInputRef = useRef(null);

  React.useEffect(() => {
    if (isAdminOpen) {
      setFormData(mergeWithDefaults(data));
      setImportNotice('');
    }
  }, [isAdminOpen, data]);

  if (!isAdminOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (loginAdmin(passwordInput)) {
      setAuthError(false);
      setPasswordInput('');
    } else {
      setAuthError(true);
    }
  };

  const handleSaveAll = () => {
    updateData(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2200);
  };

  const handleExportJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(formData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'portfolioData.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        const merged = mergeWithDefaults(parsed);
        setFormData(merged);
        updateData(merged);
        setImportNotice('Imported & saved JSON backup!');
        setTimeout(() => setImportNotice(''), 3000);
      } catch (err) {
        setImportNotice('Invalid JSON file. Please check the format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (confirm('Reset ALL sections back to the default portfolio state?')) {
      const fresh = resetToDefault() || defaultData;
      setFormData(mergeWithDefaults(fresh));
      setImportNotice('Reset to defaults.');
      setTimeout(() => setImportNotice(''), 2500);
    }
  };

  // Updaters
  const updateLoader = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      loader: { ...prev.loader, [field]: val }
    }));
  };

  const updateProfile = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      profile: { ...prev.profile, [field]: val }
    }));
  };

  const updateSocials = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        socials: { ...prev.profile.socials, [field]: val }
      }
    }));
  };

  const updateMetric = (idx, field, val) => {
    setFormData((prev) => {
      const metrics = [...(prev.profile.metrics || [])];
      metrics[idx] = { ...metrics[idx], [field]: val };
      return { ...prev, profile: { ...prev.profile, metrics } };
    });
  };

  const addMetric = () => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        metrics: [...(prev.profile.metrics || []), { label: 'New Stat', value: '100%' }]
      }
    }));
  };

  const removeMetric = (idx) => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        metrics: (prev.profile.metrics || []).filter((_, i) => i !== idx)
      }
    }));
  };

  const updatePillar = (idx, field, val) => {
    setFormData((prev) => {
      const aboutPillars = [...(prev.aboutPillars || [])];
      aboutPillars[idx] = { ...aboutPillars[idx], [field]: val };
      return { ...prev, aboutPillars };
    });
  };

  const addPillar = () => {
    setFormData((prev) => ({
      ...prev,
      aboutPillars: [
        ...(prev.aboutPillars || []),
        { icon: 'Zap', title: 'New Capability', desc: 'Short summary of this pillar.' }
      ]
    }));
  };

  const removePillar = (idx) => {
    setFormData((prev) => ({
      ...prev,
      aboutPillars: (prev.aboutPillars || []).filter((_, i) => i !== idx)
    }));
  };

  const updateCircuit = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      circuitHub: { ...prev.circuitHub, [field]: val }
    }));
  };

  const updateCircuitCard = (idx, field, val) => {
    setFormData((prev) => {
      const cards = [...(prev.circuitHub?.cards || [])];
      cards[idx] = { ...cards[idx], [field]: val };
      return { ...prev, circuitHub: { ...prev.circuitHub, cards } };
    });
  };

  const updateProject = (index, field, val) => {
    setFormData((prev) => {
      const projects = [...prev.projects];
      projects[index] = { ...projects[index], [field]: val };
      return { ...prev, projects };
    });
  };

  const addProject = () => {
    const newProj = {
      id: `project-${Date.now()}`,
      number: `0${formData.projects.length + 1}`,
      title: 'New Featured Project',
      category: 'AI / Web Application',
      accentColor: '#dc2626',
      badge: 'Active Work',
      description: 'Enter project description and background here.',
      features: ['Feature 1', 'Feature 2', 'Feature 3'],
      techStack: ['React', 'Python', 'FastAPI'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/Milanraj2209',
      featured: true
    };
    setFormData((prev) => ({ ...prev, projects: [...prev.projects, newProj] }));
  };

  const removeProject = (index) => {
    setFormData((prev) => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const updateExperience = (index, field, val) => {
    setFormData((prev) => {
      const experience = [...prev.experience];
      experience[index] = { ...experience[index], [field]: val };
      return { ...prev, experience };
    });
  };

  const addExperience = () => {
    setFormData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          period: '2026 — PRESENT',
          role: 'New Role',
          organization: 'Organization Name',
          location: 'India',
          description: 'Describe your role, impact, and key responsibilities.',
          achievements: ['Achievement 1', 'Achievement 2']
        }
      ]
    }));
  };

  const removeExperience = (index) => {
    setFormData((prev) => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };

  const updateSkill = (category, index, field, val) => {
    setFormData((prev) => {
      const catSkills = [...(prev.skills[category] || [])];
      catSkills[index] = { ...catSkills[index], [field]: val };
      return { ...prev, skills: { ...prev.skills, [category]: catSkills } };
    });
  };

  const addSkill = (category) => {
    const newSkill = { name: 'New Technology', level: 85, icon: '⚡', color: '#dc2626' };
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: [...(prev.skills[category] || []), newSkill]
      }
    }));
  };

  const removeSkill = (category, index) => {
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: prev.skills[category].filter((_, i) => i !== index)
      }
    }));
  };

  const updateParticleText = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      particleText: { ...prev.particleText, [field]: val }
    }));
  };

  const updateFooter = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      footer: { ...prev.footer, [field]: val }
    }));
  };

  const updateBanner = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      editorialBanner: { ...prev.editorialBanner, [field]: val }
    }));
  };

  const updateHobbies = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      hobbies: { ...prev.hobbies, [field]: val }
    }));
  };

  return (
    <div className="admin-overlay" onClick={() => setIsAdminOpen(false)}>
      <motion.div
        className="admin-modal-card"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
      >
        <div className="admin-header">
          <div className="admin-title-wrap">
            <span className="admin-badge">
              <Sliders size={13} /> FULL SITE CMS
            </span>
            <h2>Admin Control Panel</h2>
            <p>
              {importNotice || 'Edit every section — entrance, hero, marquee, skills, projects, circuit hub, career, and footer.'}
            </p>
          </div>

          <div className="admin-header-actions">
            {isAuthenticated && (
              <>
                <button type="button" className="admin-btn save-btn" onClick={handleSaveAll}>
                  {savedSuccess ? (
                    <>
                      <Check size={14} /> SAVED!
                    </>
                  ) : (
                    <>
                      <Save size={14} /> SAVE ALL
                    </>
                  )}
                </button>
                <button
                  type="button"
                  className="admin-btn export-btn"
                  onClick={() => fileInputRef.current?.click()}
                  title="Import JSON Backup"
                >
                  <Upload size={14} /> IMPORT
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  style={{ display: 'none' }}
                  onChange={handleImportJSON}
                />
                <button
                  type="button"
                  className="admin-btn export-btn"
                  onClick={handleExportJSON}
                  title="Download Backup JSON"
                >
                  <Download size={14} /> EXPORT
                </button>
                <button
                  type="button"
                  className="admin-btn reset-btn"
                  onClick={handleReset}
                  title="Reset to defaults"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  className="admin-btn lock-btn"
                  onClick={logoutAdmin}
                  title="Log Out"
                >
                  <Unlock size={14} />
                </button>
              </>
            )}

            <button
              type="button"
              className="admin-close-btn"
              onClick={() => setIsAdminOpen(false)}
              aria-label="Close Admin Panel"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleLogin} className="admin-auth-box">
            <div className="auth-lock-icon">
              <Lock size={32} />
            </div>
            <h3>Admin Authentication Required</h3>
            <p>Enter the admin passcode to edit every section of the portfolio live.</p>
            <div className="auth-input-row">
              <input
                type="password"
                autoFocus
                placeholder="Enter passcode (default: milan2026)"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setAuthError(false);
                }}
              />
              <button type="submit" className="button button-primary">
                UNLOCK CMS
              </button>
            </div>
            {authError && (
              <span className="auth-err-msg">
                Incorrect passcode. Try <code>milan2026</code>
              </span>
            )}
          </form>
        ) : (
          <div className="admin-body">
            <div className="admin-tabs-nav">
              <button
                className={`admin-tab-item ${activeTab === 'entrance' ? 'active' : ''}`}
                onClick={() => setActiveTab('entrance')}
              >
                <Flame size={14} /> ENTRANCE
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'hero' ? 'active' : ''}`}
                onClick={() => setActiveTab('hero')}
              >
                <Sparkles size={14} /> HERO & BIO
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'banner' ? 'active' : ''}`}
                onClick={() => setActiveTab('banner')}
              >
                <Sparkles size={14} /> BANNER
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'marquee' ? 'active' : ''}`}
                onClick={() => setActiveTab('marquee')}
              >
                <Repeat size={14} /> MARQUEE
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'skills' ? 'active' : ''}`}
                onClick={() => setActiveTab('skills')}
              >
                <Wrench size={14} /> SKILLS
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'projects' ? 'active' : ''}`}
                onClick={() => setActiveTab('projects')}
              >
                <Layers size={14} /> PROJECTS ({formData.projects.length})
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'circuit' ? 'active' : ''}`}
                onClick={() => setActiveTab('circuit')}
              >
                <Cpu size={14} /> CIRCUIT HUB
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'experience' ? 'active' : ''}`}
                onClick={() => setActiveTab('experience')}
              >
                <Briefcase size={14} /> EXPERIENCE ({formData.experience.length})
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'hobbies' ? 'active' : ''}`}
                onClick={() => setActiveTab('hobbies')}
              >
                <Sparkles size={14} /> HOBBIES
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'particle' ? 'active' : ''}`}
                onClick={() => setActiveTab('particle')}
              >
                <Sparkles size={14} /> PARTICLE
              </button>
              <button
                className={`admin-tab-item ${activeTab === 'socials' ? 'active' : ''}`}
                onClick={() => setActiveTab('socials')}
              >
                <User size={14} /> CONTACT & FOOTER
              </button>
            </div>

            <div className="admin-tab-panel">
              {/* TAB: ENTRANCE / TRIDENT */}
              {activeTab === 'entrance' && (
                <div className="admin-project-editor-card">
                  <div className="proj-card-top">
                    <span className="proj-idx">TRIDENT ENTRANCE SCREEN (SHOWN ON PAGE LOAD)</span>
                  </div>
                  <div className="admin-form-grid">
                    <div className="form-group-half">
                      <label>Welcome Heading (Hindi / English)</label>
                      <input
                        type="text"
                        value={formData.loader?.welcomeText || ''}
                        onChange={(e) => updateLoader('welcomeText', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Top Badge Label</label>
                      <input
                        type="text"
                        value={formData.loader?.badge || ''}
                        onChange={(e) => updateLoader('badge', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Scramble Reveal Name</label>
                      <input
                        type="text"
                        value={formData.loader?.name || ''}
                        onChange={(e) => updateLoader('name', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Enter / Skip Button Text</label>
                      <input
                        type="text"
                        value={formData.loader?.enterLabel || ''}
                        onChange={(e) => updateLoader('enterLabel', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full">
                      <label>Subtitle Under Name</label>
                      <input
                        type="text"
                        value={formData.loader?.subtitle || ''}
                        onChange={(e) => updateLoader('subtitle', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full">
                      <label>Entrance Photo Path / URL</label>
                      <input
                        type="text"
                        value={formData.loader?.avatarUrl || ''}
                        onChange={(e) => updateLoader('avatarUrl', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: HERO, BIO, METRICS & PILLARS */}
              {activeTab === 'hero' && (
                <div className="admin-projects-list">
                  <div className="admin-project-editor-card">
                    <div className="proj-card-top">
                      <span className="proj-idx">HERO & PROFILE</span>
                    </div>
                    <div className="admin-form-grid">
                      <div className="form-group-half">
                        <label>Full Name</label>
                        <input
                          type="text"
                          value={formData.profile.name}
                          onChange={(e) => updateProfile('name', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Brand Initials (Logo Badge)</label>
                        <input
                          type="text"
                          maxLength={4}
                          value={formData.profile.initials || ''}
                          onChange={(e) => updateProfile('initials', e.target.value.toUpperCase())}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>Hero Top Tagline</label>
                        <input
                          type="text"
                          value={formData.profile.heroTagline || ''}
                          onChange={(e) => updateProfile('heroTagline', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>Hero Quote / Main Statement</label>
                        <input
                          type="text"
                          value={formData.profile.title}
                          onChange={(e) => updateProfile('title', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>Rotating Hero Roles (Comma separated)</label>
                        <input
                          type="text"
                          value={(formData.profile.roles || []).join(', ')}
                          onChange={(e) =>
                            updateProfile(
                              'roles',
                              e.target.value.split(',').map((r) => r.trim()).filter(Boolean)
                            )
                          }
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Availability / Status Tag</label>
                        <input
                          type="text"
                          value={formData.profile.status}
                          onChange={(e) => updateProfile('status', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>About Section Badge Heading</label>
                        <input
                          type="text"
                          value={formData.profile.bioHeading || ''}
                          onChange={(e) => updateProfile('bioHeading', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Coordinates (Hero Bottom Right)</label>
                        <input
                          type="text"
                          value={formData.profile.geoCoords || ''}
                          onChange={(e) => updateProfile('geoCoords', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Region Label (Hero Bottom Right)</label>
                        <input
                          type="text"
                          value={formData.profile.geoLabel || ''}
                          onChange={(e) => updateProfile('geoLabel', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>About Me Lead Bio</label>
                        <textarea
                          rows={3}
                          value={formData.profile.bio}
                          onChange={(e) => updateProfile('bio', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>Extended Philosophy</label>
                        <textarea
                          rows={3}
                          value={formData.profile.extendedBio}
                          onChange={(e) => updateProfile('extendedBio', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="admin-project-editor-card">
                    <div className="proj-card-top">
                      <span className="proj-idx">ABOUT METRICS ({formData.profile.metrics?.length || 0})</span>
                      <button
                        type="button"
                        className="admin-btn save-btn"
                        onClick={addMetric}
                        style={{ padding: '5px 12px', fontSize: '0.72rem' }}
                      >
                        <Plus size={13} /> Add Metric
                      </button>
                    </div>
                    <div className="admin-skills-grid">
                      {(formData.profile.metrics || []).map((m, idx) => (
                        <div key={idx} className="admin-skill-item-row">
                          <input
                            type="text"
                            style={{ flex: 1 }}
                            value={m.value}
                            placeholder="Value (e.g. 10+)"
                            onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                          />
                          <input
                            type="text"
                            style={{ flex: 2 }}
                            value={m.label}
                            placeholder="Label"
                            onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                          />
                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() => removeMetric(idx)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* About Feature Pillars */}
                  <div className="admin-project-editor-card">
                    <div className="proj-card-top">
                      <span className="proj-idx">ABOUT FEATURE CARDS ({formData.aboutPillars?.length || 0})</span>
                      <button
                        type="button"
                        className="admin-btn save-btn"
                        onClick={addPillar}
                        style={{ padding: '5px 12px', fontSize: '0.72rem' }}
                      >
                        <Plus size={13} /> Add Card
                      </button>
                    </div>
                    <div className="admin-projects-list">
                      {(formData.aboutPillars || []).map((pillar, idx) => (
                        <div key={idx} className="admin-form-grid" style={{ paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <div className="form-group-half">
                            <label>Icon</label>
                            <select
                              className="admin-select"
                              value={pillar.icon}
                              onChange={(e) => updatePillar(idx, 'icon', e.target.value)}
                            >
                              {PILLAR_ICONS.map((ic) => (
                                <option key={ic} value={ic}>
                                  {ic}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="form-group-half">
                            <label>Title</label>
                            <div style={{ display: 'flex', gap: 8 }}>
                              <input
                                type="text"
                                style={{ flex: 1 }}
                                value={pillar.title}
                                onChange={(e) => updatePillar(idx, 'title', e.target.value)}
                              />
                              <button
                                type="button"
                                className="delete-btn"
                                onClick={() => removePillar(idx)}
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          </div>
                          <div className="form-group-full">
                            <label>Description</label>
                            <textarea
                              rows={2}
                              value={pillar.desc}
                              onChange={(e) => updatePillar(idx, 'desc', e.target.value)}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: EDITORIAL MOVING BANNER */}
              {activeTab === 'banner' && (
                <div className="admin-project-editor-card">
                  <div className="proj-card-top">
                    <span className="proj-idx">MOVING EDITORIAL PROFILE BANNER</span>
                  </div>
                  <div className="admin-form-grid">
                    <div className="form-group-half">
                      <label>Outlined Text (e.g. 2026)</label>
                      <input
                        type="text"
                        value={formData.editorialBanner?.yearText || ''}
                        onChange={(e) => updateBanner('yearText', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Bold Name Text (e.g. MILAN RAJ)</label>
                      <input
                        type="text"
                        value={formData.editorialBanner?.nameText || ''}
                        onChange={(e) => updateBanner('nameText', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Scroll Speed (seconds — lower = faster)</label>
                      <input
                        type="number"
                        min="3"
                        max="40"
                        value={formData.editorialBanner?.speedSeconds ?? 10}
                        onChange={(e) =>
                          updateBanner('speedSeconds', parseInt(e.target.value, 10) || 10)
                        }
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Scroll Direction</label>
                      <select
                        className="admin-select"
                        value={formData.editorialBanner?.direction || 'ltr'}
                        onChange={(e) => updateBanner('direction', e.target.value)}
                      >
                        <option value="ltr">Left → Right</option>
                        <option value="rtl">Right → Left</option>
                      </select>
                    </div>
                    <div className="form-group-full">
                      <label>Cutout Image Path / URL</label>
                      <input
                        type="text"
                        value={formData.editorialBanner?.imageUrl || ''}
                        onChange={(e) => updateBanner('imageUrl', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: MARQUEE */}
              {activeTab === 'marquee' && (
                <div className="admin-project-editor-card">
                  <div className="proj-card-top">
                    <span className="proj-idx">SCROLLING TECH MARQUEE BAND</span>
                  </div>
                  <div className="admin-form-grid">
                    <div className="form-group-full">
                      <label>Marquee Keywords (One per line)</label>
                      <textarea
                        rows={10}
                        value={(formData.marquee || []).join('\n')}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            marquee: e.target.value
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean)
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: SKILLS */}
              {activeTab === 'skills' && (
                <div className="admin-skills-editor">
                  {[
                    { key: 'frontend', title: 'Frontend Technologies', icon: '⚛️' },
                    { key: 'backend', title: 'Backend & Server', icon: '⚡' },
                    { key: 'ai_ml', title: 'AI & Machine Learning', icon: '🧠' },
                    { key: 'tools', title: 'Tools & Cloud', icon: '☁️' }
                  ].map((category) => (
                    <div key={category.key} className="admin-project-editor-card">
                      <div className="proj-card-top">
                        <span className="proj-idx">
                          {category.icon} {category.title.toUpperCase()} (
                          {formData.skills[category.key]?.length || 0})
                        </span>
                        <button
                          type="button"
                          className="admin-btn save-btn"
                          onClick={() => addSkill(category.key)}
                          style={{ padding: '5px 12px', fontSize: '0.72rem' }}
                        >
                          <Plus size={13} /> Add Skill
                        </button>
                      </div>

                      <div className="admin-skills-grid">
                        {(formData.skills[category.key] || []).map((skill, sIdx) => (
                          <div key={sIdx} className="admin-skill-item-row">
                            <input
                              type="text"
                              className="skill-input-icon"
                              value={skill.icon || '⚡'}
                              onChange={(e) =>
                                updateSkill(category.key, sIdx, 'icon', e.target.value)
                              }
                              title="Emoji Icon"
                            />
                            <input
                              type="text"
                              className="skill-input-name"
                              value={skill.name}
                              placeholder="Skill name"
                              onChange={(e) =>
                                updateSkill(category.key, sIdx, 'name', e.target.value)
                              }
                            />
                            <div className="skill-input-level-wrap">
                              <input
                                type="number"
                                min="10"
                                max="100"
                                value={skill.level}
                                onChange={(e) =>
                                  updateSkill(
                                    category.key,
                                    sIdx,
                                    'level',
                                    parseInt(e.target.value, 10) || 0
                                  )
                                }
                              />
                              <span>%</span>
                            </div>
                            <input
                              type="color"
                              className="skill-input-color"
                              value={skill.color || '#dc2626'}
                              onChange={(e) =>
                                updateSkill(category.key, sIdx, 'color', e.target.value)
                              }
                              title="Skill Accent Color"
                            />
                            <button
                              type="button"
                              className="delete-btn"
                              onClick={() => removeSkill(category.key, sIdx)}
                              title="Delete skill"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: PROJECTS */}
              {activeTab === 'projects' && (
                <div className="admin-projects-list">
                  <div className="admin-section-cta">
                    <button type="button" className="button button-primary" onClick={addProject}>
                      <Plus size={15} /> ADD NEW PROJECT
                    </button>
                  </div>

                  {formData.projects.map((proj, pIdx) => (
                    <div key={proj.id || pIdx} className="admin-project-editor-card">
                      <div className="proj-card-top">
                        <span className="proj-idx">PROJECT #{pIdx + 1}</span>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => removeProject(pIdx)}
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group-half">
                          <label>Project Title</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) => updateProject(pIdx, 'title', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Category / Domain</label>
                          <input
                            type="text"
                            value={proj.category}
                            onChange={(e) => updateProject(pIdx, 'category', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Badge Label</label>
                          <input
                            type="text"
                            value={proj.badge}
                            onChange={(e) => updateProject(pIdx, 'badge', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Accent Glow Color (Hex)</label>
                          <div className="color-picker-row">
                            <input
                              type="color"
                              value={proj.accentColor || '#dc2626'}
                              onChange={(e) => updateProject(pIdx, 'accentColor', e.target.value)}
                            />
                            <input
                              type="text"
                              value={proj.accentColor}
                              onChange={(e) => updateProject(pIdx, 'accentColor', e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="form-group-full">
                          <label>Description</label>
                          <textarea
                            rows={3}
                            value={proj.description}
                            onChange={(e) => updateProject(pIdx, 'description', e.target.value)}
                          />
                        </div>
                        <div className="form-group-full">
                          <label>Core Capabilities (One per line)</label>
                          <textarea
                            rows={3}
                            value={(proj.features || []).join('\n')}
                            onChange={(e) =>
                              updateProject(
                                pIdx,
                                'features',
                                e.target.value.split('\n').map((f) => f.trim()).filter(Boolean)
                              )
                            }
                          />
                        </div>
                        <div className="form-group-full">
                          <label>Tech Stack Tags (Comma separated)</label>
                          <input
                            type="text"
                            value={(proj.techStack || []).join(', ')}
                            onChange={(e) =>
                              updateProject(
                                pIdx,
                                'techStack',
                                e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
                              )
                            }
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Live Demo URL</label>
                          <input
                            type="text"
                            value={proj.liveUrl}
                            onChange={(e) => updateProject(pIdx, 'liveUrl', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>GitHub Repository URL</label>
                          <input
                            type="text"
                            value={proj.githubUrl}
                            onChange={(e) => updateProject(pIdx, 'githubUrl', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: CIRCUIT CPU HUB */}
              {activeTab === 'circuit' && (
                <div className="admin-projects-list">
                  <div className="admin-project-editor-card">
                    <div className="proj-card-top">
                      <span className="proj-idx">CENTRAL MICROCHIP LABEL</span>
                    </div>
                    <div className="admin-form-grid">
                      <div className="form-group-half">
                        <label>Chip Title (English or Devanagari)</label>
                        <input
                          type="text"
                          value={formData.circuitHub?.chipLabel || ''}
                          onChange={(e) => updateCircuit('chipLabel', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Chip Subtitle</label>
                        <input
                          type="text"
                          value={formData.circuitHub?.chipSubtitle || ''}
                          onChange={(e) => updateCircuit('chipSubtitle', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {(formData.circuitHub?.cards || []).map((card, cIdx) => (
                    <div key={card.id || cIdx} className="admin-project-editor-card">
                      <div className="proj-card-top">
                        <span className="proj-idx">CIRCUIT CARD #{cIdx + 1}</span>
                      </div>
                      <div className="admin-form-grid">
                        <div className="form-group-half">
                          <label>Title</label>
                          <input
                            type="text"
                            value={card.title}
                            onChange={(e) => updateCircuitCard(cIdx, 'title', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Icon</label>
                          <select
                            className="admin-select"
                            value={card.icon}
                            onChange={(e) => updateCircuitCard(cIdx, 'icon', e.target.value)}
                          >
                            {CIRCUIT_ICONS.map((ic) => (
                              <option key={ic} value={ic}>
                                {ic}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group-half">
                          <label>Meta Line (Tech / Dates)</label>
                          <input
                            type="text"
                            value={card.meta}
                            onChange={(e) => updateCircuitCard(cIdx, 'meta', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Link (e.g. #projects or https://...)</label>
                          <input
                            type="text"
                            value={card.href}
                            onChange={(e) => updateCircuitCard(cIdx, 'href', e.target.value)}
                          />
                        </div>
                        <div className="form-group-full">
                          <label>Description</label>
                          <textarea
                            rows={2}
                            value={card.desc}
                            onChange={(e) => updateCircuitCard(cIdx, 'desc', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: EXPERIENCE */}
              {activeTab === 'experience' && (
                <div className="admin-experience-list">
                  <div className="admin-section-cta">
                    <button type="button" className="button button-primary" onClick={addExperience}>
                      <Plus size={15} /> ADD EXPERIENCE
                    </button>
                  </div>

                  {formData.experience.map((exp, expIdx) => (
                    <div key={expIdx} className="admin-project-editor-card">
                      <div className="proj-card-top">
                        <span className="proj-idx">EXPERIENCE RECORD #{expIdx + 1}</span>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => removeExperience(expIdx)}
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>

                      <div className="admin-form-grid">
                        <div className="form-group-half">
                          <label>Role / Position</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => updateExperience(expIdx, 'role', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Organization / University</label>
                          <input
                            type="text"
                            value={exp.organization}
                            onChange={(e) => updateExperience(expIdx, 'organization', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Period / Duration</label>
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) => updateExperience(expIdx, 'period', e.target.value)}
                          />
                        </div>
                        <div className="form-group-half">
                          <label>Location</label>
                          <input
                            type="text"
                            value={exp.location}
                            onChange={(e) => updateExperience(expIdx, 'location', e.target.value)}
                          />
                        </div>
                        <div className="form-group-full">
                          <label>Role Summary & Impact</label>
                          <textarea
                            rows={3}
                            value={exp.description}
                            onChange={(e) => updateExperience(expIdx, 'description', e.target.value)}
                          />
                        </div>
                        <div className="form-group-full">
                          <label>Key Achievements (One per line)</label>
                          <textarea
                            rows={3}
                            value={(exp.achievements || []).join('\n')}
                            onChange={(e) =>
                              updateExperience(
                                expIdx,
                                'achievements',
                                e.target.value.split('\n').map((a) => a.trim()).filter(Boolean)
                              )
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB: HOBBIES & FRACTAL TREE */}
              {activeTab === 'hobbies' && (
                <div className="admin-project-editor-card">
                  <div className="proj-card-top">
                    <span className="proj-idx">MY HOBBIES &amp; FRACTAL TREE ARCH</span>
                  </div>
                  <div className="admin-form-grid">
                    <div className="form-group-half">
                      <label>Section Heading</label>
                      <input
                        type="text"
                        value={formData.hobbies?.heading || ''}
                        onChange={(e) => updateHobbies('heading', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Crimson Highlight Line</label>
                      <input
                        type="text"
                        value={formData.hobbies?.highlight || ''}
                        onChange={(e) => updateHobbies('highlight', e.target.value)}
                      />
                    </div>
                    <div className="form-group-full">
                      <label>Subtitle</label>
                      <input
                        type="text"
                        value={formData.hobbies?.subtitle || ''}
                        onChange={(e) => updateHobbies('subtitle', e.target.value)}
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Left Arch Hobbies (One per line)</label>
                      <textarea
                        rows={8}
                        value={(formData.hobbies?.left || []).join('\n')}
                        onChange={(e) =>
                          updateHobbies(
                            'left',
                            e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                          )
                        }
                      />
                    </div>
                    <div className="form-group-half">
                      <label>Right Arch Hobbies (One per line)</label>
                      <textarea
                        rows={8}
                        value={(formData.hobbies?.right || []).join('\n')}
                        onChange={(e) =>
                          updateHobbies(
                            'right',
                            e.target.value.split('\n').map((s) => s.trim()).filter(Boolean)
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: PARTICLE TEXT */}
              {activeTab === 'particle' && (
                <div className="admin-project-editor-card">
                  <div className="proj-card-top">
                    <span className="proj-idx">INTERACTIVE PARTICLE TEXT</span>
                  </div>
                  <div className="admin-form-grid">
                    <div className="form-group-full">
                      <label>Morphing Words (One per line)</label>
                      <textarea
                        rows={6}
                        value={(formData.particleText?.words || []).join('\n')}
                        onChange={(e) =>
                          updateParticleText(
                            'words',
                            e.target.value.split('\n').map((w) => w.trim()).filter(Boolean)
                          )
                        }
                      />
                    </div>
                    <div className="form-group-full">
                      <label>Caption Hint</label>
                      <input
                        type="text"
                        value={formData.particleText?.caption || ''}
                        onChange={(e) => updateParticleText('caption', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB: CONTACT & FOOTER */}
              {activeTab === 'socials' && (
                <div className="admin-projects-list">
                  <div className="admin-project-editor-card">
                    <div className="proj-card-top">
                      <span className="proj-idx">CONTACT & SOCIAL LINKS</span>
                    </div>
                    <div className="admin-form-grid">
                      <div className="form-group-half">
                        <label>Primary Email Address</label>
                        <input
                          type="email"
                          value={formData.profile.email}
                          onChange={(e) => {
                            updateProfile('email', e.target.value);
                            updateSocials('email', `mailto:${e.target.value}`);
                          }}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Location Display Text</label>
                        <input
                          type="text"
                          value={formData.profile.location}
                          onChange={(e) => updateProfile('location', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>Resume Download URL (e.g. /resume.pdf)</label>
                        <input
                          type="text"
                          value={formData.profile.resumeUrl}
                          onChange={(e) => updateProfile('resumeUrl', e.target.value)}
                        />
                      </div>
                      <div className="form-group-half">
                        <label>GitHub Profile URL</label>
                        <input
                          type="text"
                          value={formData.profile.socials.github}
                          onChange={(e) => updateSocials('github', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>LinkedIn Profile URL</label>
                        <input
                          type="text"
                          value={formData.profile.socials.linkedin}
                          onChange={(e) => updateSocials('linkedin', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="admin-project-editor-card">
                    <div className="proj-card-top">
                      <span className="proj-idx">FOOTER COPY</span>
                    </div>
                    <div className="admin-form-grid">
                      <div className="form-group-full">
                        <label>Footer Motto</label>
                        <textarea
                          rows={2}
                          value={formData.footer?.motto || ''}
                          onChange={(e) => updateFooter('motto', e.target.value)}
                        />
                      </div>
                      <div className="form-group-full">
                        <label>Footer Bottom Tagline</label>
                        <input
                          type="text"
                          value={formData.footer?.tagline || ''}
                          onChange={(e) => updateFooter('tagline', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
