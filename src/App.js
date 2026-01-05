import React, { useState, useEffect, useMemo } from 'react';
import './styles/App.css';
import {
  Search, Moon, Sun, Menu, X, Grid3X3, List, ChevronRight, 
  Filter, BookOpen, Rocket, MessageSquare, Scale, Database,
  Sliders, GitBranch, Bot, Users, TrendingUp, Cloud, Shield, Activity,
  ExternalLink, Clock, Tag, ArrowLeft
} from 'lucide-react';
import { 
  allFeatures, categories, difficultyLevels, tags,
  getFeaturesByCategory, searchFeatures, getRelatedFeatures, getStats
} from './data';
import ReactMarkdown from 'react-markdown';

// Icon mapping
const iconMap = {
  Rocket, MessageSquare, Scale, Database, Sliders, GitBranch,
  Bot, Users, TrendingUp, Cloud, Shield, Activity
};

function App() {
  const [theme, setTheme] = useState(() => 
    localStorage.getItem('aiatlas-theme') || 'dark'
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aiatlas-theme', theme);
  }, [theme]);

  // Filter features
  const filteredFeatures = useMemo(() => {
    let result = allFeatures;
    
    if (searchQuery) {
      result = searchFeatures(searchQuery);
    }
    
    if (selectedCategory) {
      result = result.filter(f => f.category === selectedCategory);
    }
    
    if (selectedDifficulty) {
      result = result.filter(f => f.difficulty === selectedDifficulty);
    }
    
    if (selectedTags.length > 0) {
      result = result.filter(f => 
        selectedTags.some(tag => f.tags.includes(tag))
      );
    }
    
    return result;
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedTags]);

  const stats = useMemo(() => getStats(), []);

  const toggleTag = (tagId) => {
    setSelectedTags(prev => 
      prev.includes(tagId) 
        ? prev.filter(t => t !== tagId)
        : [...prev, tagId]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
    setSelectedDifficulty(null);
    setSelectedTags([]);
  };

  // Feature Detail View
  if (selectedFeature) {
    const feature = allFeatures.find(f => f.id === selectedFeature);
    const related = getRelatedFeatures(selectedFeature, 4);
    const category = categories.find(c => c.id === feature.category);
    
    return (
      <div className="app" data-theme={theme}>
        <header className="detail-header">
          <button className="back-btn" onClick={() => setSelectedFeature(null)}>
            <ArrowLeft size={20} />
            <span>Back to Features</span>
          </button>
          <button className="theme-toggle" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>
        
        <main className="detail-content">
          <div className="detail-hero">
            <div className="detail-meta">
              <span className={`tag tag-${feature.difficulty}`}>{feature.difficulty}</span>
              {feature.tags.map(tagId => {
                const tag = tags.find(t => t.id === tagId);
                return tag && (
                  <span key={tagId} className="tag" style={{ background: `${tag.color}20`, color: tag.color }}>
                    {tag.name}
                  </span>
                );
              })}
            </div>
            <h1>{feature.title}</h1>
            <p className="detail-description">{feature.shortDescription}</p>
            <div className="detail-info">
              <span><Clock size={16} /> {feature.estimatedTime}</span>
              <span><BookOpen size={16} /> {category?.name}</span>
            </div>
          </div>
          
          <div className="detail-body">
            <section className="detail-section">
              <h2>Problem</h2>
              <p>{feature.problem}</p>
            </section>
            
            <section className="detail-section">
              <h2>Implementation</h2>
              <div className="markdown-content">
                <ReactMarkdown>{feature.implementation}</ReactMarkdown>
              </div>
            </section>
            
            {feature.azureServices && feature.azureServices.length > 0 && (
              <section className="detail-section">
                <h2>Azure Services</h2>
                <div className="azure-services">
                  {feature.azureServices.map(service => (
                    <span key={service} className="azure-service">
                      <Cloud size={14} /> {service}
                    </span>
                  ))}
                </div>
              </section>
            )}
            
            {feature.prerequisites && feature.prerequisites.length > 0 && (
              <section className="detail-section">
                <h2>Prerequisites</h2>
                <div className="prerequisites">
                  {feature.prerequisites.map(preId => {
                    const pre = allFeatures.find(f => f.id === preId);
                    return pre && (
                      <button 
                        key={preId} 
                        className="prereq-link"
                        onClick={() => setSelectedFeature(preId)}
                      >
                        <ChevronRight size={14} />
                        {pre.title}
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
            
            {related.length > 0 && (
              <section className="detail-section">
                <h2>Related Features</h2>
                <div className="related-grid">
                  {related.map(rf => (
                    <button 
                      key={rf.id} 
                      className="related-card"
                      onClick={() => setSelectedFeature(rf.id)}
                    >
                      <h4>{rf.title}</h4>
                      <p>{rf.shortDescription}</p>
                      <span className={`tag tag-${rf.difficulty}`}>{rf.difficulty}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </div>
    );
  }

  // Main List View
  return (
    <div className="app" data-theme={theme}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <div className="logo">
            <span className="logo-icon">🗺️</span>
            <span className="logo-text">AiAtlas</span>
          </div>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        
        <div className="sidebar-stats">
          <span className="stat">{stats.totalFeatures} Features</span>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3>Categories</h3>
            <button 
              className={`nav-item ${!selectedCategory ? 'active' : ''}`}
              onClick={() => setSelectedCategory(null)}
            >
              <Grid3X3 size={18} />
              <span>All Features</span>
              <span className="nav-count">{stats.totalFeatures}</span>
            </button>
            {categories.map(cat => {
              const Icon = iconMap[cat.icon] || BookOpen;
              const count = allFeatures.filter(f => f.category === cat.id).length;
              return (
                <button 
                  key={cat.id}
                  className={`nav-item ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <Icon size={18} />
                  <span>{cat.name}</span>
                  <span className="nav-count">{count}</span>
                </button>
              );
            })}
          </div>
          
          <div className="nav-section">
            <h3>Difficulty</h3>
            {difficultyLevels.map(diff => (
              <button 
                key={diff.id}
                className={`nav-item ${selectedDifficulty === diff.id ? 'active' : ''}`}
                onClick={() => setSelectedDifficulty(
                  selectedDifficulty === diff.id ? null : diff.id
                )}
              >
                <span className="diff-dot" style={{ background: diff.color }} />
                <span>{diff.name}</span>
                <span className="nav-count">
                  {allFeatures.filter(f => f.difficulty === diff.id).length}
                </span>
              </button>
            ))}
          </div>
        </nav>
        
        <div className="sidebar-footer">
          <p>GenAI & Agentic AI Guide</p>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="main-content">
        {/* Header */}
        <header className="header">
          {!sidebarOpen && (
            <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
          )}
          
          <div className="search-container">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="header-actions">
            <button 
              className={`filter-btn ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={18} />
              <span>Filters</span>
              {selectedTags.length > 0 && (
                <span className="filter-count">{selectedTags.length}</span>
              )}
            </button>
            
            <div className="view-toggle">
              <button 
                className={viewMode === 'cards' ? 'active' : ''}
                onClick={() => setViewMode('cards')}
              >
                <Grid3X3 size={18} />
              </button>
              <button 
                className={viewMode === 'list' ? 'active' : ''}
                onClick={() => setViewMode('list')}
              >
                <List size={18} />
              </button>
            </div>
            
            <button 
              className="theme-toggle"
              onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>
        
        {/* Filters Panel */}
        {showFilters && (
          <div className="filters-panel fade-in">
            <div className="filters-header">
              <h3>Filter by Tags</h3>
              {(selectedTags.length > 0 || selectedCategory || selectedDifficulty) && (
                <button className="clear-filters" onClick={clearFilters}>
                  Clear all
                </button>
              )}
            </div>
            <div className="tags-grid">
              {tags.map(tag => (
                <button
                  key={tag.id}
                  className={`filter-tag ${selectedTags.includes(tag.id) ? 'active' : ''}`}
                  style={{ 
                    '--tag-color': tag.color,
                    background: selectedTags.includes(tag.id) ? `${tag.color}30` : undefined,
                    borderColor: selectedTags.includes(tag.id) ? tag.color : undefined
                  }}
                  onClick={() => toggleTag(tag.id)}
                >
                  <Tag size={14} />
                  {tag.name}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {/* Content */}
        <div className="content-area">
          <div className="content-header">
            <h2>
              {selectedCategory 
                ? categories.find(c => c.id === selectedCategory)?.name 
                : 'All Features'}
            </h2>
            <span className="result-count">{filteredFeatures.length} features</span>
          </div>
          
          {viewMode === 'cards' ? (
            <div className="cards-grid">
              {filteredFeatures.map(feature => (
                <article 
                  key={feature.id} 
                  className="feature-card fade-in"
                  onClick={() => setSelectedFeature(feature.id)}
                >
                  <div className="card-header">
                    <span className={`tag tag-${feature.difficulty}`}>
                      {feature.difficulty}
                    </span>
                    <div className="card-tags">
                      {feature.tags.slice(0, 2).map(tagId => {
                        const tag = tags.find(t => t.id === tagId);
                        return tag && (
                          <span 
                            key={tagId} 
                            className="mini-tag"
                            style={{ background: `${tag.color}20`, color: tag.color }}
                          >
                            {tag.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.shortDescription}</p>
                  <div className="card-footer">
                    <span className="time">
                      <Clock size={14} /> {feature.estimatedTime}
                    </span>
                    <ExternalLink size={16} />
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="list-view">
              {filteredFeatures.map(feature => (
                <article 
                  key={feature.id} 
                  className="feature-row fade-in"
                  onClick={() => setSelectedFeature(feature.id)}
                >
                  <div className="row-main">
                    <h3>{feature.title}</h3>
                    <p>{feature.shortDescription}</p>
                  </div>
                  <div className="row-meta">
                    <span className={`tag tag-${feature.difficulty}`}>
                      {feature.difficulty}
                    </span>
                    {feature.tags.slice(0, 2).map(tagId => {
                      const tag = tags.find(t => t.id === tagId);
                      return tag && (
                        <span 
                          key={tagId} 
                          className="mini-tag"
                          style={{ background: `${tag.color}20`, color: tag.color }}
                        >
                          {tag.name}
                        </span>
                      );
                    })}
                  </div>
                  <div className="row-action">
                    <span className="time">{feature.estimatedTime}</span>
                    <ChevronRight size={18} />
                  </div>
                </article>
              ))}
            </div>
          )}
          
          {filteredFeatures.length === 0 && (
            <div className="no-results">
              <Search size={48} />
              <h3>No features found</h3>
              <p>Try adjusting your search or filters</p>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;

