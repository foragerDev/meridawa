<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import Search from '$lib/components/search.svelte';

	let query = $state('');

	function submitSearch() {
		const trimmed = query.trim();
		if (!trimmed) return;
		goto(resolve(`/manufacturer/${encodeURIComponent(trimmed)}`));
	}
</script>

<div class="flex min-h-[calc(100vh-500px)] flex-col items-center justify-center p-4 sm:p-8">
	<div>
		<Search onSubmit={submitSearch} bind:query={query} placeholder="Search for manufacturers..." />
	</div>

	<h1>All Manufacturers</h1>
    
    <div class="mt-6 flex w-full max-w-4xl grid-cols-4 items-start gap-4">
        {#each ['Pfizer', 'Moderna', 'AstraZeneca', 'Johnson & Johnson', 'Novartis'] as manufacturer}
        <ul>
            <li>{manufacturer}</li>
        </ul>
        {/each}

    </div>
</div>
