//first time loading
//storage.js
import { task_lib } from "./library.js";
import {task} from './addtodo.js';
import { cat } from './category.js';
import { rebuild_sidebar_and_select } from "./UI.js";
 

export function load(){
    
    task_lib.length = 0;
    if(!localStorage.getItem('task_lib')){
        task_lib.push(new cat('General'));
        task_lib.push(new cat('Work'));
        update_localstorage(task_lib);
    return;
        
    }else{
        const parsed = JSON.parse(localStorage.getItem('task_lib'));
        task_lib.length = 0;
        parsed.forEach(c => {
        const rebuiltCat = new cat(c.category);
        c.container.forEach(t =>{
            rebuiltCat.add_item(new task(
                t.title,
                t.date,
                t.desc,
                t.priority,
                t.category,
                t.id
            )
        );
        });
        task_lib.push(rebuiltCat);
    });
    rebuild_sidebar_and_select();
    }
};
    
//updating value of task lib



export function update_localstorage(){
    localStorage.setItem('task_lib', JSON.stringify(task_lib));
    rebuild_sidebar_and_select();
}
