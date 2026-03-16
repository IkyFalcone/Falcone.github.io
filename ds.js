window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.classList.add("blur");
    } else {
        nav.classList.remove("blur");
    }
});
document.querySelectorAll('nav a').forEach(link=>{
  link.addEventListener('click',function(e){
    e.preventDefault()

    const id = this.getAttribute('href')
    const target = document.querySelector(id)

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  })
})