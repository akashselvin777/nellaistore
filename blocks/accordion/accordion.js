export default function decorate(block) {

    const accordion=document.createElement('div');
    accordion.classList.add('accordion-list');

    [...block.children].forEach((row) => {
        const[title,content]=row.children;

        const item=document.createElement('div');
        item.classList.add('accordion-item');

        const trigger=document.createElement('button');
        trigger.classList.add('accordion-trigger');
        trigger.textContent=title.textContent.trim();
        trigger.setAttribute('aria-expanded','false');

        const description=document.createElement('div');
        description.classList.add('accordion-panel');
        description.textContent=content.textContent.trim();
        description.hidden=true;

            
        trigger.addEventListener('click', () => {
            const expanded=trigger.getAttribute('aria-expanded')==='true';
            

            accordion.querySelectorAll('accordion-panel').forEach((p) => {
                p.hidden=true;
            });

            accordion.querySelectorAll('accordion-trigger').forEach((t) => {
                t.setAttribute('aria-expanded','false');
            });

            if(!expanded) {
                trigger.setAttribute('aria-expanded','true');
                description.hidden=false;
            }
            


        });


        item.append(trigger,description);
        accordion.append(item);



    });

    block.textContent='';
    block.append(accordion);

  
    
}
