// assets/js/app.js
const appContainer = document.getElementById('app-container');
let sliderInterval = null; // Variabel pengontrol animasi gambar

function renderHome() {
    // Matikan animasi slider jika pengguna kembali ke Home
    if (sliderInterval) clearInterval(sliderInterval);

    appContainer.innerHTML = `
        <div class="fade-in pb-10">
            <header class="pt-16 pb-12 px-8 text-center bg-earth-900 text-earth-50 rounded-b-[2.5rem] shadow-lg relative overflow-hidden">
                <div class="absolute inset-0 opacity-20 bg-cover bg-center" style="background-image: url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop');"></div>
                <div class="relative z-10">
                    <h1 class="text-4xl font-black tracking-widest uppercase drop-shadow-md">Rumasa</h1>
                    <p class="text-sm mt-3 font-medium tracking-widest text-earth-50/80">#KEMBALIKEAKAR</p>
                </div>
            </header>
            
            <div class="px-6 mt-8">
                <h2 class="text-sm uppercase tracking-widest font-bold mb-6 text-center text-earth-800/60">Pilih Destinasi Anda</h2>
                
                <div class="space-y-5">
                    <button onclick="renderMenu('kedai_kopi', 'menu')" class="w-full relative h-40 rounded-2xl overflow-hidden shadow-md group">
                        <img src="${database.kedai_kopi.hero_images[0]}" class="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-110" alt="Kedai Kopi">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                        <div class="absolute bottom-0 left-0 w-full p-5 text-left flex justify-between items-end">
                            <div>
                                <h3 class="text-xl font-bold text-white">Kedai Kopi</h3>
                                <p class="text-xs text-gray-200 mt-1 font-light">Nuansa sawah hijau</p>
                            </div>
                            <span class="text-white text-2xl group-hover:translate-x-2 transition">→</span>
                        </div>
                    </button>

                    <button onclick="renderMenu('hillside', 'menu')" class="w-full relative h-40 rounded-2xl overflow-hidden shadow-md group">
                        <img src="${database.hillside.hero_images[0]}" class="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-110" alt="Hillside">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                        <div class="absolute bottom-0 left-0 w-full p-5 text-left flex justify-between items-end">
                            <div>
                                <h3 class="text-xl font-bold text-white">Hillside</h3>
                                <p class="text-xs text-gray-200 mt-1 font-light">Area keluarga & perbukitan</p>
                            </div>
                            <span class="text-white text-2xl group-hover:translate-x-2 transition">→</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderMenu(locationId, activeTab = 'menu') {
    if (sliderInterval) clearInterval(sliderInterval); // Reset interval saat render ulang
    const data = database[locationId];
    let tabContentHTML = '';

    if (activeTab === 'menu') {
        data.menu.forEach(category => {
            tabContentHTML += `<div class="mb-6 fade-in">`;
            tabContentHTML += `<h3 class="text-xs tracking-widest uppercase font-bold text-earth-800/60 mb-4 flex items-center gap-3"><span class="h-px bg-earth-800/20 flex-1"></span>${category.category}<span class="h-px bg-earth-800/20 flex-1"></span></h3>`;
            tabContentHTML += `<div class="space-y-4">`;
            category.items.forEach(item => {
                tabContentHTML += `
                    <div class="flex justify-between items-end border-b border-earth-800/10 pb-3 border-dashed">
                        <span class="font-semibold text-earth-900 text-base">${item.name}</span>
                        <span class="font-bold text-earth-800 text-sm">Rp ${item.price}</span>
                    </div>
                `;
            });
            tabContentHTML += `</div></div>`;
        });
    }  else if (activeTab === 'facilities') {
        tabContentHTML += `<div class="space-y-4 fade-in">`;
        data.facilities.forEach(fac => {
            // Desain baru: Card dengan gambar di sebelah kiri dan teks di kanan
            tabContentHTML += `
                <div class="bg-white border border-earth-800/10 rounded-2xl overflow-hidden shadow-sm flex items-center group hover:shadow-md transition">
                    <div class="w-1/3 h-28 relative flex-shrink-0">
                        <img src="${fac.image}" class="absolute inset-0 w-full h-full object-cover" alt="${fac.name}">
                    </div>
                    <div class="w-2/3 p-4">
                        <h4 class="font-bold text-earth-900 text-sm">🌱 ${fac.name}</h4>
                        <p class="text-xs text-gray-600 mt-1 leading-relaxed line-clamp-2">${fac.desc}</p>
                    </div>
                </div>
            `;
        });
        tabContentHTML += `</div>`;
    }
     else if (activeTab === 'about') {
        tabContentHTML += `
            <div class="bg-earth-50/30 p-5 rounded-2xl border border-earth-800/5 fade-in">
                <p class="text-sm text-gray-700 leading-relaxed text-justify">${data.about}</p>
                <div class="mt-6 pt-6 border-t border-dashed border-earth-800/10 text-center">
                    <p class="text-xs font-bold text-earth-800">Operational Hours</p>
                    <p class="text-sm text-gray-600 mt-1 font-medium">Setiap Hari: 08.00 - 21.00 WIB</p>
                </div>
            </div>
        `;
    }

    // Men-generate elemen gambar untuk slider
    let imagesHTML = data.hero_images.map((img, index) => {
        // Gambar pertama muncul (opacity-100), sisanya sembunyi (opacity-0)
        let opacityClass = index === 0 ? 'opacity-100' : 'opacity-0';
        return `<img src="${img}" id="slide-${index}" class="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${opacityClass}" alt="${data.title}">`;
    }).join('');

    appContainer.innerHTML = `
        <div class="fade-in bg-white min-h-screen pb-24">
            <div class="relative h-64 bg-earth-900">
                ${imagesHTML}
                <div class="absolute inset-0 bg-black/45"></div>
                <button onclick="renderHome()" class="absolute top-6 left-6 text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-black/50 text-xs font-bold transition z-10">
                    ← Kembali
                </button>
                <div class="absolute bottom-6 left-6 right-6 z-10">
                    <h1 class="text-2xl font-black text-white drop-shadow-lg">${data.title}</h1>
                    <p class="text-xs text-gray-200 mt-1">${data.tagline}</p>
                </div>
            </div>
            
            <div class="bg-white sticky top-0 z-20 border-b border-gray-100 flex justify-around text-center shadow-sm">
                <button onclick="renderMenu('${locationId}', 'menu')" class="w-1/3 py-4 text-sm font-bold transition-all ${activeTab === 'menu' ? 'border-b-2 border-earth-800 text-earth-800' : 'text-gray-400 font-medium'}">Daftar Menu</button>
                <button onclick="renderMenu('${locationId}', 'facilities')" class="w-1/3 py-4 text-sm font-bold transition-all ${activeTab === 'facilities' ? 'border-b-2 border-earth-800 text-earth-800' : 'text-gray-400 font-medium'}">Fasilitas</button>
                <button onclick="renderMenu('${locationId}', 'about')" class="w-1/3 py-4 text-sm font-bold transition-all ${activeTab === 'about' ? 'border-b-2 border-earth-800 text-earth-800' : 'text-gray-400 font-medium'}">Tentang</button>
            </div>
            
            <div class="p-6">
                <div class="flex justify-center mb-6">
                    <a href="${data.maps}" target="_blank" class="text-xs bg-earth-50 border border-earth-800/10 text-earth-900 px-5 py-2.5 rounded-full font-bold shadow-sm hover:bg-earth-100/80 transition">
                        📍 Buka Google Maps Resmi
                    </a>
                </div>
                ${tabContentHTML}
            </div>
            
            <div class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-4 z-40">
                <a href="https://wa.me/6285285415687" target="_blank" class="w-full bg-green-600 text-white p-3.5 rounded-xl shadow-md font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition">
                    Hubungi Admin / Reservasi
                </a>
            </div>
        </div>
    `;
    window.scrollTo(0, 0);

    // Mengeksekusi Logika Animasi Slider
    if (data.hero_images.length > 1) {
        let currentSlide = 0;
        const totalSlides = data.hero_images.length;
        
        sliderInterval = setInterval(() => {
            // Sembunyikan gambar saat ini
            const currentEl = document.getElementById(`slide-${currentSlide}`);
            if(currentEl) {
                currentEl.classList.remove('opacity-100');
                currentEl.classList.add('opacity-0');
            }

            // Pindah ke gambar berikutnya
            currentSlide = (currentSlide + 1) % totalSlides;
            
            // Tampilkan gambar berikutnya
            const nextEl = document.getElementById(`slide-${currentSlide}`);
            if(nextEl) {
                nextEl.classList.remove('opacity-0');
                nextEl.classList.add('opacity-100');
            }
        }, 3500); // Gambar berganti setiap 3.5 detik
    }
}

document.addEventListener('DOMContentLoaded', renderHome);