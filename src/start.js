//start.js

import './style.css';
import {task_lib, update_cat_location} from './library.js';
import { add_category } from './category.js';
import { create_task } from './addtodo.js';
import { add_to_coll, find_task, remove_from_coll } from './library.js';
import { render_task, delete_content, adding_choices_cat, display_event, show_modal, delete_task, modify_task_ui } from './UI.js';
import { update_localstorage, get_tasklib, load } from './storage.js';

export function first_load(){
    load();
    display_each_event_task('All');
}

export function start(){
    const dialog = document.querySelector('#form');
    const openbutton = document.querySelector('.add');
    openbutton.addEventListener('click', (e)=>{
        dialog.showModal();
    })
    
    //make new cat
    const add_proj_btn = document.querySelector('#add-cat');
    const dialog_cat = document.querySelector('#category');
    add_proj_btn.addEventListener('click', (e)=>{
        dialog_cat.showModal();
    })
    console.log(task_lib);
}
//need to rerender everything

export function see_detail(){
    const dialog = document.querySelector('#edit');
    const tasks = document.querySelector('.task-holder');
    let activeID = null;
    let curr_dom = null;
    let curr_task = null;
    //get_tasklib();
    tasks.addEventListener('click', (e)=>{
        const btn = e.target.closest('.details');
        if(!btn){return;}
        console.log(btn.id);
        const dom = btn.closest('.tasks');
        curr_dom = dom;
        const domId = dom.dataset.id;
        activeID = domId;
        curr_task = find_task(btn.id);
        show_modal(curr_task);
    });
    //still need to add event listener for deleting todo
    const delbtn = document.querySelector('.delete-btn');
    const form = document.querySelector('#todo-form-edit');
    delbtn.addEventListener('click', (e)=>{
        form.reset();
        dialog.close();
        const curr_task = find_task(activeID);
        remove_from_coll(curr_task);
        delete_task(curr_dom);
        update_localstorage(task_lib);
    });
    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const title_edit = document.querySelector('#task-title-edit').value;
        const date_edit = document.querySelector('#due-date-edit').value;
        const priority_edit = document.querySelector('#priority-edit').value;
        const desc_edit = document.querySelector('#description-edit').value;
        const cat_edit = document.querySelector('#category-select-edit').value;
        let prev_cat = curr_task.get_category();
        curr_task.update_info(title_edit, date_edit, priority_edit, desc_edit, cat_edit);
        let curr_cat = curr_task.get_category();
        if(prev_cat != curr_cat){
            update_cat_location(curr_task);
        }
        console.log(curr_task);
        display_each_event_task(document.querySelector('.topbar-title').textContent);
        update_localstorage(task_lib);
        console.log(document.querySelector('.topbar-title').textContent);
        console.log(task_lib);
        form.reset();
        dialog.close();
        //dont forget if change cat, need to manually change the location of task_lib
    
    });
};



export function submitted_form_todo(){
    const form = document.querySelector('#todo-form');
    const dialog = document.querySelector('#form');

    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        //collect data
        //get_tasklib();
        const task_title = document.querySelector('#task-title').value;
        const date = document.querySelector('#due-date').value;
        const desc = document.querySelector('#description').value;
        const priority = document.querySelector('#priority').value;
        const category = document.querySelector('#category-select').value;
        const new_task = create_task(task_title, date, desc, priority, category);

        //send the obj made data into their respective arrays

        //sebelom di klasifikasi jadi each cat, bikin general dulu, nanti ada function buat cek masing masing cat terus run tasksnya pake rendertask
        
        add_to_coll(new_task, category);
        render_task(new_task);
        console.log(new_task.get_title());
        console.log(task_lib);
        form.reset();
        dialog.close();
        update_localstorage(task_lib);
    });
    console.log(task_lib.map(c => c.return_name()))
};

export function submitted_form_cat(){
    const form = document.querySelector('#cat-form');
    const dialog_cat = document.querySelector('#category');
    form.addEventListener('submit', (e)=>{
        e.preventDefault();

        //collect cat data
        const category_title = document.querySelector('#cat-title').value;

        //get_tasklib();
        //make new cat and insert into the task_lib;
        add_category(category_title);
        adding_choices_cat(category_title);
        console.log(task_lib);
        form.reset();
        dialog_cat.close();
        update_localstorage(task_lib);
    })
    console.log(task_lib.map(c => c.return_name()))
}

export function cancel_form(){
    const cancel1 = document.querySelector('#cancel1');
    const cancel2 = document.querySelector('#cancel2');
    const dialog1 = document.querySelector('#form');
    const dialog2 = document.querySelector('#category');
    const form2 = document.querySelector('#cat-form');
    const form1 = document.querySelector('#todo-form');
    cancel1.addEventListener('click', (e)=>{
        form1.reset();
        dialog1.close();
    });
    cancel2.addEventListener('click', (e)=>{
        form2.reset();
        dialog2.close();
    });
};

export function change_event(){
    const events = document.querySelector('.events');
    events.addEventListener('click', (e)=>{
        const button = e.target.closest('.cat-button');
        if(!button) return;
        display_each_event_task(button.textContent);
        display_event(button.textContent);

    });
};

export function iterating(obj){
    console.log("check12");
    console.log(obj);
    for(let i = 0; i < obj.container.length; i++){
        console.log("iterating");
        console.log(obj.container[i]);
        render_task(obj.container[i]);
    }
}

export function iterate_all(){
    for(let i = 0; i < task_lib.length; i++){
        let curr = task_lib[i];
        for(let j = 0; j < curr.container.length; j++){
            console.log("iterateall");
            console.log(curr.container[j]);
            render_task(curr.container[j]);
        }
    }
}

export function display_each_event_task(category){
    delete_content();
    if(category == 'All'){
            iterate_all();
            return;
    }
    for(let i = 0; i < task_lib.length; i++){
        console.log("phase 1 return name:")
        console.log(task_lib[i].return_name());
        console.log(" ");
        if(task_lib[i].return_name() == category){
            console.log("checker")
            iterating(task_lib[i]);
            break;
            
        }
    }
}


export function task_particulars(){
    see_detail();
    const task_holder = document.querySelector('.task-holder');
    task_holder.addEventListener('click', (e)=>{
        const checker = e.target.closest('.checker');
        if(!checker) return;
        const tasks = e.target.closest('.tasks');
        const title_to_scratch = tasks.querySelector('.task-title');
        
        const scratch = checker.checked;
        modify_task_ui(scratch, title_to_scratch);
        console.log(`${scratch} and ${title_to_scratch}`);
    });
}

/*
const rawDate = "2026-02-11";

const displayDate = format(parseISO(rawDate), "MMM dd, yyyy");

console.log(displayDate);
// Feb 11, 2026
*/
