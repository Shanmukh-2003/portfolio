document.addEventListener("DOMContentLoaded",()=>{
    const projectButton=
    document.querySelector(".btn");
    projectButton.addEventListener("click",
        ()=>{
        const projectSection=
        document.querySelector("#projects");
        projectSection.scrollIntoView({behavior:"smooth"});
    });
});  

const form=document.getElementById("contact-form");
const status=document.getElementById("form-status");
form.addEventListener("submit",async(event)=>{
    event.preventDefault();
    const formData=new FormData(form);
    try{
        const response=await fetch(form.action,{
            method:"POST",
            body:formData,
            headers:{'Accept':'application/json'}
        });
        if(response.ok){
            status.textContent="Message sent successfully!";
            form.reset();
        }else{
            status.textContent="Oops! Something went wrong.please try again.";
        }
    } catch(error){
        status.textContent="Network error.Please check your Connection.";
    }
    
});

// 🔥 Fade-in on scroll effect
const fadeElements = document.querySelectorAll('.fade-in');

function showOnScroll() {
  fadeElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);