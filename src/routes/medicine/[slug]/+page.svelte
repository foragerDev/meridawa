<script lang="ts">
	import { slide } from 'svelte/transition';

	type Variant = {
		medicine_name: string;
		brand_name?: string;
		manufacturer?: string;
		price?: number;
		availability?: string;
		dosage_form?: string;
		strength?: string;
	};

	let { data } = $props<{
		data: {
			name?: string | null;
			description?: string | null;
			sideEffects?: string[] | null;
			variants: Variant[];
		};
	}>();

	let brandSearchQuery = $state('');
	let visibleBrands = $state(10);

	const filteredBrands: Array<Variant> | undefined = $derived(() => {
		if (!brandSearchQuery) {
			return data.variants;
		}
		return data.variants.filter(
			(v: Variant) =>
				v.brand_name?.toLowerCase().includes(brandSearchQuery.toLowerCase()) ||
				v.manufacturer?.toLowerCase().includes(brandSearchQuery.toLowerCase())
		);
	});

	const brandsToShow: Array<Variant> | undefined = $derived(() => {
		if (!filteredBrands) return [];
		return filteredBrands.slice(0, visibleBrands);
	});

	function loadMoreBrands() {
		visibleBrands += 10;
	}
</script>

<svelte:head>
	<title>{data.name ? `${data.name} — MeriDawa` : 'Medicine — MeriDawa'}</title>
</svelte:head>

<div class="min-h-screen bg-background text-text-base">
	<main class="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 col-2">
		{#if data?.name}
			<div class="flex flex-col space-y-12">
				<!-- Medicine Info Sections -->
				<div class="space-y-8">
					<header>
						<div class="flex flex-row justify-between">
							<div>
								<h1 class="text-text-header mb-2 text-4xl font-extrabold tracking-tight">
									{data.name}
								</h1>
								<p class="text-lg text-text-muted">
									{data.variants.length} brand(s) available
								</p>
							</div>
							<div class="flex items-center space-x-4">
								<button
									class="hover:bg-opacity-80 rounded-md bg-accent px-4 py-2 font-semibold text-background shadow-sm transition focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface focus:outline-none"
								>
									Report
								</button>
							</div>
						</div>
					</header>

					{#if data.description}
						<section class="prose max-w-none rounded-lg bg-surface p-6 shadow-lg prose-invert">
							<h2 class="text-text-header text-2xl font-semibold">About {data.name}</h2>
							<p class="text-text-base">{data.description}</p>
						</section>
					{/if}

					{#if data.sideEffects && data.sideEffects.length > 0}
						<section
							class="rounded-lg border border-primary bg-surface p-6 shadow-lg"
							transition:slide
						>
							<h2 class="text-text-header mb-4 text-2xl font-semibold">Possible Side Effects</h2>
							<ul class="grid grid-cols-1 gap-3 sm:grid-cols-2">
								{#each data.sideEffects as effect (_id)}
									<li class="flex items-start">
										<svg
											class="mt-1 mr-3 h-4 w-4 flex-shrink-0 text-accent"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="2"
												d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
											></path>
										</svg>
										<span class="text-text-base">{effect}</span>
									</li>
								{/each}
							</ul>
						</section>
					{/if}
				</div>

				<!-- Brands Section -->
				<section>
					<div class="rounded-xl border border-primary bg-surface p-6 shadow-lg">
						<h2 class="text-text-header mb-4 text-2xl font-bold">Available Brands</h2>
						<div class="relative mb-4">
							<input
								bind:value={brandSearchQuery}
								type="text"
								placeholder="Search brands or manufacturers..."
								class="w-full rounded-md border-primary bg-background py-2 pr-4 pl-10 text-text-base transition focus:border-accent focus:ring-accent"
							/>
							<svg
								class="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-text-muted"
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
						</div>

						{#if brandsToShow.length > 0}
							<ul class="space-y-3">
								{#each brandsToShow as v (v.brand_name ?? v.medicine_name)}
									<li
										class="transform rounded-lg border border-primary p-4 transition-all duration-200 hover:scale-[1.01] hover:border-accent hover:bg-primary"
									>
										<div class="flex flex-wrap items-center justify-between gap-4">
											<div class="grow">
												<div class="text-text-header font-semibold">
													{v.brand_name ?? v.medicine_name}
												</div>
												<div class="text-sm text-text-muted">{v.manufacturer}</div>
												<div class="text-sm text-text-muted">{v.dosage_form} · {v.strength}</div>
											</div>
											<div class="shrink-0 text-right">
												{#if v.price}
													<div class="text-lg font-bold text-accent">₹{v.price}</div>
												{/if}
												{#if v.availability}
													<div
														class="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium"
														class:bg-green-500={v.availability === 'In Stock'}
														class:text-green-900={v.availability === 'In Stock'}
														class:bg-red-500={v.availability !== 'In Stock'}
														class:text-red-900={v.availability !== 'In Stock'}
													>
														{v.availability}
													</div>
												{/if}
											</div>
										</div>
									</li>
								{/each}
							</ul>

							{#if filteredBrands.length > visibleBrands}
								<button
									onclick={loadMoreBrands}
									class="hover:bg-opacity-80 mt-6 w-full rounded-md bg-accent py-2.5 font-semibold text-background transition"
								>
									Show More ({filteredBrands.length - visibleBrands} more)
								</button>
							{/if}
						{:else}
							<p class="py-8 text-center text-text-muted">No matching brands found.</p>
						{/if}
					</div>
				</section>
			</div>
		{:else}
			<div class="flex h-[50vh] items-center justify-center">
				<p class="text-2xl text-text-muted">Medicine not found.</p>
			</div>
		{/if}
	</main>
</div>

<style>
	.prose-invert {
		--tw-prose-body: var(--color-text-base);
		--tw-prose-headings: var(--color-text-header);
		--tw-prose-lead: var(--color-text-muted);
		--tw-prose-links: var(--color-accent);
		--tw-prose-bold: var(--color-text-header);
	}
	.bg-background {
		background-color: var(--color-background);
	}
	.text-text-base {
		color: var(--color-text-base);
	}
	.text-text-header {
		color: var(--color-text-header);
	}
	.text-text-muted {
		color: var(--color-text-muted);
	}
	.bg-surface {
		background-color: var(--color-surface);
	}
	.border-primary {
		border-color: var(--color-primary);
	}
	.text-accent {
		color: var(--color-accent);
	}
	.focus\:border-accent:focus {
		border-color: var(--color-accent);
	}
	.focus\:ring-accent:focus {
		--tw-ring-color: var(--color-accent);
	}
	.hover\:border-accent:hover {
		border-color: var(--color-accent);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
	.text-accent {
		color: var(--color-accent);
	}
	.bg-accent {
		background-color: var(--color-accent);
	}
	.text-background {
		color: var(--color-background);
	}
</style>
