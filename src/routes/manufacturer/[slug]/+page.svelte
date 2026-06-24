<script lang="ts">
	import { resolve } from '$app/paths';
	import { fade } from 'svelte/transition';

	let { data } = $props<{
		data: {
			manufacturer?: {
				name: string;
				fullName: string;
				address: string;
				contact: string;
				registration: string;
			} | null;
			medicines: {
				medicine_name: string;
				brand_name?: string;
				price?: number;
				availability?: string;
				dosage_form?: string;
				strength?: string;
				description?: string;
			}[];
			updatedAt: string;
		};
	}>();

	let query = $state('');
	let filteredMedicines = $derived(data.medicines);

	$effect(() => {
		const q = query.trim().toLowerCase();
		if (!q) {
			filteredMedicines = data.medicines;
			return;
		}
		filteredMedicines = data.medicines.filter((med) => {
			return (
				med.brand_name?.toLowerCase().includes(q) || med.medicine_name.toLowerCase().includes(q)
			);
		});
	});
</script>

<svelte:head>
	<title
		>{data.manufacturer?.name ? `${data.manufacturer.name} — MeriDawa` : 'Manufacturer — MeriDawa'}</title
	>
</svelte:head>

<div class="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
	{#if data.manufacturer}
		<div class="grid gap-10 lg:grid-cols-3">
			<!-- Left Column: Manufacturer Details -->
			<div class="lg:col-span-1">
				<div class="sticky top-10 rounded-xl border border-primary bg-surface p-6">
					<h1 class="mb-2 text-2xl font-bold text-text-base">{data.manufacturer.name}</h1>
					<p class="mb-6 text-sm text-text-muted">
						Last updated: {new Date(data.updatedAt).toLocaleDateString()}
					</p>

					<div class="space-y-4 text-sm">
						<div>
							<h2 class="font-semibold text-text-base">Full Name</h2>
							<p class="text-text-muted">{data.manufacturer.fullName}</p>
						</div>
						<div>
							<h2 class="font-semibold text-text-base">Address</h2>
							<p class="text-text-muted">{data.manufacturer.address}</p>
						</div>
						<div>
							<h2 class="font-semibold text-text-base">Contact</h2>
							<p class="text-text-muted">{data.manufacturer.contact}</p>
						</div>
						<div>
							<h2 class="font-semibold text-text-base">Registration Number</h2>
							<p class="text-text-muted">{data.manufacturer.registration}</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Right Column: Medicines List -->
			<div class="lg:col-span-2">
				<h2 class="mb-4 text-xl font-bold text-text-base">
					Medicines ({data.medicines.length})
				</h2>

				<!-- Search bar for medicines -->
				<div class="relative mb-6">
					<svg
						class="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-text-muted"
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
						placeholder="Search medicines from this manufacturer..."
						class="w-full rounded-full border border-primary bg-surface py-3 pl-11 pr-4 text-text-base placeholder-text-muted focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none"
					/>
				</div>

				<div class="max-h-[70vh] space-y-4 overflow-y-auto pr-2">
					{#each filteredMedicines as med (med.medicine_name)}
						<a
							href={resolve(`/medicine/${encodeURIComponent(String(med.medicine_name))}`)}
							class="block rounded-lg border border-primary bg-surface p-4 text-text-base transition-colors hover:border-accent/80 hover:bg-primary"
							transition:fade
						>
							<div class="flex items-center justify-between">
								<div>
									<div class="font-semibold">{med.brand_name ?? med.medicine_name}</div>
									<div class="text-sm text-text-muted">{med.medicine_name}</div>
								</div>
								<div class="text-right">
									<div class="text-lg font-bold text-accent">{med.price}</div>
									<div class="text-sm text-text-muted">{med.availability}</div>
								</div>
							</div>
						</a>
					{/each}
					{#if filteredMedicines.length === 0 && query}
						<p class="p-4 text-center text-text-muted">No medicines found for "{query}".</p>
					{/if}
				</div>
			</div>
		</div>
	{:else}
		<p class="text-text-muted">Manufacturer not found.</p>
	{/if}
</div>
<style>
	.text-text-base {
		color: var(--color-text-base);
	}
	.text-text-muted {
		color: var(--color-text-muted);
	}
	.border-primary {
		border-color: var(--color-primary);
	}
	.bg-surface {
		background-color: var(--color-surface);
	}
	.focus\:border-accent:focus {
		border-color: var(--color-accent);
	}
	.focus\:ring-accent\/50:focus {
		--tw-ring-color: rgba(79, 209, 197, 0.5);
	}
	.hover\:border-accent\/80:hover {
		border-color: rgba(79, 209, 197, 0.8);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
	.text-accent {
		color: var(--color-accent);
	}
</style>
 