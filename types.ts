export interface Point {
  x: number;
  y: number;
}

export interface WormState {
  segments: Point[];
  velocity: number;
  isChaos: boolean;
}