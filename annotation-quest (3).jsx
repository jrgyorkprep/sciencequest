import React, { useState, useEffect } from 'react';
import { Trophy, Zap, Map, Award, CheckCircle, XCircle, Clock, ChevronRight, Plus, Save, Download, User, Palette, Settings, Home, MapPin, BookOpen } from 'lucide-react';

// ========== COLOR SCHEMES ==========

const COLOR_SCHEMES = {
  scholar: {
    name: 'Scholar',
    gradient: 'linear-gradient(to bottom right, #0a1128, #1e3a8a, #0f172a)',
    primary: { from: 'from-yellow-400', to: 'to-amber-500', text: 'text-navy-900', bg: '#fbbf24' },
    secondary: { from: 'from-sky-400', to: 'to-blue-500', text: 'text-white', bg: '#38bdf8' },
    accent: { from: 'from-blue-600', to: 'to-navy-700', text: 'text-white', bg: '#2563eb' },
    text: 'text-sky-200',
    headerGradient: 'from-yellow-300 to-amber-400'
  },
  forest: {
    name: 'Forest',
    gradient: 'linear-gradient(to bottom right, #064e3b, #065f46, #047857)',
    primary: { from: 'from-emerald-400', to: 'to-green-500', text: 'text-emerald-950', bg: '#34d399' },
    secondary: { from: 'from-lime-400', to: 'to-green-600', text: 'text-white', bg: '#84cc16' },
    accent: { from: 'from-teal-500', to: 'to-emerald-700', text: 'text-white', bg: '#14b8a6' },
    text: 'text-emerald-200',
    headerGradient: 'from-emerald-300 to-green-400'
  },
  sunset: {
    name: 'Sunset',
    gradient: 'linear-gradient(to bottom right, #7c2d12, #9a3412, #ea580c)',
    primary: { from: 'from-orange-400', to: 'to-red-500', text: 'text-orange-950', bg: '#fb923c' },
    secondary: { from: 'from-pink-400', to: 'to-rose-500', text: 'text-white', bg: '#f472b6' },
    accent: { from: 'from-amber-500', to: 'to-orange-600', text: 'text-white', bg: '#f59e0b' },
    text: 'text-orange-200',
    headerGradient: 'from-orange-300 to-red-400'
  },
  ocean: {
    name: 'Ocean',
    gradient: 'linear-gradient(to bottom right, #0c4a6e, #075985, #0284c7)',
    primary: { from: 'from-cyan-400', to: 'to-blue-500', text: 'text-cyan-950', bg: '#22d3ee' },
    secondary: { from: 'from-blue-400', to: 'to-indigo-500', text: 'text-white', bg: '#60a5fa' },
    accent: { from: 'from-sky-500', to: 'to-blue-600', text: 'text-white', bg: '#0ea5e9' },
    text: 'text-cyan-200',
    headerGradient: 'from-cyan-300 to-blue-400'
  },
  royal: {
    name: 'Royal',
    gradient: 'linear-gradient(to bottom right, #4c1d95, #6b21a8, #7e22ce)',
    primary: { from: 'from-purple-400', to: 'to-violet-500', text: 'text-purple-950', bg: '#c084fc' },
    secondary: { from: 'from-fuchsia-400', to: 'to-purple-500', text: 'text-white', bg: '#e879f9' },
    accent: { from: 'from-indigo-500', to: 'to-purple-600', text: 'text-white', bg: '#8b5cf6' },
    text: 'text-purple-200',
    headerGradient: 'from-purple-300 to-violet-400'
  }
};

// ========== DATA MODEL & RULES ENGINE ==========

const ANNOTATION_TYPES = {
  concept: { name: 'Concept', xp: 5 },
  evidence: { name: 'Evidence', xp: 10 },
  vocab: { name: 'Vocabulary', xp: 5 },
  process: { name: 'Process', xp: 15 },
  question: { name: 'Question', xp: 10 },
  connection: { name: 'Connection', xp: 15 }
};

const COMBO_BONUSES = [
  { count: 3, bonus: 10, name: '3-Type Combo' },
  { count: 5, bonus: 20, name: '5-Type Combo' },
  { count: 6, bonus: 40, name: 'Perfect Combo' }
];

const DEFAULT_REGIONS = [
  { id: 1, name: 'Annotation Academy', spaces: 20, icon: '📚' },
  { id: 2, name: 'Evidence Empire', spaces: 25, icon: '🔍' },
  { id: 3, name: 'Connection Canyon', spaces: 30, icon: '🔗' },
  { id: 4, name: 'Process Peak', spaces: 35, icon: '⚡' },
  { id: 5, name: 'Vocabulary Valley', spaces: 30, icon: '📖' },
  { id: 6, name: 'Question Quest', spaces: 25, icon: '❓' },
  { id: 7, name: 'Master\'s Summit', spaces: 40, icon: '⛰️' }
];

const REWARDS = [
  { id: 1, name: 'Homework Pass', tier: 1, cost: 5, limit: '2/week' },
  { id: 2, name: 'Quiz Redo', tier: 2, cost: 10, limit: '1/unit' },
  { id: 3, name: 'Choose Your Seat', tier: 2, cost: 8, limit: '1/month' },
  { id: 4, name: 'Bonus Points (+5)', tier: 3, cost: 15, limit: '1/unit' },
  { id: 5, name: 'Skip One Assignment', tier: 'major', cost: 25, limit: '1/quarter' }
];

const BADGES = [
  { id: 1, name: 'Annotation Apprentice', requirement: '50 XP', threshold: 50 },
  { id: 2, name: 'Evidence Expert', requirement: '100 Evidence annotations', threshold: 100, type: 'evidence' },
  { id: 3, name: 'Connection Builder', requirement: '50 Connection annotations', threshold: 50, type: 'connection' },
  { id: 4, name: 'Combo Master', requirement: '10 Perfect Combos', threshold: 10, type: 'combo' },
  { id: 5, name: 'XP Champion', requirement: '1000 XP', threshold: 1000 }
];

const CHARACTER_OPTIONS = {
  types: [
    { id: 'scholar', name: 'Scholar', icon: '🎓', description: 'Wise and studious' },
    { id: 'explorer', name: 'Explorer', icon: '🧭', description: 'Adventurous and curious' },
    { id: 'warrior', name: 'Warrior', icon: '⚔️', description: 'Strong and determined' },
    { id: 'mage', name: 'Mage', icon: '🔮', description: 'Mystical and creative' },
    { id: 'ranger', name: 'Ranger', icon: '🏹', description: 'Swift and precise' },
    { id: 'inventor', name: 'Inventor', icon: '🔧', description: 'Innovative and clever' }
  ],
  colors: [
    { id: 'blue', name: 'Azure', color: '#3b82f6' },
    { id: 'red', name: 'Crimson', color: '#ef4444' },
    { id: 'green', name: 'Emerald', color: '#10b981' },
    { id: 'purple', name: 'Violet', color: '#8b5cf6' },
    { id: 'yellow', name: 'Gold', color: '#eab308' },
    { id: 'pink', name: 'Rose', color: '#ec4899' }
  ]
};

const CONFIG = {
  TOKEN_RATE: 100,
  MOVEMENT_RATE: 100
};

// ========== MOCK DATA ==========

const createMockStudent = (id, name, xp, tokens, region, position, badgeIds) => ({
  id,
  name,
  xp_total: xp,
  token_balance: tokens,
  region_id: region,
  position: position,
  badges: badgeIds,
  logs: [],
  colorScheme: 'scholar',
  questMap: {
    name: 'My Annotation Quest',
    regions: DEFAULT_REGIONS
  },
  character: {
    name: 'Hero',
    type: 'scholar',
    color: 'blue'
  }
});

const MOCK_STUDENTS = [
  createMockStudent(1, 'Alex Martinez', 850, 12, 2, 8, [1, 2, 5]),
  createMockStudent(2, 'Jordan Lee', 1250, 5, 3, 12, [1, 2, 3, 5]),
  createMockStudent(3, 'Sam Chen', 420, 18, 1, 15, [1]),
  createMockStudent(4, 'Taylor Rodriguez', 680, 22, 2, 3, [1, 2]),
  createMockStudent(5, 'Morgan Kim', 1450, 8, 3, 18, [1, 2, 3, 4, 5])
];

// ========== UTILITY FUNCTIONS ==========

const calculateXP = (counts, comboCount = 0) => {
  const baseXP = Object.entries(counts).reduce((sum, [type, count]) => {
    return sum + (ANNOTATION_TYPES[type]?.xp || 0) * count;
  }, 0);
  
  const comboBonus = comboCount > 0 ? 
    COMBO_BONUSES.find(b => b.count === comboCount)?.bonus || 0 : 0;
  
  return baseXP + comboBonus;
};

const getRegionInfo = (regions, regionId) => regions.find(r => r.id === regionId) || regions[0];

// ========== CHARACTER BUILDER PAGE ==========

const CharacterBuilder = ({ student, onUpdate, colorScheme }) => {
  const [character, setCharacter] = useState(student.character || { name: '', type: 'scholar', color: 'blue' });
  const colors = COLOR_SCHEMES[colorScheme];

  const handleSave = () => {
    onUpdate({ ...student, character });
  };

  const selectedType = CHARACTER_OPTIONS.types.find(t => t.id === character.type);
  const selectedColor = CHARACTER_OPTIONS.colors.find(c => c.id === character.color);

  return (
    <div className="space-y-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
          <User className="w-8 h-8" />
          Build Your Character
        </h2>

        {/* Character Preview */}
        <div className="bg-white/5 rounded-xl p-8 mb-8 text-center">
          <div className="text-8xl mb-4" style={{ filter: `drop-shadow(0 0 20px ${selectedColor?.color})` }}>
            {selectedType?.icon}
          </div>
          <div className="text-4xl font-black mb-2" style={{ color: selectedColor?.color }}>
            {character.name || 'Your Character'}
          </div>
          <div className={`text-xl ${colors.text}`}>
            {selectedType?.name} • {selectedColor?.name}
          </div>
          <div className={`text-sm ${colors.text} mt-2 opacity-70`}>
            {selectedType?.description}
          </div>
        </div>

        {/* Character Name */}
        <div className="mb-6">
          <label className="text-white font-bold text-xl mb-3 block">Character Name</label>
          <input
            type="text"
            value={character.name}
            onChange={(e) => setCharacter({ ...character, name: e.target.value })}
            placeholder="Enter your character's name"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>

        {/* Character Type */}
        <div className="mb-6">
          <label className="text-white font-bold text-xl mb-3 block">Character Type</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CHARACTER_OPTIONS.types.map(type => (
              <button
                key={type.id}
                onClick={() => setCharacter({ ...character, type: type.id })}
                className={`p-6 rounded-xl transition-all ${
                  character.type === type.id
                    ? `bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} shadow-xl scale-105`
                    : 'bg-white/10 hover:bg-white/20 border border-white/20'
                }`}
              >
                <div className="text-5xl mb-2">{type.icon}</div>
                <div className={`font-bold ${character.type === type.id ? colors.primary.text : 'text-white'}`}>
                  {type.name}
                </div>
                <div className={`text-xs mt-1 ${character.type === type.id ? 'text-white/80' : 'text-white/50'}`}>
                  {type.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Character Color */}
        <div className="mb-6">
          <label className="text-white font-bold text-xl mb-3 block">Character Color</label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {CHARACTER_OPTIONS.colors.map(color => (
              <button
                key={color.id}
                onClick={() => setCharacter({ ...character, color: color.id })}
                className={`p-4 rounded-xl transition-all ${
                  character.color === color.id
                    ? 'ring-4 ring-white scale-110'
                    : 'hover:scale-105'
                }`}
                style={{ backgroundColor: color.color }}
              >
                <div className="text-white font-bold text-sm">{color.name}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} font-black text-2xl py-6 rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3`}
        >
          <Save className="w-8 h-8" />
          Save Character
        </button>
      </div>
    </div>
  );
};

// ========== MAP BUILDER PAGE ==========

const MapBuilder = ({ student, onUpdate, colorScheme }) => {
  const [questMap, setQuestMap] = useState(student.questMap || { name: 'My Annotation Quest', regions: DEFAULT_REGIONS });
  const colors = COLOR_SCHEMES[colorScheme];

  const handleSave = () => {
    onUpdate({ ...student, questMap });
  };

  const updateRegion = (id, field, value) => {
    setQuestMap({
      ...questMap,
      regions: questMap.regions.map(r => r.id === id ? { ...r, [field]: value } : r)
    });
  };

  return (
    <div className="space-y-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
          <MapPin className="w-8 h-8" />
          Build Your Quest Map
        </h2>

        {/* Map Name */}
        <div className="mb-8">
          <label className="text-white font-bold text-xl mb-3 block">Quest Map Name</label>
          <input
            type="text"
            value={questMap.name}
            onChange={(e) => setQuestMap({ ...questMap, name: e.target.value })}
            placeholder="Enter your quest map name"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>

        {/* Regions */}
        <div>
          <label className="text-white font-bold text-xl mb-4 block">Regions (7 Total)</label>
          <div className="space-y-4">
            {questMap.regions.map((region, index) => (
              <div key={region.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{region.icon}</div>
                  <div className="flex-1">
                    <input
                      type="text"
                      value={region.name}
                      onChange={(e) => updateRegion(region.id, 'name', e.target.value)}
                      placeholder={`Region ${index + 1} name`}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="10"
                      max="100"
                      value={region.spaces}
                      onChange={(e) => updateRegion(region.id, 'spaces', parseInt(e.target.value) || 20)}
                      className="w-24 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-lg font-bold text-center focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                    <span className="text-white/70 text-sm">spaces</span>
                  </div>
                </div>
                <div className={`text-sm ${colors.text}`}>Region {index + 1} of 7</div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full mt-8 bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} font-black text-2xl py-6 rounded-xl transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3`}
        >
          <Save className="w-8 h-8" />
          Save Quest Map
        </button>
      </div>
    </div>
  );
};

// ========== SETTINGS PAGE ==========

const SettingsPage = ({ student, onUpdate, colorScheme, setColorScheme }) => {
  const colors = COLOR_SCHEMES[colorScheme];

  return (
    <div className="space-y-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
          <Palette className="w-8 h-8" />
          Color Scheme
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(COLOR_SCHEMES).map(([key, scheme]) => (
            <button
              key={key}
              onClick={() => {
                setColorScheme(key);
                onUpdate({ ...student, colorScheme: key });
              }}
              className={`p-6 rounded-xl transition-all border-4 ${
                colorScheme === key
                  ? 'border-white scale-105 shadow-2xl'
                  : 'border-transparent hover:border-white/30'
              }`}
              style={{ background: scheme.gradient }}
            >
              <div className="text-2xl font-bold text-white mb-2">{scheme.name}</div>
              <div className="flex gap-2 mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${scheme.primary.from} ${scheme.primary.to}`}></div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${scheme.secondary.from} ${scheme.secondary.to}`}></div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${scheme.accent.from} ${scheme.accent.to}`}></div>
              </div>
              {colorScheme === key && (
                <div className="text-white text-sm font-semibold">✓ Active</div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
          <Settings className="w-8 h-8" />
          Account Settings
        </h2>
        <div className={`${colors.text}`}>
          <p className="mb-2"><strong>Name:</strong> {student.name}</p>
          <p className="mb-2"><strong>Total XP:</strong> {student.xp_total}</p>
          <p className="mb-2"><strong>Tokens:</strong> {student.token_balance}</p>
          <p className="mb-2"><strong>Badges Earned:</strong> {student.badges.length}</p>
        </div>
      </div>
    </div>
  );
};

// ========== DASHBOARD PAGE ==========

const DashboardPage = ({ student, regions, colorScheme }) => {
  const colors = COLOR_SCHEMES[colorScheme];
  const currentRegion = getRegionInfo(regions, student.region_id);

  return (
    <div className="space-y-8">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} rounded-2xl p-6 shadow-2xl`}>
          <div className="flex items-center gap-3 mb-2">
            <Zap className={`w-8 h-8 ${colors.primary.text}`} />
            <span className={`${colors.primary.text} text-sm font-semibold uppercase tracking-wider`}>Total XP</span>
          </div>
          <div className={`text-5xl font-black ${colors.primary.text}`}>{student.xp_total}</div>
        </div>
        
        <div className={`bg-gradient-to-br ${colors.secondary.from} ${colors.secondary.to} rounded-2xl p-6 shadow-2xl`}>
          <div className="flex items-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-white" />
            <span className="text-white/90 text-sm font-semibold uppercase tracking-wider">Tokens</span>
          </div>
          <div className="text-5xl font-black text-white">{student.token_balance}</div>
        </div>
        
        <div className={`bg-gradient-to-br ${colors.accent.from} ${colors.accent.to} rounded-2xl p-6 shadow-2xl`}>
          <div className="flex items-center gap-3 mb-2">
            <Map className="w-8 h-8 text-white" />
            <span className="text-white/90 text-sm font-semibold uppercase tracking-wider">Region</span>
          </div>
          <div className="text-2xl font-black text-white leading-tight">{currentRegion.name}</div>
          <div className="text-white/70 text-sm mt-1">Space {student.position}/{currentRegion.spaces}</div>
        </div>
        
        <div className={`bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} rounded-2xl p-6 shadow-2xl`}>
          <div className="flex items-center gap-3 mb-2">
            <Award className={`w-8 h-8 ${colors.primary.text}`} />
            <span className={`${colors.primary.text} text-sm font-semibold uppercase tracking-wider`}>Badges</span>
          </div>
          <div className={`text-5xl font-black ${colors.primary.text}`}>{student.badges.length}</div>
        </div>
      </div>

      {/* Character Display */}
      {student.character && (
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-4">Your Character</h2>
          <div className="flex items-center gap-6">
            <div className="text-6xl" style={{ filter: `drop-shadow(0 0 15px ${CHARACTER_OPTIONS.colors.find(c => c.id === student.character.color)?.color})` }}>
              {CHARACTER_OPTIONS.types.find(t => t.id === student.character.type)?.icon}
            </div>
            <div>
              <div className="text-3xl font-black text-white mb-1">{student.character.name}</div>
              <div className={colors.text}>
                {CHARACTER_OPTIONS.types.find(t => t.id === student.character.type)?.name} • {CHARACTER_OPTIONS.colors.find(c => c.id === student.character.color)?.name}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quest Map Info */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">{student.questMap?.name || 'My Annotation Quest'}</h2>
        <div className={`${colors.text} text-lg`}>
          Currently exploring: <span className="font-bold text-white">{currentRegion.name}</span>
        </div>
        <div className={`${colors.text}`}>
          {regions.length} regions to conquer on your journey
        </div>
      </div>
    </div>
  );
};

// ========== LOG PAGE ==========

const LogPage = ({ student, setStudent, regions, colorScheme }) => {
  const [todayCounts, setTodayCounts] = useState({
    concept: 0, evidence: 0, vocab: 0, process: 0, question: 0, connection: 0
  });
  const [comboCount, setComboCount] = useState(0);

  const colors = COLOR_SCHEMES[colorScheme];
  const totalAnnotations = Object.values(todayCounts).reduce((sum, count) => sum + count, 0);
  const todayXP = calculateXP(todayCounts, comboCount);
  const todayTokens = Math.floor(todayXP / CONFIG.TOKEN_RATE);
  const todaySpaces = Math.floor(todayXP / CONFIG.MOVEMENT_RATE);
  const typesUsed = Object.values(todayCounts).filter(c => c > 0).length;

  const handleLogToday = () => {
    const newXP = student.xp_total + todayXP;
    const newTokens = student.token_balance + todayTokens;
    const newPosition = student.position + todaySpaces;
    
    setStudent({
      ...student,
      xp_total: newXP,
      token_balance: newTokens,
      position: newPosition
    });
    
    setTodayCounts({ concept: 0, evidence: 0, vocab: 0, process: 0, question: 0, connection: 0 });
    setComboCount(0);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Plus className="w-8 h-8" />
        Log Today's Annotations
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {Object.entries(ANNOTATION_TYPES).map(([key, type]) => (
          <div key={key} className="bg-white/5 rounded-xl p-4 border border-white/10">
            <label className="text-white font-semibold text-lg mb-2 block">
              {type.name}
              <span className={`ml-2 text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient}`}>+{type.xp} XP</span>
            </label>
            <input
              type="number"
              min="0"
              max="6"
              value={todayCounts[key]}
              onChange={(e) => {
                const newValue = parseInt(e.target.value) || 0;
                const currentTotal = Object.entries(todayCounts)
                  .filter(([k]) => k !== key)
                  .reduce((sum, [, v]) => sum + v, 0);
                const maxAllowed = Math.max(0, 6 - currentTotal);
                const finalValue = Math.min(newValue, maxAllowed);
                setTodayCounts({ ...todayCounts, [key]: finalValue });
              }}
              className={`w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:ring-2`}
              style={{ focusRing: colors.primary.bg }}
            />
          </div>
        ))}
      </div>

      <div className={`bg-gradient-to-r ${colors.accent.from}/30 ${colors.accent.to}/30 rounded-xl p-6 mb-6 border border-white/30`}>
        <div className="flex justify-between items-center">
          <div className="text-white font-bold text-xl">Total Annotations Today</div>
          <div className={`text-5xl font-black ${totalAnnotations === 6 ? `text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient}` : totalAnnotations > 6 ? 'text-red-400' : 'text-white'}`}>
            {totalAnnotations} / 6
          </div>
        </div>
        {totalAnnotations === 6 && (
          <div className={`text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} text-sm mt-2 font-semibold`}>✓ All annotations logged!</div>
        )}
      </div>

      <div className={`bg-gradient-to-r ${colors.primary.from}/30 ${colors.primary.to}/30 rounded-xl p-6 mb-6 border border-white/30`}>
        <label className="text-white font-bold text-xl mb-3 block">Combo Bonus</label>
        <div className="flex gap-3 flex-wrap">
          {COMBO_BONUSES.map((combo) => (
            <button
              key={combo.count}
              onClick={() => setComboCount(comboCount === combo.count ? 0 : combo.count)}
              disabled={typesUsed < combo.count}
              className={`px-6 py-3 rounded-lg font-bold transition-all ${
                comboCount === combo.count
                  ? `bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} shadow-lg scale-105`
                  : typesUsed < combo.count
                  ? 'bg-white/5 text-white/30 cursor-not-allowed'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {combo.name} <span className={comboCount === combo.count ? 'opacity-80' : `text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient}`}>+{combo.bonus} XP</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`bg-gradient-to-r ${colors.primary.from}/20 ${colors.primary.to}/20 rounded-xl p-6 mb-6 border border-white/30`}>
        <h3 className={`text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} mb-4`}>Today's Totals</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-white/70 text-sm mb-1">XP Earned</div>
            <div className={`text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient}`}>+{todayXP}</div>
          </div>
          <div>
            <div className="text-white/70 text-sm mb-1">Tokens Earned</div>
            <div className={`text-4xl font-black text-white`}>+{todayTokens}</div>
          </div>
          <div>
            <div className="text-white/70 text-sm mb-1">Spaces Moved</div>
            <div className={`text-4xl font-black text-white`}>+{todaySpaces}</div>
          </div>
        </div>
      </div>

      <button
        onClick={handleLogToday}
        disabled={todayXP === 0}
        className={`w-full bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} font-black text-2xl py-6 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3`}
      >
        <Save className="w-8 h-8" />
        Save Today's Progress
      </button>
    </div>
  );
};

// ========== MAP PAGE ==========

const MapPage = ({ student, setStudent, regions, colorScheme }) => {
  const [showRegionSelector, setShowRegionSelector] = useState(false);
  const colors = COLOR_SCHEMES[colorScheme];

  const handleRegionSelect = (regionId) => {
    setStudent({
      ...student,
      region_id: regionId,
      position: 0
    });
    setShowRegionSelector(false);
  };

  const getRegionColor = (index) => {
    const colorSets = [
      colors.primary,
      colors.secondary,
      colors.accent,
      colors.primary,
      colors.secondary,
      colors.accent,
      colors.primary
    ];
    return colorSets[index % colorSets.length];
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Map className="w-8 h-8" />
          {student.questMap?.name || 'Your Quest Map'}
        </h2>
        <button
          onClick={() => setShowRegionSelector(!showRegionSelector)}
          className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-lg transition-all border border-white/20"
        >
          Change Region
        </button>
      </div>

      {showRegionSelector && (
        <div className="bg-white/5 rounded-xl p-6 mb-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Select Your Region</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {regions.map((region, index) => {
              const regionColors = getRegionColor(index);
              return (
                <button
                  key={region.id}
                  onClick={() => handleRegionSelect(region.id)}
                  className={`p-4 rounded-xl font-bold text-center transition-all ${
                    student.region_id === region.id
                      ? `bg-gradient-to-br ${regionColors.from} ${regionColors.to} shadow-xl scale-105`
                      : 'bg-white/10 text-white hover:bg-white/20 border-2 border-dashed border-white/30'
                  }`}
                >
                  <div className="text-4xl mb-2">{region.icon}</div>
                  <div className={`text-sm ${student.region_id === region.id ? regionColors.text : ''}`}>{region.name}</div>
                  <div className={`text-xs opacity-70 mt-1 ${student.region_id === region.id ? '' : 'text-white'}`}>{region.spaces} spaces</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Visual Path Map */}
      <div className="relative">
        {regions.map((region, regionIndex) => {
          const isCurrentRegion = student.region_id === region.id;
          const progress = isCurrentRegion ? (student.position / region.spaces) * 100 : 0;
          const regionColors = getRegionColor(regionIndex);
          
          return (
            <div key={region.id} className="mb-8 last:mb-0">
              <div className={`flex items-center gap-4 mb-4 p-4 rounded-xl ${
                isCurrentRegion 
                  ? `bg-gradient-to-r ${regionColors.from} ${regionColors.to} shadow-xl` 
                  : 'bg-white/5'
              }`}>
                <div className="text-5xl">{region.icon}</div>
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold ${isCurrentRegion ? 'text-white' : 'text-white/50'}`}>
                    {region.name}
                  </h3>
                  {isCurrentRegion && (
                    <div className="text-white/90 font-semibold">
                      Position: {student.position} / {region.spaces}
                    </div>
                  )}
                </div>
                {isCurrentRegion && (
                  <div className="bg-white/20 px-4 py-2 rounded-lg">
                    <div className="text-white text-sm">You are here</div>
                  </div>
                )}
              </div>

              <div className="relative h-20 bg-white/5 rounded-full overflow-hidden border border-white/10">
                {isCurrentRegion && (
                  <div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${regionColors.from} ${regionColors.to} transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  />
                )}

                <div className="absolute inset-0 flex items-center justify-between px-4">
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      isCurrentRegion ? 'bg-white shadow-lg' : 'bg-white/20 text-white/50'
                    }`}>🚀</div>
                  </div>

                  {[0.25, 0.5, 0.75].map((marker, i) => {
                    const spaceNum = Math.floor(region.spaces * marker);
                    const isPassed = isCurrentRegion && student.position >= spaceNum;
                    
                    return (
                      <div key={i} className="relative z-10">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                          isPassed ? 'bg-white shadow-lg' : isCurrentRegion ? 'bg-white/30 text-white border-2 border-white/50' : 'bg-white/10 text-white/30'
                        }`}>{spaceNum}</div>
                      </div>
                    );
                  })}

                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      isCurrentRegion && student.position >= region.spaces
                        ? `bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} shadow-xl animate-pulse`
                        : isCurrentRegion ? 'bg-white/30 text-white border-2 border-dashed border-white/50' : 'bg-white/10 text-white/30'
                    }`}>🏆</div>
                  </div>
                </div>

                {isCurrentRegion && student.position > 0 && student.position < region.spaces && (
                  <div className="absolute top-1/2 -translate-y-1/2 z-20 transition-all duration-500" style={{ left: `${progress}%` }}>
                    <div className="relative">
                      <div className={`w-16 h-16 bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} rounded-full flex items-center justify-center shadow-2xl border-4 border-white animate-bounce`}>
                        <span className="text-2xl">
                          {student.character?.type ? CHARACTER_OPTIONS.types.find(t => t.id === student.character.type)?.icon : '👤'}
                        </span>
                      </div>
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black/80 text-white px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap shadow-lg">
                        Space {student.position}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ========== REWARDS PAGE ==========

const RewardsPage = ({ student, setStudent, colorScheme }) => {
  const [showRewardForm, setShowRewardForm] = useState(false);
  const [rewardRequest, setRewardRequest] = useState({ rewardId: null, note: '' });
  const colors = COLOR_SCHEMES[colorScheme];

  const handleRequestReward = () => {
    if (!rewardRequest.rewardId || !rewardRequest.note.trim()) return;
    
    const reward = REWARDS.find(r => r.id === rewardRequest.rewardId);
    if (reward && student.token_balance >= reward.cost) {
      alert(`Reward request submitted: ${reward.name}\nPending teacher approval`);
      setShowRewardForm(false);
      setRewardRequest({ rewardId: null, note: '' });
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Trophy className="w-8 h-8" />
        Request Rewards
      </h2>
      
      {!showRewardForm ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REWARDS.map(reward => (
            <div
              key={reward.id}
              className={`bg-white/5 rounded-xl p-6 border-2 transition-all ${
                student.token_balance >= reward.cost
                  ? `border-white/50 hover:bg-white/10 cursor-pointer`
                  : 'border-white/10 opacity-50'
              }`}
              onClick={() => {
                if (student.token_balance >= reward.cost) {
                  setRewardRequest({ rewardId: reward.id, note: '' });
                  setShowRewardForm(true);
                }
              }}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-white">{reward.name}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  reward.tier === 'major' ? `bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text}` :
                  reward.tier === 3 ? `bg-gradient-to-r ${colors.secondary.from} ${colors.secondary.to} text-white` :
                  reward.tier === 2 ? `bg-gradient-to-r ${colors.accent.from} ${colors.accent.to} text-white` :
                  'bg-white/20 text-white'
                }`}>
                  Tier {reward.tier}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-2xl font-black text-white">{reward.cost} tokens</div>
                <div className={`text-sm ${colors.text}`}>{reward.limit}</div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white/5 rounded-xl p-6 border border-white/20">
          <h3 className="text-2xl font-bold text-white mb-4">
            {REWARDS.find(r => r.id === rewardRequest.rewardId)?.name}
          </h3>
          <label className="text-white font-semibold mb-2 block">
            For which assignment or quiz?
          </label>
          <textarea
            value={rewardRequest.note}
            onChange={(e) => setRewardRequest({ ...rewardRequest, note: e.target.value })}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/50 mb-4"
            rows="3"
            placeholder="Example: Chapter 5 homework, Quiz 3, etc."
          />
          <div className="flex gap-3">
            <button
              onClick={handleRequestReward}
              className={`flex-1 bg-gradient-to-r ${colors.secondary.from} ${colors.secondary.to} text-white font-bold text-lg py-3 rounded-lg transition-all`}
            >
              Submit Request
            </button>
            <button
              onClick={() => {
                setShowRewardForm(false);
                setRewardRequest({ rewardId: null, note: '' });
              }}
              className="px-6 bg-white/10 text-white font-bold text-lg py-3 rounded-lg hover:bg-white/20 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ========== BADGES PAGE ==========

const BadgesPage = ({ student, colorScheme }) => {
  const colors = COLOR_SCHEMES[colorScheme];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Award className="w-8 h-8" />
        Your Badges
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {BADGES.map(badge => {
          const earned = student.badges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`rounded-xl p-4 text-center transition-all ${
                earned
                  ? `bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} shadow-xl`
                  : 'bg-white/5 border border-white/10'
              }`}
            >
              <Award className={`w-12 h-12 mx-auto mb-2 ${earned ? colors.primary.text : 'text-white/30'}`} />
              <div className={`font-bold text-sm ${earned ? colors.primary.text : 'text-white/50'}`}>
                {badge.name}
              </div>
              {earned && <div className={`text-xs mt-1 ${colors.primary.text} opacity-80`}>Earned!</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ========== STUDENT DASHBOARD ==========

const StudentDashboard = () => {
  const [student, setStudent] = useState(MOCK_STUDENTS[0]);
  const [colorScheme, setColorScheme] = useState(student.colorScheme || 'scholar');
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  const colors = COLOR_SCHEMES[colorScheme];
  const regions = student.questMap?.regions || DEFAULT_REGIONS;

  const updateStudent = (updatedStudent) => {
    setStudent(updatedStudent);
  };

  const pages = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'log', name: 'Log Annotations', icon: BookOpen },
    { id: 'map', name: 'Quest Map', icon: Map },
    { id: 'rewards', name: 'Rewards', icon: Trophy },
    { id: 'badges', name: 'Badges', icon: Award },
    { id: 'character', name: 'Character', icon: User },
    { id: 'map-builder', name: 'Map Builder', icon: MapPin },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen" style={{ background: colors.gradient }}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} mb-2 tracking-tight`}>
            Annotation Quest
          </h1>
          <p className={`${colors.text} text-xl`}>Welcome back, {student.name}</p>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8 flex gap-2 flex-wrap">
          {pages.map(page => {
            const Icon = page.icon;
            return (
              <button
                key={page.id}
                onClick={() => setCurrentPage(page.id)}
                className={`px-4 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${
                  currentPage === page.id
                    ? `bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} shadow-xl`
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                {page.name}
              </button>
            );
          })}
        </div>

        {/* Page Content */}
        {currentPage === 'dashboard' && <DashboardPage student={student} regions={regions} colorScheme={colorScheme} />}
        {currentPage === 'log' && <LogPage student={student} setStudent={setStudent} regions={regions} colorScheme={colorScheme} />}
        {currentPage === 'map' && <MapPage student={student} setStudent={setStudent} regions={regions} colorScheme={colorScheme} />}
        {currentPage === 'rewards' && <RewardsPage student={student} setStudent={setStudent} colorScheme={colorScheme} />}
        {currentPage === 'badges' && <BadgesPage student={student} colorScheme={colorScheme} />}
        {currentPage === 'character' && <CharacterBuilder student={student} onUpdate={updateStudent} colorScheme={colorScheme} />}
        {currentPage === 'map-builder' && <MapBuilder student={student} onUpdate={updateStudent} colorScheme={colorScheme} />}
        {currentPage === 'settings' && <SettingsPage student={student} onUpdate={updateStudent} colorScheme={colorScheme} setColorScheme={setColorScheme} />}
      </div>
    </div>
  );
};

// ========== TEACHER DASHBOARD ==========

const TeacherDashboard = () => {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [selectedTab, setSelectedTab] = useState('roster');
  const [bulkXP, setBulkXP] = useState({});
  const [colorScheme] = useState('scholar');
  const [rewardRequests] = useState([
    { id: 1, studentId: 2, studentName: 'Jordan Lee', rewardName: 'Quiz Redo', cost: 10, note: 'Chapter 4 Quiz', status: 'pending', date: '2026-01-27' },
    { id: 2, studentId: 4, studentName: 'Taylor Rodriguez', rewardName: 'Homework Pass', cost: 5, note: 'Friday\'s assignment', status: 'pending', date: '2026-01-26' }
  ]);

  const colors = COLOR_SCHEMES[colorScheme];

  const handleBulkSave = () => {
    const updated = students.map(student => {
      const addedXP = bulkXP[student.id] || 0;
      if (addedXP > 0) {
        const newXP = student.xp_total + addedXP;
        const newTokens = student.token_balance + Math.floor(addedXP / CONFIG.TOKEN_RATE);
        const newPosition = student.position + Math.floor(addedXP / CONFIG.MOVEMENT_RATE);
        return { ...student, xp_total: newXP, token_balance: newTokens, position: newPosition };
      }
      return student;
    });
    setStudents(updated);
    setBulkXP({});
    alert('XP updated for all students!');
  };

  const handleRewardAction = (requestId, action) => {
    const request = rewardRequests.find(r => r.id === requestId);
    if (action === 'approve') {
      const student = students.find(s => s.id === request.studentId);
      if (student && student.token_balance >= request.cost) {
        const updated = students.map(s => 
          s.id === request.studentId 
            ? { ...s, token_balance: s.token_balance - request.cost }
            : s
        );
        setStudents(updated);
        alert(`Approved ${request.rewardName} for ${request.studentName}. ${request.cost} tokens deducted.`);
      }
    } else {
      alert(`Denied ${request.rewardName} for ${request.studentName}.`);
    }
  };

  const handleAwardBadge = (studentId, badgeId) => {
    const updated = students.map(s => 
      s.id === studentId && !s.badges.includes(badgeId)
        ? { ...s, badges: [...s.badges, badgeId] }
        : s
    );
    setStudents(updated);
    const student = students.find(s => s.id === studentId);
    const badge = BADGES.find(b => b.id === badgeId);
    alert(`Awarded "${badge.name}" to ${student.name}!`);
  };

  const exportData = () => {
    const csv = [
      ['Name', 'Total XP', 'Tokens', 'Region', 'Position', 'Badges'],
      ...students.map(s => {
        const regions = s.questMap?.regions || DEFAULT_REGIONS;
        return [
          s.name,
          s.xp_total,
          s.token_balance,
          getRegionInfo(regions, s.region_id).name,
          s.position,
          s.badges.length
        ];
      })
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'annotation-quest-data.csv';
    a.click();
  };

  return (
    <div className="min-h-screen" style={{ background: colors.gradient }}>
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className={`text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} mb-2 tracking-tight`}>
              Teacher Dashboard
            </h1>
            <p className={`${colors.text} text-xl`}>Class Management & Rewards</p>
          </div>
          <button
            onClick={exportData}
            className={`bg-gradient-to-r ${colors.secondary.from} ${colors.secondary.to} text-white font-bold px-6 py-3 rounded-xl transition-all shadow-xl flex items-center gap-2`}
          >
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>

        <div className="flex gap-3 mb-8">
          {['roster', 'bulk-xp', 'rewards', 'badges'].map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 rounded-xl font-bold text-lg transition-all ${
                selectedTab === tab
                  ? `bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} shadow-xl`
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
            >
              {tab.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>

        {selectedTab === 'roster' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Student Roster</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className={`text-left text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold py-4 px-4`}>Name</th>
                    <th className={`text-center text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold py-4 px-4`}>XP</th>
                    <th className={`text-center text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold py-4 px-4`}>Tokens</th>
                    <th className={`text-left text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold py-4 px-4`}>Region</th>
                    <th className={`text-center text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold py-4 px-4`}>Position</th>
                    <th className={`text-center text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold py-4 px-4`}>Badges</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => {
                    const regions = student.questMap?.regions || DEFAULT_REGIONS;
                    const region = getRegionInfo(regions, student.region_id);
                    return (
                      <tr key={student.id} className="border-b border-white/10 hover:bg-white/5">
                        <td className="py-4 px-4 text-white font-semibold text-lg">{student.name}</td>
                        <td className={`py-4 px-4 text-center text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold text-xl`}>{student.xp_total}</td>
                        <td className="py-4 px-4 text-center text-white font-bold text-xl">{student.token_balance}</td>
                        <td className="py-4 px-4 text-white">{region.name}</td>
                        <td className="py-4 px-4 text-center text-white font-bold">{student.position}/{region.spaces}</td>
                        <td className="py-4 px-4 text-center text-white font-bold">{student.badges.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedTab === 'bulk-xp' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Quick Add XP</h2>
            <div className="space-y-4 mb-6">
              {students.map(student => (
                <div key={student.id} className="flex items-center gap-4 bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex-1 text-white font-semibold text-lg">{student.name}</div>
                  <div className={`text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-bold`}>Current: {student.xp_total} XP</div>
                  <input
                    type="number"
                    min="0"
                    placeholder="Add XP"
                    value={bulkXP[student.id] || ''}
                    onChange={(e) => setBulkXP({ ...bulkXP, [student.id]: parseInt(e.target.value) || 0 })}
                    className="w-32 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleBulkSave}
              className={`w-full bg-gradient-to-r ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} font-black text-2xl py-6 rounded-xl transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3`}
            >
              <Save className="w-8 h-8" />
              Save All XP Changes
            </button>
          </div>
        )}

        {selectedTab === 'rewards' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Reward Requests</h2>
            <div className="space-y-4">
              {rewardRequests.filter(r => r.status === 'pending').map(request => (
                <div key={request.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{request.studentName}</h3>
                      <div className={`text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} font-semibold text-lg`}>{request.rewardName}</div>
                      <div className="text-white/70 text-sm mt-2">For: {request.note}</div>
                      <div className="text-white/50 text-sm mt-1">Requested: {request.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-black text-3xl">{request.cost}</div>
                      <div className="text-white/70 text-sm">tokens</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleRewardAction(request.id, 'approve')}
                      className={`flex-1 bg-gradient-to-r ${colors.secondary.from} ${colors.secondary.to} text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2`}
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve & Deduct
                    </button>
                    <button
                      onClick={() => handleRewardAction(request.id, 'deny')}
                      className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold py-3 rounded-lg hover:from-red-600 hover:to-rose-700 transition-all flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      Deny
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedTab === 'badges' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Award Badges</h2>
            <div className="space-y-6">
              {students.map(student => (
                <div key={student.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-4">{student.name}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {BADGES.map(badge => {
                      const earned = student.badges.includes(badge.id);
                      return (
                        <button
                          key={badge.id}
                          onClick={() => !earned && handleAwardBadge(student.id, badge.id)}
                          disabled={earned}
                          className={`p-4 rounded-lg text-center transition-all ${
                            earned
                              ? `bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} cursor-not-allowed`
                              : 'bg-white/10 hover:bg-white/20 cursor-pointer border-2 border-dashed border-white/30 hover:border-white'
                          }`}
                        >
                          <Award className={`w-8 h-8 mx-auto mb-2 ${earned ? colors.primary.text : 'text-white/50'}`} />
                          <div className={`font-bold text-xs ${earned ? colors.primary.text : 'text-white/70'}`}>
                            {badge.name}
                          </div>
                          {earned && <div className={`text-xs mt-1 ${colors.primary.text} opacity-80`}>Earned</div>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ========== MAIN APP ==========

export default function App() {
  const [userType, setUserType] = useState(null);

  if (!userType) {
    const colors = COLOR_SCHEMES.scholar;
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: colors.gradient }}>
        <div className="text-center">
          <h1 className={`text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r ${colors.headerGradient} mb-4 tracking-tight animate-pulse`}>
            Annotation Quest
          </h1>
          <p className={`text-2xl ${colors.text} mb-12 font-semibold`}>Level up through annotations</p>
          <div className="flex gap-6">
            <button
              onClick={() => setUserType('student')}
              className={`bg-gradient-to-br ${colors.primary.from} ${colors.primary.to} ${colors.primary.text} font-black text-2xl px-12 py-8 rounded-2xl transition-all shadow-2xl hover:scale-105`}
            >
              I'm a Student
            </button>
            <button
              onClick={() => setUserType('teacher')}
              className={`bg-gradient-to-br ${colors.secondary.from} ${colors.secondary.to} text-white font-black text-2xl px-12 py-8 rounded-2xl transition-all shadow-2xl hover:scale-105`}
            >
              I'm a Teacher
            </button>
          </div>
        </div>
      </div>
    );
  }

  return userType === 'student' ? <StudentDashboard /> : <TeacherDashboard />;
}
import { Trophy, Zap, Map, Award, CheckCircle, XCircle, Clock, ChevronRight, Plus, Save, Download } from 'lucide-react';

// ========== DATA MODEL & RULES ENGINE ==========

const ANNOTATION_TYPES = {
  concept: { name: 'Concept', xp: 5 },
  evidence: { name: 'Evidence', xp: 10 },
  vocab: { name: 'Vocabulary', xp: 5 },
  process: { name: 'Process', xp: 15 },
  question: { name: 'Question', xp: 10 },
  connection: { name: 'Connection', xp: 15 }
};

const COMBO_BONUSES = [
  { count: 3, bonus: 10, name: '3-Type Combo' },
  { count: 5, bonus: 20, name: '5-Type Combo' },
  { count: 6, bonus: 40, name: 'Perfect Combo' }
];

const REGIONS = [
  { id: 1, name: 'Annotation Academy', spaces: 20 },
  { id: 2, name: 'Evidence Empire', spaces: 25 },
  { id: 3, name: 'Connection Canyon', spaces: 30 },
  { id: 4, name: 'Master\'s Peak', spaces: 35 }
];

const REWARDS = [
  { id: 1, name: 'Homework Pass', tier: 1, cost: 5, limit: '2/week' },
  { id: 2, name: 'Quiz Redo', tier: 2, cost: 10, limit: '1/unit' },
  { id: 3, name: 'Choose Your Seat', tier: 2, cost: 8, limit: '1/month' },
  { id: 4, name: 'Bonus Points (+5)', tier: 3, cost: 15, limit: '1/unit' },
  { id: 5, name: 'Skip One Assignment', tier: 'major', cost: 25, limit: '1/quarter' }
];

const BADGES = [
  { id: 1, name: 'Annotation Apprentice', requirement: '50 XP', threshold: 50 },
  { id: 2, name: 'Evidence Expert', requirement: '100 Evidence annotations', threshold: 100, type: 'evidence' },
  { id: 3, name: 'Connection Builder', requirement: '50 Connection annotations', threshold: 50, type: 'connection' },
  { id: 4, name: 'Combo Master', requirement: '10 Perfect Combos', threshold: 10, type: 'combo' },
  { id: 5, name: 'XP Champion', requirement: '1000 XP', threshold: 1000 }
];

const CONFIG = {
  TOKEN_RATE: 100, // 1 token per 100 XP
  MOVEMENT_RATE: 100 // 1 space per 100 XP
};

// ========== MOCK DATA ==========

const createMockStudent = (id, name, xp, tokens, region, position, badgeIds) => ({
  id,
  name,
  xp_total: xp,
  token_balance: tokens,
  region_id: region,
  position: position,
  badges: badgeIds,
  logs: []
});

const MOCK_STUDENTS = [
  createMockStudent(1, 'Alex Martinez', 850, 12, 2, 8, [1, 2, 5]),
  createMockStudent(2, 'Jordan Lee', 1250, 5, 3, 12, [1, 2, 3, 5]),
  createMockStudent(3, 'Sam Chen', 420, 18, 1, 15, [1]),
  createMockStudent(4, 'Taylor Rodriguez', 680, 22, 2, 3, [1, 2]),
  createMockStudent(5, 'Morgan Kim', 1450, 8, 3, 18, [1, 2, 3, 4, 5])
];

// ========== UTILITY FUNCTIONS ==========

const calculateXP = (counts, comboCount = 0) => {
  const baseXP = Object.entries(counts).reduce((sum, [type, count]) => {
    return sum + (ANNOTATION_TYPES[type]?.xp || 0) * count;
  }, 0);
  
  const comboBonus = comboCount > 0 ? 
    COMBO_BONUSES.find(b => b.count === comboCount)?.bonus || 0 : 0;
  
  return baseXP + comboBonus;
};

const getRegionInfo = (regionId) => REGIONS.find(r => r.id === regionId) || REGIONS[0];

// ========== MAP COMPONENT ==========

const RegionMap = ({ student, onRegionSelect }) => {
  const [showRegionSelector, setShowRegionSelector] = useState(false);

  const getRegionColor = (regionId) => {
    const colors = {
      1: 'from-yellow-400 to-amber-500',
      2: 'from-sky-400 to-blue-500',
      3: 'from-blue-500 to-navy-600',
      4: 'from-amber-500 to-yellow-600'
    };
    return colors[regionId] || colors[1];
  };

  const getRegionIcon = (regionId) => {
    const icons = {
      1: '📚',
      2: '🔍',
      3: '🔗',
      4: '⛰️'
    };
    return icons[regionId] || '📚';
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Map className="w-8 h-8" />
          Your Quest Map
        </h2>
        <button
          onClick={() => setShowRegionSelector(!showRegionSelector)}
          className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2 rounded-lg transition-all border border-white/20"
        >
          Change Region
        </button>
      </div>

      {showRegionSelector && (
        <div className="bg-white/5 rounded-xl p-6 mb-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Select Your Region</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {REGIONS.map(region => (
              <button
                key={region.id}
                onClick={() => {
                  onRegionSelect(region.id);
                  setShowRegionSelector(false);
                }}
                className={`p-4 rounded-xl font-bold text-center transition-all ${
                  student.region_id === region.id
                    ? `bg-gradient-to-br ${getRegionColor(region.id)} text-white shadow-xl scale-105`
                    : 'bg-white/10 text-white hover:bg-white/20 border-2 border-dashed border-white/30'
                }`}
              >
                <div className="text-4xl mb-2">{getRegionIcon(region.id)}</div>
                <div className="text-sm">{region.name}</div>
                <div className="text-xs opacity-70 mt-1">{region.spaces} spaces</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Visual Path Map */}
      <div className="relative">
        {REGIONS.map((region, regionIndex) => {
          const isCurrentRegion = student.region_id === region.id;
          const progress = isCurrentRegion ? (student.position / region.spaces) * 100 : 0;
          
          return (
            <div key={region.id} className="mb-8 last:mb-0">
              {/* Region Header */}
              <div className={`flex items-center gap-4 mb-4 p-4 rounded-xl ${
                isCurrentRegion 
                  ? `bg-gradient-to-r ${getRegionColor(region.id)} shadow-xl` 
                  : 'bg-white/5'
              }`}>
                <div className="text-5xl">{getRegionIcon(region.id)}</div>
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold ${isCurrentRegion ? 'text-white' : 'text-white/50'}`}>
                    {region.name}
                  </h3>
                  {isCurrentRegion && (
                    <div className="text-white/90 font-semibold">
                      Position: {student.position} / {region.spaces}
                    </div>
                  )}
                </div>
                {isCurrentRegion && (
                  <div className="bg-white/20 px-4 py-2 rounded-lg">
                    <div className="text-white text-sm">You are here</div>
                  </div>
                )}
              </div>

              {/* Progress Path */}
              <div className="relative h-20 bg-white/5 rounded-full overflow-hidden border border-white/10">
                {/* Progress Bar */}
                {isCurrentRegion && (
                  <div
                    className={`absolute inset-y-0 left-0 bg-gradient-to-r ${getRegionColor(region.id)} transition-all duration-500`}
                    style={{ width: `${progress}%` }}
                  />
                )}

                {/* Path Nodes */}
                <div className="absolute inset-0 flex items-center justify-between px-4">
                  {/* Start Node */}
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      isCurrentRegion
                        ? 'bg-white text-navy-900 shadow-lg'
                        : 'bg-white/20 text-white/50'
                    }`} style={isCurrentRegion ? {color: '#0a1128'} : {}}>
                      🚀
                    </div>
                    <div className="text-xs text-white/70 text-center mt-1">Start</div>
                  </div>

                  {/* Quarter Markers */}
                  {[0.25, 0.5, 0.75].map((marker, i) => {
                    const spaceNum = Math.floor(region.spaces * marker);
                    const isPassed = isCurrentRegion && student.position >= spaceNum;
                    
                    return (
                      <div key={i} className="relative z-10">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                          isPassed
                            ? 'bg-white text-navy-900 shadow-lg'
                            : isCurrentRegion
                            ? 'bg-white/30 text-white border-2 border-white/50'
                            : 'bg-white/10 text-white/30'
                        }`} style={isPassed ? {color: '#0a1128'} : {}}>
                          {spaceNum}
                        </div>
                      </div>
                    );
                  })}

                  {/* End Node */}
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      isCurrentRegion && student.position >= region.spaces
                        ? 'bg-yellow-400 text-navy-900 shadow-xl shadow-yellow-400/50 animate-pulse'
                        : isCurrentRegion
                        ? 'bg-white/30 text-white border-2 border-dashed border-white/50'
                        : 'bg-white/10 text-white/30'
                    }`} style={isCurrentRegion && student.position >= region.spaces ? {color: '#0a1128'} : {}}>
                      🏆
                    </div>
                    <div className="text-xs text-white/70 text-center mt-1">{region.spaces}</div>
                  </div>
                </div>

                {/* Current Position Marker */}
                {isCurrentRegion && student.position > 0 && student.position < region.spaces && (
                  <div
                    className="absolute top-1/2 -translate-y-1/2 z-20 transition-all duration-500"
                    style={{ left: `${progress}%` }}
                  >
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full flex items-center justify-center shadow-2xl border-4 border-white animate-bounce">
                        <span className="text-2xl">👤</span>
                      </div>
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-navy-900 text-white px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap shadow-lg" style={{background: '#0a1128'}}>
                        Space {student.position}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Region Legend */}
      <div className="mt-6 p-6 bg-white/5 rounded-xl border border-white/10">
        <h4 className="text-white font-bold mb-3">Map Legend</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-lg">🚀</div>
            <span className="text-white/70">Starting Point</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-lg">👤</div>
            <span className="text-white/70">Your Position</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/30 border-2 border-white/50 rounded-full flex items-center justify-center text-xs font-bold">25</div>
            <span className="text-white/70">Checkpoint</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-lg" style={{color: '#0a1128'}}>🏆</div>
            <span className="text-white/70">Region Complete</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== STUDENT DASHBOARD ==========

const StudentDashboard = () => {
  const [student, setStudent] = useState(MOCK_STUDENTS[0]);
  const [todayCounts, setTodayCounts] = useState({
    concept: 0, evidence: 0, vocab: 0, process: 0, question: 0, connection: 0
  });
  const [comboCount, setComboCount] = useState(0);
  const [showRewardForm, setShowRewardForm] = useState(false);
  const [rewardRequest, setRewardRequest] = useState({ rewardId: null, note: '' });

  const handleRegionSelect = (regionId) => {
    setStudent({
      ...student,
      region_id: regionId,
      position: 0 // Reset position when changing regions
    });
  };

  const totalAnnotations = Object.values(todayCounts).reduce((sum, count) => sum + count, 0);
  const todayXP = calculateXP(todayCounts, comboCount);
  const todayTokens = Math.floor(todayXP / CONFIG.TOKEN_RATE);
  const todaySpaces = Math.floor(todayXP / CONFIG.MOVEMENT_RATE);
  const currentRegion = getRegionInfo(student.region_id);

  const handleLogToday = () => {
    const newXP = student.xp_total + todayXP;
    const newTokens = student.token_balance + todayTokens;
    const newPosition = student.position + todaySpaces;
    
    setStudent({
      ...student,
      xp_total: newXP,
      token_balance: newTokens,
      position: newPosition
    });
    
    // Reset form
    setTodayCounts({ concept: 0, evidence: 0, vocab: 0, process: 0, question: 0, connection: 0 });
    setComboCount(0);
  };

  const handleRequestReward = () => {
    if (!rewardRequest.rewardId || !rewardRequest.note.trim()) return;
    
    const reward = REWARDS.find(r => r.id === rewardRequest.rewardId);
    if (reward && student.token_balance >= reward.cost) {
      alert(`Reward request submitted: ${reward.name}\nPending teacher approval`);
      setShowRewardForm(false);
      setRewardRequest({ rewardId: null, note: '' });
    }
  };

  const typesUsed = Object.values(todayCounts).filter(c => c > 0).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-blue-900 to-navy-900" style={{background: 'linear-gradient(to bottom right, #0a1128, #1e3a8a, #0f172a)'}}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400 mb-2 tracking-tight">
            Annotation Quest
          </h1>
          <p className="text-sky-200 text-xl">Welcome back, {student.name}</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl p-6 shadow-2xl border border-yellow-300/20">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-8 h-8 text-navy-900" style={{color: '#0a1128'}} />
              <span className="text-navy-900 text-sm font-semibold uppercase tracking-wider" style={{color: '#0a1128'}}>Total XP</span>
            </div>
            <div className="text-5xl font-black text-navy-900" style={{color: '#0a1128'}}>{student.xp_total}</div>
          </div>
          
          <div className="bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl p-6 shadow-2xl border border-sky-300/20">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-8 h-8 text-white" />
              <span className="text-white/90 text-sm font-semibold uppercase tracking-wider">Tokens</span>
            </div>
            <div className="text-5xl font-black text-white">{student.token_balance}</div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-600 to-navy-700 rounded-2xl p-6 shadow-2xl border border-blue-500/20" style={{background: 'linear-gradient(to bottom right, #2563eb, #1e3a8a)'}}>
            <div className="flex items-center gap-3 mb-2">
              <Map className="w-8 h-8 text-white" />
              <span className="text-white/90 text-sm font-semibold uppercase tracking-wider">Region</span>
            </div>
            <div className="text-2xl font-black text-white leading-tight">{currentRegion.name}</div>
            <div className="text-white/70 text-sm mt-1">Space {student.position}/{currentRegion.spaces}</div>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-500 to-amber-600 rounded-2xl p-6 shadow-2xl border border-yellow-400/20">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-8 h-8 text-navy-900" style={{color: '#0a1128'}} />
              <span className="text-navy-900 text-sm font-semibold uppercase tracking-wider" style={{color: '#0a1128'}}>Badges</span>
            </div>
            <div className="text-5xl font-black text-navy-900" style={{color: '#0a1128'}}>{student.badges.length}</div>
          </div>
        </div>

        {/* Region Map */}
        <RegionMap student={student} onRegionSelect={handleRegionSelect} />

        {/* Log Today Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mb-8 mt-8 border border-white/20 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <Plus className="w-8 h-8" />
            Log Today's Annotations
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {Object.entries(ANNOTATION_TYPES).map(([key, type]) => (
              <div key={key} className="bg-white/5 rounded-xl p-4 border border-white/10">
                <label className="text-white font-semibold text-lg mb-2 block">
                  {type.name}
                  <span className="text-amber-300 ml-2">+{type.xp} XP</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="6"
                  value={todayCounts[key]}
                  onChange={(e) => {
                    const newValue = parseInt(e.target.value) || 0;
                    const currentTotal = Object.entries(todayCounts)
                      .filter(([k]) => k !== key)
                      .reduce((sum, [, v]) => sum + v, 0);
                    const maxAllowed = Math.max(0, 6 - currentTotal);
                    const finalValue = Math.min(newValue, maxAllowed);
                    setTodayCounts({ ...todayCounts, [key]: finalValue });
                  }}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-600/30 to-sky-500/30 rounded-xl p-6 mb-6 border border-sky-400/30">
            <div className="flex justify-between items-center">
              <div className="text-white font-bold text-xl">Total Annotations Today</div>
              <div className={`text-5xl font-black ${totalAnnotations === 6 ? 'text-yellow-300' : totalAnnotations > 6 ? 'text-red-400' : 'text-white'}`}>
                {totalAnnotations} / 6
              </div>
            </div>
            {totalAnnotations === 6 && (
              <div className="text-yellow-300 text-sm mt-2 font-semibold">✓ All annotations logged!</div>
            )}
            {totalAnnotations > 6 && (
              <div className="text-red-400 text-sm mt-2 font-semibold">⚠ Maximum 6 annotations per day exceeded</div>
            )}
          </div>

          <div className="bg-gradient-to-r from-yellow-500/30 to-amber-500/30 rounded-xl p-6 mb-6 border border-yellow-400/30">
            <label className="text-white font-bold text-xl mb-3 block">
              Combo Bonus
            </label>
            <div className="flex gap-3 flex-wrap">
              {COMBO_BONUSES.map((combo) => (
                <button
                  key={combo.count}
                  onClick={() => setComboCount(comboCount === combo.count ? 0 : combo.count)}
                  disabled={typesUsed < combo.count}
                  className={`px-6 py-3 rounded-lg font-bold transition-all ${
                    comboCount === combo.count
                      ? 'bg-yellow-400 text-navy-900 shadow-lg scale-105'
                      : typesUsed < combo.count
                      ? 'bg-white/5 text-white/30 cursor-not-allowed'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                  style={comboCount === combo.count ? {color: '#0a1128'} : {}}
                >
                  {combo.name} <span className={comboCount === combo.count ? 'text-navy-800' : 'text-yellow-300'}>{combo.bonus > 0 ? `+${combo.bonus} XP` : ''}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-500/20 to-amber-500/20 rounded-xl p-6 mb-6 border border-yellow-400/30">
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">Today's Totals</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-white/70 text-sm mb-1">XP Earned</div>
                <div className="text-4xl font-black text-yellow-300">+{todayXP}</div>
              </div>
              <div>
                <div className="text-white/70 text-sm mb-1">Tokens Earned</div>
                <div className="text-4xl font-black text-sky-300">+{todayTokens}</div>
              </div>
              <div>
                <div className="text-white/70 text-sm mb-1">Spaces Moved</div>
                <div className="text-4xl font-black text-blue-300">+{todaySpaces}</div>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogToday}
            disabled={todayXP === 0}
            className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-navy-900 font-black text-2xl py-6 rounded-xl hover:from-yellow-500 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3"
            style={{color: '#0a1128'}}
          >
            <Save className="w-8 h-8" />
            Save Today's Progress
          </button>
        </div>

        {/* Rewards Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <Trophy className="w-8 h-8" />
            Request Rewards
          </h2>
          
          {!showRewardForm ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REWARDS.map(reward => (
                <div
                  key={reward.id}
                  className={`bg-white/5 rounded-xl p-6 border-2 transition-all ${
                    student.token_balance >= reward.cost
                      ? 'border-sky-400/50 hover:bg-white/10 cursor-pointer'
                      : 'border-white/10 opacity-50'
                  }`}
                  onClick={() => {
                    if (student.token_balance >= reward.cost) {
                      setRewardRequest({ rewardId: reward.id, note: '' });
                      setShowRewardForm(true);
                    }
                  }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-white">{reward.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                      reward.tier === 'major' ? 'bg-yellow-500 text-navy-900' :
                      reward.tier === 3 ? 'bg-amber-500 text-navy-900' :
                      reward.tier === 2 ? 'bg-sky-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      Tier {reward.tier}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-2xl font-black text-sky-300">{reward.cost} tokens</div>
                    <div className="text-sky-200 text-sm">{reward.limit}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white/5 rounded-xl p-6 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-4">
                {REWARDS.find(r => r.id === rewardRequest.rewardId)?.name}
              </h3>
              <label className="text-white font-semibold mb-2 block">
                For which assignment or quiz?
              </label>
              <textarea
                value={rewardRequest.note}
                onChange={(e) => setRewardRequest({ ...rewardRequest, note: e.target.value })}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-400 mb-4"
                rows="3"
                placeholder="Example: Chapter 5 homework, Quiz 3, etc."
              />
              <div className="flex gap-3">
                <button
                  onClick={handleRequestReward}
                  className="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-lg py-3 rounded-lg hover:from-sky-600 hover:to-blue-700 transition-all"
                >
                  Submit Request
                </button>
                <button
                  onClick={() => {
                    setShowRewardForm(false);
                    setRewardRequest({ rewardId: null, note: '' });
                  }}
                  className="px-6 bg-white/10 text-white font-bold text-lg py-3 rounded-lg hover:bg-white/20 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Badges Display */}
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 mt-8 border border-white/20 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <Award className="w-8 h-8" />
            Your Badges
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {BADGES.map(badge => {
              const earned = student.badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl p-4 text-center transition-all ${
                    earned
                      ? 'bg-gradient-to-br from-yellow-400 to-amber-500 shadow-xl'
                      : 'bg-white/5 border border-white/10'
                  }`}
                >
                  <Award className={`w-12 h-12 mx-auto mb-2 ${earned ? 'text-navy-900' : 'text-white/30'}`} style={earned ? {color: '#0a1128'} : {}} />
                  <div className={`font-bold text-sm ${earned ? 'text-navy-900' : 'text-white/50'}`} style={earned ? {color: '#0a1128'} : {}}>
                    {badge.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== TEACHER DASHBOARD ==========

const TeacherDashboard = () => {
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [selectedTab, setSelectedTab] = useState('roster');
  const [bulkXP, setBulkXP] = useState({});
  const [rewardRequests] = useState([
    { id: 1, studentId: 2, studentName: 'Jordan Lee', rewardName: 'Quiz Redo', cost: 10, note: 'Chapter 4 Quiz', status: 'pending', date: '2026-01-27' },
    { id: 2, studentId: 4, studentName: 'Taylor Rodriguez', rewardName: 'Homework Pass', cost: 5, note: 'Friday\'s assignment', status: 'pending', date: '2026-01-26' }
  ]);

  const handleBulkSave = () => {
    const updated = students.map(student => {
      const addedXP = bulkXP[student.id] || 0;
      if (addedXP > 0) {
        const newXP = student.xp_total + addedXP;
        const newTokens = student.token_balance + Math.floor(addedXP / CONFIG.TOKEN_RATE);
        const newPosition = student.position + Math.floor(addedXP / CONFIG.MOVEMENT_RATE);
        return { ...student, xp_total: newXP, token_balance: newTokens, position: newPosition };
      }
      return student;
    });
    setStudents(updated);
    setBulkXP({});
    alert('XP updated for all students!');
  };

  const handleRewardAction = (requestId, action) => {
    const request = rewardRequests.find(r => r.id === requestId);
    if (action === 'approve') {
      const student = students.find(s => s.id === request.studentId);
      if (student && student.token_balance >= request.cost) {
        const updated = students.map(s => 
          s.id === request.studentId 
            ? { ...s, token_balance: s.token_balance - request.cost }
            : s
        );
        setStudents(updated);
        alert(`Approved ${request.rewardName} for ${request.studentName}. ${request.cost} tokens deducted.`);
      }
    } else {
      alert(`Denied ${request.rewardName} for ${request.studentName}.`);
    }
  };

  const handleAwardBadge = (studentId, badgeId) => {
    const updated = students.map(s => 
      s.id === studentId && !s.badges.includes(badgeId)
        ? { ...s, badges: [...s.badges, badgeId] }
        : s
    );
    setStudents(updated);
    const student = students.find(s => s.id === studentId);
    const badge = BADGES.find(b => b.id === badgeId);
    alert(`Awarded "${badge.name}" to ${student.name}!`);
  };

  const exportData = () => {
    const csv = [
      ['Name', 'Total XP', 'Tokens', 'Region', 'Position', 'Badges'],
      ...students.map(s => [
        s.name,
        s.xp_total,
        s.token_balance,
        getRegionInfo(s.region_id).name,
        s.position,
        s.badges.length
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'annotation-quest-data.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-blue-900 to-navy-900" style={{background: 'linear-gradient(to bottom right, #0a1128, #1e3a8a, #0f172a)'}}>
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-400 mb-2 tracking-tight">
              Teacher Dashboard
            </h1>
            <p className="text-sky-200 text-xl">Class Management & Rewards</p>
          </div>
          <button
            onClick={exportData}
            className="bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:from-sky-600 hover:to-blue-700 transition-all shadow-xl flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Export CSV
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          {['roster', 'bulk-xp', 'rewards', 'badges'].map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 rounded-xl font-bold text-lg transition-all ${
                selectedTab === tab
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-navy-900 shadow-xl'
                  : 'bg-white/10 text-white/70 hover:bg-white/20'
              }`}
              style={selectedTab === tab ? {color: '#0a1128'} : {}}
            >
              {tab.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>

        {/* Roster View */}
        {selectedTab === 'roster' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Student Roster</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left text-yellow-300 font-bold py-4 px-4">Name</th>
                    <th className="text-center text-yellow-300 font-bold py-4 px-4">XP</th>
                    <th className="text-center text-yellow-300 font-bold py-4 px-4">Tokens</th>
                    <th className="text-left text-yellow-300 font-bold py-4 px-4">Region</th>
                    <th className="text-center text-yellow-300 font-bold py-4 px-4">Position</th>
                    <th className="text-center text-yellow-300 font-bold py-4 px-4">Badges</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => {
                    const region = getRegionInfo(student.region_id);
                    return (
                      <tr key={student.id} className="border-b border-white/10 hover:bg-white/5">
                        <td className="py-4 px-4 text-white font-semibold text-lg">{student.name}</td>
                        <td className="py-4 px-4 text-center text-yellow-300 font-bold text-xl">{student.xp_total}</td>
                        <td className="py-4 px-4 text-center text-sky-300 font-bold text-xl">{student.token_balance}</td>
                        <td className="py-4 px-4 text-white">{region.name}</td>
                        <td className="py-4 px-4 text-center text-blue-300 font-bold">{student.position}/{region.spaces}</td>
                        <td className="py-4 px-4 text-center text-amber-300 font-bold">{student.badges.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bulk XP */}
        {selectedTab === 'bulk-xp' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Quick Add XP</h2>
            <div className="space-y-4 mb-6">
              {students.map(student => (
                <div key={student.id} className="flex items-center gap-4 bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex-1 text-white font-semibold text-lg">{student.name}</div>
                  <div className="text-yellow-300 font-bold">Current: {student.xp_total} XP</div>
                  <input
                    type="number"
                    min="0"
                    placeholder="Add XP"
                    value={bulkXP[student.id] || ''}
                    onChange={(e) => setBulkXP({ ...bulkXP, [student.id]: parseInt(e.target.value) || 0 })}
                    className="w-32 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white text-xl font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleBulkSave}
              className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 text-navy-900 font-black text-2xl py-6 rounded-xl hover:from-yellow-500 hover:to-amber-600 transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3"
              style={{color: '#0a1128'}}
            >
              <Save className="w-8 h-8" />
              Save All XP Changes
            </button>
          </div>
        )}

        {/* Reward Queue */}
        {selectedTab === 'rewards' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Reward Requests</h2>
            <div className="space-y-4">
              {rewardRequests.filter(r => r.status === 'pending').map(request => (
                <div key={request.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{request.studentName}</h3>
                      <div className="text-yellow-300 font-semibold text-lg">{request.rewardName}</div>
                      <div className="text-white/70 text-sm mt-2">For: {request.note}</div>
                      <div className="text-white/50 text-sm mt-1">Requested: {request.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sky-300 font-black text-3xl">{request.cost}</div>
                      <div className="text-white/70 text-sm">tokens</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleRewardAction(request.id, 'approve')}
                      className="flex-1 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold py-3 rounded-lg hover:from-sky-600 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve & Deduct
                    </button>
                    <button
                      onClick={() => handleRewardAction(request.id, 'deny')}
                      className="flex-1 bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold py-3 rounded-lg hover:from-red-600 hover:to-rose-700 transition-all flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      Deny
                    </button>
                  </div>
                </div>
              ))}
              {rewardRequests.filter(r => r.status === 'pending').length === 0 && (
                <div className="text-center text-white/50 py-12">
                  <Clock className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl">No pending reward requests</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Badge Awarding */}
        {selectedTab === 'badges' && (
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Award Badges</h2>
            <div className="space-y-6">
              {students.map(student => (
                <div key={student.id} className="bg-white/5 rounded-xl p-6 border border-white/10">
                  <h3 className="text-2xl font-bold text-white mb-4">{student.name}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {BADGES.map(badge => {
                      const earned = student.badges.includes(badge.id);
                      return (
                        <button
                          key={badge.id}
                          onClick={() => !earned && handleAwardBadge(student.id, badge.id)}
                          disabled={earned}
                          className={`p-4 rounded-lg text-center transition-all ${
                            earned
                              ? 'bg-gradient-to-br from-yellow-400 to-amber-500 cursor-not-allowed'
                              : 'bg-white/10 hover:bg-white/20 cursor-pointer border-2 border-dashed border-white/30 hover:border-yellow-400'
                          }`}
                        >
                          <Award className={`w-8 h-8 mx-auto mb-2 ${earned ? 'text-navy-900' : 'text-white/50'}`} style={earned ? {color: '#0a1128'} : {}} />
                          <div className={`font-bold text-xs ${earned ? 'text-navy-900' : 'text-white/70'}`} style={earned ? {color: '#0a1128'} : {}}>
                            {badge.name}
                          </div>
                          {earned && <div className="text-navy-800 text-xs mt-1" style={{color: '#1e3a8a'}}>Earned</div>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ========== MAIN APP ==========

export default function App() {
  const [userType, setUserType] = useState(null);

  if (!userType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-950 via-blue-900 to-sky-800 flex items-center justify-center" style={{background: 'linear-gradient(to bottom right, #0a1128, #1e3a8a, #0369a1)'}}>
        <div className="text-center">
          <h1 className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-300 mb-4 tracking-tight animate-pulse">
            Annotation Quest
          </h1>
          <p className="text-2xl text-sky-200 mb-12 font-semibold">Level up through annotations</p>
          <div className="flex gap-6">
            <button
              onClick={() => setUserType('student')}
              className="bg-gradient-to-br from-yellow-400 to-amber-500 text-navy-900 font-black text-2xl px-12 py-8 rounded-2xl hover:from-yellow-500 hover:to-amber-600 transition-all shadow-2xl hover:shadow-yellow-500/50 hover:scale-105"
              style={{color: '#0a1128'}}
            >
              I'm a Student
            </button>
            <button
              onClick={() => setUserType('teacher')}
              className="bg-gradient-to-br from-sky-400 to-blue-600 text-white font-black text-2xl px-12 py-8 rounded-2xl hover:from-sky-500 hover:to-blue-700 transition-all shadow-2xl hover:shadow-sky-500/50 hover:scale-105"
            >
              I'm a Teacher
            </button>
          </div>
        </div>
      </div>
    );
  }

  return userType === 'student' ? <StudentDashboard /> : <TeacherDashboard />;
}
