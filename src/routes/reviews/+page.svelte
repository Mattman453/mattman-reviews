<script>
    import { onMount } from 'svelte';

    let { data } = $props();

    let reviews = $state();

    onMount(() => {
        reviews = data.reviews;
    });
</script>

<svelte:head>
    <title>Game Reviews</title>
</svelte:head>

<div class="review-grid">
    {#each reviews as review (review._id)}
        <a class="game-box flex align-items-center justify-content-center" href="/reviews/{review.link}">
            <div class="game-logo flex align-items-center justify-content-center">
                {#if review.image}
                    <img src="{review.image}" alt="{review.game} Logo"/>
                {:else}
                    <i class="fa-solid fa-image"></i>
                {/if}
            </div>
            <div class="game-text flex justify-content-space-between align-items-center">
                <hr style="width: 100%; margin: 0; color: black; border-style: solid;">
                <div>{review.game}</div>
            </div>
        </a>
    {/each}
</div>

<style lang="scss">
    .review-grid {
        margin: 1em;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));

        @media screen and (max-width: $mobileVW) {
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        }

        .game-box {
            border: 2px solid black;
            border-radius: 1.5em;
            flex-direction: column;
            max-width: 350px;

            .game-text {
                font-size: x-large;
                flex-direction: column;
                width: 100%;
            }

            .game-logo {
                height: 200px;
                max-height: 200px;

                .fa-image {
                    font-size: xx-large;
                }
            }
        }
    }

    a {
        color: black;
        text-decoration: none;
    }
</style>
