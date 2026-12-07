import { useEffect, useMemo, useRef } from 'react';
import {
  HERO_EVENTS,
  HERO_STATES,
  dispatchHero,
  isIntroSequence,
  isNavbarLanded,
  isScrollLocked,
  useHeroState,
} from '../state/heroMachine';
import useAssetGate, { areModelsReady } from './useAssetGate';
import usePrefersReducedMotion from './usePrefersReducedMotion';
import useScrollLock from './useScrollLock';
import { useDeviceTier } from '../state/deviceTier';
import { projectIdFromHash } from '../data/projects';
import { SKILLS_HASH } from '../data/skills';
import { getAssetProgress, publishAssetProgress } from '../state/assetProgress';

/** The collapse into the navbar, in seconds. */
export const MORPH_DURATION = 0.72;

/**
 * Maximum time the handwriting, its hold and the navbar morph can lock
 * scrolling. This only releases a stalled entrance. Normal transitions use
 * the model loader and GSAP completion callbacks.
 */
const LOCK_CEILING_MS = 6000;

/**
 * `?intro=stall` suppresses the writing's completion dispatch, so the sequence
 * hangs at step 1 exactly as it would if the timeline's onComplete never
 * fired. It exists to make LOCK_CEILING_MS testable without editing source —
 * the failsafe is the one path here that must never be taken on trust.
 */
function stallOverride() {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('intro') === 'stall';
}

/**
 * A link straight into a project — or to the skills reference, the voyage's
 * other kind of rest position — should land there, not on the intro.
 */
function arrivedDeepLinked() {
  if (typeof window === 'undefined') return false;
  const { hash } = window.location;
  return Boolean(projectIdFromHash(hash)) || hash === '#projects' || hash === SKILLS_HASH;
}

export default function useIntroSequence() {
  const state = useHeroState();
  const reducedMotion = usePrefersReducedMotion();
  const has3D = useDeviceTier() !== 'low';
  const { ready, failed } = useAssetGate(has3D);
  const current3D = useRef(has3D);

  useEffect(() => {
    current3D.current = has3D;
  }, [has3D]);

  const stalled = useMemo(stallOverride, []);
  const deepLinked = useMemo(arrivedDeepLinked, []);

  const locked = isScrollLocked(state);
  useScrollLock(locked);

  useEffect(() => {
    dispatchHero(reducedMotion || deepLinked ? HERO_EVENTS.SKIP : HERO_EVENTS.START_INTRO);
  }, [reducedMotion, deepLinked]);

  useEffect(() => {
    if (failed) publishAssetProgress({ unavailable: true });
  }, [failed]);

  // The bounded lock. Armed when the lock engages, cleared the moment the
  // sequence finishes by any route.
  useEffect(() => {
    if (!locked) return undefined;
    const id = setTimeout(() => {
      if (current3D.current && !areModelsReady(getAssetProgress())) {
        publishAssetProgress({ unavailable: true });
      }
      dispatchHero(HERO_EVENTS.FAILSAFE);
    }, LOCK_CEILING_MS);
    return () => clearTimeout(id);
  }, [locked]);

  // Escape skips, at every stage of the entrance. Bound while the sequence is
  // running and removed after, so it can never shadow the detail panel's own
  // Escape handler.
  useEffect(() => {
    if (!isIntroSequence(state)) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      dispatchHero(HERO_EVENTS.SKIP);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state]);

  // Publish the machine's state on <html>. It costs one attribute write per
  // transition and buys three things: CSS can key off the entrance without
  // prop-drilling, anything debugging a stuck entrance can read the stage
  // straight from the elements panel, and a browser test can timestamp the
  // stages with a MutationObserver instead of the site having to grow a
  // test-only global.
  useEffect(() => {
    document.documentElement.dataset.heroState = state;
    return () => {
      delete document.documentElement.dataset.heroState;
    };
  }, [state]);

  // On the no-WebGL tier there is no character to wait for, so step 4 has
  // nothing to report. Close it here rather than letting the failsafe do it
  // three seconds later — this is a known-empty stage, not a failure.
  useEffect(() => {
    if (state === HERO_STATES.CHARACTER_ENTERING && !has3D) {
      dispatchHero(HERO_EVENTS.CHARACTER_SETTLED);
    }
  }, [state, has3D]);

  return {
    state,
    reducedMotion,
    writing: state === HERO_STATES.INTRO_LOCKED,
    readyToMorph: state === HERO_STATES.INTRO_WAITING && ready,
    morphing: state === HERO_STATES.NAVBAR_MORPHING,
    landed: isNavbarLanded(state),
    stalled,
  };
}
