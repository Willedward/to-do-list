//category.js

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

(function() {
    task_lib.push(new cat('general'));
    task_lib.push(new cat('work'));

})();
export function add_category(name){
    let new_cat = new cat(name)
    task_lib.push(new_cat);
}