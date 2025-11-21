import { Assessment, TimelineSegment } from '../types';

// Helper to generate random segments
const generateSegments = (duration: number, isCheat: boolean): TimelineSegment[] => {
  const segments: TimelineSegment[] = [];
  let currentTime = 0;
  let count = 1;

  while (currentTime < duration - 2) {
    // Prep/Rest phase
    segments.push({
      id: `seg-${currentTime}`,
      startTime: parseFloat(currentTime.toFixed(1)),
      endTime: parseFloat((currentTime + 1.5).toFixed(1)),
      type: 'REST',
      label: 'Prep',
      confidence: 0.99
    });
    currentTime += 1.5;

    // Action phase
    const actionDuration = 2 + Math.random();
    const isBadRep = isCheat && Math.random() > 0.5;
    
    segments.push({
      id: `seg-${currentTime}`,
      startTime: parseFloat(currentTime.toFixed(1)),
      endTime: parseFloat((currentTime + actionDuration).toFixed(1)),
      type: isBadRep ? 'CHEAT' : 'REP',
      label: isBadRep ? 'Form Error' : `Rep ${count}`,
      confidence: isBadRep ? 0.85 : 0.95
    });
    
    if (!isBadRep) count++;
    currentTime += actionDuration;
  }
  return segments;
};

// Simulates a heavy AI processing task
export const processVideoAssessment = (file: File): Promise<Assessment> => {
  return new Promise((resolve) => {
    const isCheat = Math.random() > 0.7; // 30% chance of cheat detection for demo
    const totalDuration = 15 + Math.random() * 15; // 15-30 seconds video
    
    setTimeout(() => {
      resolve({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        type: 'SPRINT',
        status: 'COMPLETED',
        thumbnailUrl: URL.createObjectURL(file),
        score: Math.floor(Math.random() * (1000 - 700) + 700),
        reps: Math.floor(totalDuration / 4),
        speed: parseFloat((Math.random() * (10 - 6) + 6).toFixed(2)),
        cheatDetected: isCheat,
        cheatConfidence: isCheat ? parseFloat((Math.random() * (0.99 - 0.8) + 0.8).toFixed(2)) : 0,
        issues: isCheat ? ['Incomplete extension detected', 'False start detected'] : [],
        segments: generateSegments(totalDuration, isCheat)
      });
    }, 4000); // 4s delay to simulate realistic AI processing
  });
};