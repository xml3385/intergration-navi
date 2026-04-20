import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import router from './router'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import '@/assets/style/index.less'
import 'virtual:uno.css'

const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.use(createPinia().use(piniaPluginPersistedstate))

app.mount('#app')
