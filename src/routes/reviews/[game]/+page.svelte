<script>
    import { marked } from 'marked';
    import { onMount } from 'svelte';

    let { data } = $props();

    let content = $state("");

    onMount(async () => {
        content = await marked.parse(data.review.content);
    });
</script>

<svelte:head>
    <title>{data.review.game} Review</title>
</svelte:head>

{#if data.review.image}
    <div class="flex justify-content-center">
        <img src="{data.review.image}" alt="{data.review.game} Logo">
    </div>
{/if}

<div class="game-title flex justify-content-center">
    {data.review.game}
</div>

<hr>

<div class="game-text">
    {@html content}
</div>

<style lang="scss">
    .game-title {
        margin: 1em 0;
        font-size: 30px;
    }

    .game-text {
        margin: 1em;
        font-size: 18px;
    }
</style>
