// bathokwa holdings - my js - simple so i understand it

function goTo(id){
var el = document.getElementById(id);
if(el){
el.scrollIntoView({behavior:'smooth'});
var nav = document.getElementById('navLinks');
if(nav.classList.contains('open')){
nav.classList.remove('open');
}
}
}

// hamburger
var menuBtn = document.getElementById('hamburger');
var navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', function(){
navLinks.classList.toggle('open');
});

// process line fill on scroll - like video
var lineFill = document.getElementById('lineFill');
var dots = [
document.getElementById('dot1'),
document.getElementById('dot2'),
document.getElementById('dot3'),
document.getElementById('dot4')
];
window.addEventListener('scroll', function(){
var sec = document.getElementById('process');
if(!sec) return;
var rect = sec.getBoundingClientRect();
var h = window.innerHeight;
var progress = 0;
if(rect.top < h*0.6){
progress = (h*0.6 - rect.top) / (rect.height*0.8);
if(progress<0) progress=0;
if(progress>1) progress=1;
}
lineFill.style.height = (progress*100)+'%';
for(var i=0;i<dots.length;i++){
if(progress > (i+0.2)/dots.length){
dots[i].classList.add('active');
} else {
dots[i].classList.remove('active');
}
}
});

// budget pills
var pills = document.querySelectorAll('.pill');
var budgetSelect = document.getElementById('budget');
pills.forEach(function(p){
p.addEventListener('click', function(){
var val = this.getAttribute('data-budget');
budgetSelect.value = val;
pills.forEach(function(x){ x.classList.remove('active'); });
this.classList.add('active');
});
});
budgetSelect.addEventListener('change', function(){
var v = this.value;
pills.forEach(function(p){
if(p.getAttribute('data-budget')===v) p.classList.add('active');
else p.classList.remove('active');
});
});

// ticker pause
var ticker = document.getElementById('tickerTrack');
ticker.addEventListener('mouseenter', function(){ this.style.animationPlayState='paused'; });
ticker.addEventListener('mouseleave', function(){ this.style.animationPlayState='running'; });

// form - all house options working
var form = document.getElementById('contactForm');
var successBox = document.getElementById('successMsg');
form.addEventListener('submit', function(e){
e.preventDefault();
var name = document.getElementById('name').value;
var house = document.getElementById('houseType').value;
var budget = document.getElementById('budget').value;
var stand = document.getElementById('stand').value;
var extras = document.querySelectorAll('.extras-grid input:checked');
var list = [];
for(var i=0;i<extras.length;i++){ list.push(extras[i].value); }
var extraText = list.length? ' + ' + list.join(', ') : '';

successBox.style.display='block';
successBox.innerHTML = 'Sharp '+name+'! You picked <u>'+house+'</u> with budget <b>'+budget+'</b> for stand '+stand+extraText+'. We will WhatsApp you today. Dankie! — Bathokwa team';
successBox.scrollIntoView({behavior:'smooth', block:'center'});
});
