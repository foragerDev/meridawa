import type { PageLoad } from './$types';
import { browser } from '$app/env';
import { data } from '$lib/index';
import { goto } from '$app/navigation';
import { resolve } from '$app/paths';

type SearchResult = {
  id?: string | number;
  title?: string;
  name?: string;
  medicine_name?: string;
  brand_name?: string;
  description?: string;
  [key: string]: unknown;
};

export const load: PageLoad = async ({ url, fetch }) => {
  const query = url.searchParams.get('q')?.trim() ?? '';
  const dataToReturn = new Set<SearchResult>();
  // while (dataToReturn.size < 3) {
  //   const randomIndex = Math.floor(Math.random() * data.length);
  //   dataToReturn.add(data[randomIndex]);
  // }


  if (!query) {
    if (browser) {
      goto(resolve('/'));
    }
    // navigate(resolve('/'));
  }

  return {
    query,
    results: Array.from(dataToReturn) as SearchResult[],
    error: ''
  }
  try {
    // Frontend-only integration point. Keep backend contract untouched.
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);

    if (!response.ok) {
      return {
        query,
        results: [] as SearchResult[],
        error: 'Could not load results right now.'
      };
    }

    const data = await response.json();
    const results = Array.isArray(data)
      ? data
      : Array.isArray(data?.results)
        ? data.results
        : [];

    return {
      query,
      results: results as SearchResult[],
      error: ''
    };
  } catch {
    return {
      query,
      results: [] as SearchResult[],
      error: 'Search service is unavailable.'
    };
  }
};
