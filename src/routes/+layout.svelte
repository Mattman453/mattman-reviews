<script>
	import favicon from '#lib/assets/favicon.svg';
    import { fly, scale } from 'svelte/transition';
    import { isMobile, windowInnerWidth } from '../stores.js';
    import { cubicIn, cubicOut } from 'svelte/easing';

	let { children } = $props();
	let navigator = $state(false);
	let navigatorDuration = 300;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<script src="https://kit.fontawesome.com/0cdd07cc84.js" crossorigin="anonymous"></script>
	<title>Mattman453's Home</title>
</svelte:head>

<div class="header flex justify-content-space-between align-items-center">
	<!-- svelte-ignore a11y_consider_explicit_label -->
	<button class="navigator-button" onclick={() => navigator = !navigator}>
		{#if !navigator}
			<i in:scale={{ delay: navigatorDuration, duration: navigatorDuration, easing: cubicOut }} out:scale={{ duration: navigatorDuration, easing: cubicIn }} class="fa-solid fa-bars"></i>
		{:else}
			<i in:scale={{ delay: navigatorDuration, duration: navigatorDuration, easing: cubicOut }} out:scale={{ duration: navigatorDuration, easing: cubicIn }} class="fa-solid fa-xmark"></i>
		{/if}
	</button>
	<div></div>
</div>

{#if navigator}
	<div class="menu-background" transition:fly={{ x: -$windowInnerWidth, duration: navigatorDuration * 2, easing: cubicOut}}></div>
	<div class="menu flex" transition:fly={{ x: $isMobile ? -$windowInnerWidth : -400, duration: navigatorDuration * 2, easing: cubicOut}}>
		<a class="title-3" href="/">Home</a>
		<a class="title-3" href="/reviews">Reviews</a>
	</div>
{/if}

{@render children()}

<style lang="scss">
	.header {
		z-index: 9997;
		background: white;
		box-sizing: border-box;
		position: sticky;
		top: 0;
		height: 2.5em;
		margin: 0;
		box-shadow: 0 1px 15px;

		.navigator-button {
			margin: 0 0.5em;
			height: inherit;
			position: relative;
			display: flex;
			align-items: center;
			padding: 0;
			border: 0;
			cursor: pointer;

			.fa-bars, .fa-xmark {
				position: absolute;
				left: 0;
				font-size: 1.5em;
			}
		}
	}

	.menu-background {
		z-index: 1000;
		position: fixed;
		top: 2.5em;
		left: 0;
		width: 100vw;
		height: 100vh;
		background: black;
		opacity: 0.4;
	}

	.menu {
		z-index: 1001;
		position: fixed;
		top: 2.5em;
		left: 0;
		height: 100vh;
		width: 400px;
		background: white;
		flex-direction: column;
		padding: 1em 0 0 1em;
		gap: 1em;

		@media screen and (max-width: $mobileVW) {
			width: 100vw;
		}
	}

	.title-3 {
		color: inherit;
		text-decoration: none;
		font-size: 24px;
		font-style: none;
	}
</style>
