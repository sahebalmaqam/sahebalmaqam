'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthUser } from '@/entities/user/types';

export type { AuthUser };

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  _fetchInProgress: boolean;
  _fetchStartedAt: number;
  _lastRefreshAt: number;
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
  fetchSession: () => Promise<void>;
  logout: () => Promise<void>;
  hasActiveSubscription: () => boolean;
}

const FETCH_LOCK_TIMEOUT = 30_000;
const STALE_THRESHOLD_MS = 5 * 60 * 1000;
let _pendingFetch: Promise<void> | null = null;

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: true,
      _fetchInProgress: false,
      _fetchStartedAt: 0,
      _lastRefreshAt: 0,
      setUser: (user) => set({ user }),
      setLoading: (loading) => set({ loading }),

      fetchSession: async () => {
        const currentState = get();
        if (currentState._fetchInProgress) {
          if (Date.now() - currentState._fetchStartedAt > FETCH_LOCK_TIMEOUT) {
            set({ _fetchInProgress: false });
          } else if (_pendingFetch) {
            return _pendingFetch;
          }
        }
        if (!currentState.loading && currentState.user && Date.now() - currentState._lastRefreshAt < STALE_THRESHOLD_MS) return;

        const fetchPromise = (async () => {
          set({ _fetchInProgress: true, _fetchStartedAt: Date.now() });
          try {
            const res = await fetch('/api/auth/session');
            if (!res.ok) {
              set({ user: null, loading: false, _lastRefreshAt: Date.now() });
              return;
            }
            const data = await res.json();
            if (data?.authenticated === true && data.user) {
              set({ user: data.user, loading: false, _lastRefreshAt: Date.now() });
            } else if (data?.authenticated === false) {
              set({ user: null, loading: false, _lastRefreshAt: Date.now() });
            } else {
              set({ loading: false, _lastRefreshAt: Date.now() });
            }
          } catch {
            set({ user: null, loading: false, _lastRefreshAt: Date.now() });
          } finally {
            set({ _fetchInProgress: false });
            _pendingFetch = null;
          }
        })();

        _pendingFetch = fetchPromise;
        return fetchPromise;
      },

      logout: async () => {
        set({ _fetchInProgress: false });
        try {
          await fetch('/api/auth/logout', { method: 'POST' });
        } catch {
          /* clear local state regardless of API failure */
        }
        set({ user: null, loading: false });
      },

      hasActiveSubscription: () => {
        const { user } = get();
        if (!user) return false;
        if (user.subscriptionStatus !== 'active' || !user.subscriptionTier) return false;
        if (user.subscriptionExpiry) {
          const parsed = new Date(user.subscriptionExpiry);
          if (isNaN(parsed.getTime()) || parsed < new Date()) return false;
        }
        return true;
      },
    }),
    {
      name: 'saheb-auth',
      partialize: (state) => ({
        user: state.user ? {
          id: state.user.id,
          name: state.user.name,
          avatar: state.user.avatar,
          subscriptionStatus: state.user.subscriptionStatus,
          subscriptionTier: state.user.subscriptionTier,
          subscriptionExpiry: state.user.subscriptionExpiry,
        } : null,
      }),
    }
  )
);
