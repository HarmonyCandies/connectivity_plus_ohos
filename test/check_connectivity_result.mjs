/**
 * Maps a HarmonyOS default-net lookup to the connectivity_plus MethodChannel
 * "check" payload. Official Android/iOS implementations return 'none' when
 * offline. Keep in sync with mapCheckConnectivityResult() in
 * ohos/src/main/ets/components/plugin/ConnectivityPlusOhosPlugin.ets.
 */

export const CONNECTIVITY_NONE = 'none';

/** @ohos.net.connection BusinessError when there is no default net. */
export const NO_DEFAULT_NET_ERROR_CODE = 2100002;

/**
 * @typedef {object} CheckOutcome
 * @property {object} [error] Thrown BusinessError or any getDefaultNet failure.
 * @property {boolean} [hasDefaultNet] false when no usable default network.
 * @property {number} [netId] NetHandle.netId; 0 means no usable network.
 * @property {string} [bearerType] wifi | mobile | ethernet | none
 */

/**
 * @param {CheckOutcome | null | undefined} outcome
 * @returns {string} MethodChannel "check" string
 */
export function mapCheckConnectivityResult(outcome) {
  if (outcome == null || outcome.error != null) {
    return CONNECTIVITY_NONE;
  }
  if (outcome.hasDefaultNet === false) {
    return CONNECTIVITY_NONE;
  }
  if (outcome.netId === 0) {
    return CONNECTIVITY_NONE;
  }
  if (outcome.bearerType == null || outcome.bearerType === '') {
    return CONNECTIVITY_NONE;
  }
  return outcome.bearerType;
}
