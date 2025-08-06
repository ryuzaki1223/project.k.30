export interface GameObject {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Enemy extends GameObject {
    type: 'asteroid' | 'boss';
    health?: number;
    maxHealth?: number;
    vx?: number;
}

export interface PowerUp extends GameObject {
  type: 'health' | 'shield';
}

export interface PlayerShip {
  id: string;
  name: string;
  component: React.FC;
}
