import { playDatabase } from './PlayDatabase.js';

export class CurationEngine {
  constructor(weeks, lifestyleStatus, conditions) {
    this.weeks = weeks;
    this.lifestyleStatus = lifestyleStatus;
    this.conditions = conditions;
    this.usedPlaysKey = 'hwi_used_plays';
    this.usedPlays = this.loadUsedPlays();
  }

  loadUsedPlays() {
    const data = localStorage.getItem(this.usedPlaysKey);
    if (!data) return [];
    
    try {
      const parsed = JSON.parse(data);
      // Filter out plays older than 7 days
      const now = Date.now();
      const oneWeek = 7 * 24 * 60 * 60 * 1000;
      return parsed.filter(item => (now - item.timestamp) < oneWeek);
    } catch (e) {
      return [];
    }
  }

  saveUsedPlay(playId) {
    const now = Date.now();
    // Update or add the play with a new timestamp
    this.usedPlays = this.usedPlays.filter(p => p.id !== playId);
    this.usedPlays.push({ id: playId, timestamp: now });
    localStorage.setItem(this.usedPlaysKey, JSON.stringify(this.usedPlays));
  }

  getCuration() {
    // Categories required for the 4-play timeline
    const slots = [
      { timing: 'morning', category: 'gross_motor' },
      { timing: 'day', category: 'static_cognitive' },
      { timing: 'afternoon', category: 'fine_motor_sensory' },
      { timing: 'evening', category: 'attachment_stability' }
    ];

    const curation = slots.map(slot => {
      const candidates = this.filterPlays(slot.category);
      // Prefer unused plays
      const unusedCandidates = candidates.filter(p => !this.usedPlays.some(up => up.id === p.id));
      
      const pool = unusedCandidates.length > 0 ? unusedCandidates : candidates;
      const selected = pool.length > 0 
        ? pool[Math.floor(Math.random() * pool.length)]
        : this.getFallback(slot.category);
      
      if (selected) {
        this.saveUsedPlay(selected.id);
      }

      return {
        ...slot,
        play: selected
      };
    });

    return curation;
  }

  filterPlays(category) {
    return playDatabase.filter(play => {
      // 1. Age matching (allowing +/- 1 week range)
      const ageMatch = play.targetAgeWeeks.includes(this.weeks) || 
                       play.targetAgeWeeks.includes(this.weeks - 1) || 
                       play.targetAgeWeeks.includes(this.weeks + 1);
      if (!ageMatch) return false;

      // 2. Category matching
      if (play.category !== category) return false;

      // 3. Condition/Timing constraints
      if (this.lifestyleStatus === 'postFeeding' && play.isTummyTime) return false;
      
      const isAvoided = play.avoidConditions.some(c => this.conditions.includes(c));
      if (isAvoided) return false;

      return true;
    });
  }

  getFallback(category) {
    // If no age match, find closest age match in same category
    const sameCategory = playDatabase.filter(p => p.category === category);
    return sameCategory.sort((a, b) => {
      const aDiff = Math.min(...a.targetAgeWeeks.map(w => Math.abs(w - this.weeks)));
      const bDiff = Math.min(...b.targetAgeWeeks.map(w => Math.abs(w - this.weeks)));
      return aDiff - bDiff;
    })[0];
  }

  regenerateSlot(category, currentId) {
    const candidates = this.filterPlays(category).filter(p => p.id !== currentId);
    const unusedCandidates = candidates.filter(p => !this.usedPlays.some(up => up.id === p.id));
    
    const pool = unusedCandidates.length > 0 ? unusedCandidates : candidates;
    
    if (pool.length > 0) {
      const selected = pool[Math.floor(Math.random() * pool.length)];
      this.saveUsedPlay(selected.id);
      return selected;
    }
    return null;
  }
}
