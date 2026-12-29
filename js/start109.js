(()=>{
const root=document.querySelector('.intro109,.phone109')
if(!root)return
const wire=root.querySelector('.wire109')
root.addEventListener('click',event=>{
 const button=event.target.closest('button')
 if(!button)return
 if(button.id==='reset109'){
  root.querySelectorAll('[aria-controls]').forEach(b=>{
    b.setAttribute('aria-pressed','false')
    document.getElementById(b.getAttribute('aria-controls')).hidden=true
  })
  wire.removeAttribute('style')
  wire.classList.remove('conducts')
  root.querySelector('#solved109').hidden=true
  return
 }
 const group=button.closest('fieldset,.parts109')
 if(!group)return
 group.querySelectorAll('button').forEach(b=>{
   const active=b===button
   b.setAttribute('aria-pressed',String(active))
   document.getElementById(b.getAttribute('aria-controls')).hidden=!active
 })
 if(wire){
  wire.style.setProperty('--'+group.dataset.part,button.dataset.color)
  if(group.dataset.part==='core')wire.classList.toggle('conducts',button.dataset.good==='1')
  root.querySelector('#solved109').hidden=root.querySelectorAll('[aria-pressed=true][data-good="1"]').length!==2
 }
})
})()
