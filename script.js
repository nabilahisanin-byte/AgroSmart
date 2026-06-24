function cekIrigasi(){
let t=document.getElementById('tanaman').value;
let u=parseInt(document.getElementById('umur').value);
let h=document.getElementById('hasil');
if(isNaN(u)){h.innerHTML='⚠️ Masukkan umur tanaman.';return;}
let j='';
if(t==='padi'){j=u<=2?'Setiap hari':u<=6?'Setiap 2 hari sekali':'Setiap 3 hari sekali';}
if(t==='jagung'){j=u<=2?'Setiap hari':u<=5?'Setiap 2 hari sekali':'Setiap 3–4 hari sekali';}
h.innerHTML=`<h3>🌿 Rekomendasi</h3><p><b>Tanaman:</b> ${t}</p><p><b>Umur:</b> ${u} minggu</p><p><b>Jadwal:</b> ${j}</p><p>💡 Gunakan air secukupnya dan sesuaikan dengan kondisi lapangan.</p>`;
}