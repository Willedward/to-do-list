//library.js
//adding obj to lib

export let task_lib = [];
 
//make mini library
export function add_to_coll(task, cat) {
    for(let i = 0; i < task_lib.length; i++){
        if(task_lib[i].return_name() == cat){
            task_lib[i].add_item(task);
        }
    }
};

export function remove_from_coll(task){
    for(let i = 0; i < task_lib.length; i++){
        if(task_lib[i].return_name() == task.category){
            task_lib[i].remove(task.id);
        }
    }
}