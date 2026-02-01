document.addEventListener('DOMContentLoaded', ()=>{
  const setBtn = document.getElementById('setAudio');
  const audio = document.getElementById('audioPlayer');
  const audioUrl = document.getElementById('audioUrl');

  setBtn.addEventListener('click', ()=>{
    const url = audioUrl.value.trim();
    if(!url) return alert('Paste an mp3 URL to set.');
    audio.querySelector('source').src = url;
    audio.load();
    audio.play().catch(()=>{});
    audioUrl.value = '';
  });
});
