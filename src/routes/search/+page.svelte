<script lang="ts">
	import { goto } from '$app/navigation';

	type SearchResult = {
		id?: string | number;
		title?: string;
		name?: string;
		medicine_name?: string;
		brand_name?: string;
		description?: string;
		[key: string]: unknown;
	};

	let { data } = $props<{
		data: {
			query: string;
			results: SearchResult[];
			error: string;
		};
	}>();

	console.log('Search page data:', data);

	let query = $state('');

	$effect(() => {
		query = data.query ?? '';
	});

	function submitSearch() {
		const trimmed = query.trim();
		if (!trimmed) return;
		goto(`/search?q=${encodeURIComponent(trimmed)}`);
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
				class="absolute right-[7.5rem] top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/15 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-300"
				onclick={() => (query = '')}
			>
				<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" class="h-4 w-4">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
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

	<div class="grid gap-4 sm:grid-cols-3">
		{#each data.results as item ( item.brand_name)}
			<article class="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
				<h2 class="mb-1 text-lg font-semibold text-white">
					{item.brand_name ?? item.title ?? item.name ?? 'Untitled'}
				</h2>
				{#if item.madicine_name}
					<p class="mb-2 text-sm text-cyan-200">Brand: {item.madicine_name}</p>
				{/if}
				{#if item.description}
					<p class="text-sm leading-relaxed text-zinc-200">{item.description}</p>
				{/if}

        <p>Price: {item.price}</p>
			</article>
		{/each}
	</div>
</div>
