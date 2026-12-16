// ========================================
// JENBOT SIMPLE CHAT BOT 
// ========================================

const messages=document.getElementById('messages'), form=document.getElementById('chatForm'), input=document.getElementById('messageInput'), suggestions=document.getElementById('suggestions');
const welcome="Hello! Welcome to JenBot. I'm here to help with basic questions. What would you like to talk about?";
function reply(message){
 const t=message.toLowerCase(), d=new Date(), h=d.getHours();
 if(/\b(hello|hi|hey|good morning|good afternoon|good evening)\b/.test(t)) return (h<12?'Good morning':h<17?'Good afternoon':'Good evening')+"! I'm JenBot. How can I help you today?";
 if(t.includes('your name')||t.includes('who are you')||t.includes('what are you')) return "I'm JenBot, a simple chatbot built to answer basic questions and have friendly conversations.";
 if(t.includes('how are you')) return "I'm doing well, thanks for asking! How can I help you?";
 if(t.includes('help')||t.includes('what can you do')||t.includes('commands')) return "I can respond to greetings and basic questions. Try asking my name, asking how I am, or asking for the time, date, or a simple explanation of Python.";
 if(t.includes('time')) return "The current time is "+d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})+".";
 if(t.includes('date')||t.includes('today')) return "Today's date is "+d.toLocaleDateString([], {weekday:'long',day:'numeric',month:'long',year:'numeric'})+".";
 if(t.includes('thank you')||t.includes('thanks')) return "You're welcome! Is there anything else I can help you with?";
 if(/\b(bye|goodbye)\b/.test(t)) return "Goodbye! It was nice chatting with you.";
 if(t.includes('python')) return "Python is a versatile programming language used for automation, websites, data analysis, and artificial intelligence.";
 if(t.includes('website')||t.includes('web development')) return "Web development is the process of creating and maintaining websites and web applications. HTML structures a page, CSS styles it, and JavaScript adds interaction.";
 return "I'm not sure I understand that yet. Try asking me for help, the time, today's date, or tell me a little more.";
}
function addMessage(text,who){
 const row=document.createElement('div'); row.className='message '+(who==='You'?'user':'bot');
 if(who!=='You'){const a=document.createElement('div');a.className='mini-avatar';a.textContent='J';row.append(a);}
 const wrap=document.createElement('div'), name=document.createElement('small'), bubble=document.createElement('p'), time=document.createElement('time');
 name.textContent=who; bubble.className='bubble'; bubble.textContent=text; time.textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
 wrap.append(name,bubble,time);row.append(wrap);messages.append(row);messages.scrollTop=messages.scrollHeight;
}
function send(text){if(!text.trim())return;addMessage(text.trim(),'You');input.value='';suggestions.hidden=true;setTimeout(()=>addMessage(reply(text),'JenBot'),300);input.focus();}
form.addEventListener('submit',e=>{e.preventDefault();send(input.value);});
suggestions.addEventListener('click',e=>{const b=e.target.closest('button[data-message]');if(b)send(b.dataset.message);});
document.getElementById('clearChat').addEventListener('click',()=>{messages.replaceChildren();addMessage(welcome,'JenBot');suggestions.hidden=false;input.focus();});