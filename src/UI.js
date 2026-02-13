//ui.js
import {format, parseISO } from 'date-fns';
import { find_task } from './library.js';
import { task_lib } from './library.js';
export function create_proj_btn(name){
    const events = document.querySelector('.events');
    if(!events){
        console.log('no events found!');
        return;
    }
    const li = document.createElement('li');
    events.appendChild(li);
    li.classList.add('categories');
    const btn = document.createElement('button');
    btn.classList.add('cat-button');
    btn.textContent = name;
    li.appendChild(btn);
};

export function renderSidebar() {
  const sidebar = document.querySelector("#sidebar");

  let events = document.querySelector(".events");

  if (!events) {
    events = document.createElement("ul");
    events.classList.add("events");
    sidebar.appendChild(events);
  }
};


export function priority_adder(task, block){
    const curr_priority = task.get_priority();
    if(curr_priority == 'low'){
        block.classList.add('low');
    }else if(curr_priority == 'med'){
        block.classList.add('med');
    }else if(curr_priority == 'high') block.classList.add('high');
    return;
}

function date_converter(date){
    
    const displayDate = format(parseISO(date), "dd MMM yyyy");
    return displayDate;
}

export function render_task(task){
    const task_holder = document.querySelector('.task-holder');
    if(!task_holder){
        console.log('task holder not avail');
    }
    
    const tasks = document.createElement('div');
    tasks.dataset.id = task.id;
    tasks.classList.add('tasks');
    const left = document.createElement('div');
    const right = document.createElement('div');
    left.classList.add('left');
    right.classList.add('right');
    tasks.appendChild(left);
    tasks.appendChild(right);
    

    const checklistdiv = document.createElement('div');
    const tasktitle = document.createElement('div');
    checklistdiv.classList.add('checklist');
    tasktitle.classList.add('task-title');
    tasktitle.textContent = task.get_title();

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('checker');

    checklistdiv.appendChild(checkbox);
    left.appendChild(checklistdiv);
    left.appendChild(tasktitle);

    //right side
    const date = document.createElement('div');
    date.classList.add('due_date');
    date.textContent = date_converter(task.get_date());
    right.appendChild(date);
    const btn = document.createElement('button');
    btn.classList.add('details');
    btn.textContent = '...';
    btn.id = task.id;
    right.appendChild(btn);

    priority_adder(task, tasks);
    task_holder.appendChild(tasks);
}

export function delete_task(task_dom){
    task_dom.remove();
}

export function delete_content(){
    const task_holder = document.querySelector('.task-holder');
    task_holder.innerHTML = "";
}

export function adding_choices_cat(catname){
    const selected = document.querySelector('#category-select');
    const selected2 = document.querySelector('#category-select-edit');
    const option = document.createElement('option');
    option.value = catname;
    option.textContent = catname;
    selected.appendChild(option);
    selected2.appendChild(option);
    return;
}

export function display_event(eventname){
    const topbartitle = document.querySelector('.topbar-title');
    topbartitle.textContent = eventname;
}

export function show_modal(curr_task){
    const title_edit = document.querySelector('#task-title-edit');
    const date_edit = document.querySelector('#due-date-edit');
    const selected = document.querySelector('#priority-edit');
    selected.value = curr_task.get_priority();

    title_edit.value = curr_task.get_title();
    date_edit.value = curr_task.get_date();
    const text = document.querySelector('#description-edit');
    text.value = curr_task.get_desc();

    const category_select = document.querySelector('#category-select-edit');
    category_select.value = curr_task.get_category();
    const curr_modal = document.getElementById('edit');
    curr_modal.showModal();
}

export function modify_task_ui(state, title_to_scratch){
    console.log('success');
    if(state == true){
        title_to_scratch.classList.add('completed');
        console.log('hello');}
    else{
        title_to_scratch.classList.remove('completed');
    }

}

export function rebuild_sidebar_and_select() {
    const events = document.querySelector('.events');
    const select = document.querySelector('#category-select');

    events.innerHTML = '';
    select.innerHTML = '';
    create_proj_btn('All');
    console.log(task_lib);
    task_lib.forEach(cat => {
        create_proj_btn(cat.return_name());

        const option = document.createElement('option');
        option.value = cat.return_name();
        option.textContent = cat.return_name();
        select.appendChild(option);
    });
}
