<template>
  <div class="tw-flex-1 tw-flex tw-flex-col tw-items-center">
    <div
      class="tw-flex-1 tw-max-w-md tw-w-full tw-flex tw-flex-col tw-justify-center tw-px-4 tw-py-4"
    >
      <WelcomeIntro class="tw-py-4" />
      <div>
        <ul>
          <li>
            <q-btn
              no-caps
              unelevated
              padding="sm"
              class="full-width"
              color="blue-grey-10"
              text-color="white"
              label="Ver Ofertas"
              :to="{ name: 'shop-home' }"
            />
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import WelcomeIntro from "./Welcome/WelcomeIntro.vue";

export default Vue.extend({
  components: {
    WelcomeIntro
  }
});
</script>
