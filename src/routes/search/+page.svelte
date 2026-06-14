<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { fade } from 'svelte/transition';

	type SearchResult = {
		id?: string | number;
		title?: string;
		name?: string;
		medicine_name?: string;
		brand_name?: string;
		description?: string;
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

	$effect(() => {
		query = data.query ?? '';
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
		{#if data.query}
			Showing results for <span class="font-semibold text-cyan-300">"{data.query}"</span>
		{:else}
			Type a query to search medicines.
		{/if}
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
		{#each data.results as item, idx (item.id ?? item.brand_name ?? idx)}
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
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M6 9l6 6 6-6"
									style:transform={activeDetailsId === (item.id ?? item.brand_name ?? idx)
										? 'rotate(180deg)'
										: 'rotate(0deg)'}
								/>
							</svg>
						</button>
					</div>
          <div>
					{#if item.medicine_name}
						<p class="text-sm text-cyan-200">General Name: {item.medicine_name}</p>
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
								<list class="mt-2 list-inside list-disc text-zinc-400">
									{#if item.side_effects}
										{#each item.side_effects as side_effect}
											<li>{side_effect}</li>
										{/each}
									{/if}</list
								>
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
