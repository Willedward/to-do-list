//index.js
import {greeting} from './test.js';
import './style.css';

import {start, submitted_form_todo, submitted_form_cat, cancel_form, change_event, see_detail, first_load, task_particulars} from './start.js';
import { renderSidebar } from './UI.js';
import { load } from './storage.js';
document.addEventListener("DOMContentLoaded", () => {
  
  renderSidebar();
  first_load();
  start();
  submitted_form_todo();
    cancel_form();
    submitted_form_cat();
    change_event();
    task_particulars();
});
console.log(greeting);