import { GraphQLClient } from 'graphql-request';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.doswiftly.pl';
const SHOP_SLUG = process.env.NEXT_PUBLIC_SHOP_SLUG || '';

/**
 * GraphQL client for the Storefront API
 */
export const graphqlClient = new GraphQLClient(`${API_URL}/storefront-graphql`, {
  headers: {
    'x-shop-slug': SHOP_SLUG,
  },
});

/**
 * Execute a GraphQL query
 */
export async function executeQuery<TData, TVariables extends Record<string, unknown>>(
  document: { toString(): string },
  variables?: TVariables
): Promise<TData> {
  return graphqlClient.request<TData>(document.toString(), variables);
}
