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

function choices(i){
 return packets.map((p,k)=>p.unit===i?`<button class=row onclick="workshop(${k})">${p.name}<span>→</span></button>`:'').join('')
}
function workshop(i=0){
 nav(5)
 const p=packets[i],isVid=p.url.includes('youtube.com'),key='watch'+i
 root.innerHTML=`<div class="flex"><h2>Học qua tình huống</h2><span id=doneWatch class=tag></span></div>
 <div class="grid workshop"><aside class=card><h3>6 video và 1 đề cương</h3>${packets.map((e,k)=>`<button class="row ${k===i?'selected':''}" onclick="workshop(${k})"><span class=num id="wn${k}">0${k+1}</span><span>${e.name}<small>${e.unit===2?'Đọc tài liệu':'YouTube'} · Bài 0${e.unit+1}</small></span></button>`).join('')}</aside>
 <article class=card><button class=back onclick="lesson(${p.unit})">← Bài 0${p.unit+1} · ${units[p.unit][0]}</button>
 <h2>${p.name}</h2><div class="note warm"><div class=label>${isVid?'YOUTUBE':'TÀI LIỆU'} · ${p.author}</div><p>${p.tip}</p><a class=btn href="${p.url}" target=_blank rel=noopener>${isVid?'▶　Xem trên YouTube':'Mở đề cương'}　↗</a></div>
 <small>Học liệu tham khảo bên ngoài. Bài thực hành dưới đây do Phấn Xanh biên soạn.</small>
 <h3>Thực hành Sư phạm Tin học</h3><p>${p.prompt}</p>
 <textarea id=response aria-label="Bài làm tình huống" placeholder="Ghi phương án của bạn trước khi mở gợi ý…" rows=5></textarea>
 <small id=saveState>Tự lưu trên trình duyệt này</small>
 <details><summary>Đối chiếu một phương án</summary><p>${p.key}</p></details>
 <h3>Tự đánh giá</h3>${p.checks.map((x,j)=>`<label><input type=checkbox ${read(key+'c'+j)?'checked':''} onchange="save('${key}c${j}',this.checked?'1':'');watchProgress()"> ${x}</label>`).join('')}
 <div class=tool>${button('Tải bài làm','exportNotes()')}${button(i<6?'Tình huống tiếp →':'Luyện đề →',i<6?'workshop('+(i+1)+')':'show(3)')}</div></article></div>`
 get('response').value=read(key)
 get('response').oninput=e=>{save(key,e.target.value);get('saveState').textContent='Đã lưu trên trình duyệt này';watchProgress()}
 watchProgress()
}
function watchProgress(){
 let n=0
 packets.forEach((p,i)=>{
  const ready=read('watch'+i).trim()&&p.checks.every((_,j)=>read('watch'+i+'c'+j))
  if(ready)n++
  get('wn'+i).textContent=ready?'✓':'0'+(i+1)
 })
 get('doneWatch').textContent=n+'/7 bài đã viết và tự đánh giá'
}
function exportNotes(){download('watch',packets.map(p=>p.name+'\n'+p.prompt))}
function mix(){
 nav(3)
 root.innerHTML=`<section class="card narrow"><button class=back onclick="show(3)">← Đề tự luận 90 phút</button><h2>Luyện đề kết hợp</h2>
 <p>Đề bổ trợ tự soạn để luyện nhiều dạng câu hỏi. <a href="${extraExam}" target=_blank rel=noopener>Xem bản chia sẻ trên Studocu ↗</a>. Chưa có xác nhận về hình thức thi của lớp.</p>
 <h3>Phần 1 · Chọn cách tổ chức</h3><p>Ba thành viên tìm hiểu ba loại dữ liệu khác nhau, sau đó mỗi em sang nhóm mới và hướng dẫn các bạn. Đâu là dấu hiệu quyết định để gọi đây là mảnh ghép?</p>
 ${['Dùng phiếu lớn','Chuyên gia chia sẻ để hoàn thành nhiệm vụ tổng hợp','Mỗi nhóm có ba bạn'].map((s,i)=>`<button class=opt onclick="get('mixfb').textContent='${i===1?'Đúng. Nhiệm vụ cuối cần kiến thức của các chuyên gia.':'Hãy xét cách phân phối kiến thức giữa hai vòng nhóm.'}'">${s}</button>`).join('')}<div id=mixfb role=status></div>
 ${mixed.map((s,i)=>`<h3>Phần ${i+2} · ${i?'Tự luận dài':'Tự luận ngắn'}</h3>${area(s)}<details><summary>Gợi ý tự chấm</summary><p>${i?'Xác định mục tiêu phân biệt hai khái niệm, giao hai bộ dữ liệu cho cặp học sinh. Yêu cầu chọn biểu đồ và bảo vệ lựa chọn. Chốt rằng lựa chọn phụ thuộc câu hỏi cần trả lời. Đánh giá theo độ chính xác, lí do và khả năng phát hiện cách trình bày gây hiểu sai.':'Nêu dấu hiệu đổi cách hiểu sau khi kiểm chứng. Ví dụ cho học sinh đoán công thức sau sao chép, thử trên máy, giải thích thay đổi rồi áp dụng sang ô mới.'}</p></details>`).join('')}
 ${button('Tải phần tự luận',"download('mixed',mixed)")}</section>`
 fields('mixed')
}
const mixed=['Phân biệt việc lặp lại thao tác với việc tự kiến tạo kiến thức qua một ví dụ bảng tính.','Soạn một hoạt động 15 phút giúp học sinh phân biệt so sánh giữa các nhóm và theo dõi xu hướng theo thời gian. Dùng dữ liệu để chọn biểu đồ. Nêu mục tiêu, phương tiện, tiến trình, sản phẩm và tiêu chí đánh giá.']

