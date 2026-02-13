//category.js

import {task_lib} from './library.js';
import { create_proj_btn } from './UI.js';


export class cat{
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

    remove(taskid){
        for(let i = 0; i < this.container.length; i++){
            if(taskid == this.container[i].id){
                this.container.splice(i, 1);
                break;
            }
        }
    }
}

(function() {
    task_lib.push(new cat('General'));
    task_lib.push(new cat('Work'));

})();
export function add_category(name){
    let new_cat = new cat(name)
    task_lib.push(new_cat);
    create_proj_btn(name);

}