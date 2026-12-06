
# Kiến thức Bổ trợ Giải tích

> [!def] (Phương trình Hàm Cauchy và Dạng Logarit)
> 1. Cho hàm số $f: \mathbb{R} \to \mathbb{R}$. Phương trình có dạng:
>    $$f(x + y) = f(x) + f(y), \quad \forall x, y \in \mathbb{R}$$
>    được gọi là **phương trình hàm Cauchy dạng cộng tính** (*Cauchy additive functional equation*).
> 2. Cho hàm số $\psi: (0, 1] \to \mathbb{R}$. Phương trình có dạng:
>    $$\psi(p_1 p_2) = \psi(p_1) + \psi(p_2), \quad \forall p_1, p_2 \in (0, 1]$$
>    được gọi là **phương trình hàm Cauchy dạng logarit** (*logarithmic Cauchy functional equation*).

> [!lem] (Nghiệm của Phương trình Hàm Cauchy Cộng tính)
> Giả sử hàm số $f: \mathbb{R} \to \mathbb{R}$ thỏa mãn **Phương trình Hàm Cauchy và Dạng Logarit** dạng cộng tính:
> $$f(x + y) = f(x) + f(y), \quad \forall x, y \in \mathbb{R}.$$
> Nếu $f$ thỏa mãn một trong các điều kiện chính quy sau:
> * $f$ liên tục tại ít nhất một điểm $x_0 \in \mathbb{R}$,
> * hoặc $f$ đơn điệu trên một khoảng mở bất kỳ,
> * hoặc $f$ bị chặn trên một khoảng mở bất kỳ,
> 
> thì $f$ có dạng tuyến tính duy nhất:
> $$f(x) = c x, \quad \forall x \in \mathbb{R}$$
> với $c = f(1)$ là một hằng số thực.

> [!prf]
> Ta xác định cấu trúc của $f$ trên từng tập số:
> 
> **Bước 1: Tập số tự nhiên $\mathbb{N}$**
> Cho $x = y = 0$, ta có $f(0) = f(0) + f(0) \implies f(0) = 0$.
> Bằng quy nạp toán học, với mọi $n \in \mathbb{N}$ và $x \in \mathbb{R}$:
> $$f(n x) = n f(x).$$
> Với $x = 1$, ta thu được $f(n) = n f(1) = c n$ với $c = f(1)$.
> 
> **Bước 2: Tập số nguyên $\mathbb{Z}$**
> Cho $y = -x$, ta có $f(x + (-x)) = f(0) = 0 \iff f(x) + f(-x) = 0 \implies f(-x) = -f(x)$.
> Do đó, với mọi $m \in \mathbb{Z}$:
> $$f(m) = c m.$$
> 
> **Bước 3: Tập số hữu tỉ $\mathbb{Q}$**
> Xét số hữu tỉ $r = \frac{m}{n}$ với $m \in \mathbb{Z}, n \in \mathbb{Z}^+$. Ta có:
> $$f(m) = f\left( n \cdot \frac{m}{n} \right) = n f\left( \frac{m}{n} \right).$$
> Mặt khác, $f(m) = c m$. Do đó:
> $$n f\left( \frac{m}{n} \right) = c m \implies f\left( \frac{m}{n} \right) = c \frac{m}{n} \implies f(r) = c r, \quad \forall r \in \mathbb{Q}.$$
> 
> **Bước 4: Mở rộng lên tập số thực $\mathbb{R}$ nhờ tính liên tục**
> Giả sử $f$ liên tục tại $x_0 \in \mathbb{R}$. Ta chứng minh $f$ liên tục trên toàn bộ $\mathbb{R}$.
> Xét dãy $(h_n)$ hội tụ về $0$. Vì $f(x_0 + h_n) = f(x_0) + f(h_n)$, lấy giới hạn khi $n \to \infty$:
> $$\lim_{n \to \infty} f(h_n) = \lim_{n \to \infty} \big[ f(x_0 + h_n) - f(x_0) \big] = f(x_0) - f(x_0) = 0 = f(0).$$
> Với điểm $x \in \mathbb{R}$ bất kỳ:
> $$\lim_{h \to 0} f(x + h) = \lim_{h \to 0} [f(x) + f(h)] = f(x) + \lim_{h \to 0} f(h) = f(x).$$
> Do đó $f$ liên tục trên toàn trục số thực $\mathbb{R}$.
> Với mỗi số thực $x \in \mathbb{R}$, luôn tồn tại một dãy số hữu tỉ $(r_n)_{n=1}^\infty \subset \mathbb{Q}$ sao cho $\lim_{n \to \infty} r_n = x$.
> Vì $f$ liên tục trên $\mathbb{R}$ và $f(r_n) = c r_n$:
> $$f(x) = f\left( \lim_{n \to \infty} r_n \right) = \lim_{n \to \infty} f(r_n) = \lim_{n \to \infty} (c r_n) = c x.$$
> Trường hợp giả thiết đơn điệu cũng dẫn đến kết luận tương tự nhờ tính trù mật của $\mathbb{Q}$ trong $\mathbb{R}$ qua phép kẹp giới hạn.

# Lượng tin của một Biến cố

> [!obs] (Motivation: Nhu cầu Định lượng Thông tin từ Biến cố Ngẫu nhiên)
> Trước khi xây dựng một công thức giải tích cụ thể, việc tìm kiếm một thước đo để trả lời câu hỏi: *"Việc một biến cố ngẫu nhiên cụ thể xảy ra cung cấp cho người quan sát bao nhiêu thông tin?"* đòi hỏi thước đo đó phải thỏa mãn các nguyên lý nhận thức tự nhiên:
> 
> 1. **Mối quan hệ nghịch biến giữa khả năng xảy ra và giá trị nhận thức:**
>    * Nếu một sự kiện chắc chắn xảy ra (xác suất bằng $1$), việc nó xảy ra hoàn toàn nằm trong dự kiến và không bổ sung thêm bất kỳ điều gì mới. Thước đo lượng tin tại đây phải bằng $0$.
>    * Ngược lại, một sự kiện càng hiếm gặp (xác suất tiến dần về $0$) thì khi thực sự xuất hiện, nó càng tạo ra mức độ bất ngờ lớn và mang lại khối lượng nhận thức càng cao.
>    * Do đó, đại lượng đo lường lượng tin của một biến cố phải là một hàm nghịch biến thực sự theo xác suất của chính biến cố đó.
> 
> 2. **Tính bảo toàn cộng dồn khi quan sát các nguồn độc lập:**
>    * Xét hai phép thử ngẫu nhiên hoàn toàn độc lập với nhau. Theo giải tích xác suất, khả năng cả hai kết cục cùng đồng thời xảy ra được tính bằng **phép nhân** hai xác suất thành phần.
>    * Tuy nhiên, lượng thông tin thu nhận được khi quan sát cả hai hiện tượng độc lập rõ ràng phải có tính tích lũy, tức bằng **phép cộng** lượng tin của từng hiện tượng riêng biệt.
>    * Để chuyển hóa phép nhân xác suất trên khoảng $(0, 1]$ thành phép cộng lượng tin trên nửa trục $[0, \infty)$, công cụ toán học duy nhất phù hợp dưới các điều kiện chính quy giải tích liên tục là phép lấy logarit nghịch đảo.

> [!def] (Lượng tin Tự thân của một Biến cố)
> Cho biến cố $A$ xác định trên không gian xác suất có xác suất xảy ra $P(A) = p \in (0, 1]$. **Lượng tin tự thân** (*self-information* hoặc *surprisal*) thu nhận được khi biến cố $A$ xảy ra được xác định bởi hàm số:
> $$I(A) = \psi(p) = \log_b \frac{1}{p} = -\log_b p,$$
> trong đó $b > 1$ là cơ số của logarit. 
> * Khi $b = 2$, đơn vị đo thông tin là **bit** (*shannon*).
> * Khi $b = e$, đơn vị đo thông tin là **nat**.
> * Khi $b = 10$, đơn vị đo thông tin là **hartley** (*ban*).

> [!thm] (Hệ Tiên đề Shannon Xác định Dạng Hàm Lượng tin)
> Giả sử hàm đo lường lượng tin $\psi: (0, 1] \to \mathbb{R}$ thỏa mãn các tiên đề sau:
> 1. Tính không âm: $\psi(p) \ge 0$ với mọi $p \in (0, 1]$.
> 2. Biến cố tất định không mang thông tin: $\psi(1) = 0$.
> 3. Tính đơn điệu: Nếu $p \le p'$ thì $\psi(p) \ge \psi(p')$.
> 4. Tính liên tục: Hàm $\psi(p)$ liên tục trên khoảng $(0, 1]$.
> 5. Tính cộng dồn khi độc lập: $\psi(p_1 p_2) = \psi(p_1) + \psi(p_2)$ với mọi $p_1, p_2 \in (0, 1]$.
> 
> Khi đó, tồn tại duy nhất hằng số $b > 1$ sao cho $\psi(p) = \log_b \frac{1}{p}$.

> [!prf]
> Đặt $f(x) = \psi(e^{-x})$ với $x = -\ln p \in [0, \infty)$. 
> Từ điều kiện (5), với mọi $x, y \ge 0$:
> $$f(x + y) = \psi(e^{-(x+y)}) = \psi(e^{-x} e^{-y}) = \psi(e^{-x}) + \psi(e^{-y}) = f(x) + f(y).$$
> Đây là phương trình hàm Cauchy trên nửa trục số thực không âm. 
> Kết hợp với điều kiện liên tục (4) và tính không âm (1), nghiệm duy nhất của phương trình hàm Cauchy có dạng tuyến tính:
> $$f(x) = c \cdot x \quad (c \ge 0).$$
> Từ tính đơn điệu (3), hàm $\psi(p)$ nghịch biến nên $f(x)$ đồng biến, suy ra $c > 0$. Thay ngược biến số $x = -\ln p$:
> $$\psi(p) = -c \ln p = c \ln \frac{1}{p}.$$
> Đặt cơ số $b = e^{1/c} > 1$, ta thu được $\psi(p) = \log_b \frac{1}{p}$.

> [!obs] (Liên hệ: Phương trình hàm mũ trên khoảng chờ và dạng logarit)
> Xét quá trình đếm có số gia độc lập và dừng $\{N(t), t \ge 0\}$ với thời điểm sự kiện đầu tiên $T_1 = \inf\{t \ge 0 : N(t) \ge 1\}$. Vì $\{T_1 > s + t\} = \{N(s + t) = 0\} = \{N(s) = 0,\ N(s+t) - N(s) = 0\}$, tính độc lập và dừng của số gia cho hàm đuôi $H(t) = \mathbb{P}(T_1 > t)$ thỏa mãn:
> 
> $$
> H(s + t) = \mathbb{P}(N(s) = 0)\,\mathbb{P}(N(t) = 0) = H(s)H(t), \quad \forall s, t \ge 0.
> $$
> 
> Khi ta đặt $H(t) = e^{-g(t)}$ với $g(t) = -\ln H(t)$ đưa $H(s + t) = H(s)H(t)$ về $g(s + t) = g(s) + g(t) \implies g(t) = \lambda t \implies H(t) = e^{-\lambda t}$ (khi $H$ liên tục phải và $0 < H(1) < 1$); lúc này $-\ln \mathbb{P}(T_1 > t) = \lambda t$ cộng tính tuyến tính theo $t$, tương ứng với $I(A) = -\log_b \mathbb{P}(A)$ cộng tính theo các biến cố độc lập.

> [!rem] (Tính Tương đương Tỷ lệ giữa các Đơn vị Đo Lượng tin)
> Mọi lựa chọn cơ số $b > 0$ đều tương đương thông qua một hệ số nhân tỷ lệ phổ quát:
> $$\log_b \frac{1}{p} = \frac{\ln(1/p)}{\ln b} = \frac{\log_2(1/p)}{\log_2 b}.$$
> Cụ thể, việc chuyển đổi giữa nat và bit tuân theo hệ thức:
> $$\text{Số nats} = (\ln 2) \times \text{Số bits} \approx 0.69315 \times \text{Số bits}.$$
> Do đó, tính chất giải tích của các phiếm hàm thông tin không phụ thuộc vào việc lựa chọn cơ số logarit. Trong toàn bộ tài liệu này, quy ước cơ số chuẩn là $b = 2$ trừ khi có chỉ định khác.

# Lượng tin của Biến Ngẫu nhiên Rời rạc - Entropy Shannon

> [!def] (Entropy Shannon của Biến Ngẫu nhiên Rời rạc)
> Cho biến ngẫu nhiên rời rạc $X$ nhận giá trị trên tập hữu hạn $\mathcal{X}$ với hàm khối xác suất $P_X(x) = P(X = x)$. **Entropy Shannon** $H(X)$ là kỳ vọng toán học của lượng tin tự thân theo phân phối $P_X$:
> $$H(X) = \mathbb{E}_{X \sim P_X}\left[ \log_2 \frac{1}{P_X(X)} \right] = \sum_{x \in \mathcal{X}} P_X(x) \log_2 \frac{1}{P_X(x)} = -\sum_{x \in \mathcal{X}} P_X(x) \log_2 P_X(x).$$
> Quy ước giải tích chuẩn: $0 \log_2 \frac{1}{0} = 0$, xuất phát từ giới hạn $\lim_{p \to 0^+} p \log_2 \frac{1}{p} = 0$.

> [!def] (Hàm Entropy Nhị phân)
> Xét biến ngẫu nhiên $X \sim \operatorname{Bernoulli}(p)$ với tham số $p \in [0, 1]$. **Hàm entropy nhị phân** $H_2: [0, 1] \to [0, 1]$ được xác định bởi:
> $$H_2(p) = p \log_2 \frac{1}{p} + (1 - p) \log_2 \frac{1}{1 - p} = -p \log_2 p - (1 - p) \log_2 (1 - p),$$
> với các giá trị quy ước tại biên: $H_2(0) = H_2(1) = 0$.

> [!obs] (Hình học của Hàm Entropy Nhị phân)
> Đồ thị hàm $H_2(p)$ có các tính chất giải tích:
> 1. Tính đối xứng: $H_2(p) = H_2(1 - p)$ trên đoạn $[0, 1]$.
> 2. Điểm cực đại: Đạo hàm cấp 1 triệt tiêu tại $p = \frac{1}{2}$:
>    $$\frac{d}{dp} H_2(p) = \log_2 \frac{1 - p}{p} = 0 \iff p = \frac{1}{2},$$
>    với giá trị cực đại đạt được là $H_2(1/2) = 1$ bit.
> 3. Tính lõm: Đạo hàm cấp 2 luôn âm ngặt trên khoảng $(0, 1)$:
>    $$\frac{d^2}{dp^2} H_2(p) = -\frac{1}{\ln 2} \left( \frac{1}{p} + \frac{1}{1 - p} \right) = -\frac{1}{p(1 - p)\ln 2} < 0.$$
> Do đó, độ bất định của phép thử nhị phân đạt giá trị cao nhất khi khả năng xảy ra hai trạng thái là đồng đều.

> [!thm] (Hệ Tiên đề Shannon Xác định Phiếm hàm Entropy)
> Cho vector phân phối xác suất rời rạc $p = (p_1, \dots, p_N)$ với $\sum_{i=1}^N p_i = 1$ và $p_i \ge 0$. Giả sử phiếm hàm đo lường độ bất định $\Psi(p_1, \dots, p_N)$ thỏa mãn ba tiên đề:
> 1. Tính liên tục: $\Psi(p_1, \dots, p_N)$ là hàm liên tục đối với mọi biến số $p_i$.
> 2. Tính đơn điệu trên phân phối đều: Hàm số $f(N) = \Psi\left(\frac{1}{N}, \dots, \frac{1}{N}\right)$ là hàm tăng đơn điệu thực sự theo số chiều $N$.
> 3. Tính phân rã cấu trúc theo các quyết định kế tiếp: Với mọi cách phân nhóm biến cố, luôn thỏa mãn hệ thức:
>    $$\Psi(p_1, p_2, \dots, p_N) = \Psi(p_1 + p_2, p_3, \dots, p_N) + (p_1 + p_2) \Psi\left( \frac{p_1}{p_1 + p_2}, \frac{p_2}{p_1 + p_2} \right).$$
> 
> Khi đó, phiếm hàm $\Psi$ buộc phải có dạng:
> $$\Psi(p_1, \dots, p_N) = -C \sum_{i=1}^N p_i \log_b p_i,$$
> với hằng số $C > 0$.

> [!prf]
> Đặt $f(n) = \Psi\left(\frac{1}{n}, \dots, \frac{1}{n}\right)$. 
> Xét $m$ nhóm biến cố, mỗi nhóm gồm $k$ kết cục có xác suất bằng nhau sao cho $n = mk$.
> Áp dụng tiên đề 3 liên tiếp $n$ lần cho sự phân hoạch thành $m$ nhóm, mỗi nhóm có tổng xác suất $\frac{k}{n} = \frac{1}{m}$:
> $$\Psi\left(\frac{1}{n}, \dots, \frac{1}{n}\right) = \Psi\left(\frac{1}{m}, \dots, \frac{1}{m}\right) + \sum_{j=1}^m \frac{1}{m} \Psi\left(\frac{1}{k}, \dots, \frac{1}{k}\right).$$
> Suy ra phương trình hàm:
> $$f(mk) = f(m) + f(k).$$
> Với mọi số nguyên dương $s, t \ge 2$, với mỗi số nguyên $r$ lớn tùy ý, luôn tồn tại số nguyên $a$ thỏa mãn:
> $$s^a \le t^r < s^{a+1} \iff a \ln s \le r \ln t < (a + 1) \ln s \iff \frac{a}{r} \le \frac{\ln t}{\ln s} < \frac{a}{r} + \frac{1}{r}.$$
> Do $f(n)$ là hàm tăng đơn điệu theo tiên đề 2:
> $$f(s^a) \le f(t^r) \le f(s^{a+1}).$$
> Vì $f(n^k) = k f(n)$, bất đẳng thức tương đương với:
> $$a f(s) \le r f(t) \le (a + 1) f(s) \iff \frac{a}{r} \le \frac{f(t)}{f(s)} \le \frac{a}{r} + \frac{1}{r}.$$
> Kết hợp hai đánh giá suy ra:
> $$\left| \frac{f(t)}{f(s)} - \frac{\ln t}{\ln s} \right| \le \frac{1}{r}.$$
> Cho $r \to \infty$, ta thu được $\frac{f(t)}{\ln t} = \frac{f(s)}{\ln s} = C > 0$, tức $f(n) = C \ln n$.
> 
> Đối với vector xác suất hữu tỷ $p_i = \frac{n_i}{\sum n_j}$ với $\sum_{i=1}^N n_i = M$, áp dụng tiên đề 3 nhóm các kết cục đều từ không gian $M$ phần tử:
> $$f(M) = \Psi(p_1, \dots, p_N) + \sum_{i=1}^N p_i f(n_i).$$
> Thay dạng hàm $f(n) = C \ln n$:
> $$\Psi(p_1, \dots, p_N) = C \ln M - C \sum_{i=1}^N p_i \ln n_i = -C \sum_{i=1}^N p_i \ln \frac{n_i}{M} = -C \sum_{i=1}^N p_i \ln p_i.$$
> Do tính liên tục (tiên đề 1), đẳng thức mở rộng trực tiếp cho toàn bộ tập các số thực $p_i \in [0, 1]$ thỏa $\sum p_i = 1$.

> [!def] (Entropy Đồng thời và Entropy Có Điều kiện)
> Cho hai biến ngẫu nhiên rời rạc $X \in \mathcal{X}$ và $Y \in \mathcal{Y}$ có phân phối đồng thời $P_{X,Y}(x, y)$ và các phân phối biên $P_X(x), P_Y(y)$:
> 1. **Entropy đồng thời** (*joint entropy*) của $(X, Y)$ được xác định bởi:
>    $$H(X, Y) = \mathbb{E}_{(X,Y) \sim P_{X,Y}}\left[ \log_2 \frac{1}{P_{X,Y}(X, Y)} \right] = -\sum_{x \in \mathcal{X}} \sum_{y \in \mathcal{Y}} P_{X,Y}(x, y) \log_2 P_{X,Y}(x, y).$$
> 2. **Entropy có điều kiện** (*conditional entropy*) của $Y$ khi biết $X$ được xác định bởi:
>    $$H(Y \mid X) = \sum_{x \in \mathcal{X}} P_X(x) H(Y \mid X = x) = -\sum_{x \in \mathcal{X}} \sum_{y \in \mathcal{Y}} P_{X,Y}(x, y) \log_2 P_{Y \mid X}(y \mid x),$$
>    trong đó $H(Y \mid X = x) = -\sum_{y \in \mathcal{Y}} P_{Y \mid X}(y \mid x) \log_2 P_{Y \mid X}(y \mid x)$ là entropy của phân phối có điều kiện trên thớ $X = x$.

> [!rem] (Ý nghĩa của Entropy Có Điều kiện)
> Đại lượng $H(Y \mid X = x)$ phản ánh mức độ bất định còn lại của $Y$ sau khi đã quan sát một kết quả cụ thể $X = x$. Khi lấy trung bình đại lượng này trên toàn bộ không gian biến cố của $X$ theo phân phối biên $P_X$, đại lượng $H(Y \mid X)$ biểu diễn **độ bất định trung bình còn lại** của $Y$ khi có thêm thông tin từ phép thử $X$.

# Các Tính chất của Entropy Rời rạc

> [!prp] (Tính Không âm của Entropy)
> Với mọi biến ngẫu nhiên rời rạc $X$, ta luôn có:
> $$H(X) \ge 0.$$
> Dấu đẳng thức $H(X) = 0$ xảy ra khi và chỉ khi $X$ là một biến ngẫu nhiên tất định, tức tồn tại $x_0 \in \mathcal{X}$ sao cho $P_X(x_0) = 1$.

> [!prf]
> Vì $P_X(x) \in [0, 1]$ với mọi $x \in \mathcal{X}$, đại lượng lượng tin tự thân luôn không âm:
> $$\log_2 \frac{1}{P_X(x)} \ge 0, \quad \forall x \in \mathcal{X} \text{ thỏa } P_X(x) > 0.$$
> Do đó, $H(X)$ là kỳ vọng của một biến ngẫu nhiên không âm nên $H(X) \ge 0$.
> Dấu đẳng thức xảy ra khi và chỉ khi $\log_2 \frac{1}{P_X(x)} = 0$ tại mọi điểm có xác suất dương, tương đương $P_X(x) = 1$ tại duy nhất một điểm và bằng 0 tại các điểm còn lại.

> [!prp] (Chặn trên của Entropy trên Không gian Hữu hạn)
> Cho biến ngẫu nhiên rời rạc $X$ nhận giá trị trên tập hữu hạn $\mathcal{X}$ có số phần tử $|\mathcal{X}|$. Khi đó:
> $$H(X) \le \log_2 |\mathcal{X}|.$$
> Dấu đẳng thức xảy ra khi và chỉ khi $X$ tuân theo **phân phối đều** trên $\mathcal{X}$, tức $P_X(x) = \frac{1}{|\mathcal{X}|}$ với mọi $x \in \mathcal{X}$.

> [!prf]
> Đặt $u(x) = \frac{1}{|\mathcal{X}|}$ là hàm khối xác suất của phân phối đều trên $\mathcal{X}$. 
> Xét hiệu giữa $\log_2 |\mathcal{X}|$ và $H(X)$:
> $$\log_2 |\mathcal{X}| - H(X) = \sum_{x \in \mathcal{X}} P_X(x) \log_2 |\mathcal{X}| + \sum_{x \in \mathcal{X}} P_X(x) \log_2 P_X(x) = \sum_{x \in \mathcal{X}} P_X(x) \log_2 \frac{P_X(x)}{u(x)}.$$
> Đại lượng vế phải chính là Phân kỳ Kullback–Leibler $D_{\mathrm{KL}}(P_X \parallel u)$.
> Áp dụng bất đẳng thức $\ln t \le t - 1$ với $t = \frac{u(x)}{P_X(x)}$:
> $$-\sum_{x \in \mathcal{X}} P_X(x) \ln \frac{u(x)}{P_X(x)} \ge -\sum_{x \in \mathcal{X}} P_X(x) \left( \frac{u(x)}{P_X(x)} - 1 \right) = -\sum_{x \in \mathcal{X}} u(x) + \sum_{x \in \mathcal{X}} P_X(x) = -1 + 1 = 0.$$
> Nhân với hằng số dương $\log_2 e$, ta thu được $\log_2 |\mathcal{X}| - H(X) \ge 0 \iff H(X) \le \log_2 |\mathcal{X}|$.
> Dấu đẳng thức xảy ra khi và chỉ khi $\frac{u(x)}{P_X(x)} = 1$ với mọi $x$, tức $P_X(x) = \frac{1}{|\mathcal{X}|}$.

> [!thm] (Quy tắc Chuỗi cho Entropy)
> Cho hai biến ngẫu nhiên rời rạc $X$ và $Y$. Entropy đồng thời phân rã thành tổng của entropy biên và entropy có điều kiện:
> $$H(X, Y) = H(X) + H(Y \mid X) = H(Y) + H(X \mid Y).$$
> Tổng quát cho $n$ biến ngẫu nhiên rời rạc $X_1, \dots, X_n$:
> $$H(X_1, \dots, X_n) = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}),$$
> với quy ước $H(X_1 \mid X_0) = H(X_1)$.

> [!prf]
> 1. Trường hợp hai biến ngẫu nhiên:
> Sử dụng phân tích xác suất đồng thời $P_{X,Y}(x, y) = P_X(x) P_{Y \mid X}(y \mid x)$:
> $$H(X, Y) = \mathbb{E}\left[ \log_2 \frac{1}{P_{X,Y}(X, Y)} \right] = \mathbb{E}\left[ \log_2 \frac{1}{P_X(X) P_{Y \mid X}(Y \mid X)} \right]$$
> $$= \mathbb{E}\left[ \log_2 \frac{1}{P_X(X)} \right] + \mathbb{E}\left[ \log_2 \frac{1}{P_{Y \mid X}(Y \mid X)} \right] = H(X) + H(Y \mid X).$$
> Đổi vai trò của $X$ và $Y$ suy ra $H(X, Y) = H(Y) + H(X \mid Y)$.
> 
> 2. Trường hợp tổng quát $n$ biến:
> Phân rã phân phối đồng thời bằng quy tắc nhân xác suất:
> $$P_{X_1, \dots, X_n}(x_1, \dots, x_n) = \prod_{i=1}^n P_{X_i \mid X_1, \dots, X_{i-1}}(x_i \mid x_1, \dots, x_{i-1}).$$
> Lấy logarit cơ số 2 hai vế và lấy kỳ vọng toán học:
> $$H(X_1, \dots, X_n) = \mathbb{E}\left[ -\sum_{i=1}^n \log_2 P_{X_i \mid X_1, \dots, X_{i-1}}(X_i \mid X_1, \dots, X_{i-1}) \right] = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}).$$

> [!lem] (Điều kiện hóa Không làm Tăng Entropy)
> Cho hai biến ngẫu nhiên rời rạc $X$ và $Y$. Khi đó:
> $$H(X \mid Y) \le H(X),$$
> dấu đẳng thức xảy ra khi và chỉ khi $X$ và $Y$ độc lập ngẫu nhiên ($X \perp\!\!\!\perp Y$).

> [!prf]
> Khai triển hiệu giữa hai đại lượng:
> $$H(X) - H(X \mid Y) = -\sum_{x} P_X(x) \log_2 P_X(x) + \sum_{x, y} P_{X,Y}(x, y) \log_2 P_{X \mid Y}(x \mid y)$$
> $$= -\sum_{x, y} P_{X,Y}(x, y) \log_2 P_X(x) + \sum_{x, y} P_{X,Y}(x, y) \log_2 \frac{P_{X,Y}(x, y)}{P_Y(y)}$$
> $$= \sum_{x, y} P_{X,Y}(x, y) \log_2 \frac{P_{X,Y}(x, y)}{P_X(x) P_Y(y)} = D_{\mathrm{KL}}(P_{X,Y} \parallel P_X \otimes P_Y).$$
> Theo tính không âm của Phân kỳ Kullback–Leibler (chứng minh ở mục sau), ta có $D_{\mathrm{KL}} \ge 0$, dẫn đến $H(X \mid Y) \le H(X)$.
> Dấu đẳng thức xảy ra khi và chỉ khi $P_{X,Y}(x, y) = P_X(x) P_Y(y)$ với mọi $x, y$, tức $X \perp\!\!\!\perp Y$.

> [!rem] (Phân biệt giữa Entropy Trung bình Có Điều kiện và Entropy trên Từng Thớ)
> Bất đẳng thức $H(X \mid Y) \le H(X)$ là kết quả tính trên trung bình kỳ vọng theo toàn bộ phân phối của $Y$. 
> Ngược lại, đối với một giá trị quan sát cụ thể $Y = y$, đại lượng $H(X \mid Y = y)$ **hoàn toàn có thể lớn hơn** $H(X)$. 
> 
> *Ví dụ minh họa:* Xét $X \in \{0, 1\}$ có phân phối lệch mạnh $P(X = 1) = 0.01$ và $P(X = 0) = 0.99$. Độ bất định tiên nghiệm rất thấp:
> $$H(X) = H_2(0.01) \approx 0.0808 \text{ bits}.$$
> Giả sử quan sát $Y \in \{0, 1\}$ có mối tương quan sao cho phân phối hậu nghiệm khi $Y = 0$ trở thành phân phối đều: $P(X = 0 \mid Y = 0) = P(X = 1 \mid Y = 0) = 0.5$. Khi đó:
> $$H(X \mid Y = 0) = H_2(0.5) = 1 \text{ bit} > H(X).$$
> Như vậy, một biến cố cụ thể có thể làm tăng độ bất định cục bộ, nhưng trung bình trên mọi khả năng của $Y$, việc có thêm thông tin không bao giờ làm tăng độ bất định toàn cục.

> [!thm] (Tính Bán cộng của Entropy Đồng thời)
> Cho $n$ biến ngẫu nhiên rời rạc $X_1, \dots, X_n$. Entropy đồng thời luôn bị chặn trên bởi tổng entropy của các thành phần:
> $$H(X_1, \dots, X_n) \le \sum_{i=1}^n H(X_i),$$
> dấu đẳng thức xảy ra khi và chỉ khi các biến ngẫu nhiên $X_1, \dots, X_n$ độc lập ngẫu nhiên toàn phần.

> [!prf]
> Áp dụng **Quy tắc Chuỗi cho Entropy**:
> $$H(X_1, \dots, X_n) = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}).$$
> Áp dụng kết quả **Điều kiện hóa Không làm Tăng Entropy** cho từng số hạng:
> $$H(X_i \mid X_1, \dots, X_{i-1}) \le H(X_i), \quad \forall i = 1, \dots, n.$$
> Lấy tổng hai vế từ $i = 1$ đến $n$:
> $$H(X_1, \dots, X_n) \le \sum_{i=1}^n H(X_i).$$
> Đẳng thức xảy ra khi và chỉ khi mọi bất đẳng thức thành phần đạt dấu bằng:
> $$H(X_i \mid X_1, \dots, X_{i-1}) = H(X_i), \quad \forall i = 2, \dots, n,$$
> tương đương với điều kiện các biến ngẫu nhiên $X_1, \dots, X_n$ độc lập ngẫu nhiên toàn phần.

> [!obs] (Liên hệ: Tích chập của các biến độc lập và tính cộng của entropy)
> Khi cộng hai biến ngẫu nhiên rời rạc độc lập $X_1 + X_2$, phân phối của tổng là tích chập $P_{X_1 + X_2} = P_{X_1} * P_{X_2}$ với xác suất đồng thời nhân $P_{X_1, X_2}(x_1, x_2) = P_{X_1}(x_1)P_{X_2}(x_2)$. Dưới hàm lượng tin $\imath(x) = -\log_2 P(x)$, phép nhân phân rã thành tổng:
> 
> $$
> \imath_{X_1, X_2}(x_1, x_2) = -\log_2\big(P_{X_1}(x_1)P_{X_2}(x_2)\big) = \imath_{X_1}(x_1) + \imath_{X_2}(x_2),
> $$
> 
> và lấy kỳ vọng theo phân phối tích $P_{X_1} \otimes P_{X_2}$ cho $H(X_1, X_2) = H(X_1) + H(X_2)$ (trường hợp đạt dấu bằng của **Tính Bán cộng của Entropy Đồng thời**). Tương tự, hàm sinh moment biến tích chập thành tích $M_{X_1 + X_2}(u) = \mathbb{E}[e^{u(X_1 + X_2)}] = M_{X_1}(u)M_{X_2}(u)$, còn lấy logarit $K_X(u) = \ln M_X(u)$ đưa tích về tổng $K_{X_1 + X_2}(u) = K_{X_1}(u) + K_{X_2}(u)$.

# Phân kỳ Kullback–Leibler

> [!obs] (Sự Sai Lệch Kỳ Vọng Thông Tin)
> Phân kỳ Kullback–Leibler xuất phát trực tiếp từ bài toán so sánh hai phân phối giả thuyết khi quan sát một hiện tượng ngẫu nhiên:
> 
> 1. **Sự sai lệch giữa độ bất ngờ thực tế và độ bất ngờ dự kiến:**
>    Xét một nguồn dữ liệu phát sinh theo phân phối thực tế $P$. Khi kết cục $x$ xảy ra, mức độ bất ngờ thực sự của kết cục đó là lượng tin tự thân:
>    $$\imath_P(x) = \log_2 \frac{1}{P(x)}.$$
>    Nếu một quan sát viên giả định mô hình là $Q$, người đó dự kiến mức độ bất ngờ khi kết cục $x$ xảy ra là:
>    $$\imath_Q(x) = \log_2 \frac{1}{Q(x)}.$$
> 
> 2. **Lượng tin phân biệt (Discriminative Information):**
>    Sai khác giữa mức độ bất ngờ dự kiến và mức độ bất ngờ thực tế đo lường mức độ bất thường mà mô hình $Q$ gặp phải khi đối diện với kết cục $x$:
>    $$\Delta \imath(x) = \imath_Q(x) - \imath_P(x) = \log_2 \frac{1}{Q(x)} - \log_2 \frac{1}{P(x)} = \log_2 \frac{P(x)}{Q(x)}.$$
>    Đây chính là **logarit của tỷ số hợp lý** (*log-likelihood ratio*) giữa hai giả thuyết $P$ và $Q$.

> [!def] (Phân kỳ Kullback–Leibler)
> Cho hai phân phối xác suất rời rạc $P$ và $Q$ cùng xác định trên tập hữu hạn $\mathcal{X}$. **Phân kỳ Kullback–Leibler** (*KL divergence* hoặc *relative entropy*) từ $Q$ đến $P$ được định nghĩa bởi:
> $$D_{\mathrm{KL}}(P \parallel Q) = \sum_{x \in \mathcal{X}} P(x) \log_2 \frac{P(x)}{Q(x)} = \mathbb{E}_{X \sim P}\left[ \log_2 \frac{P(X)}{Q(X)} \right].$$
> Quy ước giải tích chuẩn: $0 \log_2 \frac{0}{q} = 0$ với mọi $q \ge 0$, và $p \log_2 \frac{p}{0} = \infty$ khi $p > 0$. Điều kiện xác định hữu hạn đòi hỏi $P$ phải **tuyệt đối liên tục** đối với $Q$ ($P \ll Q$), tức $Q(x) = 0 \implies P(x) = 0$.

> [!thm] (Bất đẳng thức Gibbs về Tính Không âm của Phân kỳ KL)
> Với mọi cặp phân phối xác suất $P$ và $Q$ trên cùng không gian $\mathcal{X}$, ta luôn có:
> $$D_{\mathrm{KL}}(P \parallel Q) \ge 0.$$
> Dấu đẳng thức $D_{\mathrm{KL}}(P \parallel Q) = 0$ xảy ra khi và chỉ khi $P = Q$ (tức $P(x) = Q(x)$ với mọi $x \in \mathcal{X}$).

> [!prf]
> Đổi sang logarit tự nhiên: $D_{\mathrm{KL}}(P \parallel Q) = \frac{1}{\ln 2} \sum_{x \in \mathcal{X}} P(x) \ln \frac{P(x)}{Q(x)}$. 
> Xét số đối của tổng:
> $$-D_{\mathrm{KL}}(P \parallel Q) \ln 2 = \sum_{x \in \mathcal{X}} P(x) \ln \frac{Q(x)}{P(x)}.$$
> Áp dụng bất đẳng thức cơ bản $\ln \alpha \le \alpha - 1$ với mọi $\alpha > 0$, trong đó đẳng thức xảy ra khi và chỉ khi $\alpha = 1$:
> $$\sum_{x \in \mathcal{X}} P(x) \ln \frac{Q(x)}{P(x)} \le \sum_{x \in \mathcal{X}} P(x) \left( \frac{Q(x)}{P(x)} - 1 \right) = \sum_{x \in \mathcal{X}} Q(x) - \sum_{x \in \mathcal{X}} P(x) = 1 - 1 = 0.$$
> Nhân hai vế với $-\frac{1}{\ln 2} < 0$, bất đẳng thức đổi chiều:
> $$D_{\mathrm{KL}}(P \parallel Q) \ge 0.$$
> Dấu đẳng thức xảy ra khi và chỉ khi $\frac{Q(x)}{P(x)} = 1$ với mọi $x$ thỏa $P(x) > 0$, kéo theo $P(x) = Q(x)$ với mọi $x \in \mathcal{X}$.

> [!rem] (Bản chất Phi Metric của Phân kỳ KL)
> Phân kỳ Kullback–Leibler đóng vai trò như một độ đo khoảng cách thống kê giữa hai phân phối, thỏa mãn tính không âm và phân biệt được ($D_{\mathrm{KL}} = 0 \iff P = Q$). 
> Tuy nhiên, $D_{\mathrm{KL}}(P \parallel Q)$ không phải là một metric topo theo nghĩa toán học vì:
> 1. Tính phi đối xứng: Nói chung, $D_{\mathrm{KL}}(P \parallel Q) \ne D_{\mathrm{KL}}(Q \parallel P)$.
> 2. Không thỏa mãn bất đẳng thức tam giác: Tồn tại các phân phối $P, R, Q$ sao cho $D_{\mathrm{KL}}(P \parallel Q) > D_{\mathrm{KL}}(P \parallel R) + D_{\mathrm{KL}}(R \parallel Q)$.

> [!def] (Phân kỳ Kullback–Leibler Có Điều kiện)
> Cho hai phân phối đồng thời $P_{X,Y}$ và $Q_{X,Y}$ trên $\mathcal{X} \times \mathcal{Y}$. **Phân kỳ KL có điều kiện** của $Y$ khi biết $X$ (lấy kỳ vọng theo phân phối biên $P_X$) được định nghĩa bởi:
> $$D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X) = \sum_{x \in \mathcal{X}} P_X(x) D_{\mathrm{KL}}(P_{Y \mid X = x} \parallel Q_{Y \mid X = x}) = \sum_{x \in \mathcal{X}} P_X(x) \sum_{y \in \mathcal{Y}} P_{Y \mid X}(y \mid x) \log_2 \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)}.$$

> [!thm] (Quy tắc Chuỗi cho Phân kỳ Kullback–Leibler)
> Cho hai phân phối đồng thời $P_{X,Y}$ và $Q_{X,Y}$. Phân kỳ KL đồng thời phân rã thành tổng của phân kỳ KL biên và phân kỳ KL có điều kiện:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X) + D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X).$$

> [!prf]
> Tách phân phối đồng thời thành tích phân phối biên và phân phối có điều kiện:
> $$P_{X,Y}(x, y) = P_X(x) P_{Y \mid X}(y \mid x), \qquad Q_{X,Y}(x, y) = Q_X(x) Q_{Y \mid X}(y \mid x).$$
> Tỷ số xác suất trong biểu thức logarit được phân tích thành:
> $$\log_2 \frac{P_{X,Y}(x, y)}{Q_{X,Y}(x, y)} = \log_2 \frac{P_X(x)}{Q_X(x)} + \log_2 \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)}.$$
> Khai triển định nghĩa phân kỳ KL đồng thời:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = \sum_{x, y} P_{X,Y}(x, y) \log_2 \frac{P_X(x)}{Q_X(x)} + \sum_{x, y} P_{X,Y}(x, y) \log_2 \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)}.$$
> Số hạng thứ nhất: Do $\sum_y P_{X,Y}(x, y) = P_X(x)$, ta thu được:
> $$\sum_{x} P_X(x) \log_2 \frac{P_X(x)}{Q_X(x)} = D_{\mathrm{KL}}(P_X \parallel Q_X).$$
> Số hạng thứ hai: Thay $P_{X,Y}(x, y) = P_X(x) P_{Y \mid X}(y \mid x)$, ta thu được $D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X)$.
> Cộng hai số hạng suy ra đẳng thức cần chứng minh.

> [!thm] (Bất đẳng thức Xử lý Dữ liệu cho Phân kỳ KL)
> Cho hai phân phối xác suất $P_X$ và $Q_X$ trên $\mathcal{X}$. Giả sử phân phối $P_Y$ và $Q_Y$ được tạo thành qua cùng một phép biến đổi ngẫu nhiên hoặc kênh chuyển tiếp xác suất $V(y \mid x) = P(Y = y \mid X = x)$:
> $$P_Y(y) = \sum_{x \in \mathcal{X}} P_X(x) V(y \mid x), \qquad Q_Y(y) = \sum_{x \in \mathcal{X}} Q_X(x) V(y \mid x).$$
> Khi đó:
> $$D_{\mathrm{KL}}(P_Y \parallel Q_Y) \le D_{\mathrm{KL}}(P_X \parallel Q_X).$$

> [!prf]
> Xây dựng hai phân phối đồng thời trên $\mathcal{X} \times \mathcal{Y}$:
> $$P_{X,Y}(x, y) = P_X(x) V(y \mid x), \qquad Q_{X,Y}(x, y) = Q_X(x) V(y \mid x).$$
> Áp dụng **Quy tắc Chuỗi cho Phân kỳ Kullback–Leibler** theo hai chiều phân rã:
> 1. Phân rã theo $X$:
>    $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X) + D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X).$$
>    Do kênh chuyển tiếp dùng chung $P_{Y \mid X}(y \mid x) = Q_{Y \mid X}(y \mid x) = V(y \mid x)$, số hạng có điều kiện triệt tiêu:
>    $$D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X) = \sum_x P_X(x) \sum_y V(y \mid x) \log_2 \frac{V(y \mid x)}{V(y \mid x)} = 0.$$
>    Suy ra $D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X)$.
> 2. Phân rã theo $Y$:
>    $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_Y \parallel Q_Y) + D_{\mathrm{KL}}(P_{X \mid Y} \parallel Q_{X \mid Y} \mid P_Y).$$
> Theo **Bất đẳng thức Gibbs về Tính Không âm của Phân kỳ KL**, số hạng có điều kiện luôn không âm: $D_{\mathrm{KL}}(P_{X \mid Y} \parallel Q_{X \mid Y} \mid P_Y) \ge 0$. Do đó:
> $$D_{\mathrm{KL}}(P_X \parallel Q_X) = D_{\mathrm{KL}}(P_Y \parallel Q_Y) + D_{\mathrm{KL}}(P_{X \mid Y} \parallel Q_{X \mid Y} \mid P_Y) \ge D_{\mathrm{KL}}(P_Y \parallel Q_Y).$$

> [!obs] (Ý nghĩa của Bất đẳng thức Xử lý Dữ liệu đối với Phân kỳ KL)
> Phép biến đổi ngẫu nhiên $V(y \mid x)$ đại diện cho quá trình xử lý tín hiệu hoặc truyền qua kênh nhiễu. Bất đẳng thức $D_{\mathrm{KL}}(P_Y \parallel Q_Y) \le D_{\mathrm{KL}}(P_X \parallel Q_X)$ khẳng định: **Mọi thao tác xử lý dữ liệu chỉ có thể làm hai phân phối trở nên gần nhau hơn hoặc giữ nguyên khoảng cách**, chứ không bao giờ có thể làm tăng mức độ phân biệt thống kê giữa chúng.

# Thông tin Tương hỗ Shannon

> [!def] (Thông tin Tương hỗ)
> Cho hai biến ngẫu nhiên rời rạc $X$ và $Y$. **Thông tin tương hỗ** (*mutual information*) $I(X; Y)$ giữa $X$ và $Y$ được định nghĩa bởi:
> $$I(X; Y) = H(Y) - H(Y \mid X) = H(X) - H(X \mid Y).$$
> Mở rộng định nghĩa cho các biến ngẫu nhiên đồng thời và có điều kiện:
> 1. Dạng đồng thời: $I(X_1, X_2; Y_1, Y_2) = H(Y_1, Y_2) - H(Y_1, Y_2 \mid X_1, X_2)$.
> 2. Dạng có điều kiện: $I(X; Y \mid Z) = H(Y \mid Z) - H(Y \mid X, Z)$.

> [!prp] (Các Dạng Biểu diễn Tương đương của Thông tin Tương hỗ)
> Thông tin tương hỗ $I(X; Y)$ thỏa mãn các đồng nhất thức giải tích:
> 1. Biểu diễn qua Phân kỳ KL:
>    $$I(X; Y) = D_{\mathrm{KL}}(P_{X,Y} \parallel P_X \otimes P_Y) = \sum_{x \in \mathcal{X}} \sum_{y \in \mathcal{Y}} P_{X,Y}(x, y) \log_2 \frac{P_{X,Y}(x, y)}{P_X(x) P_Y(y)}.$$
> 2. Biểu diễn qua Entropy đồng thời:
>    $$I(X; Y) = H(X) + H(Y) - H(X, Y).$$
> 3. Biểu diễn qua phân phối có điều kiện:
>    $$I(X; Y) = \sum_{x \in \mathcal{X}} \sum_{y \in \mathcal{Y}} P_{X,Y}(x, y) \log_2 \frac{P_{Y \mid X}(y \mid x)}{P_Y(y)}.$$

> [!prf]
> 1. Biểu diễn qua phân kỳ KL:
> Khai triển $I(X; Y) = H(Y) - H(Y \mid X)$:
> $$I(X; Y) = -\sum_y P_Y(y) \log_2 P_Y(y) + \sum_{x, y} P_{X,Y}(x, y) \log_2 P_{Y \mid X}(y \mid x)$$
> $$= -\sum_{x, y} P_{X,Y}(x, y) \log_2 P_Y(y) + \sum_{x, y} P_{X,Y}(x, y) \log_2 \frac{P_{X,Y}(x, y)}{P_X(x)}$$
> $$= \sum_{x, y} P_{X,Y}(x, y) \log_2 \frac{P_{X,Y}(x, y)}{P_X(x) P_Y(y)} = D_{\mathrm{KL}}(P_{X,Y} \parallel P_X \otimes P_Y).$$
> 2. Biểu diễn qua Entropy đồng thời:
> Theo **Quy tắc Chuỗi cho Entropy**, $H(X, Y) = H(X) + H(Y \mid X) \iff H(Y \mid X) = H(X, Y) - H(X)$. Thay vào định nghĩa:
> $$I(X; Y) = H(Y) - (H(X, Y) - H(X)) = H(X) + H(Y) - H(X, Y).$$
> 3. Biểu diễn qua phân phối có điều kiện suy ra trực tiếp từ bước 1 bằng cách thay $P_{X,Y}(x, y) = P_X(x) P_{Y \mid X}(y \mid x)$.

> [!prp] (Tính Đối xứng và Tính Không âm của Thông tin Tương hỗ)
> Cho hai biến ngẫu nhiên rời rạc $X$ và $Y$:
> 1. Tính đối xứng: $I(X; Y) = I(Y; X)$.
> 2. Tính không âm: $I(X; Y) \ge 0$, dấu đẳng thức xảy ra khi và chỉ khi $X \perp\!\!\!\perp Y$.
> 3. Tự thông tin: Khi $Y = X$, ta có $I(X; X) = H(X)$.

> [!prf]
> 1. Tính đối xứng suy ra từ biểu diễn $I(X; Y) = H(X) + H(Y) - H(X, Y) = H(Y) + H(X) - H(Y, X) = I(Y; X)$.
> 2. Từ dạng $I(X; Y) = D_{\mathrm{KL}}(P_{X,Y} \parallel P_X \otimes P_Y)$, áp dụng **Bất đẳng thức Gibbs về Tính Không âm của Phân kỳ KL**, ta có $I(X; Y) \ge 0$. Đẳng thức xảy ra khi và chỉ khi $P_{X,Y} = P_X \otimes P_Y \iff X \perp\!\!\!\perp Y$.
> 3. Khi $Y = X$, ta có $H(X \mid X) = 0$, suy ra $I(X; X) = H(X) - H(X \mid X) = H(X)$.

> [!prp] (Chặn trên của Thông tin Tương hỗ)
> Với mọi cặp biến ngẫu nhiên rời rạc $X \in \mathcal{X}$ và $Y \in \mathcal{Y}$:
> $$I(X; Y) \le \min\{H(X), H(Y)\} \le \min\{\log_2 |\mathcal{X}|, \log_2 |\mathcal{Y}|\}.$$

> [!prf]
> Vì $I(X; Y) = H(X) - H(X \mid Y)$ và theo **Tính Không âm của Entropy** ta có $H(X \mid Y) \ge 0$, suy ra:
> $$I(X; Y) \le H(X).$$
> Do tính đối xứng $I(X; Y) = I(Y; X) \le H(Y)$, dẫn đến $I(X; Y) \le \min\{H(X), H(Y)\}$.
> Kết hợp với **Chặn trên của Entropy trên Không gian Hữu hạn** ($H(X) \le \log_2 |\mathcal{X}|$ và $H(Y) \le \log_2 |\mathcal{Y}|$), ta thu được bất đẳng thức vế sau.

> [!thm] (Quy tắc Chuỗi cho Thông tin Tương hỗ)
> Cho $n$ biến ngẫu nhiên rời rạc $X_1, \dots, X_n$ và biến ngẫu nhiên $Y$. Khi đó:
> $$I(X_1, \dots, X_n; Y) = \sum_{i=1}^n I(X_i; Y \mid X_1, \dots, X_{i-1}),$$
> với quy ước $I(X_1; Y \mid X_0) = I(X_1; Y)$.

> [!prf]
> Biểu diễn thông tin tương hỗ qua entropy:
> $$I(X_1, \dots, X_n; Y) = H(X_1, \dots, X_n) - H(X_1, \dots, X_n \mid Y).$$
> Áp dụng **Quy tắc Chuỗi cho Entropy** cho cả hai số hạng:
> $$H(X_1, \dots, X_n) = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}),$$
> $$H(X_1, \dots, X_n \mid Y) = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}, Y).$$
> Lấy hiệu từng cặp số hạng tương ứng:
> $$I(X_1, \dots, X_n; Y) = \sum_{i=1}^n \Big[ H(X_i \mid X_1, \dots, X_{i-1}) - H(X_i \mid X_1, \dots, X_{i-1}, Y) \Big].$$
> Theo định nghĩa thông tin tương hỗ có điều kiện, mỗi số hạng trong tổng chính là $I(X_i; Y \mid X_1, \dots, X_{i-1})$.

> [!thm] (Bất đẳng thức Xử lý Dữ liệu cho Thông tin Tương hỗ)
> Giả sử ba biến ngẫu nhiên rời rạc tạo thành một xích Markov $X \to Y \to Z$, tức $P(Z \mid X, Y) = P(Z \mid Y)$ (hay $X$ và $Z$ độc lập có điều kiện khi biết $Y$: $X \perp\!\!\!\perp Z \mid Y$). Khi đó:
> $$I(X; Z) \le I(X; Y).$$
> Mở rộng:
> 1. Nếu $X \to Y \to Z$ thì $I(X; Z) \le I(Y; Z)$.
> 2. Nếu $W \to X \to Y \to Z$ thì $I(W; Z) \le I(X; Y)$.

> [!prf]
> Xét thông tin tương hỗ đồng thời $I(X; Y, Z)$. 
> Áp dụng **Quy tắc Chuỗi cho Thông tin Tương hỗ** theo hai cách phân rã:
> 1. Phân rã theo thứ tự $(Z, Y)$:
>    $$I(X; Y, Z) = I(X; Z) + I(X; Y \mid Z).$$
> 2. Phân rã theo thứ tự $(Y, Z)$:
>    $$I(X; Y, Z) = I(X; Y) + I(X; Z \mid Y).$$
> Cân bằng hai vế:
> $$I(X; Z) + I(X; Y \mid Z) = I(X; Y) + I(X; Z \mid Y).$$
> Do $X \to Y \to Z$, biến cố $X$ và $Z$ độc lập có điều kiện khi biết $Y$, kéo theo $I(X; Z \mid Y) = 0$. Đẳng thức trở thành:
> $$I(X; Z) + I(X; Y \mid Z) = I(X; Y).$$
> Theo tính không âm của thông tin tương hỗ có điều kiện, $I(X; Y \mid Z) \ge 0$. Suy ra:
> $$I(X; Z) \le I(X; Y).$$
> 1. Do tính đối xứng, $X \to Y \to Z \iff Z \to Y \to X$. Áp dụng kết quả trên cho chuỗi đảo chiều: $I(Z; X) \le I(Z; Y) \iff I(X; Z) \le I(Y; Z)$.
> 2. Áp dụng liên tiếp hai bước: Từ $W \to X \to Y$ suy ra $I(W; Y) \le I(X; Y)$. Từ $W \to Y \to Z$ suy ra $I(W; Z) \le I(W; Y)$. Kết hợp lại ta được $I(W; Z) \le I(X; Y)$.

> [!thm] (Tính Bán cộng Một phần của Thông tin Tương hỗ)
> Cho hai vector biến ngẫu nhiên $(X_1, \dots, X_n)$ và $(Y_1, \dots, Y_n)$. Giả sử các thành phần $Y_i$ độc lập có điều kiện với nhau khi biết $(X_1, \dots, X_n)$, và mỗi $Y_i$ chỉ phụ thuộc vào $(X_1, \dots, X_n)$ thông qua $X_i$ (tức $P(y_1, \dots, y_n \mid x_1, \dots, x_n) = \prod_{i=1}^n P(y_i \mid x_i)$). Khi đó:
> $$I(X_1, \dots, X_n; Y_1, \dots, Y_n) \le \sum_{i=1}^n I(X_i; Y_i).$$

> [!prf]
> Khai triển thông tin tương hỗ qua entropy:
> $$I(X_1, \dots, X_n; Y_1, \dots, Y_n) = H(Y_1, \dots, Y_n) - H(Y_1, \dots, Y_n \mid X_1, \dots, X_n).$$
> 1. Áp dụng **Tính Bán cộng của Entropy Đồng thời** cho số hạng thứ nhất:
>    $$H(Y_1, \dots, Y_n) \le \sum_{i=1}^n H(Y_i).$$
> 2. Đối với số hạng thứ hai, từ giả thiết điều kiện hóa độc lập:
>    $$H(Y_1, \dots, Y_n \mid X_1, \dots, X_n) = \sum_{i=1}^n H(Y_i \mid X_1, \dots, X_n) = \sum_{i=1}^n H(Y_i \mid X_i).$$
> Thay hai đánh giá vào biểu thức ban đầu:
> $$I(X_1, \dots, X_n; Y_1, \dots, Y_n) \le \sum_{i=1}^n H(Y_i) - \sum_{i=1}^n H(Y_i \mid X_i) = \sum_{i=1}^n \Big[ H(Y_i) - H(Y_i \mid X_i) \Big] = \sum_{i=1}^n I(X_i; Y_i).$$

# Các Tính chất Bổ sung của Entropy và Thông tin Tương hỗ

> [!prp] (Entropy của Hàm Đo Được)
> Cho biến ngẫu nhiên rời rạc $X$ và một hàm tất định $f: \mathcal{X} \to \mathcal{Y}$. Khi đó:
> $$H(f(X)) \le H(X),$$
> dấu đẳng thức xảy ra khi và chỉ khi $f$ là một đơn ánh trên giá của $X$.

> [!prf]
> Đặt $Y = f(X)$. Vì $Y$ là hàm tất định của $X$, khi biết giá trị cụ thể của $X$, biến $Y$ hoàn toàn xác định, do đó $H(Y \mid X) = 0$.
> Áp dụng **Quy tắc Chuỗi cho Entropy** cho cặp $(X, Y)$ theo hai cách:
> $$H(X, Y) = H(X) + H(Y \mid X) = H(X) + 0 = H(X),$$
> $$H(X, Y) = H(Y) + H(X \mid Y) = H(f(X)) + H(X \mid f(X)).$$
> Cân bằng hai vế:
> $$H(X) = H(f(X)) + H(X \mid f(X)).$$
> Theo **Tính Không âm của Entropy**, $H(X \mid f(X)) \ge 0$. Suy ra:
> $$H(f(X)) \le H(X).$$
> Dấu đẳng thức xảy ra khi và chỉ khi $H(X \mid f(X)) = 0$, nghĩa là khi biết $f(X)$ ta suy ra duy nhất giá trị của $X$, tương đương $f$ là ánh xạ $1-1$ trên giá của $X$.

> [!prp] (Phép Biến đổi Bảo toàn Thông tin)
> Giả sử biến ngẫu nhiên $Y$ phụ thuộc vào $X$ chỉ thông qua hàm tất định $f(X)$ (tức $P(Y \mid X) = P(Y \mid f(X))$ hay $X \to f(X) \to Y$ tạo thành xích Markov). Khi đó:
> 1. $H(Y \mid X) = H(Y \mid f(X))$.
> 2. $I(X; Y) = I(f(X); Y)$.

> [!prf]
> 1. Đặt $F = f(X)$. Theo giả thiết, $P_{Y \mid X}(y \mid x) = P_{Y \mid F}(y \mid f(x))$. Khai triển định nghĩa entropy có điều kiện:
>    $$H(Y \mid X) = \mathbb{E}\left[ \log_2 \frac{1}{P_{Y \mid X}(Y \mid X)} \right] = \mathbb{E}\left[ \log_2 \frac{1}{P_{Y \mid F}(Y \mid f(X))} \right] = H(Y \mid f(X)).$$
> 2. Sử dụng hệ thức liên hệ của thông tin tương hỗ:
>    $$I(X; Y) = H(Y) - H(Y \mid X) = H(Y) - H(Y \mid f(X)) = I(f(X); Y).$$

> [!prp] (Tính Lõm của Entropy)
> Cho $P_1$ và $P_2$ là hai phân phối xác suất trên cùng không gian rời rạc $\mathcal{X}$. Với mọi $\lambda \in [0, 1]$, phiếm hàm entropy thỏa mãn:
> $$H(\lambda P_1 + (1 - \lambda) P_2) \ge \lambda H(P_1) + (1 - \lambda) H(P_2).$$
> Nói cách khác, $H(P)$ là một **hàm lõm** (*concave function*) theo phân phối xác suất $P$.

> [!prf]
> Xét biến ngẫu nhiên chỉ thị nhị phân $U \in \{1, 2\}$ với $P(U = 1) = \lambda$ và $P(U = 2) = 1 - \lambda$. 
> Giả sử phân phối có điều kiện của $X$ khi biết $U$ là $P(X \mid U = 1) = P_1$ và $P(X \mid U = 2) = P_2$. 
> Khi đó phân phối biên của $X$ là:
> $$P_X = \lambda P_1 + (1 - \lambda) P_2.$$
> Xét đại lượng thông tin tương hỗ $I(U; X) = H(X) - H(X \mid U)$.
> * Số hạng $H(X)$ chính là $H(\lambda P_1 + (1 - \lambda) P_2)$.
> * Số hạng $H(X \mid U)$ theo định nghĩa là:
>   $$H(X \mid U) = P(U = 1) H(X \mid U = 1) + P(U = 2) H(X \mid U = 2) = \lambda H(P_1) + (1 - \lambda) H(P_2).$$
> Do đó:
> $$I(U; X) = H(\lambda P_1 + (1 - \lambda) P_2) - \Big[ \lambda H(P_1) + (1 - \lambda) H(P_2) \Big].$$
> Theo **Tính Đối xứng và Tính Không âm của Thông tin Tương hỗ**, ta luôn có $I(U; X) \ge 0$. 
> Suy ra:
> $$H(\lambda P_1 + (1 - \lambda) P_2) \ge \lambda H(P_1) + (1 - \lambda) H(P_2).$$

> [!prp] (Tính Lồi và Tính Lõm của Thông tin Tương hỗ)
> Cho biến ngẫu nhiên $X \sim P_X$ và kênh chuyển tiếp xác suất $P_{Y \mid X}$:
> 1. Với kênh chuyển tiếp $P_{Y \mid X}$ cố định, thông tin tương hỗ $I(X; Y)$ là một hàm lõm đối với phân phối đầu vào $P_X$.
> 2. Với phân phối đầu vào $P_X$ cố định, thông tin tương hỗ $I(X; Y)$ là một **hàm lồi** (*convex function*) đối với kênh chuyển tiếp $P_{Y \mid X}$.

> [!prf]
> 1. Cố định $P_{Y \mid X}$. Khai triển $I(X; Y) = H(Y) - H(Y \mid X)$. 
> Phân phối biên $P_Y(y) = \sum_x P_X(x) P_{Y \mid X}(y \mid x)$ là một ánh xạ tuyến tính đối với $P_X$. 
> Theo **Tính Lõm của Entropy**, $H(Y)$ là hàm lõm đối với $P_Y$, do đó lõm đối với $P_X$. 
> Mặt khác, $H(Y \mid X) = \sum_x P_X(x) H(Y \mid X = x)$ là hàm tuyến tính theo $P_X$ (vì $H(Y \mid X = x)$ không phụ thuộc $P_X$). 
> Hiệu giữa một hàm lõm và một hàm tuyến tính là một hàm lõm. Suy ra $I(X; Y)$ lõm theo $P_X$.
> 
> 2. Cố định $P_X$. Xét hai kênh chuyển tiếp $P^{(1)}_{Y \mid X}$ và $P^{(2)}_{Y \mid X}$, đặt $P^{(\lambda)}_{Y \mid X} = \lambda P^{(1)}_{Y \mid X} + (1 - \lambda) P^{(2)}_{Y \mid X}$. 
> Xét biến ngẫu nhiên chọn kênh $U \in \{1, 2\}$ với $P(U = 1) = \lambda, P(U = 2) = 1 - \lambda$ độc lập với $X$.
> Áp dụng quy tắc chuỗi cho thông tin tương hỗ:
> $$I(X; Y, U) = I(X; U) + I(X; Y \mid U) = I(X; Y) + I(X; U \mid Y).$$
> Vì $X$ và $U$ độc lập nên $I(X; U) = 0$. Do đó:
> $$I(X; Y) = I(X; Y \mid U) - I(X; U \mid Y) \le I(X; Y \mid U),$$
> do $I(X; U \mid Y) \ge 0$.
> Mặt khác, $I(X; Y \mid U) = \lambda I(X; Y \mid U = 1) + (1 - \lambda) I(X; Y \mid U = 2)$. 
> Vì $I(X; Y)$ dưới kênh hỗn hợp chính là $I(X; Y)$ ở vế trái, ta thu được:
> $$I_{P^{(\lambda)}}(X; Y) \le \lambda I_{P^{(1)}}(X; Y) + (1 - \lambda) I_{P^{(2)}}(X; Y),$$
> chứng minh tính lồi đối với kênh chuyển tiếp.