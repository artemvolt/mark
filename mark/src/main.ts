import { ViteSSG } from 'vite-ssg/single-page'
import App from './App.vue'
import PrimeVue from 'primevue/config';
import Button from "primevue/button"
import './sass/main.scss';
import Aura from '@primeuix/themes/aura';

export const createApp = ViteSSG(
    App,
    null,
    ({ app, router, initialState }) => {
        app.component('Button', Button);
        app.use(PrimeVue, {
            theme: {
                preset: Aura,
                options: {
                    prefix: 'p',
                    darkModeSelector: 'system',
                    cssLayer: false
                }
            }
        });
    },
);
