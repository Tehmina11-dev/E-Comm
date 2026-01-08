export type Product = {
    id: string;
    name: string;
    price: string;
    rating: number;
    reviews: number;
    description: string;
    category: string;
    image: string;
};

export const products: Product[] = [
    {
        id: "p1",
        name: "Noise-Cancelling Headphones",
        price: "$199.99",
        rating: 4.6,
        reviews: 1124,
        category: "Electronics",
        description:
            "Over-ear comfort, adaptive noise canceling, 30-hour battery life, and a crisp, balanced sound profile tuned for music and calls.",
        image:
            "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "p2",
        name: "Smartwatch Pro",
        price: "$249.00",
        rating: 4.5,
        reviews: 893,
        category: "Wearables",
        description:
            "AMOLED display, heart-rate and sleep tracking, onboard GPS, and 2-day battery life with fast charging support.",
        image:
            "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "p3",
        name: "Ergonomic Chair",
        price: "$329.00",
        rating: 4.7,
        reviews: 642,
        category: "Home Office",
        description:
            "Adjustable lumbar support, breathable mesh, 4D armrests, and a silent tilt mechanism for long work sessions.",
        image:
            "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "p4",
        name: "4K UHD Monitor 27”",
        price: "$389.99",
        rating: 4.4,
        reviews: 531,
        category: "Monitors",
        description:
            "Sharp 4K panel with 99% sRGB, slim bezels, USB-C power delivery, and ergonomic stand adjustments.",
        image:
            "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p5",
        name: "Mechanical Keyboard",
        price: "$129.00",
        rating: 4.8,
        reviews: 2143,
        category: "Peripherals",
        description:
            "Hot-swappable switches, per-key RGB, gasket-mounted plate, and PBT keycaps for a premium typing feel.",
        image:
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p6",
        name: "Portable Bluetooth Speaker",
        price: "$79.99",
        rating: 4.3,
        reviews: 981,
        category: "Audio",
        description:
            "Compact size with room-filling sound, 12-hour battery, IP67 waterproof rating, and multipoint pairing.",
        image:
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    },
    {
        id: "p7",
        name: "Ultra Portable Laptop 14”",
        price: "$1,199.00",
        rating: 4.5,
        reviews: 742,
        category: "Computers",
        description:
            "Lightweight aluminum chassis, 14” QHD display, 16GB RAM, 512GB SSD, and all-day battery life.",
        image:
            "https://images.unsplash.com/photo-1516383740770-fbcc5ccbece0?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p8",
        name: "Smart Home Thermostat",
        price: "$189.99",
        rating: 4.4,
        reviews: 613,
        category: "Smart Home",
        description:
            "Adaptive scheduling, remote app control, energy insights, and easy DIY installation.",
        image:
            "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p9",
        name: "4K Action Camera",
        price: "$259.00",
        rating: 4.2,
        reviews: 534,
        category: "Cameras",
        description:
            "Stabilized 4K60 video, waterproof housing, dual screens, and long-life battery for adventures.",
        image:
            "https://images.unsplash.com/photo-1508898578281-774ac4893c0c?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p10",
        name: "Wireless Charging Stand",
        price: "$49.99",
        rating: 4.6,
        reviews: 1287,
        category: "Accessories",
        description:
            "Fast wireless charging for phone and earbuds, LED status, and case-friendly design.",
        image:
            "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p11",
        name: "Noise-Reducing Desk Mat",
        price: "$39.00",
        rating: 4.7,
        reviews: 903,
        category: "Home Office",
        description:
            "Soft touch surface, sound-dampening core, stitched edges, and non-slip rubber base.",
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p12",
        name: "Classic Cotton Tee",
        price: "$24.00",
        rating: 4.5,
        reviews: 512,
        category: "Clothing",
        description:
            "Soft, breathable cotton with a tailored fit and reinforced seams for everyday wear.",
        image:
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p13",
        name: "Stretch Denim Jeans",
        price: "$59.00",
        rating: 4.4,
        reviews: 621,
        category: "Clothing",
        description:
            "Slim fit jeans with flexible stretch fabric and durable stitching for all-day comfort.",
        image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p14",
        name: "Lightweight Hoodie",
        price: "$48.00",
        rating: 4.6,
        reviews: 433,
        category: "Clothing",
        description:
            "Layer-friendly hoodie with a brushed interior, kangaroo pocket, and adjustable drawcord.",
        image:
            "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p15",
        name: "Running Sneakers",
        price: "$110.00",
        rating: 4.5,
        reviews: 784,
        category: "Shoes",
        description:
            "Responsive midsole cushioning, breathable mesh upper, and grippy outsole for daily runs.",
        image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p16",
        name: "Leather Loafers",
        price: "$129.00",
        rating: 4.3,
        reviews: 342,
        category: "Shoes",
        description:
            "Full-grain leather slip-ons with cushioned insoles and durable rubber soles for comfort.",
        image:
            "https://images.unsplash.com/photo-1528701800489-20be9f1c9e0f?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p17",
        name: "Trail Hiking Boots",
        price: "$149.00",
        rating: 4.7,
        reviews: 281,
        category: "Shoes",
        description:
            "Water-resistant upper, ankle support, and rugged outsole for stability on rough terrain.",
        image:
            "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p18",
        name: "Hydrating Face Serum",
        price: "$32.00",
        rating: 4.6,
        reviews: 912,
        category: "Cosmetics",
        description:
            "Lightweight serum with hyaluronic acid and peptides to boost hydration and smooth texture.",
        image:
            "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa3?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p19",
        name: "Matte Lip Color",
        price: "$19.00",
        rating: 4.4,
        reviews: 645,
        category: "Cosmetics",
        description:
            "Long-wear matte finish with hydrating ingredients to keep lips comfortable all day.",
        image:
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p20",
        name: "Everyday Mascara",
        price: "$18.00",
        rating: 4.5,
        reviews: 712,
        category: "Cosmetics",
        description:
            "Buildable mascara with a precision brush for volume, lift, and smudge-resistant wear.",
        image:
            "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p21",
        name: "Leather Tote Bag",
        price: "$210.00",
        rating: 4.6,
        reviews: 389,
        category: "Accessories",
        description:
            "Spacious tote with interior pockets, premium leather, and reinforced handles for daily carry.",
        image:
            "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p22",
        name: "Aviator Sunglasses",
        price: "$89.00",
        rating: 4.5,
        reviews: 512,
        category: "Accessories",
        description:
            "Polarized lenses with UV protection, stainless steel frame, and adjustable nose pads.",
        image:
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    },
    {
        id: "p23",
        name: "Minimalist Wristwatch",
        price: "$149.00",
        rating: 4.4,
        reviews: 431,
        category: "Accessories",
        description:
            "Sleek stainless steel case, scratch-resistant glass, and a leather strap for timeless style.",
        image:
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    },
];

