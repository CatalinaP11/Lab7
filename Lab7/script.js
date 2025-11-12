const buton = document.getElementById("buton");
const nume = document.getElementById("nume");
const descriere = document.getElementById("descriere");
const educatie=document.getElementById("educatie");
const pasiuni=document.getElementById("pasiuni");

buton.addEventListener("click",function(){
	nume.textContent= "Ing. Petrescu Catalina";
	descriere.textContent= "Engineer ! ";
	
	descriere.innerHTML="<h2>Realizari</h2><p>Absolvent ETTI</p>";
	
	
	poza.src="Images/Poza2.png";
	poza.alt="poza alta viata";
	poza.style.opacity="0.5";
	poza.style.border="5px solid black";
	
	pagina.style.backgroundColor="#3D369E";
});

const anNastere=document.getElementById("anNastere");
const anCurent=new Date().getFullYear();
const varsta= anCurent-parseInt(anNastere.textContent);
anNastere.onmouseover=function(){
	anNastere.textContent=varsta+ " ani";	
}
 
 anNastere.onmouseout=function(){
	 anNastere.textContent=anCurent-varsta;
 }