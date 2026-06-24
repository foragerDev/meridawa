<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { fade } from 'svelte/transition';
	import { onMount } from 'svelte';

	type SearchResult = {
		id?: string | number;
		title?: string;
		name?: string;
		medicine_name?: string;
		brand_name?: string;
		description?: string;
		side_effects?: string[];
		[key: string]: unknown;
	};

	let activeDetailsId = $state<string | number | null>(null);

	function toggleDetails(id: string | number) {
		activeDetailsId = activeDetailsId === id ? null : id;
	}
	let { data } = $props<{
		data: {
			query: string;
			results: SearchResult[];
			error: string;
		};
	}>();

	// console.log('Search page data:', data);

	let query = $derived('');
	let results = $state<SearchResult[]>([]);

	// sort dropdown state
	let sort = $state('relevance');
	let sortOpen = $state(false);
	const sortOptions = [
		{ value: 'relevance', label: 'Relevance' },
		{ value: 'price-asc', label: 'Price: Low to High' },
		{ value: 'price-desc', label: 'Price: High to Low' },
		{ value: 'name-asc', label: 'Name: A to Z' },
		{ value: 'name-desc', label: 'Name: Z to A' },
		{ value: 'rating-desc', label: 'Rating: High to Low' },
		{ value: 'rating-asc', label: 'Rating: Low to High' },
		{ value: 'popularity-desc', label: 'Popularity: High to Low' },
		{ value: 'popularity-asc', label: 'Popularity: Low to High' },
		{ value: 'near-you', label: 'Availablity in your area' }
	];

	let sortContainer: HTMLElement | null = null;

	onMount(() => {
		const handler = (e: MouseEvent) => {
			if (!sortContainer) return;
			const target = e.target as Node | null;
			if (!target) return;
			if (!sortContainer.contains(target)) {
				sortOpen = false;
			}
		};

		document.addEventListener('click', handler);
		return () => document.removeEventListener('click', handler);
	});

	function sortData(value: string, items: SearchResult[]): SearchResult[] {
		const arr = items.slice();
		if (value == 'relevance') {
			return arr;
		}
		if (value === 'price-asc') {
			return arr.sort((a, b) => {
				const priceA = parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 0;
				const priceB = parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 0;
				return priceA - priceB;
			});
		}
		if (value === 'price-desc') {
			return arr.sort((a, b) => {
				const priceA = parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 0;
				const priceB = parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 0;
				return priceB - priceA;
			});
		}
		if (value === 'name-asc') {
			return arr.sort((a, b) => {
				const nameA = String(a.brand_name ?? a.title ?? a.name ?? '').toLowerCase();
				const nameB = String(b.brand_name ?? b.title ?? b.name ?? '').toLowerCase();
				return nameA.localeCompare(nameB);
			});
		}
		if (value === 'name-desc') {
			return arr.sort((a, b) => {
				const nameA = String(a.brand_name ?? a.title ?? a.name ?? '').toLowerCase();
				const nameB = String(b.brand_name ?? b.title ?? b.name ?? '').toLowerCase();
				return nameB.localeCompare(nameA);
			});
		}

		return arr;
	}
	$effect(() => {
		query = data.query ?? '';
	});

	$effect(() => {
		const base = (data?.results ?? []).slice();
		results = sortData(sort, base);
	});

	function submitSearch() {
		const trimmed = query.trim();
		if (!trimmed) return;
		goto(resolve(`/search?q=${encodeURIComponent(trimmed)}`));
	}
</script>

<svelte:head>
	<title>Search Results - MeriDawa</title>
</svelte:head>

<div class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
	<form
		class="group relative mx-auto mb-8 max-w-3xl"
		onsubmit={(event) => {
			event.preventDefault();
			submitSearch();
		}}
	>
		<svg
			class="absolute top-1/2 left-6 h-5 w-5 -translate-y-1/2 text-text-muted transition-colors group-focus-within:text-accent"
			fill="none"
			viewBox="0 0 24 24"
			stroke="currentColor"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
			/>
		</svg>

		<input
			bind:value={query}
			type="text"
			placeholder="Search medicines, generics, brands..."
			class="block w-full rounded-full border border-primary bg-surface py-4 pr-44 pl-14 text-base text-text-base placeholder-text-muted shadow-xl backdrop-blur-xl transition-all focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/20 focus:outline-none"
		/>
		<!-- clear button — only visible when there is text -->
		{#if query}
			<button
				type="button"
				aria-label="Clear search"
				class="absolute top-1/2 right-30 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-primary hover:text-text-base focus:ring-2 focus:ring-accent focus:outline-none"
				onclick={() => (query = '')}
			>
				<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-4 w-4">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2.5"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		{/if}
		<button
			type="submit"
			class="absolute top-2 right-2 rounded-full bg-accent px-5 py-2 font-semibold text-background transition-colors hover:bg-opacity-80 focus:ring-2 focus:ring-accent focus:outline-none"
		>
			Search
		</button>
	</form>

	<div class="mb-5 text-sm text-text-muted">
		<div class="mb-3 flex items-center justify-between gap-4 md:flex-row">
			<div>
				{#if data.query}
					Showing results for <span class="font-semibold text-accent">"{data.query}"</span>
					{data.results.length > 0 ? `(${data.results.length} found)` : '(no results)'}.
				{:else}
					Type a query to search medicines.
				{/if}
			</div>
			<div>
				<p class="mb-1 text-xs font-medium text-text-muted">Sort By</p>
				<div class="relative inline-block" bind:this={sortContainer}>
					<button
						type="button"
						aria-haspopup="listbox"
						aria-expanded={sortOpen}
						onclick={() => (sortOpen = !sortOpen)}
						onkeydown={(e) => {
							if (e.key === 'Enter' || e.key === ' ') {
								e.preventDefault();
								sortOpen = !sortOpen;
							}
						}}
						class="flex w-44 items-center justify-between rounded-full border border-primary bg-surface px-3 py-2 text-sm text-text-base shadow-sm focus:ring-2 focus:ring-accent focus:outline-none"
					>
						<span class="truncate"
							>{sortOptions.find((o) => o.value === sort)?.label ?? 'Sort'}</span
						>
						<svg
							class="ml-2 h-4 w-4 transform transition-transform"
							class:rotate-180={sortOpen}
							viewBox="0 0 20 20"
							fill="none"
							stroke="currentColor"
							aria-hidden="true"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 8l4 4 4-4"
							/>
						</svg>
					</button>

					{#if sortOpen}
						<ul
							role="listbox"
							aria-label="Sort options"
							class="absolute right-0 z-50 mt-2 w-44 rounded-xl border border-primary bg-surface/80 py-1 shadow-lg backdrop-blur-sm"
						>
							{#each sortOptions as opt (opt.value)}
								<li
									role="option"
									aria-selected={sort === opt.value}
									tabindex="0"
									class="flex cursor-pointer items-center justify-between px-3 py-2 text-sm text-text-base hover:bg-primary"
									onclick={() => {
										sort = opt.value;
										sortOpen = false;
									}}
									onkeydown={(e) => {
										if (e.key === 'Enter' || e.key === ' ') {
											e.preventDefault();
											sort = opt.value;
											sortOpen = false;
										}
									}}
								>
									<span>{opt.label}</span>
									{#if sort === opt.value}
										<svg
											class="h-4 w-4 text-accent"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
											aria-hidden="true"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M5 13l4 4L19 7"
											/>
										</svg>
									{/if}
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</div>
		</div>
	</div>

	{#if data.error}
		<p class="rounded-xl border border-red-400/30 bg-red-900/20 p-4 text-red-300">
			{data.error}
		</p>
	{/if}

	{#if !data.error && data.results.length === 0 && data.query}
		<p class="rounded-xl border border-primary bg-surface p-4 text-text-muted">No results found.</p>
	{/if}

	<div class="flex flex-col gap-4">
		{#each results as item, idx (item.id ?? item.brand_name ?? idx)}
			<article
				class="group relative transform overflow-hidden rounded-2xl border border-primary bg-surface p-4 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-accent/50"
			>
				<span
					class="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-accent to-teal-600 opacity-0 transition-opacity duration-300"
					class:opacity-100={activeDetailsId === (item.id ?? item.brand_name ?? idx)}
				></span>

				<div role="group" class="relative z-10">
					<div class="flex items-start justify-between gap-3">
						<h2 class="mb-1 text-lg font-semibold text-text-base">
							{item.brand_name ?? item.title ?? item.name ?? 'Untitled'}
						</h2>

						<button
							type="button"
							aria-expanded={activeDetailsId === (item.id ?? item.brand_name ?? idx)}
							aria-controls={'desc-' + (item.id ?? item.brand_name ?? idx)}
							aria-label="Toggle details"
							class="-mr-2 ml-2 rounded-full p-1 text-text-muted transition-transform hover:text-text-base focus:ring-2 focus:ring-accent focus:outline-none"
							onclick={() => toggleDetails(item.id ?? item.brand_name ?? idx)}
						>
							<svg
								class="h-4 w-4 transform transition-transform"
								class:rotate-180={activeDetailsId === (item.id ?? item.brand_name ?? idx)}
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								aria-hidden="true"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M6 9l6 6 6-6"
								/>
							</svg>
						</button>
					</div>
					<div class="flex flex-col items-start gap-1 mt-2">
						{#if item.medicine_name}
							<a href={resolve(`/medicine/${item.medicine_name}`)} class="text-sm text-accent hover:underline"
								>General Name: {item.medicine_name}</a
							>
							{#if item.manufacturer}
								<a
									href={resolve(`/manufacturer/${encodeURIComponent(String(item.manufacturer))}`)}
									class="mb-1 text-[12px] text-text-muted hover:text-accent hover:underline"
									onclick={(e) => e.stopPropagation()}
								>
									Brand: {item.manufacturer}
								</a>
							{/if}
						{/if}
					</div>

					{#if item.description && activeDetailsId === (item.id ?? item.brand_name ?? idx)}
						<div
							id={'desc-' + (item.id ?? item.brand_name ?? idx)}
							transition:fade={{ duration: 180 }}
							class="mt-2 text-sm leading-relaxed text-text-muted"
						>
							{item.description}
							<div class="mt-4 rounded-lg border border-primary bg-background p-3">
								<p class="font-semibold text-text-base">Side Effects:</p>
								{#if item.side_effects && item.side_effects.length}
									<ul class="mt-2 list-inside list-disc text-text-muted">
										{#each item.side_effects as side_effect, sidx (sidx)}
											<li>{side_effect}</li>
										{/each}
									</ul>
								{/if}
							</div>
						</div>
					{/if}

					<p
						class="mt-2 text-lg font-bold text-accent"
					>
						Price: {item.price}
					</p>
				</div>
			</article>
		{/each}
	</div>
</div>
<style>
	.text-text-muted {
		color: var(--color-text-muted);
	}
	.group-focus-within\:text-accent:focus-within {
		color: var(--color-accent);
	}
	.border-primary {
		border-color: var(--color-primary);
	}
	.bg-surface {
		background-color: var(--color-surface);
	}
	.text-text-base {
		color: var(--color-text-base);
	}
	.placeholder-text-muted::placeholder {
		color: var(--color-text-muted);
	}
	.focus\:border-accent:focus {
		border-color: var(--color-accent);
	}
	.focus\:bg-surface:focus {
		background-color: var(--color-surface);
	}
	.focus\:ring-accent\/20:focus {
		--tw-ring-color: rgba(79, 209, 197, 0.2);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
	.focus\:ring-accent:focus {
		--tw-ring-color: var(--color-accent);
	}
	.bg-accent {
		background-color: var(--color-accent);
	}
	.text-background {
		color: var(--color-background);
	}
	.text-accent {
		color: var(--color-accent);
	}
	.bg-surface\/80 {
		background-color: rgba(45, 55, 72, 0.8);
	}
	.hover\:border-accent\/50:hover {
		border-color: rgba(79, 209, 197, 0.5);
	}
	.bg-background {
		background-color: var(--color-background);
	}
</style>
