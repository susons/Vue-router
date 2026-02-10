<template>
  <ul>
    <button @click="confirmInput">confirm</button>
    <button @click="saveChanges">save</button>
    <user-item
      v-for="user in users"
      :key="user.id"
      :name="user.fullName"
      :role="user.role"
    ></user-item>
  </ul>
</template>

<script>
import UserItem from "./UserItem.vue";

export default {
  components: {
    UserItem,
  },
  data() {
    return {
      saved: false,
    };
  },
  inject: ["users"],
  methods: {
    confirmInput() {
      this.$router.push("/teams");
    },
    saveChanges() {
      this.saved = true;
    },
  },
  beforeRouteEnter(to, from, next) {
    console.log("beforeroute enter");
    next();
  },
  beforeRouteLeave(to, from, next) {
    console.log("before route leave");
    if (this.saved) return next();

    const confirmLeave = confirm("sure you want to leave? ");
    next(confirmLeave);
  },
  unmounted() {
    console.log("unmounted");
  },
};
</script>

<style scoped>
ul {
  list-style: none;
  margin: 2rem auto;
  max-width: 20rem;
  padding: 0;
}
</style>
