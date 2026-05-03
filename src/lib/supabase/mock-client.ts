// Mocked Supabase Client for Rapid Prototyping
// Emulates the relational and pgvector interactions.

export const supabaseMock = {
  from: (table: string) => ({
    insert: async (data: any) => {
      console.log(`[Supabase Mock] Inserted into ${table}:`, data);
      return { data: { id: "mock-uuid-1234", ...data }, error: null };
    },
    select: async (query: string) => {
      console.log(`[Supabase Mock] Selected from ${table} with query:`, query);
      return { data: [], error: null };
    },
    upsert: async (data: any) => {
      console.log(`[Supabase Mock] Upserted into ${table}:`, data);
      return { data: { id: "mock-uuid-1234", ...data }, error: null };
    }
  }),
  rpc: async (funcName: string, params: any) => {
    console.log(`[Supabase Mock] Executed RPC ${funcName} with params:`, params);
    return { data: [], error: null }; // Mocking vector search
  }
};
