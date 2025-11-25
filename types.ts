export type BlockType = 'academic' | 'break' | 'travel' | 'info' | 'reward' | 'device-free';

export interface ScheduleBlock {
  id: string; // Generated dynamically
  start: [number, number]; // [Hour, Minute]
  end: [number, number];   // [Hour, Minute]
  title: string;
  type: BlockType;
  icon: string; // Emoji
  html?: string; // Description HTML content
  kickoff?: string; // Text to speak when starting
}

export interface DayData {
  [key: number]: Omit<ScheduleBlock, 'id'>[];
}

export interface TaskCompletionState {
  [key: string]: boolean;
}