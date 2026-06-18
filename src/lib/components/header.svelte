<script lang="ts">
	import { resolve } from '$app/paths';

	let { signedIn = true } = $props();
	let menuOpen: boolean = $state(false);
	let profileOpen: boolean = $state(false);

	const headerLocations = [
		{ name: 'Search', href: '/search' },
		{ name: 'Medicines', href: '/medicine' },
		{ name: 'Manufacturers', href: '/manufacturer' },
		{ name: 'Report', href: '/#report/' },
		{ name: 'About', href: '/#about/' }
	] as const;
</script>

<header class="bg-zinc-700 text-white">
	<nav class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
		<a href={resolve('/')} class="group flex items-center gap-3 no-underline">
			<!-- person-in-control-of-medicine icon -->
			<!-- Hand grabbing a bottle logo (simplified, readable at small sizes) -->
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 40 40"
				class="h-10 w-10 transform transition-transform duration-200 group-hover:scale-105"
				role="img"
				aria-labelledby="logoTitle"
			>
				<title id="logoTitle">MeriDawa — choose your medicine</title>
				<defs>
					<linearGradient id="selGrad" x1="0" x2="0" y1="0" y2="1">
						<stop offset="0%" stop-color="#22d3ee" />
						<stop offset="100%" stop-color="#0891b2" />
					</linearGradient>
				</defs>

				<!-- left bottle — muted, unchosen -->
				<rect x="5" y="15" width="5" height="3" rx="1" fill="#64748b" />
				<rect x="4" y="17" width="7" height="18" rx="1.5" fill="#94a3b8" />

				<!-- right bottle — muted, unchosen -->
				<rect x="30" y="15" width="5" height="3" rx="1" fill="#64748b" />
				<rect x="29" y="17" width="7" height="18" rx="1.5" fill="#94a3b8" />

				<!-- center bottle — selected, taller, cyan, with checkmark -->
				<rect x="15" y="6" width="10" height="5" rx="1.5" fill="#0ea5e9" />
				<rect x="14" y="10" width="12" height="26" rx="2" fill="url(#selGrad)" />
				<!-- tablet dots on center bottle -->
				<circle cx="20" cy="17" r="1.2" fill="white" opacity="0.9" />
				<circle cx="20" cy="22" r="1.2" fill="white" opacity="0.9" />
				<circle cx="20" cy="27" r="1.2" fill="white" opacity="0.9" />
				<!-- checkmark at bottom of center bottle to signal "chosen" -->
				<path
					d="M16 32 L19 35.5 L24 29"
					stroke="white"
					stroke-width="1.8"
					stroke-linecap="round"
					stroke-linejoin="round"
					fill="none"
				/>
			</svg>

			<span class="relative h-10 w-36 overflow-hidden">
				<span
					class="absolute inset-0 flex items-center font-display text-2xl font-semibold tracking-tight text-white transition-all duration-300 group-hover:-translate-y-6 group-hover:opacity-0"
				>
					Meri<span class="text-cyan-400">Dawa</span>
				</span>
				<span
					class="absolute inset-0 flex translate-y-6 items-center justify-end opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
					style="font-family: 'Noto Nastaliq Urdu', serif; font-size: 1.3rem; font-weight: 700; direction: rtl;"
					><span style="color: white;">میری</span><span style="color: #22d3ee;"> دوا</span></span
				>
			</span>
		</a>

		<div class="hidden gap-6 text-lg font-medium md:flex">
			{#each headerLocations as {name, href}, _i (href)}
				<a href={resolve(href)} class="transition-colors hover:text-cyan-300">{name}</a>
			{/each}
		</div>

		<div class="hidden items-center gap-4 md:flex">
			{#if signedIn}
				<div class="relative">
					<button
						class="flex items-center gap-2 rounded-full bg-zinc-600 py-1 pr-3 pl-1 transition-colors hover:bg-zinc-500 focus:ring-2 focus:ring-cyan-300 focus:outline-none"
						aria-haspopup="true"
						aria-expanded={profileOpen}
						onclick={() => (profileOpen = !profileOpen)}
					>
						<span
							class="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-600 text-sm font-bold text-white shadow-sm"
							>U</span
						>
						<span class="text-sm font-medium text-white">Profile</span>
						<svg
							class={`h-4 w-4 text-zinc-300 transition-transform ${profileOpen ? 'rotate-180' : ''}`}
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M19 9l-7 7-7-7"
							/>
						</svg>
					</button>
					{#if profileOpen}
						<div
							class="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none"
						>
							<a
								href="#dashboard"
								class="block px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100"
								>Dashboard</a
							>
							<a
								href="#setting"
								class="block px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100"
								>Settings</a
							>
							<hr class="my-1 border-gray-200" />
							<a
								href="#signout"
								class="block px-4 py-2 text-sm text-red-600 transition-colors hover:bg-gray-100"
								>Sign Out</a
							>
						</div>
					{/if}
				</div>
			{:else}
				<a
					href="#signin"
					class="inline-flex items-center justify-center rounded-md bg-cyan-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-cyan-700 focus:ring-2 focus:ring-cyan-300 focus:outline-none"
					>Sign in</a
				>
				<a
					href="#signup"
					class="inline-flex items-center justify-center rounded-md border border-cyan-500 px-4 py-2 text-sm font-medium text-cyan-100 hover:bg-cyan-600 hover:text-white focus:ring-2 focus:ring-cyan-300 focus:outline-none"
					>Sign Up</a
				>
			{/if}
		</div>

		<button
			class="inline-flex items-center justify-center rounded-md p-2 hover:bg-zinc-600 md:hidden"
			aria-label="Toggle menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			{#if menuOpen}
				<!-- X icon -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			{:else}
				<!-- Hamburger -->
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-6 w-6"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h16M4 18h16"
					/>
				</svg>
			{/if}
		</button>
	</nav>

	{#if menuOpen}
		<div class="border-t border-zinc-600 bg-zinc-700 md:hidden">
			<div class="space-y-2 px-4 pt-2 pb-4">
				<a href="#home" class="block text-white">Home</a>
				<a href="#report" class="block text-white">Report</a>
				<a href="#about" class="block text-white">About</a>
				{#if signedIn}
					<div class="mt-2 border-t border-zinc-600 pt-3 pb-2">
						<div class="mb-2 flex items-center px-4">
							<div
								class="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 font-bold text-white shadow-sm"
							>
								U
							</div>
							<div class="ml-3">
								<div class="text-base font-medium text-white">My Account</div>
							</div>
						</div>
						<a
							href="#dashboard"
							class="block px-4 py-2 text-zinc-300 transition-colors hover:bg-zinc-600 hover:text-white"
							>Dashboard</a
						>
						<a
							href="#settings"
							class="block px-4 py-2 text-zinc-300 transition-colors hover:bg-zinc-600 hover:text-white"
							>Settings</a
						>
						<a
							href="#signout"
							class="block px-4 py-2 text-red-400 transition-colors hover:bg-zinc-600 hover:text-red-300"
							>Sign Out</a
						>
					</div>
				{:else}
					<a
						href="#signin"
						class="block w-full rounded-md bg-cyan-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-cyan-700"
						>Sign in</a
					>
					<a
						href="#signup"
						class="block w-full rounded-md border border-cyan-500 px-4 py-2 text-center text-sm font-medium text-cyan-100 hover:bg-cyan-600 hover:text-white"
						>Sign Up</a
					>
				{/if}
			</div>
		</div>
	{/if}
</header>
