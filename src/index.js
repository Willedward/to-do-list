//index.js
import {greeting} from './test.js';
import './style.css';

import {start, submitted_form_todo, submitted_form_cat, cancel_form, change_event, see_detail, first_load, task_particulars, display_each_event_task} from './start.js';
import { renderSidebar } from './UI.js';
import { load } from './storage.js';
document.addEventListener("DOMContentLoaded", () => {
  
  load();
  renderSidebar();
  display_each_event_task('All');
  start();
  submitted_form_todo();
    cancel_form();
    submitted_form_cat();
    change_event();
    task_particulars();
});
console.log(greeting);