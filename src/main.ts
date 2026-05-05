import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css';
import './style.css';
import router from "./routers/route";
import { Kudo } from "./kudo";
import { useClassStore } from "./modules/class.store";
import ToastService from 'primevue/toastservice';
import ECharts from 'vue-echarts';
import { CanvasRenderer } from 'echarts/renderers';
import * as echarts from 'echarts/core';
import { GridComponent, TitleComponent } from 'echarts/components';
import { BarChart } from "echarts/charts";

const pinia = createPinia();
echarts.use([CanvasRenderer, TitleComponent, GridComponent, BarChart]);

createApp(App).use(router).use(pinia).use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.kudo-dark',
    }
  }
}).use(ToastService).component('v-chart', ECharts).mount("#app");

const kudo = new Kudo();
kudo.init();
const classStore = useClassStore();
console.log(classStore.students);

