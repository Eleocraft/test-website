
<script lang="ts">
  import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<div class="content-div">
  <h1>Hello {data.name}</h1>
  
  <p>
    Your username is {data.username}
  </p>
  <p>
    Your email is {data.email}
  </p>
</div>
