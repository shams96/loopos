import { describe, it, expect, vi } from 'vitest';
import { runAdaptiveGraphOfThoughts } from './reasoning';

// Mock the Supabase Client
vi.mock('@/lib/supabase/client', () => {
  return {
    supabase: {
      rpc: vi.fn().mockResolvedValue({ data: [{ content: 'Mocked vector anomaly' }], error: null })
    }
  };
});

describe('Reasoning Engine (Pillar 2)', () => {
  it('should query the knowledge graph and return insights', async () => {
    const insights = await runAdaptiveGraphOfThoughts();

    expect(insights).toBeDefined();
    expect(insights.length).toBeGreaterThan(0);
    expect(insights[0].bottleneck).toContain('Linear issue');
    expect(insights[0].proposed_intervention).toBeDefined();
  });
});
