const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();

const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ============================================================
// 1. KHO ẢNH CHẤT LƯỢNG CAO (Không bao giờ lỗi)
// ============================================================
const IMAGES = {
    // Trong nước
    sapa: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&auto=format&fit=crop",
    sapa_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    hagiang: "https://images.unsplash.com/photo-1528127220108-1e6fb526c1d5?w=800&auto=format&fit=crop",
    hagiang_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    halong: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop",
    halong_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    ninhbinh: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&auto=format&fit=crop",
    ninhbinh_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    danang: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    danang_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    hoian: "https://images.unsplash.com/photo-1557750255-c76072a7aad1?w=800&auto=format&fit=crop",
    hoian_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    hue: "https://images.unsplash.com/photo-1590259677334-754641957248?w=800&auto=format&fit=crop",
    hue_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    nhatrang: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    nhatrang_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    dalat: "https://images.unsplash.com/photo-1625409579339-4d8253106e23?w=800&auto=format&fit=crop",
    dalat_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    phuquoc: "https://images.unsplash.com/photo-1540202404-a6f29645756d?w=800&auto=format&fit=crop",
    phuquoc_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    
    // Ngoài nước
    japan: "https://images.unsplash.com/photo-1528164344705-475426879f93?w=800&auto=format&fit=crop",
    japan_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    korea: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=800&auto=format&fit=crop",
    korea_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    thailand: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    thailand_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    europe: "https://images.unsplash.com/photo-1499856831947-94275f75e5f3?w=800&auto=format&fit=crop",
    europe_alt: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    dubai: "https://images.unsplash.com/photo-1512453979798-5ea904ac22ac?w=800&auto=format&fit=crop",
    dubai_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    singapore: "https://images.unsplash.com/photo-1565967511849-76a60a516170?w=800&auto=format&fit=crop",
    singapore_alt: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    china: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop",
    china_alt: "https://images.unsplash.com/photo-1528164344705-475426879f93?w=800&auto=format&fit=crop",
    malaysia: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    malaysia_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    indonesia: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&auto=format&fit=crop",
    indonesia_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    cambodia: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&auto=format&fit=crop",
    cambodia_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
    india: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&auto=format&fit=crop",
    india_alt: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop"
};

// ============================================================
// 2. DANH SÁCH ĐỊA ĐIỂM MẪU (Để nhân bản lên 130 tour)
// ============================================================
const TOUR_TEMPLATES = [
    { 
        name: "Hà Giang - Mùa Hoa Tam Giác Mạch", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.hagiang, IMAGES.hagiang_alt], 
        price: 2500000,
        highlights: ["Chiêm ngưỡng cánh đồng hoa tam giác mạch", "Tham quan các bản làng dân tộc", "Cảnh quan hùng vĩ nhất Việt Nam"],
        schedule: ["Ngày 1: Hà Nội - Hà Giang", "Ngày 2: Thăm các bản làng", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay/xe", "Khách sạn 3-4 sao", "Ăn 6 bữa", "Hướng dẫn viên"],
        excludes: ["Chi phí cá nhân", "Bảo hiểm du lịch"]
    },
    { 
        name: "Sapa - Chinh Phục Fansipan", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.sapa, IMAGES.sapa_alt], 
        price: 3200000,
        highlights: ["Tháp Fansipan - Nóc nhà Đông Dương", "Thị trấn Sapa lãng mạn", "Các dân tộc Tây Bắc"],
        schedule: ["Ngày 1: Hà Nội - Sapa", "Ngày 2: Chinh phục Fansipan", "Ngày 3: Về Hà Nội"],
        includes: ["Vé xe", "Khách sạn 4-5 sao", "Ăn 6 bữa", "Cáp treo"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Hạ Long - Du Thuyền 5 Sao", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.halong, IMAGES.halong_alt], 
        price: 4500000,
        highlights: ["Du thuyền sang trọng 5 sao", "Thăm Động Thiên Cung", "Bãi biển Titop"],
        schedule: ["Ngày 1: Hà Nội - Hạ Long", "Ngày 2: Tham quan Vịnh Hạ Long", "Ngày 3: Về Hà Nội"],
        includes: ["Du thuyền", "Ăn 7 bữa", "Khách sạn trên du thuyền 5 sao"],
        excludes: ["Vé máy bay", "Bảo hiểm"]
    },
    { 
        name: "Ninh Bình - Tràng An Bái Đính", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.ninhbinh, IMAGES.ninhbinh_alt], 
        price: 1800000,
        highlights: ["Thuyền qua Tràng An", "Hang Múa hùng vĩ", "Chùa Bái Đính cổ kính"],
        schedule: ["Ngày 1: Hà Nội - Ninh Bình", "Ngày 2: Tràng An + Bái Đính", "Ngày 3: Về Hà Nội"],
        includes: ["Vé xe", "Khách sạn 3-4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí vui chơi thêm"]
    },
    { 
        name: "Đà Nẵng - Bà Nà Hills - Cầu Vàng", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.danang, IMAGES.danang_alt], 
        price: 3990000,
        highlights: ["Cầu Vàng nổi tiếng thế giới", "Bà Nà Hills phong cảnh đẹp", "Bãi biển Mỹ Khê"],
        schedule: ["Ngày 1: Hà Nội - Đà Nẵng", "Ngày 2: Bà Nà Hills + Cầu Vàng", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4-5 sao", "Ăn 6 bữa", "Cáp treo"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Hội An - Ký Ức Thời Gian", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.hoian, IMAGES.hoian_alt], 
        price: 3500000,
        highlights: ["Phố cổ Hội An UNESCO", "Chùa Cầu nổi tiếng", "Đèn lồng Hội An"],
        schedule: ["Ngày 1: Hà Nội - Đà Nẵng - Hội An", "Ngày 2: Khám phá phố cổ", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Huế - Mộng Mơ Cố Đô", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.hue, IMAGES.hue_alt], 
        price: 2900000,
        highlights: ["Đại nội Huế cổ kính", "Sông Hương lãng mạn", "Lăng các vua triều Nguyễn"],
        schedule: ["Ngày 1: Hà Nội - Huế", "Ngày 2: Tham quan đại nội", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Nha Trang - Thiên Đường Biển Đảo", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.nhatrang, IMAGES.nhatrang_alt], 
        price: 4200000,
        highlights: ["Biển Nha Trang đẹp nhất", "Đảo Hòn Mun san hô phong phú", "Tháp Bà Ponagar"],
        schedule: ["Ngày 1: Hà Nội - Nha Trang", "Ngày 2: Tour đảo", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay", "Resort 4-5 sao", "Ăn 7 bữa", "Tour biển"],
        excludes: ["Chi phí vui chơi thêm"]
    },
    { 
        name: "Đà Lạt - Săn Mây Cầu Đất", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.dalat, IMAGES.dalat_alt], 
        price: 2800000,
        highlights: ["Thành phố ngàn hoa", "Cáp treo Đà Lạt", "Dạo phố cũ lãng mạn"],
        schedule: ["Ngày 1: Hà Nội - Đà Lạt", "Ngày 2: Tham quan các điểm du lịch", "Ngày 3: Về Hà Nội"],
        includes: ["Vé xe", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Phú Quốc - Grand World", 
        cat: "Trong nước", 
        country: "Việt Nam", 
        imgs: [IMAGES.phuquoc, IMAGES.phuquoc_alt], 
        price: 5500000,
        highlights: ["Grand World Phú Quốc", "Biển Sao trắng mịn", "Vinpearl Safari"],
        schedule: ["Ngày 1: Hà Nội - Phú Quốc", "Ngày 2: Grand World + Biển", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay", "Resort 5 sao", "Ăn 7 bữa", "Vé giải trí"],
        excludes: ["Chi phí cá nhân"]
    },
    { 
        name: "Nhật Bản - Mùa Hoa Anh Đào", 
        cat: "Ngoài nước", 
        country: "Nhật Bản", 
        imgs: [IMAGES.japan, IMAGES.japan_alt], 
        price: 25900000,
        highlights: ["Hoa anh đào Kyoto", "Tokyo metopolis", "Tàu cao tốc Shinkansen"],
        schedule: ["Ngày 1-2: Hà Nội - Tokyo", "Ngày 3-4: Kyoto", "Ngày 5: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 5 sao", "Ăn 10 bữa", "Hướng dẫn viên Tiếng Việt"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Hàn Quốc - Seoul - Nami", 
        cat: "Ngoài nước", 
        country: "Hàn Quốc", 
        imgs: [IMAGES.korea, IMAGES.korea_alt], 
        price: 18900000,
        highlights: ["Seoul thương mại hiện đại", "Đảo Nami thơ mộng", "Lâu đài Gyeongbokgung"],
        schedule: ["Ngày 1-2: Hà Nội - Seoul", "Ngày 3: Đảo Nami", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4-5 sao", "Ăn 8 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Thái Lan - Bangkok - Pattaya", 
        cat: "Ngoài nước", 
        country: "Thái Lan", 
        imgs: [IMAGES.thailand, IMAGES.thailand_alt], 
        price: 7900000,
        highlights: ["Bangkok hiện đại", "Pattaya biển đẹp", "Chùa Vàng nổi tiếng"],
        schedule: ["Ngày 1-2: Hà Nội - Bangkok", "Ngày 2-3: Pattaya", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Pháp - Thụy Sĩ - Ý", 
        cat: "Ngoài nước", 
        country: "Châu Âu (Pháp, Thụy Sĩ, Ý)", 
        imgs: [IMAGES.europe, IMAGES.europe_alt], 
        price: 55900000,
        highlights: ["Tháp Eiffel Paris", "Dãy Alps Thụy Sĩ", "Venice lãng mạn"],
        schedule: ["Ngày 1-2: Paris", "Ngày 3-4: Thụy Sĩ", "Ngày 5-6: Ý", "Ngày 7: Về Hà Nội"],
        includes: ["Vé máy bay hạng thương gia", "Khách sạn 5 sao", "Ăn 15 bữa", "Xe tư nhân"],
        excludes: ["Visa Schengen", "Chi phí cá nhân"]
    },
    { 
        name: "Dubai - Sa Mạc Safari", 
        cat: "Ngoài nước", 
        country: "Dubai (UAE)", 
        imgs: [IMAGES.dubai, IMAGES.dubai_alt], 
        price: 32900000,
        highlights: ["Burj Khalifa cao nhất thế giới", "Safari sa mạc hóa lạc", "Playa Jumeirah"],
        schedule: ["Ngày 1-2: Dubai", "Ngày 3: Safari", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Resort 5 sao", "Ăn 8 bữa", "Tour safari"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Singapore - Đảo Sentosa", 
        cat: "Ngoài nước", 
        country: "Singapore", 
        imgs: [IMAGES.singapore, IMAGES.singapore_alt], 
        price: 12900000,
        highlights: ["Gardens by the Bay", "Sentosa Island vui chơi", "Marina Bay Sands"],
        schedule: ["Ngày 1-2: Singapore", "Ngày 2-3: Sentosa", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4-5 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Trung Quốc - Bắc Kinh - Vạn Lý Trường Thành", 
        cat: "Ngoài nước", 
        country: "Trung Quốc", 
        imgs: [IMAGES.china, IMAGES.china_alt], 
        price: 15900000,
        highlights: ["Vạn Lý Trường Thành hùng vĩ", "Thành phố Cấm cổ kính", "Tử Cấm Thành"],
        schedule: ["Ngày 1-2: Bắc Kinh", "Ngày 3: Trường Thành", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Malaysia - Kuala Lumpur - Genting", 
        cat: "Ngoài nước", 
        country: "Malaysia", 
        imgs: [IMAGES.malaysia, IMAGES.malaysia_alt], 
        price: 8900000,
        highlights: ["Twin Towers hiện đại", "Genting Highlands", "Batu Caves"],
        schedule: ["Ngày 1-2: Kuala Lumpur", "Ngày 2-3: Genting", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Indonesia - Bali - Ubud", 
        cat: "Ngoài nước", 
        country: "Indonesia", 
        imgs: [IMAGES.indonesia, IMAGES.indonesia_alt], 
        price: 12900000,
        highlights: ["Đảo Bali thiên đường", "Ubud rừng nhiệt đới", "Chùa Tanah Lot"],
        schedule: ["Ngày 1-2: Bali", "Ngày 2-3: Ubud", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Resort 4-5 sao", "Ăn 8 bữa"],
        excludes: ["Chi phí vui chơi"]
    },
    { 
        name: "Campuchia - Angkor Wat - Siem Reap", 
        cat: "Ngoài nước", 
        country: "Campuchia", 
        imgs: [IMAGES.cambodia, IMAGES.cambodia_alt], 
        price: 5900000,
        highlights: ["Angkor Wat kỳ quan kiến trúc", "Tonlé Sap hồ lớn", "Thị trấn Siem Reap"],
        schedule: ["Ngày 1: Hà Nội - Siem Reap", "Ngày 2: Angkor Wat", "Ngày 3: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 6 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    },
    { 
        name: "Ấn Độ - Delhi - Taj Mahal", 
        cat: "Ngoài nước", 
        country: "Ấn Độ", 
        imgs: [IMAGES.india, IMAGES.india_alt], 
        price: 19900000,
        highlights: ["Taj Mahal kỳ tích", "Delhi cổ kính", "Thắp nến sông Hằng"],
        schedule: ["Ngày 1-2: Delhi", "Ngày 2-3: Agra - Taj Mahal", "Ngày 4: Về Hà Nội"],
        includes: ["Vé máy bay", "Khách sạn 4 sao", "Ăn 8 bữa"],
        excludes: ["Visa", "Chi phí cá nhân"]
    }
];

// ============================================================
// 3. HÀM TẠO 130 DATA TỰ ĐỘNG
// ============================================================
const createNewData = () => {
    console.log("🔄 Đang tạo mới 130 tour với ảnh chuẩn...");
    let tours = [];
    let idCounter = 100;

    // Chúng ta cần 130 tour. Lặp vòng tròn qua danh sách mẫu
    for (let i = 0; i < 130; i++) {
        // Lấy mẫu tour theo thứ tự (quay vòng)
        const template = TOUR_TEMPLATES[i % TOUR_TEMPLATES.length];
        
        // Chọn ảnh ngẫu nhiên từ danh sách ảnh
        const selectedImg = template.imgs[Math.floor(Math.random() * template.imgs.length)];
        
        // Tạo biến thể cho tên tour đỡ nhàm chán
        let variantName = template.name;
        let variantDays = "3N2Đ";
        
        if (i >= 16) { // Các tour sau sẽ có tên khác đi chút
            const types = ["Cao Cấp", "Giá Rẻ", "Trọn Gói", "Mùa Hè", "Mùa Thu", "Tết 2025", "VIP", "Tiết Kiệm"];
            const randomType = types[Math.floor(Math.random() * types.length)];
            variantName = `${template.name} (${randomType})`;
            variantDays = (3 + Math.floor(Math.random() * 3)) + "N" + (2 + Math.floor(Math.random() * 3)) + "Đ";
        }

        // Tạo giá ngẫu nhiên chênh lệch chút xíu
        const randomPrice = template.price + (Math.floor(Math.random() * 20) - 10) * 50000;

        tours.push({
            id: idCounter++,
            name: variantName,
            cat: template.cat,
            country: template.country,
            price: randomPrice,
            oldPrice: randomPrice * 1.3, // Giá cũ cao hơn 30%
            days: variantDays,
            start: template.cat === "Trong nước" ? (["Hà Nội", "TP.HCM", "Đà Nẵng"][Math.floor(Math.random() * 3)]) : (["Hà Nội", "TP.HCM"][Math.floor(Math.random() * 2)]),
            img: selectedImg, // Ảnh ngẫu nhiên từ template
            desc: `Trải nghiệm hành trình ${variantName} đẳng cấp. Dịch vụ tiêu chuẩn 4-5 sao, hướng dẫn viên nhiệt tình.`,
            highlights: template.highlights,
            schedule: template.schedule,
            includes: template.includes,
            excludes: template.excludes,
            rating: (Math.random() * 2 + 3.5).toFixed(1), // Rating 3.5-5.5
            reviews: Math.floor(Math.random() * 200) + 10
        });
    }

    // Đánh dấu 8 tour đầu tiên là HOT
    for(let i=0; i<8; i++) {
        tours[i].isFeatured = true;
    }

    const news = [
        { id: 1, title: "Khai trương tour đoàn tập Đà Lạt 4 ngày", date: "24/03/2026", content: "Giảm 15% cho 50 khách đăng ký đầu tiên. Trải nghiệm săn mây, cà phê, chợ đêm lãng mạn." },
        { id: 2, title: "Mở tuyến mới Hà Giang - Lễ hội Tam Giác Mạch", date: "22/03/2026", content: "Lịch xe 2 chiều từ Hà Nội, ưu đãi combo vé xe + homestay chỉ 2.299.000đ." },
        { id: 3, title: "Tour Hạ Long 3 ngày trọn gói", date: "20/03/2026", content: "Du thuyền 5 sao, ăn uống 3 bữa, vé vui chơi VinWonders + safari Vinpearl." },
        { id: 4, title: "Đà Nẵng - Hội An mùa hè 2026", date: "18/03/2026", content: "Khuyến mãi gia đình, trẻ em miễn phí, tặng vé Flycam chụp ảnh kỷ niệm." },
        { id: 5, title: "Tour quốc tế Thái Lan siêu hấp dẫn", date: "15/03/2026", content: "Bay thẳng Vietnam Airlines, khách sạn 4 sao, ăn 7 bữa, free Visa du lịch." }
    ];

    const reviews = [
        { id: 1, tourId: 101, user: "Lan", rating: 5, comment: "Tour quá tuyệt, hướng dẫn viên dễ thương, dịch vụ chuyên nghiệp." },
        { id: 2, tourId: 104, user: "Hùng", rating: 4, comment: "Tự do khám phá thoải mái, mọi thứ ổn, sẽ giới thiệu bạn bè." }
    ];

    return {
        users: [
            { id: 1, username: 'admin', password: '123', role: 'admin', fullname: 'Admin Quản Trị' },
            { id: 2, username: 'vukhang', password: '123456', role: 'user', fullname: 'Vũ Khánh' , email: 'vukhang@gmail.com'},
            { id: 3, username: 'tranganh', password: '123456', role: 'user', fullname: 'Trần Ngọc Anh', email: 'tranganh@gmail.com' },
            { id: 4, username: 'duonganh', password: '123456', role: 'user', fullname: 'Dương Anh', email: 'duonganh@gmail.com' },
            { id: 5, username: 'tuananh', password: '123456', role: 'user', fullname: 'Nguyễn Tuấn Anh', email: 'tuananh@gmail.com' }
        ],
        tours: tours,
        news: news,
        reviews: reviews,
        bookings: []
    };
};

// ============================================================
// 4. DATABASE HANDLING
// ============================================================

const initDB = () => {
    const data = createNewData();
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
        console.log("✅ Database đã được tạo mới thành công!");
    } catch (err) {
        console.error("Lỗi tạo DB:", err);
    }
    return data;
};

const getDB = () => {
    try {
        if (!fs.existsSync(DB_FILE)) return initDB();
        const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
        if (!data.tours || data.tours.length === 0) return initDB();
        return data;
    } catch (e) {
        return initDB();
    }
};

const saveDB = (data) => {
    try { fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2)); } catch(e){}
};

// ============================================================
// 5. API ROUTES
// ============================================================

// Lấy danh sách tour
app.get('/api/tours', (req, res) => {
    const { q } = req.query;
    let tours = getDB().tours;
    if (q) tours = tours.filter(t => t.name.toLowerCase().includes(q.toLowerCase()));
    res.json(tours);
});

// Lấy chi tiết 1 tour
app.get('/api/tours/:id', (req, res) => {
    const tour = getDB().tours.find(t => t.id == req.params.id);
    if (tour) res.json(tour);
    else res.status(404).json({ message: "Không tìm thấy tour" });
});

// Lấy toàn bộ dữ liệu (tours/news/reviews)
app.get('/api/data', (req, res) => {
    const db = getDB();
    res.json({
        tours: db.tours || [],
        news: db.news || [],
        reviews: db.reviews || []
    });
});

// Lấy review
app.get('/api/reviews', (req, res) => {
    const db = getDB();
    res.json(db.reviews || []);
});

// Thêm review
app.post('/api/reviews', (req, res) => {
    const db = getDB();
    const payload = req.body;
    if (!payload.tourId || !payload.user || !payload.comment) {
        return res.status(400).json({ success: false, msg: 'Dữ liệu review không hợp lệ' });
    }
    const review = {
        id: Date.now(),
        tourId: payload.tourId,
        user: payload.user,
        rating: payload.rating || 5,
        comment: payload.comment,
        date: new Date().toLocaleDateString('vi-VN')
    };
    db.reviews = db.reviews || [];
    db.reviews.unshift(review);
    saveDB(db);
    res.json({ success: true, review });
});

// Đặt tour
app.post('/api/bookings', (req, res) => {
    const db = getDB();
    const payload = req.body;

    if (!payload.userId || !payload.tourName || !payload.price || !payload.phone) {
        return res.status(400).json({ success: false, msg: 'Dữ liệu đặt tour không hợp lệ' });
    }

    const newBooking = {
        id: Date.now(),
        date: new Date().toLocaleDateString('vi-VN'),
        status: 'Chờ xác nhận',
        ...payload
    };

    db.bookings.unshift(newBooking);
    saveDB(db);
    res.json({ success: true, msg: "Đặt tour thành công!", booking: newBooking });
});

// Lấy lịch sử booking (có thể filter userId)
app.get('/api/bookings', (req, res) => {
    const { userId } = req.query;
    const bookings = getDB().bookings || [];
    if (userId) {
        return res.json(bookings.filter(b => b.userId == userId));
    }
    res.json(bookings);
});

// Admin: Login
app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = getDB().users.find(u => u.username === username && u.password === password);
    res.json(user ? { success: true, user } : { success: false });
});

// Đăng ký tài khoản
app.post('/api/auth/register', (req, res) => {
    const { username, password, fullname, email } = req.body;
    const db = getDB();
    
    // Kiểm tra username đã tồn tại chưa
    if (db.users.find(u => u.username === username)) {
        return res.json({ success: false, msg: "Tên đăng nhập đã tồn tại!" });
    }
    
    // Tạo user mới
    const newUser = {
        id: Date.now(),
        username,
        password,
        fullname,
        email,
        role: 'user'
    };
    
    db.users.push(newUser);
    saveDB(db);
    res.json({ success: true, user: newUser });
});

// Admin: Update booking status
app.put('/api/admin/bookings/:id', (req, res) => {
    const { status } = req.body;
    const db = getDB();
    const booking = db.bookings.find(b => b.id == req.params.id);
    if (booking) {
        booking.status = status;
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: "Không tìm thấy booking" });
    }
});

// Admin: patch booking status (hỗ trợ frontend update dùng patch)
app.patch('/api/admin/bookings/:id', (req, res) => {
    const { status } = req.body;
    const db = getDB();
    const booking = db.bookings.find(b => b.id == req.params.id);
    if (booking) {
        booking.status = status;
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: "Không tìm thấy booking" });
    }
});

// Admin: Xóa booking
app.delete('/api/admin/bookings/:id', (req, res) => {
    const db = getDB();
    const idx = db.bookings.findIndex(b => b.id == req.params.id);
    if (idx !== -1) {
        db.bookings.splice(idx, 1);
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: 'Không tìm thấy booking' });
    }
});

// Admin: thêm tour mới
app.post('/api/admin/tours', (req, res) => {
    const db = getDB();
    const newTour = { id: Date.now(), ...req.body };
    db.tours.unshift(newTour);
    saveDB(db);
    res.json({ success: true, tour: newTour });
});

// Admin: xóa tour
app.delete('/api/admin/tours/:id', (req, res) => {
    const db = getDB();
    const idx = db.tours.findIndex(t => t.id == req.params.id);
    if (idx !== -1) {
        db.tours.splice(idx, 1);
        saveDB(db);
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, msg: 'Không tìm thấy tour' });
    }
});

// Admin: Get dashboard data
app.get('/api/admin/dashboard', (req, res) => {
    const db = getDB();
    const confirmedBookings = db.bookings.filter(b => b.status === 'Đã xác nhận' || b.status === 'Hoàn thành');
    const pendingBookings = db.bookings.filter(b => b.status === 'Chờ xác nhận');

    const revenueConfirmed = confirmedBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0);
    const revenuePending = pendingBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0);

    res.json({
        tours: db.tours,
        bookings: db.bookings,
        users: db.users,
        stats: {
            revenue: revenueConfirmed,
            revenueConfirmed,
            revenuePending,
            totalBookings: db.bookings.length,
            confirmedBookings: confirmedBookings.length,
            pendingBookings: pendingBookings.length,
            cancelledBookings: db.bookings.filter(b => b.status === 'Đã hủy').length,
            totalTours: db.tours.length
        }
    });
});

app.get('/api/admin/stats', (req, res) => {
    const db = getDB();
    // Chỉ tính doanh thu từ bookings đã xác nhận hoặc hoàn thành
    const confirmedBookings = db.bookings.filter(b => b.status === 'Đã xác nhận' || b.status === 'Hoàn thành');
    res.json({
        revenue: confirmedBookings.reduce((sum, b) => sum + (parseInt(b.price)||0), 0),
        totalBookings: db.bookings.length,
        confirmedBookings: confirmedBookings.length,
        pendingBookings: db.bookings.filter(b => b.status === 'Chờ xác nhận').length,
        cancelledBookings: db.bookings.filter(b => b.status === 'Đã hủy').length,
        totalTours: db.tours.length
    });
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});