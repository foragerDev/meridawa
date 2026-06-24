<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Search from '$lib/components/search.svelte';
	import { slugify } from '$lib/utils/slugify';

	type MedicineItem = { name: string; slug: string; brands: number };
	type MedicineGroup = { letter: string; items: MedicineItem[] };

	let { data } = $props<{
		data: {
			groups: MedicineGroup[];
			totalCount: number;
			topSearched: MedicineItem[];
		};
	}>();

	let query = $state('');
	let filteredGroups = $state<MedicineGroup[]>([]);

	$effect(() => {
		const q = query.trim().toLowerCase();
		if (!q) {
			filteredGroups = data.groups;
			return;
		}

		filteredGroups = data.groups
			.map((g) => ({
				letter: g.letter,
				items: g.items.filter((it) => it.name.toLowerCase().includes(q))
			}))
			.filter((g) => g.items.length > 0);
	});

	function submitSearch() {
		const trimmed = query.trim();
		if (!trimmed) return;
		goto(resolve(`/medicine/${slugify(trimmed)}`));
	}
</script>

<svelte:head>
	<title>Medicines - MeriDawa</title>
</svelte:head>

<div class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
	<Search
		bind:query={query}
		onSubmit={submitSearch}
		placeholder="Type the name of the general medicine..."
	/>

	{#if data.topSearched.length > 0}
		<div class="my-8">
			<h2 class="mb-3 text-sm font-semibold text-text-muted">TOP SEARCHED</h2>
			<div class="flex flex-wrap gap-2">
				{#each data.topSearched as item (item.slug)}
					<a
						href={resolve(`/medicine/${item.slug}`)}
						class="rounded-full border border-primary bg-surface px-4 py-2 text-sm text-text-base transition-colors hover:border-accent hover:bg-primary"
					>
						{item.name}
					</a>
				{/each}
			</div>
		</div>
	{/if}

	<div class="mt-6 mb-4 text-sm text-text-muted">
		Showing <strong class="text-text-base">{data.totalCount}</strong> generic medicines
	</div>

	<nav aria-label="Medicines" class="space-y-6">
		{#each filteredGroups as group (group.letter)}
			<section>
				<h2 class="mb-2 text-lg font-semibold text-text-base">{group.letter}</h2>
				<ul class="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
					{#each group.items as item (item.slug)}
						<li>
							<a
								href={resolve(`/medicine/${item.slug}`)}
								class="block rounded-md bg-surface px-4 py-2 text-text-base transition-colors hover:bg-primary"
							>
								<div class="flex items-center justify-between">
									<span class="font-medium">{item.name}</span>
									<span class="ml-2 text-sm text-text-muted">({item.brands} brands)</span>
								</div>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</nav>
</div>
<style>
	.text-text-muted {
		color: var(--color-text-muted);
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
	.hover\:border-accent:hover {
		border-color: var(--color-accent);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
</style>
