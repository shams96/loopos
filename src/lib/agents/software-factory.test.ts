import { describe, it, expect, vi } from 'vitest';
import { executeSoftwareFactory } from './software-factory';

// Mock Supabase
vi.mock('@/lib/supabase/client', () => {
  return {
    supabase: {
      from: vi.fn().mockReturnValue({
        insert: vi.fn().mockResolvedValue({ data: null, error: null })
      })
    }
  };
});

describe('Software Factory (Pillar 3)', () => {
  it('should successfully pass mutation testing and log a reward', async () => {
    const spec = "Generate a targeted 'Data Shape Specification'";
    const result = await executeSoftwareFactory(spec);

    expect(result).toBeDefined();
    expect(result.status).toBe('success');
    expect(result.generated_code).toBeDefined();
    expect(result.test_harness).toBeDefined();
  });
});
