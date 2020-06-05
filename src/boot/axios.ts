import axios, { AxiosInstance } from 'axios';
import { boot } from 'quasar/wrappers';
import { publicHTTP } from '../helpers/api-http';

declare module 'vue/types/vue' {
  interface Vue {
    $axios: AxiosInstance;
    $publicRequest: AxiosInstance;
  }
}

export default boot(({ Vue }) => {
  Vue.prototype.$axios = axios;
  Vue.prototype.$publicRequest = publicHTTP;
});
