

function video_chiqar() {
    let natijaDiv = document.getElementById("natija");
    let tugma = document.getElementById("btn");

    // Iframe kodini div ichiga joylashtiramiz
    // autoplay=1 qo'shilsa, video o'zi srazu qo'yiladi
    natijaDiv.innerHTML = `
        <iframe width="560" height="315" src="https://www.youtube.com/embed/obTIsh-nUjQ?si=eGAKul9VQHGfgbW8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    `;

    // Video chiqqandan keyin tugmani yashirib qo'yamiz (ixtiyoriy)
    tugma.style.display = "none";
}


