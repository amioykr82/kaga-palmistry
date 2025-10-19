export interface Point {
  x: number;
  y: number;
}

export interface PalmLine {
  id: string;
  name: string;
  description: string;
  points: Point[];
  color: string;
  strokeWidth: number;
}

export interface ChatMessage {
  sender: 'user' | 'kaga';
  text: string;
}

export interface Predictions {
  today: string;
  tomorrow: string;
  weekly: string;
  monthly: string;
}