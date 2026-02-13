//transforming info from modal to obj

export class task{
    constructor(title, due_date, desc, priority, category){
        this.title = title;
        this.date = due_date;
        this.desc = desc;
        this.priority = priority;
        this.category = category;
        this.id = crypto.randomUUID();
    }
    get_title(){
        return this.title;
    }
    get_date(){
        return this.date;
    }
    get_desc(){
        return this.desc;
    }
    get_priority(){
        return this.priority;
    }
    get_id(){
        return this.id;
    }
    get_category(){
        return this.category;
    }
    update_info(title, due_date, priority, desc, category){
        this.title = title;
        this.date = due_date;
        this.desc = desc;
        this.priority = priority;
        this.category = category;
    }
}


export function create_task(title, due_date, desc, priority, category){
    const new_task = new task(title, due_date, desc, priority, category);
    return new_task;
}