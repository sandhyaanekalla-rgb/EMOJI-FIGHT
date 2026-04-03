let pic=["🐉", "🐥", "🐊","💩", "🦍", "🐢", "🐩", "🦭", "🦀", "🐝", "🤖", "🐘", "🐸", "🕷","🐆", "🦕", "🦁"]
let pic1=document.getElementById("pic1")
function PickFighters()
{
    let k=Math.floor(Math.random()*pic.length)
    let l=Math.floor(Math.random()*pic.length)
  
   pic1.textContent=pic[l]+" V/S "+pic[k] 
}