import { useAssetProgress } from '../state/assetProgress';

export function areModelsReady({ active, errors, loaded, total }) {
  // THREE registers at least one load item per model. The empty manager and
  // errors must never count as finished decodes.
  return total >= 2 && loaded >= total && !active && errors === 0;
}

export default function useAssetGate(enabled) {
  const assets = useAssetProgress();
  return {
    ready: !enabled || areModelsReady(assets),
    failed: enabled && assets.errors > 0,
  };
}
