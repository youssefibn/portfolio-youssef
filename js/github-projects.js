fetch("https://api.github.com/users/youssefibn/repos")

.then(res=>res.json())

.then(data=>{

const container=document.getElementById("github-projects")

data.slice(0,6).forEach(repo=>{

const card=document.createElement("div")

card.className="project-card"

card.innerHTML=`

<h3>${repo.name}</h3>

<p>${repo.description || "AI / Cloud / Security project"}</p>

<a href="${repo.html_url}" target="_blank">
View Code
</a>

`

container.appendChild(card)

})

})