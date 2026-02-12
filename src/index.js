import {greeting} from './test.js';
import './style.css';

import {start, submitted_form_todo, submitted_form_cat, cancel_form, change_event, see_detail} from './start.js';
import { renderSidebar } from './UI.js';
document.addEventListener("DOMContentLoaded", () => {
  renderSidebar();
  start();
  submitted_form_todo();
    cancel_form();
    submitted_form_cat();
    change_event();
    see_detail();
});
console.log(greeting);