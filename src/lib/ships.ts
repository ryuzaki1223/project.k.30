
import { PlayerIcon1 } from '@/components/icons/player/PlayerIcon1';
import { PlayerIcon2 } from '@/components/icons/player/PlayerIcon2';
import { PlayerIcon3 } from '@/components/icons/player/PlayerIcon3';
import { PlayerIcon4 } from '@/components/icons/player/PlayerIcon4';
import type { PlayerShip } from '@/types';

export const availableShips: PlayerShip[] = [
  { id: 'stinger', name: 'Stinger', component: PlayerIcon1 },
  { id: 'interceptor', name: 'Interceptor', component: PlayerIcon2 },
  { id: 'crusader', name: 'Crusader', component: PlayerIcon3 },
  { id: 'wasp', name: 'Wasp', component: PlayerIcon4 },
];
