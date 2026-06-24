<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	let searchInput: HTMLInputElement;
	let query = $state('');

	function focusSearch() {
		if (searchInput) {
			searchInput.focus();
		}
	}

	function submitSearch() {
		const trimmed = query.trim();
		if (!trimmed) return;
		goto(resolve(`/search?q=${encodeURIComponent(trimmed)}`));
	}
</script>

<svelte:head>
	<title>MeriDawa — Choose the right medicine</title>
</svelte:head>

<div class="flex min-h-[calc(100vh-76px)] flex-col items-center justify-center p-4 sm:p-8">
	<div
		class="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl shadow-2xl shadow-accent/20"
	>
		<div class="pointer-events-none absolute inset-0 z-0 rounded-3xl" aria-hidden="true">
			<div
				class="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-3xl"
				style="border:3px solid transparent; border-image: conic-gradient(from 0deg, var(--color-accent), #ffffff, var(--color-accent)) 1; border-radius:inherit; transform-origin:center;"
			></div>
		</div>

		<div
			class="relative z-20 w-full rounded-[22px] bg-surface/80 px-6 py-10 shadow-inner ring-1 ring-primary backdrop-blur-xl md:px-12 md:py-14"
		>
			<div class="mb-10 w-full max-w-2xl transform transition-all duration-300 hover:scale-[1.01]">
				<form
					class="group relative flex w-full items-center"
					onsubmit={(event) => {
						event.preventDefault();
						submitSearch();
					}}
				>
					<svg
						class="absolute left-6 h-6 w-6 text-text-muted transition-colors group-focus-within:text-accent"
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
						bind:this={searchInput}
						bind:value={query}
						type="text"
						placeholder="Search for medicines, generics, brands, or conditions..."
						class="block w-full rounded-full border border-primary bg-surface py-5 pr-36 pl-16 text-lg text-text-base placeholder-text-muted shadow-xl backdrop-blur-xl transition-all focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/20 focus:outline-none"
					/>
					<button
						type="submit"
						class="hover:bg-opacity-80 absolute top-2 right-2 bottom-2 rounded-full bg-accent px-6 font-semibold text-background shadow-md transition-all hover:shadow-accent/30 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface focus:outline-none"
					>
						Search
					</button>
				</form>
			</div>
			<div
				class="pointer-events-none absolute inset-0 rounded-[22px] border-t border-white/20"
			></div>

			<h1 class="mb-4 text-center text-3xl font-bold tracking-tight text-text-base md:text-4xl">
				Welcome to <span class="text-accent drop-shadow-sm">MeriDawa</span>
			</h1>

			<p class="mb-8 text-center text-xl font-medium tracking-wide text-text-muted">
				Your one-stop solution for choosing the right medicine.
			</p>

			<p class="text-center text-lg leading-relaxed text-text-base">
				A tool which helps you choose the correct medicine based on your budget, doctor
				recommendation, brand preference and community of professional doctors and pharmacists. We
				are here to help you make informed decisions about your health and well-being.
			</p>

			<div class="mt-10 flex flex-wrap justify-center gap-4">
				<button
					class="hover:bg-opacity-80 rounded-full bg-accent px-8 py-3 font-semibold text-background shadow-lg transition-transform hover:-translate-y-0.5 focus:ring-2 focus:ring-accent focus:outline-none"
					onclick={focusSearch}
				>
					Find Medicine
				</button>
				<button
					class="rounded-full border border-primary bg-surface/50 px-8 py-3 font-semibold text-text-base backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-primary/50 focus:ring-2 focus:ring-white/50 focus:outline-none"
				>
					Learn More
				</button>
			</div>
		</div>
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
	.bg-accent {
		background-color: var(--color-accent);
	}
	.text-background {
		color: var(--color-background);
	}
	.hover\:shadow-accent\/30:hover {
		box-shadow:
			0 4px 6px -1px rgba(79, 209, 197, 0.3),
			0 2px 4px -1px rgba(79, 209, 197, 0.3);
	}
	.focus\:ring-accent:focus {
		--tw-ring-color: var(--color-accent);
	}
	.focus\:ring-offset-surface:focus {
		--tw-ring-offset-color: var(--color-surface);
	}
	.shadow-accent\/20 {
		box-shadow: 0 25px 50px -12px rgba(79, 209, 197, 0.2);
	}
	.bg-surface\/80 {
		background-color: rgba(45, 55, 72, 0.8);
	}
	.ring-primary {
		--tw-ring-color: var(--color-primary);
	}
	.text-accent {
		color: var(--color-accent);
	}
	.bg-surface\/50 {
		background-color: rgba(45, 55, 72, 0.5);
	}
	.hover\:bg-primary\/50:hover {
		background-color: rgba(74, 85, 104, 0.5);
	}
</style>
