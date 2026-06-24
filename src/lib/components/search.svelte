<script lang="ts">
	let {
		placeholder = 'Search for medicines, generics, brands, or conditions...',
		onSubmit,
		query = $bindable()
	} = $props();
	let searchInput: HTMLInputElement;
</script>

<div class="w-full max-w-2xl">
	<form
		class="group relative flex w-full items-center"
		onsubmit={(event) => {
			event.preventDefault();
			onSubmit();
		}}
	>
		<svg
			class="pointer-events-none absolute left-4 h-5 w-5 text-text-muted"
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
			{placeholder}
			class="w-full rounded-full border border-primary bg-surface py-3 pl-11 pr-28 text-base text-text-base placeholder-text-muted transition-all focus:border-accent focus:ring-2 focus:ring-accent/50 focus:outline-none sm:pr-32"
		/>
		{#if query}
			<button
				type="button"
				aria-label="Clear search"
				class="absolute right-20 flex h-7 w-7 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-primary hover:text-text-base focus:ring-2 focus:ring-accent focus:outline-none sm:right-24"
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
			class="absolute right-1.5 top-1.5 bottom-1.5 flex items-center justify-center rounded-full bg-accent px-4 font-semibold text-background shadow-sm transition-colors hover:bg-opacity-80 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-surface focus:outline-none"
		>
			<svg
				class="h-5 w-5 sm:hidden"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				aria-hidden="true"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
				/>
			</svg>
			<span class="hidden sm:inline">Search</span>
		</button>
	</form>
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
	.placeholder-text-muted::placeholder {
		color: var(--color-text-muted);
	}
	.focus\:border-accent:focus {
		border-color: var(--color-accent);
	}
	.focus\:ring-accent\/50:focus {
		--tw-ring-color: rgba(79, 209, 197, 0.5);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
	.focus\:ring-accent:focus {
		--tw-ring-color: var(--color-accent);
	}
	.bg-accent {
		background-color: var(--color-accent);
	}
	.text-background {
		color: var(--color-background);
	}
	.focus\:ring-offset-surface:focus {
		--tw-ring-offset-color: var(--color-surface);
	}
</style>

