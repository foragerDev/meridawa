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
			class="absolute top-1/2 left-6 h-5 w-5 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-cyan-400"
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
			class="block w-full rounded-full border border-white/20 bg-white/10 py-4 pr-44 pl-14 text-base text-white placeholder-zinc-400 shadow-xl backdrop-blur-xl transition-all focus:border-cyan-400 focus:bg-white/20 focus:ring-4 focus:ring-cyan-400/20 focus:outline-none"
		/>
		<!-- clear button — only visible when there is text -->
		{#if query}
			<button
				type="button"
				aria-label="Clear search"
				class="absolute top-1/2 right-30 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/15 hover:text-white focus:ring-2 focus:ring-cyan-300 focus:outline-none"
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
			class="absolute top-2 right-2 rounded-full bg-cyan-500 px-5 py-2 font-semibold text-white transition-colors hover:bg-cyan-400 focus:ring-2 focus:ring-cyan-300 focus:outline-none"
		>
			Search
		</button>
	</form>

	<div class="mb-5 text-sm text-zinc-300">
		<div class="mb-3 flex items-center justify-between gap-4 md:flex-row">
			<div>
				{#if data.query}
					Showing results for <span class="font-semibold text-cyan-300">"{data.query}"</span>
					{data.results.length > 0 ? `(${data.results.length} found)` : '(no results)'}.
				{:else}
					Type a query to search medicines.
				{/if}
			</div>
			<div>
				<p class="mb-1 text-xs font-medium text-zinc-400">Sort By</p>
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
						class="flex w-44 items-center justify-between rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm text-white shadow-sm focus:ring-2 focus:ring-cyan-300 focus:outline-none"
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
							class="absolute right-0 z-50 mt-2 w-44 rounded-xl border border-white/10 bg-white/0 py-1 shadow-lg backdrop-blur-sm"
						>
							{#each sortOptions as opt (opt.value)}
								<li
									role="option"
									aria-selected={sort === opt.value}
									tabindex="0"
									class="flex cursor-pointer items-center justify-between px-3 py-2 text-sm text-white hover:bg-white/10"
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
											class="h-4 w-4 text-cyan-300"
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
		<p class="rounded-xl border border-amber-300/30 bg-amber-100/10 p-4 text-amber-200">
			{data.error}
		</p>
	{/if}

	{#if !data.error && data.results.length === 0 && data.query}
		<p class="rounded-xl border border-white/15 bg-white/5 p-4 text-zinc-200">No results found.</p>
	{/if}

	<div class="flex flex-col gap-4">
		{#each results as item, idx (item.id ?? item.brand_name ?? idx)}
			<article
				class="group relative transform overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-white/4 to-white/6 p-4 backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
			>
				<span
					class="absolute top-0 left-0 h-full w-1 bg-linear-to-b from-cyan-400 to-emerald-300 opacity-0 transition-opacity duration-300"
					class:opacity-100={activeDetailsId === (item.id ?? item.brand_name ?? idx)}
				></span>

				<div role="group" class="relative z-10">
					<div class="flex items-start justify-between gap-3">
						<h2 class="mb-1 text-lg font-semibold text-white">
							{item.brand_name ?? item.title ?? item.name ?? 'Untitled'}
						</h2>

						<button
							type="button"
							aria-expanded={activeDetailsId === (item.id ?? item.brand_name ?? idx)}
							aria-controls={'desc-' + (item.id ?? item.brand_name ?? idx)}
							aria-label="Toggle details"
							class="-mr-2 ml-2 rounded-full p-1 text-zinc-300 transition-transform hover:text-white focus:ring-2 focus:ring-cyan-300 focus:outline-none"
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
							<a href={resolve(`/medicine/${item.medicine_name}`)} class="text-sm text-cyan-200 hover:text-cyan-300 hover:underline"
								>General Name: {item.medicine_name}</a
							>
							{#if item.manufacturer}
								<a
									href={resolve(`/manufacturer/${encodeURIComponent(String(item.manufacturer))}`)}
									class="mb-1 text-[12px] text-zinc-300 hover:text-red-300 hover:underline"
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
							class="mt-2 text-sm leading-relaxed text-zinc-200"
						>
							{item.description}
							<div class="mt-4 rounded-lg border border-white/20 bg-white/10 p-3">
								<p><strong>Side Effects: </strong></p>
								{#if item.side_effects && item.side_effects.length}
									<ul class="mt-2 list-inside list-disc text-zinc-400">
										{#each item.side_effects as side_effect, sidx (sidx)}
											<li>{side_effect}</li>
										{/each}
									</ul>
								{/if}
							</div>
						</div>
					{/if}

					<p
						class="mt-2 text-lg font-bold transition-colors duration-200"
						class:text-brightred={activeDetailsId === (item.id ?? item.brand_name ?? idx)}
						class:text-customred={activeDetailsId !== (item.id ?? item.brand_name ?? idx)}
					>
						Price: {item.price}
					</p>
				</div>
			</article>
		{/each}
	</div>
</div>
