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
	<!-- Modern Search Bar stacked cohesively above the hero card -->
	<div class="mb-10 w-full max-w-2xl transform transition-all duration-300 hover:scale-[1.01]">
		<form
			class="group relative flex w-full items-center"
			onsubmit={(event) => {
				event.preventDefault();
				submitSearch();
			}}
		>
			<svg
				class="absolute left-6 h-6 w-6 text-zinc-400 transition-colors group-focus-within:text-cyan-400"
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
				class="block w-full rounded-full border border-white/20 bg-white/10 py-5 pl-16 pr-36 text-lg text-white placeholder-zinc-400 shadow-xl backdrop-blur-xl transition-all focus:border-cyan-400 focus:bg-white/20 focus:outline-none focus:ring-4 focus:ring-cyan-400/20"
			/>
			<button
				type="submit"
				class="absolute bottom-2 right-2 top-2 rounded-full bg-cyan-500 px-6 font-semibold text-white shadow-md transition-all hover:bg-cyan-400 hover:shadow-cyan-500/30 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-zinc-800"
			>
				Search
			</button>
		</form>
	</div>

	<!-- Outer wrapper for the animated border, providing the masking and padding -->
	<div
		class="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3x-0.75 shadow-2xl shadow-cyan-900/30"
	>
		<div class="pointer-events-none absolute inset-0 z-0 rounded-3xl" aria-hidden="true">
			<div
				class="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-3xl"
				style="border:3px solid transparent; border-image: conic-gradient(from 0deg, #06b6d4, #22d3ee, #ffffff, #06b6d4) 1; border-radius:inherit; transform-origin:center;"
			></div>
		</div>

		<div
			class="relative z-20 w-full rounded-[22px] bg-white/10 px-6 py-10 shadow-inner ring-1 ring-white/20 backdrop-blur-xl md:px-12 md:py-14"
		>
			<div
				class="pointer-events-none absolute inset-0 rounded-[22px] border-t border-white/40"
			></div>

			<h1 class="mb-4 text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
				Welcome to <span class="text-cyan-400 drop-shadow-sm">MeriDawa</span>
			</h1>

			<p class="mb-8 text-center text-xl font-medium tracking-wide text-cyan-50">
				Your one-stop solution for choosing the right medicine.
			</p>

			<p class="text-center text-lg leading-relaxed text-zinc-100">
				A tool which helps you choose the correct medicine based on your budget, doctor
				recommendation, brand preference and community of professional doctors and pharmacists. We
				are here to help you make informed decisions about your health and well-being.
			</p>

			<div class="mt-10 flex flex-wrap justify-center gap-4">
				<button
					class="rounded-full bg-cyan-600 px-8 py-3 font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-300"
					onclick={focusSearch}
				>
					Find Medicine
				</button>
				<button
					class="rounded-full border border-white/30 bg-white/5 px-8 py-3 font-semibold text-white backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
				>
					Learn More
				</button>
			</div>
		</div>
	</div>
</div>
