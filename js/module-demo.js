import { sum, MODULE_NAME, formatCount } from './module-example.js';


console.info(`${MODULE_NAME} loaded (demo)`);
console.info('sum(2,3)=', sum(2, 3));


document.addEventListener('DOMContentLoaded', () => {
    const el = document.createElement('div');
    el.id = 'module-demo-info';
    el.style.display = 'none';
    el.textContent = `${MODULE_NAME} ready`;
    document.body.appendChild(el);
});
