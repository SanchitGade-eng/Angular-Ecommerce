// Legacy environment pattern — migration target: use inject() + app.config
export const environment = {
  production: false,
  apiUrl: '/api',
  mockDelay: 800,
  razorpayKey: 'rzp_test_ENTERPRISE_MOCK',
  appName: 'Enterprise Commerce',
  version: '15.0.0',
  enableScanner: true,
  tokenStorageKey: 'ec_auth_token',
  cartStorageKey: 'ec_cart_v1',
  sessionUserKey: 'ec_user_session'
};
