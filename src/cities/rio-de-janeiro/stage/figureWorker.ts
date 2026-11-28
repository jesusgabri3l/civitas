// Cuts the figure off the main thread (~1 s of pure math on a desktop, many seconds on a phone): `splitFigure` in, its parts out.
import { splitFigure, type FigureCuts, type FigureSource } from './christFigure';

self.onmessage = ({ data }: MessageEvent<{ source: FigureSource; cuts: FigureCuts }>) => {
  self.postMessage(splitFigure(data.source, data.cuts));
};
