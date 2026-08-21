import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONNECTIVITY_NONE,
  NO_DEFAULT_NET_ERROR_CODE,
  mapCheckConnectivityResult,
} from './check_connectivity_result.mjs';

describe('mapCheckConnectivityResult', () => {
  it('maps BusinessError 2100002 (no default net) to none', () => {
    assert.equal(
      mapCheckConnectivityResult({
        error: { code: NO_DEFAULT_NET_ERROR_CODE, message: 'Failed to connect to the service.' },
      }),
      CONNECTIVITY_NONE,
    );
  });

  it('maps any getDefaultNet failure to none so MethodResult always completes', () => {
    assert.equal(
      mapCheckConnectivityResult({ error: { code: 2100003, message: 'System internal error.' } }),
      CONNECTIVITY_NONE,
    );
    assert.equal(
      mapCheckConnectivityResult({ error: { code: 201, message: 'Permission denied.' } }),
      CONNECTIVITY_NONE,
    );
    assert.equal(
      mapCheckConnectivityResult({ error: { code: 2100001, message: 'Invalid parameter value' } }),
      CONNECTIVITY_NONE,
    );
    assert.equal(mapCheckConnectivityResult({ error: new Error('getDefaultNet failed') }), CONNECTIVITY_NONE);
  });

  it('maps no-net handles to none', () => {
    assert.equal(mapCheckConnectivityResult(null), CONNECTIVITY_NONE);
    assert.equal(mapCheckConnectivityResult(undefined), CONNECTIVITY_NONE);
    assert.equal(mapCheckConnectivityResult({}), CONNECTIVITY_NONE);
    assert.equal(mapCheckConnectivityResult({ hasDefaultNet: false }), CONNECTIVITY_NONE);
    assert.equal(mapCheckConnectivityResult({ netId: 0 }), CONNECTIVITY_NONE);
    assert.equal(mapCheckConnectivityResult({ netId: 0, bearerType: 'wifi' }), CONNECTIVITY_NONE);
  });

  it('maps a successful bearer type through unchanged', () => {
    assert.equal(mapCheckConnectivityResult({ bearerType: 'wifi' }), 'wifi');
    assert.equal(mapCheckConnectivityResult({ bearerType: 'mobile', netId: 1 }), 'mobile');
    assert.equal(mapCheckConnectivityResult({ bearerType: 'ethernet', hasDefaultNet: true }), 'ethernet');
    assert.equal(mapCheckConnectivityResult({ bearerType: 'none', netId: 1 }), 'none');
  });

  it('maps an empty successful bearer type to none', () => {
    assert.equal(mapCheckConnectivityResult({ bearerType: '' }), CONNECTIVITY_NONE);
    assert.equal(mapCheckConnectivityResult({ hasDefaultNet: true }), CONNECTIVITY_NONE);
  });
});
