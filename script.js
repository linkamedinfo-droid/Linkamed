// LinkaMed shared script — used by all pages
(function(){
 // Mobile menu
 var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
 if(btn&&menu){
  btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');btn.setAttribute('aria-expanded','false')})});
 }
 var email='linkamed.info@gmail.com';

 // Copy email button (index.html)
 var copyBtn=document.getElementById('copyBtn'),st=document.getElementById('copyStatus');
 if(copyBtn){
  copyBtn.addEventListener('click',function(){
   function done(){st.textContent='Email copied to clipboard.'}
   function fallback(){var t=document.createElement('textarea');t.value=email;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){st.textContent='Copy failed. Please select the address above.'}document.body.removeChild(t)}
   if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(email).then(done,fallback)}else{fallback()}
  });
 }

 // Inquiry form opens the visitor's email app (index.html)
 var inq=document.getElementById('inq');
 if(inq){
  inq.addEventListener('submit',function(e){
   e.preventDefault();
   var f=e.target,fs=document.getElementById('formStatus');
   if(!f.name.value.trim()){fs.textContent='Enter your name to continue.';f.name.focus();return}
   var body='Name: '+f.name.value+'\nOrganisation: '+f.org.value+'\nType: '+f.type.value+'\n\n'+f.msg.value;
   window.location.href='mailto:'+email+'?subject='+encodeURIComponent('LinkaMed Pilot Inquiry — '+f.type.value)+'&body='+encodeURIComponent(body);
   fs.textContent='Opening your email app…';
  });
 }

 // Survey cards (research.html): until a real Google Form link is pasted, show "Opening soon"
 document.querySelectorAll('.form-card').forEach(function(card){
  if(card.getAttribute('href').indexOf('YOUR_')===0){
   card.classList.add('soon');
   card.href='mailto:'+email+'?subject='+encodeURIComponent('LinkaMed survey');
   card.removeAttribute('target');
   var go=card.querySelector('.fc-go');
   if(go){go.innerHTML='Survey opening soon. Email us instead <span aria-hidden="true">→</span>'}
  }
 });

 // Flip card (index.html)
 var card=document.getElementById('cardFlip');
 if(card){
  var fbtn=document.getElementById('flipBtn'),flab=document.getElementById('flipLabel');
  function flip(){
   var on=card.classList.toggle('is-flipped');
   card.setAttribute('aria-pressed',on);
   card.setAttribute('aria-label',card.getAttribute(on?'data-back':'data-front'));
   flab.textContent=on?'See the front':'See the emergency side';
  }
  card.addEventListener('click',flip);
  card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});
  fbtn.addEventListener('click',flip);
 }
})();
