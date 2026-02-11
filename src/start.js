//start.js

import './style.css';
import {task_lib} from './library.js';
import { add_category } from './category.js';
import { create_task } from './addtodo.js';
import { add_to_coll } from './library.js';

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
}


export function submitted_form_todo(){
    const form = document.querySelector('#todo-form');
    const dialog = document.querySelector('#form');

    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        //collect data
        const task_title = document.querySelector('#task-title').value;
        const date = document.querySelector('#due-date').value;
        const desc = document.querySelector('#description').value;
        const priority = document.querySelector('#priority').value;
        const category = document.querySelector('#category-select').value;
        const new_task = create_task(task_title, date, desc, priority, category);

        //send the obj made data into their respective arrays
        add_to_coll(new_task, category);
        console.log(task_lib);
        form.reset();
        dialog.close();
    });
};

export function submitted_form_cat(){
    const form = document.querySelector('#cat-form');
    const dialog_cat = document.querySelector('#category');
    form.addEventListener('submit', (e)=>{
        e.preventDefault();

        //collect cat data
        const category_title = document.querySelector('#cat-title').value;


        //make new cat and insert into the task_lib;
        add_category(category_title);
        console.log(task_lib);
        form.reset();
        dialog_cat.close();

    })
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

/*
const rawDate = "2026-02-11";

const displayDate = format(parseISO(rawDate), "MMM dd, yyyy");

console.log(displayDate);
// Feb 11, 2026
*/
