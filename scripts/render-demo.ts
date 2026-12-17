/**
 * Render the Saathi Adaptics demo video.
 * Usage: tsx scripts/render-demo.ts [--lambda]
 */

import { renderMedia, lambda } from '@remotion/renderer';
import { DemoVideo, WIDTH, HEIGHT, FPS, DURATION } from '../src/remotion/DemoVideo';

const OUTPUT = process.argv.includes('--lambda')
  ? undefined
  : 'out/demo-video.mp4';

const main = async () => {
  await renderMedia({
    composition: 'DemoVideo',
    component: DemoVideo,
    serveUrl: process.env.REMOTION_SERVE_URL,
    codec: 'h264',
    fps: FPS,
    width: WIDTH,
    height: HEIGHT,
    durationInFrames: DURATION * FPS,
    output: OUTPUT ?? 'out/demo-video.mp4',
    imageFormat: 'jpeg',
    jpegQuality: 90,
  });

  if (process.argv.includes('--lambda')) {
    console.log('Lambda render triggered via @remotion/lambda');
  } else {
    console.log(`Render complete: ${OUTPUT}`);
  }
};

main().catch(err => {
  console.error(err);
  process.exit(1);
});
