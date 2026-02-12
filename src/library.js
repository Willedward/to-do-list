//library.js
//adding obj to lib

export let task_lib = [];
 
//make mini library
export function add_to_coll(task, cat) {
    console.log("watashi");
    for(let i = 0; i < task_lib.length; i++){
        console.log(task_lib[i]);
        console.log(`${task_lib[i].return_name()} and cat ${cat}`)
        console.log("tracker");
        if(task_lib[i].return_name() == cat){
            console.log("it is true");
            task_lib[i].add_item(task);
        }
    }
};

export function find_task(taskId){
    for(let i = 0; i < task_lib.length; i++){
        const curr = task_lib[i];
        for(let j = 0; j < curr.container.length; j++){
            if(taskId == curr.container[j].id){
                return curr.container[j];
            }
        }
    }
}

export function remove_from_coll(task){
    for(let i = 0; i < task_lib.length; i++){
        if(task_lib[i].return_name() == task.category){
            task_lib[i].remove(task.id);
        }
    }
}

export function update_cat_location(curr_task){
    for(let i = 0; i < task_lib.length; i++){
        const curr = task_lib[i];
        for(let j = 0; j < curr.container.length; j++){
            if(curr_task.id == curr.container[j].id){
                curr.container.splice(j, 1);
            }
        }
    }
    add_to_coll(curr_task, curr_task.category);
}