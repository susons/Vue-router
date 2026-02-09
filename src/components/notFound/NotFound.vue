<template>
  <h3>Page {{ notFound }} not found</h3>
  <p><router-link to="/teams">Back to teams</router-link></p>
</template>

<script>
export default {
  props: {
    notFound: String,
  },
};
</script>
