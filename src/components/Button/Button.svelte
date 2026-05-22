<script lang="ts">
	import './Button.less'

  /**
   * Props
   */
	export let variant: 'primary' | 'secondary' | 'ghost' = 'primary'
	export let size: 'sm' | 'md' | 'lg' = 'md'
	export let disabled: boolean = false

  /**
   * Events
   */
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
