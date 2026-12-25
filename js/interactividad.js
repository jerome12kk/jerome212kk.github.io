// ===== TUS 6 IMÁGENES =====
// Cambia solo lo que está entre comillas. Guarda las fotos en la carpeta "fotos".
const IMAGENES = [
  'fotos/foto1.jpg', // 1. Momentos especiales
  'fotos/foto2.jpg', // 2. La familia
  'fotos/foto3.jpg', // 3. Pequeños instantes
  'fotos/foto4.jpg', // 4. Días inolvidables
  'fotos/foto5.jpg', // 5. Con mucho cariño
  'fotos/foto6.jpg'  // 6. Recuerdos que abrazan
];

// Cómo se recorta cada foto en su cuadro: [ajuste, posición]
// 'cover' llena el cuadro; 'contain' muestra la foto entera.
const AJUSTE = [
  ['contain','center'],
  ['cover','center'],
  ['cover','center'],
  ['cover','center 60%'],
  ['cover','center 30%'],
  ['cover','center 30%']
];

document.querySelectorAll('.photo-card').forEach((card,i)=>{
  const src=IMAGENES[i];
  const img=new Image();
  img.onload=()=>{const holder=card.querySelector('.photo');holder.innerHTML='';holder.appendChild(img);img.alt=card.dataset.caption;img.style.cssText='width:100%;height:100%;object-fit:'+AJUSTE[i][0]+';object-position:'+AJUSTE[i][1];};
  img.onerror=()=>{};
  img.src=src;
  card.addEventListener('click',()=>{
    if(!img.complete || !img.naturalWidth){return;}
    document.getElementById('modalImg').src=src;
    document.getElementById('modalCaption').textContent=card.dataset.caption;
    document.getElementById('modal').classList.add('open');
  });
});
const modal=document.getElementById('modal');
document.getElementById('close').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('open')});


// Reproductor de música: comienza solo cuando la persona toca el botón.
const pageMusic = document.getElementById('pageMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');
const musicStatus = document.getElementById('musicStatus');

if (pageMusic && musicToggle) {
  musicToggle.addEventListener('click', async () => {
    if (pageMusic.paused) {
      try {
        await pageMusic.play();
        musicIcon.textContent = 'Ⅱ';
        musicToggle.setAttribute('aria-label', 'Pausar música');
        musicStatus.textContent = 'Reproduciendo';
      } catch (error) {
        musicStatus.textContent = 'Añade el archivo musica/tema.mp3';
      }
    } else {
      pageMusic.pause();
      musicIcon.textContent = '▶';
      musicToggle.setAttribute('aria-label', 'Reproducir música');
      musicStatus.textContent = 'Música pausada';
    }
  });

  pageMusic.addEventListener('ended', () => {
    musicIcon.textContent = '▶';
    musicToggle.setAttribute('aria-label', 'Reproducir música');
    musicStatus.textContent = 'Música pausada';
  });
}
