
# I. Hình học của Siêu phẳng, Phân loại Tuyến tính và Bài toán Lề Cực đại

## Siêu phẳng Affine và Phân tách Không gian Euclid

Trong học máy thống kê và hình học lồi, việc phân chia các tập hợp dữ liệu nhị phân bắt đầu từ khái niệm siêu phẳng affine đóng vai trò là ranh giới quyết định phân định không gian.

> [!def] (Siêu phẳng Affine và Nửa Không gian Phân hoạch)
> Trong không gian vector Euclid $n$-chiều $\mathbb{R}^n$ trang bị tích vô hướng tiêu chuẩn $\langle u, v \rangle = u^\top v$ và chuẩn cảm sinh $\|u\| = \sqrt{u^\top u}$, một siêu phẳng affine $H$ được xác định bởi tập hợp:
> $$
> H = \{x \in \mathbb{R}^n \mid \omega^\top x + b = 0\}
> $$
> trong đó $\omega \in \mathbb{R}^n \setminus \{0\}$ là vector pháp tuyến trực giao với siêu phẳng và $b \in \mathbb{R}$ là hệ số tự do (độ lệch). Siêu phẳng $H$ phân hoạch toàn bộ không gian $\mathbb{R}^n$ thành hai nửa không gian mở đối xứng:
> $$
> H^+ = \{x \in \mathbb{R}^n \mid \omega^\top x + b > 0\}
> $$
> $$
> H^- = \{x \in \mathbb{R}^n \mid \omega^\top x + b < 0\}
> $$

> [!def] (Bài toán Phân loại Nhị phân Tuyến tính)
> Cho tập dữ liệu huấn luyện gồm $m$ mẫu quan sát $\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^m$, trong đó $x^{(i)} \in \mathbb{R}^n$ là vector đặc trưng đầu vào và $y^{(i)} \in \{-1, +1\}$ là nhãn phân lớp tương ứng. Giả thiết rằng $\mathcal{D}$ chứa đồng thời cả hai lớp nhãn.
> Quy tắc quyết định phân loại cho một điểm dữ liệu mới $x_0 \in \mathbb{R}^n$ được thiết lập dựa trên hàm dấu:
> $$
> y_0 = \operatorname{sign}(\omega^\top x_0 + b) = \begin{cases} +1, & \omega^\top x_0 + b \ge 0 \\ -1, & \omega^\top x_0 + b < 0 \end{cases}
> $$
> Tập dữ liệu $\mathcal{D}$ được gọi là phân tách tuyến tính hoàn hảo nếu tồn tại ít nhất một cặp tham số $(\omega, b)$ thỏa mãn:
> $$
> y^{(i)}(\omega^\top x^{(i)} + b) > 0, \quad \forall i = 1, \dots, m
> $$

## Khoảng cách Có dấu và Lề Hình học

Để đánh giá mức độ tin cậy của ranh giới phân loại, ta lượng hóa khoảng cách hình học từ các điểm dữ liệu tới siêu phẳng.

> [!prp] (Khoảng cách Có dấu và Lề Hình học của Mẫu Dữ liệu)
> Cho điểm $x_0 \in \mathbb{R}^n$ và siêu phẳng $H: \omega^\top x + b = 0$.
> 1. Khoảng cách có dấu $d_0$ từ $x_0$ tới siêu phẳng $H$ là:
> $$
> d_0 = \frac{\omega^\top x_0 + b}{\|\omega\|}
> $$
> 2. Lề hình học $\gamma_0$ của mẫu dữ liệu $(x_0, y_0)$ đối với siêu phẳng $H$ được xác định bởi:
> $$
> \gamma_0 = \frac{y_0(\omega^\top x_0 + b)}{\|\omega\|}
> $$

> [!prf]
> Gọi $x_p$ là hình chiếu trực giao của $x_0$ lên siêu phẳng $H$. Do vector $x_0 - x_p$ trực giao với $H$, nó cùng phương với vector pháp tuyến $\omega$. Gọi $d_0 \in \mathbb{R}$ là độ dài đại số dọc theo vector đơn vị pháp tuyến $\frac{\omega}{\|\omega\|}$, ta có biểu diễn:
> $$
> x_0 = x_p + d_0 \frac{\omega}{\|\omega\|} \iff x_p = x_0 - d_0 \frac{\omega}{\|\omega\|}
> $$
> Vì $x_p \in H$, tọa độ của $x_p$ thỏa mãn phương trình xác định siêu phẳng:
> $$
> \omega^\top x_p + b = 0 \iff \omega^\top \left( x_0 - d_0 \frac{\omega}{\|\omega\|} \right) + b = 0
> $$
> Khai triển tích vô hướng:
> $$
> \omega^\top x_0 - d_0 \frac{\omega^\top \omega}{\|\omega\|} + b = 0
> $$
> Nhận thấy $\omega^\top \omega = \|\omega\|^2$, phương trình tương đương:
> $$
> \omega^\top x_0 - d_0 \|\omega\| + b = 0 \implies d_0 = \frac{\omega^\top x_0 + b}{\|\omega\|}
> $$
> Nhân trực tiếp nhãn $y_0$ vào khoảng cách có hướng, ta thu được lề hình học:
> $$
> \gamma_0 = y_0 d_0 = \frac{y_0(\omega^\top x_0 + b)}{\|\omega\|}
> $$
> Đại lượng này mang giá trị dương khi và chỉ khi mẫu $x_0$ nằm đúng về phía nửa không gian được gán nhãn, và độ lớn của nó phản ánh khoảng cách Euclid thực tế tới ranh giới quyết định.

> [!def] (Lề Hình học của Tập Dữ liệu)
> Với tập dữ liệu $\mathcal{D} = \{(x^{(i)}, y^{(i)})\}_{i=1}^m$, lề hình học của toàn bộ tập dữ liệu đối với siêu phẳng $(\omega, b)$ là cận dưới của các lề thành phần:
> $$
> \gamma = \min_{i=1,\dots,m} \gamma^{(i)} = \min_{i=1,\dots,m} \frac{y^{(i)}(\omega^\top x^{(i)} + b)}{\|\omega\|}
> $$

> [!prp] (Tính Bất biến Tỷ lệ và Phép Chuẩn hóa Thang đo Lề)
> Lề hình học $\gamma$ bất biến qua phép nhân vô hướng của cặp tham số $(\omega, b)$ với hằng số dương tùy ý. Trên tập dữ liệu phân tách tuyến tính, ta luôn có thể chuẩn hóa thang đo sao cho:
> $$
> \min_{i=1,\dots,m} y^{(i)}(\omega^\top x^{(i)} + b) = 1
> $$
> Khi đó, độ rộng lề hình học của tập dữ liệu quy về dạng tối giản:
> $$
> \gamma = \frac{1}{\|\omega\|}
> $$

> [!prf]
> Xét phép nhân vô hướng $(\omega', b') = (k\omega, kb)$ với $k > 0$. Thay vào biểu thức lề của mẫu thứ $i$:
> $$
> \gamma^{(i)}(\omega', b') = \frac{y^{(i)}((k\omega)^\top x^{(i)} + kb)}{\|k\omega\|} = \frac{k \cdot y^{(i)}(\omega^\top x^{(i)} + b)}{k \|\omega\|} = \gamma^{(i)}(\omega, b)
> $$
> Do đó $\gamma(\omega', b') = \gamma(\omega, b)$ với mọi $k > 0$.
> Vì tập $\mathcal{D}$ phân tách tuyến tính, tồn tại $(\omega_0, b_0)$ sao cho $\hat{\gamma}_{\min} = \min_i y^{(i)}(\omega_0^\top x^{(i)} + b_0) > 0$. Lựa chọn $k = \frac{1}{\hat{\gamma}_{\min}} > 0$ và đặt $\omega = k\omega_0, b = kb_0$, ta có:
> $$
> \min_{i=1,\dots,m} y^{(i)}(\omega^\top x^{(i)} + b) = k \min_{i=1,\dots,m} y^{(i)}(\omega_0^\top x^{(i)} + b_0) = \frac{1}{\hat{\gamma}_{\min}} \cdot \hat{\gamma}_{\min} = 1
> $$
> Khi đó lề hình học của tập dữ liệu đạt giá trị:
> $$
> \gamma = \min_{i=1,\dots,m} \frac{y^{(i)}(\omega^\top x^{(i)} + b)}{\|\omega\|} = \frac{1}{\|\omega\|} \min_{i=1,\dots,m} y^{(i)}(\omega^\top x^{(i)} + b) = \frac{1}{\|\omega\|}
> $$

> [!obs] (Bản chất Hình học của Phép Chuẩn hóa)
> Phép chuẩn hóa thang đo thiết lập hai siêu phẳng biên tựa song song:
> $$
> H_1 = \{x \in \mathbb{R}^n \mid \omega^\top x + b = 1\}
> $$
> $$
> H_{-1} = \{x \in \mathbb{R}^n \mid \omega^\top x + b = -1\}
> $$
> Khoảng cách hình học giữa hai siêu phẳng biên này đúng bằng $\frac{2}{\|\omega\|}$. Tối đa hóa khoảng cách phân tách chính là việc mở rộng khoảng cách giữa hai siêu phẳng biên sao cho không có điểm dữ liệu nào lọt vào khoảng không gian phân cách ở giữa.

## Bài toán Tối ưu Nguyên thủy và Sự Tồn tại Nghiệm Duy nhất

Bài toán tối đa hóa lề hình học $\max_{\omega, b} \frac{1}{\|\omega\|}$ tương đương với việc cực tiểu hóa $\|\omega\|$, hay tương đương cực tiểu hóa hàm lồi toàn phương $\frac{1}{2}\|\omega\|^2$.

> [!thm] (Bài toán Quy hoạch Toàn phương Nguyên thủy Hard-Margin SVM)
> Giả sử tập dữ liệu $\mathcal{D}$ phân tách tuyến tính hoàn hảo. Bài toán tìm siêu phẳng phân tách tối ưu quy về bài toán quy hoạch toàn phương lồi:
> $$
> \min_{\omega \in \mathbb{R}^n, b \in \mathbb{R}} \frac{1}{2}\|\omega\|^2
> $$
> thỏa mãn hệ ràng buộc bất đẳng thức affine:
> $$
> y^{(i)}(\omega^\top x^{(i)} + b) \ge 1, \quad \forall i = 1, \dots, m
> $$
> Bài toán này luôn tồn tại duy nhất một nghiệm tối ưu toàn cục $(\omega^*, b^*)$.

> [!prf]
> Đặt không gian tích $\mathcal{V} = \mathbb{R}^n \times \mathbb{R}$ với phần tử $u = (\omega, b)$ và hàm mục tiêu $f(u) = \frac{1}{2}\|\omega\|^2$. Tập nghiệm khả thi được xác định bởi:
> $$
> \mathcal{C} = \{(\omega, b) \in \mathbb{R}^n \times \mathbb{R} \mid y^{(i)}(\omega^\top x^{(i)} + b) \ge 1, \; \forall i = 1, \dots, m\}
> $$
> 
> Bước 1: Tính lồi, đóng và khác rỗng của tập khả thi $\mathcal{C}$.
> Với mỗi $i \in \{1, \dots, m\}$, xét phiếm hàm affine $A_i(\omega, b) = y^{(i)}(\omega^\top x^{(i)} + b) - 1$. Do $A_i$ liên tục, tập mức $C_i = \{(\omega, b) \in \mathcal{V} \mid A_i(\omega, b) \ge 0\}$ là một nửa không gian affine đóng. Tập khả thi $\mathcal{C} = \bigcap_{i=1}^m C_i$ là giao của hữu hạn các nửa không gian đóng nên $\mathcal{C}$ là tập lồi và đóng trong $\mathcal{V}$. Do dữ liệu phân tách tuyến tính, tồn tại $(\omega, b)$ chuẩn hóa thỏa mãn toàn bộ hệ ràng buộc, suy ra $\mathcal{C} \ne \emptyset$.
> 
> Bước 2: Sự tồn tại và tính duy nhất của vector pháp tuyến $\omega^*$.
> Xét phép chiếu trực giao $\pi_\omega: \mathcal{V} \to \mathbb{R}^n$ với $\pi_\omega(\omega, b) = \omega$. Đặt ảnh của tập khả thi qua phép chiếu là $\Omega = \pi_\omega(\mathcal{C}) \subset \mathbb{R}^n$. Tập $\Omega$ là tập lồi, đóng và khác rỗng trong $\mathbb{R}^n$. 
> Do $\mathcal{D}$ chứa cả hai lớp nhãn, vector $\omega = 0$ không thể thuộc $\Omega$ (vì nếu $\omega = 0$ dẫn đến mâu thuẫn $b \ge 1$ và $-b \ge 1$, tức $1 \le b \le -1$). Do đó gốc tọa độ $0 \notin \Omega$.
> Bài toán tối ưu theo $\omega$ quy về:
> $$
> \min_{\omega \in \Omega} \frac{1}{2}\|\omega\|^2
> $$
> Đây là bài toán tìm hình chiếu của gốc tọa độ lên tập lồi đóng $\Omega$. Theo Định lý hình chiếu trên không gian Hilbert, tồn tại duy nhất một vector $\omega^* \in \Omega$ thỏa mãn:
> $$
> \|\omega^*\| = \inf_{\omega \in \Omega} \|\omega\|
> $$
> 
> Bước 3: Sự tồn tại và tính duy nhất của hệ số tự do $b^*$.
> Cố định vector tối ưu $\omega^*$, hệ ràng buộc khả thi đối với biến vô hướng $b$ trở thành:
> $$
> \begin{cases} b \ge 1 - \omega^{*\top} x^{(i)}, & \forall i: y^{(i)} = +1 \\ b \le -1 - \omega^{*\top} x^{(j)}, & \forall j: y^{(j)} = -1 \end{cases}
> $$
> Đặt các chặn giới hạn:
> $$
> b_{\min} = \max_{i: y^{(i)} = +1} (1 - \omega^{*\top} x^{(i)})
> $$
> $$
> b_{\max} = \min_{j: y^{(j)} = -1} (-1 - \omega^{*\top} x^{(j)})
> $$
> Miền khả thi của $b$ là đoạn đóng $[b_{\min}, b_{\max}]$. Giả sử phản chứng $b_{\min} < b_{\max}$. Khi đó tồn tại khoảng mở các giá trị của $b$ mà không có điểm dữ liệu nào chạm vào biên lề, cho phép biến thiên mở rộng lề hình học và thu nhỏ $\|\omega^*\|$, mâu thuẫn với tính cực tiểu ngặt của $\|\omega^*\|$. Do đó tại trạng thái lề cực đại, hai biên chạm nhau: $b_{\min} = b_{\max}$, xác định duy nhất giá trị của $b^*$:
> $$
> b^* = -\frac{\max_{j: y^{(j)} = -1} (\omega^{*\top} x^{(j)}) + \min_{i: y^{(i)} = +1} (\omega^{*\top} x^{(i)})}{2}
> $$
> Do đó, nghiệm tối ưu $(\omega^*, b^*)$ tồn tại và duy nhất.

# II. Cơ sở Lý thuyết Tối ưu Lồi và Đối ngẫu Lagrange

## Hàm Đối ngẫu Lagrange và Định lý Đối ngẫu Yếu

Để giải bài toán tối ưu có ràng buộc, phương pháp đối ngẫu Lagrange chuyển đổi bài toán tìm kiếm từ không gian tham số nguyên thủy sang không gian các nhân tử đối ngẫu.

> [!def] (Hàm Lagrange và Hàm Đối ngẫu Tổng quát)
> Xét bài toán tối ưu với hàm mục tiêu $f: \mathbb{R}^n \to \mathbb{R}$, các ràng buộc bất đẳng thức $g_i(\omega) \le 0$ ($i = 1, \dots, k$) và ràng buộc đẳng thức affine $h_j(\omega) = a_j^\top \omega - b_j = 0$ ($j = 1, \dots, l$) trên miền lồi $\mathcal{D}$.
> Hàm Lagrange $\mathcal{L}: \mathbb{R}^n \times \mathbb{R}^k \times \mathbb{R}^l \to \mathbb{R}$ được xác định bởi:
> $$
> \mathcal{L}(\omega, \alpha, \beta) = f(\omega) + \sum_{i=1}^k \alpha_i g_i(\omega) + \sum_{j=1}^l \beta_j h_j(\omega)
> $$
> với các nhân tử Lagrange $\alpha_i \ge 0$ và $\beta_j \in \mathbb{R}$.
> Hàm đối ngẫu Lagrange $\mathcal{G}: \mathbb{R}^k \times \mathbb{R}^l \to \mathbb{R} \cup \{-\infty\}$ được định nghĩa là cận dưới đúng của hàm Lagrange theo biến nguyên thủy:
> $$
> \mathcal{G}(\alpha, \beta) = \inf_{\omega \in \mathcal{D}} \mathcal{L}(\omega, \alpha, \beta)
> $$

> [!prp] (Tính Lõm Tự nhiên của Hàm Đối ngẫu)
> Hàm đối ngẫu $\mathcal{G}(\alpha, \beta)$ luôn là một hàm lõm đối với các biến đối ngẫu $(\alpha, \beta)$, kể cả khi hàm mục tiêu $f$ hoặc các ràng buộc $g_i$ ban đầu không phải là hàm lồi.

> [!prf]
> Với mỗi điểm $\omega \in \mathcal{D}$ cố định, hàm số $F_\omega(\alpha, \beta) = \mathcal{L}(\omega, \alpha, \beta)$ là một hàm affine theo $(\alpha, \beta)$:
> $$
> F_\omega(\alpha, \beta) = f(\omega) + \sum_{i=1}^k \alpha_i g_i(\omega) + \sum_{j=1}^l \beta_j h_j(\omega)
> $$
> Hàm đối ngẫu $\mathcal{G}(\alpha, \beta) = \inf_{\omega \in \mathcal{D}} F_\omega(\alpha, \beta)$ là cận dưới đúng của một họ các hàm affine. Lấy hai bộ tham số bất kỳ $(\alpha^{(1)}, \beta^{(1)})$, $(\alpha^{(2)}, \beta^{(2)})$ và số thực $\theta \in [0, 1]$:
> $$
> \mathcal{G}(\theta \alpha^{(1)} + (1-\theta)\alpha^{(2)}, \theta \beta^{(1)} + (1-\theta)\beta^{(2)}) = \inf_{\omega \in \mathcal{D}} \left[ \theta F_\omega(\alpha^{(1)}, \beta^{(1)}) + (1-\theta) F_\omega(\alpha^{(2)}, \beta^{(2)}) \right]
> $$
> Do cận dưới đúng của một tổng không nhỏ hơn tổng các cận dưới đúng:
> $$
> \inf_{\omega \in \mathcal{D}} \left[ \theta F_\omega(\alpha^{(1)}, \beta^{(1)}) + (1-\theta) F_\omega(\alpha^{(2)}, \beta^{(2)}) \right] \ge \theta \inf_{\omega \in \mathcal{D}} F_\omega(\alpha^{(1)}, \beta^{(1)}) + (1-\theta) \inf_{\omega \in \mathcal{D}} F_\omega(\alpha^{(2)}, \beta^{(2)})
> $$
> Suy ra:
> $$
> \mathcal{G}(\theta \alpha^{(1)} + (1-\theta)\alpha^{(2)}, \theta \beta^{(1)} + (1-\theta)\beta^{(2)}) \ge \theta \mathcal{G}(\alpha^{(1)}, \beta^{(1)}) + (1-\theta) \mathcal{G}(\alpha^{(2)}, \beta^{(2)})
> $$
> Chứng minh $\mathcal{G}$ là hàm lõm trên toàn miền xác định.

> [!thm] (Định lý Đối ngẫu Yếu - Weak Duality)
> Với mọi vector đối ngẫu khả thi $\alpha \ge 0$ và $\beta \in \mathbb{R}^l$, hàm đối ngẫu Lagrange luôn thiết lập một cận dưới cho giá trị tối ưu $p^*$ của bài toán nguyên thủy:
> $$
> \mathcal{G}(\alpha, \beta) \le p^*
> $$
> Gọi $d^* = \sup_{\alpha \ge 0, \beta} \mathcal{G}(\alpha, \beta)$ là giá trị tối ưu của bài toán đối ngẫu, ta luôn có hệ thức đối ngẫu yếu:
> $$
> d^* \le p^*
> $$

> [!prf]
> Giả sử $\tilde{\omega} \in \mathcal{D}$ là một điểm khả thi bất kỳ của bài toán nguyên thủy, tức $g_i(\tilde{\omega}) \le 0, \forall i$ và $h_j(\tilde{\omega}) = 0, \forall j$. Do $\alpha_i \ge 0$, ta có $\alpha_i g_i(\tilde{\omega}) \le 0$, dẫn đến:
> $$
> \sum_{i=1}^k \alpha_i g_i(\tilde{\omega}) + \sum_{j=1}^l \beta_j h_j(\tilde{\omega}) \le 0
> $$
> Cộng $f(\tilde{\omega})$ vào hai vế:
> $$
> \mathcal{L}(\tilde{\omega}, \alpha, \beta) = f(\tilde{\omega}) + \sum_{i=1}^k \alpha_i g_i(\tilde{\omega}) + \sum_{j=1}^l \beta_j h_j(\tilde{\omega}) \le f(\tilde{\omega})
> $$
> Theo định nghĩa của cận dưới đúng:
> $$
> \mathcal{G}(\alpha, \beta) = \inf_{\omega \in \mathcal{D}} \mathcal{L}(\omega, \alpha, \beta) \le \mathcal{L}(\tilde{\omega}, \alpha, \beta) \le f(\tilde{\omega})
> $$
> Lấy infimum theo toàn bộ miền khả thi nguyên thủy:
> $$
> \mathcal{G}(\alpha, \beta) \le \inf \{f(\tilde{\omega}) \mid \tilde{\omega} \text{ khả thi}\} = p^*
> $$
> Bất đẳng thức đúng với mọi $\alpha \ge 0$ và $\beta \in \mathbb{R}^l$. Lấy supremum theo toàn bộ miền khả thi đối ngẫu, ta thu được $d^* \le p^*$.

## Quy chuẩn Slater, Độ lệch bù và Hệ Điều kiện KKT

> [!thm] (Quy chuẩn Slater và Điều kiện Đối ngẫu Mạnh)
> Đối với bài toán tối ưu lồi, nếu tồn tại điểm $\omega_0$ thuộc phần trong tương đối của tập xác định ($\omega_0 \in \operatorname{relint} \mathcal{D}$) thỏa mãn chặt các ràng buộc bất đẳng thức:
> $$
> g_i(\omega_0) < 0, \quad \forall i = 1, \dots, k
> $$
> $$
> h_j(\omega_0) = 0, \quad \forall j = 1, \dots, l
> $$
> thì đối ngẫu mạnh xảy ra: $d^* = p^*$. Khi tất cả các hàm ràng buộc bất đẳng thức $g_i$ là hàm affine, điều kiện Slater chỉ đòi hỏi tồn tại điểm khả thi $\omega_0 \in \operatorname{relint} \mathcal{D}$ thỏa mãn $g_i(\omega_0) \le 0, \forall i$.

> [!thm] (Định lý Độ lệch bù - Complementary Slackness)
> Giả sử đối ngẫu mạnh được thỏa mãn ($p^* = d^*$). Gọi $\omega^*$ là nghiệm tối ưu nguyên thủy và $(\alpha^*, \beta^*)$ là nghiệm tối ưu đối ngẫu. Khi đó:
> $$
> \alpha_i^* g_i(\omega^*) = 0, \quad \forall i = 1, \dots, k
> $$

> [!prf]
> Sử dụng tính chất đối ngẫu mạnh kết hợp định nghĩa hàm đối ngẫu:
> $$
> f(\omega^*) = p^* = d^* = \mathcal{G}(\alpha^*, \beta^*) = \inf_{\omega \in \mathcal{D}} \left( f(\omega) + \sum_{i=1}^k \alpha_i^* g_i(\omega) + \sum_{j=1}^l \beta_j^* h_j(\omega) \right)
> $$
> Do $\omega^*$ là điểm khả thi nguyên thủy thuộc $\mathcal{D}$:
> $$
> \mathcal{G}(\alpha^*, \beta^*) \le f(\omega^*) + \sum_{i=1}^k \alpha_i^* g_i(\omega^*) + \sum_{j=1}^l \beta_j^* h_j(\omega^*)
> $$
> Do $h_j(\omega^*) = 0$ và $\alpha_i^* g_i(\omega^*) \le 0$ với mọi $i$, ta có chuỗi bất đẳng thức kẹp:
> $$
> f(\omega^*) = \mathcal{G}(\alpha^*, \beta^*) \le f(\omega^*) + \sum_{i=1}^k \alpha_i^* g_i(\omega^*) \le f(\omega^*)
> $$
> Đẳng thức xảy ra trên toàn chuỗi buộc số hạng trung gian triệt tiêu:
> $$
> \sum_{i=1}^k \alpha_i^* g_i(\omega^*) = 0
> $$
> Vì $\alpha_i^* \ge 0$ và $g_i(\omega^*) \le 0$, tích $\alpha_i^* g_i(\omega^*) \le 0$ với mọi $i$. Tổng các số hạng không dương bằng $0$ khi và chỉ khi từng số hạng đồng thời bằng $0$:
> $$
> \alpha_i^* g_i(\omega^*) = 0, \quad \forall i = 1, \dots, k
> $$
> Đồng thời, $\omega^*$ là điểm cực tiểu toàn cục của hàm Lagrange $\mathcal{L}(\omega, \alpha^*, \beta^*)$ theo biến $\omega$.

> [!thm] (Hệ Điều kiện Karush-Kuhn-Tucker - KKT)
> Xét bài toán tối ưu với các hàm $f, g_i, h_j$ khả vi liên tục.
> 1. Tính cần thiết: Nếu bài toán đạt đối ngẫu mạnh, thì cặp nghiệm tối ưu nguyên thủy - đối ngẫu $(\omega^*, \alpha^*, \beta^*)$ bắt buộc phải thỏa mãn hệ điều kiện KKT:
>    * Điều kiện dừng (Stationarity): $\nabla f(\omega^*) + \sum_{i=1}^k \alpha_i^* \nabla g_i(\omega^*) + \sum_{j=1}^l \beta_j^* \nabla h_j(\omega^*) = 0$
>    * Khả thi nguyên thủy (Primal Feasibility): $g_i(\omega^*) \le 0, \; h_j(\omega^*) = 0, \; \forall i, j$
>    * Khả thi đối ngẫu (Dual Feasibility): $\alpha_i^* \ge 0, \; \forall i$
>    * Độ lệch bù (Complementary Slackness): $\alpha_i^* g_i(\omega^*) = 0, \; \forall i$
> 2. Tính đủ cho bài toán lồi: Nếu bài toán nguyên thủy là một bài toán tối ưu lồi, thì hệ điều kiện KKT là điều kiện cần và đủ cho tính tối ưu. Bất kỳ bộ điểm nào thỏa mãn đồng thời bốn điều kiện KKT trên thì điểm nguyên thủy là nghiệm tối ưu toàn cục và khoảng cách đối ngẫu bằng $0$.

> [!prf]
> Ta chứng minh tính đủ. Giả sử bộ điểm $(\tilde{\omega}, \tilde{\alpha}, \tilde{\beta})$ thỏa mãn đồng thời bốn điều kiện KKT.
> Xét hàm Lagrange đối với các tham số đối ngẫu cố định $\tilde{\alpha}, \tilde{\beta}$:
> $$
> \mathcal{L}(\omega, \tilde{\alpha}, \tilde{\beta}) = f(\omega) + \sum_{i=1}^k \tilde{\alpha}_i g_i(\omega) + \sum_{j=1}^l \tilde{\beta}_j h_j(\omega)
> $$
> Do $f$ và các hàm $g_i$ lồi, $\tilde{\alpha}_i \ge 0$, và các hàm $h_j$ là affine, hàm $\mathcal{L}(\omega, \tilde{\alpha}, \tilde{\beta})$ là hàm lồi khả vi theo biến $\omega$. Điều kiện dừng chỉ ra rằng:
> $$
> \nabla_\omega \mathcal{L}(\tilde{\omega}, \tilde{\alpha}, \tilde{\beta}) = 0
> $$
> Đối với hàm lồi khả vi, gradient triệt tiêu xác lập điểm cực tiểu toàn cục:
> $$
> \mathcal{G}(\tilde{\alpha}, \tilde{\beta}) = \inf_{\omega \in \mathcal{D}} \mathcal{L}(\omega, \tilde{\alpha}, \tilde{\beta}) = \mathcal{L}(\tilde{\omega}, \tilde{\alpha}, \tilde{\beta})
> $$
> Áp dụng tính khả thi nguyên thủy $h_j(\tilde{\omega}) = 0$ và độ lệch bù $\tilde{\alpha}_i g_i(\tilde{\omega}) = 0$:
> $$
> \mathcal{L}(\tilde{\omega}, \tilde{\alpha}, \tilde{\beta}) = f(\tilde{\omega}) + \sum_{i=1}^k \tilde{\alpha}_i g_i(\tilde{\omega}) + \sum_{j=1}^l \tilde{\beta}_j h_j(\tilde{\omega}) = f(\tilde{\omega})
> $$
> Do đó $\mathcal{G}(\tilde{\alpha}, \tilde{\beta}) = f(\tilde{\omega})$. Kết hợp với Định lý Đối ngẫu Yếu $\mathcal{G}(\tilde{\alpha}, \tilde{\beta}) \le d^* \le p^* \le f(\tilde{\omega})$, ta suy ra $f(\tilde{\omega}) = p^*$, $\mathcal{G}(\tilde{\alpha}, \tilde{\beta}) = d^*$, và $p^* = d^*$. Bộ nghiệm đạt tối ưu toàn cục.

# III. Dạng Đối ngẫu trong Hard-Margin SVM và Bản chất Vector Hỗ trợ

## Thiết lập Hàm Lagrange và Dẫn xuất Bài toán Đối ngẫu

Áp dụng bộ khung đối ngẫu vào bài toán SVM lề cứng, ta liên kết mỗi ràng buộc $1 - y^{(i)}(\omega^\top x^{(i)} + b) \le 0$ với nhân tử Lagrange $\alpha_i \ge 0$.

> [!def] (Hàm Lagrange của SVM Lề Cứng)
> Hàm Lagrange $\mathcal{L}: \mathbb{R}^n \times \mathbb{R} \times \mathbb{R}^m_{\ge 0} \to \mathbb{R}$ được xác định bởi:
> $$
> \mathcal{L}(\omega, b, \alpha) = \frac{1}{2} \|\omega\|^2 - \sum_{i=1}^m \alpha_i \left[ y^{(i)}(\omega^\top x^{(i)} + b) - 1 \right]
> $$

> [!thm] (Bài toán Quy hoạch Toàn phương Đối ngẫu SVM)
> Nghiệm đối ngẫu $\alpha^*$ là nghiệm cực đại của bài toán quy hoạch toàn phương lõm:
> $$
> \max_{\alpha \in \mathbb{R}^m} \mathcal{G}(\alpha) = \sum_{i=1}^m \alpha_i - \frac{1}{2} \sum_{i=1}^m \sum_{j=1}^m \alpha_i \alpha_j y^{(i)} y^{(j)} (x^{(i)})^\top x^{(j)}
> $$
> thỏa mãn hệ ràng buộc:
> $$
> \alpha_i \ge 0, \quad \forall i = 1, \dots, m
> $$
> $$
> \sum_{i=1}^m \alpha_i y^{(i)} = 0
> $$

> [!prf]
> Hàm đối ngẫu Lagrange là cận dưới đúng của $\mathcal{L}$ theo các biến nguyên thủy:
> $$
> \mathcal{G}(\alpha) = \inf_{\omega \in \mathbb{R}^n, b \in \mathbb{R}} \mathcal{L}(\omega, b, \alpha)
> $$
> Do $\mathcal{L}(\omega, b, \alpha)$ khả vi và lồi chặt theo biến $\omega$, affine theo biến $b$, điểm dừng thỏa mãn điều kiện KKT:
> $$
> \nabla_\omega \mathcal{L}(\omega, b, \alpha) = \omega - \sum_{i=1}^m \alpha_i y^{(i)} x^{(i)} = 0 \implies \omega = \sum_{i=1}^m \alpha_i y^{(i)} x^{(i)}
> $$
> $$
> \frac{\partial \mathcal{L}}{\partial b}(\omega, b, \alpha) = -\sum_{i=1}^m \alpha_i y^{(i)} = 0 \implies \sum_{i=1}^m \alpha_i y^{(i)} = 0
> $$
> Thế các hệ thức dừng vào hàm Lagrange:
> $$
> \sum_{i=1}^m \alpha_i y^{(i)} (\omega^\top x^{(i)} + b) = \omega^\top \left( \sum_{i=1}^m \alpha_i y^{(i)} x^{(i)} \right) + b \sum_{i=1}^m \alpha_i y^{(i)} = \|\omega\|^2 + 0 = \|\omega\|^2
> $$
> Khi đó:
> $$
> \mathcal{L}(\omega, b, \alpha) = \frac{1}{2}\|\omega\|^2 - \|\omega\|^2 + \sum_{i=1}^m \alpha_i = \sum_{i=1}^m \alpha_i - \frac{1}{2}\|\omega\|^2
> $$
> Khai triển $\|\omega\|^2$ qua dạng tích vô hướng:
> $$
> \|\omega\|^2 = \left( \sum_{i=1}^m \alpha_i y^{(i)} x^{(i)} \right)^\top \left( \sum_{j=1}^m \alpha_j y^{(j)} x^{(j)} \right) = \sum_{i=1}^m \sum_{j=1}^m \alpha_i \alpha_j y^{(i)} y^{(j)} (x^{(i)})^\top x^{(j)}
> $$
> Thay vào biểu thức của $\mathcal{L}$, ta thu được hàm đối ngẫu $\mathcal{G}(\alpha)$. Kết hợp với điều kiện $\alpha_i \ge 0$ và $\sum_{i=1}^m \alpha_i y^{(i)} = 0$, bài toán đối ngẫu được thiết lập hoàn tất.

> [!obs] (Cấu trúc Tích Vô hướng trong Hàm Mục tiêu Đối ngẫu)
> Hàm mục tiêu đối ngẫu $\mathcal{G}(\alpha)$ và ràng buộc phụ thuộc hoàn toàn vào tích vô hướng $(x^{(i)})^\top x^{(j)}$ giữa các cặp điểm dữ liệu mà không cần tham chiếu tường minh tới vector trọng số $\omega$. Điều này cho phép áp dụng kỹ thuật hạt nhân để giải quyết các bài toán phi tuyến phức tạp.

## Độ lệch bù KKT và Bản chất Hình học của Vector Hỗ trợ

> [!prp] (Độ lệch bù KKT và Tính Thưa của Nghiệm)
> Tại điểm tối ưu, điều kiện độ lệch bù KKT đòi hỏi:
> $$
> \alpha_i^* \left[ y^{(i)}(\omega^{*\top} x^{(i)} + b^*) - 1 \right] = 0, \quad \forall i = 1, \dots, m
> $$
> Từ đây, tập mẫu dữ liệu được phân hoạch thành hai tập rời rạc:
> 1. Tập các điểm ngoài lề: $y^{(i)}(\omega^{*\top} x^{(i)} + b^*) > 1 \implies \alpha_i^* = 0$.
> 2. Tập các Vector Hỗ trợ $\mathcal{S}$: $\alpha_i^* > 0 \implies y^{(i)}(\omega^{*\top} x^{(i)} + b^*) = 1$.

> [!prf]
> Tích $\alpha_i^* [y^{(i)}(\omega^{*\top} x^{(i)} + b^*) - 1] = 0$ đòi hỏi ít nhất một trong hai thừa số phải bằng 0.
> Nếu điểm $x^{(i)}$ thỏa mãn nghiêm ngặt $y^{(i)}(\omega^{*\top} x^{(i)} + b^*) > 1$, thừa số thứ hai khác 0 buộc $\alpha_i^* = 0$.
> Ngược lại, nếu $\alpha_i^* > 0$, thừa số thứ hai buộc phải triệt tiêu: $y^{(i)}(\omega^{*\top} x^{(i)} + b^*) = 1$. Điều này chứng minh rằng $x^{(i)}$ nằm chính xác trên một trong hai siêu phẳng biên lề:
> $$
> H_{\pm} = \{x \in \mathbb{R}^n \mid \omega^{*\top} x + b^* = \pm 1\}
> $$

> [!obs] (Biểu diễn Thưa của Vector Pháp tuyến)
> Từ kết quả độ lệch bù, vector pháp tuyến tối ưu $\omega^*$ hoàn toàn được biểu diễn qua tập con các Vector Hỗ trợ $\mathcal{S} = \{i \in \{1, \dots, m\} \mid \alpha_i^* > 0\}$:
> $$
> \omega^* = \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} x^{(i)}
> $$
> Nghiệm đối ngẫu mang tính thưa: các điểm ngoài lề có $\alpha_i^* = 0$ hoàn toàn không tham gia vào cấu trúc của siêu phẳng. Nếu loại bỏ tất cả các điểm không thuộc tập $\mathcal{S}$, siêu phẳng nghiệm thu được không thay đổi.

> [!thm] (Xác định Hệ số Tự do Tối ưu)
> Với mọi chỉ số $k \in \mathcal{S}$, hệ số tự do $b^*$ được xác định giải tích bởi:
> $$
> b^* = y^{(k)} - \omega^{*\top} x^{(k)}
> $$
> Để đảm bảo tính ổn định số học trong thực nghiệm tính toán, $b^*$ được tính bằng trung bình cộng trên toàn bộ tập $\mathcal{S}$:
> $$
> b^* = \frac{1}{|\mathcal{S}|} \sum_{k \in \mathcal{S}} \left( y^{(k)} - \omega^{*\top} x^{(k)} \right)
> $$

> [!prf]
> Với mỗi $k \in \mathcal{S}$, do $x^{(k)}$ nằm trên biên lề, ta có $y^{(k)}(\omega^{*\top} x^{(k)} + b^*) = 1$. Vì $y^{(k)} \in \{-1, +1\}$, nhân hai vế với $y^{(k)}$ (chú ý $(y^{(k)})^2 = 1$):
> $$
> \omega^{*\top} x^{(k)} + b^* = y^{(k)} \implies b^* = y^{(k)} - \omega^{*\top} x^{(k)}
> $$
> Lấy trung bình cộng đẳng thức trên với mọi $k \in \mathcal{S}$, ta thu được công thức ước lượng ổn định số học của $b^*$.

> [!def] (Hàm Quyết định Tuyến tính Đối ngẫu)
> Hàm quyết định phân loại cho mẫu kiểm thử mới $x \in \mathbb{R}^n$ được biểu diễn trực tiếp qua tập Vector Hỗ trợ:
> $$
> f(x) = \operatorname{sign}\left( \omega^{*\top} x + b^* \right) = \operatorname{sign}\left( \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} (x^{(i)})^\top x + b^* \right)
> $$

# IV. Nền tảng Giải tích Hàm và Kernel-Based SVM

## Ánh xạ Đặc trưng và Sự Bùng nổ Chiều

Khi dữ liệu không thể phân tách tuyến tính trong không gian đầu vào ban đầu, phương pháp hạt nhân giải quyết bài toán bằng cách ánh xạ phi tuyến dữ liệu sang một không gian đặc trưng có số chiều cao hơn.

> [!def] (Ánh xạ Đặc trưng vào Không gian Hilbert)
> Giả sử không gian đầu vào là tập $\mathcal{X} \subseteq \mathbb{R}^n$. Một ánh xạ đặc trưng là hàm số:
> $$
> \phi: \mathcal{X} \to \mathcal{F}
> $$
> biến đổi mỗi mẫu dữ liệu $x \in \mathcal{X}$ thành một vector đặc trưng $\phi(x)$ trong không gian Hilbert thực $\mathcal{F}$ trang bị tích vô hướng $\langle \cdot, \cdot \rangle_\mathcal{F}$ và chuẩn cảm sinh $\|\cdot\|_\mathcal{F} = \sqrt{\langle \cdot, \cdot \rangle_\mathcal{F}}$.

> [!obs] (Nghịch lý Chiều số và Giới hạn Tính toán Tường minh)
> Nếu số chiều $\dim(\mathcal{F}) = d' \gg n$ hoặc đạt vô hạn, việc tính toán trực tiếp tọa độ của vector $\phi(x)$ đòi hỏi chi phí lưu trữ và thời gian tính toán bùng nổ theo cấp số mũ. Tuy nhiên, thuật toán SVM đối ngẫu chỉ đòi hỏi đánh giá tích vô hướng $\langle \phi(x), \phi(z) \rangle_\mathcal{F}$. Kỹ thuật hàm hạt nhân cho phép đánh giá tích vô hướng này thông qua một hàm số hai biến xác định trực tiếp trên miền $\mathcal{X}$.

## Khái niệm Hàm Hạt nhân và Định lý Mercer

> [!def] (Hàm Hạt nhân - Kernel Function)
> Một hàm số $K: \mathcal{X} \times \mathcal{X} \to \mathbb{R}$ được gọi là một hàm hạt nhân hợp lệ ứng với ánh xạ $\phi: \mathcal{X} \to \mathcal{F}$ nếu với mọi cặp điểm $x, z \in \mathcal{X}$:
> $$
> K(x, z) = \langle \phi(x), \phi(z) \rangle_\mathcal{F}
> $$

> [!thm] (Tính Bán Xác định Dương của Ma trận Gram)
> Với bất kỳ tập hợp hữu hạn các điểm dữ liệu $\{x^{(1)}, \dots, x^{(m)}\} \subset \mathcal{X}$, ma trận Gram $K \in \mathbb{R}^{m \times m}$ có các phần tử $K_{ij} = K(x^{(i)}, x^{(j)})$ luôn là ma trận đối xứng và bán xác định dương, ký hiệu $K \succeq 0$.

> [!prf]
> Tính đối xứng của ma trận Gram suy ra từ tính đối xứng của tích vô hướng trên không gian Hilbert thực $\mathcal{F}$:
> $$
> K_{ij} = \langle \phi(x^{(i)}), \phi(x^{(j)}) \rangle_\mathcal{F} = \langle \phi(x^{(j)}), \phi(x^{(i)}) \rangle_\mathcal{F} = K_{ji}
> $$
> Để chứng minh tính bán xác định dương, xét một vector hệ số tùy ý $c = (c_1, \dots, c_m)^\top \in \mathbb{R}^m$. Khai triển dạng toàn phương:
> $$
> c^\top K c = \sum_{i=1}^m \sum_{j=1}^m c_i c_j K_{ij} = \sum_{i=1}^m \sum_{j=1}^m c_i c_j \langle \phi(x^{(i)}), \phi(x^{(j)}) \rangle_\mathcal{F}
> $$
> Sử dụng tính song tuyến tính của tích vô hướng:
> $$
> c^\top K c = \left\langle \sum_{i=1}^m c_i \phi(x^{(i)}), \sum_{j=1}^m c_j \phi(x^{(j)}) \right\rangle_\mathcal{F} = \left\| \sum_{i=1}^m c_i \phi(x^{(i)}) \right\|_\mathcal{F}^2 \ge 0
> $$
> Do chuẩn luôn không âm, $c^\top K c \ge 0$ với mọi $c \in \mathbb{R}^m$, chứng minh $K \succeq 0$.

> [!def] (Không gian Hàm Khả tích Bình phương)
> Cho tập compact $\mathcal{X} \subset \mathbb{R}^n$. Không gian $L^2(\mathcal{X})$ là không gian các hàm số đo được $q: \mathcal{X} \to \mathbb{R}$ thỏa mãn:
> $$
> \int_\mathcal{X} q(x)^2 dx < \infty
> $$
> Không gian này là một không gian Hilbert với tích vô hướng $\langle q_1, q_2 \rangle_{L^2} = \int_\mathcal{X} q_1(x) q_2(x) dx$.

> [!thm] (Định lý Mercer Dạng Toán tử Tích phân)
> Giả sử $\mathcal{X} \subset \mathbb{R}^n$ là một tập compact và $K: \mathcal{X} \times \mathcal{X} \to \mathbb{R}$ là hàm liên tục, đối xứng. Xét toán tử tích phân tuyến tính $T_K: L^2(\mathcal{X}) \to L^2(\mathcal{X})$ xác định bởi $(T_K q)(x) = \int_\mathcal{X} K(x, z) q(z) dz$.
> Điều kiện cần và đủ để tồn tại một không gian Hilbert $\mathcal{F}$ và ánh xạ liên tục $\phi: \mathcal{X} \to \mathcal{F}$ sao cho $K(x, z) = \langle \phi(x), \phi(z) \rangle_\mathcal{F}$ là toán tử $T_K$ bán xác định dương, tức thỏa mãn:
> $$
> \int_\mathcal{X} \int_\mathcal{X} q(x) K(x, z) q(z) dx dz \ge 0, \quad \forall q \in L^2(\mathcal{X})
> $$
> Khi đó, tồn tại cơ sở trực chuẩn $\{\psi_k\}_{k=1}^\infty$ của $L^2(\mathcal{X})$ và dãy giá trị riêng không âm $\lambda_k \ge 0$ sao cho chuỗi hàm hội tụ đều và tuyệt đối:
> $$
> K(x, z) = \sum_{k=1}^\infty \lambda_k \psi_k(x) \psi_k(z)
> $$
> Phân rã này cho phép xác định trực tiếp ánh xạ đặc trưng $\phi(x) = (\sqrt{\lambda_1} \psi_1(x), \sqrt{\lambda_2} \psi_2(x), \dots)^\top \in \ell^2$.

> [!prp] (Tính Bao đóng của Họ Hàm Hạt nhân Hợp lệ)
> Cho $K_1, K_2: \mathcal{X} \times \mathcal{X} \to \mathbb{R}$ là các hàm hạt nhân Mercer hợp lệ, và $c > 0$ là hằng số. Khi đó, các hàm sau cũng là các hàm hạt nhân hợp lệ:
> 1. Tổng trực tiếp: $K(x, z) = K_1(x, z) + K_2(x, z)$.
> 2. Nhân vô hướng dương: $K(x, z) = c K_1(x, z)$.
> 3. Tích trực tiếp: $K(x, z) = K_1(x, z) K_2(x, z)$.
> 4. Đa thức hệ số không âm: $K(x, z) = \sum_{k=0}^d a_k (K_1(x, z))^k$ với $a_k \ge 0$.

> [!prf]
> Ta chứng minh tính đóng qua tích trực tiếp bằng lý thuyết ma trận Gram. Với tập điểm tùy ý $\{x^{(1)}, \dots, x^{(m)}\}$, gọi $A, B \in \mathbb{R}^{m \times m}$ lần lượt là ma trận Gram của $K_1$ và $K_2$, với $A_{ij} = K_1(x^{(i)}, x^{(j)})$ và $B_{ij} = K_2(x^{(i)}, x^{(j)})$. Theo tính chất của hàm hạt nhân, $A \succeq 0$ và $B \succeq 0$.
> Ma trận Gram của hàm tích $K(x, z) = K_1(x, z) K_2(x, z)$ chính là tích Hadamard của hai ma trận:
> $$
> C_{ij} = A_{ij} B_{ij} \iff C = A \circ B
> $$
> Theo Định lý tích Schur, tích Hadamard của hai ma trận đối xứng bán xác định dương luôn là một ma trận bán xác định dương, tức $A \circ B \succeq 0$. Do ma trận Gram tương ứng là bán xác định dương với mọi tập điểm hữu hạn, $K(x, z)$ là một hàm hạt nhân hợp lệ. Tính chất đa thức suy ra trực tiếp từ sự kết hợp của phép cộng, nhân vô hướng và tích trực tiếp.

> [!rem] (Các Dạng Hàm Hạt nhân Thông dụng)
> Trong thực tiễn mô hình hóa học máy, các hàm hạt nhân thông dụng bao gồm:
> * Hạt nhân tuyến tính: $K(x, z) = x^\top z$
> * Hạt nhân đa thức bậc $d$: $K(x, z) = (x^\top z + c)^d$ với $c \ge 0, d \in \mathbb{N}$
> * Hạt nhân Gaussian (RBF): $K(x, z) = \exp\left(-\frac{\|x - z\|^2}{2\sigma^2}\right)$
> * Hạt nhân Sigmoid: $K(x, z) = \tanh(\kappa x^\top z + c)$

## Định lý Biểu diễn (The Representer Theorem)

Khi làm việc trong không gian Hilbert $\mathcal{F}$ có số chiều vô hạn, vector pháp tuyến $\omega \in \mathcal{F}$ chứa vô hạn thành phần. Định lý Biểu diễn giải quyết căn cơ bài toán tối ưu biến phân này.

> [!thm] (Định lý Biểu diễn trong Không gian Hilbert)
> Xét bài toán tối ưu hóa biến phân trên không gian Hilbert $\mathcal{F}$:
> $$
> \min_{\omega \in \mathcal{F}, b \in \mathbb{R}} \frac{1}{2}\|\omega\|_\mathcal{F}^2 + \sum_{i=1}^m L\left( y^{(i)}, \langle \omega, \phi(x^{(i)}) \rangle_\mathcal{F} + b \right)
> $$
> trong đó $L: \{-1, +1\} \times \mathbb{R} \to \mathbb{R} \cup \{+\infty\}$ là hàm mất mát bất kỳ. Vector tối ưu $\omega^*$ luôn biểu diễn được dưới dạng một tổ hợp tuyến tính của các ảnh dữ liệu huấn luyện:
> $$
> \omega^* = \sum_{i=1}^m c_i \phi(x^{(i)}), \quad c_i \in \mathbb{R}
> $$

> [!prf]
> Đặt $V = \operatorname{span}\{\phi(x^{(1)}), \dots, \phi(x^{(m)})\} \subset \mathcal{F}$. Vì $V$ là không gian con hữu hạn chiều ($\dim(V) \le m$), $V$ là một không gian con đóng trong không gian Hilbert $\mathcal{F}$.
> Áp dụng Định lý phân rã trực giao trên không gian Hilbert, không gian $\mathcal{F}$ phân rã thành tổng trực tiếp $\mathcal{F} = V \oplus V^\perp$, trong đó $V^\perp$ là phần bù trực giao của $V$. Mọi vector $\omega \in \mathcal{F}$ đều được biểu diễn duy nhất dưới dạng:
> $$
> \omega = \omega_\parallel + \omega_\perp
> $$
> với $\omega_\parallel \in V$ và $\omega_\perp \in V^\perp$, thỏa mãn $\langle \omega_\perp, v \rangle_\mathcal{F} = 0$ đối với mọi $v \in V$.
> Với mỗi điểm dữ liệu $x^{(i)}$ ($i = 1, \dots, m$), do $\phi(x^{(i)}) \in V$, ta tính tích vô hướng:
> $$
> \langle \omega, \phi(x^{(i)}) \rangle_\mathcal{F} = \langle \omega_\parallel + \omega_\perp, \phi(x^{(i)}) \rangle_\mathcal{F} = \langle \omega_\parallel, \phi(x^{(i)}) \rangle_\mathcal{F} + \langle \omega_\perp, \phi(x^{(i)}) \rangle_\mathcal{F}
> $$
> Do tính trực giao, $\langle \omega_\perp, \phi(x^{(i)}) \rangle_\mathcal{F} = 0$. Do đó:
> $$
> \langle \omega, \phi(x^{(i)}) \rangle_\mathcal{F} = \langle \omega_\parallel, \phi(x^{(i)}) \rangle_\mathcal{F}, \quad \forall i = 1, \dots, m
> $$
> Đẳng thức này chỉ ra rằng thành phần trực giao $\omega_\perp$ hoàn toàn không tác động đến giá trị dự đoán tại các điểm dữ liệu huấn luyện, và do đó không làm thay đổi giá trị của hàm mất mát:
> $$
> \sum_{i=1}^m L\left( y^{(i)}, \langle \omega, \phi(x^{(i)}) \rangle_\mathcal{F} + b \right) = \sum_{i=1}^m L\left( y^{(i)}, \langle \omega_\parallel, \phi(x^{(i)}) \rangle_\mathcal{F} + b \right)
> $$
> Mặt khác, xét số hạng điều chuẩn $\|\omega\|_\mathcal{F}^2$. Theo định lý Pythagore trong không gian Hilbert:
> $$
> \|\omega\|_\mathcal{F}^2 = \|\omega_\parallel + \omega_\perp\|_\mathcal{F}^2 = \|\omega_\parallel\|_\mathcal{F}^2 + \|\omega_\perp\|_\mathcal{F}^2 \ge \|\omega_\parallel\|_\mathcal{F}^2
> $$
> Dấu bằng xảy ra khi và chỉ khi $\|\omega_\perp\|_\mathcal{F} = 0 \iff \omega_\perp = 0$.
> Nếu $\omega_\perp \ne 0$, vector $\omega_\parallel$ sẽ mang lại giá trị hàm mục tiêu nhỏ hơn ngặt so với $\omega$. Vì vậy, điểm cực tiểu toàn cục $\omega^*$ bắt buộc phải thỏa mãn $\omega_\perp^* = 0$, đồng nghĩa với việc $\omega^* \in V$. Do $\omega^* \in \operatorname{span}\{\phi(x^{(1)}), \dots, \phi(x^{(m)})\}$, tồn tại các hệ số $c_1, \dots, c_m \in \mathbb{R}$ sao cho $\omega^* = \sum_{i=1}^m c_i \phi(x^{(i)})$.

> [!obs] (Hạ Chiều Tự nhiên từ Vô hạn về Hữu hạn)
> Định lý Biểu diễn là cơ sở giải thích tại sao một bài toán tối ưu trên không gian vô hạn chiều lại có nghiệm nằm hoàn toàn trong không gian con hữu hạn chiều với số chiều không vượt quá số lượng mẫu dữ liệu $m$.

## Mô hình Kernel-Based SVM Hoàn chỉnh

> [!thm] (Quy hoạch Đối ngẫu Kernel-Based SVM và Hàm Quyết định)
> Thông qua kỹ thuật hàm hạt nhân, bài toán quy hoạch toàn phương đối ngẫu được viết lại dưới dạng:
> $$
> \max_{\alpha \in \mathbb{R}^m} \mathcal{G}(\alpha) = \sum_{i=1}^m \alpha_i - \frac{1}{2} \sum_{i=1}^m \sum_{j=1}^m \alpha_i \alpha_j y^{(i)} y^{(j)} K(x^{(i)}, x^{(j)})
> $$
> thỏa mãn hệ ràng buộc:
> $$
> \alpha_i \ge 0, \quad \forall i = 1, \dots, m
> $$
> $$
> \sum_{i=1}^m \alpha_i y^{(i)} = 0
> $$
> Hàm quyết định phi tuyến phân loại mẫu mới $x \in \mathcal{X}$ là:
> $$
> f(x) = \operatorname{sign}\left( \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x) + b^* \right)
> $$
> trong đó ngưỡng $b^*$ được xác định bởi:
> $$
> b^* = \frac{1}{|\mathcal{S}|} \sum_{k \in \mathcal{S}} \left( y^{(k)} - \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x^{(k)}) \right)
> $$

> [!prf]
> Dựa trên Định lý Biểu diễn và kết quả đối ngẫu trong Phần 3, vector pháp tuyến tối ưu trong không gian $\mathcal{F}$ có dạng $\omega^* = \sum_{i=1}^m \alpha_i^* y^{(i)} \phi(x^{(i)})$.
> Thay thế biểu diễn này vào tích vô hướng giữa hai vector $\omega^*$ trong bài toán đối ngẫu:
> $$
> \|\omega^*\|_\mathcal{F}^2 = \left\langle \sum_{i=1}^m \alpha_i^* y^{(i)} \phi(x^{(i)}), \sum_{j=1}^m \alpha_j^* y^{(j)} \phi(x^{(j)}) \right\rangle_\mathcal{F} = \sum_{i=1}^m \sum_{j=1}^m \alpha_i^* \alpha_j^* y^{(i)} y^{(j)} \langle \phi(x^{(i)}), \phi(x^{(j)}) \rangle_\mathcal{F}
> $$
> Áp dụng định nghĩa của hàm hạt nhân, thay $\langle \phi(x^{(i)}), \phi(x^{(j)}) \rangle_\mathcal{F}$ bằng $K(x^{(i)}, x^{(j)})$, ta thu được dạng hàm mục tiêu đối ngẫu.
> Tương tự, với một điểm kiểm thử $x \in \mathcal{X}$, giá trị chiếu của $x$ lên vector pháp tuyến $\omega^*$ trong không gian đặc trưng là:
> $$
> \langle \omega^*, \phi(x) \rangle_\mathcal{F} = \left\langle \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} \phi(x^{(i)}), \phi(x) \right\rangle_\mathcal{F} = \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} \langle \phi(x^{(i)}), \phi(x) \rangle_\mathcal{F} = \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x)
> $$
> Đối với mỗi Vector Hỗ trợ $x^{(k)}$ với $k \in \mathcal{S}$, điều kiện lề đòi hỏi $y^{(k)}(\langle \omega^*, \phi(x^{(k)}) \rangle_\mathcal{F} + b^*) = 1$. Do $(y^{(k)})^2 = 1$, ta có:
> $$
> b^* = y^{(k)} - \langle \omega^*, \phi(x^{(k)}) \rangle_\mathcal{F} = y^{(k)} - \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x^{(k)})
> $$
> Lấy trung bình cộng trên toàn bộ $|\mathcal{S}|$ điểm biên lề, ta thu được công thức của $b^*$.

# V. Chỉnh hóa Lề Mềm (Soft-Margin SVM)

## Biến Nới lỏng và Bài toán Tối ưu Nguyên thủy

Để xử lý dữ liệu chứa nhiễu, điểm ngoại lệ hoặc không phân tách tuyến tính hoàn toàn trong không gian đặc trưng, ta đưa vào các biến nới lỏng $\xi_i \ge 0$.

> [!def] (Bài toán Quy hoạch Nguyên thủy Soft-Margin SVM)
> Xét bài toán quy hoạch toàn phương nguyên thủy với tham số phạt $C > 0$:
> $$
> \min_{\omega \in \mathcal{F}, b \in \mathbb{R}, \xi \in \mathbb{R}^m} \frac{1}{2}\|\omega\|^2 + C \sum_{i=1}^m \xi_i
> $$
> thỏa mãn hệ ràng buộc bất đẳng thức:
> $$
> y^{(i)}(\langle \omega, \phi(x^{(i)}) \rangle + b) \ge 1 - \xi_i, \quad \forall i = 1, \dots, m
> $$
> $$
> \xi_i \ge 0, \quad \forall i = 1, \dots, m
> $$

> [!obs] (Ý nghĩa Hình học và Các Trạng thái của Biến Nới lỏng)
> Biến $\xi_i$ đo lường mức độ vi phạm lề chuẩn tắc của mẫu $x^{(i)}$:
> * $\xi_i = 0$: Mẫu nằm trên biên lề hoặc ngoài lề về phía phân loại đúng.
> * $0 < \xi_i < 1$: Mẫu phân loại đúng nhưng nằm bên trong vùng đệm của lề.
> * $\xi_i = 1$: Mẫu nằm chính xác trên siêu phẳng quyết định.
> * $\xi_i > 1$: Mẫu bị phân loại sai nhãn.

## Dẫn xuất Bài toán Đối ngẫu và Ràng buộc Hộp

> [!thm] (Quy hoạch Đối ngẫu Soft-Margin SVM và Ràng buộc Hộp)
> Bài toán đối ngẫu của Soft-Margin SVM có dạng:
> $$
> \max_{\alpha \in \mathbb{R}^m} \mathcal{G}(\alpha) = \sum_{i=1}^m \alpha_i - \frac{1}{2} \sum_{i=1}^m \sum_{j=1}^m \alpha_i \alpha_j y^{(i)} y^{(j)} K(x^{(i)}, x^{(j)})
> $$
> thỏa mãn hệ ràng buộc hộp (Box Constraints) và ràng buộc đẳng thức:
> $$
> 0 \le \alpha_i \le C, \quad \forall i = 1, \dots, m
> $$
> $$
> \sum_{i=1}^m \alpha_i y^{(i)} = 0
> $$

> [!prf]
> Gán các nhân tử Lagrange $\alpha_i \ge 0$ và $r_i \ge 0$, hàm Lagrange là:
> $$
> \mathcal{L}(\omega, b, \xi, \alpha, r) = \frac{1}{2}\|\omega\|^2 + C \sum_{i=1}^m \xi_i - \sum_{i=1}^m \alpha_i \left[ y^{(i)}(\langle \omega, \phi(x^{(i)}) \rangle + b) - 1 + \xi_i \right] - \sum_{i=1}^m r_i \xi_i
> $$
> Triệt tiêu đạo hàm theo các biến nguyên thủy theo điều kiện dừng KKT:
> 1. $\nabla_\omega \mathcal{L} = 0 \implies \omega = \sum_{i=1}^m \alpha_i y^{(i)} \phi(x^{(i)})$
> 2. $\frac{\partial \mathcal{L}}{\partial b} = -\sum_{i=1}^m \alpha_i y^{(i)} = 0 \implies \sum_{i=1}^m \alpha_i y^{(i)} = 0$
> 3. $\frac{\partial \mathcal{L}}{\partial \xi_i} = C - \alpha_i - r_i = 0 \implies r_i = C - \alpha_i$
> 
> Từ hệ thức thứ ba, do $r_i \ge 0$ và $\alpha_i \ge 0$, ta có:
> $$
> C - \alpha_i \ge 0 \implies \alpha_i \le C
> $$
> Do đó ta thu được ràng buộc hộp: $0 \le \alpha_i \le C$.
> Nhóm các số hạng chứa $\xi_i$ trong hàm Lagrange:
> $$
> \sum_{i=1}^m C\xi_i - \sum_{i=1}^m \alpha_i \xi_i - \sum_{i=1}^m r_i \xi_i = \sum_{i=1}^m (C - \alpha_i - r_i)\xi_i = \sum_{i=1}^m (0)\xi_i = 0
> $$
> Toàn bộ các biến nới lỏng $\xi$ triệt tiêu hoàn toàn khỏi hàm mục tiêu đối ngẫu. Thay thế $\omega = \sum_{i=1}^m \alpha_i y^{(i)} \phi(x^{(i)})$ và sử dụng $\sum_{i=1}^m \alpha_i y^{(i)} = 0$, quá trình rút gọn đưa đến:
> $$
> \mathcal{L}(\omega, b, \xi, \alpha, r) = \sum_{i=1}^m \alpha_i - \frac{1}{2} \sum_{i=1}^m \sum_{j=1}^m \alpha_i \alpha_j y^{(i)} y^{(j)} K(x^{(i)}, x^{(j)})
> $$
> Kết hợp với ràng buộc $0 \le \alpha_i \le C$ và $\sum_{i=1}^m \alpha_i y^{(i)} = 0$, định lý được chứng minh hoàn tất.

> [!rem] (Vai trò Điều tiết của Tham số Phạt)
> Tham số phạt $C$ giới hạn ảnh hưởng tối đa của mỗi điểm dữ liệu lên vector pháp tuyến $\omega$ qua chặn trên $\alpha_i \le C$. Khi $C \to \infty$, mô hình thu về dạng Hard-Margin SVM. Khi $C$ nhỏ, mô hình cho phép nhiều điểm vi phạm lề hơn nhằm ưu tiên tối đa hóa độ rộng lề, giảm thiểu hiện tượng quá khớp.

## Phân loại Trạng thái Hình học của Điểm Dữ liệu

> [!thm] (Hệ quả KKT và Cấu trúc Điểm Dữ liệu Lề Mềm)
> Điều kiện độ lệch bù KKT tại điểm tối ưu đòi hỏi:
> $$
> \alpha_i^* \left[ y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) - 1 + \xi_i^* \right] = 0, \quad \forall i = 1, \dots, m
> $$
> $$
> (C - \alpha_i^*)\xi_i^* = 0, \quad \forall i = 1, \dots, m
> $$
> Dựa trên hệ điều kiện này, mọi điểm dữ liệu trong tập huấn luyện thuộc về đúng một trong ba trạng thái:
> 
> 1. Điểm ngoài biên lề (Non-Support Vectors): Khi $\alpha_i^* = 0$, mẫu được phân loại đúng và thỏa mãn:
>    $$
>    y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) \ge 1 \quad \text{và} \quad \xi_i^* = 0
>    $$
> 
> 2. Vector Hỗ trợ Tự do (Free Support Vectors): Khi $0 < \alpha_i^* < C$, mẫu nằm chính xác trên biên lề và không bị phạt vi phạm:
>    $$
>    y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) = 1 \quad \text{và} \quad \xi_i^* = 0
>    $$
> 
> 3. Vector Hỗ trợ Bị chặn (Bounded Support Vectors): Khi $\alpha_i^* = C$, mẫu xâm phạm vào vùng lề hoặc bị phân loại sai:
>    $$
>    y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) \le 1 \quad \text{và} \quad \xi_i^* \ge 0
>    $$

> [!prf]
> Ta phân tích tường minh từng trường hợp:
> 
> Trường hợp 1: $\alpha_i^* = 0$.
> Vì $r_i^* = C - \alpha_i^* = C > 0$. Điều kiện bù $r_i^* \xi_i^* = 0$ buộc $\xi_i^* = 0$.
> Thay $\xi_i^* = 0$ vào điều kiện khả thi nguyên thủy:
> $$
> y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) \ge 1 - \xi_i^* = 1
> $$
> Mẫu nằm ngoài vùng đệm của lề và không tham gia biểu diễn $\omega^*$.
> 
> Trường hợp 2: $0 < \alpha_i^* < C$.
> Do $\alpha_i^* < C$, ta có $r_i^* = C - \alpha_i^* > 0$. Điều kiện $r_i^* \xi_i^* = 0$ buộc $\xi_i^* = 0$.
> Mặt khác, do $\alpha_i^* > 0$, điều kiện bù thứ nhất đòi hỏi:
> $$
> y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) - 1 + \xi_i^* = 0
> $$
> Vì $\xi_i^* = 0$, phương trình trở thành $y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) = 1$. Mẫu nằm chính xác trên biên lề.
> 
> Trường hợp 3: $\alpha_i^* = C$.
> Do $\alpha_i^* = C > 0$, điều kiện bù thứ nhất đòi hỏi:
> $$
> y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) - 1 + \xi_i^* = 0 \implies y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) = 1 - \xi_i^*
> $$
> Vì $\xi_i^* \ge 0$, ta suy ra:
> $$
> y^{(i)}(\langle \omega^*, \phi(x^{(i)}) \rangle + b^*) \le 1
> $$
> Mẫu là một Vector Hỗ trợ bị chặn, nằm trong vùng đệm hoặc rơi sang phía đối diện của siêu phẳng.

> [!thm] (Xác định Ngưỡng Tự do Tối ưu cho Lề Mềm)
> Ngưỡng $b^*$ được xác định giải tích từ bất kỳ Vector Hỗ trợ Tự do nào, tức mẫu có chỉ số $k$ thỏa mãn $0 < \alpha_k^* < C$:
> $$
> b^* = y^{(k)} - \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x^{(k)})
> $$
> Để tăng cường độ ổn định số học, $b^*$ được tính bằng giá trị trung bình trên toàn bộ tập chỉ số các Vector Hỗ trợ Tự do $\mathcal{M} = \{i \mid 0 < \alpha_i^* < C\}$:
> $$
> b^* = \frac{1}{|\mathcal{M}|} \sum_{k \in \mathcal{M}} \left( y^{(k)} - \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x^{(k)}) \right)
> $$
> trong đó $\mathcal{S} = \{i \mid \alpha_i^* > 0\}$ là tập hợp tất cả các Vector Hỗ trợ (cả tự do lẫn bị chặn).

> [!prf]
> Với mỗi $k \in \mathcal{M}$, do $0 < \alpha_k^* < C$, theo kết quả phân loại trạng thái hình học ta có $\xi_k^* = 0$ và điểm $x^{(k)}$ nằm chính xác trên biên lề:
> $$
> y^{(k)}(\langle \omega^*, \phi(x^{(k)}) \rangle + b^*) = 1
> $$
> Vì $y^{(k)} \in \{-1, +1\}$, nhân hai vế với $y^{(k)}$:
> $$
> \langle \omega^*, \phi(x^{(k)}) \rangle + b^* = y^{(k)} \implies b^* = y^{(k)} - \langle \omega^*, \phi(x^{(k)}) \rangle
> $$
> Thay biểu diễn $\omega^* = \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} \phi(x^{(i)})$ vào tích vô hướng:
> $$
> \langle \omega^*, \phi(x^{(k)}) \rangle = \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} \langle \phi(x^{(i)}), \phi(x^{(k)}) \rangle = \sum_{i \in \mathcal{S}} \alpha_i^* y^{(i)} K(x^{(i)}, x^{(k)})
> $$
> Lấy trung bình cộng trên toàn bộ tập chỉ số $\mathcal{M}$ suy ra công thức tổng quát cần chứng minh.

# VI. Thuật toán Tối ưu Số: Sequential Minimal Optimization (SMO)

## Nguyên lý Phân rã Tọa độ Cặp

Thuật toán Sequential Minimal Optimization (SMO) giải quyết bài toán quy hoạch toàn phương lớn bằng cách phân rã thành chuỗi các bài toán con hai biến có thể giải giải tích chính xác.

> [!prp] (Giới hạn của Tối ưu Tọa độ Đơn lẻ)
> Thuật toán tối ưu từng tọa độ (Coordinate Descent) cập nhật một biến đơn lẻ $\alpha_i$ trong khi cố định $m - 1$ biến còn lại không thể áp dụng cho bài toán đối ngẫu SVM.

> [!prf]
> Ràng buộc đẳng thức toàn cục đòi hỏi:
> $$
> \alpha_i y^{(i)} + \sum_{k \ne i} \alpha_k y^{(k)} = 0 \implies \alpha_i = -y^{(i)} \sum_{k \ne i} \alpha_k y^{(k)}
> $$
> Khi cố định $m - 1$ biến còn lại, giá trị của $\alpha_i$ bị xác định duy nhất bởi các biến này. Bất kỳ sự thay đổi nào trên $\alpha_i$ đơn lẻ cũng sẽ lập tức vi phạm ràng buộc đẳng thức. Do đó, số lượng biến tối thiểu có thể tối ưu đồng thời ở mỗi bước lặp bắt buộc phải là hai biến.

> [!obs] (Ràng buộc Đoạn thẳng trong Mặt phẳng Hai Biến)
> Giả sử tại một bước lặp của SMO, thuật toán lựa chọn cập nhật cặp biến $(\alpha_1, \alpha_2)$ và cố định $m - 2$ biến còn lại $\alpha_3, \dots, \alpha_m$. Ràng buộc đẳng thức trở thành:
> $$
> \alpha_1 y^{(1)} + \alpha_2 y^{(2)} = -\sum_{i=3}^m \alpha_i y^{(i)} =: \zeta
> $$
> trong đó $\zeta$ là một hằng số. Phương trình này xác định một đường thẳng trong mặt phẳng tọa độ $(\alpha_1, \alpha_2)$, bị giới hạn bởi hình vuông $[0, C] \times [0, C]$.

## Miền Khả thi và Nghiệm Cập nhật Giải tích

> [!lem] (Xác định Khoảng Cận Khả thi cho Biến Thứ Hai)
> Gọi $\alpha_1^{\text{old}}$ và $\alpha_2^{\text{old}}$ là giá trị của các biến tại đầu bước lặp. Miền khả thi của $\alpha_2$ bị giới hạn trong đoạn đóng $[L, H] \subseteq [0, C]$:
> 
> 1. Nếu hai nhãn khác dấu ($y^{(1)} \ne y^{(2)}$):
> $$
> L = \max\left(0, \alpha_2^{\text{old}} - \alpha_1^{\text{old}}\right)
> $$
> $$
> H = \min\left(C, C + \alpha_2^{\text{old}} - \alpha_1^{\text{old}}\right)
> $$
> 
> 2. Nếu hai nhãn cùng dấu ($y^{(1)} = y^{(2)}$):
> $$
> L = \max\left(0, \alpha_1^{\text{old}} + \alpha_2^{\text{old}} - C\right)
> $$
> $$
> H = \min\left(C, \alpha_1^{\text{old}} + \alpha_2^{\text{old}}\right)
> $$

> [!prf]
> Phân tích theo hai trường hợp dấu:
> 
> Trường hợp 1: $y^{(1)} \ne y^{(2)}$. Phương trình ràng buộc có dạng $\alpha_1 - \alpha_2 = \zeta \implies \alpha_1 = \alpha_2 + (\alpha_1^{\text{old}} - \alpha_2^{\text{old}})$.
> Áp dụng ràng buộc $0 \le \alpha_1 \le C$:
> $$
> 0 \le \alpha_2 + (\alpha_1^{\text{old}} - \alpha_2^{\text{old}}) \le C \iff \alpha_2^{\text{old}} - \alpha_1^{\text{old}} \le \alpha_2 \le C + \alpha_2^{\text{old}} - \alpha_1^{\text{old}}
> $$
> Giao với đoạn $[0, C]$ của biến $\alpha_2$, ta thu được:
> $$
> L = \max(0, \alpha_2^{\text{old}} - \alpha_1^{\text{old}}), \quad H = \min(C, C + \alpha_2^{\text{old}} - \alpha_1^{\text{old}})
> $$
> 
> Trường hợp 2: $y^{(1)} = y^{(2)}$. Phương trình ràng buộc là $\alpha_1 + \alpha_2 = \zeta y^{(1)} = \alpha_1^{\text{old}} + \alpha_2^{\text{old}}$.
> Suy ra $\alpha_1 = (\alpha_1^{\text{old}} + \alpha_2^{\text{old}}) - \alpha_2$. Áp dụng ràng buộc $0 \le \alpha_1 \le C$:
> $$
> 0 \le (\alpha_1^{\text{old}} + \alpha_2^{\text{old}}) - \alpha_2 \le C \iff \alpha_1^{\text{old}} + \alpha_2^{\text{old}} - C \le \alpha_2 \le \alpha_1^{\text{old}} + \alpha_2^{\text{old}}
> $$
> Giao với đoạn $[0, C]$, ta thu được:
> $$
> L = \max(0, \alpha_1^{\text{old}} + \alpha_2^{\text{old}} - C), \quad H = \min(C, \alpha_1^{\text{old}} + \alpha_2^{\text{old}})
> $$

> [!def] (Sai số Dự đoán)
> Với một điểm dữ liệu huấn luyện $x^{(i)}$, sai số phân loại $E_i$ giữa giá trị dự đoán của mô hình và nhãn thực tế $y^{(i)}$ là:
> $$
> E_i = f(x^{(i)}) - y^{(i)} = \sum_{j=1}^m \alpha_j y^{(j)} K(x^{(j)}, x^{(i)}) + b - y^{(i)}
> $$

> [!thm] (Nghiệm Giải tích Cập nhật Biến Thứ Hai)
> Đặt độ cong bậc hai:
> $$
> \eta = K(x^{(1)}, x^{(1)}) - 2K(x^{(1)}, x^{(2)}) + K(x^{(2)}, x^{(2)}) = \|\phi(x^{(1)}) - \phi(x^{(2)})\|_\mathcal{F}^2
> $$
> 
> 1. Điểm cực trị tự do chưa cắt cụt của $\alpha_2$ được tính bằng công thức giải tích:
> $$
> \alpha_2^{\text{new, unclipped}} = \alpha_2^{\text{old}} + \frac{y^{(2)}(E_1 - E_2)}{\eta}
> $$
> 
> 2. Nghiệm tối ưu thỏa mãn ràng buộc hộp của $\alpha_2$ được xác định bằng phép chiếu lên đoạn $[L, H]$:
> $$
> \alpha_2^{\text{new}} = \begin{cases} H, & \text{nếu } \alpha_2^{\text{new, unclipped}} > H \\ \alpha_2^{\text{new, unclipped}}, & \text{nếu } L \le \alpha_2^{\text{new, unclipped}} \le H \\ L, & \text{nếu } \alpha_2^{\text{new, unclipped}} < L \end{cases}
> $$
> 
> 3. Biến $\alpha_1^{\text{new}}$ được cập nhật trực tiếp qua ràng buộc đẳng thức:
> $$
> \alpha_1^{\text{new}} = \alpha_1^{\text{old}} + y^{(1)} y^{(2)} \left( \alpha_2^{\text{old}} - \alpha_2^{\text{new}} \right)
> $$

> [!prf]
> Đặt $s = y^{(1)} y^{(2)}$. Ràng buộc đẳng thức cho ta $\alpha_1 = \zeta y^{(1)} - s \alpha_2$.
> Viết lại hàm mục tiêu đối ngẫu $\mathcal{G}(\alpha)$, tách riêng các thành phần phụ thuộc vào $\alpha_1$ và $\alpha_2$:
> $$
> \mathcal{G}(\alpha_1, \alpha_2) = \alpha_1 + \alpha_2 - \frac{1}{2} K_{11} \alpha_1^2 - \frac{1}{2} K_{22} \alpha_2^2 - s K_{12} \alpha_1 \alpha_2 - y^{(1)} \alpha_1 v_1 - y^{(2)} \alpha_2 v_2 + \Psi
> $$
> trong đó $K_{ij} = K(x^{(i)}, x^{(j)})$, $v_i = \sum_{j=3}^m y^{(j)} \alpha_j^{\text{old}} K_{ij}$, và $\Psi$ là hằng số độc lập với $\alpha_1, \alpha_2$.
> 
> Thay $\alpha_1 = \zeta y^{(1)} - s \alpha_2$ vào biểu thức để $\mathcal{G}$ trở thành hàm thuần nhất của biến $\alpha_2$. Lấy đạo hàm bậc nhất theo $\alpha_2$ và cho bằng 0:
> $$
> \frac{\partial \mathcal{G}}{\partial \alpha_2} = -s + 1 + s K_{11}(\zeta y^{(1)} - s \alpha_2) - K_{22} \alpha_2 - s K_{12} \zeta y^{(1)} + 2 K_{12} s^2 \alpha_2 + s y^{(1)} v_1 - y^{(2)} v_2 = 0
> $$
> Sử dụng $s^2 = 1$ và $\zeta y^{(1)} - s \alpha_2 = \alpha_1$, rút gọn phương trình:
> $$
> (K_{11} - 2K_{12} + K_{22}) \alpha_2 = 1 - s + s K_{11} \alpha_1^{\text{old}} - K_{22} \alpha_2^{\text{old}} - s K_{12} \alpha_1^{\text{old}} + K_{12} \alpha_2^{\text{old}} + y^{(2)} v_1 - y^{(2)} v_2
> $$
> Sử dụng mối liên hệ giữa $v_i$ và sai số dự đoán $E_i = f(x^{(i)}) - y^{(i)}$:
> $$
> v_1 - v_2 = E_1 - E_2 + y^{(1)} - y^{(2)} - y^{(1)} \alpha_1^{\text{old}} (K_{11} - K_{12}) - y^{(2)} \alpha_2^{\text{old}} (K_{21} - K_{22})
> $$
> Thay biểu thức này vào phương trình đạo hàm, các số hạng triệt tiêu và ta thu được:
> $$
> (K_{11} - 2K_{12} + K_{22}) \alpha_2 = (K_{11} - 2K_{12} + K_{22}) \alpha_2^{\text{old}} + y^{(2)}(E_1 - E_2)
> $$
> Nhận thấy $\eta = K_{11} - 2K_{12} + K_{22} = \|\phi(x^{(1)}) - \phi(x^{(2)})\|_\mathcal{F}^2 > 0$ khi $x^{(1)} \ne x^{(2)}$. Chia hai vế cho $\eta$:
> $$
> \alpha_2^{\text{new, unclipped}} = \alpha_2^{\text{old}} + \frac{y^{(2)}(E_1 - E_2)}{\eta}
> $$
> Vì đạo hàm bậc hai $\frac{\partial^2 \mathcal{G}}{\partial \alpha_2^2} = -\eta < 0$, hàm mục tiêu là toàn phương lõm theo $\alpha_2$. Do đó nghiệm trên đoạn lồi $[L, H]$ đạt được bằng cách chiếu trực giao nghiệm tự do vào đoạn đó. Biến $\alpha_1^{\text{new}}$ suy ra trực tiếp từ việc bảo toàn tổng $\alpha_1 y^{(1)} + \alpha_2 y^{(2)}$.

## Cập nhật Ngưỡng Tự do và Tiêu chuẩn Dừng

> [!thm] (Cập nhật Ngưỡng Tự do Giải tích)
> Sau mỗi bước cập nhật $(\alpha_1^{\text{new}}, \alpha_2^{\text{new}})$, ngưỡng $b$ được cập nhật để bảo toàn hệ điều kiện KKT:
> 
> 1. Nếu $0 < \alpha_1^{\text{new}} < C$, ngưỡng $b$ thỏa mãn điều kiện $f(x^{(1)}) = y^{(1)}$:
> $$
> b_1^{\text{new}} = b^{\text{old}} - E_1 - y^{(1)} K_{11} (\alpha_1^{\text{new}} - \alpha_1^{\text{old}}) - y^{(2)} K_{12} (\alpha_2^{\text{new}} - \alpha_2^{\text{old}})
> $$
> 
> 2. Nếu $0 < \alpha_2^{\text{new}} < C$, ngưỡng $b$ thỏa mãn điều kiện $f(x^{(2)}) = y^{(2)}$:
> $$
> b_2^{\text{new}} = b^{\text{old}} - E_2 - y^{(1)} K_{12} (\alpha_1^{\text{new}} - \alpha_1^{\text{old}}) - y^{(2)} K_{22} (\alpha_2^{\text{new}} - \alpha_2^{\text{old}})
> $$
> 
> 3. Quy tắc cập nhật tổng quát:
> $$
> b^{\text{new}} = \begin{cases} b_1^{\text{new}}, & \text{nếu } 0 < \alpha_1^{\text{new}} < C \\ b_2^{\text{new}}, & \text{nếu } 0 < \alpha_2^{\text{new}} < C \\ \frac{b_1^{\text{new}} + b_2^{\text{new}}}{2}, & \text{ngược lại (khi cả hai biến đều nằm trên biên)} \end{cases}
> $$

> [!prf]
> Khi $0 < \alpha_1^{\text{new}} < C$, theo điều kiện KKT, mẫu $x^{(1)}$ phải thỏa mãn $y^{(1)} f(x^{(1)}) = 1 \iff f(x^{(1)}) = y^{(1)}$:
> $$
> \alpha_1^{\text{new}} y^{(1)} K_{11} + \alpha_2^{\text{new}} y^{(2)} K_{21} + \sum_{i=3}^m \alpha_i y^{(i)} K_{i1} + b_1^{\text{new}} = y^{(1)}
> $$
> Mặt khác, sai số tại bước cũ là:
> $$
> E_1 = \alpha_1^{\text{old}} y^{(1)} K_{11} + \alpha_2^{\text{old}} y^{(2)} K_{21} + \sum_{i=3}^m \alpha_i y^{(i)} K_{i1} + b^{\text{old}} - y^{(1)}
> $$
> Rút tổng $\sum_{i=3}^m \alpha_i y^{(i)} K_{i1}$ từ biểu thức của $E_1$ thế vào phương trình trên:
> $$
> \alpha_1^{\text{new}} y^{(1)} K_{11} + \alpha_2^{\text{new}} y^{(2)} K_{21} + \left( E_1 + y^{(1)} - b^{\text{old}} - \alpha_1^{\text{old}} y^{(1)} K_{11} - \alpha_2^{\text{old}} y^{(2)} K_{21} \right) + b_1^{\text{new}} = y^{(1)}
> $$
> Rút gọn $y^{(1)}$ và chuyển vế, ta tìm được biểu thức của $b_1^{\text{new}}$. Chứng minh tương tự cho $b_2^{\text{new}}$.

> [!rem] (Tiêu chuẩn Dừng KKT và Chiến lược Chọn Cặp Biến)
> Thuật toán SMO kiểm tra điều kiện KKT với mức dung sai sai số $\epsilon > 0$:
> $$
> \begin{aligned}
> \alpha_i = 0 &\implies y^{(i)} f(x^{(i)}) \ge 1 - \epsilon \\
> 0 < \alpha_i < C &\implies |y^{(i)} f(x^{(i)}) - 1| \le \epsilon \\
> \alpha_i = C &\implies y^{(i)} f(x^{(i)}) \le 1 + \epsilon
> \end{aligned}
> $$
> Chiến lược chọn biến thực nghiệm của Platt ưu tiên:
> 4. Vòng lặp ngoài: Quét chọn biến $\alpha_2$ vi phạm điều kiện KKT nặng nhất (ưu tiên quét trên tập các Vector Hỗ trợ Tự do $0 < \alpha < C$).
> 5. Vòng lặp trong: Chọn biến $\alpha_1$ sao cho tối đa hóa độ chênh lệch sai số $|E_1 - E_2|$, nhằm tạo ra bước nhảy cập nhật lớn nhất cho $\alpha_2^{\text{new, unclipped}}$.
> Quá trình lặp dừng lại khi toàn bộ tập nhân tử thỏa mãn hệ điều kiện KKT trong phạm vi sai số cho phép, hoàn tất bài toán huấn luyện SVM.