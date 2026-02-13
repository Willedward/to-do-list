//first time loading
//storage.js
import { task_lib } from "./library.js";
import { display_each_event_task } from "./start.js";
import {task} from './addtodo.js';
import { cat } from './category.js';
 

export function load(){
    if(!localStorage.getItem('task_lib')){
        task_lib.push(new cat('General'));
        task_lib.push(new cat('Work'));
        update_localstorage(task_lib);
    return;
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

    }
};
    
//updating value of task lib



export function update_localstorage(new_tasklib){
    localStorage.removeItem('task_lib');
    localStorage.setItem('task_lib', JSON.stringify(new_tasklib));
}
