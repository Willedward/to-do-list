import './style.css';

export function start(){
    const dialog = document.querySelector('dialog #form');
    const openbutton = document.querySelector('.add');
    openbutton.addEventListener('click', (e)=>{
        dialog.showModal();
    })
    
    //make new cat
    const add_proj_btn = document.querySelector('.add-cat');
    const dialog_cat = document.querySelector('dialog #category');
    add_proj_btn.addEventListener('click', (e)=>{
        dialog_cat.showModal();
    })
}


export function submitted_form_todo(){
    const form = document.querySelector('#todo-form');
    form.addEventListener('submit', (e)=>{
        e.preventDefault();
        //collect data



        //send the obj made data into their respective arrays
    });
};

export function submitted_form_cat(){
    const form = document.querySelector('#cat-form');
    form.addEventListener('submit', (e)=>{
        e.preventDefault();

        //collect cat data


        //make new cat and insert into the task_lib;
    })
}

export function cancel_form(){
    const cancel = document.querySelector('.cancel-btn');
    const dialog = document.querySelector('dialog');
    const form = document.querySelector('form');
    cancel.addEventListener('click', (e)=>{
        form.reset();
        dialog.close();
    });
};


