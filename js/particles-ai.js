const canvas=document.createElement("canvas")

canvas.style.position="fixed"
canvas.style.top=0
canvas.style.left=0
canvas.style.zIndex="-2"

document.body.appendChild(canvas)

const ctx=canvas.getContext("2d")

canvas.width=window.innerWidth
canvas.height=window.innerHeight