export const products = [
    {
        id: 1,
        name: 'Golden Barrel Cactus',
        latinName: 'Echinocactus grusonii',
        price: 185000,
        category: 'large',
        badge: 'Best Seller',
        image: '/image/kaktus_golden_barrel.png',
        description: 'Kaktus bulat ikonik dengan duri emas yang menawan. Echinocactus grusonii dikenal sebagai "Kursi Ibu Mertua" dan merupakan salah satu kaktus hias paling populer di dunia. Bentuknya yang sempurna membuatnya menjadi focal point yang indah di taman atau ruangan.',
        care: [
            '☀️ Sinar matahari langsung 6-8 jam/hari',
            '💧 Siram 1-2 minggu sekali, biarkan tanah kering',
            '🌡️ Suhu ideal 18-35°C',
            '🪴 Media tanam berpasir, drainase baik'
        ]
    },
    {
        id: 2,
        name: 'Mammillaria Berbunga',
        latinName: 'Mammillaria hahniana',
        price: 125000,
        category: 'flowering',
        badge: 'Popular',
        image: '/image/kaktus_mammillaria.png',
        description: 'Mammillaria cantik yang dikenal dengan mahkota bunga pink-nya yang memukau. Dikenal sebagai "Old Lady Cactus", kaktus ini memiliki bulu putih lembut yang menutupi seluruh tubuhnya, memberikan tampilan anggun dan unik.',
        care: [
            '☀️ Sinar terang, hindari matahari siang langsung',
            '💧 Siram setiap 10-14 hari',
            '🌡️ Suhu ideal 15-30°C',
            '🪴 Campuran tanah kaktus dan perlite'
        ]
    },
    {
        id: 3,
        name: 'Star Cactus',
        latinName: 'Astrophytum asterias',
        price: 275000,
        category: 'rare',
        badge: 'Rare',
        image: '/image/kaktus_astrophytum.png',
        description: 'Astrophytum berbentuk bintang yang eksotis dan langka. Kaktus ini memiliki tubuh berbentuk bintang dengan titik-titik putih yang khas. Merupakan koleksi premium bagi pecinta kaktus yang menghargai keunikan bentuk.',
        care: [
            '☀️ Sinar matahari terang namun tidak langsung',
            '💧 Siram hemat, 2-3 minggu sekali',
            '🌡️ Suhu ideal 20-35°C',
            '🪴 Media sangat porous, tambah batu apung'
        ]
    },
    {
        id: 4,
        name: 'Koleksi Kaktus Mini',
        latinName: 'Various Species',
        price: 95000,
        category: 'mini',
        badge: 'New',
        image: '/image/kaktus_mini_collection.png',
        description: 'Set koleksi kaktus mini yang sempurna untuk dekorasi meja kerja, rak buku, atau windowsill. Setiap set berisi varietas kaktus mini yang berbeda dengan pot warna-warni, menambah keceriaan ruangan Anda.',
        care: [
            '☀️ Tempatkan di dekat jendela yang terang',
            '💧 Siram sedikit setiap 1-2 minggu',
            '🌡️ Suhu ruangan normal 20-30°C',
            '🪴 Pot kecil dengan lubang drainase'
        ]
    },
    {
        id: 5,
        name: 'Fairy Castle Cactus',
        latinName: 'Cereus tetragonus',
        price: 165000,
        category: 'large',
        badge: '',
        image: '/image/kaktus_cereus.png',
        description: 'Cereus berbentuk menara kastil yang magical. Kaktus ini tumbuh vertikal dengan cabang-cabang yang menyerupai menara kastil dongeng. Sangat cocok untuk dekorasi modern dan minimalis.',
        care: [
            '☀️ Sinar matahari langsung atau terang',
            '💧 Siram setiap 1-2 minggu di musim panas',
            '🌡️ Suhu ideal 15-35°C, tahan panas',
            '🪴 Tanah berpasir dengan drainase sangat baik'
        ]
    },
    {
        id: 6,
        name: 'Gymnocalycium Berbunga',
        latinName: 'Gymnocalycium mihanovichii',
        price: 145000,
        category: 'flowering',
        badge: 'Favorit',
        image: '/image/kaktus_gymnocalycium.png',
        description: 'Gymnocalycium dengan bunga cerah yang memukau. Kaktus mungil ini menghasilkan bunga besar berwarna pink hingga merah yang kontras indah dengan tubuh hijau gelapnya. Perfect statement piece untuk koleksi Anda.',
        care: [
            '☀️ Cahaya terang tidak langsung',
            '💧 Siram ketika tanah benar-benar kering',
            '🌡️ Suhu ideal 20-30°C',
            '🪴 Campuran tanah kaktus standar'
        ]
    },
    {
        id: 7,
        name: 'Bunny Ears Cactus',
        latinName: 'Opuntia microdasys',
        price: 135000,
        category: 'mini',
        badge: 'Lucu',
        image: '/image/kaktus_bunny_ears.png',
        description: 'Opuntia microdasys yang menggemaskan dengan daun berbentuk telinga kelinci. Kaktus ini memiliki pad datar yang ditutupi glochid halus berwarna keemasan. Tampilannya yang lucu menjadikannya hadiah sempurna untuk pecinta tanaman.',
        care: [
            '☀️ Sinar matahari langsung 4-6 jam/hari',
            '💧 Siram setiap 2 minggu, jangan berlebihan',
            '🌡️ Suhu ideal 18-30°C',
            '🪴 Tanah kaktus dengan pasir kasar'
        ]
    }
];

export const categories = [
    { id: 'all', label: 'Semua' },
    { id: 'mini', label: 'Kaktus Mini' },
    { id: 'large', label: 'Kaktus Besar' },
    { id: 'flowering', label: 'Berbunga' },
    { id: 'rare', label: 'Langka' }
];

export function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

export function getProductsByCategory(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}
