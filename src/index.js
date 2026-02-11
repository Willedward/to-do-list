import {greeting} from './test.js';
import './style.css';

import {start, submitted_form_todo, submitted_form_cat, cancel_form} from './start.js';
document.addEventListener("DOMContentLoaded", () => {
  start();
  submitted_form_todo();
    cancel_form();
    submitted_form_cat();
});
console.log(greeting);