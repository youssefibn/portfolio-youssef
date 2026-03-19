fetch("data/certifs.json")

.then(res=>res.json())

.then(certifs=>{

const container=document.getElementById("certifs")

certifs.forEach(cert=>{

const card=document.createElement("div")

card.className="project-card"

card.innerHTML=`

<h3>${cert.name}</h3>

<p>${cert.org}</p>

<span>${cert.year}</span>

<br><br>

<a href="${cert.link}" target="_blank" class="btn-primary">
View Badge
</a>

`

container.appendChild(card)

})

})