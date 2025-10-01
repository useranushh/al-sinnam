const body = document.getElementById('chatbot-body');
const input = document.getElementById('chatbot-input');
input.addEventListener('keypress', function(e){
  if(e.key === 'Enter'){
    let msg = input.value.trim();
    if(msg){
      body.innerHTML += '<div><b>You:</b> ' + msg + '</div>';
      let reply = '';
      if(msg.toLowerCase().includes('contact') || msg.toLowerCase().includes('number')){
        reply = 'You can reach us at 📞 +971-XXX-XXXX';
      } else if(msg.toLowerCase().includes('hanger')){
        reply = 'We have Hanger 1002, Hanger 340, and Hanger KSS17A available.';
      } else if(msg.toLowerCase().includes('price')){
        reply = 'Hangers from AED 2.00, Clips AED 1.75, Tiger Tape AED 3.00';
      } else {
        reply = 'Thank you for your message! For more info, call us at +971-XXX-XXXX';
      }
      body.innerHTML += '<div><b>Bot:</b> ' + reply + '</div>';
      input.value = '';
      body.scrollTop = body.scrollHeight;
    }
  }
});
