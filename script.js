// Display current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler (demo only)
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const msg = document.getElementById('message').value.trim();

  if(!name || !phone || !msg){
    alert('Please fill in all fields before submitting.');
    return;
  }

  // Demo alert — replace with your backend or email API
  alert('Thank you, ' + name + '! Your message has been received. We will contact you at ' + phone + '.');
  this.reset();
});
