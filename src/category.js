import {task_lib} from './library.js';

class cat{
    constructor(name){
        this.category = name;
        this.container = [];
    }

    return_name(){
        return this.category;
    }

    add_item(task){
        this.container.push(task);
    }
}

export function add_category(name){
    new_cat = new cat(name)
    task_lib.push(new_cat);
}