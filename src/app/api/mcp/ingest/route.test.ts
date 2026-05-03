import { describe, it, expect, vi, beforeEach } from 'vitest';
import { POST } from './route';

// Mock the Gemini SDK
vi.mock('@/lib/gemini/embedding', () => ({
  generateGeminiEmbedding: vi.fn().mockResolvedValue(new Array(768).fill(0.1)),
}));

// Mock the Supabase Client
vi.mock('@/lib/supabase/client', () => {
  const mockInsert = vi.fn().mockResolvedValue({ data: { id: 'mock-uuid-1' }, error: null });
  const mockFrom = vi.fn().mockReturnValue({ insert: mockInsert });
  return {
    supabase: {
      from: mockFrom
    }
  };
});

describe('POST /api/mcp/ingest', () => {
  it('should successfully ingest an MCP payload and return success', async () => {
    const payload = {
      source: 'slack',
      event_type: 'message',
      content: 'Hello, this is a test message',
      metadata: { channel: 'general' }
    };

    const req = new Request('http://localhost/api/mcp/ingest', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.status).toBe('success');
    expect(data.vector_dimensions).toBe(768);
  });

  it('should return 400 if required fields are missing', async () => {
    const req = new Request('http://localhost/api/mcp/ingest', {
      method: 'POST',
      body: JSON.stringify({ source: 'slack' }), // Missing content
    });

    const response = await POST(req);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Missing required MCP payload fields');
  });
});
