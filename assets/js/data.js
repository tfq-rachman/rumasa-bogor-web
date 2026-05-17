// assets/js/data.js
const database = {
    kedai_kopi: {
        id: "kedai_kopi",
        title: "Kedai Kopi Rumasa",
        tagline: "Menyatu dengan sawah hijau dan alam.",
        maps: "https://maps.app.goo.gl/NXfNyxzDPFXADSQq8", 
       hero_images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop", // Gambar 1: Sawah
            "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop", // Gambar 2: Kopi
           "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1000&auto=format&fit=crop", // Gamb ar 3: Suasana
        ],
        about: "Kedai Kopi Rumasa adalah ruang yang dirancang untuk mengajak pengunjung menikmati momen dengan lebih pelan dan penuh makna. Tempat ini mengusung konsep healing space, dengan suasana yang nyaman, tenang, dan menyatu dengan alam. Menawarkan pemandangan sawah hijau yang menenangkan dan udara segar yang membuat setiap kunjungan terasa seperti sebuah pelarian dari hiruk-pikuk kota. Area outdoor yang luas memungkinkan pengunjung untuk menikmati angin sejuk dan pemandangan alam yang menyejukkan mata, menciptakan ruang untuk relaksasi penuh.",
      
        facilities: [
            { 
                name: "Semi Indoor & Outdoor", 
                desc: "Area bersantai dengan sirkulasi udara alam terbuka yang sejuk.",
                image: "https://images.pexels.com/photos/17960624/pexels-photo-17960624.jpeg?auto=compress&cs=tinysrgb&w=400"
            },
            { 
                name: "Kolam Renang", 
                desc: "Fasilitas kolam segar di tengah lanskap hijau persawahan.",
                image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=400&auto=format&fit=crop&referrerpolicy=no-referrer"
            },
            { 
                name: "Lapangan Terbuka", 
                desc: "Area luas untuk berbagai aktivitas luar ruangan.",
                image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=400&auto=format&fit=crop"
            },
            { 
                name: "Parkir Luas", 
                desc: "Daya tampung kendaraan aman dan memadai.",
                image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=400&auto=format&fit=crop&referrerpolicy=no-referrer"
            },
            { 
                name: "Playground", 
                desc: "Area bermain yang ramah dan aman untuk anak-anak.",
                image: "https://images.pexels.com/photos/19230213/pexels-photo-19230213.jpeg?auto=compress&cs=tinysrgb&w=400"
            }
        ],
        
        menu: [
            { category: "Signature Coffee", items: [
                { name: "Kopi Susu Rumasa", price: "38.000" },
                { name: "Butterscotch Salt", price: "38.000" },
                { name: "Honey Coffee Milk", price: "38.000" }
            ]},
            { category: "Classic Coffee", items: [
                { name: "Espresso Double Shot", price: "28.000" },
                { name: "Cappucino", price: "38.000" },
                { name: "Long Black", price: "35.000" },
                { name: "Cafe Latte", price: "38.000" },
                { name: "Mochaccino", price: "43.000" },
                { name: "Kopi Tubruk", price: "33.000" }
            ]},
            { category: "Filtered Coffee", items: [
                { name: "V60", price: "38.000" },
                { name: "Japanese", price: "40.000" },
                { name: "Special Beans", price: "45.000" }
            ]},
            { category: "Mocktails", items: [
                { name: "Espresso Lychee Fushion", price: "40.000" },
                { name: "Yellow Sparkling", price: "35.000" },
                { name: "Tropical Sunrise", price: "38.000" },
                { name: "Blueberry Field", price: "35.000" }
            ]},
            { category: "Milkbased", items: [
                { name: "Choco Specialty", price: "38.000" },
                { name: "Matcha Latte", price: "38.000" },
                { name: "Babycino", price: "35.000" },
                { name: "Strawberry Milk", price: "35.000" },
                { name: "Blueberry Cake", price: "38.000" },
                { name: "Sugust Candy", price: "38.000" },
                { name: "Baileys Latte", price: "38.000" },
                { name: "Black Forest", price: "38.000" },
                { name: "Ginger Milk", price: "35.000" }
            ]},
            { category: "Artisan Tea & Tea Based", items: [
                { name: "Fruit Garden", price: "38.000" },
                { name: "Chamomile", price: "45.000" },
                { name: "Earl Grey", price: "38.000" },
                { name: "Teman Buku", price: "38.000" },
                { name: "Reguler Tea (Free Refill 2x)", price: "25.000" },
                { name: "Lychee Tea", price: "35.000" },
                { name: "Teh Serai", price: "35.000" }
            ]},
            { category: "Fresh", items: [
                { name: "Es Kelapa Rumasa", price: "38.000" },
                { name: "Air Mineral", price: "15.000" }
            ]},
            { category: "Appetizer", items: [
                { name: "Rujak Cireng", price: "38.000" },
                { name: "Singkong Goreng", price: "35.000" },
                { name: "French Fries", price: "35.000" },
                { name: "Tahu Cabe Garam", price: "35.000" },
                { name: "Risol Mayo", price: "33.000" },
                { name: "Tahu Walik", price: "38.000" },
                { name: "Tape Goreng", price: "33.000" },
                { name: "Aroma Keju", price: "33.000" }
            ]},
            { category: "Main Course", items: [
                { name: "Nasi Siram Lodeh + Telur Dadar", price: "38.000" },
                { name: "Nasi Goreng Rumasa", price: "45.000" },
                { name: "Nasi Goreng Sambal Ijo", price: "45.000" },
                { name: "Omelette with French Fries", price: "40.000" },
                { name: "Mie Goreng Rumasa", price: "40.000" },
                { name: "Mie Godog Rumasa", price: "43.000" },
                { name: "Nasi Ayam Serundeng", price: "45.000" },
                { name: "Nasi Ayam Kremes", price: "45.000" },
                { name: "Nasi Ayam Bakar Rumasa", price: "48.000" },
                { name: "Nasi Ayam Bakar Taliwang", price: "48.000" },
                { name: "Nasi Katsu Kari", price: "45.000" }
            ]},
            { category: "Rice Bowl", items: [
                { name: "Chicken Garlic Matah", price: "40.000" },
                { name: "Chicken Menthai Don", price: "40.000" },
                { name: "Chicken Sweet Sour", price: "40.000" },
                { name: "Chicken Teriyaki", price: "40.000" },
                { name: "Chicken Blackpepper", price: "40.000" },
                { name: "Dori Garlic Matah", price: "40.000" },
                { name: "Dori Sweet Sour", price: "40.000" }
            ]},
            { category: "Sweets", items: [
                { name: "Monblanc", price: "40.000" },
                { name: "Pisang Goreng Srikaya", price: "40.000" },
                { name: "Kaya Toast", price: "35.000" },
                { name: "Gandasturi", price: "33.000" },
                { name: "Pisang Pontianak", price: "33.000" },
                { name: "Risol Coklat Keju", price: "33.000" },
                { name: "Pisang Tanduk", price: "36.000" },
                { name: "Roti Bakar", price: "35.000" }
            ]},
            { category: "Kids Meal", items: [
                { name: "Chicken Katsu", price: "40.000" },
                { name: "Fish & Chip", price: "45.000" }
            ]},
            { category: "Add on", items: [
                { name: "Telur Mata Sapi", price: "10.000" },
                { name: "Telur Krispi", price: "15.000" },
                { name: "Ayam Goreng", price: "20.000" },
                { name: "Ice Cream", price: "8.000" }
            ]}
        ]
    },
    hillside: {
        id: "hillside",
        title: "Rumasa Hillside",
        tagline: "Family-oriented dengan pemandangan bukit.",
        maps: "https://maps.app.goo.gl/DBaJr9aEuta2UyMi6", 
        hero_images: [
            "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?q=80&w=800&auto=format&fit=crop", // Gambar 1: Bukit
            "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop", // Gambar 2: Keluarga
            "https://images.unsplash.com/photo-1596423735880-5f2a689b903e?q=80&w=800&auto=format&fit=crop"  // Gambar 3: Makanan
        ],
        about: "Rumasa Hillside berada di kawasan Cipelang, Cijeruk - Bogor. Hadir sebagai ruang yang lebih luas dan family-oriented. Terdiri dari area indoor, outdoor, dan semi-indoor, cocok untuk keluarga yang datang bersama anak-anak. Tersedia playground, area feeding domba, dan ruang terbuka untuk aktivitas bersama. Rumasa Hillside cocok menjadi pilihan untuk buka bersama keluarga besar maupun komunitas dengan suasana yang lebih santai dan aktif.",
    
        facilities: [
            { 
                name: "Mini Zoo", 
                desc: "Fasilitas interaksi dengan alam, termasuk memberi makan domba.",
                image: "https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=400&auto=format&fit=crop&referrerpolicy=no-referrer" // Gambar domba/zoo
            },
            { 
                name: "Kids Swimming Pool", 
                desc: "Kolam renang khusus yang aman untuk buah hati Anda.",
                image: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=400&auto=format&fit=crop&referrerpolicy=no-referrer" // Gambar kolam
            },
            { 
                name: "VIP Room & Semi Indoor", 
                desc: "Ruang privat eksklusif dan area bersantai semi-terbuka.",
                image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=400&auto=format&fit=crop&referrerpolicy=no-referrer" // Gambar ruangan
            },
            { 
                name: "Playground & Baby Playground", 
                desc: "Fasilitas bermain luar ruangan yang luas dan lengkap untuk berbagai usia.",
                image: "https://images.pexels.com/photos/27008266/pexels-photo-27008266.jpeg?auto=compress&cs=tinysrgb&w=400" // Gambar playground
            },
            { 
                name: "Parkir Luas", 
                desc: "Area parkir yang sangat memadai untuk rombongan besar keluarga.",
                image: "https://images.pexels.com/photos/11261352/pexels-photo-11261352.jpeg?auto=compress&cs=tinysrgb&w=400" // Gambar parkiran
            }
        ],
       
        menu: [
            { category: "Signature Coffee & Classic", items: [
                { name: "Kopi Susu Rumasa", price: "38.000" },
                { name: "Kopi Susu Kampung", price: "38.000" },
                { name: "Butterscotch", price: "40.000" },
                { name: "Long Black", price: "35.000" },
                { name: "Cappucino", price: "38.000" },
                { name: "Cafe Latte", price: "38.000" },
                { name: "Kopi Tubruk", price: "33.000" },
                { name: "Affogato", price: "35.000" },
                { name: "Espresso", price: "28.000" },
                { name: "V60", price: "38.000" },
                { name: "Japanese", price: "40.000" }
            ]},
            { category: "Milkbased", items: [
                { name: "Blueberry Cream", price: "43.000" },
                { name: "Matcha Cream", price: "43.000" },
                { name: "Chocolate Cream", price: "43.000" },
                { name: "Strawberry Baileys", price: "45.000" },
                { name: "Cookies & Cream", price: "45.000" },
                { name: "Classic Baileys", price: "38.000" },
                { name: "Classic Matcha", price: "38.000" },
                { name: "Classic Chocolate", price: "40.000" }
            ]},
            { category: "Mocktails", items: [
                { name: "Es Pala", price: "40.000" },
                { name: "Tropical Sunrise", price: "40.000" },
                { name: "Gula Asam", price: "40.000" },
                { name: "Pinacolada", price: "40.000" }
            ]},
            { category: "Yakult, Regular Tea & Artisan", items: [
                { name: "Reguler Tea (Free Refill 2x)", price: "25.000" },
                { name: "Lemon Tea", price: "33.000" },
                { name: "Lychee Tea", price: "35.000" },
                { name: "Mango Yakult", price: "38.000" },
                { name: "Lychee Yakult", price: "38.000" },
                { name: "Fruit Garden", price: "38.000" },
                { name: "Chamomile", price: "45.000" },
                { name: "Earl Grey", price: "38.000" },
                { name: "Teman Buku", price: "38.000" }
            ]},
            { category: "Fresh", items: [
                { name: "Es Kelapa Rumasa", price: "38.000" },
                { name: "Air Mineral", price: "15.000" }
            ]},
            { category: "Appetizer", items: [
                { name: "Mix Platter", price: "78.000" },
                { name: "Rujak Cireng", price: "38.000" },
                { name: "Singkong Goreng", price: "35.000" },
                { name: "French Fries", price: "35.000" },
                { name: "Risol Mayo", price: "33.000" },
                { name: "Tahu Walik", price: "38.000" }
            ]},
            { category: "Main Course", items: [
                { name: "Nasi Siram Lodeh + Telur Dadar", price: "38.000" },
                { name: "Nasi Goreng Rumasa", price: "48.000" },
                { name: "Nasi Goreng Daun Jeruk", price: "48.000" },
                { name: "Ayam Bakar Taliwang", price: "48.000" },
                { name: "Nasi Katsu Kari", price: "45.000" },
                { name: "Beef Loco Moco", price: "70.000" },
                { name: "Chicken Karage Garlic", price: "45.000" },
                { name: "Chicken Karage Mbe", price: "45.000" },
                { name: "Sop Iga", price: "70.000" },
                { name: "Iga Bakar", price: "75.000" }
            ]},
            { category: "Pasta / Noodles", items: [
                { name: "Creamy Truffle Pasta", price: "55.000" },
                { name: "Aglio Olio", price: "58.000" },
                { name: "Vietnam Pho", price: "65.000" }
            ]},
            { category: "Sweets", items: [
                { name: "Pisang Goreng Srikaya", price: "40.000" },
                { name: "French Toast with Ice Cream", price: "48.000" },
                { name: "Risol Coklat Keju", price: "33.000" },
                { name: "Aroma Keju", price: "33.000" }
            ]},
            { category: "Add on", items: [
                { name: "Ice Cream", price: "8.000" },
                { name: "Nasi Putih", price: "10.000" }
            ]}
        ]
    }
};