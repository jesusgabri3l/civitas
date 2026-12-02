import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type { DestinationId } from '../cities';
import { $appState, stageOf, type AppState } from '../state/appStore';
import { resetStoryProgress, setStoryProgress } from '../state/storyStore';
import { loadStoryHtml, storySections } from './storyContent';

/**
 * The scroll story of a city. The document scrolls only on a city page that has chapters; the canvas stays fixed.
 * Chapters are `<section data-story>` prerendered in the city's page (deep link) or fetched from it (SPA navigation).
 * GSAP ScrollTrigger turns the scroll into `$story`; the engine forwards it to the stage.
 */
/** Where a chapter starts playing: its top at this height of the viewport (the text is coming into view). */
const ENTER = '80%';

/** A long chapter on a wide screen plays from its body entering (top at 92%) until its bottom is at 25%; any other chapter uses the section window. */
const LONG_ENTER = 0.92;
const LONG_LEAVE = 0.25;
const isWide = () => window.matchMedia('(min-width: 48.01rem) and (min-aspect-ratio: 1/1)').matches;
function longWindow(section: HTMLElement) {
  const body = section.querySelector<HTMLElement>('.monument-chapter__body');
  if (!body || !section.classList.contains('monument-chapter--long')) return {};
  const top = () => body.getBoundingClientRect().top + window.scrollY;
  return {
    start: () => (isWide() ? top() - window.innerHeight * LONG_ENTER : `top ${ENTER}`),
    end: () => (isWide() ? top() + body.offsetHeight - window.innerHeight * LONG_LEAVE : 'top top'),
  };
}

export function startStoryScroll(): () => void {
  const root = document.querySelector<HTMLElement>('[data-story-root]');
  const main = document.querySelector<HTMLElement>('.the-stage');
  if (!root || !main) return () => {};

  const html = document.documentElement;
  let triggers: ScrollTriggerType[] = [];
  let building = 0;
  const previousRestoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';

  const mountedCity = () => (root.dataset.storyCity as DestinationId | undefined) ?? null;
  const lockScroll = () => (html.dataset.scroll = 'locked');
  const unlockScroll = () => (html.dataset.scroll = 'free');
  // Hidden means out of reach too: `inert` takes it out of clicks, hover, focus and text selection while it fades out or waits.
  const hideStory = () => {
    delete root!.dataset.visible;
    root!.inert = true;
  };
  const showStory = () => {
    root!.dataset.visible = '';
    root!.inert = false;
  };
  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  let mounting = 0;

  function killTriggers() {
    building++;
    triggers.forEach((trigger) => trigger.kill());
    triggers = [];
  }

  function unmount() {
    mounting++;
    killTriggers();
    root!.replaceChildren();
    delete root!.dataset.storyCity;
  }

  async function mount(city: DestinationId) {
    unmount();
    const run = ++mounting;
    try {
      const html = await loadStoryHtml(city);
      // A newer mount or an unmount came in while the story loaded.
      if (run !== mounting) return;
      root!.innerHTML = html;
      root!.dataset.storyCity = city;
    } catch (error) {
      console.error(`Could not load the story of "${city}".`, error);
    }
  }

  async function buildTriggers() {
    const run = ++building;
    const sections = storySections(root!);
    if (sections.length === 0) return;
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
    if (run !== building) return;
    gsap.registerPlugin(ScrollTrigger);
    // A chapter plays while its text comes into view (its top from ENTER of the viewport up to the top) and ends in place: what
    // the visitor reads is what the maquette shows. A long chapter (`pace`, wide screens) plays while its text body crosses the screen, so its text keeps moving at the normal speed. Past that point it holds its final state until the next chapter comes in.
    // The prologue is on screen from the start, so it has no trigger: it is the state before chapter 1 comes in.
    triggers = sections.slice(1).map((section, offset) => {
      const index = offset + 1;
      return ScrollTrigger.create({
        trigger: section,
        start: `top ${ENTER}`,
        end: 'top top',
        ...longWindow(section),
        onUpdate: (self) => self.isActive && setStoryProgress(index, self.progress),
        onLeave: () => setStoryProgress(index, 1),
        onLeaveBack: () => setStoryProgress(index - 1, 1),
      });
    });
    ScrollTrigger.refresh();
    syncToScroll();
  }

  /** On a reload or a jump mid-story: the chapter whose start is behind the scroll, at its progress. */
  function syncToScroll() {
    for (let i = triggers.length - 1; i >= 0; i--) {
      if (window.scrollY >= triggers[i].start) return setStoryProgress(i + 1, triggers[i].progress);
    }
    setStoryProgress(0, 1);
  }

  /** The trip started: lock the scroll, dress the page for the city it goes to and get its chapters ready (hidden). */
  async function onTravelling(target: ReturnType<typeof stageOf>) {
    lockScroll();
    hideStory(); // fades out for the whole trip, back to the globe or not: it only fades in once settled
    if (target === 'globe') return; // the city keeps its dress while its page fades out; onSettled takes it off
    main!.dataset.city = target;
    if (mountedCity() === target) return;
    scrollToTop();
    resetStoryProgress();
    await mount(target);
  }

  async function onSettled(state: AppState) {
    const target = stageOf(state);
    if (target === 'globe') {
      hideStory();
      unmount();
      delete main!.dataset.city;
      lockScroll();
      scrollToTop();
      resetStoryProgress();
      return;
    }
    main!.dataset.city = target;
    if (mountedCity() !== target) await mount(target);
    if (stageOf($appState.get()) !== target || $appState.get().kind === 'transitioning') return; // the user moved on while it loaded
    if (storySections(root!).length === 0) return lockScroll();
    showStory();
    unlockScroll();
    if (triggers.length === 0) await buildTriggers();
    else triggers[0].refresh();
  }

  const stop = $appState.subscribe((state) => {
    if (state.kind === 'transitioning') void onTravelling(stageOf(state));
    else void onSettled(state);
  });

  return () => {
    stop();
    killTriggers();
    history.scrollRestoration = previousRestoration;
  };
}
