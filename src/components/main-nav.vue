<template>
  <footer v-if="router.currentRoute.value.name !== 'Onboarding'" class="main-nav">
    <nav>
      <ul>
        <li v-for="{ key, title, pages, iconComponent } in tabs" :key>
          <router-link
            v-ripple
            :to="{ name: pages[0] }"
            class="nav-tab"
            :class="{ 'nav-tab--active': pages.includes(currentRoute) }"
          >
            <component :is="iconComponent" />
            {{ title }}
          </router-link>
        </li>
      </ul>
    </nav>
  </footer>
</template>
<script setup lang="ts">
import { computed, type Component } from "vue";
import { useI18n } from "vue-i18n";
import { RouterLink, useRouter } from "vue-router";
import { IconMoon2 } from "@tabler/icons-vue";
import { useSettingsStore } from "@/store/settings";
import type { RouteNamedKeys } from "@/types/router";
import IconCalendar from "./icons/icon-calendar.vue";
import IconComet from "./icons/icon-comet.vue";
import IconSettings from "./icons/icon-settings.vue";

interface TabEntry {
  key: string
  title: string
  pages: RouteNamedKeys[]
  iconComponent: Component
}

const router = useRouter();
const { t } = useI18n();
const { settings } = useSettingsStore();
if (!settings.value.onboarding) router.push({ name: "Onboarding" });

const currentRoute = computed(() => router.currentRoute.value.name?.toString() ?? "");

const tabs = computed<TabEntry[]>(() => [
  {
    key: "calendar",
    title: t("router.calendar"),
    pages: [
      "Calendar",
      "Calendar Week",
      "Calendar Month",
      "Calendar Year",
      "Holiday Slug",
      "Summoning Day Slug"
    ],
    iconComponent: IconCalendar
  },
  {
    key: "moonPhase",
    title: t("router.moonPhase"),
    pages: ["Moon Phase"],
    iconComponent: IconMoon2
  },
  {
    key: "constellations",
    title: t("router.constellations"),
    pages: ["Constellations", "Constellations Slug"],
    iconComponent: IconComet
  },
  {
    key: "settings",
    title: t("router.settings"),
    pages: ["Settings"],
    iconComponent: IconSettings
  }
]);
</script>
<style lang="scss">
.main-nav {
  position: sticky;
  bottom: 0;
  width: 100%;
  background-color: var(--color-background);
  border-top: var(--divider);
  opacity: 0.94;
  ul {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    align-items: start;
    justify-content: space-between;
    .nav-tab {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      align-items: center;
      justify-content: center;
      padding: 0.625rem 1rem;
      font-size: 0.688rem;
      font-weight: bold;
      color: var(--color-text);
      text-align: center;
      white-space: nowrap;
      opacity: 0.6;
      @media (width >= 768px) {
        flex-direction: row;
      }
      &--active {
        color: var(--color-accent);
        opacity: 1;
      }
    }
  }
}
</style>
