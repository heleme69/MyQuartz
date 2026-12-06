
# SCRIPT THUYẾT TRÌNH — PHẦN 1: MỞ ĐẦU → SOFTMAX REGRESSION
Slide 1–7 / 15 · Thời lượng gợi ý: ~6 phút (toàn bài 12–14 phút)

| Slide | Nội dung | Thời gian |
|---|---|---|
| 1 | Tiêu đề | 0:20 |
| 2 | Bài toán và dữ liệu | 1:00 |
| 3 | Luồng thực nghiệm | 1:15 |
| 4 | Naive Bayes — What/Why/When/Where/How | 0:50 |
| 5 | Naive Bayes — kết quả | 0:55 |
| 6 | Softmax Regression — What/Why/When/Where/How | 0:50 |
| 7 | Softmax Regression — kết quả | 0:55 |

Quy ước: **[CHỈ]** = chỉ tay/trỏ chuột vào hình · *Chuyển ý* = câu nối sang slide sau · ⚠️ = chỗ cần nhóm xác nhận.

---

## SLIDE 1 — Tiêu đề (0:20)

**Lời nói:**
"Em chào thầy và các bạn. Nhóm em là Huy, Phúc và Thảo. Hôm nay nhóm trình bày Đồ án 1 môn Nhận dạng: nhận dạng chữ số viết tay MNIST bằng bốn phương pháp phân lớp. Bốn phương pháp này đại diện cho bốn hướng khác nhau: Naive Bayes, Softmax Regression, mạng nơ-ron MLP và Random Forest. Nhóm sẽ đi theo thứ tự: dữ liệu, luồng chạy, rồi từng mô hình, cuối cùng là so sánh."

*Chuyển ý:* "Đầu tiên, em xin nói về bài toán và dữ liệu."

---

## SLIDE 2 — Bài toán và dữ liệu (1:00)

**Ý chính cần nói (theo thứ tự trên slide):**
1. **[CHỈ ảnh bên trái]** "Đây là ảnh mẫu của từng chữ số. Có thể thấy cùng một chữ số nhưng mỗi người viết mỗi kiểu: nghiêng, đậm nhạt, nét khác nhau. Đây là khó khăn chính của bài toán."
2. **[CHỈ ô hồng Input/Output]** "Đầu vào của mọi mô hình là ảnh xám 28×28, nhóm làm phẳng thành vectơ 784 pixel và chia cho 255 để giá trị nằm trong 0 đến 1. Đầu ra là nhãn chữ số từ 0 đến 9, tức là 10 lớp."
3. "MNIST có 70.000 ảnh. Các lớp khá cân bằng, mỗi lớp chiếm khoảng 9 đến 11 phần trăm, nên nhóm dùng accuracy làm độ đo chính và báo thêm precision, recall, F1 macro."
4. **[CHỈ thanh chia tập]** "Nhóm chia thành 50.000 ảnh train để học, 10.000 ảnh validation để chọn tham số, và 10.000 ảnh test gốc của MNIST. Test được giữ riêng, chỉ dùng để báo cáo cuối, không dùng để chọn tham số. Việc chia dùng seed 42 để kết quả lặp lại được."
5. **[CHỈ câu hỏi dưới cùng]** "Câu hỏi nhóm muốn trả lời: mô hình nào chính xác nhất, nhanh nhất, dễ giải thích nhất, và lỗi nằm ở đâu."

*Chuyển ý:* "Để trả lời các câu hỏi đó một cách công bằng, nhóm dùng chung một luồng thực nghiệm cho cả bốn mô hình. Em xin trình bày luồng này."

### Q&A cho slide 2
**H: Sao chia 50k/10k/10k mà không dùng 60k train hết?**
Đ: Phải có một tập validation riêng để chọn siêu tham số. Nếu chọn tham số trên test thì kết quả test bị lạc quan. Lấy 10.000 từ 60.000 train làm validation, mỗi tập đủ lớn (10.000 ảnh) để so sánh ổn định. Tập train còn 50.000 vẫn đủ lớn. ⚠️ Tỉ lệ 50/10 là lựa chọn quy ước của nhóm, không phải kết quả tối ưu hóa.

**H: Chia có phân tầng (stratified) không?**
Đ: Không. Nhóm hoán vị ngẫu nhiên bằng `numpy.random.default_rng(42)` rồi cắt. Vì mỗi lớp xấp xỉ đều nên lệch tỉ lệ rất nhỏ (lớp 1 nhiều nhất 11,19%, lớp 5 ít nhất 9,03% trên train). Nhóm có kiểm tra phân bố ở cả ba tập (có trong file `eda_class_distribution.csv`).

**H: Seed 42 có ý nghĩa gì? Đổi seed thì sao?**
Đ: Seed chỉ để tái lập: ai chạy lại cũng ra cùng phép chia và cùng kết quả. Nhóm chỉ chạy một seed nên chưa đo được độ dao động giữa các lần chạy. Đây là hạn chế nhóm đã nêu trong báo cáo. Ước lượng thô: với 10.000 ảnh test, sai số lấy mẫu của accuracy khoảng 0,1 đến 0,3 điểm phần trăm, nên các chênh lệch dưới 0,2 điểm không đủ căn cứ kết luận.

**H: Sao chia 255 mà không chuẩn hóa z-score (trừ trung bình, chia độ lệch chuẩn)?**
Đ: Chia 255 đưa pixel về [0,1], đủ cho cả bốn mô hình, và Naive Bayes cần giá trị không âm nên z-score không phù hợp với mô hình này. Nhóm dùng cùng một cách tiền xử lý cho cả bốn mô hình để so sánh công bằng. ⚠️ Nhóm chưa thử z-score cho Softmax và MLP nên không khẳng định nó có tốt hơn hay không.

**H: Dữ liệu lấy từ đâu? Có tải được không nếu lỗi mạng?**
Đ: Từ `torchvision.datasets.MNIST`. Nếu nguồn mặc định lỗi, code có đường dự phòng tải 4 file MNIST từ một bản sao trên GitHub.

**H: Làm phẳng ảnh có làm mất thông tin không?**
Đ: Có. Làm phẳng bỏ cấu trúc không gian (pixel nào cạnh pixel nào). Cả bốn mô hình của nhóm đều coi 784 pixel là các đặc trưng độc lập về mặt vị trí. CNN mới tận dụng được cấu trúc này, nhưng nằm ngoài phạm vi đồ án. Đây cũng là lý do trần accuracy của các mô hình đơn giản thấp hơn.

---

## SLIDE 3 — Luồng thực nghiệm (1:15)

**Cách nói: đi theo 4 dải số 1→4, từ trên xuống. Mỗi dải 15–20 giây.**

1. **[CHỈ dải 1]** "Dải 1 là dữ liệu: tải MNIST, làm phẳng và chia 255, rồi chia tập 50k/10k/10k như vừa nói."
2. **[CHỈ dải 2]** "Dải 2 là bốn mô hình. Naive Bayes và Softmax Regression nhóm tự cài đặt bằng NumPy. MLP nhóm tự viết lan truyền xuôi và lan truyền ngược, PyTorch chỉ dùng để chứa tensor và lớp `Linear`. Random Forest nhóm tự viết phần bootstrap và biểu quyết, còn cây quyết định cơ sở lấy từ scikit-learn, nhóm đã nêu rõ điều này trong báo cáo."
3. **[CHỈ dải 3]** "Dải 3 là chọn tham số. Với mỗi mô hình, nhóm khảo sát từng tham số trên tập validation, chọn giá trị cho validation accuracy cao nhất, rồi huấn luyện lại cấu hình cuối."
4. **[CHỈ dải 4]** "Dải 4 là đánh giá: tính accuracy, precision, recall, F1 macro và ma trận nhầm lẫn trên cả train, validation và test; so sánh thời gian và khả năng giải thích; cuối cùng đối chiếu với scikit-learn."
5. **[CHỈ dòng chú thích dưới]** "Để chắc code đúng, nhóm viết 12 unit test và cả 12 đều chạy qua. Và một nguyên tắc xuyên suốt: test không bao giờ dùng để chọn tham số."

*Chuyển ý:* "Bây giờ em xin đi vào từng mô hình, bắt đầu từ đơn giản nhất là Naive Bayes."

### Q&A cho slide 3
**H: Quy trình chọn tham số cụ thể là gì? Có dùng grid search / cross-validation không?**
Đ: Không dùng cross-validation. Nhóm chạy từng khảo sát một: đổi một nhóm tham số, giữ phần còn lại ở giá trị baseline, đo validation accuracy, chọn giá trị tốt nhất. Lưới nhỏ (4–5 giá trị mỗi tham số). Ưu điểm: nhanh, dễ giải thích. Nhược điểm: không bắt được tương tác giữa các tham số khác nhóm. Nhóm đã nêu hạn chế này.

**H: Test có thật sự không dùng để chọn gì không?**
Đ: Đúng. Mọi lựa chọn (α, lr, λ, kiến trúc, dropout, số cây…) dựa trên validation. Test chỉ được tính ở bước đánh giá cuối với cấu hình đã chốt. Có thể kiểm tra bằng các file CSV của từng khảo sát, chúng chỉ chứa cột validation và train.

**H: 12 unit test kiểm tra những gì?**
Đ: Kiểm tra công thức của Naive Bayes, tính ổn định và gradient của softmax, gradient của MLP so với tính số, bước cập nhật momentum, dropout, early stopping, và biểu quyết của Random Forest. Kết quả lưu ở `unit_tests.csv` và `pytest_report.xml`: 12/12 PASSED. ⚠️ Nếu thầy hỏi danh sách tên từng test, mở file `tests/test_models.py` trên GitHub.

**H: Thời gian huấn luyện đo thế nào? Có công bằng không?**
Đ: Đo bằng `time.perf_counter()` cho lần `fit` gốc, không phải thời gian đọc cache khi chạy lại. Tất cả chạy trên Colab bằng CPU, máy dùng chung nên chỉ so sánh tương đối, không so sánh tuyệt đối. Với MLP, thời gian huấn luyện còn gồm cả đánh giá sau mỗi epoch.

**H: Sao không dùng thẳng scikit-learn cho nhanh?**
Đ: Đề yêu cầu tự cài đặt phần tính toán lõi. scikit-learn nhóm dùng để đối chiếu: nếu cài đặt đúng thì kết quả phải sát. Với Naive Bayes kết quả trùng hoàn toàn.

**H: Cache là gì?**
Đ: Mỗi lần `fit` xong được lưu lại, lần sau chạy lại cùng cấu hình thì đọc kết quả để khỏi huấn luyện lại. Cache chỉ dùng khi mã nguồn, dữ liệu, tham số và phiên bản thư viện khớp nhau. Thời gian báo cáo là thời gian huấn luyện gốc đã lưu.

---

## SLIDE 4 — Naive Bayes: What / Why / When / Where / How (0:50)

**Lời nói (đi từ trên xuống theo 5 hàng):**
- **What:** "Naive Bayes chọn lớp có xác suất cao nhất cho ảnh. Chữ 'naive' là vì mô hình giả định các pixel độc lập với nhau khi đã biết chữ số."
- **Why:** "Nhóm chọn vì nó đơn giản nhất, làm mốc so sánh cơ sở cho ba mô hình sau."
- **When:** "Dùng khi cần mô hình rất nhanh và rất nhỏ."
- **Where:** "Thực tế hay dùng để lọc thư rác và phân loại văn bản."
- **How:** "Cách làm: đếm tổng cường độ từng pixel theo từng lớp, làm mịn Laplace để không có xác suất bằng 0, rồi khi dự đoán cộng log-score và chọn lớp lớn nhất."
- **[CHỈ cột phải]** "Đầu vào là 784 pixel, đầu ra là nhãn 0 đến 9. Tham số duy nhất cần chọn là hệ số làm mịn alpha, nhóm chọn 10 mũ trừ 3 trên validation. Mô hình có 7.850 tham số. Điểm mạnh là huấn luyện chỉ 0,06 giây; điểm yếu là giả định độc lập không đúng với ảnh, vì pixel cạnh nhau rất tương quan."
- **[CHỈ ô đỏ lớn]** "Kết quả: 83,61% accuracy trên test."

*Chuyển ý:* "Em xin chuyển sang slide kết quả để xem alpha ảnh hưởng thế nào và mô hình sai ở đâu."

### Q&A cho slide 4
**H: Sao dùng Multinomial mà không dùng Gaussian hoặc Bernoulli Naive Bayes?**
Đ: Nhóm chọn Multinomial vì công thức đơn giản (đếm cường độ rồi lấy log) và đúng yêu cầu "Naive Bayes". Pixel là cường độ liên tục [0,1] nên nhóm dùng cường độ như trọng số không âm (giống pseudo-count); đây là xấp xỉ, không phải mô hình đếm đúng nghĩa. ⚠️ Nhóm chưa chạy Gaussian hay Bernoulli nên không khẳng định Multinomial là tốt nhất trong ba loại.

**H: Laplace smoothing để làm gì? Nếu không có thì sao?**
Đ: Nếu một pixel chưa bao giờ sáng trong lớp nào đó thì xác suất bằng 0, log bằng âm vô cùng, và một pixel lạ trong ảnh test làm cả lớp bị loại. Cộng alpha vào mỗi tổng tránh việc này.

**H: Sao pixel không độc lập mà vẫn dùng được?**
Đ: Giả định sai nhưng mô hình vẫn phân biệt được phần nào vì mỗi lớp có "bản đồ pixel" khác nhau. Đổi lại độ chính xác thấp (83,6%). Giả định độc lập là lý do chính khiến nó thua các mô hình khác.

**H: Cài đặt có đúng không? Làm sao biết?**
Đ: Nhóm so với `MultinomialNB` của scikit-learn: log-prior lệch tối đa khoảng 9×10⁻¹⁶, log-likelihood lệch khoảng 1×10⁻⁵, dự đoán trùng 100% trên validation, và accuracy test trùng nhau (83,61%).

**H: Mô hình có bao nhiêu tham số, nó "học" cái gì?**
Đ: 7.850: 10 lớp × 784 xác suất theo pixel, cộng 10 xác suất tiên nghiệm. "Học" ở đây chỉ là đếm một lượt qua dữ liệu, không lặp, nên rất nhanh.

---

## SLIDE 5 — Naive Bayes: kết quả (0:55)

**Lời nói:**
1. **[CHỈ hình trái — alpha]** "Hình bên trái là validation accuracy theo alpha, từ 10 mũ trừ 3 đến 10. Accuracy gần như không đổi, từ 82,2 đến 82,6 phần trăm, chênh chưa đến 0,4 điểm. Nghĩa là mô hình rất ít nhạy với alpha. Alpha 0,001 và 0,01 cho cùng kết quả, nhóm chọn giá trị nhỏ hơn là 0,001."
2. **[CHỈ hình phải — recall]** "Hình bên phải là recall từng chữ số trên test. Số 5 thấp nhất, chỉ 65,8%. Mô hình hay đọc số 5 thành số 3: có 109 ảnh số 5 bị gán thành 3."
3. **[CHỈ bảng]** "Bảng cho thấy train 82,43%, validation 82,57%, test 83,61%, F1 macro trên test 83,46%. Ba con số gần nhau, nghĩa là mô hình không overfit, mà là underfit: nó quá đơn giản nên chưa đủ sức biểu diễn. Test cao hơn train một chút, nhóm cho rằng có thể do tập test hơi dễ với mô hình này, chứ không phải mô hình tổng quát hóa tốt hơn."
4. "Tổng cộng Naive Bayes sai 1.639 trên 10.000 ảnh test. Cặp hay nhầm nhất là 4 và 9 với 243 lỗi."

*Chuyển ý:* "Naive Bayes giả định pixel độc lập. Mô hình tiếp theo, Softmax Regression, bỏ giả định này và học trọng số cho từng pixel."

### Q&A cho slide 5
**H: Sao chọn alpha = 0,001 mà không phải 0,01? Có khác gì nhau không?**
Đ: Validation accuracy và F1 của hai giá trị bằng nhau tới 4 chữ số thập phân (82,57%), nên nhóm chọn giá trị nhỏ hơn. Không có căn cứ nào mạnh hơn; chênh lệch giữa mọi giá trị alpha chưa tới 0,4 điểm. ⚠️ Nếu thầy hỏi "sao không chọn alpha lớn hơn", trả lời là alpha lớn (10) giảm nhẹ xuống 82,21%.

**H: Sao alpha ít ảnh hưởng?**
Đ: Dự đoán của nhóm: với 50.000 ảnh, tổng cường độ mỗi pixel theo lớp lớn hơn alpha rất nhiều, nên cộng thêm alpha gần như không đổi xác suất. Chỉ ảnh hưởng ở pixel hiếm khi sáng. Nhóm chưa làm thí nghiệm riêng để kiểm chứng giải thích này.

**H: Tại sao test cao hơn train?**
Đ: Với mô hình quá đơn giản, train và test đều thấp và gần nhau; 1 điểm chênh có thể do tập test của MNIST hơi dễ với mô hình này. Nhóm không kết luận sâu hơn. Chênh lệch 1,2 điểm là lớn hơn sai số lấy mẫu (~0,4 điểm), nhưng nguyên nhân chưa được kiểm chứng.

**H: Sao số 5 và cặp 4–9 bị nhầm nhiều?**
Đ: Cặp 4–9 là cặp có ảnh trung bình gần nhau nhất (khoảng cách Euclid 2,48), nên bị nhầm nhiều là hợp lý. Nhưng cặp 3–5 không nằm trong ba cặp gần nhất, vẫn bị nhầm nhiều, nên khoảng cách trung bình chỉ giải thích được một phần. Nhóm không đưa ra nguyên nhân chắc chắn hơn.

**H: Làm sao cải thiện Naive Bayes?**
Đ: (Hướng đề xuất, nhóm chưa thử.) Nhị phân hóa pixel rồi dùng Bernoulli NB; hoặc thêm đặc trưng bắt cấu trúc không gian (ví dụ gộp pixel theo vùng). Cải thiện lớn vẫn khó vì giả định độc lập.

**H: Underfit hay overfit? Sao biết?**
Đ: Train, validation, test xấp xỉ nhau và đều thấp (82–84%), nên underfit (độ chệch cao). Nếu overfit thì train phải cao hơn nhiều so với validation.

---

## SLIDE 6 — Softmax Regression: What / Why / When / Where / How (0:50)

**Lời nói:**
- **What:** "Softmax Regression là mô hình tuyến tính: điểm của mỗi chữ số bằng tổng có trọng số của các pixel, sau đó đổi thành xác suất bằng hàm softmax."
- **Why:** "Khác Naive Bayes, mô hình này không cần giả thiết các pixel độc lập, và nó chính là lớp cuối của mạng nơ-ron, nên là bước đệm tốt trước khi sang MLP."
- **When:** "Dùng khi cần mô hình nhanh, ổn định và dễ giải thích."
- **Where:** "Phân loại văn bản, và làm lớp cuối trong mạng sâu."
- **How:** "Huấn luyện bằng mini-batch gradient descent trên hàm mất mát cross-entropy."
- **[CHỈ cột phải]** "Đầu vào là 784 pixel, đầu ra là xác suất của 10 lớp rồi lấy lớp lớn nhất. Tham số cuối nhóm chọn: learning rate 0,1, hệ số điều chuẩn lambda bằng 0, huấn luyện 20 epoch, batch 128. Mô hình có 7.850 tham số. Điểm mạnh: hội tụ ổn định, trọng số xem được như bản đồ nhiệt. Điểm yếu: ranh giới quyết định là tuyến tính."
- **[CHỈ ô đỏ]** "Kết quả: 92,22% accuracy trên test."

*Chuyển ý:* "Em xin xem kết quả huấn luyện và các tham số đã khảo sát."

### Q&A cho slide 6
**H: Khác biệt giữa Naive Bayes và Softmax Regression?**
Đ: Naive Bayes là mô hình sinh: mô hình hóa xác suất của pixel theo từng lớp rồi dùng Bayes, và giả định pixel độc lập. Softmax là mô hình phân biệt: học thẳng ranh giới giữa các lớp bằng gradient descent, không cần giả định độc lập. Kết quả thực tế: Softmax 92,22% so với 83,61%, đổi lại huấn luyện lâu hơn (24 giây so với 0,06 giây).

**H: Chọn learning rate và số epoch thế nào? Sao 20 epoch?**
Đ: Learning rate chọn trên validation trong {0,01; 0,05; 0,1; 0,5}, 0,1 tốt nhất. Số epoch 20 và batch 128 là giá trị cố định của nhóm (không khảo sát). Quan sát đường loss thì loss giảm chậm dần và gần phẳng ở cuối. ⚠️ Nhóm không có thí nghiệm chứng minh 20 epoch là tối ưu; nếu thầy hỏi, thừa nhận đây là lựa chọn cố định.

**H: Khởi tạo trọng số thế nào? Có ảnh hưởng không?**
Đ: Khởi tạo bằng 0, seed 42 cho thứ tự xáo trộn dữ liệu. Với Softmax Regression, hàm mất mát là lồi nên khởi tạo bằng 0 không gây vấn đề (khác với MLP, nơi khởi tạo 0 sẽ làm các nơ-ron đối xứng).

**H: Mini-batch là gì, sao không dùng toàn bộ dữ liệu một lần?**
Đ: Mỗi bước cập nhật tính gradient trên 128 ảnh thay vì 50.000. Nhanh hơn trên mỗi bước, và 20 epoch × khoảng 390 bước cho nhiều lần cập nhật hơn. Xáo trộn dữ liệu mỗi epoch.

**H: Sao dùng softmax mà không dùng sigmoid từng lớp?**
Đ: Bài toán 10 lớp loại trừ lẫn nhau; softmax cho 10 xác suất cộng bằng 1, phù hợp và đi cặp với cross-entropy.

---

## SLIDE 7 — Softmax Regression: kết quả (0:55)

**Lời nói:**
1. **[CHỈ hình trái — loss]** "Đây là đường loss khi huấn luyện, giảm đều từ khoảng 0,43 xuống 0,34 trong 20 epoch và dần phẳng. Lưu ý đường này là của cấu hình baseline có lambda 10 mũ trừ 3, nên loss gồm cả số hạng điều chuẩn L2."
2. **[CHỈ hình phải — weights]** "Hình bên phải là trọng số của từng chữ số vẽ thành bản đồ nhiệt: màu đỏ là pixel làm tăng điểm của chữ số đó, màu xanh là pixel làm giảm. Ví dụ ở số 0 ta thấy vùng xanh ở giữa, nghĩa là có mực ở tâm ảnh thì ít giống số 0. Đây là ưu điểm giải thích được của mô hình tuyến tính."
3. **[CHỈ bảng]** "Train 92,41%, validation 91,87%, test 92,22%, F1 macro 92,10%. Ba số rất gần nhau, khoảng cách train–test chỉ 0,19 điểm, nên mô hình không overfit; giới hạn nằm ở việc mô hình là tuyến tính."
4. "Trong quá trình chọn tham số, nhóm thấy learning rate 0,1 tốt nhất trên validation, 0,01 học chậm nên chỉ đạt 90,1%. Điều chuẩn L2 không giúp: lambda càng lớn thì khoảng cách train–validation giảm nhưng validation accuracy cũng giảm, ở lambda 0,01 còn 89,9%, nên nhóm chọn lambda bằng 0."
5. "Mô hình sai 778 ảnh trên test. Các cặp nhầm nhiều là 4 và 9 với 69 lỗi, 7 và 9 với 61 lỗi, 3 và 5 với 57 lỗi. Nhóm cũng đối chiếu với `LogisticRegression` của scikit-learn: kết quả hơn 0,19 điểm, nằm trong sai số lấy mẫu."

*Chuyển ý (sang phần MLP):* "Softmax bị chặn bởi ranh giới tuyến tính ở khoảng 92%. Để vượt qua, ta cần thêm lớp ẩn phi tuyến. Đó là mô hình MLP mà bạn [tên] sẽ trình bày tiếp."

### Q&A cho slide 7
**H: Sao lambda = 0 mà không dùng điều chuẩn? Điều chuẩn có tác dụng gì?**
Đ: Điều chuẩn L2 giảm overfit, nhưng ở đây mô hình gần như không overfit (gap 0,19 điểm). Thử lambda 0 / 1e-4 / 1e-3 / 1e-2 cho validation 91,87 / 91,86 / 91,54 / 89,87. Lambda càng lớn càng giảm validation, nên chọn 0. 

**H: Có cần chọn lại learning rate khi lambda đổi không?**
Đ: Nhóm khảo sát learning rate ở lambda = 1e-3 (baseline) rồi khảo sát lambda ở lr = 0,1, chọn từng cái một, nên cấu hình cuối (lr 0,1, lambda 0) chưa được kiểm tra như một điểm của lưới. Đây là hạn chế của cách chọn từng tham số một. ⚠️ Nên nói thẳng nếu bị hỏi.

**H: Lr = 0,5 sao kém hơn 0,1?**
Đ: Validation 91,03% so với 91,54%. Dự đoán: bước quá lớn nên dao động quanh cực tiểu. Nhóm chưa vẽ riêng đường loss của lr 0,5 để kiểm chứng.

**H: 92% có phải trần của mô hình tuyến tính không?**
Đ: Ở cấu hình nhóm thử thì kết quả cao nhất khoảng 92%, và scikit-learn `LogisticRegression` cũng chỉ 92,41%, cho thấy giới hạn chủ yếu đến từ tính tuyến tính chứ không phải do lỗi tối ưu.

**H: Bản đồ nhiệt đọc thế nào?**
Đ: Mỗi chữ số có 784 trọng số, xếp lại thành ảnh 28×28. Đỏ: pixel có mực làm tăng điểm chữ số đó; xanh: làm giảm. Ví dụ, nét hình chữ số hiện lên mờ trong bản đồ, nhưng khá nhiễu vì mô hình phải phân biệt với 9 lớp còn lại.

**H: So với scikit-learn có giống không?**
Đ: Không phải cùng thuật toán: sklearn dùng solver mặc định (lbfgs, 245 vòng lặp) và điều chuẩn C = 1, còn nhóm dùng SGD 20 epoch và lambda = 0. Kết quả test: nhóm 92,22%, sklearn 92,41% (+0,19). Thời gian: nhóm 24,0 giây, sklearn 80,9 giây (khác môi trường nên không so sánh chặt).

**H: Sao thời gian huấn luyện của Softmax (24 s) lâu hơn nhiều so với Naive Bayes (0,06 s)?**
Đ: Naive Bayes chỉ đếm một lượt; Softmax lặp 20 epoch, mỗi epoch xử lý 50.000 ảnh bằng nhân ma trận.

**H: Có overfitting không?**
Đ: Không đáng kể: train 92,41%, test 92,22%.

---

# BẢNG SỐ LIỆU NHANH (để nhìn khi bí)

| | Naive Bayes | Softmax |
|---|---|---|
| Train / Val / Test accuracy | 82,43 / 82,57 / **83,61** | 92,41 / 91,87 / **92,22** |
| F1 macro (test) | 83,46 | 92,10 |
| Tham số | 7.850 | 7.850 |
| Tham số chọn | α = 0,001 | lr 0,1 · λ = 0 · 20 epoch · batch 128 |
| Thời gian huấn luyện / dự đoán | 0,06 s / 0,021 s | 24,0 s / 0,036 s |
| Số lỗi trên test | 1.639 | 778 |
| Cặp nhầm nhiều nhất | 4↔9 (243) · 3↔5 (127) · 5↔8 (105) | 4↔9 (69) · 7↔9 (61) · 3↔5 (57) |
| Recall số 5 | 65,8% | 86,1% |
| So với scikit-learn (test) | 83,61 = 83,61 | 92,22 vs 92,41 (−0,19) |

Dữ liệu: 60k train + 10k test; chia 50k/10k/10k; seed 42; 784 chiều; chia 255. 12/12 unit test PASSED.

# 5 CÂU "BẪY" CẦN CHUẨN BỊ SẴN
1. **"Kết quả có đáng tin không khi chỉ chạy 1 seed?"** → Thừa nhận hạn chế; sai số lấy mẫu trên 10.000 ảnh khoảng 0,1–0,3 điểm; các khác biệt lớn (ví dụ 83,6% so với 92,2%) vẫn đủ rõ, nhưng khác biệt dưới 0,2 điểm thì không kết luận.
2. **"Sao không dùng test để chọn tham số cho tốt hơn?"** → Sẽ làm kết quả test lạc quan; nhóm chọn trên validation để test phản ánh độ tổng quát hóa.
3. **"Tự cài đặt hay dùng thư viện?"** → NB và Softmax: NumPy hoàn toàn. sklearn chỉ dùng để đối chiếu.
4. **"Em chứng minh code đúng thế nào?"** → 12 unit test + trùng sklearn (NB trùng hoàn toàn, Softmax lệch 0,19 điểm do khác solver).
5. **"Hạn chế lớn nhất?"** → Một seed; chọn tham số từng nhóm một; chỉ MNIST pixel thô.

# ⚠️ VIỆC NHÓM NÊN XÁC NHẬN TRƯỚC KHI NÓI
- Ai nói phần nào; điền tên thật vào câu chuyển ý sang MLP.
- Câu "ví dụ ở số 0 ta thấy vùng xanh ở giữa" (slide 7): nhìn kỹ lại hình `softmax_weights` rồi sửa cho khớp hình thật.
- Giải thích "vì sao alpha ít ảnh hưởng" và "lr 0,5 dao động" là suy luận của nhóm, chưa có thí nghiệm kiểm chứng; nên nói "nhóm cho rằng".

# Script thuyết trình và Q&A — Slide 8–15 (MLP, Random Forest, tổng hợp, kết luận)

> Quy ước: 🎤 = lời nói; 👉 = câu chuyển ý; ⏱ = thời lượng gợi ý. Số liệu lấy từ `results/` của nhóm. Tiếp nối slide 7 (Softmax: kết quả).

---

## Slide 8 — MLP: mạng nơ-ron nhiều lớp ⏱ ~1′30″

👉 _Chuyển từ slide 7:_ "Softmax chỉ vẽ được ranh giới tuyến tính và dừng ở 92,22%. Muốn học quan hệ phi tuyến giữa các pixel, nhóm chuyển sang mô hình thứ ba: MLP."

🎤

- **What:** "MLP của nhóm có một lớp ẩn 1024 nơ-ron dùng ReLU, đầu ra 10 giá trị rồi qua softmax. Kiến trúc là 784–1024–10, tổng cộng 814.090 tham số."
- **Why:** "Lớp ẩn phi tuyến cho phép mô hình tổ hợp các pixel thành nét, rồi từ nét thành chữ số. Softmax không làm được điều này."
- **When / Where:** "MLP phù hợp khi dữ liệu đủ lớn và cần độ chính xác cao. Đây là nền tảng của deep learning trong nhận dạng ảnh và tiếng nói."
- **How:** "Phần lan truyền ngược nhóm **tự viết tay**, không dùng autograd. PyTorch chỉ cung cấp tensor. Huấn luyện bằng SGD có momentum, dropout và early stopping."
- **Input → Output:** "Đầu vào 784 pixel, đầu ra 10 logits, lấy lớp lớn nhất làm nhãn."
- **Tham số cuối:** "learning rate 0,1, momentum 0,9, batch 64, dropout 0,2, weight decay bằng 0."
- **Mạnh/yếu:** "Chính xác nhất, nhưng chậm nhất (307 giây), nhạy với learning rate và khó giải thích."

👉 "Vậy mô hình này huấn luyện như thế nào, và các tham số được chọn ra sao? Mời thầy xem slide kế."

---

## Slide 9 — MLP: kết quả huấn luyện ⏱ ~2′

🎤

- **Đường học (hình trái):** "Mô hình dừng ở epoch 24. Epoch tốt nhất là 19. Từ epoch 19, validation không cải thiện thêm 5 epoch liên tiếp (patience = 5), nên huấn luyện dừng và nhóm khôi phục trọng số của epoch 19."
- **Bảng:** "Accuracy train 99,98%, validation 98,32%, test **98,47%**, F1 macro 98,46%. Khoảng cách train–test là 1,51 điểm phần trăm."
- **Hình phải (lr × momentum):** "Đây là khảo sát learning rate và momentum trong 5 epoch. Cặp lr 0,5 và momentum 0,9 bị phân kỳ. Cặp lr 0,1 và momentum 0,9 cho validation tốt nhất trong lưới, 97,47%."
- **Cách chọn tham số:** "Nhóm chọn từng nhóm tham số một trên tập validation: kiến trúc, learning rate với momentum, batch size, dropout, weight decay. Tập test không dùng để chọn."

👉 "MLP là mô hình mạnh nhất. Nhưng trước khi so sánh, nhóm còn một mô hình thứ tư theo hướng khác hẳn: tổ hợp nhiều cây."

### Q&A cho slide 8–9

**Q1. Vì sao chọn 1 lớp ẩn 1024 mà không phải mạng sâu hơn?** Nhóm so sánh 5 kiến trúc trên validation: [64] 96,69%; [256] 97,44%; [1024] 97,56%; [256,128] 97,25%; [256×4] 96,76%. Kiến trúc [1024] cao nhất. Mạng sâu hơn không tốt hơn trong điều kiện huấn luyện ngắn này. Cái giá là 814.090 tham số và thời gian fit lớn hơn (khoảng 39 s so với 11 s của [256] trong lần khảo sát). Lưu ý: kết luận này áp dụng cho ngân sách epoch ngắn của khảo sát, mạng sâu có thể cần huấn luyện lâu hơn.

**Q2. "Tự cài đặt" MLP nghĩa là gì? Có dùng autograd không?** Không. Lan truyền xuôi, ngược, cập nhật SGD + momentum, dropout, weight decay và early stopping đều viết tay trên tensor PyTorch. PyTorch chỉ làm kho tensor và phép nhân ma trận. Nhóm đối chiếu với `MLPClassifier` của scikit-learn: chênh +0,12 điểm phần trăm trên test. Chênh lệch này nhỏ, nhưng hai bên khác solver và dropout nên không phải cùng thuật toán.

**Q3. Learning rate và momentum chọn như thế nào? Vì sao lr 0,1 mà không phải 0,5?** Nhóm thử lưới lr {0,005; 0,01; 0,05; 0,1; 0,5} × momentum {0; 0,5; 0,9}, mỗi cấu hình 5 epoch. lr 0,1 + momentum 0,9 (lr hiệu dụng khoảng 1,0) cho validation 97,47%. lr 0,5 + momentum 0,9 phân kỳ. Điểm cần thừa nhận: khảo sát chỉ 5 epoch nên ưu tiên cấu hình hội tụ nhanh, chưa chắc tối ưu nếu huấn luyện lâu hơn.

**Q4. Batch size 64 được chọn vì sao?** Khảo sát 16/64/256/1024 trong 5 epoch: validation 95,17% / 97,36% / 97,34% / 95,10%. Batch 16 chậm (12 s/epoch) và kém hơn; batch 1024 nhanh nhưng ít bước cập nhật hơn nên chưa hội tụ trong 5 epoch. 64 và 256 gần như ngang nhau về độ chính xác; nhóm chọn 64 vì cao hơn một chút và chi phí chấp nhận được. Chênh 0,02 pp nằm trong nhiễu, nên đây là lựa chọn thực dụng, không phải khác biệt có ý nghĩa thống kê.

**Q5. Dropout 0,2 dùng để làm gì? Có thật sự giúp không?** Dropout ngẫu nhiên tắt một phần nơ-ron khi train để giảm quá khớp. Trên validation: dropout 0 → 97,71%; **0,2 → 98,03%**; 0,5 → 97,53%. Gap train–val giảm từ 2,16 xuống 1,80 pp khi dropout 0,2. Dropout 0,5 quá mạnh với 20 epoch nên chưa kịp học đủ. Khi dự đoán, dropout được tắt.

**Q6. Weight decay bằng 0, vậy chống quá khớp bằng gì?** Nhóm thử weight decay {0; 1e-4; 1e-3}. Validation lần lượt 97,72% / 97,69% / 97,70%, không khác biệt đáng kể, nên giữ 0 cho đơn giản. Phần chống quá khớp chính là dropout và early stopping.

**Q7. Early stopping hoạt động thế nào? Có "nhìn" tập test không?** Theo dõi validation, patience = 5, tối đa 30 epoch. Khi dừng, khôi phục trọng số ở epoch tốt nhất (epoch 19), không dùng trọng số epoch 24. Tập test không tham gia. Khảo sát riêng cho thấy early stopping cùng cho validation 97,71% so với chạy đủ 30 epoch nhưng nhanh hơn (36 s so với 80 s), nên nó tiết kiệm thời gian chứ không đổi kết quả.

**Q8. Train 99,98% mà test 98,47%, có quá khớp không?** Có quá khớp nhẹ: gap 1,51 pp. Với 814 nghìn tham số trên 50 nghìn ảnh thì train gần tuyệt đối là bình thường. Điều quan trọng là validation và test vẫn cao và gần nhau (98,32% và 98,47%). Dropout và early stopping giúp giữ gap ở mức này.

**Q9. Vì sao MLP chậm nhất? 307 giây gồm những gì?** Khoảng 265,5 s là thời gian huấn luyện thuần; phần còn lại là đánh giá mỗi epoch trên validation. 24 epoch, khoảng 11 s/epoch. MLP chạy trên **CPU**, nên 814 nghìn tham số nhân với 50.000 mẫu mỗi epoch tốn thời gian. Dùng GPU sẽ nhanh hơn nhưng nhóm không đo, và thời gian trên Colab CPU dùng chung chỉ so sánh tương đối.

**Q10. Khởi tạo trọng số và seed thế nào? Chạy lại có ra 98,47% không?** Seed 42 cố định cho chia dữ liệu, khởi tạo và xáo trộn batch. Chạy lại cùng môi trường cho kết quả gần như giống hệt, nhưng khác phiên bản thư viện hoặc phần cứng có thể lệch nhỏ. Nhóm chỉ chạy một seed nên chưa có khoảng tin cậy; sai số lấy mẫu trên 10.000 ảnh test khoảng 0,1–0,3 pp.

**Q11. Nếu có thêm thời gian, cải thiện MLP thế nào?** Tìm kiếm tham số đồng thời thay vì từng nhóm, chạy nhiều seed, thử lịch giảm learning rate, tăng cường dữ liệu và CNN (đã nêu ở phần hướng tiếp theo).

---

## Slide 10 — Random Forest: tổ hợp nhiều cây ⏱ ~1′30″

👉 _Chuyển từ slide 9:_ "MLP mạnh nhưng chậm và khó giải thích. Mô hình thứ tư đi theo hướng khác: không dùng một mô hình lớn, mà gộp nhiều cây quyết định đơn giản."

🎤

- **What:** "Random Forest gồm 50 cây. Mỗi cây học trên một mẫu bootstrap, nghĩa là lấy mẫu có hoàn lại từ tập train. Dự đoán cuối là biểu quyết đa số."
- **Why:** "Một cây sâu dễ quá khớp và rất bất ổn. Trung bình nhiều cây khác nhau làm giảm phương sai."
- **When / Where:** "Dùng khi cần một baseline mạnh mà ít phải chỉnh tham số. Thường gặp ở dữ liệu dạng bảng như tài chính, y tế."
- **How:** "Cây sâu tối đa 15. Ở mỗi nút chỉ xét ngẫu nhiên 28 trong 784 đặc trưng, tức căn bậc hai của 784. Dự đoán dùng **vote cứng**."
- **Phần tự cài đặt:** "Nhóm tự viết phần bootstrap, quản lý tập cây và biểu quyết. **Cây cơ sở dùng `DecisionTreeClassifier` của scikit-learn**. Nhóm nói rõ điều này để không nhầm là tự viết cả thuật toán xây cây."
- **Input → Output:** "784 pixel vào, nhãn có nhiều phiếu nhất ra."
- **Tham số / Mạnh–yếu:** "50 cây, độ sâu 15, tổng 339.142 nút. Có độ quan trọng của từng pixel. Dự đoán chậm hơn (0,55 giây) và gap train–test 3,6 điểm phần trăm."

👉 "Vậy 50 cây có đủ không, và kết quả ra sao? Slide kế."

---

## Slide 11 — Random Forest: kết quả ⏱ ~1′30″

🎤

- **Hình trái (số cây):** "Khi tăng số cây từ 10 lên 30 rồi 50, validation tăng 94,05% → 95,72% → 95,94%, nhưng thời gian cũng tăng. Mức tăng chậm dần."
- **Hình phải (độ quan trọng pixel):** "Pixel quan trọng nhất tập trung ở vùng giữa ảnh, nơi nét chữ thay đổi nhiều giữa các lớp. Viền ảnh gần như không có thông tin."
- **Bảng:** "Train 99,67%, validation 95,94%, test **96,10%**, F1 96,07%. Gap train–test 3,57 điểm phần trăm, lớn nhất trong nhóm."
- **Điểm nhấn:** "Một cây đơn sâu 15 chỉ đạt 87,38% validation. Ghép 50 cây lên 95,94%. Đó là tác dụng của việc giảm phương sai."

👉 "Đến đây cả bốn mô hình đã có kết quả. Mời thầy xem bảng tổng hợp."

### Q&A cho slide 10–11

**Q12. Cây cơ sở dùng scikit-learn thì "tự cài đặt" ở chỗ nào?** Phần nhóm tự viết: bootstrap, huấn luyện từng cây trên mẫu của nó, lưu tập cây, và biểu quyết đa số. Phần thuật toán xây cây (chọn điểm tách, đệ quy) dùng scikit-learn. Nhóm nêu rõ điều này trong báo cáo và slide; theo ghi nhận của nhóm, hướng này đã được giảng viên đồng ý. **[Nhóm xác nhận lại trước khi nói câu này.]**

**Q13. Vì sao chọn 50 cây? Sao không 100 hay 500?** Nhóm khảo sát 10/30/50 cây: validation 94,05% / 95,72% / 95,94%. Tăng từ 30 lên 50 chỉ thêm 0,22 pp nhưng thời gian fit tăng khoảng 75% (19,6 s → 34,9 s). Nhóm dừng ở 50 để cân bằng thời gian và độ chính xác. Thừa nhận: chưa thử 100+ cây; xu hướng cho thấy có thể tăng nhẹ nhưng thời gian dự đoán cũng tăng.

**Q14. Độ sâu 15 và 28 đặc trưng mỗi nút chọn thế nào?** Hai giá trị này là cấu hình cố định theo quy ước (sqrt(784) = 28 là mặc định phổ biến). Khảo sát chỉ quét số cây, **không quét độ sâu**. Nhóm nói thẳng như vậy, và coi đây là một hạn chế: cây sâu 15 đã khớp train 99,67%, nên giảm độ sâu có thể giảm gap.

**Q15. Vì sao gap 3,57 pp lớn hơn MLP (1,51)?** Cây sâu gần như thuộc lòng tập train và mỗi cây trên mẫu bootstrap vẫn thấy khoảng 63% dữ liệu train. Biểu quyết giảm phương sai nhưng không loại bỏ hết quá khớp. MLP có dropout và early stopping nên gap nhỏ hơn.

**Q16. Vote cứng và vote mềm khác nhau thế nào? Vì sao chọn cứng?** Vote cứng: mỗi cây bỏ một phiếu cho nhãn dự đoán. Vote mềm: lấy trung bình xác suất. Nhóm dùng vote cứng cho đơn giản và đúng định nghĩa đa số trong đề. Vote mềm có thể nhỉnh hơn nhưng nhóm chưa thử.

**Q17. Độ quan trọng pixel tính ra sao, có tin được không?** Là độ giảm tạp chất (impurity) trung bình khi pixel được dùng để tách, cộng trên các cây. Cách này có thiên lệch với đặc trưng nhiều giá trị khác nhau, nên nhóm chỉ dùng để minh hoạ vùng quan trọng, không dùng để kết luận nhân quả.

**Q18. Vì sao dự đoán chậm hơn Softmax nhiều (0,55 s so với 0,036 s)?** Mỗi ảnh phải đi qua 50 cây, và cây sâu có nhiều nút (339.142 nút tổng). Softmax chỉ một phép nhân ma trận. Chênh lệch này là chi phí của mô hình phi tham số.

---

## Slide 12 — Kết quả tổng hợp trên tập test ⏱ ~1′30″

🎤

- "Đây là bảng gộp. Thứ tự độ chính xác: MLP 98,47%, Random Forest 96,10%, Softmax 92,22%, Naive Bayes 83,61%."
- "Số lỗi trên 10.000 ảnh test: 153, 390, 778 và 1.639. MLP sai ít hơn Naive Bayes hơn mười lần."
- "Cái giá: MLP huấn luyện lâu nhất, 307 giây. Naive Bayes chỉ 0,06 giây."
- "Cột gap là accuracy train trừ test. Random Forest có gap lớn nhất, 3,57 điểm phần trăm. Naive Bayes có gap âm, nghĩa là test cao hơn train một chút, vì mô hình quá đơn giản nên không quá khớp."
- "Thời gian đo trên Colab CPU dùng chung nên chỉ nên so sánh tương đối."

👉 "Vậy các mô hình sai ở đâu? Mời thầy xem ma trận nhầm lẫn."

### Q&A cho slide 12

**Q19. Nếu phải chọn một mô hình cho ứng dụng thực tế?** Phụ thuộc ràng buộc. Cần chính xác tối đa: MLP. Cần huấn luyện và dự đoán cực nhanh, tài nguyên thấp: Naive Bayes hoặc Softmax. Cần mô hình mạnh, ít chỉnh tham số, dễ nhìn độ quan trọng đặc trưng: Random Forest. Thời gian dự đoán của MLP (0,395 s trên 10.000 ảnh) vẫn rất nhỏ, nên chi phí chính của MLP nằm ở huấn luyện.

**Q20. Chênh giữa MLP và Random Forest (2,37 pp) có ý nghĩa thống kê không?** Nhóm chưa kiểm định. Sai số lấy mẫu trên 10.000 ảnh khoảng 0,1–0,3 pp, và chênh 2,37 pp lớn hơn nhiều, nên thứ tự này khá chắc. Chênh giữa các cặp gần nhau hơn (ví dụ đối chiếu scikit-learn ±0,1–0,2 pp) thì không nên diễn giải.

**Q21. Vì sao Naive Bayes có gap âm?** Train 82,43% thấp hơn test 83,61%. Mô hình có độ chệch cao (giả định độc lập pixel), nên không khớp được train; chênh 1,18 pp là dao động giữa hai tập, không phải dấu hiệu "học tốt hơn".

---

## Slide 13 — Mô hình nhầm ở đâu? ⏱ ~1′30″

🎤

- "Hàng ma trận nhầm lẫn cho bốn mô hình. Đường chéo càng đậm càng tốt."
- "Cặp nhầm nhiều nhất ở Naive Bayes, Softmax và Random Forest là **4 và 9**. Hai chữ này có hình dạng gần nhau, và nhóm đã thấy cặp này gần nhau ngay từ phần khảo sát dữ liệu."
- "Ở MLP, cặp nhiều nhất là **3 và 5** nhưng chỉ 13 lỗi. Ba cặp đầu của MLP là 13, 13 và 10 lỗi: lỗi phân tán, không có một cặp trội."
- "Chữ số khó nhất là **5**: recall thấp nhất ở Naive Bayes (65,8%), Softmax (86,1%) và MLP (97,2%)."

👉 "Cuối cùng, chi phí và độ tin cậy của các con số này."

### Q&A cho slide 13

**Q22. Vì sao 4–9 và 3–5 hay bị nhầm?** Hai chữ này chia sẻ nhiều nét. Ở Naive Bayes, 176 ảnh số 4 bị đoán là 9 vì mô hình chỉ cộng cường độ từng pixel, không thấy cấu trúc nét. Đây là giải thích dựa trên hình dạng và dữ liệu EDA, nhóm không kiểm chứng nhân quả riêng.

**Q23. Có cách nào giảm lỗi 4–9 không?** Đặc trưng giàu cấu trúc hơn (CNN, HOG), tăng cường dữ liệu, hoặc mô hình tổ hợp. Nhóm không thử trong đồ án này.

**Q24. Có xem ảnh bị đoán sai không?** Nhóm có ma trận nhầm lẫn và thống kê cặp lỗi trong `results/confusion_pairs.csv`. **[Nếu nhóm đã có ảnh mẫu bị sai, nói ở đây; nếu chưa, nhận là chưa làm.]**

---

## Slide 14 — Đánh đổi và đối chiếu scikit-learn ⏱ ~1′30″

🎤

- **Hình trái:** "Trục ngang là thời gian huấn luyện, trục dọc là accuracy. MLP ở góc trên nhưng xa nhất về thời gian; Random Forest nằm giữa."
- **Bảng phải:** "Nhóm so sánh mô hình tự cài đặt với bản scikit-learn trên cùng dữ liệu: Naive Bayes 0,00; Softmax −0,19; MLP +0,12; Random Forest −0,12 điểm phần trăm."
- "Chênh lệch nhỏ, cùng bậc sai số lấy mẫu (khoảng 0,12). Không nên đọc là mô hình nào 'thắng'. Hai bên cũng khác solver, dropout, cây cơ sở, nên không phải cùng một thuật toán. Mục đích là kiểm tra bản tự cài đặt không bị lỗi."
- "Về giải thích: Naive Bayes và Softmax đọc được theo từng pixel, Random Forest cho độ quan trọng pixel, MLP chính xác nhất nhưng khó giải thích."

### Q&A cho slide 14

**Q25. Đối chiếu scikit-learn để làm gì? Có dùng để chỉnh code không?** Để kiểm tra tính đúng của bản tự cài đặt, như kiểm tra độc lập. Kết quả khớp trong vòng 0,2 pp nghĩa là không có lỗi lớn. Nhóm không dùng scikit-learn để huấn luyện mô hình nộp.

**Q26. Vì sao Softmax tự cài đặt thấp hơn scikit-learn 0,19 pp?** Khác bộ giải: nhóm dùng mini-batch SGD 20 epoch, scikit-learn dùng bộ giải khác với tiêu chí dừng khác. Nhóm chưa phân tích sâu nguyên nhân; chênh nhỏ và nằm trong nhiễu.

**Q27. Nếu giảng viên chỉ cho một biểu đồ để quyết định, nhóm chọn gì?** Biểu đồ accuracy – thời gian: nó cho thấy đánh đổi chính. Naive Bayes nhanh nhất nhưng yếu nhất; MLP chính xác nhất nhưng đắt nhất; Random Forest ở giữa.

---

## Slide 15 — Kết luận ⏱ ~1′

🎤

- "Thứ tự cuối: MLP, Random Forest, Softmax, Naive Bayes. MLP đạt 98,47% nhưng huấn luyện lâu nhất."
- **Hạn chế:** "Một seed và một lần chia tập nên chưa có khoảng tin cậy. Siêu tham số chọn từng nhóm một trên lưới nhỏ, và các khảo sát lr–momentum chạy ngắn. Chỉ dùng MNIST trên pixel thô."
- **Hướng tiếp theo:** "Chạy nhiều seed, tìm kiếm tham số đồng thời, thử CNN và tăng cường dữ liệu."
- "Xin cảm ơn thầy và các bạn đã lắng nghe. Nhóm sẵn sàng trả lời câu hỏi."

### Q&A chung (kết luận / tái hiện / khai báo)

**Q28. Kết quả có tái hiện được không? Chạy mất bao lâu?** Có. Có notebook và README: Colab với ZIP mã nguồn, seed 42, 12 unit test đều qua. Thời gian chạy toàn bộ trên CPU: **[nhóm điền số giờ thực tế]**. Có cache nên chạy lại nhanh hơn, nhưng thời gian ghi trong bảng là thời gian lần fit gốc.

**Q29. Tập test dùng thế nào? Có rò rỉ không?** Chia 50.000 / 10.000 / 10.000 bằng hoán vị với seed 42. Siêu tham số và early stopping chỉ dựa trên validation; test chỉ dùng cho báo cáo cuối. Nhóm nhận rằng chia không phân tầng theo lớp (nhưng MNIST khá cân bằng).

**Q30. Vì sao chọn từng tham số một thay vì grid search?** Do ngân sách thời gian trên CPU: MLP mất vài phút mỗi lần. Hạn chế là bỏ sót tương tác giữa các tham số. Nhóm nêu rõ đây là hạn chế.

**Q31. AI được dùng như thế nào?** Nhóm có dùng AI để hỗ trợ giải thích, gợi ý cấu trúc, rà soát và biên tập; nhóm đã kiểm tra và chạy lại mã, và chịu trách nhiệm giải trình toàn bộ nội dung. **[Nhóm điều chỉnh đúng với thực tế.]** Phần tính toán cốt lõi của bốn mô hình tự cài đặt như đã nêu (riêng cây cơ sở dùng scikit-learn).

**Q32. Phân công trong nhóm?** Xem bảng đóng góp trong báo cáo. **[Mỗi bạn chuẩn bị nói ngắn phần mình phụ trách.]**

**Q33. Điều gì nhóm sẽ làm khác nếu làm lại?** Chạy nhiều seed để có khoảng tin cậy; quét cả độ sâu và số cây cho Random Forest; dùng ngân sách epoch dài hơn cho khảo sát lr–momentum; lưu tổng thời gian chạy và cấu hình phần cứng.

---

### Lưu ý nhanh cho người trình bày

1. Ba chỗ dễ bị hỏi vặn: (a) cây cơ sở scikit-learn, (b) khảo sát lr–momentum chỉ 5 epoch, (c) Random Forest không quét độ sâu. Nói thẳng, đừng né.
2. Không nói "tối ưu" hay "tốt nhất toàn cục". Nói "tốt nhất trong lưới đã thử, trên validation".
3. Gap = accuracy train − test. Khi nói về gap Naive Bayes âm, nhấn là chênh nhỏ giữa hai tập.
4. Các chỗ **[…]** cần nhóm điền hoặc xác nhận trước buổi bảo vệ.