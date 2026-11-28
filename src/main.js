import {createApp} from 'vue';
import App from './App.vue';
import './styles.css';
import {vReveal} from './reveal';
import {initSmoothScroll} from './smooth-scroll';
import {initGsapScroll} from './gsap-setup';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

const app = createApp(App);

app.directive('reveal', vReveal);
app.mount('#app');

initSmoothScroll();

window.requestAnimationFrame(() => {
    initGsapScroll();
    ScrollTrigger.refresh();
});

window.addEventListener('labkonis:mock-navigate', () => {
    window.setTimeout(() => {
        ScrollTrigger.refresh();
    }, 120);
});
