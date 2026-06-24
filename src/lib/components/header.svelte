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
		{ name: 'About', href: '/about/' }
	] as const;
</script>

<header class="bg-surface text-text-base shadow-md">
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
						<stop offset="0%" stop-color="var(--color-accent)" />
						<stop offset="100%" stop-color="#38b2ac" />
					</linearGradient>
				</defs>

				<!-- left bottle — muted, unchosen -->
				<rect x="5" y="15" width="5" height="3" rx="1" fill="var(--color-primary)" />
				<rect x="4" y="17" width="7" height="18" rx="1.5" fill="var(--color-secondary)" />

				<!-- right bottle — muted, unchosen -->
				<rect x="30" y="15" width="5" height="3" rx="1" fill="var(--color-primary)" />
				<rect x="29" y="17" width="7" height="18" rx="1.5" fill="var(--color-secondary)" />

				<!-- center bottle — selected, taller, accent, with checkmark -->
				<rect x="15" y="6" width="10" height="5" rx="1.5" fill="var(--color-accent)" />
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
					class="absolute inset-0 flex items-center font-display text-2xl font-semibold tracking-tight text-text-base transition-all duration-300 group-hover:-translate-y-6 group-hover:opacity-0"
				>
					Meri<span class="text-accent">Dawa</span>
				</span>
				<span
					class="absolute inset-0 flex translate-y-6 items-center justify-end opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
					style="font-family: 'Noto Nastaliq Urdu', serif; font-size: 1.3rem; font-weight: 700; direction: rtl;"
					><span style="color: var(--color-text-base);">میری</span><span style="color: var(--color-accent);"> دوا</span></span
				>
			</span>
		</a>

		<div class="hidden gap-6 text-lg font-medium md:flex">
			{#each headerLocations as {name, href}, _i (href)}
				<a href={resolve(href)} class="transition-colors hover:text-accent">{name}</a>
			{/each}
		</div>

		<div class="hidden items-center gap-4 md:flex">
			{#if signedIn}
				<div class="relative">
					<button
						class="flex items-center gap-2 rounded-full bg-primary py-1 pr-3 pl-1 transition-colors hover:bg-secondary focus:ring-2 focus:ring-accent focus:outline-none"
						aria-haspopup="true"
						aria-expanded={profileOpen}
						onclick={() => (profileOpen = !profileOpen)}
					>
						<span
							class="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-background shadow-sm"
							>U</span
						>
						<span class="text-sm font-medium text-text-base">Profile</span>
						<svg
							class={`h-4 w-4 text-text-muted transition-transform ${profileOpen ? 'rotate-180' : ''}`}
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
							class="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-md bg-surface py-1 shadow-lg ring-1 ring-black/20 focus:outline-none"
						>
							<a
								href="#dashboard"
								class="block px-4 py-2 text-sm text-text-base transition-colors hover:bg-primary"
								>Dashboard</a
							>
							<a
								href="#setting"
								class="block px-4 py-2 text-sm text-text-base transition-colors hover:bg-primary"
								>Settings</a
							>
							<hr class="my-1 border-primary" />
							<a
								href="#signout"
								class="block px-4 py-2 text-sm text-red-400 transition-colors hover:bg-primary"
								>Sign Out</a
							>
						</div>
					{/if}
				</div>
			{:else}
				<a
					href="#signin"
					class="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-background shadow-sm hover:bg-opacity-80 focus:ring-2 focus:ring-accent focus:outline-none"
					>Sign in</a
				>
				<a
					href="#signup"
					class="inline-flex items-center justify-center rounded-md border border-accent px-4 py-2 text-sm font-medium text-accent hover:bg-accent hover:text-background focus:ring-2 focus:ring-accent focus:outline-none"
					>Sign Up</a
				>
			{/if}
		</div>

		<button
			class="inline-flex items-center justify-center rounded-md p-2 hover:bg-primary md:hidden"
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
		<div class="border-t border-primary bg-surface md:hidden">
			<div class="space-y-2 px-4 pt-2 pb-4">
				<a href="#home" class="block text-text-base">Home</a>
				<a href="#report" class="block text-text-base">Report</a>
				<a href="#about" class="block text-text-base">About</a>
				{#if signedIn}
					<div class="mt-2 border-t border-primary pt-3 pb-2">
						<div class="mb-2 flex items-center px-4">
							<div
								class="flex h-10 w-10 items-center justify-center rounded-full bg-accent font-bold text-background shadow-sm"
							>
								U
							</div>
							<div class="ml-3">
								<div class="text-base font-medium text-text-base">My Account</div>
							</div>
						</div>
						<a
							href="#dashboard"
							class="block px-4 py-2 text-text-muted transition-colors hover:bg-primary hover:text-text-base"
							>Dashboard</a
						>
						<a
							href="#settings"
							class="block px-4 py-2 text-text-muted transition-colors hover:bg-primary hover:text-text-base"
							>Settings</a
						>
						<a
							href="#signout"
							class="block px-4 py-2 text-red-400 transition-colors hover:bg-primary hover:text-red-300"
							>Sign Out</a
						>
					</div>
				{:else}
					<a
						href="#signin"
						class="block w-full rounded-md bg-accent px-4 py-2 text-center text-sm font-medium text-background hover:bg-opacity-80"
						>Sign in</a
					>
					<a
						href="#signup"
						class="mt-2 block w-full rounded-md border border-accent px-4 py-2 text-center text-sm font-medium text-accent hover:bg-accent hover:text-background"
						>Sign Up</a
					>
				{/if}
			</div>
		</div>
	{/if}
</header>
<style>
	header {
		background-color: var(--color-surface);
		color: var(--color-text-base);
	}
	.text-accent {
		color: var(--color-accent);
	}
	.hover\:text-accent:hover {
		color: var(--color-accent);
	}
	.bg-primary {
		background-color: var(--color-primary);
	}
	.hover\:bg-secondary:hover {
		background-color: var(--color-secondary);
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
	.text-text-base {
		color: var(--color-text-base);
	}
	.text-text-muted {
		color: var(--color-text-muted);
	}
	.bg-surface {
		background-color: var(--color-surface);
	}
	.hover\:bg-primary:hover {
		background-color: var(--color-primary);
	}
	.border-primary {
		border-color: var(--color-primary);
	}
	.border-accent {
		border-color: var(--color-accent);
	}
	.hover\:bg-accent:hover {
		background-color: var(--color-accent);
	}
	.hover\:text-background:hover {
		color: var(--color-background);
	}
</style>
