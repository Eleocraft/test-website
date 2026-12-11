<script lang="ts">
  import { enhance } from '$app/forms';

  import type { PageProps } from './$types';
	let { form }: PageProps = $props();
</script>

<div class="content-div">
  <form method="POST" action="?/login_oidc" use:enhance>
  	<button>Log in oidc</button>
  </form>
  
  <form method="POST" action="?/login_local" use:enhance>
  	<label>
  		Email
  		<input name="email" type="email">
  	</label>
    {#if form}<p class="error">Error while trying to log in {form.message}</p>{/if}
    <br/>
  	<label>
  		Password
  		<input name="password" type="password">
  	</label>
    <br/>
  	<button>Log in as guest</button>

  </form>
</div>

<style>
  form {
    margin: 2rem;
  }
  label {
    color: white;
  }
  .error {
    color: darkred;
  }
</style>
