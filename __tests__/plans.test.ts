import { describe, it, expect } from 'vitest';
import { PLANS, formatPlanPrice } from '@/shared/lib/plans';

describe('PLANS', () => {
  it('has three plans', () => {
    expect(PLANS).toHaveLength(3);
  });

  it('has basic, pro, and premium plans', () => {
    const ids = PLANS.map((p) => p.id);
    expect(ids).toContain('basic');
    expect(ids).toContain('pro');
    expect(ids).toContain('premium');
  });

  it('has exactly one popular plan', () => {
    const popular = PLANS.filter((p) => p.popular);
    expect(popular).toHaveLength(1);
    expect(popular[0]!.id).toBe('pro');
  });

  it('has yearly price less than 12x monthly', () => {
    for (const plan of PLANS) {
      expect(plan.yearlyPrice).toBeLessThan(plan.monthlyPrice * 12);
    }
  });

  it('has positive prices', () => {
    for (const plan of PLANS) {
      expect(plan.monthlyPrice).toBeGreaterThan(0);
      expect(plan.yearlyPrice).toBeGreaterThan(0);
    }
  });

  it('each plan has features', () => {
    for (const plan of PLANS) {
      expect(plan.features.length).toBeGreaterThan(0);
    }
  });

  it('pro has more features than basic', () => {
    const basic = PLANS.find((p) => p.id === 'basic')!;
    const pro = PLANS.find((p) => p.id === 'pro')!;
    expect(pro.features.length).toBeGreaterThan(basic.features.length);
  });

  it('premium has more features than pro', () => {
    const pro = PLANS.find((p) => p.id === 'pro')!;
    const premium = PLANS.find((p) => p.id === 'premium')!;
    expect(premium.features.length).toBeGreaterThan(pro.features.length);
  });
});

describe('formatPlanPrice', () => {
  it('formats number with Arabic locale', () => {
    const result = formatPlanPrice(999);
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });

  it('formats zero with Arabic locale', () => {
    const result = formatPlanPrice(0);
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });
});
