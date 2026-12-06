
# Quy ước Chung

Note này chứa các công thức giải tích tổng quát, dùng lại cho mọi thị trường và công cụ tài chính. Các note khác tham chiếu mệnh đề bằng **tên in đậm** đúng như tiêu đề callout trong note này. Mệnh đề đặc thù của từng thị trường được viết trong note thị trường tương ứng.

> [!def] Quy ước Ký hiệu Thống nhất
> Các ký hiệu dưới đây được sử dụng thống nhất trong note **Lãi suất** và các kết quả giải tích liên quan. Khi áp dụng sang từng thị trường, ký hiệu đặc thù được quy định tại note tương ứng; các ký hiệu trùng chữ nhưng khác vai trò phải được hiểu theo ngữ cảnh.
>
> $$
> \begin{array}{|l|l|}
> \hline
> \textbf{Đại lượng} & \textbf{Ký hiệu} \\
> \hline
> \text{Hàm số lượng, hàm tích lũy} & \mathcal{A}(t),\ a(t) \\
> \hline
> \text{Vốn gốc ban đầu, thị giá} & P_0,\ P \\
> \hline
> \text{Hàm chiết khấu, thừa số chiết khấu một kỳ} & v(t),\ v = \frac{1}{1+i} \\
> \hline
> \text{Lãi suất hiệu dụng năm (mỗi kỳ, kỳ thứ } n \text{)} & i\ (i_n) \\
> \hline
> \text{Lãi suất danh nghĩa ghép } m \text{ lần mỗi năm} & i^{(m)}\ (\text{trong công thức } m \text{ kỳ viết } i) \\
> \hline
> \text{Lực lãi suất} & \delta,\ \delta_t \\
> \hline
> \text{Lãi suất chiết khấu} & d\ (y_d \text{ khi niêm yết theo quy ước thị trường}) \\
> \hline
> \text{Lãi suất giao ngay, lãi suất kỳ hạn} & s_t,\ f_{t_1,t_2}\ (f \text{ khi lãi đơn ngắn hạn}) \\
> \hline
> \text{Dòng tiền tại thời điểm } t & CF_t \\
> \hline
> \text{Dòng tiền định kỳ tính theo năm (mỗi kỳ là } A/m \text{)} & A \equiv C \\
> \hline
> \text{Khoản chi tổng quát mỗi kỳ của niên kim} & R \\
> \hline
> \text{Tỷ lệ coupon, mệnh giá, hoàn vốn đáo hạn} & r\ (c),\ F,\ K \\
> \hline
> \text{Số kỳ (năm), số kỳ mỗi năm} & n,\ m \\
> \hline
> \text{Số ngày còn lại của công cụ ngắn hạn} & D\ (\text{một số dạng bài ghi } n) \\
> \hline
> \text{Hiện giá, giá trị tương lai của niên kim} & a_{\overline{n}|i},\ S_{\overline{n}|i} \\
> \hline
> \text{Lạm phát (kỳ vọng), thuế suất biên, lãi suất thực} & \pi\ (\pi^e),\ \tau,\ i_r \\
> \hline
> \text{Giá trị thị trường, thời lượng, độ lồi} & V,\ DUR\ (DUR^*),\ CX \\
> \hline
> \end{array}
> $$

# I. Giải tích Tích lũy và Cơ chế Lãi suất

Giá trị thời gian của tiền phản ánh nguyên lý một đơn vị giá trị trong hiện tại luôn lớn hơn chính nó trong tương lai do chi phí cơ hội của vốn, tác động bào mòn của lạm phát và rủi ro thanh khoản. Mối liên hệ cốt lõi là dòng tiền phát sinh tại thời điểm càng xa thì giá trị chiết khấu quy đổi về hiện tại càng nhỏ.

## I.1 Quy ước Đếm ngày

> [!def] Quy ước Đếm ngày (Day Count)
> Thị trường sử dụng các quy tắc tính ngày để xác định phân số thời gian $t = \frac{\text{Số ngày tính lãi}}{\text{Số ngày quy ước của năm chuẩn}}$:
> 1. **Actual/Actual:** Chia số ngày lịch thực tế cho số ngày thực tế của năm.
> 2. **30/360:** Giả định mỗi tháng có 30 ngày và một năm có 360 ngày.
> 3. **Actual/360:** Chia số ngày lịch thực tế cho cơ sở năm quy ước 360 ngày.
> 4. **Actual/365:** Chia số ngày lịch thực tế cho cơ sở năm quy ước 365 ngày.
> 
> Mỗi mức lãi suất niêm yết đi kèm cơ sở ngày riêng của nó. Khi chuyển đổi giữa hai cách niêm yết phải đổi $t$ tương ứng (xem **Quan hệ Lãi suất Chiết khấu và Lãi suất Đầu tư**).

## I.2 Hàm tích lũy và Lãi suất thực tế

> [!def] Hàm số lượng và Hàm tích lũy
> Cho khoản vốn gốc ban đầu $P_0 > 0$ đầu tư tại thời điểm $t = 0$. Hàm số lượng $\mathcal{A}(t)$ xác định tổng giá trị thị trường của khoản đầu tư tích lũy đến thời điểm $t \ge 0$, thỏa mãn điều kiện biên $\mathcal{A}(0) = P_0$.
> 
> Hàm tích lũy $a(t)$ ghi nhận giá trị tích lũy tại thời điểm $t \ge 0$ của đúng một đơn vị tiền tệ được đầu tư tại gốc thời gian $t = 0$. Quan hệ đại số được định nghĩa bởi:
> 
> $$
> a(t) = \frac{\mathcal{A}(t)}{\mathcal{A}(0)} = \frac{\mathcal{A}(t)}{P_0}
> $$
> 
> Các tính chất giải tích cơ bản của $a(t)$:
> 1. Chuẩn hóa tại gốc tọa độ: $a(0) = 1$.
> 2. Tính đơn điệu: $a(t)$ không giảm theo thời gian $t \ge 0$ trong môi trường lãi suất không âm.
> 3. Tính liên tục: $a(t)$ liên tục trên khoảng $[0, \infty)$ nếu quá trình tích lũy diễn ra liên tục.

> [!def] Lãi suất thực tế
> Lãi suất thực tế của kỳ thứ $n$, ký hiệu là $i_n$, là tỷ số giữa lượng giá trị thặng dư thu được trong kỳ thứ $n$ trên tổng giá trị tích lũy hiện diện ở đầu kỳ đó (thời điểm $n-1$):
> 
> $$
> i_n = \frac{\mathcal{A}(n) - \mathcal{A}(n-1)}{\mathcal{A}(n-1)} = \frac{a(n) - a(n-1)}{a(n-1)}
> $$

## I.3 Lãi suất đơn và Lãi suất kép

> [!thm] Đặc tính của Lãi suất đơn và Lãi suất kép
> Dưới **Cơ chế lãi suất đơn** (tích lũy tuyến tính) $a(t) = 1 + it$ với $i > 0$, lãi suất thực tế $i_n$ giảm nghiêm ngặt theo chỉ số kỳ hạn $n$ và hội tụ về 0 khi thời gian tiến ra vô cùng:
> 
> $$
> i_n = \frac{i}{1 + i(n-1)}, \quad \lim_{n \to \infty} i_n = 0
> $$
> 
> Ngược lại, dưới **Cơ chế lãi suất kép** (tích lũy hàm mũ) $a(t) = (1+i)^t$, lãi suất thực tế $i_n$ luôn là một hằng số bất biến đối với mọi kỳ hạn $n \ge 1$:
> 
> $$
> i_n = i
> $$

> [!prf]
> 1. Đối với cơ chế lãi suất đơn $a(t) = 1 + it$:
> 
> $$
> i_n = \frac{a(n) - a(n-1)}{a(n-1)} = \frac{(1 + in) - (1 + i(n-1))}{1 + i(n-1)} = \frac{i}{1 + i(n-1)}
> $$
> 
> Vì $i > 0$, mẫu số $1 + i(n-1)$ tăng nghiêm ngặt theo $n$, suy ra $\lim_{n \to \infty} i_n = 0$.
> 
> 2. Đối với cơ chế lãi suất kép $a(t) = (1+i)^t$:
> 
> $$
> i_n = \frac{(1+i)^n - (1+i)^{n-1}}{(1+i)^{n-1}} = \frac{(1+i)^{n-1} [ (1+i) - 1 ]}{(1+i)^{n-1}} = i
> $$
> 
> Sức sinh lời tương đối của cơ chế lãi kép hoàn toàn không suy giảm theo thời gian.

> [!thm] Tương quan thứ tự giữa quỹ đạo tích lũy đơn và kép
> Với mọi mức lãi suất $i > 0$ và thời gian $t \ge 0$, tương quan thứ tự giữa $a_{\text{kép}}(t) = (1+i)^t$ và $a_{\text{đơn}}(t) = 1 + it$ thỏa mãn:
> 1. $(1+i)^t < 1+it$ khi $0 < t < 1$.
> 2. $(1+i)^t = 1+it$ khi $t = 0$ hoặc $t = 1$.
> 3. $(1+i)^t > 1+it$ khi $t > 1$.

> [!prf]
> Xét hàm hiệu số $g(t) = (1+i)^t - (1+it)$ trên $[0, \infty)$ với $i > 0$. Ta có $g(0) = g(1) = 0$.
> 
> Đạo hàm cấp hai của hàm mũ:
> 
> $$
> \frac{d^2}{dt^2}(1+i)^t = [\ln(1+i)]^2 (1+i)^t > 0 \quad \forall t \ge 0
> $$
> 
> Hàm $(1+i)^t$ lồi nghiêm ngặt trên $[0, \infty)$. Do đó đường thẳng cát tuyến $y = 1+it$ nối hai điểm $(0, 1)$ và $(1, 1+i)$ nằm phía trên đồ thị hàm mũ trên khoảng $(0, 1)$ và nằm phía dưới đồ thị hàm mũ khi $t > 1$. Suy ra $(1+i)^t < 1+it$ với $t \in (0, 1)$ và $(1+i)^t > 1+it$ với $t > 1$.

## I.4 Tần suất ghép lãi và Lực lãi suất

> [!thm] Tần suất ghép lãi định kỳ và Giới hạn ghép lãi liên tục
> Gọi $i^{(m)}$ là lãi suất danh nghĩa hàng năm ghép lãi $m$ lần trong một năm ($m \in \mathbb{N}^*$). Lãi suất thực tế của mỗi kỳ phân kỳ là $\frac{i^{(m)}}{m}$.
> 
> 1. Quan hệ tương đương với lãi suất hiệu dụng năm $i$:
> 
> $$
> 1 + i = \left( 1 + \frac{i^{(m)}}{m} \right)^m \iff i^{(m)} = m\left[ (1+i)^{1/m} - 1 \right]
> $$
> 
> 2. Hàm tích lũy tương ứng cho thời gian $t$ năm (với tổng số kỳ ghép lãi là $m \cdot t$):
> 
> $$
> a_m(t) = \left( 1 + \frac{i^{(m)}}{m} \right)^{m \cdot t} = (1 + i)^t
> $$
> 
> 3. Giữ cố định lãi suất hiệu dụng $i$: lãi suất danh nghĩa $i^{(m)}$ giảm theo $m$ và hội tụ về lực lãi suất bất biến (Continuous compounding):
> 
> $$
> \lim_{m \to \infty} i^{(m)} = \delta = \ln(1+i), \qquad a(t) = e^{\delta t}
> $$
> 
> 4. Giữ cố định lãi suất danh nghĩa $\rho$ ghép $m$ lần: giá trị tích lũy tăng theo $m$ và hội tụ về:
> 
> $$
> \lim_{m \to \infty} \left( 1 + \frac{\rho}{m} \right)^{m \cdot t} = e^{\rho t}
> $$

> [!prf]
> 1. Ý 1 và 2 suy trực tiếp từ định nghĩa lãi suất thực tế mỗi kỳ $\frac{i^{(m)}}{m}$ và tính liên tục của $m$ kỳ ghép lãi.
> 
> 2. Chứng minh ý 3. Xét hàm $\varphi(x) = (1+i)^x$, lồi nghiêm ngặt trên $\mathbb{R}$ và $\varphi(0) = 1$. Ta có:
> 
> $$
> i^{(m)} = \frac{\varphi(1/m) - \varphi(0)}{1/m}
> $$
> 
> Đây là hệ số góc của cát tuyến qua điểm $(0, 1)$. Với hàm lồi, hệ số góc này tăng theo $x = 1/m$, nên $i^{(m)}$ giảm theo $m$. Giới hạn khi $x \to 0^+$ là đạo hàm tại gốc:
> 
> $$
> \lim_{m \to \infty} i^{(m)} = \varphi'(0) = \ln(1+i) = \delta
> $$
> 
> Khi đó $1 + i = e^{\delta}$ và $a(t) = (1+i)^t = e^{\delta t}$.
> 
> 3. Chứng minh ý 4. Lấy logarit của biểu thức:
> 
> $$
> \ln \left( 1 + \frac{\rho}{m} \right)^{m t} = t \cdot \frac{\ln(1 + \rho x) - \ln 1}{x} \Bigg|_{x = 1/m}
> $$
> 
> Hàm $\ln(1 + \rho x)$ lõm nên thương sai phân giảm theo $x$, tức tăng theo $m$. Giới hạn khi $x \to 0^+$ là đạo hàm tại gốc, bằng $\rho$. Suy ra giá trị tích lũy tăng theo $m$ và hội tụ về $e^{\rho t}$.

> [!thm] Định lý khôi phục hàm tích lũy từ lực lãi suất
> Cho hàm lực lãi suất $\delta_t$ khả tích trên đoạn $[0, t]$, hàm tích lũy tổng quát $a(t)$ được khôi phục duy nhất bởi công thức hàm mũ tích phân:
> 
> $$
> a(t) = \exp\left(\int_0^t \delta_r \, dr\right)
> $$
> 
> Trường hợp lực lãi suất là hằng số $\delta_t = \delta$, ta có $a(t) = e^{\delta t} = (1+i)^t \iff \delta = \ln(1+i)$.

> [!prf]
> Từ định nghĩa giải tích của lực lãi suất:
> 
> $$
> \delta_r = \frac{a'(r)}{a(r)} = \frac{d}{dr}\ln a(r)
> $$
> 
> Lấy tích phân định hướng hai vế từ $0$ đến $t$:
> 
> $$
> \int_0^t \delta_r \, dr = \int_0^t \frac{d}{dr}\ln a(r) \, dr = \ln a(t) - \ln a(0)
> $$
> 
> Vì $a(0) = 1$ nên $\ln a(0) = 0$. Áp dụng hàm số mũ cơ số tự nhiên $e$ cho hai vế, thu được:
> 
> $$
> a(t) = \exp\left(\int_0^t \delta_r \, dr\right)
> $$

## I.5 Hàm chiết khấu và Lãi suất chiết khấu

> [!def] Hàm chiết khấu (Discount Function)
> Hàm chiết khấu $v(t)$ là giá trị hiện tại của đúng một đơn vị tiền tệ được thanh toán tại thời điểm $t \ge 0$:
> 
> $$
> v(t) = \frac{1}{a(t)} = \exp\left(-\int_0^t \delta_r \, dr\right)
> $$
> 
> Tính chất: $v(0) = 1$, và $v(t)$ không tăng theo $t$ trong môi trường lãi suất không âm. Trường hợp lãi kép với lãi suất hiệu dụng $i$: $v(t) = (1+i)^{-t}$, và thừa số chiết khấu một kỳ là $v = \frac{1}{1+i}$.
> 
> Hàm chiết khấu là xương sống thống nhất của toàn bộ note: lãi suất phẳng, lãi suất giao ngay $s_t$ và lãi suất kỳ hạn $f_{t_1,t_2}$ đều là các cách biểu diễn khác nhau của $v(t)$ (xem **Lãi suất Giao ngay và Lãi suất Kỳ hạn**).

> [!def] Lãi suất Chiết khấu (Rate of Discount)
> Xét một khoản thanh toán tương lai $F$ tại thời điểm cách hiện tại $t$ năm, có giá hiện tại $P$. Lãi suất chiết khấu $d$ đo phần giá trị bị khấu trừ **trên giá trị tương lai** $F$, còn lãi suất đầu tư $i$ đo phần lợi nhuận **trên vốn bỏ ra** $P$:
> 
> $$
> d = \frac{F - P}{F \cdot t_d}, \qquad i = \frac{F - P}{P \cdot t_i}
> $$
> 
> trong đó $t_d = D / B_d$ và $t_i = D / B_i$ là phân số thời gian theo cơ sở ngày $B_d$, $B_i$ của từng cách niêm yết (xem **Quy ước Đếm ngày (Day Count)**).

> [!thm] Quan hệ Lãi suất Chiết khấu và Lãi suất Đầu tư
> Với $d$ và $i$ xác định như trên, ta có:
> 
> 1. Giá hiện tại theo lãi suất chiết khấu: $P = F \left( 1 - d \cdot t_d \right)$.
> 
> 2. Chuyển đổi giữa hai hệ lãi suất:
> 
> $$
> i = \frac{t_d}{t_i} \cdot \frac{d}{1 - d \cdot t_d}, \qquad d = \frac{t_i}{t_d} \cdot \frac{i}{1 + i \cdot t_i}
> $$
> 
> 3. Cùng cơ sở ngày ($t_d = t_i = t$): $i = \frac{d}{1 - d t}$ và $d = \frac{i}{1 + i t}$; do đó $i > d$ với mọi $d > 0$.
> 
> 4. Một kỳ lãi kép ($t = 1$): $d = \frac{i}{1+i} = i \cdot v$ và $v = 1 - d$.
> 
> 5. Quy ước thị trường tiền tệ ($B_d = 360$, $B_i = 365$, $D$ ngày):
> 
> $$
> i = \frac{365 \cdot d}{360 - d \cdot D}
> $$

> [!prf]
> Từ định nghĩa của $d$: $F - P = F \cdot d \cdot t_d$, suy ra $P = F(1 - d \cdot t_d)$. Thế vào định nghĩa của $i$:
> 
> $$
> i = \frac{F \cdot d \cdot t_d}{F (1 - d \cdot t_d) \cdot t_i} = \frac{t_d}{t_i} \cdot \frac{d}{1 - d \cdot t_d}
> $$
> 
> Ngược lại, từ định nghĩa của $i$: $P = \frac{F}{1 + i \cdot t_i}$, do đó:
> 
> $$
> d = \frac{1}{t_d} \left( 1 - \frac{1}{1 + i \cdot t_i} \right) = \frac{t_i}{t_d} \cdot \frac{i}{1 + i \cdot t_i}
> $$
> 
> Ý 3 là trường hợp $t_d = t_i$. Ý 4: với $t = 1$, $d = \frac{i}{1+i}$ và $v = \frac{1}{1+i}$ nên $1 - d = \frac{1}{1+i} = v$. Ý 5: thay $t_d = \frac{D}{360}$, $t_i = \frac{D}{365}$, ta có $\frac{t_d}{t_i} = \frac{365}{360}$ và $d \cdot t_d = \frac{dD}{360}$:
> 
> $$
> i = \frac{365}{360} \cdot \frac{d}{1 - \frac{dD}{360}} = \frac{365 \cdot d}{360 - d \cdot D}
> $$

# II. Mô hình Dòng tiền Cốt lõi và Định giá Trạng thái tĩnh

Mọi cấu trúc tài chính quy chuẩn đều có thể được mô hình hóa thành tổ hợp của một dòng tiền đều định kỳ $A$ và một dòng tiền đơn cuối kỳ $K$.

## II.1 Mô hình Dòng tiền Cốt lõi

> [!def] Mô hình Dòng tiền Cốt lõi
> Giá trị của một tài sản tài chính tại thời điểm hiện tại bằng tổng hiện giá của toàn bộ dòng tiền tương lai mà tài sản đó sinh ra, mỗi dòng tiền được chiết khấu theo chi phí cơ hội của vốn. Với dòng tiền $CF_t$ phát sinh tại các thời điểm $t$ và **Hàm chiết khấu** $v(t)$:
> 
> $$
> P = \sum_t CF_t \cdot v(t)
> $$
> 
> Khi lãi suất chiết khấu phẳng $i$: $P = \sum_{t=1}^n \frac{CF_t}{(1+i)^t}$. Mọi cấu trúc quy chuẩn là tổ hợp của dòng tiền đều $A$ và khoản đơn $K$ tại đáo hạn: $CF_t = A$ với $t < n$ và $CF_n = A + K$. Khi $n \to \infty$, mô hình mô tả các tài sản vô hạn (Consol, cổ phiếu).

## II.2 Niên kim

> [!def] Giá trị hiện tại và Giá trị tương lai của Niên kim
> Cho chuỗi $n$ khoản thanh toán bằng nhau, mỗi khoản trị giá $R$, với tỷ suất lãi suất mỗi kỳ là $i > 0$. Khi dòng tiền năm $A$ được chia thành $m$ kỳ thì $R = A/m$.
> 
> 1. **Hiện giá niên kim thông thường** (thanh toán cuối kỳ):
> 
> $$
> a_{\overline{n}|i} = \sum_{t=1}^n (1+i)^{-t} = \frac{1 - (1+i)^{-n}}{i}
> $$
> 
> 2. **Giá trị tương lai niên kim thông thường** (tích lũy đến thời điểm $n$):
> 
> $$
> S_{\overline{n}|i} = \sum_{t=0}^{n-1} (1+i)^t = a_{\overline{n}|i} \cdot (1+i)^n = \frac{(1+i)^n - 1}{i}
> $$
> 
> Chuỗi khoản chi $R$ có hiện giá $R \cdot a_{\overline{n}|i}$ và giá trị tương lai $R \cdot S_{\overline{n}|i}$.
> 
> 3. **Dạng niên kim đầu kỳ (Annuity-due):** Khi các khoản thanh toán phát sinh tại đầu mỗi chu kỳ, hiện giá và tương lai giá được khuếch đại bởi hệ số tích lũy một kỳ:
> 
> $$
> \ddot{a}_{\overline{n}|i} = (1+i) \cdot a_{\overline{n}|i}, \quad \ddot{S}_{\overline{n}|i} = (1+i) \cdot S_{\overline{n}|i}
> $$

## II.3 Phương trình Hiện giá Tổng quát và các Dạng Suy biến

> [!thm] Phương trình Hiện giá Tổng quát (Cấu trúc Hữu hạn)
> Đối với cấu trúc tài chính gồm dòng tiền định kỳ $A$ (tính theo năm, được phân bổ đều $m$ lần trong năm, mỗi kỳ $A/m$) và một khoản thanh toán đơn $K$ tại điểm đáo hạn sau $n$ năm. Tổng số kỳ thanh toán là $m \cdot n$, lãi suất chiết khấu hiệu dụng mỗi kỳ phân kỳ là $\frac{i}{m}$ (ở đây $i \equiv i^{(m)}$ là lãi suất danh nghĩa năm).
> 
> 1. Phương trình Hiện giá Tổng quát ($PV$):
> 
> $$
> PV = \frac{A}{m} \cdot a_{\overline{m \cdot n}|i/m} + K \cdot \left(1+\frac{i}{m}\right)^{-m \cdot n} = \frac{A}{m} \cdot \left[ \frac{1 - \left(1+\frac{i}{m}\right)^{-m \cdot n}}{\frac{i}{m}} \right] + K \cdot \left(1+\frac{i}{m}\right)^{-m \cdot n}
> $$
> 
> 2. Phương trình Tương lai Tổng quát ($FV$):
> 
> $$
> FV = PV \cdot \left(1+\frac{i}{m}\right)^{m \cdot n} = \frac{A}{m} \cdot \left[ \frac{\left(1+\frac{i}{m}\right)^{m \cdot n} - 1}{\frac{i}{m}} \right] + K
> $$
> 
> 3. Các dạng suy biến cơ bản:
> - **Cấu trúc chiết khấu thuần túy (Zero-coupon):** Khi $A = 0$, hiện giá chỉ còn lại khoản đáo hạn:
> 
> $$
> PV = K \cdot \left(1+\frac{i}{m}\right)^{-m \cdot n}
> $$
> 
> - **Cấu trúc hoàn trả dần (Niên kim thuần túy):** Khi $K = 0$:
> 
> $$
> PV = \frac{A}{m} \cdot a_{\overline{m \cdot n}|i/m}
> $$

> [!prf]
> Xét phương trình Hiện giá tổng quát với trường hợp cơ sở $m=1$:
> 
> $$
> PV = \sum_{t=1}^n \frac{A}{(1+i)^t} + \frac{K}{(1+i)^n}
> $$
> 
> Đặt $v = \frac{1}{1+i}$. Chuỗi niên kim là tổng cấp số nhân với số hạng đầu $u_1 = v$, công bội $q = v$:
> 
> $$
> \sum_{t=1}^n v^t = v \cdot \frac{1 - v^n}{1 - v} = \frac{1}{1+i} \cdot \frac{1 - (1+i)^{-n}}{\frac{i}{1+i}} = \frac{1 - (1+i)^{-n}}{i} = a_{\overline{n}|i}
> $$
> 
> Nhân toàn bộ biểu thức Hiện giá với $(1+i)^n$, ta thu được phương trình Tương lai $FV$. Khi phân kỳ $m$ lần trong năm, ta thay $A$ bằng $A/m$, $n$ bằng $m \cdot n$ và $i$ bằng $i/m$.

> [!prp] Định giá Trái phiếu qua Tỷ số Lãi suất Định kỳ ($r/i$)
> Xét trái phiếu mệnh giá $F$, kỳ hạn $n$ kỳ, coupon mỗi kỳ $F \cdot r$ và hoàn vốn $F$. Với lãi suất chiết khấu mỗi kỳ $i$, phương trình hiện giá tổng quát có thể biến đổi thành:
> 
> $$
> PV = F \cdot \left(\frac{r}{i}\right) \cdot [1 - (1+i)^{-n}] + F(1+i)^{-n} = F \cdot \left\{ 1 + \left( \frac{r}{i} - 1 \right) \left[ 1 - (1+i)^{-n} \right] \right\}
> $$
> 
> Phân định trạng thái: Par Bond ($r=i$, $PV = F$), Premium Bond ($r>i$, $PV > F$), Discount Bond ($r<i$, $PV < F$).

> [!prf]
> Áp dụng **Phương trình Hiện giá Tổng quát** với $m = 1$, $A = F \cdot r$, $K = F$:
> 
> $$
> PV = F r \cdot \frac{1 - v^n}{i} + F v^n = F \left[ \frac{r}{i}(1 - v^n) + 1 - (1 - v^n) \right] = F \left\{ 1 + \left( \frac{r}{i} - 1 \right) (1 - v^n) \right\}
> $$
> 
> Vì $1 - v^n > 0$ với $i > 0$, dấu của $PV - F$ trùng với dấu của $\frac{r}{i} - 1$, suy ra phân định trạng thái Par, Premium, Discount.

> [!prp] Quan hệ Chuyển đổi giữa Trái phiếu Vĩnh viễn (Consol) và Niên kim Hữu hạn
> Trái phiếu vĩnh viễn chi trả dòng tiền cố định $A$ có hiện giá cân bằng $PV_{\text{consol}} = \frac{A}{i}$ (xem **Điều kiện Triệt tiêu Bong bóng và Cấu trúc dòng tiền vô hạn**).
> Hiện giá của một niên kim hữu hạn $n$ kỳ cùng mức chi trả $A$ được khôi phục trực tiếp qua:
> 
> $$
> PV_{\text{annuity}} = PV_{\text{consol}} \cdot \left[ 1 - (1+i)^{-n} \right]
> $$
> 
> Ngược lại: $PV_{\text{consol}} = \frac{PV_{\text{annuity}}}{1 - (1+i)^{-n}}$.

> [!prf]
> Theo **Hiện giá niên kim thông thường**:
> 
> $$
> PV_{\text{annuity}} = A \cdot \frac{1 - (1+i)^{-n}}{i} = \frac{A}{i} \cdot \left[ 1 - (1+i)^{-n} \right] = PV_{\text{consol}} \cdot \left[ 1 - (1+i)^{-n} \right]
> $$
> 
> Ý nghĩa: trái phiếu vĩnh viễn bằng niên kim $n$ kỳ cộng với trái phiếu vĩnh viễn bắt đầu sau $n$ kỳ, tức $\frac{A}{i} = A \cdot a_{\overline{n}|i} + (1+i)^{-n} \cdot \frac{A}{i}$.

## II.4 Dòng tiền Vô hạn và Điều kiện Triệt tiêu Bong bóng

> [!thm] Điều kiện Triệt tiêu Bong bóng và Cấu trúc dòng tiền vô hạn
> Khi thời gian tiến ra vô cực ($n \to \infty$), hiện giá của một chuỗi dòng tiền vô hạn chỉ hội tụ nếu giá trị tương lai của tài sản (khối lượng đáo hạn $K_n$) tăng trưởng với tốc độ thấp hơn lãi suất chiết khấu (Transversality Condition / No-Bubble Condition).
> 
> Giả sử khoản thanh toán cuối kỳ $K_n > 0$ biến thiên theo thời gian với tốc độ tăng trưởng biên là $g_K = \lim_{n \to \infty} \frac{K_n}{K_{n-1}} - 1$. Nếu $g_K < i$, thì hiện giá của điểm cuối tiệm cận về 0:
> 
> $$
> \lim_{n \to \infty} \frac{K_n}{(1+i)^n} = 0
> $$
> 
> **Hệ quả: Cấu trúc dòng tiền vô hạn (Trái phiếu vĩnh viễn - Consol)**
> Với dòng tiền $A$ cố định ($g = 0 < i$) và khoản đáo hạn triệt tiêu, hiện giá hội tụ về:
> 
> $$
> PV_{\text{consol}} = \lim_{n \to \infty} A \cdot \left[ \frac{1 - (1+i)^{-n}}{i} \right] = \frac{A}{i}
> $$

> [!prf]
> Chọn $\varepsilon > 0$ sao cho $q = \frac{1 + g_K + \varepsilon}{1 + i} < 1$ (khả thi vì $g_K < i$). Theo định nghĩa giới hạn của tỷ số, tồn tại $N$ để $\frac{K_n}{K_{n-1}} \le 1 + g_K + \varepsilon$ với mọi $n > N$. Quy nạp:
> 
> $$
> 0 < \frac{K_n}{(1+i)^n} \le \frac{K_N}{(1+i)^N} \cdot q^{\,n-N} \xrightarrow[n \to \infty]{} 0
> $$
> 
> Với Consol, $(1+i)^{-n} \to 0$ khi $i > 0$, nên $a_{\overline{n}|i} \to \frac{1}{i}$ và $PV_{\text{consol}} = \frac{A}{i}$.

## II.5 Dòng tiền Tăng trưởng Hình học

> [!thm] Mô hình Dòng tiền Tăng trưởng Hình học kết hợp Hoàn vốn Đáo hạn
> Nếu dòng tiền không cố định mà tăng trưởng với tốc độ không đổi $g$ mỗi chu kỳ ($CF_t = A_1(1+g)^{t-1}$) và đáo hạn nhận khoản hoàn vốn $K_n$ tại kỳ $n$, với $i \ne g$:
> 
> 1. Hiện giá chuỗi hữu hạn $n$ kỳ:
> 
> $$
> PV = \sum_{t=1}^n \frac{A_1(1+g)^{t-1}}{(1+i)^t} + \frac{K_n}{(1+i)^n} = \frac{A_1}{i - g} \left[ 1 - \left(\frac{1+g}{1+i}\right)^n \right] + K_n(1+i)^{-n}
> $$
> 
> 2. Giới hạn chuỗi vô hạn ($n \to \infty$) khi áp dụng **Điều kiện Triệt tiêu Bong bóng** ($i > g$):
> 
> $$
> PV = \lim_{n \to \infty} \left\{ \frac{A_1}{i - g} \left[ 1 - \left(\frac{1+g}{1+i}\right)^n \right] + \frac{K_n}{(1+i)^n} \right\} = \frac{A_1}{i - g}
> $$

> [!prf]
> Xét riêng thành phần hiện giá chuỗi dòng tiền tăng trưởng:
> 
> $$
> PV_{\text{grad}} = \sum_{t=1}^n \frac{A_1(1+g)^{t-1}}{(1+i)^t} = \frac{A_1}{1+g} \sum_{t=1}^n \left( \frac{1+g}{1+i} \right)^t
> $$
> 
> Đặt công bội $q = \frac{1+g}{1+i}$. Tổng cấp số nhân $n$ số hạng:
> 
> $$
> \sum_{t=1}^n q^t = q \cdot \frac{1 - q^n}{1 - q}
> $$
> 
> Tính toán mẫu số $1 - q$:
> 
> $$
> 1 - q = 1 - \frac{1+g}{1+i} = \frac{(1+i) - (1+g)}{1+i} = \frac{i - g}{1+i}
> $$
> 
> Thay ngược vào biểu thức hiện giá dòng tiền tăng trưởng:
> 
> $$
> PV_{\text{grad}} = \frac{A_1}{1+g} \cdot \frac{1+g}{1+i} \cdot \frac{1 - q^n}{\frac{i - g}{1+i}} = \frac{A_1}{i - g} \left[ 1 - \left( \frac{1+g}{1+i} \right)^n \right]
> $$
> 
> Cộng thêm hiện giá của khoản hoàn vốn cuối kỳ $K_n(1+i)^{-n}$, ta thu được công thức nghiệm đóng hữu hạn. Khi $i > g$, ta có $0 < q < 1$, do đó khi $n \to \infty$ thì $q^n \to 0$. Đồng thời theo điều kiện không bong bóng, số hạng $K_n(1+i)^{-n} \to 0$. Chuỗi hội tụ về $\frac{A_1}{i - g}$.

# III. Hệ thống Thước đo Lợi suất và Phương pháp Số

## III.1 Các Thước đo Lợi suất

> [!def] Hệ thống Khái niệm Thước đo Lợi suất
> 1. **Tỷ lệ lãi danh nghĩa cố định định kỳ ($r$ hoặc $c$):** Tỷ lệ phần trăm tính trên quy mô vốn danh nghĩa $F$ để tạo ra dòng tiền định kỳ $A = F \cdot r$.
> 
> 2. **Lợi suất hiện hành ($i_c$ - Current Yield):** Tỷ số giữa dòng tiền định kỳ hàng năm $A$ trên thị giá hiện tại $P$ của tài sản:
> 
> $$
> i_c = \frac{A}{P}
> $$
> 
> Thước đo này phản ánh hiệu suất thu nhập dòng tiền trên thị giá nhưng bỏ qua phần chênh lệch vốn giữa giá trị thanh toán cuối kỳ và giá mua hiện tại.
> 
> 3. **Lợi suất đến hạn ($i$ hoặc $YTM$ - Yield to Maturity):** Nghiệm lãi suất chiết khấu duy nhất làm cân bằng giá trị thị trường hiện hành $P$ của tài sản với tổng giá trị hiện tại của toàn bộ chuỗi dòng tiền tương lai:
> 
> $$
> P = \sum_{t=1}^n \frac{CF_t}{(1+i)^t}
> $$
> 
> YTM đại diện cho tỷ suất hoàn vốn nội bộ (IRR). Mức sinh lời thực tế của nhà đầu tư chỉ bằng đúng YTM nếu tài sản được nắm giữ đến khi đáo hạn và toàn bộ dòng tiền trung gian đều được tái đầu tư với lãi suất bằng chính YTM. Khi định giá bằng đường cong giao ngay (xem **Kỹ thuật Bóc tách Đường cong Lãi suất Giao ngay (Bootstrapping)**), YTM là lãi suất phẳng cho cùng mức giá.

## III.2 Lợi suất Hiện hành và YTM

> [!prp] Các tính chất tiệm cận và biến thiên của Lợi suất hiện hành so với YTM
> Cho một tài sản có dòng tiền không âm (không đồng nhất bằng 0), dòng tiền định kỳ $A = F \cdot r$, dòng thanh toán kết thúc kỳ $n$ là $F$, và đang giao dịch tại mức thị giá $P$. Khi đó lợi suất hiện hành $i_c = \frac{A}{P}$ và lợi suất đến hạn $i$ (YTM) thỏa mãn hai tính chất:
> 
> 1. Tính xấp xỉ tiệm cận: $i_c$ là xấp xỉ tốt cho $i$ khi thị giá gần ngang bằng mệnh giá danh nghĩa ($P \approx F$) hoặc khi kỳ hạn của tài sản rất dài ($n \to \infty$). Cụ thể:
> 
> $$
> \lim_{n \to \infty} i = i_c \quad \text{và} \quad \left. i \right|_{P = F} = i_c = r
> $$
> 
> 2. Tính đồng biến (cùng chiều biến thiên): Sự thay đổi của lợi suất hiện hành $i_c$ luôn cùng chiều với sự thay đổi của lợi suất đến hạn $i$:
> 
> $$
> \frac{di_c}{di} > 0
> $$

> [!prf]
> 1. Chứng minh tính xấp xỉ tiệm cận:
> 
> Phương trình định giá của tài sản theo YTM $i$:
> 
> $$
> P = \sum_{t=1}^n \frac{A}{(1+i)^t} + \frac{F}{(1+i)^n} = A \cdot \left[ \frac{1 - (1+i)^{-n}}{i} \right] + \frac{F}{(1+i)^n}
> $$
> 
> Nhân cả hai vế với $i$ và biến đổi đại số:
> 
> $$
> P \cdot i = A \left[ 1 - (1+i)^{-n} \right] + \frac{F \cdot i}{(1+i)^n} = A + \frac{F \cdot i - A}{(1+i)^n}
> $$
> 
> Chia cả hai vế cho $P$ và thay định nghĩa $i_c = \frac{A}{P}$:
> 
> $$
> i = \frac{A}{P} + \frac{F \cdot i - A}{P(1+i)^n} = i_c + \frac{i - \frac{A}{F}}{\frac{P}{F}(1+i)^n} = i_c + \frac{i - r}{\frac{P}{F}(1+i)^n}
> $$
> 
> Từ hệ thức sai số tuyệt đối $|i - i_c| = \frac{|i - r|}{\frac{P}{F}(1+i)^n}$:
> - Khi $P = F$: hệ thức trở thành $(i - r) = \frac{i - r}{(1+i)^n}$, tức $(i - r)\left[1 - (1+i)^{-n}\right] = 0$. Vì $i > 0$ và $n \ge 1$ nên $1 - (1+i)^{-n} \ne 0$, suy ra $i = r$, và $i_c = \frac{A}{F} = r$. Do đó $|i - i_c| = 0 \implies i = i_c = r$. Khi $P \approx F$, sai số $|i - i_c| \approx 0$.
> - Khi $n \to \infty$: Với $i > 0$, mẫu số $(1+i)^n \to \infty$, dẫn đến $\lim_{n \to \infty} |i - i_c| = 0 \implies \lim_{n \to \infty} i = i_c$.
> 
> 2. Chứng minh tính đồng biến ($\frac{di_c}{di} > 0$):
> 
> Xét thị giá $P = P(i)$ là hàm theo lợi suất. Lấy đạo hàm bậc nhất:
> 
> $$
> \frac{dP}{di} = - \sum_{t=1}^n t \cdot CF_t (1+i)^{-t-1} < 0
> $$
> 
> (dòng tiền không âm và không đồng nhất bằng 0). Thị giá $P$ nghịch biến nghiêm ngặt theo $i$. Từ định nghĩa $i_c = \frac{A}{P}$, lấy đạo hàm của $i_c$ theo biến $P$:
> 
> $$
> \frac{di_c}{dP} = -\frac{A}{P^2} < 0
> $$
> 
> Áp dụng quy tắc đạo hàm hàm hợp:
> 
> $$
> \frac{di_c}{di} = \frac{di_c}{dP} \cdot \frac{dP}{di} = \left( -\frac{A}{P^2} \right) \cdot \frac{dP}{di} > 0
> $$
> 
> Tích của hai đại lượng âm là một số dương, chứng minh $i_c$ luôn đồng biến theo $i$.

## III.3 Phương pháp Số

> [!thm] Phương pháp Nội suy Tuyến tính
> Phương trình cân bằng hiện giá tổng quát:
> 
> $$
> P(i) = \sum_{t=1}^n CF_t(1+i)^{-t} = P_{\text{target}}
> $$
> 
> là phương trình phi tuyến đại số bậc cao không có nghiệm giải tích dạng căn thức khi $n \ge 5$ (Định lý Abel-Ruffini). Với dòng tiền không âm, $P'(i) < 0$, nghiệm $i^*$ được xấp xỉ qua hai mốc kẹp nghiệm $i_1 < i_2$ thỏa mãn $P(i_1) > P_{\text{target}} > P(i_2)$ bằng cát tuyến tuyến tính:
> 
> $$
> i^* \approx i_1 + (i_2 - i_1) \cdot \frac{P(i_1) - P_{\text{target}}}{P(i_1) - P(i_2)}
> $$

> [!prf]
> Do $P(i)$ liên tục và nghịch biến nghiêm ngặt trên $[i_1, i_2]$, theo định lý giá trị trung gian tồn tại duy nhất một nghiệm $i^* \in (i_1, i_2)$ sao cho $P(i^*) = P_{\text{target}}$.
> 
> Thay thế đường cong phi tuyến $y = P(i)$ bằng đường thẳng cát tuyến đi qua hai điểm cực trị $M(i_1, P(i_1))$ và $N(i_2, P(i_2))$. Phương trình đường thẳng cát tuyến:
> 
> $$
> \frac{P - P(i_1)}{i - i_1} = \frac{P(i_2) - P(i_1)}{i_2 - i_1}
> $$
> 
> Đặt $P = P_{\text{target}}$ và giải phương trình đại số bậc nhất theo ẩn $i^*$:
> 
> $$
> i^* - i_1 = [P_{\text{target}} - P(i_1)] \cdot \frac{i_2 - i_1}{P(i_2) - P(i_1)}
> $$
> 
> Đổi dấu cả tử và mẫu của tỷ số chênh lệch giá trị hiện tại:
> 
> $$
> \frac{P_{\text{target}} - P(i_1)}{P(i_2) - P(i_1)} = \frac{P(i_1) - P_{\text{target}}}{P(i_1) - P(i_2)}
> $$
> 
> Chuyển vế $i_1$, ta thu được công thức nội suy chuẩn tắc:
> 
> $$
> i^* \approx i_1 + (i_2 - i_1) \cdot \frac{P(i_1) - P_{\text{target}}}{P(i_1) - P(i_2)}
> $$

# IV. Cấu trúc Kỳ hạn và Nền tảng Định giá Phi rủi ro (No-Arbitrage Engine)

## IV.1 Nguyên lý Không kinh doanh Chênh lệch giá

> [!def] Nguyên lý Không kinh doanh Chênh lệch giá (No-Arbitrage Principle)
> Nguyên lý cốt lõi của lý thuyết định giá phái sinh và cấu trúc kỳ hạn: Hai danh mục tài sản hoặc hai chuỗi chiến lược đầu tư tạo ra cùng một dòng tiền trong mọi trạng thái tương lai thì bắt buộc phải có cùng một mức giá hiện tại. 
> Bất kỳ sự sai lệch nào cũng sẽ tạo ra cơ hội chênh lệch giá (Arbitrage), và lực lượng thị trường sẽ ngay lập tức mua rẻ/bán đắt để triệt tiêu sự sai lệch này, khôi phục lại điểm cân bằng.
> 
> Hệ quả: giá của một chuỗi dòng tiền bằng tổng giá của các trái phiếu zero-coupon thành phần, tức $PV = \sum CF_t \cdot v(t)$ với $v(t)$ là giá của trái phiếu zero-coupon mệnh giá 1 đáo hạn tại $t$ (xem **Hàm chiết khấu (Discount Function)**).

## IV.2 Lãi suất Giao ngay và Lãi suất Kỳ hạn

> [!def] Lãi suất Giao ngay và Lãi suất Kỳ hạn
> **Lãi suất giao ngay (Spot rate)** $s_t$ là mức tỷ suất hiệu dụng hàng năm áp dụng cho dòng tiền phát sinh từ hiện tại đến thời điểm $t$. Theo **Hàm chiết khấu (Discount Function)**:
> 
> $$
> v(t) = (1 + s_t)^{-t}
> $$
> 
> **Lãi suất kỳ hạn (Forward rate)** $f_{t_1, t_2}$ là mức lãi suất được thỏa thuận tại hiện tại nhưng áp dụng cho một khoản đầu tư bắt đầu từ thời điểm $t_1$ và kết thúc tại thời điểm $t_2$ trong tương lai.

## IV.3 Bóc tách Đường cong Lãi suất

> [!thm] Kỹ thuật Bóc tách Đường cong Lãi suất Giao ngay (Bootstrapping)
> Dựa trên **Nguyên lý Không kinh doanh Chênh lệch giá**, một tài sản đa kỳ hạn phải được định giá bằng tổng các dòng tiền phân rã, mỗi dòng tiền được chiết khấu theo một lãi suất giao ngay $s_t$ của đúng thời điểm đó:
> 
> $$
> P_n = \sum_{t=1}^{n-1} \frac{CF_t}{(1 + s_t)^t} + \frac{CF_n}{(1 + s_n)^n}
> $$
> 
> **Thuật toán Bóc tách đệ quy (Bootstrapping):** Cô lập $s_n$ dựa trên thị giá tài sản $P_n$ quan sát được và các lãi suất giao ngay ngắn hạn $s_1, s_2, \dots, s_{n-1}$ đã bóc tách từ trước:
> 
> $$
> s_n = \left( \frac{CF_n}{P_n - \sum_{t=1}^{n-1} \frac{CF_t}{(1 + s_t)^t}} \right)^{1/n} - 1
> $$

> [!prf]
> Theo **Nguyên lý Không kinh doanh Chênh lệch giá**, giá $P_n$ bằng tổng giá các trái phiếu zero-coupon thành phần. Chuyển các số hạng đã biết sang vế trái:
> 
> $$
> \frac{CF_n}{(1+s_n)^n} = P_n - \sum_{t=1}^{n-1} \frac{CF_t}{(1 + s_t)^t}
> $$
> 
> Vế phải dương (giá của zero-coupon không âm), nên nhân chéo và lấy căn bậc $n$ cho:
> 
> $$
> (1 + s_n)^n = \frac{CF_n}{P_n - \sum_{t=1}^{n-1} \frac{CF_t}{(1 + s_t)^t}} \implies s_n = \left( \frac{CF_n}{P_n - \sum_{t=1}^{n-1} \frac{CF_t}{(1 + s_t)^t}} \right)^{1/n} - 1
> $$
> 
> Bắt đầu từ kỳ ngắn nhất $n = 1$ (không có tổng) và lặp tiến lên, thu được toàn bộ đường cong.

## IV.4 Cân bằng Lợi suất Kỳ hạn

> [!thm] Cân bằng Lợi suất Kỳ hạn (Forward Rate Equilibrium)
> Dựa trên nguyên lý triệt tiêu Arbitrage, việc đầu tư dài hạn xuyên suốt toàn bộ thời gian phải mang lại giá trị tích lũy tương đương với việc đầu tư vào kỳ hạn ngắn hơn, sau đó tái đầu tư khoản tiền thu được theo lãi suất kỳ hạn tương lai.
> 
> 1. **Cân bằng Lợi suất Kỳ hạn Ngắn hạn theo Quy chuẩn Lãi đơn:**
> Cho hai kỳ hạn $D_1 < D_2$ với lợi suất năm $y_1, y_2$:
> 
> $$
> \left(1 + y_2 \frac{D_2}{\text{Base}}\right) = \left(1 + y_1 \frac{D_1}{\text{Base}}\right) \left(1 + f \frac{D_2 - D_1}{\text{Base}}\right)
> $$
> 
> Từ đó rút ra lãi suất kỳ hạn quy năm $f$:
> 
> $$
> f = \left[ \frac{1 + y_2 \frac{D_2}{\text{Base}}}{1 + y_1 \frac{D_1}{\text{Base}}} - 1 \right] \times \frac{\text{Base}}{D_2 - D_1}
> $$
> 
> 2. **Cân bằng theo Quy chuẩn Lãi kép (Cấu trúc Dài hạn):**
> Đầu tư dài hạn $t_2$ năm liên tục phải mang lại tích lũy bằng việc đầu tư $t_1$ năm rồi tái đầu tư trong kỳ hạn $t_2 - t_1$:
> 
> $$
> (1 + s_{t_2})^{t_2} = (1 + s_{t_1})^{t_1} \cdot (1 + f_{t_1, t_2})^{t_2 - t_1}
> $$
> 
> Từ đó giải ra lãi suất kỳ hạn tương lai $f_{t_1, t_2}$:
> 
> $$
> f_{t_1, t_2} = \left[ \frac{(1 + s_{t_2})^{t_2}}{(1 + s_{t_1})^{t_1}} \right]^{\frac{1}{t_2 - t_1}} - 1 = \left[ \frac{v(t_1)}{v(t_2)} \right]^{\frac{1}{t_2 - t_1}} - 1
> $$

> [!prf]
> Xét hai chiến lược cùng đầu tư một đơn vị vốn đến thời điểm $t_2$ (hoặc $D_2$):
> - Chiến lược A: gửi thẳng đến $t_2$, thu về $(1+s_{t_2})^{t_2}$ (lãi kép) hoặc $1 + y_2 \frac{D_2}{\text{Base}}$ (lãi đơn).
> - Chiến lược B: gửi đến $t_1$, đồng thời ký ngay hôm nay hợp đồng khóa lãi suất $f$ cho kỳ $[t_1, t_2]$, rồi tái đầu tư toàn bộ số tiền thu được tại $t_1$. Thu về $(1+s_{t_1})^{t_1} (1 + f)^{t_2 - t_1}$ (lãi kép) hoặc $\left(1 + y_1 \frac{D_1}{\text{Base}}\right)\left(1 + f \frac{D_2 - D_1}{\text{Base}}\right)$ (lãi đơn).
> 
> Hai chiến lược có cùng vốn ban đầu và cùng dòng tiền chắc chắn tại thời điểm cuối. Theo **Nguyên lý Không kinh doanh Chênh lệch giá**, chúng phải có cùng giá trị; nếu không, mua chiến lược cho giá trị thấp hơn và bán chiến lược cho giá trị cao hơn sẽ tạo lợi nhuận không rủi ro với vốn ban đầu bằng 0. Cân bằng hai vế và cô lập $f$ cho các công thức trên. Với $v(t) = (1+s_t)^{-t}$, vế lãi kép chính là $(1 + f_{t_1,t_2})^{t_2 - t_1} = \frac{v(t_1)}{v(t_2)}$.

> [!prp] Đồng nhất Lãi suất Thực tế Kỳ với Lãi suất Kỳ hạn Một kỳ
> 1. Lãi suất thực tế của kỳ thứ $n$ bằng lãi suất kỳ hạn một kỳ: $i_n = f_{n-1, n}$.
> 2. Với lực lãi suất $\delta_t$, lãi suất kỳ hạn là trung bình của lực lãi suất trên khoảng $[t_1, t_2]$:
> 
> $$
> \ln\left(1 + f_{t_1, t_2}\right) = \frac{1}{t_2 - t_1} \int_{t_1}^{t_2} \delta_r \, dr
> $$

> [!prf]
> 1. Từ **Lãi suất thực tế**: $1 + i_n = \frac{a(n)}{a(n-1)} = \frac{v(n-1)}{v(n)}$. Từ **Cân bằng Lợi suất Kỳ hạn** với $t_2 - t_1 = 1$: $1 + f_{n-1,n} = \frac{v(n-1)}{v(n)}$. Hai vế bằng nhau.
> 
> 2. Theo **Định lý khôi phục hàm tích lũy từ lực lãi suất**, $\frac{v(t_1)}{v(t_2)} = \exp\left(\int_{t_1}^{t_2} \delta_r \, dr\right)$. Lấy logarit hai vế của $(1 + f_{t_1,t_2})^{t_2 - t_1} = \frac{v(t_1)}{v(t_2)}$ và chia cho $t_2 - t_1$.

## IV.5 Định giá Kỳ hạn theo Chi phí Nắm giữ

> [!thm] Giá Kỳ hạn theo Chi phí Nắm giữ (Cost of Carry)
> Xét tài sản cơ sở có giá giao ngay $S_0$, sinh các khoản thu nhập xác định $I_k$ (cổ tức, coupon) tại các thời điểm $t_k \le T$ (chi phí nắm giữ như lưu kho được tính là thu nhập âm). Trong thị trường không ma sát (không phí giao dịch, vay và cho vay trên cùng một đường cong, lãi suất xác định), giá kỳ hạn $F_0$ được thỏa thuận hôm nay cho việc giao tài sản tại thời điểm $T$ (thanh toán tại $T$, giá trị hợp đồng lúc ký bằng 0) là:
> 
> $$
> F_0 = \frac{S_0 - \sum_k I_k \, v(t_k)}{v(T)} = \frac{S_0}{v(T)} - \sum_k I_k \, \frac{v(t_k)}{v(T)}
> $$
> 
> Các dạng thường dùng:
> 1. Lãi kép phẳng $i$: $F_0 = S_0 (1+i)^T - \sum_k I_k (1+i)^{T - t_k}$.
> 2. Không có thu nhập: $F_0 = S_0 (1+i)^T$.
> 3. Thu nhập là tỷ suất liên tục $q$ (tái đầu tư vào chính tài sản), lực lãi suất phẳng $\delta$:
>
> $$
> F_0=S_0e^{(\delta-q)T}=S_0e^{\kappa T},
> \qquad \kappa=\delta-q.
> $$
>
> Trong đó $\kappa$ là **chi phí nắm giữ ròng**, bằng lực lãi suất tài trợ trừ tỷ suất thu nhập liên tục của tài sản cơ sở.


> [!prf]
> Đặt $L = \frac{S_0}{v(T)} - \sum_k I_k \frac{v(t_k)}{v(T)}$, là khoản nợ ròng tích lũy đến $T$ khi vay $S_0$ mua tài sản và dùng các khoản thu nhập $I_k$ để trả nợ.
> 
> Nếu $F_0 > L$: vay $S_0$, mua tài sản, bán hợp đồng kỳ hạn giá $F_0$. Tại $T$, giao tài sản nhận $F_0$ và trả nợ ròng $L$. Lợi nhuận chắc chắn $F_0 - L > 0$ với vốn ban đầu bằng 0, trái với **Nguyên lý Không kinh doanh Chênh lệch giá**.
> 
> Nếu $F_0 < L$: bán khống tài sản nhận $S_0$ đem gửi, chi trả các khoản thu nhập $I_k$ cho bên cho mượn, mua hợp đồng kỳ hạn giá $F_0$. Tại $T$, khoản gửi sau khi trừ các khoản thu nhập đã trả tích lũy thành $L$, dùng $F_0$ nhận tài sản để đóng vị thế bán khống. Lợi nhuận chắc chắn $L - F_0 > 0$, cũng mâu thuẫn.
> 
> Vậy $F_0 = L$. Dạng 1 và 2 suy trực tiếp với $v(t) = (1+i)^{-t}$. Dạng 3: một đơn vị tài sản tái đầu tư thu nhập liên tục tăng thành $e^{qT}$ đơn vị, nên chỉ cần mua $e^{-qT}$ đơn vị hôm nay với chi phí $S_0 e^{-qT}$, tích lũy lên $S_0 e^{-qT} e^{\delta T}$ tại $T$.

> [!prp] Quan hệ giữa Giá Kỳ hạn và Giá Giao ngay
> 1. Dấu của chi phí nắm giữ ròng: với dạng liên tục, $F_0 > S_0$ khi $\delta > q$, $F_0 = S_0$ khi $\delta = q$, và $F_0 < S_0$ khi $\delta < q$. Khi thu nhập từ tài sản lớn hơn chi phí tài trợ, người nắm hợp đồng kỳ hạn từ bỏ phần thu nhập đó nên giá kỳ hạn thấp hơn giá giao ngay.
> 2. Trường hợp suy biến: tài sản cơ sở là trái phiếu zero-coupon đáo hạn tại $T_2$, giao tại $T_1 < T_2$ thì $F_0 = \frac{v(T_2)}{v(T_1)} = (1 + f_{T_1, T_2})^{-(T_2 - T_1)}$, tức **Cân bằng Lợi suất Kỳ hạn**.

> [!prf]
> 1. Dấu của chi phí nắm giữ ròng: với $\kappa=\delta-q$ và $T>0$, ta có $F_0>S_0$ khi $\kappa>0$, $F_0=S_0$ khi $\kappa=0$ và $F_0<S_0$ khi $\kappa<0$. Khi thu nhập từ tài sản lớn hơn chi phí tài trợ, giá kỳ hạn thấp hơn giá giao ngay.
> 2. Với tài sản zero-coupon, $S_0 = v(T_2)$ và không có thu nhập, nên $F_0 = \frac{S_0}{v(T_1)} = \frac{v(T_2)}{v(T_1)}$. Theo **Cân bằng Lợi suất Kỳ hạn**, $\frac{v(T_1)}{v(T_2)} = (1 + f_{T_1,T_2})^{T_2 - T_1}$.

# V. Động lực học Vĩ mô: Lạm phát và Thuế

## V.1 Lãi suất danh nghĩa và Lãi suất thực

> [!def] Lãi suất danh nghĩa và Lãi suất thực
> Lãi suất danh nghĩa $i$ đo lường tốc độ gia tăng thuần túy về mặt số lượng của đơn vị tiền tệ. **Lãi suất thực** $i_r$ đo lường tốc độ gia tăng về khối lượng vật chất thực tế, phản ánh sự thay đổi sức mua của dòng tiền sau khi hiệu chỉnh theo tỷ lệ lạm phát $\pi$.

## V.2 Đồng nhất thức Fisher và Thuế

> [!thm] Đồng nhất thức Fisher và Méo mó hệ thống do Thuế
> Quan hệ cấu trúc giữa lãi suất danh nghĩa $i$, lãi suất thực $i_r$ và tỷ lệ lạm phát kỳ vọng $\pi^e$ tuân theo phương trình hoàn giá kép:
> 
> $$
> 1 + i = (1 + i_r)(1 + \pi^e)
> $$
> 
> Khi hệ thống thuế thu nhập áp dụng mức thuế suất biên $\tau$ trên toàn bộ phần lợi nhuận danh nghĩa, lợi suất danh nghĩa sau thuế là $i_{at} = i(1 - \tau)$ và lãi suất thực sau thuế $i_{r,at}$ xác định bởi $1 + i_{r,at} = \frac{1 + i_{at}}{1 + \pi^e}$, tức:
> 
> $$
> 1 + i_{r,at} = (1 - \tau)(1 + i_r) + \frac{\tau}{1 + \pi^e} \iff i_{r,at} = i_r(1 - \tau) - \tau \cdot \frac{\pi^e}{1 + \pi^e}
> $$
> 
> Khi $\pi^e$ nhỏ, ta có dạng xấp xỉ tuyến tính:
> 
> $$
> i_{r,at} \approx i_r(1 - \tau) - \tau \cdot \pi^e
> $$

> [!prf]
> Thuế được tính trên phần lợi suất danh nghĩa $i$, do đó lợi suất danh nghĩa sau thuế là $i_{at} = i(1 - \tau)$. Lãi suất thực sau thuế là sức mua còn lại sau khi hiệu chỉnh lạm phát:
> 
> $$
> 1 + i_{r,at} = \frac{1 + i(1 - \tau)}{1 + \pi^e}
> $$
> 
> Từ Fisher, $i = (1 + i_r)(1 + \pi^e) - 1$, nên $1 + i(1-\tau) = (1 - \tau)(1 + i_r)(1 + \pi^e) + \tau$. Chia cho $1 + \pi^e$:
> 
> $$
> 1 + i_{r,at} = (1 - \tau)(1 + i_r) + \frac{\tau}{1 + \pi^e}
> $$
> 
> Khai triển và giản ước:
> 
> $$
> i_{r,at} = (1 - \tau) i_r + (1 - \tau) + \frac{\tau}{1 + \pi^e} - 1 = i_r(1 - \tau) - \tau \left( 1 - \frac{1}{1 + \pi^e} \right) = i_r(1 - \tau) - \tau \cdot \frac{\pi^e}{1 + \pi^e}
> $$
> 
> Với $\pi^e$ nhỏ, $\frac{\pi^e}{1 + \pi^e} \approx \pi^e$ (tương đương dùng xấp xỉ $i \approx i_r + \pi^e$ và $i_{r,at} \approx i_{at} - \pi^e$), thu được dạng tuyến tính.
> 
> *Ý nghĩa:* Thuế không chỉ ăn vào phần lợi suất thực tế, mà còn đánh thuế cả phần bù lạm phát danh nghĩa, khiến sức mua thực sự của nhà đầu tư bị suy giảm nặng nề.

# VI. Giải tích Rủi ro, Độ nhạy cảm và Miễn dịch Hệ thống (Risk Calculus)

Mọi tỷ suất sinh lời thực tế của một cấu trúc kỳ hạn $n$ đều đứng trước rủi ro tái đầu tư và rủi ro biến động thị giá.

## VI.1 Tỷ suất Sinh lời

> [!def] Tỷ suất sinh lời trong một chu kỳ nắm giữ (Holding Period Return)
> Tỷ suất sinh lời trong một chu kỳ nắm giữ từ $t$ đến $t+1$ phản ánh tổng hợp thu nhập từ dòng tiền phát sinh $A$ và biến động giá trị thị trường:
> 
> $$
> R = \frac{A + (P_{t+1} - P_t)}{P_t} = i_c + g
> $$
> 
> trong đó $i_c = \frac{A}{P_t}$ là **Lợi suất hiện hành** và $g = \frac{P_{t+1} - P_t}{P_t}$ là tỷ lệ biến động giá trị vốn. 
> 
> Tỷ suất sinh lời trong kỳ nắm giữ phụ thuộc vào thu nhập nhận được và biến động thị giá. Đối với trái phiếu có coupon, lợi suất kép thực nhận đến đáo hạn còn phụ thuộc vào lãi suất tái đầu tư coupon, theo **Lợi suất Kép Thực nhận trước Rủi ro Tái đầu tư (RCY)**. Vì vậy, nắm giữ đến đáo hạn không tự động bảo đảm lợi suất kép thực nhận bằng YTM ban đầu.

## VI.2 Rủi ro Tái đầu tư

> [!thm] Lợi suất Kép Thực nhận trước Rủi ro Tái đầu tư (RCY)
> Cho tài sản mua tại giá $P_0$, kỳ hạn $n$ kỳ, sinh dòng tiền định kỳ $C$ và hoàn vốn $K$ khi đáo hạn. Nếu các dòng tiền định kỳ không được tái đầu tư tại YTM ban đầu mà được tái đầu tư tại mức lãi suất thị trường mới $r_{\text{reinvest}}$:
> 
> 1. Tổng giá trị tài sản thực tế thu được tại thời điểm đáo hạn $n$ tích lũy theo $r_{\text{reinvest}}$:
> 
> $$
> FV_{\text{total}} = C \cdot S_{\overline{n}|r_{\text{reinvest}}} + K = C \cdot \left[ \frac{(1 + r_{\text{reinvest}})^n - 1}{r_{\text{reinvest}}} \right] + K
> $$
> 
> 2. Lợi suất kép thực nhận (Realized Compound Yield - RCY) là nghiệm lãi suất duy nhất của phương trình tích lũy kết nối $P_0$ và $FV_{\text{total}}$:
> 
> $$
> P_0 (1 + RCY)^n = FV_{\text{total}} \iff RCY = \left( \frac{FV_{\text{total}}}{P_0} \right)^{1/n} - 1
> $$

> [!prf]
> Coupon nhận được tại cuối kỳ $t$ được tái đầu tư $n - t$ kỳ, tích lũy thành $C(1 + r_{\text{reinvest}})^{n-t}$. Tổng các coupon tích lũy:
> 
> $$
> \sum_{t=1}^n C (1 + r_{\text{reinvest}})^{n-t} = C \cdot S_{\overline{n}|r_{\text{reinvest}}}
> $$
> 
> Cộng khoản hoàn vốn $K$ ta thu được $FV_{\text{total}}$. Vì vốn $P_0$ tích lũy theo lãi kép $RCY$ phải bằng $FV_{\text{total}}$ sau $n$ kỳ, ta có $P_0(1 + RCY)^n = FV_{\text{total}}$ và nghiệm duy nhất $RCY > -1$.
> 
> Kiểm tra nhất quán: khi $r_{\text{reinvest}} = i$ (YTM), $P_0 = C \cdot a_{\overline{n}|i} + K(1+i)^{-n}$. Nhân với $(1+i)^n$ cho $P_0(1+i)^n = C \cdot S_{\overline{n}|i} + K = FV_{\text{total}}$, suy ra $RCY = i$.

## VI.3 Thời lượng và Độ lồi

> [!def] Thời lượng Macaulay và Độ lồi
> **Thời lượng Macaulay** (ký hiệu $DUR$) là mô men bậc nhất chuẩn hóa của phân phối dòng tiền, đo lường tâm quỹ đạo thời gian thu hồi vốn:
> 
> $$
> DUR = \frac{1}{P} \sum_{t=1}^n t \cdot \frac{CF_t}{(1+i)^t}
> $$
> 
> **Thời lượng hiệu chỉnh** là $DUR^* = \frac{DUR}{1+i}$.
> 
> Độ lồi $CX$ (Convexity) là đạo hàm bậc hai chuẩn hóa của hàm giá theo tỷ suất chiết khấu, phản ánh độ cong phi tuyến của đường giá:
> 
> $$
> CX = \frac{1}{P} \frac{d^2P}{di^2} = \frac{1}{P(1+i)^2} \sum_{t=1}^n \frac{t(t+1)CF_t}{(1+i)^t}
> $$

> [!prp] Thời lượng Macaulay là Kỳ vọng Thời điểm Dòng tiền
> Với dòng tiền $CF_t \ge 0$, đặt $w_t = \frac{CF_t (1+i)^{-t}}{P}$. Khi đó $w_t \ge 0$, $\sum_t w_t = 1$, tức $(w_t)$ là một phân phối xác suất trên các thời điểm thu hồi vốn. Gọi $T$ là biến ngẫu nhiên có phân phối này:
> 
> $$
> DUR = \mathbb{E}[T], \qquad CX = \frac{\mathbb{E}[T(T+1)]}{(1+i)^2}
> $$
> 
> Hệ quả:
> 1. $DUR$ nằm giữa thời điểm có dòng tiền đầu tiên và thời điểm đáo hạn $n$.
> 2. Trái phiếu zero-coupon ($CF_t = 0$ với $t < n$): $DUR = n$.
> 3. Trái phiếu có coupon dương trước đáo hạn: $DUR < n$.

> [!prf]
> Theo định nghĩa, $\sum_t w_t = \frac{1}{P} \sum_t CF_t (1+i)^{-t} = 1$ và $w_t \ge 0$ do $CF_t \ge 0$. Khi đó $DUR = \sum_t t \, w_t = \mathbb{E}[T]$ và $CX = \frac{1}{(1+i)^2} \sum_t t(t+1) w_t = \frac{\mathbb{E}[T(T+1)]}{(1+i)^2}$.
> 
> Kỳ vọng nằm trong khoảng giá trị của $T$, suy ra ý 1. Ý 2: zero-coupon có $w_n = 1$ nên $T = n$ hầu chắc chắn. Ý 3: nếu có $CF_t > 0$ với $t < n$ thì $w_t > 0$ tại $t < n$, nên $\mathbb{E}[T] < n$.

> [!prp] Quan hệ Vi phân giữa Giá và Thời lượng Hiệu chỉnh
> Với hàm giá $P(i) = \sum_{t=1}^n CF_t (1+i)^{-t}$:
> 
> $$
> \frac{dP}{di} = -\frac{P \cdot DUR}{1+i} = -P \cdot DUR^*
> $$

> [!prf]
> Lấy đạo hàm bậc nhất theo biến $i$:
> 
> $$
> \frac{dP}{di} = \sum_{t=1}^n (-t) CF_t (1+i)^{-t-1} = -\frac{1}{1+i} \sum_{t=1}^n t \frac{CF_t}{(1+i)^t} = -\frac{P \cdot DUR}{1+i}
> $$

## VI.4 Thời lượng Danh mục

> [!thm] Tính chất Tuyến tính của Thời lượng Macaulay Danh mục
> Cho danh mục gồm $k$ tài sản có giá trị thị trường thành phần $V_1, V_2, \dots, V_k$ và thời lượng tương ứng $DUR_1, DUR_2, \dots, DUR_k$, cùng chịu một tỷ suất chiết khấu $i$ (dịch chuyển lãi suất song song). Tổng giá trị thị trường danh mục là $V_p = \sum_{j=1}^k V_j$.
> 
> Thời lượng Macaulay của danh mục bằng tổng bình quân gia quyền theo thị giá của từng tài sản thành phần:
> 
> $$
> DUR_p = \sum_{j=1}^k w_j \cdot DUR_j \quad \text{với } w_j = \frac{V_j}{V_p}
> $$

> [!prf]
> Do tính chất cộng của giá trị thị trường, giá trị danh mục tại mỗi mức lãi suất $i$ là $V_p(i) = \sum_{j=1}^k V_j(i)$.
> 
> Lấy đạo hàm bậc nhất hai vế theo biến lãi suất $i$:
> 
> $$
> \frac{dV_p}{di} = \sum_{j=1}^k \frac{dV_j}{di}
> $$
> 
> Theo **Quan hệ Vi phân giữa Giá và Thời lượng Hiệu chỉnh**: $\frac{dV_j}{di} = -\frac{V_j \cdot DUR_j}{1+i}$ và $\frac{dV_p}{di} = -\frac{V_p \cdot DUR_p}{1+i}$. Thay vào đẳng thức trên:
> 
> $$
> -\frac{V_p \cdot DUR_p}{1+i} = -\sum_{j=1}^k \frac{V_j \cdot DUR_j}{1+i}
> $$
> 
> Nhân cả hai vế với số hạng $-\frac{1+i}{V_p}$:
> 
> $$
> DUR_p = \sum_{j=1}^k \left( \frac{V_j}{V_p} \right) \cdot DUR_j = \sum_{j=1}^k w_j \cdot DUR_j
> $$

## VI.5 Xấp xỉ Biến động Giá trị

> [!thm] Vi phân xấp xỉ biến động giá trị tài sản
> Sử dụng chuỗi Taylor bậc hai, biến động phần trăm giá trị của một chuỗi dòng tiền trước một cú sốc tỷ suất $\Delta i$ được định lượng bằng thời lượng hiệu chỉnh $DUR^* = \frac{DUR}{1+i}$ và độ lồi $CX$:
> 
> $$
> \frac{\Delta P}{P} \approx -DUR^* \cdot \Delta i + \frac{1}{2} CX (\Delta i)^2
> $$

> [!prf]
> Bắt đầu từ hàm hiện giá $P(i) = \sum_{t=1}^n CF_t (1+i)^{-t}$.
> 
> Theo **Quan hệ Vi phân giữa Giá và Thời lượng Hiệu chỉnh**, độ nhạy cảm bậc nhất là $\frac{1}{P}\frac{dP}{di} = -\frac{DUR}{1+i} = -DUR^*$.
> 
> Khai triển Taylor hàm $P(i)$ tới bậc hai cho sai phân $\Delta P$:
> 
> $$
> \Delta P \approx \frac{dP}{di}\Delta i + \frac{1}{2}\frac{d^2P}{di^2}(\Delta i)^2
> $$
> 
> Chia toàn bộ hai vế cho $P$ và thế các định nghĩa $DUR^*$ cùng $CX = \frac{1}{P} \frac{d^2P}{di^2}$, ta thu được công thức xấp xỉ hoàn thiện:
> 
> $$
> \frac{\Delta P}{P} \approx -DUR^* \cdot \Delta i + \frac{1}{2} CX (\Delta i)^2
> $$

# VII. Phòng ngừa Rủi ro và Trung hòa Độ nhạy cảm (Hedging Calculus)

## VII.1 Vị thế Phòng ngừa

> [!def] Vị thế Phòng ngừa và Hệ số Phòng ngừa
> Xét tài sản cần bảo vệ có biến động giá trị $\Delta S$ trong kỳ phòng ngừa, và công cụ phòng ngừa có biến động giá trị $\Delta F$ trên mỗi đơn vị. **Bán** $h$ đơn vị công cụ phòng ngừa ($h$ là hệ số phòng ngừa) cho vị thế có biến động:
> 
> $$
> \Delta V_H = \Delta S - h \cdot \Delta F
> $$
> 
> $h > 0$ là phòng ngừa bằng vị thế bán (Short Hedge), $h < 0$ là phòng ngừa bằng vị thế mua (Long Hedge). Phần biến động còn lại không triệt tiêu được là **rủi ro cơ sở (Basis Risk)**.

## VII.2 Phòng ngừa Phương sai Cực tiểu

> [!thm] Hệ số Phòng ngừa Phương sai Cực tiểu
> Với $\Delta V_H = \Delta S - h \cdot \Delta F$ và $\mathrm{Var}(\Delta F) > 0$, hệ số $h^*$ cực tiểu hóa $\mathrm{Var}(\Delta V_H)$ là:
> 
> $$
> h^* = \frac{\mathrm{Cov}(\Delta S, \Delta F)}{\mathrm{Var}(\Delta F)} = \rho \cdot \frac{\sigma_S}{\sigma_F}
> $$
> 
> Phương sai còn lại và hiệu quả phòng ngừa (tỷ lệ phương sai bị triệt tiêu) là:
> 
> $$
> \min_h \mathrm{Var}(\Delta V_H) = \sigma_S^2 (1 - \rho^2), \qquad \text{Hiệu quả} = \rho^2
> $$

> [!prf]
> Khai triển phương sai:
> 
> $$
> \mathrm{Var}(\Delta S - h \Delta F) = \sigma_S^2 - 2h \, \mathrm{Cov}(\Delta S, \Delta F) + h^2 \sigma_F^2
> $$
> 
> Đây là tam thức bậc hai lồi theo $h$ (hệ số $\sigma_F^2 > 0$). Đạo hàm bằng 0: $-2\,\mathrm{Cov}(\Delta S, \Delta F) + 2h\sigma_F^2 = 0$, cho $h^* = \frac{\mathrm{Cov}(\Delta S, \Delta F)}{\sigma_F^2} = \rho \frac{\sigma_S}{\sigma_F}$. Thay lại:
> 
> $$
> \sigma_S^2 - \frac{\mathrm{Cov}(\Delta S, \Delta F)^2}{\sigma_F^2} = \sigma_S^2 (1 - \rho^2)
> $$
> 
> Hiệu quả phòng ngừa $1 - \frac{\sigma_S^2 (1 - \rho^2)}{\sigma_S^2} = \rho^2$. Lưu ý $h^*$ chính là hệ số góc hồi quy tuyến tính của $\Delta S$ theo $\Delta F$, và $\rho^2$ là hệ số xác định $R^2$. Rủi ro cơ sở biến mất khi và chỉ khi $|\rho| = 1$.

## VII.3 Trung hòa Thời lượng

> [!thm] Điều kiện Trung hòa Thời lượng
> Cho tài sản có giá trị thị trường $V_A$, thời lượng hiệu chỉnh $DUR_A^*$, và công cụ phòng ngừa có giá trị $V_F$ mỗi đơn vị, thời lượng hiệu chỉnh $DUR_F^*$. Giả sử lãi suất dịch chuyển song song một lượng $\Delta i$. Số đơn vị công cụ cần **bán** để vị thế phòng ngừa miễn dịch bậc nhất trước mọi $\Delta i$ là:
> 
> $$
> N = \frac{V_A \cdot DUR_A^*}{V_F \cdot DUR_F^*}
> $$
> 
> Sai số còn lại là bậc hai: $\frac{1}{2}\left( V_A \cdot CX_A - N \cdot V_F \cdot CX_F \right)(\Delta i)^2$.

> [!prf]
> Theo **Vi phân xấp xỉ biến động giá trị tài sản**, tới bậc nhất $\Delta V_A \approx -V_A \cdot DUR_A^* \cdot \Delta i$ và $\Delta V_F \approx -V_F \cdot DUR_F^* \cdot \Delta i$. Vị thế phòng ngừa có:
> 
> $$
> \Delta V_H = \Delta V_A - N \cdot \Delta V_F \approx -\left( V_A \cdot DUR_A^* - N \cdot V_F \cdot DUR_F^* \right) \Delta i
> $$
> 
> Triệt tiêu với mọi $\Delta i$ khi và chỉ khi $N = \frac{V_A \cdot DUR_A^*}{V_F \cdot DUR_F^*}$. Số hạng bậc hai còn lại lấy từ phần $\frac{1}{2} CX (\Delta i)^2$ của cùng định lý.
> 
> Liên hệ với **Hệ số Phòng ngừa Phương sai Cực tiểu**: nếu $\Delta S$ và $\Delta F$ đều tuyến tính theo $\Delta i$ ($\rho = \pm 1$) thì $h^* = \frac{\mathrm{Cov}(\Delta S, \Delta F)}{\mathrm{Var}(\Delta F)} = \frac{V_A \cdot DUR_A^*}{V_F \cdot DUR_F^*}$, trùng với $N$. Hai điều kiện là hai cách chọn $h$: triệt tiêu đạo hàm bậc nhất theo $\Delta i$, hoặc cực tiểu hóa phương sai.

## VII.4 Giá trị Ròng và Khe hở Thời lượng

> [!thm] Độ nhạy Giá trị Ròng theo Khe hở Thời lượng
> Cho tổ chức có tài sản giá trị $V_A$ (thời lượng $DUR_A$), nợ giá trị $V_L$ (thời lượng $DUR_L$), giá trị ròng $E = V_A - V_L$, cùng chịu một tỷ suất chiết khấu $i$. Định nghĩa khe hở thời lượng:
> 
> $$
> DUR_{\text{gap}} = DUR_A - \frac{V_L}{V_A} \cdot DUR_L
> $$
> 
> Khi đó:
> 
> $$
> \Delta E \approx -V_A \cdot \frac{DUR_{\text{gap}}}{1+i} \cdot \Delta i
> $$
> 
> Giá trị ròng được miễn dịch trước mọi dịch chuyển song song của lãi suất khi và chỉ khi $DUR_{\text{gap}} = 0$, tức $V_A \cdot DUR_A = V_L \cdot DUR_L$.

> [!prf]
> Đạo hàm giá trị ròng theo $i$ và áp dụng **Quan hệ Vi phân giữa Giá và Thời lượng Hiệu chỉnh** cho từng vế:
> 
> $$
> \frac{dE}{di} = \frac{dV_A}{di} - \frac{dV_L}{di} = -\frac{V_A \cdot DUR_A - V_L \cdot DUR_L}{1+i} = -\frac{V_A \cdot DUR_{\text{gap}}}{1+i}
> $$
> 
> Nhân với $\Delta i$ cho công thức xấp xỉ bậc nhất. Đây là **Tính chất Tuyến tính của Thời lượng Macaulay Danh mục** với trọng số $+1$ cho tài sản và $-\frac{V_L}{V_A}$ cho nợ (vị thế bán).
> 
> *Trường hợp đặc biệt:* khi $DUR_A = DUR_L = D$, $\Delta E \approx -\frac{D}{1+i}(V_A - V_L)\Delta i$, độ nhạy tỷ lệ với phần chênh lệch $V_A - V_L$ giữa tài sản và nợ.


# VIII. Công cụ Xác suất và Giải tích cho Định giá Ngẫu nhiên

## VIII.1 Phân phối Chuẩn và Hàm Phân phối Tích lũy

> [!def] Phân phối Chuẩn Tắc
> Biến ngẫu nhiên $Z$ có phân phối chuẩn tắc, ký hiệu $Z\sim N(0,1)$, nếu hàm mật độ xác suất của $Z$ là:
>
> $$
> \phi(z)=\frac{1}{\sqrt{2\pi}}e^{-z^2/2},\qquad z\in\mathbb R.
> $$
>
> Hàm phân phối tích lũy (CDF) của $Z$ được định nghĩa bởi:
>
> $$
> \Phi(d)=P(Z\le d)=\int_{-\infty}^{d}\phi(z)\,dz.
> $$
>
> Các tính chất cơ bản:
>
> 1. $\Phi'(d)=\phi(d)$.
> 2. $\phi(-d)=\phi(d)$.
> 3. $\Phi(-d)=1-\Phi(d)$.
> 4. $\Phi(0)=\frac12$.
> 5. $\lim_{d\to-\infty}\Phi(d)=0$ và $\lim_{d\to+\infty}\Phi(d)=1$.
>
> Với $X\sim N(\mu,\sigma^2)$, $\sigma>0$, phép chuẩn hóa:
>
> $$
> Z=\frac{X-\mu}{\sigma}\sim N(0,1)
> $$
>
> cho phép tính xác suất:
>
> $$
> P(X\le x)=\Phi\left(\frac{x-\mu}{\sigma}\right).
> $$

> [!prp] Kỳ vọng Hàm mũ Chuẩn
> Với $Z\sim N(0,1)$ và $b\in\mathbb R$:
>
> $$
> \mathbb E[e^{bZ}]=e^{b^2/2}.
> $$
>
> Tổng quát, với $a,b\in\mathbb R$:
>
> $$
> \mathbb E[e^{a+bZ}]=e^{a+b^2/2}.
> $$

> [!prf]
> Theo định nghĩa kỳ vọng:
>
> $$
> \begin{aligned}
> \mathbb E[e^{bZ}]
> &=\frac1{\sqrt{2\pi}}\int_{-\infty}^{+\infty}e^{bz-z^2/2}\,dz\\
> &=e^{b^2/2}\frac1{\sqrt{2\pi}}\int_{-\infty}^{+\infty}e^{-(z-b)^2/2}\,dz\\
> &=e^{b^2/2}.
> \end{aligned}
> $$
>
> Đẳng thức thứ hai thu được bằng cách hoàn thành bình phương:
>
> $$
> bz-\frac{z^2}{2}=-\frac{(z-b)^2}{2}+\frac{b^2}{2}.
> $$
>
> Tích phân còn lại bằng $1$ do là tích phân của mật độ chuẩn $N(b,1)$ trên $\mathbb R$. Nhân thêm $e^a$ thu được công thức tổng quát.

> [!prp] Kỳ vọng Hàm mũ Chuẩn Bị chặn
> Với $Z\sim N(0,1)$ và $a,b,k\in\mathbb R$:
>
> $$
> \boxed{\mathbb E\left[e^{a+bZ}\mathbf1_{\{Z>k\}}\right]
> =e^{a+b^2/2}\Phi(b-k).}
> $$
>
> Trong đó $\mathbf1_{\{Z>k\}}$ là hàm chỉ báo, bằng $1$ nếu $Z>k$ và bằng $0$ trong trường hợp ngược lại.
>
> Trường hợp riêng $a=b=0$:
>
> $$
> P(Z>k)=\Phi(-k).
> $$

> [!prf]
> Theo định nghĩa kỳ vọng:
>
> $$
> \mathbb E\left[e^{a+bZ}\mathbf1_{\{Z>k\}}\right]
> =\frac{e^a}{\sqrt{2\pi}}\int_k^{+\infty}e^{bz-z^2/2}\,dz.
> $$
>
> Hoàn thành bình phương:
>
> $$
> bz-\frac{z^2}{2}=-\frac{(z-b)^2}{2}+\frac{b^2}{2}.
> $$
>
> Đặt $u=z-b$, ta được:
>
> $$
> \begin{aligned}
> \mathbb E\left[e^{a+bZ}\mathbf1_{\{Z>k\}}\right]
> &=e^{a+b^2/2}\int_{k-b}^{+\infty}\phi(u)\,du\\
> &=e^{a+b^2/2}\left[1-\Phi(k-b)\right]\\
> &=e^{a+b^2/2}\Phi(b-k).
> \end{aligned}
> $$
>
> Đẳng thức cuối sử dụng tính đối xứng $\Phi(-d)=1-\Phi(d)$ của **Phân phối Chuẩn Tắc**.

## VIII.2 Phân phối Lognormal và Suất Sinh lời

> [!def] Phân phối Lognormal
> Biến ngẫu nhiên $X>0$ có phân phối lognormal nếu:
>
> $$
> \ln X\sim N(\mu,\sigma^2).
> $$
>
> Tương đương, với $Z\sim N(0,1)$:
>
> $$
> X=e^{\mu+\sigma Z},\qquad \sigma>0.
> $$
>
> Các đặc trưng:
>
> $$
> \begin{aligned}
> \mathbb E[X]&=e^{\mu+\sigma^2/2},\\
> \operatorname{Var}(X)&=(e^{\sigma^2}-1)e^{2\mu+\sigma^2},\\
> \operatorname{Median}(X)&=e^\mu.
> \end{aligned}
> $$
>
> Với $x>0$, hàm phân phối tích lũy:
>
> $$
> P(X\le x)=\Phi\left(\frac{\ln x-\mu}{\sigma}\right).
> $$
>
> Các công thức kỳ vọng suy trực tiếp từ **Kỳ vọng Hàm mũ Chuẩn**.

> [!def] Suất Sinh lời Logarit
> Với giá tài sản $S_t>0$ tại thời điểm $t$, suất sinh lời đơn trong khoảng $[t,T]$ được xác định bởi:
>
> $$
> R_{t,T}=\frac{S_T-S_t}{S_t}.
> $$
>
> Suất sinh lời logarit (Log-return) tương ứng:
>
> $$
> L_{t,T}=\ln\frac{S_T}{S_t}=\ln(1+R_{t,T}).
> $$
>
> Quan hệ chuyển đổi:
>
> $$
> R_{t,T}=e^{L_{t,T}}-1.
> $$
>
> Với các suất sinh lời nhỏ:
>
> $$
> \ln(1+R_{t,T})\approx R_{t,T}.
> $$
>
> Suất sinh lời logarit có tính cộng theo thời gian. Với $t<u<T$:
>
> $$
> L_{t,T}=L_{t,u}+L_{u,T}.
> $$

> [!def] Biến động Suất Sinh lời
> Độ biến động (Volatility) đo mức phân tán của suất sinh lời quanh giá trị kỳ vọng, thường được biểu diễn bằng độ lệch chuẩn.
>
> Với suất sinh lời logarit trong khoảng thời gian dài $\tau=T-t$ năm, giả sử:
>
> $$
> L_{t,T}\sim N\left(\mu_L\tau,\sigma^2\tau\right).
> $$
>
> Khi đó:
>
> $$
> \operatorname{SD}(L_{t,T})=\sigma\sqrt{\tau}.
> $$
>
> Trong đó $\sigma$ là độ biến động quy năm và $\mu_L$ là suất sinh lời logarit kỳ vọng trên một đơn vị thời gian.
>
> Nếu các suất sinh lời logarit theo từng kỳ độc lập, có cùng phương sai và mỗi năm có $m$ kỳ:
>
> $$
> \sigma_{\text{năm}}=\sigma_{\text{kỳ}}\sqrt m.
> $$
>
> Công thức căn bậc hai thời gian chỉ áp dụng dưới các giả thiết về phương sai cộng được theo thời gian; không phải quy luật tổng quát cho mọi quá trình giá.

## VIII.3 Định giá Dòng tiền Ngẫu nhiên

> [!def] Kỳ vọng Trung hòa Rủi ro
> Ký hiệu $\mathbb Q$ là xác suất trung hòa rủi ro (Risk-neutral Probability), phân biệt với xác suất thực tế $\mathbb P$.
>
> Trong mô hình thị trường không có cơ hội kinh doanh chênh lệch giá và tồn tại xác suất trung hòa rủi ro thích hợp, giá của một tài sản có khoản thanh toán $X_T$ tại thời điểm $T$ được xác định bởi kỳ vọng chiết khấu dưới $\mathbb Q$:
>
> $$
> \boxed{V_t=e^{-r(T-t)}\mathbb E^{\mathbb Q}[X_T\mid\mathcal F_t].}
> $$
>
> Trong đó:
>
> - $r$ là lãi suất phi rủi ro ghép liên tục, giả sử không đổi.
> - $\mathcal F_t$ là thông tin sẵn có tại thời điểm $t$.
> - $\mathbb E^{\mathbb Q}[\cdot\mid\mathcal F_t]$ là kỳ vọng có điều kiện theo xác suất trung hòa rủi ro.
>
> Tại thời điểm $t=0$, nếu thông tin ban đầu đã xác định:
>
> $$
> V_0=e^{-rT}\mathbb E^{\mathbb Q}[X_T].
> $$
>
> Với khoản thanh toán chắc chắn $X_T=K$:
>
> $$
> V_0=Ke^{-rT},
> $$
>
> phù hợp với **Định lý khôi phục hàm tích lũy từ lực lãi suất** khi lực lãi suất không đổi.
>
> Công thức định giá yêu cầu các giả thiết thị trường thích hợp; riêng điều kiện không có arbitrage không bảo đảm tính duy nhất của giá trong mọi thị trường không hoàn chỉnh.

> [!prp] Xác suất Trung hòa Rủi ro Nhị phân
> Xét tài sản có giá hiện tại $S_0$ và sau một kỳ $\tau$ chỉ có thể nhận một trong hai giá trị:
>
> $$
> S_T=\begin{cases}
> S_0u,&\text{trạng thái tăng},\\
> S_0d,&\text{trạng thái giảm},
> \end{cases}
> \qquad u>d>0.
> $$
>
> Giả sử thị trường cho phép giao dịch tài sản cơ sở và vay hoặc cho vay phi rủi ro với lãi suất liên tục $r$.
>
> Nếu:
>
> $$
> d<e^{r\tau}<u,
> $$
>
> xác suất trung hòa rủi ro của trạng thái tăng và giảm lần lượt là:
>
> $$
> \boxed{q=\frac{e^{r\tau}-d}{u-d},\qquad 1-q=\frac{u-e^{r\tau}}{u-d}.}
> $$
>
> Với khoản thanh toán $X_u$ khi giá tăng và $X_d$ khi giá giảm, giá trị hiện tại là:
>
> $$
> \boxed{V_0=e^{-r\tau}[qX_u+(1-q)X_d].}
> $$

> [!prf]
> Dưới xác suất trung hòa rủi ro, kỳ vọng giá tài sản tại $T$ bằng giá hiện tại tích lũy theo lãi suất phi rủi ro:
>
> $$
> qS_0u+(1-q)S_0d=S_0e^{r\tau}.
> $$
>
> Chia hai vế cho $S_0>0$:
>
> $$
> qu+(1-q)d=e^{r\tau}.
> $$
>
> Suy ra:
>
> $$
> q(u-d)=e^{r\tau}-d
> \quad\Longrightarrow\quad
> q=\frac{e^{r\tau}-d}{u-d}.
> $$
>
> Giá trị hiện tại của khoản thanh toán được tính bằng kỳ vọng trung hòa rủi ro chiết khấu theo **Kỳ vọng Trung hòa Rủi ro**.
>
> Điều kiện $d<e^{r\tau}<u$ bảo đảm $0<q<1$ và loại trừ cơ hội arbitrage trong mô hình nhị phân này.

## VIII.4 Công cụ Đạo hàm và Độ nhạy

> [!def] Độ nhạy Cấp Một và Cấp Hai
> Cho giá trị tài sản hoặc công cụ tài chính $V=V(x)$ là hàm khả vi theo tham số $x$.
>
> Độ nhạy cấp một đo mức thay đổi cục bộ của $V$ khi $x$ thay đổi:
>
> $$
> \frac{\partial V}{\partial x}.
> $$
>
> Độ nhạy cấp hai đo mức thay đổi của chính độ nhạy cấp một:
>
> $$
> \frac{\partial^2V}{\partial x^2}.
> $$
>
> Với biến thiên nhỏ $\Delta x$, khai triển Taylor bậc hai:
>
> $$
> \boxed{\Delta V\approx
> \frac{\partial V}{\partial x}\Delta x+
> \frac12\frac{\partial^2V}{\partial x^2}(\Delta x)^2.}
> $$
>
> Nếu $V$ phụ thuộc nhiều tham số $x_1,\ldots,x_n$, xấp xỉ bậc một:
>
> $$
> \Delta V\approx\sum_{j=1}^{n}\frac{\partial V}{\partial x_j}\Delta x_j.
> $$
>
> Các xấp xỉ trên áp dụng khi hàm đủ khả vi và biến thiên tham số đủ nhỏ.

> [!prp] Đạo hàm Hàm Phân phối Chuẩn
> Với $\Phi$ và $\phi$ được định nghĩa trong **Phân phối Chuẩn Tắc**, nếu $d=d(x)$ là hàm khả vi thì:
>
> $$
> \boxed{\frac{d}{dx}\Phi(d(x))=\phi(d(x))d'(x).}
> $$
>
> Đồng thời:
>
> $$
> \phi'(d)=-d\phi(d).
> $$
>
> Do đó:
>
> $$
> \frac{d}{dx}\phi(d(x))=-d(x)\phi(d(x))d'(x).
> $$
>
> Các kết quả suy trực tiếp từ đạo hàm của hàm hợp và định nghĩa mật độ chuẩn, không yêu cầu giả thiết về mô hình tài chính.

> [!rem] Quy ước Thời gian và Lãi suất
> Khi sử dụng các công thức định giá có yếu tố thời gian, cần phân biệt:
>
> 1. $t$: thời điểm định giá hiện tại.
> 2. $T$: thời điểm đáo hạn.
> 3. $\tau=T-t$: thời gian còn lại đến đáo hạn, tính theo năm.
> 4. $r$: lãi suất phi rủi ro ghép liên tục.
> 5. $i$: lãi suất hiệu dụng năm.
>
> Khi lãi suất không đổi:
>
> $$
> r=\ln(1+i),\qquad e^{-r\tau}=(1+i)^{-\tau}.
> $$
>
> Nếu dùng ký hiệu lực lãi suất $\delta$ trong các phần trước thì $r\equiv\delta$ khi cùng biểu diễn một mức lãi suất ghép liên tục.
>
> Không thay trực tiếp lãi suất hiệu dụng $i$ vào biểu thức $e^{-r\tau}$ nếu chưa thực hiện chuyển đổi tương ứng.
