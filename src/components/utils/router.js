import { createWebHistory, createRouter } from "vue-router";
import UsersList from "../users/UsersList.vue";
import UsersFooter from "../users/UsersFooter.vue";
import TeamsList from "../teams/TeamsList.vue";
import TeamsFooter from "../teams/TeamsFooter.vue";
import TeamMembers from "../teams/TeamMembers.vue";
import NotFound from "../notFound/NotFound.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/teams" },
    {
      // component: UsersList,
      components: {
        default: UsersList,
        footer: UsersFooter,
      },
      meta: { needsAuth: true },
      path: "/users",
      beforeEnter(to, from, next) {
        console.log("users before enter");
        next();
      },
    },
    {
      path: "/teams",
      // component: TeamsList,
      components: {
        default: TeamsList,
        footer: TeamsFooter,
      },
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
  linkActiveClass: "active",
  scrollBehavior(to, from, savedPosition) {
    console.log(to, from, savedPosition);
    if (savedPosition) return savedPosition;

    return {
      left: 0,
      top: 0,
    };
  },
});

router.beforeEach((to, from, next) => {
  console.log("global before each");
  console.log(to, from);
  if (to.name === "team") return next();

  // next({ name: "team", params: { id: "t2" } });
  next();
});

router.afterEach((to, from) => {
  //send analytics to somewhere
});

export default router;
