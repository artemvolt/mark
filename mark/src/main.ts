import { ViteSSG } from 'vite-ssg/single-page'
import ElementPlus from 'element-plus'
import App from './App.vue'

export const createApp = ViteSSG(
    App,
    {},
    ({ app, router, initialState }) => {
        app.use(ElementPlus);
    },
);
