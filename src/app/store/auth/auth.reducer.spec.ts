import { authReducer, initialAuthState } from './auth.reducer';
import * as AuthActions from './auth.actions';

describe('AuthReducer', () => {
  it('should return initial state', () => {
    expect(authReducer(undefined, { type: 'unknown' } as any)).toEqual(initialAuthState);
  });

  it('should set loading on login', () => {
    const state = authReducer(initialAuthState, AuthActions.login({ credentials: { email: 'a', password: 'b' } }));
    expect(state.loading).toBeTrue();
  });

  it('should set user on login success', () => {
    const user = { id: '1', email: 'a@b.com', firstName: 'A', lastName: 'B', role: 'customer' as const, createdAt: '' };
    const state = authReducer(
      initialAuthState,
      AuthActions.loginSuccess({ response: { token: 't', user, expiresIn: 3600 } })
    );
    expect(state.isAuthenticated).toBeTrue();
    expect(state.user?.email).toBe('a@b.com');
  });
});
