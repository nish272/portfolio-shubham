function contact(){
  alert("Contact me for projects!");
}

function toggleSkill(checkbox){
  const label = checkbox.closest('.skill');
  if(label){
    label.classList.toggle('checked', checkbox.checked);
  }
}

// Simple scroll reveal animation for all section elements
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if(rect.top < window.innerHeight * 0.85){
      section.classList.add('animate');
    }
  });
});

// Trigger on first load
window.dispatchEvent(new Event('scroll'));