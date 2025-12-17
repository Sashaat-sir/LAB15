// Show loader until window 'load' event fires
document.body.classList.add('loading');

window.addEventListener('load', function() {
  var loader = document.getElementById('loader');
  if (!loader) {
    document.body.classList.remove('loading');
    return;
  }
  
  loader.classList.add('loaded');
  
  setTimeout(function() {
    document.body.classList.remove('loading');
    
    loader.setAttribute('aria-hidden', 'true');
    loader.style.display = 'none'; 
  }, 450); 
});

