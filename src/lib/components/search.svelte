<script>
	let { placeholder = 'Search for medicines, generics, brands, or conditions...', onSubmit, query= $bindable() } =
		$props();
	let searchInput;
</script>

<div class="mb-10 w-full max-w-2xl transform transition-all duration-300 hover:scale-[1.01]">
	<form
		class="group relative flex w-full items-center"
		onsubmit={(event) => {
			event.preventDefault();
			onSubmit();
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
			{placeholder}
			class="block w-full rounded-full border border-white/20 bg-white/10 py-5 pr-36 pl-16 text-lg text-white placeholder-zinc-400 shadow-xl backdrop-blur-xl transition-all focus:border-cyan-400 focus:bg-white/20 focus:ring-4 focus:ring-cyan-400/20 focus:outline-none"
		/>
		<button
			type="submit"
			class="absolute top-2 right-2 bottom-2 rounded-full bg-cyan-500 px-6 font-semibold text-white shadow-md transition-all hover:bg-cyan-400 hover:shadow-cyan-500/30 focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-zinc-800 focus:outline-none"
		>
			Search
		</button>
	</form>
</div>

