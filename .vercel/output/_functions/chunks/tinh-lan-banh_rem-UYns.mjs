import { t as __exportAll } from "./rolldown-runtime_D7D4PA-g.mjs";
import { d as renderTemplate, f as maybeRenderHead, i as renderComponent, m as addAttribute } from "./server_3Z62SKZW.mjs";
import { t as createComponent } from "./compiler_ChiRdgd8.mjs";
import { n as siteConfig_default, t as $$BaseLayout } from "./BaseLayout_DP1mqfDa.mjs";
//#region src/pages/tinh-lan-banh.astro
var tinh_lan_banh_exports = /* @__PURE__ */ __exportAll({
	default: () => $$TinhLanBanh,
	file: () => $$file,
	url: () => $$url
});
var $$TinhLanBanh = createComponent(($$result, $$props, $$slots) => {
	const enrichedVehicles = [
		{
			"slug": "ford-ranger-xls-2-0l-4x2-at",
			"name": "Ford Ranger XLS 2.0L 4x2 AT",
			"brand": "Ford",
			"subKey": "ford-ranger",
			"subCategory": "Ford Ranger",
			"price": 726e6,
			"minPrice": 726e6,
			"taxRate": 6,
			"image": "/images/ford-ranger-xls-2-0l-4x2-at-02758.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi, trục cam kép, làm mát khí nạp",
				"Dung tích xi-lanh": "1.996 cc",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Một cầu chủ động (4x2)",
				"Tiêu chuẩn khí thải": "Euro 5",
				"Kích thước (DxRxC)": "5.346 x 1.918 x 1.884 mm",
				"Chiều dài cơ sở": "3.270 mm",
				"Khoảng sáng gầm xe": "219 mm",
				"Cỡ lốp & Mâm": "255/70 R16 - Vành hợp kim 16 inch"
			},
			"specialSpecs": {
				"Đèn chiếu sáng": "LED tự động kết hợp đèn chạy ban ngày LED",
				"Màn hình & Giải trí": "TFT cảm ứng 12 inch, SYNC 4A, Apple CarPlay & Android Auto không dây",
				"Bảng đồng hồ": "Màn hình kỹ thuật số 8 inch",
				"An toàn & Hỗ trợ lái": "Camera lùi, ABS & EBD, Cân bằng điện tử ESP, Hỗ trợ khởi hành ngang dốc, Kiểm soát hành trình",
				"Tiện ích thùng xe": "Bậc lên xuống phía sau tích hợp hông thùng"
			}
		},
		{
			"slug": "ford-ranger-xls-2-0l-4x4-at",
			"name": "Ford Ranger XLS 2.0L 4x4 AT",
			"brand": "Ford",
			"subKey": "ford-ranger",
			"subCategory": "Ford Ranger",
			"price": 795e6,
			"minPrice": 795e6,
			"taxRate": 6,
			"image": "/images/ford-ranger-xls-2-0l-4x4-at-28899.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi, trục cam kép, làm mát khí nạp",
				"Dung tích xi-lanh": "1.996 cc",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Hai cầu chủ động (4x4), gài cầu điện tử Shift-on-the-fly",
				"Khóa vi sai cầu sau": "Có (Điều khiển điện)",
				"Kích thước (DxRxC)": "5.346 x 1.918 x 1.884 mm",
				"Khoảng sáng gầm xe": "219 mm",
				"Cỡ lốp & Mâm": "255/70 R16 - Vành hợp kim 16 inch",
				"Chiều dài cơ sở": "3.270 mm",
				"Tiêu chuẩn khí thải": "Euro 5"
			},
			"specialSpecs": {
				"An toàn & Hỗ trợ lái": "Khóa vi sai cầu sau, Hỗ trợ đổ đèo, Hỗ trợ khởi hành ngang dốc • Camera lùi, Cân bằng điện tử ESP, Kiểm soát hành trình Cruise Control",
				"Đèn chiếu sáng": "LED kết hợp đèn chạy ban ngày LED",
				"Màn hình & Giải trí": "TFT cảm ứng 12 inch, SYNC 4A không dây"
			}
		},
		{
			"slug": "ford-ranger-wildtrak-2-0l-4x4-at",
			"name": "Ford Ranger Wildtrak 2.0L 4x4 AT",
			"brand": "Ford",
			"subKey": "ford-ranger",
			"subCategory": "Ford Ranger",
			"price": 973e6,
			"minPrice": 973e6,
			"taxRate": 6,
			"image": "/images/ford-ranger-wildtrak-2-0l-4x4-at-80159.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Hai cầu chủ động (4x4), gài cầu điện, khóa vi sai cầu sau",
				"Chế độ lái": "6 chế độ lái địa hình (Normal, Eco, Tow/Haul, Slippery, Mud/Ruts, Sand)",
				"Hệ thống phanh": "Phanh đĩa cả 4 bánh",
				"Cỡ lốp & Mâm": "255/65 R18 - Vành hợp kim 18 inch",
				"Kích thước (DxRxC)": "5.346 x 1.918 x 1.884 mm",
				"Chiều dài cơ sở": "3.270 mm",
				"Khoảng sáng gầm xe": "219 mm",
				"Tiêu chuẩn khí thải": "Euro 5",
				"Dung tích xi-lanh": "1.996 cc"
			},
			"specialSpecs": {
				"An toàn & Hỗ trợ lái": "Camera 360, Cảm biến trước sau, Ga tự động thích ứng (ACC), Cảnh báo điểm mù BLIS, Giữ làn đường LKA/LDW, Phanh khẩn cấp AEB, Cảm biến áp suất lốp TPMS",
				"Nội thất & Tiện nghi": "Ghế da Vinyl thêu chỉ cam, ghế lái chỉnh điện 8 hướng, điều hòa tự động 2 vùng • Màn hình 12 inch SYNC 4A, 6 loa, Sạc không dây, Nguồn điện 400W (220V)",
				"Ngoại thất": "Giá nóc & thanh thể thao Wildtrak, Gạt mưa tự động"
			}
		},
		{
			"slug": "ford-ranger-wildtrak-3-0l-4x4-at",
			"name": "Ford Ranger Wildtrak 3.0L V6 4x4 AT",
			"brand": "Ford",
			"subKey": "ford-ranger",
			"subCategory": "Ford Ranger",
			"price": 1093e6,
			"minPrice": 1093e6,
			"taxRate": 6,
			"image": "/images/ford-ranger-wildtrak-3-0l-4x4-at-15488.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 3.0L V6 Lion, DOHC, làm mát khí nạp",
				"Dung tích xi-lanh": "2.993 cc",
				"Công suất cực đại": "250 PS / 3.250 vòng/phút",
				"Mô-men xoắn cực đại": "600 Nm / 1.750 - 2.250 vòng/phút",
				"Hộp số": "Số tự động 10 cấp điện tử (10AT E-Shifter)",
				"Hệ dẫn động": "Hai cầu chủ động 4x4 (có chế độ 4A gài cầu tự động), khóa vi sai cầu sau",
				"Hệ thống phanh": "Phanh đĩa cả 4 bánh",
				"Cỡ lốp & Mâm": "255/65 R18 - Vành hợp kim 18 inch",
				"Kích thước (DxRxC)": "5.346 x 1.918 x 1.884 mm",
				"Chiều dài cơ sở": "3.270 mm",
				"Khoảng sáng gầm xe": "219 mm",
				"Tiêu chuẩn khí thải": "Euro 5"
			},
			"specialSpecs": {
				"Đèn chiếu sáng": "LED Matrix tự động điều chỉnh góc chiếu & chống chói",
				"An toàn & Hỗ trợ lái": "Camera 360, ACC, BLIS, LKA/LDW, FCW & AEB, TPMS, Cảm biến trước sau",
				"Nội thất & Tiện nghi": "Cần số điện tử E-Shifter, Ghế da Wildtrak chỉnh điện 8 hướng, Điều hòa tự động 2 vùng • Màn hình 12 inch SYNC 4A không dây, 6 loa, Sạc không dây, Nguồn 400W (220V)"
			}
		},
		{
			"slug": "ford-ranger-raptor-3-0l-4wd-at",
			"name": "Ford Ranger Raptor 3.0L V6 Twin-Turbo 4WD AT",
			"brand": "Ford",
			"subKey": "ford-ranger-raptor",
			"subCategory": "Ford Ranger Raptor",
			"price": 1448e6,
			"minPrice": 1448e6,
			"taxRate": 6,
			"image": "/images/ford-ranger-raptor-3-0l-4wd-at-94676.webp",
			"chassisSpecs": {
				"Động cơ": "Xăng EcoBoost Twin-Turbo 3.0L V6 GTDi, DOHC",
				"Dung tích xi-lanh": "2.956 cc",
				"Công suất cực đại": "397 PS / 5.650 vòng/phút",
				"Mô-men xoắn cực đại": "583 Nm / 3.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp điện tử (10AT E-Shifter) + Lẫy chuyển số",
				"Hệ dẫn động": "4WD toàn thời gian & bán thời gian, Khóa vi sai cầu trước & cầu sau",
				"Hệ thống treo": "FOX Live Valve 2.5 inch điện tử thích ứng địa hình",
				"Kích thước (DxRxC)": "5.401 x 2.028 x 1.922 mm",
				"Chiều dài cơ sở": "3.270 mm",
				"Khoảng sáng gầm xe": "230 mm",
				"Cỡ lốp & Mâm": "LT285/70 R17 (lốp địa hình chuyên dụng) - Vành hợp kim 17 inch"
			},
			"specialSpecs": {
				"Đèn chiếu sáng": "LED Matrix tự động bật & chống chói tự động",
				"An toàn & Off-road": "Camera 360, Trail Control, ACC, BLIS, LKA/LDW, FCW & AEB, TPMS, Cảm biến trước sau",
				"Âm thanh & Màn hình": "Dàn 10 loa B&O cao cấp, Đồng hồ 12.4 inch, Màn hình trung tâm 12 inch SYNC 4A",
				"Nội thất": "Ghế da cao cấp chỉnh điện, Điều hòa tự động 2 vùng, Sạc không dây, Nguồn 400W (220V)"
			}
		},
		{
			"slug": "ford-everest-active-2-0l-at-4x2",
			"name": "Ford Everest Active 2.0L AT 4x2",
			"brand": "Ford",
			"subKey": "ford-everest",
			"subCategory": "Ford Everest",
			"price": 1129e6,
			"minPrice": 1129e6,
			"taxRate": 10,
			"image": "/images/ford-everest-active-2-0l-at-4x2-78008.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi, trục cam kép, làm mát khí nạp",
				"Dung tích xi-lanh": "1.996 cc",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Một cầu chủ động (4x2)",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,2 L/100 km",
				"Kích thước (DxRxC)": "4.914 x 1.923 x 1.842 mm",
				"Chiều dài cơ sở": "2.900 mm",
				"Khoảng sáng gầm xe": "200 mm",
				"Cỡ lốp & Mâm": "255/65 R18 - Vành hợp kim 18 inch"
			},
			"specialSpecs": {
				"Đèn chiếu sáng": "LED tự động bật đèn",
				"Màn hình & Giải trí": "TFT cảm ứng 12 inch, SYNC 4A, 8 loa",
				"Bảng đồng hồ": "Màn hình kỹ thuật số 8 inch",
				"An toàn & Hỗ trợ lái": "Camera lùi, Cảm biến trước & sau, Cảnh báo lệch làn & giữ làn, Phanh tự động khẩn cấp, 7 túi khí",
				"Bảo hành": "5 năm hoặc 150.000 km"
			}
		},
		{
			"slug": "ford-everest-sport-2-0l-at-4x2",
			"name": "Ford Everest Sport 2.0L AT 4x2",
			"brand": "Ford",
			"subKey": "ford-everest",
			"subCategory": "Ford Everest",
			"price": 1209e6,
			"minPrice": 1209e6,
			"taxRate": 10,
			"image": "/images/ford-everest-sport-2-0l-at-4x2-90120.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Một cầu chủ động (4x2)",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,5 L/100 km",
				"Cỡ lốp & Mâm": "255/55 R20 - Vành hợp kim 20 inch",
				"Kích thước (DxRxC)": "4.914 x 1.923 x 1.842 mm",
				"Chiều dài cơ sở": "2.900 mm",
				"Khoảng sáng gầm xe": "200 mm",
				"Bảo hành": "5 năm hoặc 150.000 km",
				"Dung tích xi-lanh": "1.996 cc"
			},
			"specialSpecs": {
				"Ngoại thất": "Gói chi tiết thể thao tối màu, Cửa hậu đóng/mở điện",
				"Nội thất & Tiện nghi": "Màn hình 12 inch SYNC 4A, Ghế lái & ghế phụ chỉnh điện 8 hướng, Điều hòa tự động 2 vùng, Ổ cắm 400W (220V)",
				"An toàn & Hỗ trợ lái": "Camera 360, Cảm biến trước sau, Ga tự động thích ứng (ACC), Cảnh báo điểm mù BLIS, Giữ làn đường, Phanh khẩn cấp AEB"
			}
		},
		{
			"slug": "ford-everest-platinum-2-0l-at-4x2",
			"name": "Ford Everest Platinum 2.0L AT 4x2",
			"brand": "Ford",
			"subKey": "ford-everest",
			"subCategory": "Ford Everest",
			"price": 1335e6,
			"minPrice": 1335e6,
			"taxRate": 10,
			"image": "/images/ford-everest-platinum-2-0l-at-4x2-90788.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Một cầu chủ động (4x2)",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,4 L/100 km",
				"Cỡ lốp & Mâm": "255/55 R20 - Vành hợp kim 20 inch",
				"Kích thước (DxRxC)": "4.914 x 1.923 x 1.842 mm",
				"Chiều dài cơ sở": "2.900 mm",
				"Khoảng sáng gầm xe": "200 mm",
				"Bảo hành": "5 năm hoặc 150.000 km",
				"Dung tích xi-lanh": "1.996 cc"
			},
			"specialSpecs": {
				"Đèn chiếu sáng": "LED Matrix tự động chống chói",
				"Ngoại thất": "Cửa sổ trời toàn cảnh Panorama, Cửa hậu đóng/mở điện",
				"Nội thất & Tiện nghi": "Ghế da cao cấp chỉnh điện 8 hướng, Hàng ghế thứ 3 gập điện, Đồng hồ 12.4 inch, Màn hình 12 inch SYNC 4A",
				"An toàn & Hỗ trợ lái": "Camera 360, ACC, BLIS, LKA/LDW, FCW & AEB, TPMS"
			}
		},
		{
			"slug": "ford-everest-platinum-2-0l-at-4x4",
			"name": "Ford Everest Platinum 2.0L AT 4x4",
			"brand": "Ford",
			"subKey": "ford-everest",
			"subCategory": "Ford Everest",
			"price": 144e7,
			"minPrice": 144e7,
			"taxRate": 10,
			"image": "/images/ford-everest-platinum-2-0l-at-4x4-63614.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.0L I4 TDCi",
				"Công suất cực đại": "170 PS / 3.500 vòng/phút",
				"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp (10AT)",
				"Hệ dẫn động": "Hai cầu chủ động (4x4) + Kiểm soát đường địa hình",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,8 L/100 km",
				"Cỡ lốp & Mâm": "255/55 R20 - Vành hợp kim 20 inch",
				"Kích thước (DxRxC)": "4.914 x 1.923 x 1.842 mm",
				"Chiều dài cơ sở": "2.900 mm",
				"Khoảng sáng gầm xe": "200 mm",
				"Bảo hành": "5 năm hoặc 150.000 km",
				"Dung tích xi-lanh": "1.996 cc"
			},
			"specialSpecs": {
				"Đèn chiếu sáng": "LED Matrix tự động chống chói",
				"Ngoại thất": "Cửa sổ trời toàn cảnh Panorama, Cửa hậu đóng/mở điện",
				"Nội thất & Tiện nghi": "Ghế da cao cấp, Hàng ghế thứ 3 gập điện, Đồng hồ 12.4 inch, Màn hình 12 inch SYNC 4A",
				"An toàn & Hỗ trợ lái": "Camera 360, Hỗ trợ đổ đèo, ACC, BLIS, LKA/LDW, AEB, TPMS"
			}
		},
		{
			"slug": "ford-everest-platinum-plus-2-3l-at-4x4",
			"name": "Ford Everest Platinum+ 2.3L EcoBoost AT 4x4",
			"brand": "Ford",
			"subKey": "ford-everest",
			"subCategory": "Ford Everest",
			"price": 1629e6,
			"minPrice": 1629e6,
			"taxRate": 10,
			"image": "/images/ford-everest-platinum-plus-2-3l-at-4x4-46926.webp",
			"chassisSpecs": {
				"Động cơ": "Xăng EcoBoost 2.3L I4 GTDi, DOHC, làm mát khí nạp",
				"Dung tích xi-lanh": "2.261 cc",
				"Công suất cực đại": "300 PS / 5.500 vòng/phút",
				"Mô-men xoắn cực đại": "446 Nm / 3.500 vòng/phút",
				"Hộp số": "Số tự động 10 cấp điện tử (10AT E-Shifter)",
				"Hệ dẫn động": "Hai cầu chủ động (4x4) + Kiểm soát đường địa hình",
				"Cỡ lốp & Mâm": "275/45 R21 - Vành hợp kim 21 inch",
				"Kích thước (DxRxC)": "4.914 x 1.923 x 1.842 mm",
				"Chiều dài cơ sở": "2.900 mm",
				"Khoảng sáng gầm xe": "200 mm",
				"Bảo hành": "5 năm hoặc 150.000 km"
			},
			"specialSpecs": {
				"Màn hình & Giải trí": "Dàn âm thanh 12 loa B&O cao cấp",
				"Nội thất & Tiện nghi": "Ghế da cao cấp có thông gió & sưởi, chỉnh điện 10 hướng nhớ vị trí ghế lái, Hàng ghế 3 gập điện",
				"Ngoại thất": "Chữ nổi PLATINUM trên nắp capo, Đèn LED Matrix, Cửa sổ trời toàn cảnh Panorama, Mâm 21 inch",
				"An toàn & Hỗ trợ lái": "Camera 360, Gói ADAS đầy đủ (ACC, BLIS, LKA/LDW, AEB, TPMS)"
			}
		},
		{
			"slug": "ford-territory-trend-1-5l-at",
			"name": "Ford Territory Trend 1.5L AT",
			"brand": "Ford",
			"subKey": "ford-territory",
			"subCategory": "Ford Territory",
			"price": 739e6,
			"minPrice": 739e6,
			"taxRate": 10,
			"image": "/images/ford-territory.jpg",
			"chassisSpecs": {
				"Động cơ": "Xăng 1.5L EcoBoost tăng áp I4, phun xăng trực tiếp",
				"Dung tích xi-lanh": "1.490 cc",
				"Công suất cực đại": "160 PS / 5.400 - 5.700 vòng/phút",
				"Mô-men xoắn cực đại": "248 Nm / 1.500 - 3.500 vòng/phút",
				"Hộp số": "Số tự động 7 cấp (7AT) + 4 chế độ lái",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,40 L/100 km",
				"Kích thước (DxRxC)": "4.685 x 1.935 x 1.706 mm",
				"Khoảng sáng gầm xe": "190 mm",
				"Cỡ lốp & Mâm": "235/55 R18 - Vành hợp kim 18 inch"
			},
			"specialSpecs": {
				"Màn hình & Giải trí": "Màn hình trung tâm 12.3 inch cảm ứng, Apple CarPlay & Android Auto không dây, Đồng hồ 7 inch, 6 loa",
				"Nội thất & Tiện nghi": "Ghế da Vinyl, Ghế lái chỉnh điện 10 hướng, Điều hòa tự động 2 vùng có cửa gió sau",
				"An toàn & Hỗ trợ lái": "Camera lùi, Cảm biến sau, ABS/EBD, Cân bằng điện tử ESP, Hỗ trợ khởi hành ngang dốc, Hỗ trợ đổ đèo, Cruise Control, TPMS"
			}
		},
		{
			"slug": "ford-territory-titanium-1-5l-at",
			"name": "Ford Territory Titanium 1.5L AT",
			"brand": "Ford",
			"subKey": "ford-territory",
			"subCategory": "Ford Territory",
			"price": 819e6,
			"minPrice": 819e6,
			"taxRate": 10,
			"image": "/images/ford-territory.jpg",
			"chassisSpecs": {
				"Động cơ": "Xăng 1.5L EcoBoost tăng áp I4 (160 PS / 248 Nm)",
				"Hộp số": "Số tự động 7 cấp (7AT) + 4 chế độ lái",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,40 L/100 km",
				"Kích thước (DxRxC)": "4.685 x 1.935 x 1.706 mm",
				"Cỡ lốp & Mâm": "235/55 R18 - Vành hợp kim 18 inch",
				"Khoảng sáng gầm xe": "190 mm",
				"Dung tích xi-lanh": "1.490 cc",
				"Công suất cực đại": "160 PS / 5.400 - 5.700 vòng/phút",
				"Mô-men xoắn cực đại": "248 Nm / 1.500 - 3.500 vòng/phút"
			},
			"specialSpecs": {
				"Ngoại thất": "Cửa sổ trời toàn cảnh Panorama, Cửa hậu đóng/mở điện, Đèn pha chống chói tự động, Gạt mưa tự động",
				"An toàn & Hỗ trợ lái": "Camera 360, Cảm biến trước sau, ACC Stop & Go, Hỗ trợ lái khi ùn tắc, Phanh khẩn cấp AEB, BLIS, Giữ làn đường LKA/LDW",
				"Nội thất & Tiện nghi": "8 loa hiệu ứng âm thanh vòm, Sạc không dây, Lọc không khí cao cấp, Đèn trang trí nội thất đa màu"
			}
		},
		{
			"slug": "ford-territory-titanium-x-1-5l-at",
			"name": "Ford Territory Titanium X 1.5L AT",
			"brand": "Ford",
			"subKey": "ford-territory",
			"subCategory": "Ford Territory",
			"price": 875e6,
			"minPrice": 875e6,
			"taxRate": 10,
			"image": "/images/ford-territory.jpg",
			"chassisSpecs": {
				"Động cơ": "Xăng 1.5L EcoBoost tăng áp I4 (160 PS / 248 Nm)",
				"Hộp số": "Số tự động 7 cấp (7AT) + 4 chế độ lái",
				"Kích thước (DxRxC)": "4.685 x 1.935 x 1.706 mm",
				"Cỡ lốp & Mâm": "235/50 R19 - Vành hợp kim 19 inch",
				"Khoảng sáng gầm xe": "190 mm",
				"Dung tích xi-lanh": "1.490 cc",
				"Công suất cực đại": "160 PS / 5.400 - 5.700 vòng/phút",
				"Mô-men xoắn cực đại": "248 Nm / 1.500 - 3.500 vòng/phút"
			},
			"specialSpecs": {
				"Nội thất & Tiện nghi": "Ghế da cao cấp có thông gió hàng ghế trước, Ghế phụ chỉnh điện 4 hướng, Màn hình đôi 12.3 inch • Cửa sổ trời toàn cảnh, Cốp điện, Sạc không dây, 8 loa âm thanh vòm",
				"An toàn & Hỗ trợ lái": "Camera 360, ACC Stop & Go, Traffic Jam Assist, AEB, BLIS, LKA/LDW"
			}
		},
		{
			"slug": "ford-territory-platinum-1-5l-at",
			"name": "Ford Territory Platinum 1.5L AT",
			"brand": "Ford",
			"subKey": "ford-territory",
			"subCategory": "Ford Territory",
			"price": 916e6,
			"minPrice": 916e6,
			"taxRate": 10,
			"image": "/images/ford-territory-platinum-1-5l-at-trang-88305.webp",
			"chassisSpecs": {
				"Động cơ": "Xăng 1.5L EcoBoost tăng áp I4 (160 PS / 248 Nm)",
				"Hộp số": "Số tự động 7 cấp (7AT) + 4 chế độ lái",
				"Mức tiêu thụ nhiên liệu (tổ hợp)": "7,40 L/100 km",
				"Cỡ lốp & Mâm": "235/50 R19 - Vành hợp kim 19 inch họa tiết mới",
				"Kích thước (DxRxC)": "4.685 x 1.935 x 1.706 mm",
				"Khoảng sáng gầm xe": "190 mm",
				"Dung tích xi-lanh": "1.490 cc",
				"Công suất cực đại": "160 PS / 5.400 - 5.700 vòng/phút",
				"Mô-men xoắn cực đại": "248 Nm / 1.500 - 3.500 vòng/phút"
			},
			"specialSpecs": {
				"Ngoại thất": "Đèn định vị toàn dải Coast-to-Coast, Chữ nổi trên nắp capo, Ốp bậc cửa phát sáng",
				"Nội thất & Tiện nghi": "10 loa cao cấp kèm Amply, Gương chiếu hậu trong điện tử tích hợp Camera, Ghế da thông gió",
				"An toàn & Hỗ trợ lái": "Camera 360, ACC Stop & Go, Traffic Jam Assist, AEB, BLIS, LKA/LDW, TPMS"
			}
		},
		{
			"slug": "ford-transit-trend-16-cho",
			"name": "Ford Transit Trend 16 Chỗ",
			"brand": "Ford",
			"subKey": "ford-transit",
			"subCategory": "Ford Transit",
			"price": 907e6,
			"minPrice": 907e6,
			"taxRate": 2,
			"image": "/images/ford-transit-trend-16-cho-trang-92298.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.3L TDCi, trục cam kép, làm mát khí nạp",
				"Dung tích xi-lanh": "2.296 cc",
				"Công suất cực đại": "171 PS / 3.200 vòng/phút",
				"Mô-men xoắn cực đại": "425 Nm / 1.400 - 2.400 vòng/phút",
				"Hộp số": "Số sàn 6 cấp (6MT)",
				"Kích thước (DxRxC)": "5.998 x 2.068 x 2.485 mm",
				"Chiều dài cơ sở": "3.750 mm",
				"Khoảng sáng gầm xe": "150 mm",
				"Cỡ lốp & Mâm": "235/65 R16C - Vành thép 16 inch"
			},
			"specialSpecs": {
				"Ngoại thất": "Đèn pha LED & đèn ban ngày LED chữ C, Bậc bước chân điện, Gương chỉnh & gập điện",
				"Nội thất & Tiện nghi": "Màn hình trung tâm cảm ứng 8 inch, 6 loa, Ghế nỉ kết hợp Vinyl ngả độc lập",
				"An toàn & Hỗ trợ lái": "Camera lùi, Cảm biến đỗ xe sau, ABS & EBD, Cân bằng điện tử ESP, Cruise Control"
			}
		},
		{
			"slug": "ford-transit-premium-16-cho",
			"name": "Ford Transit Premium 16 Chỗ",
			"brand": "Ford",
			"subKey": "ford-transit",
			"subCategory": "Ford Transit",
			"price": 999e6,
			"minPrice": 999e6,
			"taxRate": 2,
			"image": "/images/ford-transit-premium-16-cho-88423.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.3L TDCi (171 PS / 425 Nm)",
				"Hộp số": "Số sàn 6 cấp (6MT)",
				"Kích thước (DxRxC)": "5.998 x 2.068 x 2.775 mm (Trần cao)",
				"Chiều dài cơ sở": "3.750 mm",
				"Cỡ lốp & Mâm": "235/65 R16C - Vành hợp kim 16 inch",
				"Khoảng sáng gầm xe": "150 mm",
				"Dung tích xi-lanh": "2.296 cc",
				"Công suất cực đại": "171 PS / 3.200 vòng/phút",
				"Mô-men xoắn cực đại": "425 Nm / 1.400 - 2.400 vòng/phút"
			},
			"specialSpecs": {
				"Nội thất & Tiện nghi": "Cửa trượt điện & bậc bước chân điện, Màn hình đôi 12.3 inch (CarPlay/Android Auto không dây), Điều hòa tự động • Giá hành lý chạy dọc 2 bên, Hàng ghế cuối gập phẳng, Cổng sạc USB hàng ghế sau",
				"An toàn & Hỗ trợ lái": "2 túi khí trước, Camera lùi, Cảm biến sau, ESP, Cruise Control, Đèn LED tự động & gạt mưa tự động"
			}
		},
		{
			"slug": "ford-transit-premium-plus-18-cho",
			"name": "Ford Transit Premium+ 18 Chỗ",
			"brand": "Ford",
			"subKey": "ford-transit",
			"subCategory": "Ford Transit",
			"price": 1091e6,
			"minPrice": 1091e6,
			"taxRate": 2,
			"image": "/images/ford-transit-premium-plus-18-cho-trang-71456.webp",
			"chassisSpecs": {
				"Động cơ": "Turbo Diesel 2.3L TDCi (171 PS / 425 Nm)",
				"Hộp số": "Số sàn 6 cấp (6MT)",
				"Kích thước (DxRxC)": "6.703 x 2.164 x 2.775 mm",
				"Chiều dài cơ sở": "3.750 mm",
				"Cỡ lốp & Mâm": "195/75 R16C (Trước đơn - Sau đôi) - Vành hợp kim 16 inch",
				"Khoảng sáng gầm xe": "150 mm",
				"Dung tích xi-lanh": "2.296 cc",
				"Công suất cực đại": "171 PS / 3.200 vòng/phút",
				"Mô-men xoắn cực đại": "425 Nm / 1.400 - 2.400 vòng/phút"
			},
			"specialSpecs": {
				"Nội thất & Tiện nghi": "Cửa trượt điện & bậc bước chân điện, Màn hình đôi 12.3 inch không dây, Điều hòa tự động, Giá hành lý trên cao • 18 chỗ ngồi rộng rãi, lưng ghế ngả độc lập có tựa tay, cổng sạc USB hàng ghế sau",
				"An toàn & Hỗ trợ lái": "2 túi khí trước, Camera lùi, Cảm biến sau, ABS/EBD, ESP, Cruise Control"
			}
		},
		{
			"slug": "ford-mustang-mach-e-premium-awd",
			"name": "Ford Mustang Mach-E Premium AWD",
			"brand": "Ford",
			"subKey": "ford-mustang-mach-e",
			"subCategory": "Ford Mustang Mach-E",
			"price": 1699e6,
			"minPrice": 1699e6,
			"taxRate": 0,
			"image": "/images/ford-mustang-mach-e-premium-awd-do-the-thao-62697.webp",
			"chassisSpecs": {
				"Động cơ": "Động cơ điện kép (Dual Electric Motor)",
				"Công suất cực đại": "395 PS (290,4 kW)",
				"Mô-men xoắn cực đại": "676 Nm",
				"Hệ dẫn động": "Hai cầu chủ động toàn thời gian (AWD)",
				"Dung lượng pin khả dụng": "88 kWh (Cổng sạc chuẩn CCS2)",
				"Quãng đường mỗi lần sạc (WLTP)": "550 km",
				"Kích thước (DxRxC)": "4.728 x 1.881 x 1.627 mm",
				"Chiều dài cơ sở": "2.984 mm",
				"Khoảng sáng gầm xe": "158 mm",
				"Cỡ lốp & Mâm": "225/55 R19 - Vành hợp kim nhôm 19 inch, Phanh đĩa hiệu năng cao"
			},
			"specialSpecs": {
				"Ngoại thất biểu tượng": "Trần kính toàn cảnh, Cửa mở điện một chạm E-Latch, Cốp trước tiện dụng, Đèn LED Projector tự động chống chói",
				"Nội thất & Âm thanh": "Màn hình cảm ứng 15.5 inch SYNC 4A, Đồng hồ 10.2 inch, Dàn 10 loa B&O, Ghế trước chỉnh điện 10 hướng nhớ vị trí",
				"Công nghệ lái & ADAS": "Chế độ lái 1 bàn đạp (1-Pedal Drive), Camera 360, ACC Stop & Go, BLIS, LKA/LDW, FCW & AEB, TPMS"
			}
		}
	];
	const categories = [
		"Tất cả",
		"Ford Ranger",
		"Ford Ranger Raptor",
		"Ford Everest",
		"Ford Territory",
		"Ford Transit",
		"Ford Mustang Mach-E"
	];
	const firstCar = {
		"slug": "ford-ranger-xls-2-0l-4x2-at",
		"name": "Ford Ranger XLS 2.0L 4x2 AT",
		"brand": "Ford",
		"subKey": "ford-ranger",
		"subCategory": "Ford Ranger",
		"price": 726e6,
		"minPrice": 726e6,
		"taxRate": 6,
		"image": "/images/ford-ranger-xls-2-0l-4x2-at-02758.webp",
		"chassisSpecs": {
			"Động cơ": "Turbo Diesel 2.0L I4 TDCi, trục cam kép, làm mát khí nạp",
			"Dung tích xi-lanh": "1.996 cc",
			"Công suất cực đại": "170 PS / 3.500 vòng/phút",
			"Mô-men xoắn cực đại": "405 Nm / 1.750 - 2.500 vòng/phút",
			"Hộp số": "Số tự động 10 cấp (10AT)",
			"Hệ dẫn động": "Một cầu chủ động (4x2)",
			"Tiêu chuẩn khí thải": "Euro 5",
			"Kích thước (DxRxC)": "5.346 x 1.918 x 1.884 mm",
			"Chiều dài cơ sở": "3.270 mm",
			"Khoảng sáng gầm xe": "219 mm",
			"Cỡ lốp & Mâm": "255/70 R16 - Vành hợp kim 16 inch"
		},
		"specialSpecs": {
			"Đèn chiếu sáng": "LED tự động kết hợp đèn chạy ban ngày LED",
			"Màn hình & Giải trí": "TFT cảm ứng 12 inch, SYNC 4A, Apple CarPlay & Android Auto không dây",
			"Bảng đồng hồ": "Màn hình kỹ thuật số 8 inch",
			"An toàn & Hỗ trợ lái": "Camera lùi, ABS & EBD, Cân bằng điện tử ESP, Hỗ trợ khởi hành ngang dốc, Kiểm soát hành trình",
			"Tiện ích thùng xe": "Bậc lên xuống phía sau tích hợp hông thùng"
		}
	};
	const hotlineText = siteConfig_default?.hotline || "0344 600 595";
	const hotlineHref = "tel:" + String(hotlineText).replace(/[^0-9+]/g, "");
	return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, {
		"title": `Dự Toán Giá Lăn Bánh & Bảng Tính Ngân Hàng | ${siteConfig_default.shortName}`,
		"description": "Công cụ tính giá lăn bánh xe Ford tại Long An, TP.HCM và các tỉnh, bảng tính trả góp ngân hàng dư nợ giảm dần và xuất báo giá PDF nhanh chóng."
	}, { "default": ($$result) => renderTemplate`<style>
    .print-page-1, .print-page-2 {
      display: none;
    }
    @media print {
      header, footer, nav, .no-print {
        display: none !important;
      }
      body {
        background: white !important;
        color: #0f172a !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      .print-page-1 {
        display: block !important;
        page-break-after: always !important;
        break-after: page !important;
        box-sizing: border-box !important;
        padding: 8mm !important;
        background: white !important;
      }
      .print-page-2 {
        display: block !important;
        page-break-before: always !important;
        break-before: page !important;
        box-sizing: border-box !important;
        padding: 8mm !important;
        background: white !important;
      }
      @page {
        size: A4 portrait;
        margin: 0;
      }
    }
  </style>${maybeRenderHead($$result)}<main class="container mx-auto px-4 py-8 sm:py-10 max-w-6xl"><!-- KHU VỰC IN ẤN PDF (2 TRANG A4) --><div id="printContainer"><div class="print-page-1 bg-white p-4 max-w-[210mm] mx-auto text-slate-900 font-sans space-y-3"><div class="border-b-2 border-[#00095B] pb-2 flex justify-between items-start"><div><h1 class="text-xs font-black text-[#00095B] uppercase">${siteConfig_default.shortName}</h1><p class="text-[9px] text-slate-600 mt-0.5">${typeof siteConfig_default?.address === "string" && siteConfig_default.address.trim() ? siteConfig_default.address : "Showroom & Xưởng dịch vụ tại Long An • Tư vấn & Lái thử tận nơi Long An, TP.HCM & Miền Tây"}</p><p class="text-[9px] font-bold text-red-600 mt-0.5">Hotline / Zalo: ${hotlineText}</p></div><div class="text-right"><span class="bg-[#00095B] text-white text-[8px] font-extrabold px-2.5 py-0.5 rounded inline-block">BẢNG DỰ TOÁN LĂN BÁNH</span><p id="printDate1" class="text-[9px] text-slate-500 mt-1 font-semibold"></p></div></div><div class="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center gap-4"><div class="bg-white p-1.5 rounded-lg border border-slate-200 w-36 h-24 flex items-center justify-center overflow-hidden shrink-0"><img id="printCarImg"${addAttribute(firstCar.image, "src")}${addAttribute(String(firstCar.name || ""), "alt")} style="max-height: 88px; width: auto; object-fit: contain;"></div><div class="space-y-1 flex-1"><span class="text-[8px] font-extrabold text-[#0068D0] uppercase bg-sky-100 px-2 py-0.5 rounded">Mẫu xe lựa chọn</span><h2 id="printCarName" class="text-sm font-black text-[#00095B]">${String(firstCar.name || "")}</h2><p id="printLocationNote" class="text-[9px] text-slate-600 font-medium"></p></div></div><table class="w-full text-[10px] border-collapse"><tbody><tr class="border-b"><td class="py-1.5 text-slate-600">Giá xe niêm yết (chưa gồm khuyến mãi):</td><td id="printListPrice" class="py-1.5 font-bold text-right text-slate-900">0 VNĐ</td></tr><tr id="printDiscountRow" class="border-b hidden"><td class="py-1.5 text-emerald-700 font-semibold">Ưu đãi / Giảm giá nhập thêm:</td><td id="printDiscountVal" class="py-1.5 font-bold text-right text-emerald-700">- 0 VNĐ</td></tr><tr class="border-b"><td class="py-1.5 text-slate-600">Lệ phí trước bạ (<span id="printTaxRate">10%</span>):</td><td id="printRegTax" class="py-1.5 font-semibold text-right text-slate-900">0 VNĐ</td></tr><tr class="border-b"><td class="py-1.5 text-slate-600">Lệ phí cấp biển số:</td><td id="printPlateFee" class="py-1.5 font-semibold text-right text-slate-900">0 VNĐ</td></tr><tr class="border-b"><td class="py-1.5 text-slate-600">Phí đăng kiểm:</td><td id="printInspectFee" class="py-1.5 font-semibold text-right text-slate-900">0 VNĐ</td></tr><tr class="border-b"><td class="py-1.5 text-slate-600">Phí bảo trì đường bộ (12 tháng):</td><td id="printRoadFee" class="py-1.5 font-semibold text-right text-slate-900">0 VNĐ</td></tr><tr class="border-b"><td class="py-1.5 text-slate-600">Bảo hiểm TNDS bắt buộc (1 năm):</td><td id="printTndsFee" class="py-1.5 font-semibold text-right text-slate-900">0 VNĐ</td></tr><tr class="bg-sky-50 font-black text-[11px]"><td class="p-2 text-[#00095B]">TỔNG GIÁ LĂN BÁNH DỰ KIẾN (CHƯA TRỪ KHUYẾN MÃI):</td><td id="printTotalRolling" class="p-2 text-right text-red-600">0 VNĐ</td></tr></tbody></table><div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1 text-[10px]"><h3 class="font-extrabold text-[#00095B] uppercase text-[9px] border-b pb-1">Phương án vay mua xe trả góp</h3><div class="flex justify-between"><span class="text-slate-600">Trả trước &amp; Thời hạn vay:</span><span id="printLoanMeta" class="font-bold text-slate-900"></span></div><div class="flex justify-between"><span class="text-slate-600">Số tiền chuẩn bị ban đầu (dự kiến):</span><span id="printCashNeeded" class="font-bold text-[#0068D0]">0 VNĐ</span></div><div class="flex justify-between"><span class="text-slate-600">Số tiền ngân hàng cho vay:</span><span id="printLoanAmount" class="font-bold text-slate-900">0 VNĐ</span></div><div class="flex justify-between pt-1 border-t"><span class="text-slate-800 font-bold">Gốc + Lãi tháng đầu tiên (cao nhất):</span><span id="printMaxMonthly" class="font-black text-red-600">0 VNĐ</span></div></div><div class="bg-amber-50 border border-amber-300 p-2 rounded-lg text-amber-950 text-[8.5px] leading-snug"><strong>Lưu ý báo giá:</strong> Bảng dự toán trên tính theo giá niêm yết, chưa bao gồm ưu đãi/khuyến mãi hiện hành. Để nhận bảng báo giá kèm khuyến mãi chính xác và lịch trả góp tối ưu, vui lòng liên hệ <strong>Đoan Đoan Ford</strong> — Hotline/Zalo: <strong>${hotlineText}</strong>.</div></div><div class="print-page-2 bg-white p-6 max-w-[210mm] mx-auto text-slate-900 font-sans space-y-3"><div class="border-b-2 border-[#00095B] pb-2 flex justify-between items-start"><div><h1 class="text-xs font-black text-[#00095B] uppercase">${siteConfig_default.shortName}</h1><p class="text-[9px] text-slate-600 mt-0.5">Bảng Kê Chi Tiết Dòng Tiền Trả Góp Ngân Hàng (Dư Nợ Giảm Dần)</p></div><div class="text-right"><span class="bg-[#00095B] text-white text-[8px] font-extrabold px-2.5 py-0.5 rounded inline-block">LỊCH TRẢ GÓP CHI TIẾT</span><p id="printDate2" class="text-[9px] text-slate-500 mt-1 font-semibold"></p></div></div><div class="flex justify-between items-center text-[10px] font-bold text-slate-800"><span>Lịch trả góp chi tiết hàng tháng:</span><span id="printTotalInterest" class="text-red-600"></span></div><table class="w-full text-[9px] text-left border-collapse"><thead><tr class="bg-slate-800 text-white uppercase"><th class="p-1.5 border text-center">Kỳ</th><th class="p-1.5 border">Dư nợ đầu kỳ</th><th class="p-1.5 border">Tiền gốc</th><th class="p-1.5 border">Tiền lãi</th><th class="p-1.5 border">Tổng (Gốc + Lãi)</th><th class="p-1.5 border">Dư nợ còn lại</th></tr></thead><tbody id="printScheduleTableBody"></tbody></table></div></div><!-- GIAO DIỆN CHÍNH TRÊN WEB --><div class="bg-white p-5 sm:p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6 no-print"><nav class="text-xs sm:text-sm text-slate-500 flex items-center gap-2"><a href="/" class="hover:text-[#00095B]">Trang chủ</a><span>/</span><span class="text-[#00095B] font-bold">Tính giá lăn bánh &amp; Trả góp ngân hàng</span></nav><div class="bg-gradient-to-r from-[#00095B] to-[#0068D0] text-white p-6 rounded-2xl text-center space-y-2"><h1 class="text-2xl sm:text-3xl font-black">Công Cụ Dự Toán Giá Lăn Bánh &amp; Trả Góp Ngân Hàng</h1><p class="text-xs sm:text-sm text-sky-100 max-w-2xl mx-auto">Tính nhanh chi phí lăn bánh, phương án vay ngân hàng dư nợ giảm dần và xuất file báo giá PDF.</p></div><!-- Thông báo rõ ràng về giá chưa bao gồm khuyến mãi --><div class="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><p class="text-xs sm:text-sm text-amber-950 leading-relaxed"><strong>Lưu ý quan trọng:</strong> Giá xe hiện tại <strong>chưa bao gồm khuyến mãi</strong>. Nếu khách muốn có bảng giá xe kèm khuyến mãi chính xác, hãy liên hệ <strong>Đoan Đoan Ford</strong> để được hỗ trợ tốt nhất.</p><a${addAttribute(hotlineHref, "href")} class="shrink-0 inline-flex items-center justify-center bg-[#00095B] hover:bg-[#0068D0] text-white text-xs font-extrabold px-4 py-2.5 rounded-xl transition">Liên hệ Đoan Đoan Ford (${hotlineText})</a></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-7"><!-- Cột trái: Thông số đầu vào --><div class="lg:col-span-6 space-y-5"><div class="space-y-2"><div class="flex justify-between items-center"><label class="text-xs font-extrabold uppercase text-slate-700">1. Chọn phiên bản xe (${enrichedVehicles.length} xe):</label><button type="button" id="btnOpenVehicleModal" class="text-xs font-extrabold text-[#0068D0] hover:underline cursor-pointer">🔍 Tìm / Đổi xe nhanh</button></div><div id="selectedVehicleCard" class="p-3 bg-slate-50 border-2 border-[#00095B]/20 hover:border-[#0068D0] rounded-2xl flex items-center gap-3.5 transition cursor-pointer"><div class="w-24 h-16 bg-white rounded-xl border border-slate-200 p-1 flex items-center justify-center shrink-0"><img id="cardVehicleImg"${addAttribute(firstCar.image, "src")}${addAttribute(String(firstCar.name || ""), "alt")} class="max-h-full max-w-full object-contain"></div><div class="flex-1 min-w-0"><div class="text-[10px] font-extrabold uppercase text-[#0068D0]" id="cardVehicleCat">${String(firstCar.subCategory || "")}</div><div id="cardVehicleName" class="text-sm font-black text-[#00095B] truncate">${String(firstCar.name || "")}</div><div id="cardVehiclePrice" class="text-xs font-bold text-slate-700 mt-0.5">0 VNĐ</div></div><span class="text-xs font-extrabold bg-[#00095B] text-white px-3 py-2 rounded-xl shrink-0">Đổi xe</span></div><select id="selectCarModel" class="hidden">${enrichedVehicles.map((v) => renderTemplate`<option${addAttribute(v.slug, "value")}${addAttribute(v.name, "data-name")}${addAttribute(v.subCategory, "data-cat")}${addAttribute(v.price, "data-price")}${addAttribute(v.taxRate, "data-tax")}${addAttribute(v.image, "data-image")}>${v.name}</option>`)}</select></div><input type="hidden" id="inputCustomPrice"${addAttribute(String(firstCar.price || 0), "value")}><input type="hidden" id="inputDiscountAmount" value="0"><input type="hidden" id="inputTaxRate"${addAttribute(String(firstCar.taxRate ?? 10), "value")}><div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2"><label for="selectLocation" class="block text-xs font-extrabold uppercase text-slate-700">2. Khu vực đăng ký biển số:</label><select id="selectLocation" class="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#00095B] bg-white"><option value="long-an" selected>Long An (Biển số tỉnh)</option><option value="hcm">TP. Hồ Chí Minh</option><option value="ha-noi">Hà Nội</option><option value="tinh-khac">Tỉnh / Thành khác</option></select></div><!-- 2. Cấu hình gói vay ngân hàng --><div class="pt-4 border-t border-slate-200 space-y-3"><h2 class="text-sm font-extrabold uppercase text-[#00095B]">3. Bảng tính vay ngân hàng</h2><div class="grid grid-cols-3 gap-2.5"><div><label class="block text-xs font-bold text-slate-700 mb-1">Trả trước:</label><select id="downPercent" class="w-full border border-slate-300 rounded-xl px-2.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 bg-white"><option value="15">15% (Vay 85%)</option><option value="20" selected>20% (Vay 80%)</option><option value="30">30% (Vay 70%)</option><option value="40">40% (Vay 60%)</option><option value="50">50% (Vay 50%)</option><option value="100">100% (Trả thẳng)</option></select></div><div><label class="block text-xs font-bold text-slate-700 mb-1">Thời hạn vay:</label><select id="loanYears" class="w-full border border-slate-300 rounded-xl px-2.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 bg-white"><option value="3">3 năm (36 th)</option><option value="4">4 năm (48 th)</option><option value="5" selected>5 năm (60 th)</option><option value="6">6 năm (72 th)</option><option value="7">7 năm (84 th)</option><option value="8">8 năm (96 th)</option></select></div><div><label class="block text-xs font-bold text-slate-700 mb-1">Lãi suất (%/năm):</label><input type="number" id="interestRate" value="8.5" step="0.1" min="0" max="30" class="w-full border border-slate-300 rounded-xl px-2.5 py-2.5 text-xs sm:text-sm font-bold text-red-600 bg-white"></div></div></div></div><!-- Cột phải: Kết quả lăn bánh & ngân hàng --><div class="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5"><div class="space-y-3 text-sm"><h2 class="text-base font-black text-[#00095B] border-b border-slate-200 pb-2.5">📊 Kết Quả Dự Toán Chi Phí &amp; Trả Góp</h2><div class="flex justify-between items-center border-b border-slate-200/70 pb-2"><span class="text-slate-600">Giá xe niêm yết (chưa gồm KM):</span><span id="resListPrice" class="font-bold text-slate-900">0 VNĐ</span></div><div id="rowDiscount" class="hidden justify-between items-center border-b border-slate-200/70 pb-2 text-emerald-700"><span>Giảm giá nhập thêm:</span><span id="resDiscount" class="font-bold">- 0 VNĐ</span></div><div class="flex justify-between items-center border-b border-slate-200/70 pb-2"><span class="text-slate-600">Lệ phí trước bạ (<strong id="resTaxRate" class="text-[#00095B]">10%</strong>):</span><span id="resRegTax" class="font-semibold text-slate-900">0 VNĐ</span></div><div class="flex justify-between items-center border-b border-slate-200/70 pb-2"><span class="text-slate-600">Lệ phí biển số &amp; Đăng kiểm:</span><span id="resPlateInspect" class="font-semibold text-slate-900">0 VNĐ</span></div><div class="flex justify-between items-center border-b border-slate-200/70 pb-2"><span class="text-slate-600">Phí bảo trì đường bộ (1 năm) &amp; TNDS:</span><span id="resRoadTnds" class="font-semibold text-slate-900">0 VNĐ</span></div><div class="flex justify-between items-center bg-[#00095B] text-white p-3.5 rounded-xl font-black"><span class="text-xs sm:text-sm">TỔNG LĂN BÁNH DỰ KIẾN:</span><span id="resTotalRolling" class="text-base sm:text-xl text-amber-300">0 VNĐ</span></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1"><div class="bg-white border border-slate-200 rounded-xl p-3"><div class="text-[11px] text-slate-500 font-semibold">Chuẩn bị ban đầu</div><div id="resCashNeeded" class="text-sm font-black text-[#00095B] mt-0.5">0 VNĐ</div></div><div class="bg-white border border-slate-200 rounded-xl p-3"><div class="text-[11px] text-slate-500 font-semibold">Ngân hàng cho vay</div><div id="resLoanAmount" class="text-sm font-bold text-slate-900 mt-0.5">0 VNĐ</div></div><div class="bg-white border border-slate-200 rounded-xl p-3"><div class="text-[11px] text-slate-500 font-semibold">Gốc + Lãi tháng đầu</div><div id="resMonthlyPay" class="text-sm font-black text-[#0068D0] mt-0.5">0 VNĐ</div></div></div><p class="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-2.5">Giá xe hiển thị chưa bao gồm khuyến mãi. Nếu khách muốn có bảng giá xe kèm khuyến mãi chính xác, hãy liên hệ <strong>Đoan Đoan Ford</strong> (${hotlineText}).</p></div><div class="flex flex-wrap gap-2.5 pt-2"><button type="button" id="btnPrintPDF" class="flex-1 min-w-[150px] bg-[#00095B] hover:bg-[#0068D0] text-white font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition cursor-pointer">🖨️ In / Lưu PDF</button><button type="button" id="btnToggleSchedule" class="flex-1 min-w-[150px] bg-white hover:bg-slate-100 text-[#00095B] border border-slate-300 font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition cursor-pointer">📅 Xem / Ẩn lịch trả góp</button></div></div></div><!-- Bảng kê chi tiết trả góp ngân hàng --><div id="scheduleSection" class="pt-6 border-t border-slate-200 space-y-3"><div class="flex flex-wrap justify-between items-center gap-2"><h3 class="text-base sm:text-lg font-black text-[#00095B]">📅 Bảng Kê Chi Tiết Trả Góp Ngân Hàng (Dư Nợ Giảm Dần)</h3><span id="lblTotalInterest" class="text-xs font-extrabold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg"></span></div><div class="overflow-x-auto max-h-96 border border-slate-200 rounded-xl"><table class="w-full text-xs text-left border-collapse min-w-[640px]"><thead><tr class="bg-slate-800 text-white uppercase"><th class="p-2.5 border text-center">Kỳ</th><th class="p-2.5 border">Dư nợ đầu kỳ</th><th class="p-2.5 border">Tiền gốc</th><th class="p-2.5 border">Tiền lãi</th><th class="p-2.5 border">Tổng (Gốc + Lãi)</th><th class="p-2.5 border">Dư nợ còn lại</th></tr></thead><tbody id="scheduleTableBody" class="divide-y divide-slate-200"></tbody></table></div></div></div><!-- Modal chọn nhanh xe --><div id="vehiclePickerModal" class="fixed inset-0 z-50 hidden bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 no-print"><div class="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[88vh]"><div class="bg-[#00095B] text-white px-5 py-4 flex justify-between items-center"><h3 class="text-base sm:text-lg font-black">Chọn Phiên Bản Xe Ford</h3><button type="button" id="btnCloseVehicleModal" class="w-8 h-8 rounded-full bg-white/10 hover:bg-red-600 font-bold cursor-pointer">✕</button></div><div class="p-4 bg-slate-50 border-b border-slate-200 space-y-3"><input type="text" id="inputModalSearch" placeholder="Gõ tên phiên bản (VD: Ranger XLS, Everest Platinum, Territory, Transit)..." class="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900"><div class="flex flex-wrap gap-2" id="modalCategoryTabs">${categories.map((cat, idx) => renderTemplate`<button type="button"${addAttribute(cat, "data-cat")}${addAttribute(`modal-cat-btn px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${idx === 0 ? "bg-[#00095B] text-white border-[#00095B]" : "bg-white text-slate-700 border-slate-300"}`, "class")}>${cat}</button>`)}</div></div><div class="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 bg-slate-100/60" id="modalVehicleGrid">${enrichedVehicles.map((v) => renderTemplate`<button type="button"${addAttribute(v.slug, "data-slug")}${addAttribute(v.name, "data-name")}${addAttribute(v.subCategory, "data-cat")} class="modal-vehicle-item text-left bg-white rounded-xl border border-slate-200 hover:border-[#0068D0] p-3 flex gap-3 items-center cursor-pointer transition"><img${addAttribute(v.image, "src")}${addAttribute(v.name, "alt")} class="w-16 h-12 object-contain shrink-0 bg-slate-50 rounded-lg p-1"><div class="min-w-0"><div class="text-[10px] font-bold text-[#0068D0]">${v.subCategory}</div><div class="text-xs font-black text-[#00095B] line-clamp-2">${v.name}</div></div></button>`)}</div></div></div></main><script>
    (() => {
      const fmtVnd = (n) => new Intl.NumberFormat("vi-VN").format(Math.round(Number(n) || 0)) + " VNĐ";

      const formatSafeVal = (val) => {
        if (val === null || val === undefined) return "";
        if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
          return String(val).trim();
        }
        if (Array.isArray(val)) {
          return val.map(formatSafeVal).filter(Boolean).join(", ");
        }
        if (typeof val === "object") {
          return Object.entries(val)
            .map(([k, v]) => {
              const cleanV = formatSafeVal(v);
              return cleanV ? \`\${k}: \${cleanV}\` : "";
            })
            .filter(Boolean)
            .join(" • ");
        }
        return "";
      };


      const selectModel = document.getElementById("selectCarModel");
      const inputPrice = document.getElementById("inputCustomPrice");
      const inputDiscount = document.getElementById("inputDiscountAmount");
      const selectLocation = document.getElementById("selectLocation");
      const inputTaxRate = document.getElementById("inputTaxRate");
      const downPercentEl = document.getElementById("downPercent");
      const loanYearsEl = document.getElementById("loanYears");
      const interestRateEl = document.getElementById("interestRate");

      const modal = document.getElementById("vehiclePickerModal");
      const inputSearch = document.getElementById("inputModalSearch");
      const modalItems = document.querySelectorAll(".modal-vehicle-item");
      const catBtns = document.querySelectorAll(".modal-cat-btn");
      let activeCat = "Tất cả";

      function getPlateFee(loc) {
        if (loc === "hcm" || loc === "ha-noi") return 20000000;
        if (loc === "long-an") return 1000000;
        return 1000000;
      }

      function syncCarFromSelect() {
        const opt = selectModel?.options[selectModel.selectedIndex];
        if (!opt) return;
        const name = opt.getAttribute("data-name") || "";
        const cat = opt.getAttribute("data-cat") || "";
        const price = Number(opt.getAttribute("data-price") || 0);
        const tax = Number(opt.getAttribute("data-tax") ?? 10);
        const img = opt.getAttribute("data-image") || "/og-logo.jpg";

        if (inputPrice) inputPrice.value = String(price);
        if (inputTaxRate) inputTaxRate.value = String(tax);

        const cardImg = document.getElementById("cardVehicleImg");
        const cardCat = document.getElementById("cardVehicleCat");
        const cardName = document.getElementById("cardVehicleName");
        const cardPrice = document.getElementById("cardVehiclePrice");
        const printImg = document.getElementById("printCarImg");
        const printName = document.getElementById("printCarName");

        if (cardImg) cardImg.src = img;
        if (cardCat) cardCat.innerText = formatSafeVal(cat);
        if (cardName) cardName.innerText = formatSafeVal(name);
        if (cardPrice) cardPrice.innerText = formatSafeVal(price > 0 ? "Niêm yết (chưa gồm KM): " + fmtVnd(price) : "Liên hệ");
        if (printImg) printImg.src = img;
        if (printName) printName.innerText = formatSafeVal(name);

        recalculate();
      }

      function recalculate() {
        const listPrice = Math.max(0, Number(inputPrice?.value || 0));
        const discount = Math.max(0, Number(inputDiscount?.value || 0));
        const netPrice = Math.max(0, listPrice - discount);
        const taxRate = Math.max(0, Number(inputTaxRate?.value || 0));
        const loc = selectLocation?.value || "long-an";

        const regTax = Math.round(netPrice * (taxRate / 100));
        const plateFee = getPlateFee(loc);
        const inspectFee = 90000;
        const roadFee = 1560000;
        const tndsFee = 480700;
        const totalRolling = netPrice + regTax + plateFee + inspectFee + roadFee + tndsFee;

        const downPct = Math.min(100, Math.max(0, Number(downPercentEl?.value ?? 20)));
        const loanRatio = Math.max(0, (100 - downPct) / 100);
        const loanMonths = Math.max(1, Number(loanYearsEl?.value || 5) * 12);
        const annualRate = Math.max(0, Number(interestRateEl?.value || 0)) / 100;

        const loanAmount = Math.round(netPrice * loanRatio);
        const cashNeeded = Math.max(0, totalRolling - loanAmount);
        const monthlyRate = annualRate / 12;
        const monthlyPrincipal = loanMonths > 0 ? Math.round(loanAmount / loanMonths) : 0;
        const firstMonthInterest = Math.round(loanAmount * monthlyRate);
        const firstMonthPay = monthlyPrincipal + firstMonthInterest;

        // Cập nhật giao diện web
        const setText = (id, val) => {
          const el = document.getElementById(id);
          if (el) el.innerText = formatSafeVal(val);
        };

        setText("resListPrice", fmtVnd(listPrice));
        setText("resTaxRate", taxRate + "%");
        setText("resRegTax", fmtVnd(regTax));
        setText("resPlateInspect", fmtVnd(plateFee + inspectFee));
        setText("resRoadTnds", fmtVnd(roadFee + tndsFee));
        setText("resTotalRolling", fmtVnd(totalRolling));
        setText("resCashNeeded", fmtVnd(cashNeeded));
        setText("resLoanAmount", fmtVnd(loanAmount));
        setText("resMonthlyPay", fmtVnd(firstMonthPay));

        const rowDisc = document.getElementById("rowDiscount");
        if (rowDisc) {
          if (discount > 0) {
            rowDisc.classList.remove("hidden");
            rowDisc.classList.add("flex");
            setText("resDiscount", "- " + fmtVnd(discount));
          } else {
            rowDisc.classList.add("hidden");
            rowDisc.classList.remove("flex");
          }
        }

        // Cập nhật bản in PDF
        const locLabel = selectLocation?.options[selectLocation.selectedIndex]?.text || "";
        setText("printLocationNote", "Khu vực đăng ký dự kiến: " + locLabel + " • Giá niêm yết chưa gồm khuyến mãi");
        setText("printListPrice", fmtVnd(listPrice));
        setText("printTaxRate", taxRate + "%");
        setText("printRegTax", fmtVnd(regTax));
        setText("printPlateFee", fmtVnd(plateFee));
        setText("printInspectFee", fmtVnd(inspectFee));
        setText("printRoadFee", fmtVnd(roadFee));
        setText("printTndsFee", fmtVnd(tndsFee));
        setText("printTotalRolling", fmtVnd(totalRolling));
        setText("printLoanMeta", \`Trả trước \${downPct}% (Vay \${Math.round(loanRatio * 100)}%) — \${loanYearsEl?.value || 5} năm (\${loanMonths} tháng)\`);
        setText("printCashNeeded", fmtVnd(cashNeeded));
        setText("printLoanAmount", fmtVnd(loanAmount));
        setText("printMaxMonthly", fmtVnd(firstMonthPay));

        const pDiscRow = document.getElementById("printDiscountRow");
        if (pDiscRow) {
          pDiscRow.classList.toggle("hidden", discount <= 0);
          setText("printDiscountVal", "- " + fmtVnd(discount));
        }

        // Render bảng kê trả góp dư nợ giảm dần
        const tbodyWeb = document.getElementById("scheduleTableBody");
        const tbodyPrint = document.getElementById("printScheduleTableBody");
        if (tbodyWeb && tbodyPrint) {
          tbodyWeb.innerHTML = "";
          tbodyPrint.innerHTML = "";
          let balance = loanAmount;
          let totalInterest = 0;

          for (let m = 1; m <= loanMonths; m++) {
            const interest = Math.round(balance * monthlyRate);
            const principal = m === loanMonths ? balance : monthlyPrincipal;
            const totalPay = principal + interest;
            const endBalance = Math.max(0, balance - principal);
            totalInterest += interest;

            const trWeb = document.createElement("tr");
            trWeb.className = m % 2 === 0 ? "bg-slate-50" : "bg-white";
            trWeb.innerHTML = \`
              <td class="p-2 border font-bold text-center">Tháng \${m}</td>
              <td class="p-2 border">\${fmtVnd(balance)}</td>
              <td class="p-2 border">\${fmtVnd(principal)}</td>
              <td class="p-2 border text-red-600">\${fmtVnd(interest)}</td>
              <td class="p-2 border font-bold text-[#00095B]">\${fmtVnd(totalPay)}</td>
              <td class="p-2 border text-slate-500">\${fmtVnd(endBalance)}</td>
            \`;
            tbodyWeb.appendChild(trWeb);

            const trPrint = document.createElement("tr");
            trPrint.className = m % 2 === 0 ? "bg-slate-50" : "bg-white";
            trPrint.innerHTML = \`
              <td class="p-1.5 border text-center font-bold">\${m}</td>
              <td class="p-1.5 border">\${fmtVnd(balance)}</td>
              <td class="p-1.5 border">\${fmtVnd(principal)}</td>
              <td class="p-1.5 border text-red-600">\${fmtVnd(interest)}</td>
              <td class="p-1.5 border font-bold">\${fmtVnd(totalPay)}</td>
              <td class="p-1.5 border">\${fmtVnd(endBalance)}</td>
            \`;
            tbodyPrint.appendChild(trPrint);

            balance = endBalance;
          }

          setText("lblTotalInterest", "Tổng lãi dự kiến: " + fmtVnd(totalInterest));
          setText("printTotalInterest", "Tổng lãi dự kiến: " + fmtVnd(totalInterest));
        }
      }

      // Nút In / Lưu PDF
      document.getElementById("btnPrintPDF")?.addEventListener("click", () => {
        recalculate();
        const now = new Date();
        const d = String(now.getDate()).padStart(2, "0");
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const y = now.getFullYear();
        const dateLabel = \`Ngày xuất: \${d}/\${m}/\${y}\`;
        const d1 = document.getElementById("printDate1");
        const d2 = document.getElementById("printDate2");
        if (d1) d1.innerText = formatSafeVal(dateLabel);
        if (d2) d2.innerText = formatSafeVal(dateLabel);
        window.print();
      });

      // Nút Ẩn/Hiện lịch trả góp
      document.getElementById("btnToggleSchedule")?.addEventListener("click", () => {
        const sec = document.getElementById("scheduleSection");
        if (!sec) return;
        sec.classList.toggle("hidden");
        if (!sec.classList.contains("hidden")) {
          sec.scrollIntoView({ behavior: "smooth" });
        }
      });

      // Modal chọn xe
      const openModal = () => {
        modal?.classList.remove("hidden");
        setTimeout(() => inputSearch?.focus(), 40);
      };
      const closeModal = () => modal?.classList.add("hidden");

      document.getElementById("selectedVehicleCard")?.addEventListener("click", openModal);
      document.getElementById("btnOpenVehicleModal")?.addEventListener("click", openModal);
      document.getElementById("btnCloseVehicleModal")?.addEventListener("click", closeModal);
      modal?.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });

      const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/đ/g, "d");
      const filterModal = () => {
        const q = norm(inputSearch?.value || "");
        modalItems.forEach((el) => {
          const name = norm(el.getAttribute("data-name") || "");
          const cat = el.getAttribute("data-cat") || "";
          const ok = (activeCat === "Tất cả" || cat === activeCat) && (!q || name.includes(q) || norm(cat).includes(q));
          el.classList.toggle("hidden", !ok);
        });
      };

      inputSearch?.addEventListener("input", filterModal);
      catBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat") || "Tất cả";
          catBtns.forEach((b) => {
            const act = b === btn;
            b.className = act
              ? "modal-cat-btn px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer bg-[#00095B] text-white border-[#00095B]"
              : "modal-cat-btn px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer bg-white text-slate-700 border-slate-300";
          });
          filterModal();
        });
      });

      modalItems.forEach((item) => {
        item.addEventListener("click", () => {
          const slug = item.getAttribute("data-slug");
          if (slug && selectModel) {
            selectModel.value = slug;
            syncCarFromSelect();
            closeModal();
          }
        });
      });

      [inputPrice, inputDiscount, inputTaxRate, interestRateEl].forEach((el) => el?.addEventListener("input", recalculate));
      [selectLocation, downPercentEl, loanYearsEl, inputTaxRate, interestRateEl].forEach((el) => el?.addEventListener("change", recalculate));

      const carParam = new URLSearchParams(window.location.search).get("car");
      if (carParam && selectModel && Array.from(selectModel.options).some((o) => o.value === carParam)) {
        selectModel.value = carParam;
      }

      syncCarFromSelect();
    })();
  <\/script>` })}`;
}, "/Users/hoangvudl/web-xe-ford/src/pages/tinh-lan-banh.astro", void 0);
var $$file = "/Users/hoangvudl/web-xe-ford/src/pages/tinh-lan-banh.astro";
var $$url = "/tinh-lan-banh";
//#endregion
//#region \0virtual:astro:page:src/pages/tinh-lan-banh@_@astro
var page = () => tinh_lan_banh_exports;
//#endregion
export { page };
