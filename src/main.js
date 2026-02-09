import { createApp } from "vue";
import { createWebHistory, createRouter } from "vue-router";

import App from "./App.vue";
import TeamsList from "./components/teams/TeamsList.vue";
import UsersList from "./components/users/UsersList.vue";
import TeamMembers from "./components/teams/TeamMembers.vue";
import NotFound from "./components/notFound/NotFound.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/teams" },
    {
      component: UsersList,
      path: "/users",
    },
    {
      path: "/teams",
      component: TeamsList,
      children: [
        {
          name: "team",
          component: TeamMembers,
          path: ":id",
          props: true,
        },
      ],
    },

    { path: "/:notFound(.*)", component: NotFound, props: true },
  ],
});

const app = createApp(App);

app.use(router);

app.mount("#app");
