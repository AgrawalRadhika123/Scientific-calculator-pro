const display=document.getElementById('display');
const historyList=document.getElementById('historyList');

function appendValue(v){display.value+=v;}
function clearDisplay(){display.value='';}
function deleteLast(){display.value=display.value.slice(0,-1);}

function calculate(){
 try{
  const exp=display.value;
  const result=eval(exp);
  display.value=result;
  const li=document.createElement('li');
  li.textContent=`${exp} = ${result}`;
  historyList.prepend(li);
 }catch{
  display.value='Error';
 }
}

document.getElementById('themeBtn').addEventListener('click',()=>{
 document.body.classList.toggle('dark');
});

document.getElementById('copyBtn').addEventListener('click',()=>{
 navigator.clipboard.writeText(display.value);
 alert('Result copied!');
});

document.addEventListener('keydown',(e)=>{
 if('0123456789+-*/.%'.includes(e.key)) display.value+=e.key;
 if(e.key==='Enter') calculate();
 if(e.key==='Backspace') deleteLast();
});
