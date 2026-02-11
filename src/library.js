//adding obj to lib

let tasks_lib = []




//make mini library
export function add_to_coll(task, cat) {
    for(let i = 0; i < tasks_lib.container.length; i++){
        if(task_lib[i].return_name() == cat){
            task_lib[i].add_item(task);
        }
    }
};