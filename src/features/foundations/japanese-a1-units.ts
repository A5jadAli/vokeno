import {
  japaneseA1Checkpoint1,
  japaneseA1Checkpoint2,
  japaneseA1Checkpoint3,
  japaneseA1Checkpoint4,
  japaneseA1PracticeTest,
} from './japanese-a1-checkpoints';
import { japaneseA1Units1to2 } from './japanese-a1-units-1-2';
import { japaneseA1Units3to5 } from './japanese-a1-units-3-5';
import { japaneseA1Units6to7 } from './japanese-a1-units-6-7';
import { japaneseA1Units8to10 } from './japanese-a1-units-8-10';
import { japaneseA1Units11to13 } from './japanese-a1-units-11-13';
import { japaneseA1Units14to15 } from './japanese-a1-units-14-15';
import { japaneseA1Units16to18 } from './japanese-a1-units-16-18';
import { japaneseA1Units19to20 } from './japanese-a1-units-19-20';
import { japaneseA1Units21to22 } from './japanese-a1-units-21-22';
import { japaneseA1Units23to24 } from './japanese-a1-units-23-24';

/** Japanese A1 in order (docs/japanese-a1-curriculum-plan.md): a checkpoint after every five units. */
export const japaneseA1Units = [
  ...japaneseA1Units1to2,
  ...japaneseA1Units3to5,
  ...japaneseA1Checkpoint1,
  ...japaneseA1Units6to7,
  ...japaneseA1Units8to10,
  ...japaneseA1Checkpoint2,
  ...japaneseA1Units11to13,
  ...japaneseA1Units14to15,
  ...japaneseA1Checkpoint3,
  ...japaneseA1Units16to18,
  ...japaneseA1Units19to20,
  ...japaneseA1Checkpoint4,
  ...japaneseA1Units21to22,
  ...japaneseA1Units23to24,
  ...japaneseA1PracticeTest,
];
