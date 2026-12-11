<script lang="ts">
  import { enhance } from '$app/forms';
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
</style>
