document.querySelectorAll('.filters button').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('.project').forEach(card=>{card.hidden=filter!=='all'&&!card.dataset.categories.split(',').includes(filter);if(!card.hidden)count++});document.getElementById('count').textContent=count+' project'+(count===1?'':'s')}));
/* Native dialogs provide focus trapping and Escape dismissal. */
document.querySelectorAll('.detail-trigger').forEach(trigger=>{
 const dialog=document.getElementById(trigger.getAttribute('aria-controls'));
 if(!dialog)return;
 trigger.addEventListener('click',()=>{dialog.showModal();dialog.scrollTop=0;});
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
 dialog.addEventListener('close',()=>trigger.focus({preventScroll:true}));
});
