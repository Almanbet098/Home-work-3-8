const input = document.getElementById('input');
const add = document.getElementById('add');
const list = document.getElementById('list');

let taskList = JSON.parse(localStorage.getItem('tasks')) || [];
render();

add.onclick = () => {
    if(!input.value.trim()) return;

    taskList.unshift({
        id:Date.now(),
        text:input.value,
        checked:false,
        important:false
    });

    input.value='';
    save();
    render();
};

function save(){
    localStorage.setItem('tasks',JSON.stringify(taskList));
}

function render(){
    list.innerHTML='';

    taskList.forEach(item=>{
        const li = document.createElement('li');
        li.className = (item.checked?'done ':'') + (item.important?'important':'');

        li.innerHTML = `
            <input type="checkbox" ${item.checked?'checked':''}>
            <span>${item.text}</span>
            <button class="imp">отметить</button>
            <button class="del">удалить</button>
        `;

        li.querySelector('input').onchange = ()=>{
            item.checked=!item.checked;
            save(); render();
        };

        li.querySelector('.imp').onclick = ()=>{
            item.important=!item.important;
            save(); render();
        };

        li.querySelector('.del').onclick = ()=>{
            taskList = taskList.filter(t=>t.id!==item.id);
            save(); render();
        };

        list.appendChild(li);
    });
}
