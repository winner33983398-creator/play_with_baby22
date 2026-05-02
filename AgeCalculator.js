/**
 * Utility to calculate age in weeks from a birthdate.
 */
export class AgeCalculator {
  static calculateWeeks(birthDateString) {
    if (!birthDateString) return 0;
    
    const birthDate = new Date(birthDateString);
    const today = new Date();
    
    // Calculate difference in milliseconds
    const diffTime = Math.abs(today - birthDate);
    
    // Convert to weeks
    // 1 week = 7 * 24 * 60 * 60 * 1000 ms
    const weeks = Math.floor(diffTime / (7 * 24 * 60 * 60 * 1000));
    
    return weeks;
  }

  static getLifestyleStatus(lastFeedingTime, currentHour) {
    let status = 'normal';

    if (lastFeedingTime) {
      const [h, m] = lastFeedingTime.split(':').map(Number);
      const lastFeed = new Date();
      lastFeed.setHours(h, m, 0);
      const now = new Date();
      const diffMin = (Math.abs(now - lastFeed)) / (1000 * 60);
      
      if (diffMin < 60) {
        status = 'postFeeding';
      }
    }

    if (currentHour >= 20 || currentHour < 7) {
      status = 'preSleep';
    } else if (status === 'normal' && currentHour >= 10 && currentHour <= 17) {
      status = 'active';
    }

    return status;
  }
}
