const units=[
 [
  "Bản chất của hoạt động dạy học",
  "Vai trò của giáo viên và học sinh",
  "Dạy học là quá trình giáo viên tổ chức, hướng dẫn và điều chỉnh hoạt động để người học chủ động chiếm lĩnh tri thức, rèn kĩ năng và hình thành phẩm chất. Vai trò chủ đạo của giáo viên thể hiện qua việc chọn nhiệm vụ, dự kiến khó khăn và đưa phản hồi đúng lúc. Vai trò chủ thể của học sinh thể hiện khi các em tự đặt giả thuyết, thử nghiệm và điều chỉnh cách làm.",
  "Ba nhiệm vụ gắn bó với nhau",
  "Trang bị tri thức và kĩ năng giúp học sinh thực hiện được nhiệm vụ. Phát triển tư duy giúp các em phân tích và chuyển cách làm sang tình huống mới. Giáo dục thái độ giúp các em sử dụng kiến thức có trách nhiệm. Một hoạt động có thể phục vụ cả ba nhiệm vụ nếu giáo viên nêu rõ minh chứng cho từng nhiệm vụ.",
  "Mục tiêu định hướng nội dung và đánh giá",
  "Bắt đầu bằng hành động học sinh cần làm được. Chọn nội dung vừa đủ, thiết kế hoạt động tạo ra sản phẩm, rồi đặt tiêu chí đánh giá sản phẩm. Nếu lớp chỉ chép quy trình thì chưa có căn cứ kết luận từng em tự thực hiện được.",
  "Tại sao một vòng lặp không dừng?",
  "Giáo viên đưa đoạn lặp có biến đếm không đổi. Học sinh dự đoán số lần chạy, lập bảng giá trị sau ba lượt rồi đề xuất sửa. Giáo viên hỏi biến nào phải thay đổi. Mỗi em nộp một bản sửa và giải thích điều kiện dừng. Bản sửa cho thấy kĩ năng, lời giải thích cho thấy tư duy và việc ghi nhận lỗi ban đầu thể hiện sự trung thực.",
  "Hoạt động nào cho thấy học sinh chủ động nhất?|Chép đoạn mã|Tự dự đoán rồi kiểm chứng|Nghe đáp án|1|Dự đoán và đối chiếu buộc người học tự xem xét cách hiểu của mình.",
  "Minh chứng phù hợp nhất cho mục tiêu giải thích lỗi là gì?|Ảnh chụp kết quả|Số phút ngồi máy|Mô tả nguyên nhân và cách sửa|2|Một chương trình chạy đúng chưa chứng minh học sinh hiểu vì sao.",
  "Chuyển mục tiêu “giáo viên giới thiệu bảng tính” thành mục tiêu quan sát được.|Với bảng điểm mẫu, học sinh nhập công thức tính trung bình và kiểm tra đúng kết quả ở hai hàng. Chủ thể, hành động và điều kiện kiểm tra đều rõ.",
  "Cả nhóm nộp đúng nhưng một em không giải thích được. Điều chỉnh thế nào?|Giữ sản phẩm chung, yêu cầu từng em sửa một ô đầu vào, dự đoán kết quả và giải thích thay đổi. Dùng phiếu cá nhân để quyết định ai cần hỗ trợ."
 ],
 [
  "Lí thuyết học tập và nguyên tắc",
  "Hành vi, nhận thức và kiến tạo",
  "Theo hướng hành vi, giáo viên chia kĩ năng thành thao tác và phản hồi ngay để củng cố cách làm đúng. Hướng nhận thức chú ý vốn hiểu biết, cách tổ chức thông tin và giới hạn của trí nhớ làm việc. Hướng kiến tạo tạo cơ hội cho học sinh đối chiếu dự đoán với bằng chứng để xây dựng lại cách hiểu. Một tiết học có thể kết hợp cả ba.",
  "Vừa sức và phân hóa",
  "Vừa sức là tạo thử thách có thể vượt qua với hỗ trợ thích hợp. Giữ chung yêu cầu cốt lõi, thay đổi mức gợi ý. Chẳng hạn nhóm cần hỗ trợ nhận sơ đồ còn thiếu hai bước, nhóm đã vững tự lập sơ đồ và tìm phản ví dụ. Rút dần gợi ý khi học sinh tự làm được.",
  "Trực quan, hệ thống và thực tiễn",
  "Đi từ vật thật hoặc dữ liệu mẫu tới mô hình, rút ra quy tắc rồi quay lại kiểm tra quy tắc trên dữ liệu khác. Hình minh họa chỉ hữu ích nếu có câu hỏi dẫn dắt. Muốn bảo đảm tính khoa học, hãy nói rõ điều kiện áp dụng và chỉ ra trường hợp quy tắc không còn đúng.",
  "Sao chép công thức có giữ nguyên tham chiếu?",
  "Cho B2 = 3, B3 = 5 và D1 = 2. Học sinh dự đoán khi kéo công thức =B2*D1 xuống một hàng. Phần mềm đổi thành =B3*D2. Các em so với dự đoán, thử =B2*$D$1 và giải thích vì sao phải cố định D1. Cuối giờ đổi vị trí hệ số để kiểm tra khả năng vận dụng.",
  "Cho học sinh tự điều chỉnh quan niệm sau một phản ví dụ gần nhất với hướng nào?|Kiến tạo|Học thuộc|Luyện phản xạ|0|Học sinh dùng bằng chứng mới để sửa mô hình hiểu biết của mình.",
  "Cách hỗ trợ nào vẫn giữ cùng mục tiêu?|Làm thay|Bỏ hẳn nhiệm vụ|Cung cấp mẫu rồi rút dần|2|Hỗ trợ thay đổi theo mức cần thiết, yêu cầu đầu ra được giữ lại.",
  "Minh họa phản hồi tức thời trong tiết luyện gõ.|Sau mỗi dòng, phần mềm chỉ đúng vị trí sai. Học sinh sửa rồi gõ lại, so tỉ lệ lỗi của hai lượt. Phản hồi gắn trực tiếp với thao tác.",
  "Một lớp nhớ cú pháp nhưng không biết chọn vòng lặp. Thiết kế can thiệp.|Đưa hai bài toán đếm đủ 10 lượt và nhập đến khi gặp 0. Cho học sinh so sánh thời điểm biết số lượt, giải thích lựa chọn rồi tự tạo tình huống thứ ba."
 ],
 [
  "Nội dung dạy học",
  "Chọn điều gì để dạy?",
  "Nội dung dạy học là phần kinh nghiệm xã hội được lựa chọn, tổ chức phù hợp với mục tiêu giáo dục và người học. Giáo viên xem yêu cầu cần đạt, xác định kiến thức nền, phần bắt buộc và phần mở rộng. Một danh sách tên chương chưa thể hiện hết những việc người học phải trải nghiệm.",
  "Bốn thành phần",
  "Tri thức gồm khái niệm, sự kiện và quy tắc. Kĩ năng, kĩ xảo thể hiện ở việc vận dụng cách làm đã biết ngày càng chính xác và thành thạo. Kinh nghiệm sáng tạo hình thành khi người học tìm cách giải quyết vấn đề mới. Kinh nghiệm về thái độ và giá trị thể hiện qua lựa chọn, ứng xử và lí do cho lựa chọn ấy.",
  "Cách triển khai câu tự luận",
  "Với mỗi thành phần, viết một câu giải thích bản chất, sau đó nêu hành động quan sát được trong cùng một chủ đề. Kết nối bốn phần bằng cách chỉ ra tri thức hỗ trợ thao tác ra sao và thái độ chi phối việc sử dụng sản phẩm thế nào. Tránh lấy bốn định nghĩa làm bốn ví dụ.",
  "Bảng dữ liệu mượn sách",
  "Tri thức là phân biệt trường tên sách và số lượt mượn. Kĩ năng là sắp xếp bảng theo lượt mượn mà không làm lệch dòng. Sáng tạo là đề xuất cách trực quan hóa để chọn sách cần bổ sung khi ngân sách hạn chế. Thái độ là ẩn tên người mượn trước khi chia sẻ và giải thích vì sao.",
  "Nhận biết khái niệm trường dữ liệu thuộc phần nào?|Kĩ xảo|Tri thức|Thái độ|1|Học sinh đang nhận diện khái niệm.",
  "Tình huống nào thể hiện kinh nghiệm sáng tạo rõ nhất?|Tự đề xuất cách trình bày mới và bảo vệ lựa chọn|Gõ lại theo mẫu|Nhắc lại định nghĩa|0|Nhiệm vụ mở buộc người học tự đưa ra phương án có căn cứ.",
  "Phân biệt kĩ năng và thái độ khi làm báo cáo nhóm.|Tạo biểu đồ đúng là kĩ năng. Kiểm tra nguồn, trích dẫn và không sửa số liệu để làm đẹp kết quả thể hiện thái độ trung thực.",
  "Minh họa bốn thành phần qua chủ đề tìm kiếm thông tin.|Giải thích từ khóa, thực hiện truy vấn, tự xây dựng chiến lược đối chiếu hai nguồn trái chiều, sau đó ghi nguồn và nêu điều còn chưa chắc chắn. Mỗi hành động lần lượt minh họa một thành phần."
 ],
 [
  "Phương pháp và kĩ thuật",
  "Bốn câu hỏi để phân biệt",
  "Phương pháp trả lời giáo viên và học sinh phối hợp bằng cách nào để đạt mục tiêu. Kĩ thuật là thao tác tổ chức cụ thể trong một đoạn hoạt động. Hình thức cho biết người học làm việc cá nhân, theo cặp, nhóm hoặc toàn lớp. Phương tiện là đồ dùng, học liệu hoặc công nghệ hỗ trợ. Tên gọi cần đặt trong ngữ cảnh sử dụng.",
  "Khăn trải bàn và mảnh ghép",
  "Với khăn trải bàn, mỗi thành viên ghi ý riêng rồi thống nhất phần chung ở giữa. Cách này giúp quan sát đóng góp cá nhân khi cùng giải một vấn đề. Với mảnh ghép, mỗi nhóm chuyên gia phụ trách một phần, sau đó nhóm mới gồm đại diện các phần cùng hoàn thành nhiệm vụ tổng hợp. Cần kiểm tra từng người có thể giải thích phần mình.",
  "Lựa chọn theo mục tiêu",
  "Nếu cần hình thành thao tác mới, giáo viên có thể làm mẫu ngắn, cho học sinh thực hành và nhận phản hồi. Nếu cần so sánh nhiều giải pháp, hãy đưa tình huống có hơn một lựa chọn, yêu cầu giải thích và phản biện. Mỗi lựa chọn phương pháp cần nối với một đặc điểm của nhiệm vụ.",
  "Tổ chức tìm hiểu ba kiểu biểu đồ",
  "Ba nhóm chuyên gia nghiên cứu biểu đồ cột, đường và tròn. Mỗi nhóm chuẩn bị một ví dụ đúng và một trường hợp dễ gây hiểu lầm. Nhóm ghép chọn biểu đồ cho dữ liệu nhiệt độ theo ngày, bảo vệ lựa chọn. Phiếu cuối giờ yêu cầu mỗi em chọn biểu đồ cho dữ liệu khác.",
  "Nhóm chuyên gia chuyển sang nhóm hỗn hợp là kĩ thuật gì?|Khăn trải bàn|Động não|Mảnh ghép|2|Dấu hiệu là có nhiệm vụ chuyên sâu và bước ghép chuyên gia.",
  "Trong hoạt động theo cặp dùng phiếu giấy, phiếu là gì?|Phương tiện|Hình thức|Mục tiêu|0|Theo cặp là hình thức, phiếu là học liệu hỗ trợ.",
  "Làm sao tránh nhóm chỉ có một người viết?|Cho mỗi em ghi ý trên một góc phiếu trước khi thảo luận. Yêu cầu nhóm giữ phần ý riêng và phần thống nhất, sau đó gọi ngẫu nhiên người giải thích.",
  "Phòng máy mất điện khi dạy tìm kiếm tuần tự. Giữ mục tiêu bằng cách nào?|Thay phần mềm bằng thẻ số úp. Một bạn lần lượt lật thẻ, bạn còn lại ghi số lần so sánh và giải thích điều kiện dừng. Đổi vai với trường hợp không tìm thấy. Cách này phù hợp mục tiêu mô tả thuật toán, chưa thay thế mục tiêu lập trình."
 ],
 [
  "Thiết kế kế hoạch bài dạy",
  "Từ kế hoạch chung đến một hoạt động",
  "Kế hoạch của tổ chuyên môn đặt các chủ đề trong tiến trình năm học và tính đến thiết bị. Kế hoạch giáo dục của giáo viên cụ thể hóa nhiệm vụ phụ trách, tiến độ và điều kiện lớp. Kế hoạch bài dạy đi vào mục tiêu, học liệu, hoạt động của người học và cách kiểm tra. Khi phân tích một bài, xem yêu cầu nào được thực hiện ở hoạt động nào.",
  "Mục tiêu, nội dung, sản phẩm",
  "Mục tiêu mô tả điều học sinh làm được. Nội dung nêu vấn đề hoặc nhiệm vụ học sinh xử lí. Sản phẩm là câu trả lời, sơ đồ, tệp hay thao tác dùng làm bằng chứng. Nếu mục tiêu là giải thích thì sản phẩm cần có lí do, không chỉ đáp án cuối.",
  "Tổ chức thực hiện",
  "Giao nhiệm vụ cùng thời gian, đầu ra và tiêu chí. Trong lúc học sinh thực hiện, quan sát và dùng câu hỏi gợi mở. Chọn sản phẩm khác nhau để báo cáo và thảo luận. Cuối cùng, chốt kiến thức, chỉ rõ điều cần sửa và kiểm tra cá nhân. Nên dự kiến một lỗi điển hình và cách hỗ trợ.",
  "Hoạt động hình thành kiến thức trong 12 phút",
  "Mục tiêu là mô tả tìm kiếm tuần tự. Trong 2 phút giáo viên giao dãy 4, 9, 2, 7 và yêu cầu tìm 2. Trong 4 phút từng cặp lập bảng vị trí, giá trị và kết luận. Trong 4 phút hai cặp đối chiếu trường hợp tìm 2 và tìm 6. Hai phút cuối, mỗi em phát biểu khi nào dừng. Sản phẩm đạt nếu kiểm tra đúng thứ tự và nêu đủ hai điều kiện kết thúc.",
  "Đâu là mục tiêu quan sát được?|Học sinh hiểu bài|Học sinh mô tả được ba lần so sánh|Giáo viên trình chiếu|1|Có thể đối chiếu lời mô tả với từng lượt tìm.",
  "Muốn kiểm tra khả năng giải thích, sản phẩm nào phù hợp nhất?|Danh sách tên nhóm|Ảnh cả lớp|Bảng kết quả kèm lí do dừng|2|Lí do dừng cung cấp minh chứng cho lập luận.",
  "Viết một tiêu chí cho sản phẩm sơ đồ khối.|Đường đi qua nhánh đúng và sai phải cho kết quả phù hợp với hai bộ dữ liệu kiểm thử. Có thể quan sát bằng cách lần theo từng mũi tên.",
  "Học sinh dừng ngay khi gặp phần tử lớn hơn số cần tìm trong dãy chưa sắp xếp. Gợi mở ra sao?|Cho tìm 2 trong dãy 4, 9, 2. Hỏi nếu dừng ở 4 thì bỏ sót gì. Chốt rằng khi chưa có giả thiết về thứ tự, phải tìm tới khi gặp đích hoặc hết dãy."
 ],
 [
  "Đánh giá và điều chỉnh",
  "Thu thập minh chứng",
  "Đánh giá đầu giờ giúp phát hiện kiến thức nền. Trong quá trình học, phản hồi chỉ ra khoảng cách giữa sản phẩm hiện tại và mục tiêu, đồng thời cho cơ hội sửa. Cuối chủ đề, giáo viên tổng hợp minh chứng để nhận định mức đạt. Cùng một câu hỏi có thể phục vụ nhiều mục đích tùy cách sử dụng kết quả.",
  "Tạo tiêu chí có thể quan sát",
  "Dùng bảng kiểm khi cần biết một đặc điểm có xuất hiện hay không. Dùng bảng mô tả mức độ khi cần phân biệt chất lượng. Chẳng hạn với thuật toán, mức đầu chỉ chạy đúng ví dụ mẫu, mức tiếp theo xử lí thêm trường hợp biên, mức cao hơn giải thích được tại sao luôn dừng.",
  "Đọc lại sự thống nhất của kế hoạch",
  "Lập ba cột mục tiêu, hoạt động và minh chứng. Đánh dấu mục tiêu không có nhiệm vụ tương ứng, hoạt động không tạo ra sản phẩm và tiêu chí không gắn mục tiêu. Khi điều chỉnh, ưu tiên sửa điểm lệch trước khi thêm thiết bị hay kéo dài thời gian.",
  "Phản hồi cho bài tìm số lớn nhất",
  "Một em khởi tạo giá trị lớn nhất bằng 0 nên đúng với dãy có số dương. Giáo viên cho thử dãy −8, −3, −5 và hỏi 0 có thuộc dãy không. Em sửa bằng cách lấy phần tử đầu của dãy không rỗng rồi thử lại. Minh chứng cuối gồm mã đã sửa, hai bộ thử và lời giải thích.",
  "Công cụ nào mô tả chất lượng theo nhiều mức?|Bảng tiêu chí phân mức|Danh sách điểm danh|Đồng hồ|0|Mỗi mức mô tả biểu hiện quan sát được của cùng tiêu chí.",
  "Phản hồi nào giúp học sinh sửa lỗi ngay?|Chưa tốt|Hãy thử dãy toàn số âm và kiểm tra giá trị ban đầu|Em cần cố hơn|1|Có trường hợp thử và hướng chú ý cụ thể.",
  "Tạo bảng kiểm hai mục cho bài tìm kiếm.|Có xét các phần tử theo đúng thứ tự không? Có thông báo khi đích không tồn tại không? Mỗi mục kiểm tra bằng một bộ dữ liệu riêng.",
  "Mục tiêu là phân tích thuật toán nhưng thang điểm dành 80% cho màu slide. Hãy sửa.|Chuyển trọng tâm sang tính đúng, khả năng giải thích, kiểm thử và xử lí trường hợp biên. Có thể dùng 4, 3, 2 và 1 điểm cho bốn mặt này. Đánh giá trình bày qua độ rõ của minh chứng."
 ]
],refs=[
 [
  "Hồ sơ giảng viên · Khoa CNTT HCMUE",
  "https://fit.hcmue.edu.vn/people/ho-dieu-khuon"
 ],
 [
  "Đề cương EDUT2802 · Bản chia sẻ trên Scribd",
  "https://www.scribd.com/document/831385280/60-EDUT2802-Dai-cuong-ve-LLDH-SPCN"
 ],
 [
  "Khung kế hoạch bài dạy · Phụ lục IV",
  "https://boiduonghanoi.edu.vn/pluginfile.php/406/mod_folder/content/0/C%C3%B4ng%20v%C4%83n%205512/05.%20CV5512%20-%20Phu%CC%A3%20lu%CC%A3c%204%20-%20Khung%20Ke%CC%82%CC%81%20hoa%CC%A3ch%20ba%CC%80i%20da%CC%A3y%20%28gia%CC%81o%20a%CC%81n%29.pdf"
 ],
 [
  "Chương trình môn Tin học · Bản 2018",
  "https://thcsandong.haiphong.edu.vn/van-ban-bo-gddt/chuong-trinh-giao-duc-pho-thong-mon-tin-hoc-ban-hanh-kem-theo-thong-tu-so-32201/vbct/20343/91441"
 ],
 [
  "Tài liệu dạy học tích hợp liên môn",
  "https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/838/UserFiles/DAY-HOC-LIEN-MON3-2e8cfaca-c54e-4671-a35a-7eacffddfb17.pdf"
 ],
 [
  "Đề tham khảo HK II 2025–2026 · Studocu",
  "https://www.studocu.vn/vn/document/truong-dai-hoc-su-pham-thanh-pho-ho-chi-minh/dai-cuong-ve-li-luan-day-hoc/de-thi-kthp-edut2802-dai-cuong-ve-ly-luan-day-hoc-2026/165359784"
 ],
 [
  "Ghi chú chương 1 · Studocu",
  "https://www.studocu.vn/vn/document/truong-dai-hoc-su-pham-thanh-pho-ho-chi-minh/dai-cuong-ve-li-luan-day-hoc/dclldh-chuong-1-dai-cuong-ve-ly-luan-day-hoc/177772832?origin=related-document"
 ],
 [
  "Kho bài giảng EDUT2802 · Studocu",
  "https://www.studocu.vn/vn/course/truong-dai-hoc-su-pham-thanh-pho-ho-chi-minh/dai-cuong-ve-li-luan-day-hoc/lecture-notes/7332062/3"
 ]
]


const planLabels=['Môn, lớp và chủ đề','Yêu cầu cần đạt và mục tiêu','Phương pháp, kĩ thuật, hình thức và lí do','Phương tiện và nội dung nhiệm vụ','Sản phẩm dự kiến và tiêu chí','Giao nhiệm vụ','Thực hiện và hỗ trợ','Báo cáo, thảo luận','Kết luận và đánh giá']
const sample=['Tin học 6 · Biểu diễn thuật toán','Học sinh diễn đạt bằng lời hoặc sơ đồ khối các bước kiểm tra một số tự nhiên có chẵn hay không. Kiểm thử với 0, 3 và 8.','Giải quyết vấn đề theo cặp để một em mô tả, một em đóng vai máy thực hiện. Đổi vai giúp phát hiện chỉ dẫn mơ hồ.','Thẻ số và phiếu. Nhập n, kiểm tra phần dư khi chia cho 2 và trả kết luận.','Sơ đồ có điểm bắt đầu và kết thúc, hai nhánh đúng nhãn, xử lí đúng cả 3 số.','2 phút. Đưa một sơ đồ thiếu nhánh lẻ và yêu cầu tìm trường hợp không có kết quả.','5 phút. Các cặp hoàn thiện rồi đổi phiếu chạy thử. Gợi ý xem lại n = 0 nếu có tranh luận.','3 phút. So sánh hai sơ đồ, hỏi đường đi khi n = 3.','2 phút. Chốt quy tắc xét phần dư. Từng em ghi đường đi với n = 10.']
const checks=['Giải thích khái niệm bằng lời của mình','Phân tích tri thức và đưa ví dụ','Phân tích kĩ năng và đưa ví dụ','Chỉ ra nhiệm vụ sáng tạo','Nêu lựa chọn thể hiện thái độ','Ghi rõ yêu cầu và mục tiêu','Lí giải cách dạy và phương tiện','Mô tả nhiệm vụ và sản phẩm','Có hoạt động của cả thầy và trò','Có tiêu chí và cách phản hồi']

const prompts=['Câu 1 · 5 điểm. Với chủ đề bảng tính, trình bày cách hiểu về nội dung dạy học. Phân tích bốn thành phần và minh họa mỗi phần bằng một việc học sinh làm.','Câu 2 · 5 điểm. Thiết kế một hoạt động hình thành kiến thức về thuật toán cho học sinh lớp 6. Lí giải cách tổ chức, phương pháp, kĩ thuật và phương tiện. Nêu rõ mục tiêu, nhiệm vụ, sản phẩm và cách triển khai.']

const packets=[
  {
    "unit": 0,
    "name": "Ai đang thực sự học?",
    "tip": "Khi xem, tìm một lúc giáo viên trao quyền quyết định cho học sinh. Phân biệt việc học sinh bận rộn với việc các em tự suy nghĩ.",
    "prompt": "Giáo viên chiếu cách sắp xếp bảng điểm, học sinh làm theo hoàn toàn. Hãy thay đổi một bước để biết các em có hiểu quan hệ giữa các cột.",
    "key": "Cho học sinh dự đoán hậu quả nếu chỉ sắp xếp cột điểm. Hai em thử trên bản sao rồi đối chiếu mã học sinh với điểm ban đầu. Mỗi em phải chỉ ra một dòng bị sai và giải thích vì sao phải chọn cả bảng.",
    "checks": [
      "Có dự đoán cá nhân",
      "Có phép thử đối chiếu",
      "Có minh chứng từng em"
    ],
    "url": "https://www.youtube.com/watch?v=GgoUXQGdLOs",
    "author": "Nguyen Thuy Quynh HNUE"
  },
  {
    "unit": 1,
    "name": "Học từ một dự đoán sai",
    "tip": "Tìm ba thời điểm trong cách dạy kiến tạo gồm bộc lộ suy nghĩ ban đầu, kiểm tra bằng chứng và điều chỉnh cách hiểu.",
    "prompt": "Một em khẳng định cứ thấy ô trống trong bảng tính là tính trung bình như số 0. Thiết kế phép thử ngắn.",
    "key": "Nhập 6 và 8 vào A1, A2. Để A3 trống, dùng AVERAGE(A1:A3) được 7. Thay A3 bằng 0 thì kết quả là 14/3. Yêu cầu em giải thích sự khác biệt về số lượng giá trị được tính rồi dự đoán khi A3 bằng 4.",
    "checks": [
      "Nêu rõ quan niệm ban đầu",
      "Chỉ thay một yếu tố",
      "Có câu mới kiểm tra cách hiểu"
    ],
    "url": "https://www.youtube.com/watch?v=DsVAhyZPszs",
    "author": "SƯ PHẠM GIÁO DỤC NGHỀ NGHIỆP"
  },
  {
    "unit": 2,
    "name": "Bốn thành phần trong một chủ đề",
    "tip": "Đọc đề cương chia sẻ và tự diễn giải từng khái niệm bằng một hành động học sinh thực hiện được.",
    "prompt": "Chủ đề làm video giới thiệu trường. Hãy viết bốn minh chứng riêng cho tri thức, kĩ năng, sáng tạo và thái độ.",
    "key": "Tri thức thể hiện khi giải thích tỉ lệ khung hình. Kĩ năng thể hiện khi cắt ghép và xuất tệp đúng định dạng. Sáng tạo thể hiện khi đề xuất hai kịch bản phù hợp hai đối tượng xem. Thái độ thể hiện qua việc xin phép người xuất hiện và ghi nguồn nhạc, ảnh.",
    "checks": [
      "Có bốn hành động khác nhau",
      "Sáng tạo có lựa chọn mở",
      "Giá trị thể hiện qua hành vi"
    ],
    "url": "https://www.studocu.vn/vn/document/truong-dai-hoc-su-pham-thanh-pho-ho-chi-minh/tam-li-hoc-dai-cuong/de-cuong-on-tap-ky-thi-ket-thuc-hoc-phan-dai-cuong-li-luan-day-hoc-edut2802/142889840?origin=course-highest-rated-5",
    "author": "Studocu · Bản ôn tập chia sẻ"
  },
  {
    "unit": 3,
    "name": "Khăn trải bàn",
    "tip": "Chú ý phần ghi ý kiến riêng của mỗi thành viên và phần thống nhất chung. Hai phần để lại những minh chứng khác nhau.",
    "prompt": "Bốn học sinh cần thống nhất các tiêu chí đánh giá một trang thông tin. Làm sao biết từng em đã đóng góp?",
    "key": "Dành 2 phút để mỗi em ghi một tiêu chí và một dấu hiệu quan sát được vào góc riêng. Trong 4 phút, nhóm chọn ba tiêu chí đưa vào giữa phiếu. Hai phút cuối, gọi một bạn giải thích vì sao nhóm giữ nguồn tác giả nhưng loại tiêu chí giao diện đẹp.",
    "checks": [
      "Mọi em đều ghi trước",
      "Có sản phẩm chung",
      "Giải thích được lựa chọn"
    ],
    "url": "https://www.youtube.com/watch?v=vP7BeATsvFM",
    "author": "Dr. Thai Toan Tran"
  },
  {
    "unit": 3,
    "name": "Mảnh ghép",
    "tip": "Theo dõi cách di chuyển từ nhóm chuyên gia sang nhóm mới. Xác định kiến thức mỗi người phải mang theo.",
    "prompt": "Lớp có 24 em học về ảnh, âm thanh và văn bản. Chia nhóm thế nào để nhóm cuối có đủ ba chuyên gia?",
    "key": "Chia 6 nhóm chuyên gia, mỗi nhóm 4 em, mỗi chủ đề có 2 nhóm. Đánh số 8 em của mỗi chủ đề từ 1 đến 8. Ghép ba bạn cùng số thành 8 nhóm. Mỗi nhóm đề xuất một trang giới thiệu có đủ ba loại dữ liệu và lí giải lựa chọn định dạng.",
    "checks": [
      "Tổng vẫn là 24 em",
      "Mỗi nhóm ghép đủ ba chủ đề",
      "Nhiệm vụ cuối cần cả ba"
    ],
    "url": "https://www.youtube.com/watch?v=PmYQ4WUB42E",
    "author": "Quách Thị Huệ"
  },
  {
    "unit": 4,
    "name": "Từ mục tiêu đến sản phẩm",
    "tip": "Đọc thêm Phụ lục IV trong Thư viện. Khi xem video, ghi lại cách phân biệt nội dung nhiệm vụ với sản phẩm học tập.",
    "prompt": "Mục tiêu là giải thích một thuật toán. Sản phẩm hiện chỉ có ảnh chụp kết quả. Hãy sửa sản phẩm và viết tiến trình 10 phút.",
    "key": "Yêu cầu nộp bảng truy vết kèm lí do dừng. Dành 1 phút giao dãy số, 4 phút theo cặp điền từng lượt, 3 phút so sánh khi tìm thấy và không tìm thấy, 2 phút để mỗi em viết điều kiện dừng. Kiểm tra đúng thứ tự và lí do dừng ở cả hai trường hợp.",
    "checks": [
      "Sản phẩm cho thấy lập luận",
      "Có phân bổ thời gian",
      "Đánh giá đúng mục tiêu"
    ],
    "url": "https://www.youtube.com/watch?v=qATdaSk1I0M",
    "author": "Giáo viên và Nhà trường"
  },
  {
    "unit": 5,
    "name": "Chấm bằng tiêu chí quan sát được",
    "tip": "Tìm điểm khác nhau giữa xác nhận có sản phẩm và phân biệt chất lượng sản phẩm ở nhiều mức.",
    "prompt": "Lập ba mức cho tiêu chí kiểm thử chương trình tìm giá trị lớn nhất trong một dãy không rỗng.",
    "key": "Mức 1 chỉ thử dãy số dương. Mức 2 thử thêm dãy toàn âm và đối chiếu với kết quả mong đợi. Mức 3 bổ sung dãy một phần tử, giải thích mỗi bộ thử nhằm phát hiện lỗi gì và dùng kết quả để sửa chương trình.",
    "checks": [
      "Cùng đánh giá một năng lực",
      "Các mức tăng dần",
      "Dấu hiệu kiểm tra được"
    ],
    "url": "https://www.youtube.com/watch?v=4p_5_lFRE1U",
    "author": "Giáo dục Công nghệ"
  }
]
const extraExam="https://www.studocu.vn/vn/document/truong-dai-hoc-su-pham-thanh-pho-ho-chi-minh/dai-cuong-ve-li-luan-day-hoc/de-thi-ket-thuc-hoc-phan-dai-cuong-ly-luan-day-hoc/167009477?origin=related-document"


const mixed=['Phân biệt việc lặp lại thao tác với việc tự kiến tạo kiến thức qua một ví dụ bảng tính.','Soạn một hoạt động 15 phút giúp học sinh phân biệt so sánh giữa các nhóm và theo dõi xu hướng theo thời gian. Dùng dữ liệu để chọn biểu đồ. Nêu mục tiêu, phương tiện, tiến trình, sản phẩm và tiêu chí đánh giá.']
