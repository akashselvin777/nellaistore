export default function decorate(block){
    const ul=document.createElement('ul');
    ul.classList.add('stats-list');

    [...block.children].forEach((row)=>{
        const [number, text]=row.children;
        
        const li=document.createElement('li');
        li.classList.add('stats-item');
        li.textContent=row.textContent;
        ul.appendChild(li);
    });

    block.replaceChildren(ul);
}