//transforming info from modal to obj

class task{
    constructor(title, due_date, desc, priority, category){
        this.title = title;
        this.date = due_date;
        this.desc = desc;
        this.priority = priority;
        this.category = category;
        this.id = crypto.randomUUID();
    }
}

export function create_task(title, due_date, desc, priority, category){
    const new_task = new task(title, due_date, desc, priority, category);
    return new_task;
}