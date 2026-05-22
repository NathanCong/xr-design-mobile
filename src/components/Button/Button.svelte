<script lang="ts">
	// Import component styles (extracted to a separate less file)
	import './Button.less'

	export let variant: 'primary' | 'secondary' | 'ghost' = 'primary'
	export let size: 'sm' | 'md' | 'lg' = 'md'
	export let disabled: boolean = false

	// New API: use a callback prop instead of the deprecated `createEventDispatcher`
	export let onClick: ((e: MouseEvent) => void) | undefined = undefined

	function handleClick(e: MouseEvent) {
		if (disabled) return
		onClick?.(e)
	}
</script>

<button
	class="btn {variant} {size}"
	on:click={handleClick}
	{disabled}
	aria-disabled={disabled}
>
	<slot>Button</slot>
</button>

<!-- component styles are imported from Button.less -->
