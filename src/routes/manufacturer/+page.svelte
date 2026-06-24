<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Search from '$lib/components/search.svelte';
	import { slugify } from '$lib/utils/slugify';

	let { data } = $props<{
		data: {
			groups: { letter: string; items: { name: string; slug: string; count: number }[] }[];
			totalCount: number;
		};
	}>();

	let query = $state('');
	let filteredGroups = $state<{ letter: string; items: { name: string; slug: string; count: number }[] }[]>([]);

	$effect(() => {
		const q = (query ?? '').trim().toLowerCase();
		if (!q) {
			filteredGroups = data.groups;
			return;
		}

		filteredGroups = data.groups
			.map((g: { letter: string; items: { name: string; slug: string; count: number }[] }) => ({
				letter: g.letter,
				items: g.items.filter((it: { name: string }) => it.name.toLowerCase().includes(q))
			}))
			.filter((g: { letter: string; items: { name: string; slug: string; count: number }[] }) => g.items.length > 0);
	});

	function submitSearch() {
		const trimmed = query.trim();
		if (!trimmed) return;
		goto(resolve(`/manufacturer/${slugify(trimmed)}`));
	}
</script>

<svelte:head>
	<title>Manufacturers - MeriDawa</title>
</svelte:head>

<div class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
	<Search bind:query={query} onSubmit={submitSearch} placeholder="Search for manufacturers..." />

	<div class="mt-6 mb-4 text-sm text-text-muted">
		Showing <strong class="text-text-base">{data.totalCount}</strong> manufacturers
	</div>

	<nav aria-label="Manufacturers" class="space-y-6">
		{#each filteredGroups as group (group.letter)}
			<section>
				<h2 class="mb-2 text-lg font-semibold text-text-base">{group.letter}</h2>
				<ul class="grid gap-2 md:grid-cols-3 lg:grid-cols-4">
					{#each group.items as item (item.slug)}
						<li>
							<a href={resolve(`/manufacturer/${item.slug}`)} class="block rounded-md bg-surface px-4 py-2 text-text-base transition-colors hover:bg-primary">
								<div class="flex items-center justify-between">
									<span class="font-medium">{item.name}</span>
									<span class="ml-2 text-sm text-text-muted">({item.count})</span>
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
	.text-text-base {
		color: var(--color-text-base);
	}
	.bg-surface {
		background-color: var(--color-surface);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
</style>
