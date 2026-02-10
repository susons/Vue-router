<template>
  <section>
    <h2>{{ teamName }}</h2>
    <ul>
      <user-item
        v-for="member in members"
        :key="member.id"
        :name="member.fullName"
        :role="member.role"
      ></user-item>
    </ul>
  </section>
</template>

<script>
import UserItem from "../users/UserItem.vue";

export default {
  components: {
    UserItem,
  },
  props: ["id"],
  inject: ["users", "teams"],
  data() {
    return {
      teamName: "",
      members: [],
    };
  },
  methods: {
    loadTeam() {
      const team = this.teams.find((i) => i.id === this.id);

      if (!team) return;

      const members = this.users.reduce((acc, cur) => {
        if (team.members.includes(cur.id)) return [...acc, cur];

        return acc;
      }, []);

      this.members = members;
      this.teamName = team.name;
    },
  },
  created() {
    this.loadTeam();
  },
  // beforeRouteUpdate(to, from, next){
  //   console.log("beforeRouteUpdate")
  //   this.loadTeam()
  //   next()
  // },
  watch: {
    id() {
      this.loadTeam();
    },
  },
};
</script>

<style scoped>
section {
  margin: 2rem auto;
  max-width: 40rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.26);
  padding: 1rem;
  border-radius: 12px;
}

h2 {
  margin: 0.5rem 0;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>
