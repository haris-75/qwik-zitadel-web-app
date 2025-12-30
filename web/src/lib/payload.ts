import { GraphQLClient } from 'graphql-request';

export function payloadClient() {
  return new GraphQLClient(import.meta.env.PUBLIC_PAYLOAD_GRAPHQL_URL, {
    headers: () => {
      if (typeof localStorage === 'undefined') return {};
      const token = localStorage.getItem('access_token');
      const headers: Record<string, string> = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      return headers;
    },
  });
}
