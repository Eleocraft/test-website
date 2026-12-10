<script lang="ts">
  import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<h1>Login complete. Token: {data.token}</h1>
