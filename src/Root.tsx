import { Composition } from 'remotion';
import { makeVideo } from './makeVideo';
import { FPS } from './theme';
import { SCRIPT as EP01 } from './videos/ep01/script';
import { SCENES as EP01_SCENES } from './videos/ep01/Scenes';
import ep01Durations from './videos/ep01/durations.json';

const CREDIT = 'VOICEVOX:青山龍星';
const ep01 = makeVideo('ep01', EP01, EP01_SCENES, ep01Durations, { credit: CREDIT });

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ep01" component={ep01.Video} durationInFrames={ep01.frames} fps={FPS} width={1920} height={1080} />
  </>
);
