<script>
    let { data } = $props();
    console.log(data);
</script>


<p>
    {#if data}
        <h1 class="text-3xl font-bold mb-4">{data.medicine_name} ({data.brand_name})</h1>
        <p class="mb-4">{data.description}</p>
        <h2 class="text-2xl font-semibold mb-2">Side Effects:</h2>
        <ul class="list-disc list-inside">
            {#each data.side_effects as effect}
                <li>{effect}</li>
            {/each}
        </ul>
    {:else}
        <p>Medicine not found.</p>
    {/if}
</p>