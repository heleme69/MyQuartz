
# PHẦN 1. XÍCH MARKOV RỜI RẠC

## I. Nguyên tắc chung

> [!def] Xích Markov rời rạc và Tính thuần nhất
> Cho không gian xác suất $(\Omega, \mathcal F, \mathbb P)$ và không gian trạng thái đếm được $E$. Dãy biến ngẫu nhiên $(X_n)_{n\ge0}$ nhận giá trị trong $E$ được gọi là **xích Markov** với phân phối ban đầu $\lambda^{(0)} = (\lambda_i^{(0)})_{i\in E}$ và ma trận chuyển $P = (p_{ij})_{i,j\in E}$, ký hiệu $\operatorname{Markov}(\lambda^{(0)}, P)$, nếu với mọi $n \ge 0$ và mọi $i_0, \ldots, i_{n+1} \in E$ có điều kiện xác suất dương:
>
> 1. $\mathbb P(X_0 = i_0) = \lambda_{i_0}^{(0)}$ (nếu xuất phát chắc chắn tại $i$, $\lambda^{(0)} = \delta_i = \mathbf e_i^\mathsf T$).
> 2. **Tính chất Markov (không nhớ):**
> $$\boxed{\mathbb P(X_{n+1}=i_{n+1}\mid X_n=i_n, X_{n-1}=i_{n-1}, \ldots, X_0=i_0) = \mathbb P(X_{n+1}=i_{n+1}\mid X_n=i_n).}$$
>
> Xích được gọi là **thuần nhất theo thời gian** (*homogeneous*) nếu xác suất chuyển một bước không phụ thuộc thời điểm $n$:
> $$\boxed{p_{ij} = \mathbb P(X_{n+1}=j \mid X_n=i), \qquad \forall n \ge 0.}$$
>
> **Lưu ý cốt lõi:**
> - Khi đã biết trạng thái hiện tại $X_n$, toàn bộ lịch sử $X_0, \ldots, X_{n-1}$ không cung cấp thêm thông tin để dự đoán $X_{n+1}$.
> - Tính Markov **không có nghĩa** các biến ngẫu nhiên $X_0, X_1, \ldots$ độc lập với nhau.

> [!def] Ma trận ngẫu nhiên và Phương trình Chapman–Kolmogorov
> **1. Ma trận chuyển một bước $P = (p_{ij})_{i,j\in E}$:** Là một **ma trận ngẫu nhiên**, thỏa mãn:
> $$\boxed{p_{ij} \ge 0, \qquad \sum_{j\in E} p_{ij} = 1 \quad (\forall i \in E) \iff P\mathbf 1 = \mathbf 1.}$$
> - Hàng $i$ là trạng thái **xuất phát**, cột $j$ là trạng thái **đến**.
> - Nếu $p_{ii} = 1$ (hàng $i$ chỉ có số $1$ trên đường chéo chính), $i$ là trạng thái **hấp thụ** (*absorbing*).
>
> **2. Xác suất chuyển sau $n$ bước và Chapman–Kolmogorov:**
> Đặt $p_{ij}^{(n)} = \mathbb P_i(X_n = j) = \mathbb P(X_{m+n}=j \mid X_m=i)$ với quy ước $P^{(0)} = I$, $p_{ij}^{(0)} = \mathbf 1_{\{i=j\}}$. Với mọi $m, n \ge 0$:
> $$\boxed{p_{ij}^{(m+n)} = \sum_{k\in E} p_{ik}^{(m)} p_{kj}^{(n)} \iff P^{(m+n)} = P^m P^n \implies P^{(n)} = P^n.}$$
> Với mọi $n \ge 0$, $P^n \ge 0$ và $P^n \mathbf 1 = \mathbf 1$, nên $P^n$ cũng là một ma trận ngẫu nhiên.

## II. Bảy dạng bài toán

### Dạng 1. Mô hình hóa, kiểm tra tính Markov và lập ma trận chuyển $P$

> [!exm] Dạng 1 — Kiểm tra tính Markov và lập ma trận chuyển $P$
> **1. Tiêu chuẩn chứng minh $(X_n)_{n\ge0}$ là xích Markov:**
> - **Cách 1 (Hàm truy hồi ngẫu nhiên):** Nếu $X_0 = Y_0$ và $X_{n+1} = \phi(X_n, Y_{n+1})$ với $(Y_n)_{n\ge1}$ là dãy biến ngẫu nhiên độc lập, cùng phân phối (i.i.d.) và độc lập với $Y_0$, thì $(X_n)_{n\ge0}$ là xích Markov thuần nhất với xác suất chuyển:
> $$\boxed{p_{ij} = \mathbb P(\phi(i, Y_1) = j).}$$
> - **Cách 2 (Phân phối đồng thời):** Kiểm tra điều kiện tương đương với mọi $n \ge 0$ và $i_0, \ldots, i_n \in E$:
> $$\boxed{\mathbb P(X_0=i_0, \ldots, X_n=i_n) = \lambda_{i_0}^{(0)} p_{i_0 i_1} \cdots p_{i_{n-1} i_n}.}$$
>
> **2. Ví dụ chung 5 trạng thái (Dùng xuyên suốt cả 3 phần).**
>
> Xét hệ thống gồm $5$ trạng thái $E = \{1, 2, 3, 4, 5\}$ vận hành theo quy tắc:
> - Từ $1$: chuyển sang $2$ hoặc $3$ với xác suất đều $\frac12$.
> - Từ $2$: chuyển về $1$ với xác suất $\frac14$, sang $4$ với xác suất $\frac14$, sang $5$ với xác suất $\frac12$.
> - Từ $3$: ở lại $3$ hoặc sang $4$ với xác suất đều $\frac12$.
> - Từ $4$: sang $3$ với xác suất $\frac14$ hoặc ở lại $4$ với xác suất $\frac34$.
> - Từ $5$: ở lại $5$ mãi mãi (trạng thái hấp thụ).
>
> Ma trận chuyển một bước của xích Markov $\mathcal X$ là:
> $$\boxed{P = \begin{pmatrix} 0 & \frac12 & \frac12 & 0 & 0 \\ \frac14 & 0 & 0 & \frac14 & \frac12 \\ 0 & 0 & \frac12 & \frac12 & 0 \\ 0 & 0 & \frac14 & \frac34 & 0 \\ 0 & 0 & 0 & 0 & 1 \end{pmatrix}.}$$
>
> **Kiểm tra mô hình:** Mọi phần tử $p_{ij} \ge 0$ và tổng mỗi hàng đều bằng $1$.
>
> *(Mở rộng chứng minh tính Markov cho bước ngẫu nhiên $X_{n+1} = X_n + Y_{n+1}$ với $(Y_n)$ i.i.d.: $\mathbb P(X_{n+1}=j \mid X_n=i_n, \ldots, X_0=i_0) = \mathbb P(Y_{n+1} = j - i_n) = p_{i_n, j}$ chỉ phụ thuộc $i_n, j$ và độc lập với $n$.)*

### Dạng 2. Xác suất chuyển nhiều bước và Phương trình Chapman–Kolmogorov

> [!exm] Dạng 2 — Tính $p_{ij}^{(n)}$ và tách chặng Chapman–Kolmogorov
> **Công thức tổng quát:**
>
> Xuất phát từ $i$, xác suất ở trạng thái $j$ sau đúng $n$ bước là phần tử hàng $i$, cột $j$ của lũy thừa ma trận $P^n$:
> $$\boxed{\mathbb P_i(X_n = j) = p_{ij}^{(n)} = (P^n)_{ij}, \qquad p_{ij}^{(m+n)} = \sum_{k\in E} p_{ik}^{(m)} p_{kj}^{(n)}.}$$
>
> **Tính chất xích con lấy mẫu đều:** Nếu $(X_n)_{n\ge0}$ là $\operatorname{Markov}(\lambda^{(0)}, P)$, thì với $k \ge 1$ cố định, dãy $Y_n := X_{kn}$ ($n \ge 0$) cũng là $\operatorname{Markov}(\lambda^{(0)}, P^k)$.
>
> **Áp dụng vào ví dụ chung 5 trạng thái:**
>
> **1. Tính xác suất đi từ $1$ đến $5$ sau đúng $2$ bước:**
> $$\begin{aligned}
> p_{15}^{(2)} = \sum_{k=1}^5 p_{1k} p_{k5} = p_{12} p_{25} + p_{13} p_{35} = \frac12 \cdot \frac12 + \frac12 \cdot 0 = \boxed{\frac14}.
> \end{aligned}$$
>
> **2. Tách chặng tính $p_{14}^{(3)}$ bằng Chapman–Kolmogorov ($3 = 2 + 1$):**
> Tính hàng $1$ của $P^2$: $p_{11}^{(2)} = \frac18,\ p_{12}^{(2)} = 0,\ p_{13}^{(2)} = \frac14,\ p_{14}^{(2)} = \frac38,\ p_{15}^{(2)} = \frac14$. Suy ra:
> $$p_{14}^{(3)} = \sum_{k=1}^5 p_{1k}^{(2)} p_{k4} = \frac18(0) + 0\left(\frac14\right) + \frac14\left(\frac12\right) + \frac38\left(\frac34\right) + \frac14(0) = \boxed{\frac{13}{32}}.$$
>
> **Lưu ý:** $p_{15}^{(n)}$ là xác suất **đang ở** trạng thái $5$ tại bước $n$ (bao gồm cả trường hợp đã chạm $5$ từ trước và ở lại), không phải xác suất **lần đầu chạm** $5$ đúng tại bước $n$ (bài toán ở Phần 2).

### Dạng 3. Công thức tường minh của $P^n$ theo bước $n$ bất kỳ

> [!exm] Dạng 3 — Tìm công thức tổng quát của $P^n$
> **Ba kỹ thuật tính $P^n$ theo cấu trúc ma trận $P$ cỡ $r \times r$:**
>
> **1. Kỹ thuật cấu trúc đặc biệt (Nhanh nhất):**
> - **Ma trận lũy đẳng ($P^2 = P$, tức các hàng giống hệt nhau):** $\boxed{P^n = P, \quad \forall n \ge 1.}$
> - **Khối hấp thụ / Tam giác trên:** Nếu $P = \begin{pmatrix} Q & R \\ 0 & I \end{pmatrix}$, thì:
> $$\boxed{P^n = \begin{pmatrix} Q^n & (I + Q + \cdots + Q^{n-1})R \\ 0 & I \end{pmatrix}.}$$
>
> **2. Công thức đóng cho xích 2 trạng thái:** Với $P = \begin{pmatrix} 1-\alpha & \alpha \\ \beta & 1-\beta \end{pmatrix}$ ($\alpha + \beta > 0$):
> $$\boxed{P^n = \frac{1}{\alpha + \beta} \begin{pmatrix} \beta & \alpha \\ \beta & \alpha \end{pmatrix} + \frac{(1 - \alpha - \beta)^n}{\alpha + \beta} \begin{pmatrix} \alpha & -\alpha \\ -\beta & \beta \end{pmatrix}, \qquad \forall n \ge 0.}$$
>
> **3. Phương pháp Trị riêng tổng quát (Cho ma trận có trị riêng phân biệt):**
> - Bước 1: Giải $\det(P - \lambda I) = 0$ tìm các trị riêng $\lambda_1 = 1, \lambda_2, \ldots, \lambda_r$.
> - Bước 2: Viết dạng tổng quát cho từng phần tử $(i, j)$:
>   - Trị riêng thực phân biệt: $\boxed{p_{ij}^{(n)} = a_1 \lambda_1^n + a_2 \lambda_2^n + \cdots + a_r \lambda_r^n.}$
>   - Cặp trị riêng phức liên hợp $\lambda_{2,3} = \rho e^{\pm i\varphi}$: $\boxed{p_{ij}^{(n)} = a_1 \lambda_1^n + \rho^n \big(a_2 \cos(n\varphi) + a_3 \sin(n\varphi)\big).}$
> - Bước 3: Thay $n = 0, 1, \ldots, r-1$ (với $p_{ij}^{(0)} = \mathbf 1_{\{i=j\}}$) để giải hệ tìm $a_1, \ldots, a_r$. *(Tương đương chéo hóa $P^n = V \operatorname{diag}(\lambda_1^n, \ldots, \lambda_r^n) V^{-1}$.)*
>
> **Áp dụng vào ví dụ chung 5 trạng thái (từ Dạng 1).**
>
> Tìm công thức tổng quát của $p_{33}^{(n)}$ và $p_{11}^{(n)}$ với $n \ge 0$:
>
> **1. Tính $p_{33}^{(n)}$ trên khối đóng $C_2 = \{3, 4\}$:**
> Khối con $P_{C_2} = \begin{pmatrix} \frac12 & \frac12 \\ \frac14 & \frac34 \end{pmatrix}$ có dạng xích 2 trạng thái với $\alpha = \frac12, \beta = \frac14$ ($\alpha + \beta = \frac34$, $1 - \alpha - \beta = \frac14$). Áp dụng công thức đóng 2 trạng thái:
> $$P_{C_2}^n = \frac{4}{3} \begin{pmatrix} \frac14 & \frac12 \\ \frac14 & \frac12 \end{pmatrix} + \frac{4}{3}\left(\frac14\right)^n \begin{pmatrix} \frac12 & -\frac12 \\ -\frac14 & \frac14 \end{pmatrix} = \begin{pmatrix} \frac13 + \frac23\left(\frac14\right)^n & \frac23 - \frac23\left(\frac14\right)^n \\ \frac13 - \frac13\left(\frac14\right)^n & \frac23 + \frac13\left(\frac14\right)^n \end{pmatrix}.$$
> Suy ra:
> $$\boxed{p_{33}^{(n)} = \frac13 + \frac23\left(\frac14\right)^n, \qquad p_{34}^{(n)} = \frac23 - \frac23\left(\frac14\right)^n.}$$
>
> **2. Tính $p_{11}^{(n)}$ trên khối mở $C_1 = \{1, 2\}$:**
> Vì từ $\{3, 4, 5\}$ không thể quay lại $\{1, 2\}$, khối góc trên trái của $P^n$ chính là $Q^n$ với $Q = \begin{pmatrix} 0 & \frac12 \\ \frac14 & 0 \end{pmatrix}$. Ta có $Q^2 = \frac18 I_2$, nên:
> $$\boxed{p_{11}^{(n)} = \begin{cases} \left(\frac18\right)^{n/2}, & \text{nếu } n \text{ chẵn}, \\ 0, & \text{nếu } n \text{ lẻ}. \end{cases}}$$

### Dạng 4. Phân phối trạng thái tại thời điểm bất kỳ

> [!exm] Dạng 4 — Tiến hóa phân phối $\lambda^{(n)}$ và phân hoạch theo thời điểm trung gian
> **1. Công thức chuẩn từ phân phối ban đầu $\lambda^{(0)}$:**
>
> Cho phân phối ban đầu dạng vectơ hàng $\lambda^{(0)} = (\lambda_i^{(0)})_{i\in E}$ với $\lambda_i^{(0)} = \mathbb P(X_0 = i)$. Phân phối của $X_n$ là:
> $$\boxed{\lambda^{(n)} = \lambda^{(0)} P^n = \lambda^{(n-1)} P \iff \mathbb P(X_n = j) = \sum_{i\in E} \lambda_i^{(0)} p_{ij}^{(n)}.}$$
>
> **2. Công thức tổng quát qua Kỳ vọng có điều kiện (Phân hoạch tại thời điểm trung gian $m < n$):**
>
> Với mọi $0 \le m \le n$, dùng định lý kỳ vọng toàn phần $\mathbb P(X_n = j) = \mathbb E\big[\mathbb P(X_n = j \mid X_m)\big]$:
> $$\boxed{\mathbb P(X_n = j) = \sum_{k\in E} \mathbb P(X_m = k) \, p_{kj}^{(n-m)} \iff \lambda^{(n)} = \lambda^{(m)} P^{n-m}.}$$
>
> **Áp dụng vào ví dụ chung 5 trạng thái (từ Dạng 1).**
>
> **1. Xuất phát chắc chắn từ trạng thái $1$, tức $\lambda^{(0)} = (1, 0, 0, 0, 0)$:**
> - Sau $1$ bước: $\boxed{\lambda^{(1)} = \lambda^{(0)} P = \left(0, \frac12, \frac12, 0, 0\right).}$
> - Sau $2$ bước (nhân tiếp $\lambda^{(1)}$ với $P$): $\boxed{\lambda^{(2)} = \lambda^{(1)} P = \left(\frac18, 0, \frac14, \frac38, \frac14\right).}$
>
> **2. Biết phân phối tại thời điểm trung gian $m = 5$ là $\lambda^{(5)} = \left(0, 0, \frac12, \frac12, 0\right)$:**
> Xem $m = 5$ là mốc mới, phân phối tại $n = 6$ là:
> $$\lambda^{(6)} = \lambda^{(5)} P = \left(0, 0, \frac12\cdot\frac12 + \frac12\cdot\frac14,\, \frac12\cdot\frac12 + \frac12\cdot\frac34,\, 0\right) = \boxed{\left(0, 0, \frac38, \frac58, 0\right)}.$$

### Dạng 5. Xác suất của một đường đi (Quỹ đạo nhiều thời điểm)

> [!exm] Dạng 5 — Xác suất đường đi tại các thời điểm tăng dần
> **Công thức tổng quát:**
>
> Cho dãy thời điểm tăng ngặt $0 \le t_1 < t_2 < \cdots < t_r$ và các trạng thái $i_1, \ldots, i_r \in E$:
> $$\boxed{\mathbb P(X_{t_1}=i_1, \ldots, X_{t_r}=i_r) = \lambda_{i_1}^{(t_1)} \prod_{\ell=2}^r p_{i_{\ell-1} i_\ell}^{(t_\ell - t_{\ell-1})}.}$$
>
> Đặc biệt, với các thời điểm liên tiếp $0, 1, \ldots, n$:
> $$\boxed{\mathbb P(X_0=i_0, X_1=i_1, \ldots, X_n=i_n) = \lambda_{i_0}^{(0)} p_{i_0 i_1} p_{i_1 i_2} \cdots p_{i_{n-1} i_n}.}$$
>
> **Áp dụng vào ví dụ chung 5 trạng thái (từ Dạng 1).**
>
> Xuất phát từ trạng thái $1$, tính $\mathbb P_1(X_1 = 2, X_3 = 2, X_4 = 5)$.
>
> Ở đây các thời điểm là $t_0 = 0 < t_1 = 1 < t_2 = 3 < t_3 = 4$ (có bước nhảy $\Delta t = 3 - 1 = 2$ từ $X_1$ sang $X_3$). Ta có:
> $$p_{22}^{(2)} = p_{21} p_{12} = \frac14 \cdot \frac12 = \frac18.$$
>
> Do đó:
> $$\begin{aligned}
> \mathbb P_1(X_1=2, X_3=2, X_4=5)
> &= p_{12} \cdot p_{22}^{(2)} \cdot p_{25} \\
> &= \frac12 \cdot \frac18 \cdot \frac12 = \boxed{\frac{1}{32}}.
> \end{aligned}$$
>
> **Lưu ý:** Khi đề bài bỏ trống một số thời điểm trung gian, khoảng cách $\Delta t = t_\ell - t_{\ell-1}$ bắt buộc phải dùng $p_{i_{\ell-1} i_\ell}^{(\Delta t)}$, không nhân xác suất một bước trực tiếp.

### Dạng 6. Xác suất có điều kiện đa thời điểm và Kỳ vọng có điều kiện

> [!exm] Dạng 6 — Xác suất có điều kiện tổng quát và Markov Bridge
> **1. Sắp xếp thời gian & Rút gọn:**
>
> Cần tính $\mathbb P(X_{u_1}=a_1, \ldots, X_{u_s}=a_s \mid X_{v_1}=b_1, \ldots, X_{v_m}=b_m)$ với các mốc thời gian đan xen bất kỳ:
> 1. Viết dưới dạng thương: $\dfrac{\mathbb P(\text{Giao tất cả biến cố ở tử và mẫu})}{\mathbb P(\text{Các biến cố ở mẫu})}$.
> 2. Trong cả tử và mẫu, **sắp xếp toàn bộ các trạng thái theo thứ tự thời gian tăng ngặt** $t_1 < t_2 < \cdots < t_r$.
> 3. Khai triển bằng công thức đường đi (Dạng 5) và rút gọn các nhân tử chung.
>
> **2. Ba công thức mẫu thường gặp nhất:**
> - **Mẫu A — Đan xen 4 thời điểm $k < i < l < j$ (Tách quá khứ – hiện tại – tương lai):**
>   Vì $X_l = d$ chặn giữa $(X_k, X_i)$ và $X_j$, nhờ tính chất Markov:
>   $$\boxed{\mathbb P(X_j = a, X_i = b \mid X_k = c, X_l = d) = \frac{p_{cb}^{(i-k)} p_{bd}^{(l-i)}}{p_{cd}^{(l-k)}} \cdot p_{da}^{(j-l)}.}$$
> - **Mẫu B — Markov Bridge 3 thời điểm ($a < b < c$):**
>   $$\boxed{\mathbb P(X_b = k \mid X_a = i, X_c = j) = \frac{p_{ik}^{(b-a)} p_{kj}^{(c-b)}}{p_{ij}^{(c-a)}}.}$$
> - **Mẫu C — Điều kiện nằm ở tương lai ($t_1 < t_2$, hỏi $X_{t_1}$ khi biết $X_{t_2}$ — Bayes Markov):**
>   $$\boxed{\mathbb P(X_{t_1} = i \mid X_{t_2} = j) = \frac{\lambda_i^{(t_1)} p_{ij}^{(t_2 - t_1)}}{\lambda_j^{(t_2)}} = \frac{\lambda_i^{(t_1)} p_{ij}^{(t_2 - t_1)}}{\sum_{k \in E} \lambda_k^{(t_1)} p_{kj}^{(t_2 - t_1)}}.}$$
>
> **3. Kỳ vọng có điều kiện $\mathbb E[g(X_n) \mid X_m = i]$ ($m \le n$):**
> $$\boxed{\mathbb E[g(X_n) \mid X_m = i] = \sum_{j\in E} g(j) \, p_{ij}^{(n-m)}.}$$
>
> **Áp dụng vào ví dụ chung 5 trạng thái (từ Dạng 1).**
>
> - **Ví dụ A (Markov Bridge 3 thời điểm):** Tính $\mathbb P(X_2 = 2 \mid X_0 = 1, X_3 = 5)$.
>   Vì $p_{12}^{(2)} = 0$, ta có ngay:
>   $$\mathbb P(X_2 = 2 \mid X_0 = 1, X_3 = 5) = \frac{p_{12}^{(2)} p_{25}^{(1)}}{p_{15}^{(3)}} = \boxed{0}.$$
>
> - **Ví dụ B (Đan xen 4 thời điểm $0 < 1 < 3 < 4$):** Tính $\mathbb P(X_4 = 5, X_1 = 2 \mid X_0 = 1, X_3 = 2)$.
>   Áp dụng Mẫu A với $p_{12} = \frac12$, $p_{22}^{(2)} = \frac18$, $p_{25} = \frac12$, và $p_{12}^{(3)} = p_{11}^{(2)}p_{12} = \frac18 \cdot \frac12 = \frac{1}{16}$:
>   $$\mathbb P(X_4 = 5, X_1 = 2 \mid X_0 = 1, X_3 = 2) = \frac{p_{12} \, p_{22}^{(2)}}{p_{12}^{(3)}} \cdot p_{25} = \frac{\frac12 \cdot \frac18}{\frac{1}{16}} \cdot \frac12 = \boxed{\frac12}.$$
>
> - **Ví dụ C (Bayes Markov — Tìm quá khứ khi biết tương lai):** Biết $\lambda^{(0)} = (1, 0, 0, 0, 0)$, tính $\mathbb P(X_1 = 2 \mid X_2 = 4)$.
>   Từ Dạng 4 có $\lambda_2^{(1)} = \frac12$ và $\lambda_4^{(2)} = \frac38$. Áp dụng Mẫu C:
>   $$\mathbb P(X_1 = 2 \mid X_2 = 4) = \frac{\lambda_2^{(1)} p_{24}}{\lambda_4^{(2)}} = \frac{\frac12 \cdot \frac14}{\frac38} = \boxed{\frac13}.$$

### Dạng 7. Phân lớp giao tiếp, tính tái diễn/thoáng qua và chu kỳ

> [!exm] Dạng 7 — Phân loại trạng thái trực tiếp trên ma trận $P$
> **1. Định nghĩa và tiêu chuẩn phân loại:**
> - **Khả đạt ($i \to j$):** $\exists n \ge 0$ sao cho $p_{ij}^{(n)} > 0$. **Giao tiếp ($i \leftrightarrow j$):** $i \to j$ và $j \to i$. Quan hệ giao tiếp chia $E$ thành các **lớp giao tiếp**.
> - **Lớp đóng vs. Lớp mở:** Lớp giao tiếp $C$ là **đóng** nếu $p_{ij} = 0$ với mọi $i \in C, j \notin C$ (khối $P_{C,C}$ có tổng mỗi hàng bằng $1$); ngược lại là **lớp mở**.
> - **Tái diễn vs. Thoáng qua:** Với $T_i = \inf\{n \ge 1 : X_n = i\}$ và $f_{ii} = \mathbb P_i(T_i < \infty)$:
>   - $i$ **tái diễn** $\iff f_{ii} = 1 \iff \sum_{n=1}^\infty p_{ii}^{(n)} = \infty$ (tái diễn dương nếu $\mathbb E_i[T_i] < \infty$; tái diễn không nếu $\mathbb E_i[T_i] = \infty$).
>   - $i$ **thoáng qua** $\iff f_{ii} < 1 \iff \sum_{n=1}^\infty p_{ii}^{(n)} < \infty$.
>   - **Quy tắc nhanh cho xích hữu hạn:** Lớp giao tiếp đóng $\iff$ **tái diễn dương**; lớp giao tiếp mở $\iff$ **thoáng qua**.
> - **Chu kỳ ($d(i)$):** $\boxed{d(i) = \gcd\{n \ge 1 : p_{ii}^{(n)} > 0\}}$ (tính chất theo lớp: $i \leftrightarrow j \implies d(i) = d(j)$; nếu $p_{ii} > 0 \implies d(i) = 1$).
>
> **Áp dụng vào ví dụ chung 5 trạng thái (từ Dạng 1).**
>
> **1. Tìm lớp giao tiếp và phân loại đóng/mở (quét trực tiếp trên ma trận $P$):**
> - Dòng $5$ có $p_{55} = 1 \implies \boxed{C_3 = \{5\}}$ là **lớp đóng** (trạng thái hấp thụ).
> - Dòng $3$ và $4$ chỉ có xác suất dương tại cột $3$ và $4$ ($p_{34} = \frac12 > 0$, $p_{43} = \frac14 > 0$, tổng hàng trong khối $\{3,4\}$ bằng $1$) $\implies \boxed{C_2 = \{3, 4\}}$ là **lớp đóng**.
> - Xóa $\{3, 4, 5\}$, còn lại $\{1, 2\}$ liên thông hai chiều ($p_{12} = \frac12 > 0$, $p_{21} = \frac14 > 0$) nhưng rò rỉ sang $\{3, 4, 5\}$ ($p_{13} = \frac12 > 0$) $\implies \boxed{C_1 = \{1, 2\}}$ là **lớp mở**.
>
> **2. Phân loại tái diễn và thoáng qua (do $E$ hữu hạn):**
> - $C_1 = \{1, 2\}$ là lớp mở $\implies \boxed{1, 2 \text{ thoáng qua}}$.
> - $C_2 = \{3, 4\}$ và $C_3 = \{5\}$ là các lớp đóng hữu hạn $\implies \boxed{3, 4, 5 \text{ tái diễn dương}}$.
>
> **3. Xác định chu kỳ:**
> - Với $1, 2$: mọi đường quay lại trong $\{1, 2\}$ chỉ đi theo chu trình $1 \to 2 \to 1$ độ dài chẵn $\implies \boxed{d(1) = d(2) = 2}$ (có chu kỳ).
> - Với $3, 4, 5$: có $p_{33} = \frac12 > 0$, $p_{44} = \frac34 > 0$, $p_{55} = 1 > 0 \implies \boxed{d(3) = d(4) = d(5) = 1}$ (phi chu kỳ).


> [!prp] Đặc trưng tương đương của tái diễn và thoáng qua
> Đặt số lần ghé trạng thái $i$ (kể cả thời điểm $0$):
> $$
> N_i=\sum_{n=0}^{\infty}\mathbf1_{\{X_n=i\}},
> \qquad
> G(i,i)=\mathbb E_i[N_i]
> =\sum_{n=0}^{\infty}p_{ii}^{(n)}.
> $$
>
> Với $f_{ii}=\mathbb P_i(T_i<\infty)$:
>
> $$
> \boxed{
> i\text{ tái diễn}
> \iff f_{ii}=1
> \iff \mathbb P_i(N_i=\infty)=1
> \iff G(i,i)=\infty.
> }
> $$
>
> $$
> \boxed{
> i\text{ thoáng qua}
> \iff f_{ii}<1
> \iff \mathbb P_i(N_i=\infty)=0
> \iff G(i,i)<\infty.
> }
> $$
>
> **Chứng minh:** Theo tính Markov mạnh, sau mỗi lần quay lại $i$, xác suất quay lại thêm một lần vẫn bằng $f_{ii}$. Vì vậy:
>
> $$
> \mathbb P_i(N_i\ge n)=f_{ii}^{n-1},
> \qquad n\ge1.
> $$
>
> Suy ra:
>
> $$
> \mathbb P_i(N_i=\infty)
> =\lim_{n\to\infty}f_{ii}^{n-1}
> =
> \begin{cases}
> 1,&f_{ii}=1,\\
> 0,&f_{ii}<1.
> \end{cases}
> $$
>
> Đồng thời:
>
> $$
> G(i,i)=\sum_{n=1}^{\infty}\mathbb P_i(N_i\ge n)
> =\sum_{n=1}^{\infty}f_{ii}^{n-1}
> =
> \begin{cases}
> \dfrac1{1-f_{ii}},&f_{ii}<1,\\
> \infty,&f_{ii}=1.
> \end{cases}
> $$
>
> Nếu $i$ thoáng qua, $N_i$ có phân phối hình học:
>
> $$
> \boxed{
> \mathbb P_i(N_i=n)
> =(1-f_{ii})f_{ii}^{n-1},
> \qquad n\ge1.
> }
> $$
>
> **Lưu ý:** $G(i,i)$ là kỳ vọng số lần ghé, không phải kỳ vọng thời gian quay lại $\mathbb E_i[T_i]$. Trạng thái tái diễn không vẫn có $G(i,i)=\infty$.


## III. Bảng tổng hợp bảy dạng

$$
\small
\begin{array}{|l|l|l|l|}
\hline
\textbf{Dạng} & \textbf{Đại lượng} & \textbf{Công thức cốt lõi} & \textbf{Lưu ý \& Bẫy} \\
\hline
\begin{aligned} &\textbf{1. Mô hình} \\ &\textbf{\& Markov} \end{aligned} & 
\begin{aligned} &\text{Lập } P; \\ &\text{CM Markov} \end{aligned} & 
\begin{aligned} &X_{n+1} = \phi(X_n, Y_{n+1}) \\ &(Y_n)\text{ i.i.d.}; \sum_j p_{ij} = 1 \end{aligned} & 
\begin{aligned} &\text{Markov } \ne \text{ độc lập.} \\ &\text{Hàng: đi, Cột: đến.} \end{aligned} \\
\hline
\begin{aligned} &\textbf{2. Chuyển} \\ &n \textbf{ bước} \end{aligned} & 
\begin{aligned} &p_{ij}^{(n)} = \\ &\mathbb{P}_i(X_n = j) \end{aligned} & 
\begin{aligned} &P^{(n)} = P^n \\ &p_{ij}^{(m+n)} = \sum_k p_{ik}^{(m)} p_{kj}^{(n)} \end{aligned} & 
\begin{aligned} &\textbf{Ở } j \text{ tại bước } n, \\ &\ne \textbf{lần đầu chạm } j. \end{aligned} \\
\hline
\begin{aligned} &\textbf{3. Công thức} \\ &P^n \textbf{ tổng quát} \end{aligned} & 
\begin{aligned} &\text{Tìm } p_{ij}^{(n)} \\ &\text{theo } n \end{aligned} & 
\begin{aligned} &p_{ij}^{(n)} = \sum_k a_k \lambda_k^n \\ &\rho e^{\pm i\varphi} \to \rho^n(a\cos n\varphi + b\sin n\varphi) \end{aligned} & 
\begin{aligned} &\text{Luôn có } \lambda_1 = 1. \\ &\text{Thay } n=0..r-1 \text{ tìm } a_k. \end{aligned} \\
\hline
\begin{aligned} &\textbf{4. Phân phối} \\ &\textbf{bước } n \end{aligned} & 
\begin{aligned} &\lambda^{(n)} = \\ &(\mathbb{P}(X_n=j)) \end{aligned} & 
\begin{aligned} &\lambda^{(n)} = \lambda^{(0)} P^n \\ &\lambda^{(n)} = \lambda^{(m)} P^{n-m} \end{aligned} & 
\begin{aligned} &\text{Nhân vectơ hàng } \lambda^{(0)} \\ &\text{vào bên \textbf{trái} } P^n. \end{aligned} \\
\hline
\begin{aligned} &\textbf{5. Xác suất} \\ &\textbf{đường đi} \end{aligned} & 
\begin{aligned} &\mathbb{P}(X_{t_1}=i_1, \\ &\ldots, X_{t_r}=i_r) \end{aligned} & 
\begin{aligned} &\lambda_{i_1}^{(t_1)} \prod_{\ell=2}^r p_{i_{\ell-1} i_\ell}^{(t_\ell - t_{\ell-1})} \\ &(t_1 < t_2 < \cdots < t_r) \end{aligned} & 
\begin{aligned} &\text{Xếp thời gian tăng dần.} \\ &\Delta t > 1 \implies \text{dùng } P^{\Delta t}. \end{aligned} \\
\hline
\begin{aligned} &\textbf{6. Xác suất} \\ &\textbf{điều kiện} \end{aligned} & 
\begin{aligned} &\mathbb{P}(X_j=a, X_i=b \\ &\mid X_k=c, X_l=d) \end{aligned} & 
\begin{aligned} &\dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)} \\ &\dfrac{p_{cb}^{(i-k)} p_{bd}^{(l-i)}}{p_{cd}^{(l-k)}} p_{da}^{(j-l)} \end{aligned} & 
\begin{aligned} &\text{Xếp thời gian tăng dần.} \\ &\text{ĐK tương lai} \implies \text{Bayes.} \end{aligned} \\
\hline
\begin{aligned} &\textbf{7. Phân loại} \\ &\textbf{trạng thái} \end{aligned} & 
\begin{aligned} &\text{Lớp đóng/mở,} \\ &\text{tái diễn, chu kỳ} \end{aligned} & 
\begin{aligned} &d(i) = \gcd\{n \ge 1 : p_{ii}^{(n)} > 0\} \\ &\text{Hữu hạn: đóng} \iff \text{tái diễn (+)} \end{aligned} & 
\begin{aligned} &\text{Lớp đóng } \ne \text{ hấp thụ.} \\ &\text{Có chu kỳ } \ne \text{ thoáng qua.} \end{aligned} \\
\hline
\end{array}
$$

# PHẦN 2. FIRST-STEP ANALYSIS

## I. Nguyên tắc chung

> [!def] Phương pháp First-Step
> Xét xích Markov có ma trận chuyển $P=(p_{ij})$. Ta cần tìm một đại lượng $v_i$ khi bắt đầu từ trạng thái $i$.
>
> Phương pháp First-Step dựa trên việc xét trạng thái ở bước tiếp theo:
>
> - Nếu bước đầu tiên đã đạt điều kiện cần tìm, ta nhận ngay giá trị tương ứng.
> - Nếu bước đầu tiên đi đến trạng thái khác, ta tiếp tục tính đại lượng cần tìm từ trạng thái mới.
>
> **Hai dạng phương trình cơ bản:**
>
> **1. Xác suất đạt một điều kiện**
>
> Nếu $v_i$ là xác suất đạt mục tiêu, ta có:
> $$
> v_i=\sum_{j\in E}p_{ij}v_j.
> $$
>
> Các trạng thái thuộc tập mục tiêu được gán giá trị biên theo biến cố đang xét.
>
> **2. Kỳ vọng của tổng chi phí**
>
> Nếu mỗi lần đang ở trạng thái $i$ ta nhận một khoản chi phí $c_i$, và dừng khi đạt tập mục tiêu $A$, thì:
> $$
> v_i=c_i+\sum_{j\notin A}p_{ij}v_j,
> \qquad i\notin A.
> $$
>
> Với $i\in A$, ta đặt $v_i=0$ vì quá trình đã dừng.
>
> **Lưu ý:**
> - Xác suất đạt mục tiêu là nghiệm không âm nhỏ nhất của hệ First-Step.
> - Kỳ vọng có thể bằng $+\infty$ nếu quá trình có khả năng không bao giờ dừng.
> - Với xích hữu hạn, nếu xác suất không đạt mục tiêu bằng 0 thì thời gian chạm mục tiêu có kỳ vọng hữu hạn.

> [!def] Hai thời điểm chạm cần phân biệt
> Với trạng thái $y$, định nghĩa:
> $$
> H_y=\inf\{n\ge0:X_n=y\},
> \qquad
> T_y=\inf\{n\ge1:X_n=y\}.
> $$
>
> - $H_y$: thời điểm chạm $y$ lần đầu, kể cả tại thời điểm $0$.
> - $T_y$: thời điểm quay lại $y$ lần đầu sau ít nhất một bước.
>
> Nếu $X_0=y$ thì $H_y=0$, còn $T_y$ là thời điểm quay lại thực sự.
>
> Nếu $X_0\ne y$ thì $H_y=T_y$.
>
> Với một tập trạng thái $A$:
> $$
> H_A=\inf\{n\ge0:X_n\in A\}.
> $$

## II. Tám dạng bài toán

### Dạng 1. Xác suất chạm tập trạng thái $A$

> [!exm] Dạng 1 — Xác suất chạm $A$
> Đặt:
> $$
> h_i^A=\mathbb P_i(H_A<\infty).
> $$
>
> **Điều kiện biên:**
> $$
> h_a^A=1,\qquad a\in A.
> $$
>
> Với $i\notin A$, áp dụng:
> $$
> h_i^A=\sum_{j\notin A}p_{ij}h_j^A
> +\sum_{a\in A}p_{ia}.
> $$
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Cho ma trận chuyển:
> $$
> P=
> \begin{pmatrix}
> 0&\frac12&\frac12&0&0\\
> \frac14&0&0&\frac14&\frac12\\
> 0&0&\frac12&\frac12&0\\
> 0&0&\frac14&\frac34&0\\
> 0&0&0&0&1
> \end{pmatrix}.
> $$
>
> Xét xác suất chạm tập:
> $$
> A=\{3,4,5\},\qquad S=E\setminus A=\{1,2\}.
> $$
>
> Điều kiện biên:
> $$
> h_3^A=h_4^A=h_5^A=1.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> h_1^A
> &=p_{12}h_2^A+p_{13}h_3^A\\
> &=\frac12h_2^A+\frac12.
> \end{aligned}
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> h_2^A
> &=p_{21}h_1^A+p_{24}h_4^A+p_{25}h_5^A\\
> &=\frac14h_1^A+\frac14+\frac12.
> \end{aligned}
> $$
>
> Thay phương trình thứ nhất vào phương trình thứ hai:
> $$
> h_2^A
> =\frac14\left(\frac12h_2^A+\frac12\right)+\frac34.
> $$
>
> Suy ra:
> $$
> h_2^A=1,\qquad h_1^A=1.
> $$
>
> **Kết luận:**
> $$
> \boxed{
> \mathbb P_1(H_A<\infty)
> =
> \mathbb P_2(H_A<\infty)=1.
> }
> $$
>
> Từ trạng thái $1$ hoặc $2$, xác suất cuối cùng chạm tập $\{3,4,5\}$ bằng $1$.

### Dạng 2. Xác suất chạm $B$ trước $C$

> [!exm] Dạng 2 — Xác suất chạm $B$ trước $C$
> Giả sử $B,C$ là hai tập trạng thái rời nhau. Đặt:
> $$
> u_i=\mathbb P_i(H_B<H_C).
> $$
>
> **Điều kiện biên:**
> $$
> u_b=1,\qquad b\in B,
> $$
> $$
> u_c=0,\qquad c\in C.
> $$
>
> Với $i\notin B\cup C$:
> $$
> u_i=
> \sum_{j\notin B\cup C}p_{ij}u_j
> +\sum_{b\in B}p_{ib}.
> $$
>
> Nếu quá trình không bao giờ chạm cả $B$ lẫn $C$, biến cố chạm $B$ trước $C$ không xảy ra.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Tính xác suất chạm $\{3,4\}$ trước trạng thái $5$:
> $$
> B=\{3,4\},\qquad C=\{5\},\qquad S=\{1,2\}.
> $$
>
> Điều kiện biên:
> $$
> u_3=u_4=1,\qquad u_5=0.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> u_1
> &=p_{12}u_2+p_{13}u_3\\
> &=\frac12u_2+\frac12.
> \end{aligned}
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> u_2
> &=p_{21}u_1+p_{24}u_4+p_{25}u_5\\
> &=\frac14u_1+\frac14.
> \end{aligned}
> $$
>
> Thay phương trình thứ nhất vào phương trình thứ hai:
> $$
> u_2=\frac14\left(\frac12u_2+\frac12\right)+\frac14.
> $$
>
> Suy ra:
> $$
> u_2=\frac37,\qquad u_1=\frac57.
> $$
>
> **Kết luận:**
> $$
> \boxed{
> \mathbb P_1(H_{\{3,4\}}<H_{\{5\}})=\frac57
> }
> $$
> $$
> \boxed{
> \mathbb P_2(H_{\{3,4\}}<H_{\{5\}})=\frac37
> }
> $$
>
> Xác suất chạm trạng thái $5$ trước $\{3,4\}$ là phần bù:
> $$
> \boxed{
> \mathbb P_1(H_{\{5\}}<H_{\{3,4\}})=\frac27,
> \qquad
> \mathbb P_2(H_{\{5\}}<H_{\{3,4\}})=\frac47.
> }
> $$

### Dạng 3. Kỳ vọng thời gian chạm tập $A$

> [!exm] Dạng 3 — Kỳ vọng thời gian chạm $A$
> Đặt:
> $$
> t_i^A=\mathbb E_i[H_A].
> $$
>
> **Điều kiện biên:**
> $$
> t_a^A=0,\qquad a\in A.
> $$
>
> Với $i\notin A$:
> $$
> t_i^A=1+\sum_{j\notin A}p_{ij}t_j^A.
> $$
>
> Số $1$ biểu thị một bước chuyển đầu tiên.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Tiếp tục xét:
> $$
> A=\{3,4,5\},\qquad S=\{1,2\}.
> $$
>
> Điều kiện biên:
> $$
> t_3^A=t_4^A=t_5^A=0.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> t_1^A
> &=1+p_{12}t_2^A+p_{13}t_3^A\\
> &=1+\frac12t_2^A.
> \end{aligned}
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> t_2^A
> &=1+p_{21}t_1^A+p_{24}t_4^A+p_{25}t_5^A\\
> &=1+\frac14t_1^A.
> \end{aligned}
> $$
>
> Thay phương trình thứ nhất vào phương trình thứ hai:
> $$
> t_2^A=1+\frac14\left(1+\frac12t_2^A\right).
> $$
>
> Suy ra:
> $$
> t_2^A=\frac{10}{7},
> \qquad
> t_1^A=\frac{12}{7}.
> $$
>
> **Kết luận:**
> $$
> \boxed{
> \mathbb E_1[H_A]=\frac{12}{7},
> \qquad
> \mathbb E_2[H_A]=\frac{10}{7}.
> }
> $$
>
> Nếu có xác suất dương không bao giờ chạm $A$, thì kỳ vọng thời gian chạm $A$ bằng $+\infty$.

### Dạng 4. Kỳ vọng số lần ghé thăm trạng thái $k$ trước khi chạm $A$

> [!exm] Dạng 4 — Số lần ghé thăm trạng thái $k$ trước khi chạm $A$
> Đặt:
> $$
> w_i^{(k)}
> =
> \mathbb E_i\left[
> \sum_{n=0}^{H_A-1}\mathbf 1_{\{X_n=k\}}
> \right],
> \qquad k\notin A.
> $$
>
> Đây là số lần quá trình ở trạng thái $k$ trước khi lần đầu chạm $A$.
>
> **Điều kiện biên:**
> $$
> w_a^{(k)}=0,\qquad a\in A.
> $$
>
> Với $i\notin A$:
> $$
> w_i^{(k)}
> =
> \mathbf 1_{\{i=k\}}
> +\sum_{j\notin A}p_{ij}w_j^{(k)}.
> $$
>
> Số hạng $\mathbf 1_{\{i=k\}}$ tính cả lần ghé thăm tại thời điểm ban đầu $n=0$.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Xét số lần ghé thăm trạng thái $2$ trước khi chạm:
> $$
> A=\{3,4,5\},\qquad k=2.
> $$
>
> Điều kiện biên:
> $$
> w_3^{(2)}=w_4^{(2)}=w_5^{(2)}=0.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> w_1^{(2)}
> &=\mathbf 1_{\{1=2\}}+p_{12}w_2^{(2)}\\
> &=\frac12w_2^{(2)}.
> \end{aligned}
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> w_2^{(2)}
> &=\mathbf 1_{\{2=2\}}+p_{21}w_1^{(2)}
>   +p_{24}w_4^{(2)}+p_{25}w_5^{(2)}\\
> &=1+\frac14w_1^{(2)}.
> \end{aligned}
> $$
>
> Thay phương trình thứ nhất vào phương trình thứ hai:
> $$
> w_2^{(2)}=1+\frac14\cdot\frac12w_2^{(2)}.
> $$
>
> Suy ra:
> $$
> w_2^{(2)}=\frac87,
> \qquad
> w_1^{(2)}=\frac47.
> $$
>
> **Kết luận:**
> $$
> \boxed{
> \mathbb E_1\left[
> \sum_{n=0}^{H_A-1}\mathbf 1_{\{X_n=2\}}
> \right]=\frac47
> }
> $$
> $$
> \boxed{
> \mathbb E_2\left[
> \sum_{n=0}^{H_A-1}\mathbf 1_{\{X_n=2\}}
> \right]=\frac87
> }
> $$
>
> Nếu quá trình có thể không bao giờ chạm $A$, số lần ghé thăm $k$ có thể có kỳ vọng vô hạn.

### Dạng 5. Xác suất quay lại trạng thái $y$

> [!exm] Dạng 5 — Xác suất quay lại trạng thái $y$
> Cần tính:
> $$
> f_{yy}=\mathbb P_y(T_y<\infty),
> \qquad T_y=\inf\{n\ge1:X_n=y\}.
> $$
>
> **Bước 1. Tính xác suất chạm $y$ từ các trạng thái khác.**
>
> Với mỗi $i\ne y$, đặt:
> $$
> q_i^{(y)}=\mathbb P_i(H_y<\infty).
> $$
>
> **Điều kiện biên:**
> $$
> q_y^{(y)}=1.
> $$
>
> Với mọi $i\ne y$, áp dụng First-Step:
> $$
> \boxed{
> q_i^{(y)}=\sum_{j\in E}p_{ij}q_j^{(y)}.
> }
> $$
>
> Nếu $i\not\to y$ thì:
> $$
> q_i^{(y)}=0.
> $$
>
> Khi hệ có nhiều nghiệm, chọn nghiệm không âm nhỏ nhất.
>
> **Bước 2. Tính xác suất quay lại $y$.**
>
> Sau khi tìm được các $q_i^{(y)}$, áp dụng First-Step tại trạng thái $y$:
> $$
> \boxed{
> f_{yy}=\sum_{j\in E}p_{yj}q_j^{(y)}.
> }
> $$
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> **a) Xét $y=1$.**
>
> Đặt:
> $$
> q_i^{(1)}=\mathbb P_i(H_1<\infty),\qquad i\ne1.
> $$
>
> Từ $3,4,5$ chỉ có thể di chuyển trong tập $\{3,4,5\}$, không thể đến $1$. Do đó:
> $$
> q_3^{(1)}=q_4^{(1)}=q_5^{(1)}=0.
> $$
>
> Điều kiện biên:
> $$
> q_1^{(1)}=1.
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> q_2^{(1)}
> &=p_{21}q_1^{(1)}+p_{24}q_4^{(1)}+p_{25}q_5^{(1)}\\
> &=\frac14\cdot1+\frac14\cdot0+\frac12\cdot0\\
> &=\frac14.
> \end{aligned}
> $$
>
> Sau khi tìm được các xác suất chạm, tính xác suất quay lại trạng thái $1$:
> $$
> \begin{aligned}
> f_{11}
> &=p_{11}q_1^{(1)}+p_{12}q_2^{(1)}+p_{13}q_3^{(1)}\\
> &=0+\frac12\cdot\frac14+\frac12\cdot0\\
> &=\frac18.
> \end{aligned}
> $$
>
> **b) Xét $y=2$.**
>
> Đặt:
> $$
> q_i^{(2)}=\mathbb P_i(H_2<\infty),\qquad i\ne2.
> $$
>
> Từ $3,4,5$ không thể đến $2$, nên:
> $$
> q_3^{(2)}=q_4^{(2)}=q_5^{(2)}=0.
> $$
>
> Điều kiện biên:
> $$
> q_2^{(2)}=1.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> q_1^{(2)}
> &=p_{12}q_2^{(2)}+p_{13}q_3^{(2)}\\
> &=\frac12\cdot1+\frac12\cdot0\\
> &=\frac12.
> \end{aligned}
> $$
>
> Sau khi tìm được các xác suất chạm, tính xác suất quay lại trạng thái $2$:
> $$
> \begin{aligned}
> f_{22}
> &=p_{21}q_1^{(2)}+p_{22}q_2^{(2)}
>   +p_{24}q_4^{(2)}+p_{25}q_5^{(2)}\\
> &=\frac14\cdot\frac12+0
>   +\frac14\cdot0+\frac12\cdot0\\
> &=\frac18.
> \end{aligned}
> $$
>
> **Kết luận.**
>
> Vì:
> $$
> f_{11}=f_{22}=\frac18<1,
> $$
> nên trạng thái $1,2$ đều **thoáng qua** (transient).
>
> Xác suất không bao giờ quay lại trạng thái ban đầu:
> $$
> \begin{aligned}
> \mathbb P_1(T_1=\infty)
> &=1-f_{11}=\frac78,\\
> \mathbb P_2(T_2=\infty)
> &=1-f_{22}=\frac78.
> \end{aligned}
> $$
>
> **Lưu ý phân biệt ký hiệu:**
> - $q_i^{(y)}$: xác suất chạm $y$ khi xuất phát từ $i\ne y$.
> - $q_y^{(y)}=1$: điều kiện biên, không phải xác suất quay lại.
> - $f_{yy}$: xác suất quay lại $y$ khi xuất phát từ chính $y$, là đại lượng thực sự cần tìm.

> [!exm] Dạng 6 — Kỳ vọng thời gian quay lại trạng thái $y$
> Cần tính:
> $$
> m_y=\mathbb E_y[T_y].
> $$
>
> **Bước 1. Đặt các ẩn trung gian.**
>
> Với mỗi trạng thái $i\ne y$, đặt:
> $$
> t_i=\mathbb E_i[H_y].
> $$
>
> **Bước 2. Thiết lập điều kiện biên.**
>
> Vì đã ở trạng thái đích $y$, thời gian chạm $y$ bằng $0$:
> $$
> t_y=0.
> $$
>
> **Bước 3. Lập hệ First-Step.**
>
> Với mọi $i\ne y$:
> $$
> \boxed{
> t_i=1+\sum_{j\in E}p_{ij}t_j.
> }
> $$
>
> Trong đó $t_y=0$ đã được xác định ở bước trước.
>
> **Bước 4. Tính kỳ vọng thời gian quay lại.**
>
> Sau khi tìm được các $t_i$, áp dụng First-Step tại trạng thái xuất phát $y$:
> $$
> \boxed{
> m_y=1+\sum_{j\in E}p_{yj}t_j.
> }
> $$
>
> Nếu hệ cho thấy có xác suất dương không bao giờ chạm $y$, thì kỳ vọng tương ứng bằng $+\infty$.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> **a) Tính kỳ vọng thời gian quay lại trạng thái $1$.**
>
> Chọn $y=1$. Đặt:
> $$
> t_i=\mathbb E_i[H_1],\qquad t_1=0.
> $$
>
> Áp dụng cùng một công thức First-Step cho từng trạng thái $i\ne1$:
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> t_2
> &=1+p_{21}t_1+p_{24}t_4+p_{25}t_5\\
> &=1+\frac14t_1+\frac14t_4+\frac12t_5.
> \end{aligned}
> $$
>
> Tại trạng thái $3$:
> $$
> t_3=1+\frac12t_3+\frac12t_4.
> $$
>
> Tại trạng thái $4$:
> $$
> t_4=1+\frac14t_3+\frac34t_4.
> $$
>
> Tại trạng thái $5$:
> $$
> t_5=1+t_5.
> $$
>
> Từ phương trình cuối, $t_5=+\infty$. Thay vào các phương trình còn lại, ta có:
> $$
> t_4=+\infty,\qquad
> t_3=+\infty,\qquad
> t_2=+\infty.
> $$
>
> Cuối cùng, áp dụng First-Step tại trạng thái $1$:
> $$
> \begin{aligned}
> m_1
> &=1+p_{12}t_2+p_{13}t_3\\
> &=1+\frac12\cdot\infty+\frac12\cdot\infty\\
> &=+\infty.
> \end{aligned}
> $$
>
> **b) Tính kỳ vọng thời gian quay lại trạng thái $2$.**
>
> Chọn $y=2$. Đặt:
> $$
> t_i=\mathbb E_i[H_2],\qquad t_2=0.
> $$
>
> Áp dụng cùng công thức First-Step cho từng trạng thái $i\ne2$:
>
> Tại trạng thái $1$:
> $$
> t_1=1+\frac12t_2+\frac12t_3.
> $$
>
> Tại trạng thái $3$:
> $$
> t_3=1+\frac12t_3+\frac12t_4.
> $$
>
> Tại trạng thái $4$:
> $$
> t_4=1+\frac14t_3+\frac34t_4.
> $$
>
> Tại trạng thái $5$:
> $$
> t_5=1+t_5.
> $$
>
> Từ phương trình cuối, $t_5=+\infty$. Tiếp tục xét các phương trình còn lại:
> $$
> t_4=+\infty,\qquad
> t_3=+\infty,\qquad
> t_1=+\infty.
> $$
>
> Cuối cùng, áp dụng First-Step tại trạng thái $2$:
> $$
> \begin{aligned}
> m_2
> &=1+p_{21}t_1+p_{24}t_4+p_{25}t_5\\
> &=1+\frac14\cdot\infty
> +\frac14\cdot\infty+\frac12\cdot\infty\\
> &=+\infty.
> \end{aligned}
> $$
>
> **Kết luận:**
> $$
> \boxed{
> \mathbb E_1[T_1]=\mathbb E_2[T_2]=+\infty.
> }
> $$
> **Kiểm tra chéo bằng công thức phân phối dừng (Phần 3):**
> - Nếu $y$ thuộc một lớp đóng tái diễn dương có phân phối dừng riêng $\rho$ (chuẩn hóa trên lớp đóng đó), ta có thể kiểm tra nhanh hoặc tính trực tiếp mà không cần giải lại hệ First-step:
> $$
> \boxed{
> m_y = \mathbb E_y[T_y] = \frac{1}{\rho_y}.
> }
> $$
> Chẳng hạn, với trạng thái $3$ và $4$ trên lớp đóng $\{3,4\}$ có $\rho^{(1)}=\left(\frac13,\frac23\right)$, ta suy ra ngay $m_3=3$ và $m_4=\frac32$.
> - Ngược lại, với các trạng thái thoáng qua $1,2$ (nằm ở lớp mở, $\pi_1=\pi_2=0$), hệ thức trên khẳng định ngay $m_1=m_2=+\infty$, khớp hoàn toàn với kết quả giải hệ First-step ở trên.

### Dạng 7. Hàm Green — Kỳ vọng tổng số lần ghé thăm trạng thái $k$

> [!exm] Dạng 7 — Hàm Green
> Đặt:
> $$
> G(i,k)
> =
> \mathbb E_i\left[
> \sum_{n=0}^{\infty}\mathbf 1_{\{X_n=k\}}
> \right]
> =
> \sum_{n=0}^{\infty}p_{ik}^{(n)}.
> $$
>
> Đây là tổng số lần quá trình ghé thăm trạng thái $k$, tính cả thời điểm ban đầu.
>
> First-Step equation:
> $$
> G(i,k)
> =
> \mathbf 1_{\{i=k\}}
> +\sum_{j\in E}p_{ij}G(j,k).
> $$
>
> Không có điều kiện biên dừng vì quá trình được xét trên toàn bộ thời gian vô hạn.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> **a) Tính $G(1,1)$.**
>
> Vì từ $3,4,5$ không thể quay lại $1$:
> $$
> G(3,1)=G(4,1)=G(5,1)=0.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> G(1,1)
> &=1+p_{12}G(2,1)+p_{13}G(3,1)\\
> &=1+\frac12G(2,1).
> \end{aligned}
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> G(2,1)
> &=p_{21}G(1,1)+p_{24}G(4,1)+p_{25}G(5,1)\\
> &=\frac14G(1,1).
> \end{aligned}
> $$
>
> Thay vào phương trình đầu:
> $$
> G(1,1)=1+\frac12\cdot\frac14G(1,1).
> $$
>
> Suy ra:
> $$
> \boxed{G(1,1)=\frac87.}
> $$
>
> **b) Tính $G(2,2)$.**
>
> Vì từ $3,4,5$ không thể quay lại $2$:
> $$
> G(3,2)=G(4,2)=G(5,2)=0.
> $$
>
> Tại trạng thái $1$:
> $$
> \begin{aligned}
> G(1,2)
> &=p_{12}G(2,2)+p_{13}G(3,2)\\
> &=\frac12G(2,2).
> \end{aligned}
> $$
>
> Tại trạng thái $2$:
> $$
> \begin{aligned}
> G(2,2)
> &=1+p_{21}G(1,2)+p_{24}G(4,2)+p_{25}G(5,2)\\
> &=1+\frac14G(1,2).
> \end{aligned}
> $$
>
> Thay vào:
> $$
> G(2,2)=1+\frac14\cdot\frac12G(2,2).
> $$
>
> Suy ra:
> $$
> \boxed{G(2,2)=\frac87.}
> $$
>
> **c) Liên hệ với xác suất không quay lại.**
>
> Với trạng thái thoáng qua $k$:
> $$
> G(k,k)=\frac{1}{\mathbb P_k(T_k=\infty)}
> =\frac{1}{1-f_{kk}}.
> $$
>
> Trong ví dụ:
> $$
> G(1,1)=\frac{1}{1-\frac18}=\frac87,
> $$
> $$
> G(2,2)=\frac{1}{1-\frac18}=\frac87.
> $$
>
> Do đó:
> $$
> \boxed{
> \mathbb P_1(T_1=\infty)
> =
> \mathbb P_2(T_2=\infty)
> =\frac{1}{G(i,i)}=\frac78.
> }
> $$
>
> **Một số tính chất cần nhớ:**
>
> - Nếu $i\not\to k$ thì $G(i,k)=0$.
> - Nếu $k$ thoáng qua thì $G(k,k)<\infty$.
> - Nếu $k$ tái diễn thì $G(k,k)=\infty$.
> - Nếu $k$ tái diễn và $i\to k$ thì $G(i,k)=\infty$.
>
> Không nên mặc định hệ Green luôn có nghiệm hữu hạn. Cần xác định tính tái diễn hoặc thoáng qua trước khi giải.
>
> **d) Phân phối số lần ghé trạng thái $1$.**
>
> Từ Dạng 5, $f_{11}=\frac18<1$. Vì vậy $N_1$ có phân phối hình học trên $\{1,2,\ldots\}$:
>
> $$
> \boxed{
> \mathbb P_1(N_1=n)
> =\frac78\left(\frac18\right)^{n-1},
> \qquad n\ge1.
> }
> $$
>
> Chẳng hạn:
>
> $$
> \mathbb P_1(N_1=2)=\frac7{64},
> \qquad
> \mathbb P_1(N_1\ge3)=\frac1{64}.
> $$
>
> Kỳ vọng:
>
> $$
> \boxed{
> \mathbb E_1[N_1]
> =\frac1{1-f_{11}}
> =\frac87=G(1,1).
> }
> $$
>
> Ngược lại, các trạng thái $3,4,5$ tái diễn nên:
>
> $$
> \boxed{
> \mathbb P_i(N_i=\infty)=1,\qquad
> G(i,i)=\infty,\quad i\in\{3,4,5\}.
> }
> $$



### Dạng 8. Giải bài toán bằng phương pháp ma trận

> [!thm] D8. Phương pháp ma trận cho thời gian chạm, số lần ghé và xác suất quay lại
> Xét xích Markov hữu hạn $(X_n)_{n\ge0}$ trên không gian trạng thái $E$, có ma trận chuyển $P$.
>
> Cho $A\subseteq E$ là tập đích và $S=E\setminus A$. Sắp xếp các trạng thái theo thứ tự $S$ trước, $A$ sau:
>
> $$
> P=
> \begin{pmatrix}
> Q&R\\
> C&D
> \end{pmatrix}.
> $$
>
> Trong đó:
> - $Q=(p_{ij})_{i,j\in S}$: xác suất chuyển giữa các trạng thái chưa chạm đích.
> - $R=(p_{ij})_{i\in S,j\in A}$: xác suất chuyển từ $S$ vào tập đích $A$.
> - $\mathbf1_S,\mathbf1_A$: vector cột toàn số $1$ tương ứng với $S,A$.
>
> Đặt:
>
> $$
> H_A=\inf\{n\ge0:X_n\in A\},
> \qquad
> T_i=\inf\{n\ge1:X_n=i\}.
> $$
>
> $H_A$ là thời gian chạm tập $A$; $T_i$ là thời gian quay lại trạng thái $i$.
>
> **I. Các công thức hữu hạn bước**
>
> **1. Xác suất chưa chạm $A$ sau $n$ bước**
>
> $$
> \boxed{
> \mathbb P_i(H_A>n)
> =(Q^n\mathbf1_S)_i,\qquad i\in S.
> }
> $$
>
> **2. Xác suất chạm $A$ không quá $n$ bước**
>
> $$
> \boxed{
> \mathbf F(n)=\mathbf1_S-Q^n\mathbf1_S.
> }
> $$
>
> Trong đó $F_i(n)=\mathbb P_i(H_A\le n)$.
>
> **3. Xác suất lần đầu chạm $A$ đúng bước $n$**
>
> $$
> \boxed{
> \mathbf p(n)=Q^{n-1}R\mathbf1_A,
> \qquad n\ge1.
> }
> $$
>
> Vì $Q\mathbf1_S+R\mathbf1_A=\mathbf1_S$, ta cũng có:
>
> $$
> \boxed{
> \mathbf p(n)=Q^{n-1}\mathbf1_S-Q^n\mathbf1_S.
> }
> $$
>
> **4. Xác suất lần đầu chạm tại trạng thái cụ thể $j\in A$**
>
> Đúng bước $n$:
>
> $$
> \boxed{
> \mathbb P_i(H_A=n,X_{H_A}=j)
> =(Q^{n-1}R)_{ij}.
> }
> $$
>
> Không quá $n$ bước:
>
> $$
> \boxed{
> B(n)=\sum_{k=0}^{n-1}Q^kR.
> }
> $$
>
> Trong đó:
>
> $$
> B(n)_{ij}
> =\mathbb P_i(H_A\le n,X_{H_A}=j).
> $$
>
> Kiểm tra:
>
> $$
> \boxed{B(n)\mathbf1_A=\mathbf F(n).}
> $$
>
> **5. Công thức truy hồi**
>
> $$
> \boxed{
> \mathbf F(0)=\mathbf0,
> \qquad
> \mathbf F(n)=Q\mathbf F(n-1)+R\mathbf1_A.
> }
> $$
>
> **II. Ma trận cơ bản**
>
> Giả sử $H_A<\infty$ hầu chắc chắn từ mọi trạng thái trong $S$. Khi đó $Q^n\to0$ và:
>
> $$
> \boxed{
> N=(I-Q)^{-1}
> =\sum_{n=0}^{\infty}Q^n.
> }
> $$
>
> $N$ được gọi là ma trận cơ bản (fundamental matrix).
>
> **6. Kỳ vọng thời gian chạm tập $A$**
>
> $$
> \boxed{
> \mathbf t=N\mathbf1_S,
> \qquad
> t_i=\mathbb E_i[H_A].
> }
> $$
>
> **7. Xác suất trạng thái đầu tiên được chạm trong $A$**
>
> $$
> \boxed{B=NR.}
> $$
>
> Trong đó:
>
> $$
> B_{ij}=\mathbb P_i(X_{H_A}=j),
> \qquad i\in S,\ j\in A.
> $$
>
> Vì chắc chắn chạm $A$, ta có:
>
> $$
> \boxed{B\mathbf1_A=\mathbf1_S.}
> $$
>
> **8. Kỳ vọng số lần ghé trạng thái $j\in S$ trước khi chạm $A$**
>
> Đặt:
>
> $$
> V_j=\sum_{n=0}^{H_A-1}\mathbf1_{\{X_n=j\}}.
> $$
>
> Khi đó:
>
> $$
> \boxed{\mathbb E_i[V_j]=N_{ij}.}
> $$
>
> Lần ghé tại thời điểm $0$ được tính nếu $i=j$.
>
> Tổng số lần ghé các trạng thái thuộc $S$ chính là thời gian chạm:
>
> $$
> \boxed{
> \mathbb E_i[H_A]=\sum_{j\in S}N_{ij}.
> }
> $$
>
> **III. Liên hệ với hàm Green và xác suất quay lại**
>
> Giả sử $S$ chính là tập các trạng thái thoáng qua của xích hữu hạn, còn $A$ là hợp các lớp đóng còn lại.
>
> Vì không thể quay lại $S$ sau khi đã vào $A$, ta có:
>
> **9. Hàm Green**
>
> $$
> G(i,j)
> =\sum_{n=0}^{\infty}p_{ij}^{(n)}
> =\mathbb E_i\left[
> \sum_{n=0}^{\infty}\mathbf1_{\{X_n=j\}}
> \right].
> $$
>
> Với $i,j\in S$:
>
> $$
> \boxed{G(i,j)=N_{ij}.}
> $$
>
> **10. Xác suất quay lại trạng thái $i\in S$**
>
> Đặt $f_{ii}=\mathbb P_i(T_i<\infty)$.
>
> Từ:
>
> $$
> G(i,i)=1+f_{ii}G(i,i),
> $$
>
> suy ra:
>
> $$
> \boxed{
> f_{ii}=1-\frac1{N_{ii}}.
> }
> $$
>
> Vì $N_{ii}<\infty$, ta có $f_{ii}<1$.
>
> **11. Xác suất chạm trạng thái $j\in S$**
>
> Với $H_j=\inf\{n\ge0:X_n=j\}$:
>
> $$
> G(i,j)=\mathbb P_i(H_j<\infty)G(j,j).
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb P_i(H_j<\infty)
> =\frac{N_{ij}}{N_{jj}},
> \qquad i,j\in S.
> }
> $$
>
> Đặc biệt, nếu $i=j$, vế phải bằng $1$ vì $H_i=0$ khi xuất phát từ $i$. Công thức này không tính xác suất quay lại.
>
> **12. Phân phối số lần ghé một trạng thái thoáng qua**
>
> Nếu xuất phát từ $i$ và $N_i$ là tổng số lần ghé $i$, tính cả thời điểm $0$, thì:
>
> $$
> \boxed{
> \mathbb P_i(N_i=m)
> =(f_{ii})^{m-1}(1-f_{ii}),
> \quad m\ge1.
> }
> $$
>
> Vì vậy:
>
> $$
> \boxed{
> \mathbb E_i[N_i]
> =\frac1{1-f_{ii}}
> =N_{ii}.
> }
> $$
>
> **Điều kiện áp dụng**
>
> - Các công thức hữu hạn bước (1)–(5) luôn đúng với $i\in S$, kể cả khi $A$ không đóng.
> - Các công thức dùng $N=(I-Q)^{-1}$ yêu cầu xích chạm $A$ hầu chắc chắn từ mọi trạng thái thuộc $S$.
> - Các công thức $G(i,j)=N_{ij}$, $f_{ii}=1-1/N_{ii}$ và $\mathbb P_i(H_j<\infty)=N_{ij}/N_{jj}$ yêu cầu $S$ là khối thoáng qua và không có đường quay lại $S$ sau khi rời khỏi nó.
> - Với trạng thái tái diễn $i$, ta có $f_{ii}=1$ và $G(i,i)=\infty$; không dùng công thức nghịch đảo của khối chứa trạng thái tái diễn.
> - Nếu $I-Q$ không khả nghịch, không được áp dụng trực tiếp các công thức chứa $N$; vẫn có thể tính các xác suất hữu hạn bước bằng $Q^n$.

> [!exm] D8 — Ví dụ tổng hợp trên xích Markov 5 trạng thái
>
> Cho:
>
> $$
> P=
> \begin{pmatrix}
> 0&\frac12&\frac12&0&0\\
> \frac14&0&0&\frac14&\frac12\\
> 0&0&\frac12&\frac12&0\\
> 0&0&\frac14&\frac34&0\\
> 0&0&0&0&1
> \end{pmatrix}.
> $$
>
> Xét tập đích $A=\{3,4,5\}$ và $S=\{1,2\}$.
>
> Các trạng thái $1,2$ thoáng qua. Các lớp $\{3,4\}$ và $\{5\}$ đóng, nên một khi xích rời khỏi $S$, nó không thể quay lại.
>
> **Bước chuẩn bị: Trích xuất ma trận**
>
> $$
> Q=
> \begin{pmatrix}
> 0&\frac12\\
> \frac14&0
> \end{pmatrix},
> \qquad
> R=
> \begin{pmatrix}
> \frac12&0&0\\
> 0&\frac14&\frac12
> \end{pmatrix}.
> $$
>
> Trong đó:
>
> $$
> Q^2=
> \begin{pmatrix}
> \frac18&0\\
> 0&\frac18
> \end{pmatrix}
> =\frac18I.
> $$
>
> Do đó:
>
> $$
> Q^{2m}=\left(\frac18\right)^mI,
> \qquad
> Q^{2m+1}=\left(\frac18\right)^mQ.
> $$
>
> Suy ra $Q^n\to0$, nên ma trận cơ bản tồn tại.
>
> **Câu 1. Tính xác suất chạm $A$ không quá $2$ bước nếu xuất phát từ $1$ hoặc $2$.**
>
> **Giải.**
>
> $$
> \begin{aligned}
> \mathbf F(2)
> &=\mathbf1_S-Q^2\mathbf1_S\\
> &=
> \begin{pmatrix}1\\1\end{pmatrix}
> -
> \begin{pmatrix}
> \frac18&0\\
> 0&\frac18
> \end{pmatrix}
> \begin{pmatrix}1\\1\end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}\frac78\\\frac78\end{pmatrix}}.
> \end{aligned}
> $$
>
> Vậy:
>
> $$
> \boxed{
> \mathbb P_1(H_A\le2)
> =\mathbb P_2(H_A\le2)=\frac78.
> }
> $$
>
> **Câu 2. Tính xác suất chưa chạm $A$ sau $3$ bước.**
>
> **Giải.**
>
> Ta có:
>
> $$
> Q^3=Q^2Q
> =
> \begin{pmatrix}
> 0&\frac1{16}\\
> \frac1{32}&0
> \end{pmatrix}.
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> Q^3\mathbf1_S
> &=
> \begin{pmatrix}
> 0&\frac1{16}\\
> \frac1{32}&0
> \end{pmatrix}
> \begin{pmatrix}1\\1\end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac1{16}\\
> \frac1{32}
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Vậy:
>
> $$
> \boxed{
> \mathbb P_1(H_A>3)=\frac1{16},
> \qquad
> \mathbb P_2(H_A>3)=\frac1{32}.
> }
> $$
>
> **Câu 3. Tính xác suất chạm $A$ không quá $3$ bước.**
>
> **Giải.**
>
> $$
> \begin{aligned}
> \mathbf F(3)
> &=\mathbf1_S-Q^3\mathbf1_S\\
> &=
> \begin{pmatrix}1\\1\end{pmatrix}
> -
> \begin{pmatrix}\frac1{16}\\\frac1{32}\end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac{15}{16}\\
> \frac{31}{32}
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb P_1(H_A\le3)=\frac{15}{16},
> \qquad
> \mathbb P_2(H_A\le3)=\frac{31}{32}.
> }
> $$
>
> **Câu 4. Tính xác suất lần đầu chạm $A$ đúng bước thứ $3$.**
>
> **Giải.**
>
> Trước hết:
>
> $$
> R\mathbf1_A=
> \begin{pmatrix}
> \frac12\\
> \frac34
> \end{pmatrix}.
> $$
>
> Áp dụng:
>
> $$
> \begin{aligned}
> \mathbf p(3)
> &=Q^2R\mathbf1_A\\
> &=
> \begin{pmatrix}
> \frac18&0\\
> 0&\frac18
> \end{pmatrix}
> \begin{pmatrix}
> \frac12\\
> \frac34
> \end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac1{16}\\
> \frac3{32}
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Vậy:
>
> $$
> \boxed{
> \mathbb P_1(H_A=3)=\frac1{16},
> \qquad
> \mathbb P_2(H_A=3)=\frac3{32}.
> }
> $$
>
> **Câu 5. Nếu xuất phát từ $1$, tính xác suất lần đầu chạm $A$ đúng bước thứ $2$ tại trạng thái $5$.**
>
> **Giải.**
>
> Ta tính:
>
> $$
> \begin{aligned}
> QR
> &=
> \begin{pmatrix}
> 0&\frac12\\
> \frac14&0
> \end{pmatrix}
> \begin{pmatrix}
> \frac12&0&0\\
> 0&\frac14&\frac12
> \end{pmatrix}\\
> &=
> \begin{pmatrix}
> 0&\frac18&\frac14\\
> \frac18&0&0
> \end{pmatrix}.
> \end{aligned}
> $$
>
> Lấy phần tử hàng $1$, cột ứng với trạng thái $5$:
>
> $$
> \boxed{
> \mathbb P_1(H_A=2,X_{H_A}=5)=\frac14.
> }
> $$
>
> **Câu 6. Tính ma trận xác suất lần đầu chạm từng trạng thái thuộc $A$ trong không quá $2$ bước.**
>
> **Giải.**
>
> $$
> B(2)=R+QR.
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> B(2)
> &=
> \begin{pmatrix}
> \frac12&0&0\\
> 0&\frac14&\frac12
> \end{pmatrix}
> +
> \begin{pmatrix}
> 0&\frac18&\frac14\\
> \frac18&0&0
> \end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac12&\frac18&\frac14\\
> \frac18&\frac14&\frac12
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Các hàng tương ứng với trạng thái xuất phát $1,2$; các cột tương ứng với trạng thái đầu tiên được chạm $3,4,5$.
>
> Kiểm tra:
>
> $$
> B(2)\mathbf1_A
> =
> \begin{pmatrix}
> \frac78\\
> \frac78
> \end{pmatrix}
> =\mathbf F(2).
> $$
>
> **Câu 7. Biết xuất phát từ $1$ và đã chạm $A$ không quá $2$ bước, tính xác suất trạng thái đầu tiên được chạm là $5$.**
>
> **Giải.**
>
> Áp dụng xác suất có điều kiện:
>
> $$
> \begin{aligned}
> &\mathbb P_1(X_{H_A}=5\mid H_A\le2)\\
> &=
> \frac{
> \mathbb P_1(H_A\le2,X_{H_A}=5)
> }{
> \mathbb P_1(H_A\le2)
> }\\
> &=
> \frac{\frac14}{\frac78}
> =\boxed{\frac27}.
> \end{aligned}
> $$
>
> **Câu 8. Tính xác suất cuối cùng chạm tập $A$.**
>
> **Giải.**
>
> Vì $Q^n\to0$:
>
> $$
> \begin{aligned}
> \mathbb P_i(H_A<\infty)
> &=\lim_{n\to\infty}\mathbb P_i(H_A\le n)\\
> &=1-\lim_{n\to\infty}(Q^n\mathbf1_S)_i\\
> &=1.
> \end{aligned}
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb P_1(H_A<\infty)
> =\mathbb P_2(H_A<\infty)=1.
> }
> $$
>
> **Câu 9. Tính kỳ vọng thời gian chạm tập $A$ bằng ma trận cơ bản.**
>
> **Giải.**
>
> Ta có:
>
> $$
> I-Q=
> \begin{pmatrix}
> 1&-\frac12\\
> -\frac14&1
> \end{pmatrix}.
> $$
>
> Vì:
>
> $$
> \det(I-Q)=1-\frac18=\frac78,
> $$
>
> nên:
>
> $$
> \begin{aligned}
> N=(I-Q)^{-1}
> &=
> \frac87
> \begin{pmatrix}
> 1&\frac12\\
> \frac14&1
> \end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac87&\frac47\\
> \frac27&\frac87
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Kỳ vọng thời gian chạm:
>
> $$
> \begin{aligned}
> \mathbf t
> &=N\mathbf1_S\\
> &=
> \begin{pmatrix}
> \frac87&\frac47\\
> \frac27&\frac87
> \end{pmatrix}
> \begin{pmatrix}1\\1\end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac{12}{7}\\
> \frac{10}{7}
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb E_1[H_A]=\frac{12}{7},
> \qquad
> \mathbb E_2[H_A]=\frac{10}{7}.
> }
> $$
>
> **Câu 10. Tính xác suất trạng thái đầu tiên được chạm trong $A$ là $3$, $4$ hoặc $5$, không giới hạn số bước.**
>
> **Giải.**
>
> Áp dụng:
>
> $$
> B=NR.
> $$
>
> Ta có:
>
> $$
> \begin{aligned}
> B
> &=
> \begin{pmatrix}
> \frac87&\frac47\\
> \frac27&\frac87
> \end{pmatrix}
> \begin{pmatrix}
> \frac12&0&0\\
> 0&\frac14&\frac12
> \end{pmatrix}\\
> &=
> \boxed{
> \begin{pmatrix}
> \frac47&\frac17&\frac27\\
> \frac17&\frac27&\frac47
> \end{pmatrix}}.
> \end{aligned}
> $$
>
> Nếu xuất phát từ $1$, xác suất lần đầu chạm $A$ tại $3,4,5$ lần lượt là:
>
> $$
> \boxed{\frac47,\quad\frac17,\quad\frac27.}
> $$
>
> Nếu xuất phát từ $2$, các xác suất tương ứng là:
>
> $$
> \boxed{\frac17,\quad\frac27,\quad\frac47.}
> $$
>
> Kiểm tra:
>
> $$
> B\mathbf1_A=\mathbf1_S.
> $$
>
> **Câu 11. Tính kỳ vọng số lần ghé trạng thái $1$ và $2$ trước khi chạm $A$.**
>
> **Giải.**
>
> Vì $S=\{1,2\}$ là khối thoáng qua:
>
> $$
> G(i,j)=N_{ij},\qquad i,j\in S.
> $$
>
> Từ ma trận $N$:
>
> $$
> \boxed{
> \begin{aligned}
> G(1,1)&=\frac87,\\
> G(1,2)&=\frac47,\\
> G(2,1)&=\frac27,\\
> G(2,2)&=\frac87.
> \end{aligned}}
> $$
>
> Chẳng hạn, nếu xuất phát từ $1$, số lần ghé trạng thái $2$ trước khi vào $A$ có kỳ vọng $\frac47$.
>
> Kiểm tra bằng tổng số lần ghé:
>
> $$
> \begin{aligned}
> \mathbb E_1[H_A]
> &=G(1,1)+G(1,2)\\
> &=\frac87+\frac47\\
> &=\frac{12}{7}.
> \end{aligned}
> $$
>
> Kết quả khớp với Câu 9.
>
> **Câu 12. Tính xác suất quay lại trạng thái $1$ và $2$.**
>
> **Giải.**
>
> Vì $1,2$ thoáng qua:
>
> $$
> f_{ii}=1-\frac1{N_{ii}}.
> $$
>
> Với $N_{11}=N_{22}=\frac87$:
>
> $$
> \begin{aligned}
> f_{11}
> &=1-\frac1{8/7}
> =1-\frac78
> =\boxed{\frac18},\\
> f_{22}
> &=1-\frac1{8/7}
> =\boxed{\frac18}.
> \end{aligned}
> $$
>
> Vậy:
>
> $$
> \boxed{f_{11}=f_{22}=\frac18.}
> $$
>
> Do $\{3,4\}$ là lớp đóng hữu hạn và $5$ hấp thụ:
>
> $$
> \boxed{f_{33}=f_{44}=f_{55}=1.}
> $$
>
> **Câu 13. Tính xác suất chạm trạng thái $1$ khi xuất phát từ $2$, và ngược lại.**
>
> **Giải.**
>
> Với $i,j\in S$:
>
> $$
> \mathbb P_i(H_j<\infty)
> =\frac{N_{ij}}{N_{jj}}.
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> \mathbb P_2(H_1<\infty)
> &=\frac{N_{21}}{N_{11}}
> =\frac{2/7}{8/7}
> =\boxed{\frac14},\\
> \mathbb P_1(H_2<\infty)
> &=\frac{N_{12}}{N_{22}}
> =\frac{4/7}{8/7}
> =\boxed{\frac12}.
> \end{aligned}
> $$
>
> Đây là xác suất chạm, không phải xác suất quay lại. Vì vậy các kết quả $\frac14,\frac12$ không mâu thuẫn với $f_{11}=f_{22}=\frac18$.
>
> **Câu 14. Tính xác suất không bao giờ quay lại trạng thái $1$ và xác suất ghé trạng thái $1$ đúng $3$ lần khi xuất phát từ $1$.**
>
> **Giải.**
>
> Từ Câu 12:
>
> $$
> f_{11}=\frac18.
> $$
>
> Xác suất không bao giờ quay lại $1$:
>
> $$
> \boxed{
> \mathbb P_1(T_1=\infty)
> =1-f_{11}=\frac78.
> }
> $$
>
> Gọi $N_1$ là tổng số lần ghé $1$, tính cả thời điểm $0$.
>
> Vì trạng thái $1$ thoáng qua:
>
> $$
> \mathbb P_1(N_1=m)
> =(f_{11})^{m-1}(1-f_{11}).
> $$
>
> Với $m=3$:
>
> $$
> \begin{aligned}
> \mathbb P_1(N_1=3)
> &=\left(\frac18\right)^2\frac78\\
> &=\boxed{\frac7{512}}.
> \end{aligned}
> $$
>
> **Nhận xét.** Ma trận cơ bản $N=(I-Q)^{-1}$ giúp tính đồng thời:
>
> - Kỳ vọng thời gian chạm: $N\mathbf1_S$.
> - Xác suất trạng thái đầu tiên được chạm: $NR$.
> - Kỳ vọng số lần ghé: $N_{ij}$.
> - Xác suất quay lại: $1-1/N_{ii}$.
> - Xác suất chạm một trạng thái thoáng qua: $N_{ij}/N_{jj}$.
>
> Như vậy, các bài toán vốn giải bằng hệ First-step có thể được giải đồng thời bằng một phép nghịch đảo ma trận.

> [!prp] D8. Cách chọn công thức theo yêu cầu đề bài
>
> | Yêu cầu | Công thức |
> |---|---|
> | Chưa chạm $A$ sau $n$ bước | $Q^n\mathbf1_S$ |
> | Chạm $A$ không quá $n$ bước | $\mathbf1_S-Q^n\mathbf1_S$ |
> | Chạm $A$ đúng bước $n$ | $Q^{n-1}R\mathbf1_A$ |
> | Chạm lần đầu tại $j\in A$ đúng bước $n$ | $(Q^{n-1}R)_{ij}$ |
> | Chạm lần đầu tại $j\in A$ không quá $n$ bước | $(\sum_{k=0}^{n-1}Q^kR)_{ij}$ |
> | Cuối cùng chạm $A$ | $\lim_{n\to\infty}(\mathbf1_S-Q^n\mathbf1_S)$ |
> | Kỳ vọng thời gian chạm $A$ | $N\mathbf1_S$ |
> | Trạng thái đầu tiên được chạm trong $A$ | $NR$ |
> | Kỳ vọng số lần ghé $j\in S$ | $N_{ij}$ |
> | Hàm Green trong khối thoáng qua | $G(i,j)=N_{ij}$ |
> | Xác suất quay lại $i\in S$ | $f_{ii}=1-1/N_{ii}$ |
> | Xác suất chạm $j\in S$ từ $i\in S$ | $N_{ij}/N_{jj}$ |
> | Xác suất không quay lại $i$ | $1/N_{ii}$ |
>
> Trong các công thức chứa $N$, cần kiểm tra điều kiện tồn tại của $N$ và điều kiện khối thoáng qua tương ứng.
>
> **Phân biệt hai cách dùng ma trận chuyển**
>
> Nếu $A$ là tập đóng, ta có:
>
> $$
> \boxed{
> \mathbb P_i(H_A\le n)=\mathbb P_i(X_n\in A).
> }
> $$
>
> Nếu $A$ không đóng, đẳng thức này có thể sai vì xích có thể chạm $A$ rồi rời khỏi $A$ trước thời điểm $n$.
>
> Do đó, với bài toán lần đầu chạm, phương pháp dùng $Q,R$ là cách tổng quát hơn việc đọc trực tiếp các phần tử của $P^n$.



## III. Bảng tổng hợp tám dạng

$$
\small
\begin{array}{|l|l|l|l|}
\hline
\textbf{Dạng} & \textbf{Đại lượng} & \textbf{Điều kiện biên} & \textbf{Phương trình First-Step} \\
\hline
\begin{aligned} &\textbf{1. Chạm } A \end{aligned} & 
\begin{aligned} &h_i^A = \\ &\mathbb{P}_i(H_A < \infty) \end{aligned} & 
h_a^A = 1 & 
\begin{aligned} &h_i^A = \sum_{j\notin A} p_{ij} h_j^A \\ &\quad + \sum_{a\in A} p_{ia} \end{aligned} \\
\hline
\begin{aligned} &\textbf{2. Chạm } B \\ &\textbf{trước } C \end{aligned} & 
\begin{aligned} &u_i = \\ &\mathbb{P}_i(H_B < H_C) \end{aligned} & 
\begin{aligned} &u_b = 1 \\ &u_c = 0 \end{aligned} & 
\begin{aligned} &u_i = \sum_{j\notin B\cup C} p_{ij} u_j \\ &\quad + \sum_{b\in B} p_{ib} \end{aligned} \\
\hline
\begin{aligned} &\textbf{3. Thời gian} \\ &\textbf{chạm } A \end{aligned} & 
\begin{aligned} &t_i^A = \\ &\mathbb{E}_i[H_A] \end{aligned} & 
t_a^A = 0 & 
\begin{aligned} &t_i^A = 1 + \sum_{j\notin A} p_{ij} t_j^A \end{aligned} \\
\hline
\begin{aligned} &\textbf{4. Thăm } k \\ &\textbf{trước } A \end{aligned} & 
w_i^{(k)} & 
w_a^{(k)} = 0 & 
\begin{aligned} &w_i^{(k)} = \mathbf{1}_{\{i=k\}} \\ &\quad + \sum_{j\notin A} p_{ij} w_j^{(k)} \end{aligned} \\
\hline
\begin{aligned} &\textbf{5. Xác suất} \\ &\textbf{quay lại } y \end{aligned} & 
\begin{aligned} &f_{iy} = \\ &\mathbb{P}_i(T_y < \infty) \end{aligned} & 
\begin{aligned} &f_{jy} = 0 \\ &\text{nếu } j \not\to y \end{aligned} & 
\begin{aligned} &f_{iy} = p_{iy} \\ &\quad + \sum_{j\ne y} p_{ij} f_{jy} \end{aligned} \\
\hline
\begin{aligned} &\textbf{6. Thời gian} \\ &\textbf{quay lại } y \end{aligned} & 
\begin{aligned} &m_y = \\ &\mathbb{E}_y[T_y] \end{aligned} & 
\begin{aligned} &t_y = 0 \text{ khi tính} \\ &t_i = \mathbb{E}_i[H_y] \end{aligned} & 
\begin{aligned} &t_i = 1 + \sum_{j\ne y} p_{ij} t_j \\ &m_y = 1 + \sum_{j\ne y} p_{yj} t_j \end{aligned} \\
\hline
\begin{aligned} &\textbf{7. Hàm} \\ &\textbf{Green} \end{aligned} & 
G(i,k) & 
\begin{aligned} &\text{Không có} \\ &\text{biên dừng} \end{aligned} & 
\begin{aligned} &G(i,k) = \mathbf{1}_{\{i=k\}} \\ &\quad + \sum_j p_{ij} G(j,k) \end{aligned} \\
\hline
\begin{aligned} &\textbf{8. Chạm trong} \\ &n \textbf{ bước} \end{aligned} & 
\begin{aligned} &F_i(n) = \\ &\mathbb{P}_i(H_A \le n) \end{aligned} & 
\mathbf{F}(0) = \mathbf{0} & 
\begin{aligned} &\mathbf{F}(n) = Q\mathbf{F}(n-1) \\ &\quad + R\mathbf{1}_A \end{aligned} \\
\hline
\end{array}
$$

# PHẦN 3. PHÂN PHỐI DỪNG 

## I. Nguyên tắc chung

> [!def] Độ đo bất biến và phân phối dừng
> Xét xích Markov thuần nhất $(X_n)_{n\ge0}$ trên không gian trạng thái đếm được $E$ có ma trận chuyển $P=(p_{ij})_{i,j\in E}$.
>
> **1. Độ đo bất biến (Invariant / Stationary Measure)**
>
> Một vectơ hàng không âm $\mu=(\mu_i)_{i\in E}$ ($0\le \mu_i<\infty$, $\mu\not\equiv 0$) là **độ đo bất biến** nếu:
> $$\boxed{\mu P=\mu \iff \mu_j=\sum_{i\in E}\mu_i p_{ij},\quad \forall j\in E.}$$
>
> Nếu $\mu$ là độ đo bất biến thì $c\mu$ cũng là độ đo bất biến với mọi hằng số $c>0$.
>
> **2. Phân phối dừng (Stationary Distribution)**
>
> Một độ đo bất biến $\pi=(\pi_i)_{i\in E}$ được gọi là **phân phối dừng** nếu được chuẩn hóa:
> $$\boxed{\pi P=\pi,\qquad \pi_i\ge 0,\qquad \sum_{i\in E}\pi_i=1.}$$
>
> **Phân biệt không gian hữu hạn và vô hạn:**
> - **Không gian hữu hạn:** Mọi độ đo bất biến luôn có tổng hữu hạn nên chuẩn hóa được thành phân phối dừng.
> - **Không gian vô hạn:** Có thể tồn tại độ đo bất biến nhưng $\sum_{i\in E}\mu_i=\infty$ (không chuẩn hóa được). Khi đó xích có độ đo dừng nhưng **không có phân phối dừng** (trường hợp tái diễn bằng không).

> [!def] Tính dừng và tính chất phân rã theo lớp đóng
> **1. Tính dừng chặt của quá trình:** Nếu phân phối ban đầu là phân phối dừng $\lambda^{(0)}=\pi$, thì $\lambda^{(n)}=\pi P^n=\pi$ với mọi $n\ge 0$, và:
> $$\boxed{\mathbb P(X_n=i_0,\ldots,X_{n+k}=i_k)=\mathbb P(X_0=i_0,\ldots,X_k=i_k),\qquad \forall n,k\ge 0.}$$
>
> **2. Cấu trúc trên xích hữu hạn:**
> - Luôn tồn tại ít nhất một phân phối dừng.
> - Mọi phân phối dừng đều bằng $0$ trên các trạng thái thoáng qua ($\pi_i=0$ nếu $i\in S$).
> - Phân phối dừng **duy nhất** khi và chỉ khi xích có **đúng một lớp giao tiếp đóng** (đặc biệt khi xích bất khả quy, khi đó $\pi_i>0$ với mọi $i\in E$).

## II. Sáu dạng bài toán

### Dạng 1. Tìm tất cả phân phối dừng và xét tính duy nhất

> [!exm] Dạng 1 — Tìm phân phối dừng và xét tính duy nhất
> **Cách lập hệ tổng quát:**
>
> Giải hệ phương trình cân bằng dòng hoặc dạng ma trận cột:
> $$\boxed{\pi_j\sum_{k\ne j}p_{jk}=\sum_{i\ne j}\pi_i p_{ij}\quad (j\in E)} \qquad\text{hoặc}\qquad \boxed{(P^\mathsf T-I)\pi^\mathsf T=\mathbf 0,\quad \mathbf 1^\mathsf T\pi^\mathsf T=1,\quad \pi\ge 0.}$$
>
> **Trường hợp có $r$ lớp giao tiếp đóng $C_1,\ldots,C_r$:**
>
> Giải riêng phân phối dừng $\rho^{(\ell)}$ trên từng lớp đóng $C_\ell$ (mở rộng bằng $0$ ngoài lớp thành $\widetilde\rho^{(\ell)}$). Tập mọi phân phối dừng là bao lồi:
> $$\boxed{\pi=\sum_{\ell=1}^r \alpha_\ell\widetilde\rho^{(\ell)},\qquad \alpha_\ell\ge 0,\quad \sum_{\ell=1}^r \alpha_\ell=1.}$$
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Cho ma trận chuyển:
> $$P=\begin{pmatrix}0&\frac12&\frac12&0&0\\ \frac14&0&0&\frac14&\frac12\\0&0&\frac12&\frac12&0\\0&0&\frac14&\frac34&0\\0&0&0&0&1\end{pmatrix}.$$
>
> Phân hoạch không gian trạng thái: $S=\{1,2\}$ (lớp mở, thoáng qua), $C_1=\{3,4\}$ (lớp đóng) và $C_2=\{5\}$ (trạng thái hấp thụ).
>
> Vì $1,2$ thoáng qua nên $\pi_1=\pi_2=0$ (từ hệ: $\pi_1=\frac14\pi_2$ và $\pi_2=\frac12\pi_1 \implies \pi_1=\pi_2=0$).
>
> Trên lớp đóng $C_1=\{3,4\}$ với $P_{C_1}=\begin{pmatrix}\frac12&\frac12\\ \frac14&\frac34\end{pmatrix}$:
> $$\rho_3=\frac12\rho_3+\frac14\rho_4 \implies \rho_4=2\rho_3.$$
>
> Kết hợp $\rho_3+\rho_4=1$, ta được phân phối dừng riêng trên $C_1$ và vectơ mở rộng:
> $$\rho^{(1)}=\left(\frac13,\frac23\right) \implies \widetilde\rho^{(1)}=\left(0,0,\frac13,\frac23,0\right).$$
>
> Trên lớp đóng $C_2=\{5\}$:
> $$\rho^{(2)}=(1) \implies \widetilde\rho^{(2)}=(0,0,0,0,1).$$
>
> **Kết luận:** Vì xích có **2 lớp giao tiếp đóng** nên phân phối dừng **không duy nhất**. Họ tất cả phân phối dừng là:
> $$\boxed{\pi^{(\alpha)}=\alpha\widetilde\rho^{(1)}+(1-\alpha)\widetilde\rho^{(2)}=\left(0,0,\frac{\alpha}{3},\frac{2\alpha}{3},1-\alpha\right),\qquad 0\le \alpha\le 1.}$$

### Dạng 2. Tìm phân phối dừng bằng cân bằng chi tiết (Tính đảo ngược)

> [!exm] Dạng 2 — Cân bằng chi tiết và tính đảo ngược
> **Định nghĩa:**
>
> Độ đo dương $\mu$ được gọi là **đảo ngược** (reversible) nếu thỏa phương trình **cân bằng chi tiết** (detailed balance):
> $$\boxed{\mu_i p_{ij}=\mu_j p_{ji},\qquad \forall i,j\in E.}$$
>
> Dạng ma trận với $D_\pi=\operatorname{diag}(\pi_1,\ldots,\pi_m)$: $\boxed{D_\pi P=P^\mathsf T D_\pi.}$
>
> **Tính chất:**
> - Mọi độ đo đảo ngược đều là độ đo bất biến (cân bằng chi tiết $\implies$ cân bằng dòng).
> - **Chiều ngược lại không đúng:** Có phân phối dừng nhưng không thỏa cân bằng chi tiết (ví dụ: vòng tròn một chiều $1\to 2\to 3\to 1$).
> - Khi $X_0\sim\pi$ đảo ngược, luật chuyển ngược thời gian trùng luật chuyển xuôi thời gian:
> $$\boxed{\mathbb P(X_n=j\mid X_{n+1}=i)=\mathbb P(X_{n+1}=j\mid X_n=i)=p_{ij}.}$$
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Xét trên lớp đóng $C_1=\{3,4\}$ với $\rho^{(1)}=\left(\frac13,\frac23\right)$:
> $$\rho_3 p_{34}=\frac13\cdot\frac12=\frac16,\qquad \rho_4 p_{43}=\frac23\cdot\frac14=\frac16.$$
>
> Do đó:
> $$\boxed{\rho_3 p_{34}=\rho_4 p_{43}.}$$
>
> Lớp $C_1$ thỏa mãn cân bằng chi tiết nên là lớp **đảo ngược**.
>
> Trên toàn không gian $E$, với mọi phân phối dừng $\pi^{(\alpha)}$: các trạng thái $1,2$ có $\pi_1=\pi_2=0$ và giữa $C_1,C_2$ không có cạnh nối nên $\pi_i^{(\alpha)}p_{ij}=\pi_j^{(\alpha)}p_{ji}=0$ với mọi cặp $(i,j)\ne(3,4)$.
>
> **Kết luận:** Mọi phân phối dừng $\pi^{(\alpha)}$ của xích đều thỏa cân bằng chi tiết.

### Dạng 3. Phân loại tái diễn dương / bằng không và thời gian quay lại trung bình

> [!exm] Dạng 3 — Thời gian quay lại trung bình và xây dựng độ đo dừng
> Với trạng thái $i\in E$, đặt $T_i=\inf\{n\ge 1:X_n=i\}$ và kỳ vọng thời gian quay lại $m_i=\mathbb E_i[T_i]$.
>
> **Phân loại trạng thái tái diễn ($f_{ii}=1$):**
> - **Tái diễn dương (Positive recurrent):** $\boxed{m_i<\infty.}$
> - **Tái diễn bằng không (Null recurrent):** $\boxed{m_i=\infty.}$
>
> **Xây dựng độ đo bất biến từ tính tái diễn:**
>
> Với xích bất khả quy và tái diễn, cố định $i\in E$, độ đo $\mu^i=(\mu_j^i)_{j\in E}$ định nghĩa bởi:
> $$\boxed{\mu_j^i=\mathbb E_i\left[\sum_{n=1}^{T_i}\mathbf 1_{\{X_n=j\}}\right]}$$
> là **độ đo bất biến duy nhất** (sai khác hằng số nhân dương) với $\mu_i^i=1$ và $\sum_{j\in E}\mu_j^i=m_i$.
>
> **Công thức thời gian quay lại trung bình (Định lý Kac):**
>
> Xích bất khả quy là tái diễn dương $\iff$ tồn tại duy nhất phân phối dừng $\pi$. Khi đó, dùng phân phối dừng chuẩn hóa $\rho$ trên lớp tái diễn chứa $i$:
> $$\boxed{m_i=\mathbb E_i[T_i]=\frac{1}{\rho_i},\qquad \forall i.}$$
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Vì xích hữu hạn, các trạng thái thuộc lớp đóng $3,4,5$ đều **tái diễn dương**; các trạng thái thuộc lớp mở $1,2$ đều **thoáng qua**.
>
> - Trên lớp $C_1=\{3,4\}$ có phân phối dừng chuẩn hóa $\rho^{(1)}=\left(\frac13,\frac23\right)$:
> $$\boxed{\mathbb E_3[T_3]=\frac{1}{1/3}=3,\qquad \mathbb E_4[T_4]=\frac{1}{2/3}=\frac32.}$$
> - Trên lớp $C_2=\{5\}$ có phân phối dừng chuẩn hóa $\rho^{(2)}=(1)$:
> $$\boxed{\mathbb E_5[T_5]=\frac{1}{1}=1.}$$
> - Với các trạng thái thoáng qua $1,2$ (vì $f_{11}=f_{22}=\frac18<1$):
> $$\boxed{\mathbb E_1[T_1]=\mathbb E_2[T_2]=\infty.}$$
>
> **Lưu ý:** Không được lấy $1/\pi_3^{(\alpha)}$ với $\alpha\in(0,1)$; bắt buộc dùng phân phối dừng chuẩn hóa riêng $\rho^{(1)}$ trên lớp đóng chứa trạng thái đó.

### Dạng 4. Xét chu kỳ và điều kiện hội tụ về phân phối dừng (Xích Ergodic)

> [!exm] Dạng 4 — Chu kỳ và định lý hội tụ về cân bằng
> **Chu kỳ của trạng thái $i$:**
> $$\boxed{d(i)=\gcd\{n\ge 1: p_{ii}^{(n)}>0\}}$$
> (quy ước $d(i)=0$ nếu tập rỗng). Chu kỳ là **tính chất theo lớp**: nếu $i\leftrightarrow j$ thì $d(i)=d(j)$.
> - $d(i)=1$: **phi chu kỳ** (aperiodic). Nếu $p_{ii}>0$ thì ngay lập tức $d(i)=1$.
> - $d(i)\ge 2$: **có chu kỳ** (periodic).
>
> **Định nghĩa xích Ergodic:** Xích Markov **bất khả quy, tái diễn dương và phi chu kỳ** được gọi là **ergodic**.
>
> **Định lý hội tụ về cân bằng:** Nếu xích **ergodic**, tồn tại duy nhất phân phối dừng $\pi$ và với mọi phân phối ban đầu $\lambda^{(0)}$:
> $$\boxed{\lim_{n\to\infty}\mathbb P_{\lambda^{(0)}}(X_n=j)=\pi_j,\qquad \lim_{n\to\infty}p_{ij}^{(n)}=\pi_j,\qquad \lim_{n\to\infty}P^n=\mathbf 1\pi.}$$
>
> **Các trường hợp không hội tụ từng bước:**
> - **Có chu kỳ $d\ge 2$:** $p_{ij}^{(n)}$ dao động tuần hoàn nên **không có phân phối giới hạn**, dù phân phối dừng $\pi$ vẫn tồn tại và bằng giới hạn trung bình Cesàro: $\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^n p_{ij}^{(k)}=\pi_j$.
> - **Thoáng qua hoặc tái diễn bằng không:** $\lim_{n\to\infty}p_{ij}^{(n)}=0$ với mọi $i,j\in E$, **không tồn tại phân phối giới hạn**.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> - **Lớp $S=\{1,2\}$:** Từ $1$ quay lại $1$ chỉ qua chu trình $1\to 2\to 1$ có độ dài chẵn:
> $$\boxed{d(1)=d(2)=2\quad\text{(có chu kỳ)}.}$$
> - **Lớp $C_1=\{3,4\}$:** Có $p_{33}=\frac12>0$ và $p_{44}=\frac34>0$:
> $$\boxed{d(3)=d(4)=1\quad\text{(phi chu kỳ)}.}$$
> - **Lớp $C_2=\{5\}$:** Có $p_{55}=1>0$:
> $$\boxed{d(5)=1\quad\text{(phi chu kỳ)}.}$$
>
> **Kết luận:** Toàn xích **không** phải là xích ergodic (do khả quy), nhưng cả hai lớp đóng $C_1,C_2$ đều **phi chu kỳ** nên giới hạn $\lim_{n\to\infty}P^n$ **vẫn tồn tại** (dao động chu kỳ $d=2$ ở lớp thoáng qua $S$ bị triệt tiêu khi $n\to\infty$).

### Dạng 5. Phân phối giới hạn và ma trận giới hạn cho xích có nhiều lớp đóng

> [!exm] Dạng 5 — Phân phối giới hạn và ma trận giới hạn nhiều lớp đóng
> Giả sử xích hữu hạn có tập trạng thái thoáng qua $S$ và các lớp đóng $C_1,\ldots,C_r$ **đều phi chu kỳ** với phân phối dừng riêng $\rho^{(1)},\ldots,\rho^{(r)}$.
>
> **1. Xác suất hấp thụ vào từng lớp đóng:**
>
> Với $i\in S$, đặt $w_{i\ell}=\mathbb P_i(H_{C_\ell}<\infty)$ (tính bằng hệ First-step ở Phần 2, hoặc ma trận cơ bản $N=(I-Q)^{-1}$: $\mathbf w_\ell=NR_\ell\mathbf 1_{C_\ell}$).
>
> **2. Phân phối giới hạn theo trạng thái xuất phát $i$ và phân phối ban đầu $\lambda^{(0)}$:**
> $$\boxed{\lambda_i^{(\infty)}=\lim_{n\to\infty}\mathbf e_i^\mathsf T P^n=\sum_{\ell=1}^r w_{i\ell}\widetilde\rho^{(\ell)},\qquad \lambda^{(\infty)}=\lim_{n\to\infty}\lambda^{(0)}P^n=\sum_{\ell=1}^r \beta_\ell\widetilde\rho^{(\ell)}}$$
> với $\beta_\ell=\sum_{i\in E}\lambda_i^{(0)}w_{i\ell}$.
>
> **3. Ma trận giới hạn $\lim_{n\to\infty}P^n$:**
>
> Sắp xếp theo thứ tự $(S\mid C_1\mid\cdots\mid C_r)$, đặt $L_\ell=\mathbf 1_{C_\ell}\rho^{(\ell)}$ và $W_\ell=\mathbf w_\ell\rho^{(\ell)}$:
> $$\boxed{\lim_{n\to\infty}P^n=\begin{pmatrix}0 & W_1 & W_2 & \cdots & W_r\\ 0 & L_1 & 0 & \cdots & 0\\ 0 & 0 & L_2 & \cdots & 0\\ \vdots & \vdots & \vdots & \ddots & \vdots\\ 0 & 0 & 0 & \cdots & L_r\end{pmatrix}.}$$
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Từ kết quả Dạng 2 của Phần 2, xác suất hấp thụ từ $S=\{1,2\}$ vào $C_1=\{3,4\}$ và $C_2=\{5\}$ là:
> $$w_{1,C_1}=\frac57,\quad w_{1,C_2}=\frac27;\qquad w_{2,C_1}=\frac37,\quad w_{2,C_2}=\frac47.$$
>
> **1. Phân phối giới hạn từ từng trạng thái xuất phát:**
> - Xuất phát từ $1$:
> $$\lambda_1^{(\infty)}=\frac57\widetilde\rho^{(1)}+\frac27\widetilde\rho^{(2)}=\frac57\left(0,0,\frac13,\frac23,0\right)+\frac27(0,0,0,0,1)=\boxed{\left(0,0,\frac{5}{21},\frac{10}{21},\frac27\right)}.$$
> - Xuất phát từ $2$:
> $$\lambda_2^{(\infty)}=\frac37\widetilde\rho^{(1)}+\frac47\widetilde\rho^{(2)}=\frac37\left(0,0,\frac13,\frac23,0\right)+\frac47(0,0,0,0,1)=\boxed{\left(0,0,\frac17,\frac27,\frac47\right)}.$$
> - Xuất phát từ $3$ hoặc $4$: $\lambda_3^{(\infty)}=\lambda_4^{(\infty)}=\widetilde\rho^{(1)}=\left(0,0,\frac13,\frac23,0\right)$.
> - Xuất phát từ $5$: $\lambda_5^{(\infty)}=\widetilde\rho^{(2)}=(0,0,0,0,1)$.
>
> **2. Phân phối giới hạn từ $\lambda^{(0)}=(a_1,a_2,a_3,a_4,a_5)$:**
>
> Đặt $\beta=\frac57 a_1+\frac37 a_2+a_3+a_4$, ta có:
> $$\boxed{\lambda^{(\infty)}=\left(0,0,\frac{\beta}{3},\frac{2\beta}{3},1-\beta\right).}$$
>
> **3. Ma trận giới hạn:**
> $$\boxed{\lim_{n\to\infty}P^n=\begin{pmatrix}0&0&\frac{5}{21}&\frac{10}{21}&\frac27\\ 0&0&\frac17&\frac27&\frac47\\ 0&0&\frac13&\frac23&0\\ 0&0&\frac13&\frac23&0\\ 0&0&0&0&1\end{pmatrix}.}$$

### Dạng 6. Định lý Ergodic (Tỷ lệ thời gian dài hạn và trung bình hàm)

> [!exm] Dạng 6 — Định lý Ergodic (Luật số lớn cho xích Markov)
> **Định lý:**
>
> Cho xích bất khả quy, tái diễn dương có phân phối dừng $\pi$. Với mọi hàm $f:E\to\mathbb R$ thỏa $\sum_{i\in E}|f(i)|\pi_i<\infty$ và mọi phân phối ban đầu:
> $$\boxed{\frac{1}{n}\sum_{k=0}^{n-1}f(X_k)\xrightarrow[n\to\infty]{\text{h.c.c.}}\sum_{i\in E}f(i)\pi_i=\mathbb E_\pi[f].}$$
>
> Đặc biệt, chọn $f(i)=\mathbf 1_{\{i=j\}}$, **tỷ lệ thời gian dài hạn** xích ở trạng thái $j$ trên một quỹ đạo là:
> $$\boxed{\frac{1}{n}\sum_{k=0}^{n-1}\mathbf 1_{\{X_k=j\}}\xrightarrow[n\to\infty]{\text{h.c.c.}}\pi_j.}$$
>
> **Lưu ý quan trọng:**
> - **Không cần điều kiện phi chu kỳ:** Trung bình cộng theo thời gian tự động làm mượt dao động chu kỳ.
> - **Xích có nhiều lớp đóng:** Trên một quỹ đạo cụ thể, trung bình thời gian hội tụ hầu chắc chắn về kỳ vọng theo phân phối dừng riêng $\rho^{(\ell)}$ của lớp đóng $C_\ell$ mà quỹ đạo đó rơi vào (biến cố này xảy ra với xác suất $w_{i\ell}$), **không** hội tụ về trung bình của phân phối giới hạn hỗn hợp $\lambda_i^{(\infty)}$.
>
> **Áp dụng vào ví dụ 5 trạng thái.**
>
> Cho hàm chi phí $f(1)=10,\ f(2)=20,\ f(3)=3,\ f(4)=6,\ f(5)=0$. Xét $A_n=\frac{1}{n}\sum_{k=0}^{n-1}f(X_k)$ khi $n\to\infty$.
>
> - **Xuất phát từ $3$ hoặc $4$ (trong lớp đóng $C_1$):** Tỷ lệ thời gian ở trạng thái $3$ và $4$ lần lượt là $\frac13$ và $\frac23$. Do đó:
> $$\boxed{\lim_{n\to\infty}\frac{1}{n}\sum_{k=0}^{n-1}f(X_k)=\frac13 f(3)+\frac23 f(4)=\frac13(3)+\frac23(6)=5\quad\text{(h.c.c.)}.}$$
> - **Xuất phát từ $5$:**
> $$\boxed{\lim_{n\to\infty}\frac{1}{n}\sum_{k=0}^{n-1}f(X_k)=f(5)=0\quad\text{(h.c.c.)}.}$$
> - **Xuất phát từ trạng thái thoáng qua $1$:** Quỹ đạo sẽ rơi vào $C_1$ với xác suất $\frac57$ hoặc rơi vào $C_2$ với xác suất $\frac27$, nên giới hạn trên từng đường đi là một biến ngẫu nhiên:
> $$\boxed{\lim_{n\to\infty}\frac{1}{n}\sum_{k=0}^{n-1}f(X_k)=\begin{cases}5,&\text{với xác suất }\frac57,\\ 0,&\text{với xác suất }\frac27.\end{cases}}$$

## III. Bảng tổng hợp sáu dạng

$$
\small
\begin{array}{|l|l|l|l|}
\hline
\textbf{Dạng} & \textbf{Đại lượng / Mục tiêu} & \textbf{Điều kiện / Nhận diện} & \textbf{Công thức cốt lõi} \\
\hline
\begin{aligned} &\textbf{1. Phân phối} \\ &\textbf{dừng} \end{aligned} & 
\pi = (\pi_i)_{i\in E} & 
\begin{aligned} &\pi_i = 0 \text{ nếu } i \in S \\ &\text{Duy nhất} \iff 1 \text{ lớp đóng} \end{aligned} & 
\begin{aligned} &\pi P = \pi,\ \sum \pi_i = 1 \\ &\pi = \sum_{\ell=1}^r \alpha_\ell \widetilde{\rho}^{(\ell)} \end{aligned} \\
\hline
\begin{aligned} &\textbf{2. Cân bằng} \\ &\textbf{chi tiết} \end{aligned} & 
\begin{aligned} &\text{KT tính đảo ngược} \\ &\text{hoặc tìm nhanh } \pi \end{aligned} & 
\begin{aligned} &\text{Xích đối xứng, RW,} \\ &\text{quá trình Birth–Death} \end{aligned} & 
\begin{aligned} &\mu_i p_{ij} = \mu_j p_{ji} \\ &\quad (\forall i,j \in E) \end{aligned} \\
\hline
\begin{aligned} &\textbf{3. Thời gian} \\ &\textbf{quay lại TB} \end{aligned} & 
\begin{aligned} &m_i = \mathbb{E}_i[T_i] \\ &\text{và độ đo } \mu^i \end{aligned} & 
\begin{aligned} &\text{Dùng PP dừng chuẩn} \\ &\text{hóa } \rho \text{ trên lớp đóng} \end{aligned} & 
\begin{aligned} &m_i = \dfrac{1}{\rho_i} \\ &\mu_j^i = \mathbb{E}_i\left[\sum_{n=1}^{T_i}\mathbf{1}_{\{X_n=j\}}\right] \end{aligned} \\
\hline
\begin{aligned} &\textbf{4. Chu kỳ} \\ &\textbf{\& Hội tụ} \end{aligned} & 
\begin{aligned} &d(i) \text{ và} \\ &\lim_{n\to\infty} P^n \end{aligned} & 
\begin{aligned} &\text{Ergodic} = \text{BKQ} \\ &\quad + \text{tái diễn (+)} + d=1 \end{aligned} & 
\begin{aligned} &d(i) = \gcd\{n\ge 1 : p_{ii}^{(n)} > 0\} \\ &P^n \to \mathbf{1}\pi \end{aligned} \\
\hline
\begin{aligned} &\textbf{5. Giới hạn} \\ &\textbf{nhiều lớp đóng} \end{aligned} & 
\begin{aligned} &\lambda_i^{(\infty)} \text{ và} \\ &\lim_{n\to\infty} P^n \end{aligned} & 
\begin{aligned} &\text{Mọi lớp đóng } C_\ell \\ &\text{phi chu kỳ } (d=1) \end{aligned} & 
\begin{aligned} &\lambda_i^{(\infty)} = \sum_{\ell=1}^r w_{i\ell}\widetilde{\rho}^{(\ell)} \\ &\mathbf{w}_\ell = N R_\ell \mathbf{1}_{C_\ell} \end{aligned} \\
\hline
\begin{aligned} &\textbf{6. Định lý} \\ &\textbf{Ergodic} \end{aligned} & 
\begin{aligned} &\text{TB thời gian} \\ &\frac{1}{n}\sum_{k=0}^{n-1} f(X_k) \end{aligned} & 
\begin{aligned} &\text{Không cần phi chu kỳ;} \\ &\text{xét theo lớp rơi vào} \end{aligned} & 
\begin{aligned} &\dfrac{1}{n}\sum_{k=0}^{n-1} f(X_k) \\ &\quad \xrightarrow{\text{h.c.c.}} \sum_i f(i)\pi_i \end{aligned} \\
\hline
\end{array}
$$


# PHẦN 4. QUÁ TRÌNH POISSON

## I. Định nghĩa và công thức cơ sở

> [!def] Quá trình Poisson thuần nhất
> Quá trình đếm $\{N(t),t\ge0\}$ là quá trình Poisson với tốc độ $\lambda>0$ nếu:
>
> 1. $N(0)=0$.
> 2. Quá trình có số gia độc lập: số sự kiện trên các khoảng thời gian rời nhau độc lập.
> 3. Quá trình có số gia dừng: phân phối số sự kiện trên một khoảng chỉ phụ thuộc độ dài khoảng đó.
> 4. Với $h\to0^+$:
>
> $$
> \begin{aligned}
> \mathbb P(N(h)=1)&=\lambda h+o(h),\\
> \mathbb P(N(h)\ge2)&=o(h).
> \end{aligned}
> $$
>
> Khi đó:
>
> $$
> \boxed{N(t)\sim\operatorname{Poisson}(\lambda t).}
> $$
>
> Với $k=0,1,2,\ldots$:
>
> $$
> \boxed{
> \mathbb P(N(t)=k)
> =e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
> }
> $$
>
> Kỳ vọng và phương sai:
>
> $$
> \boxed{
> \mathbb E[N(t)]
> =\operatorname{Var}(N(t))
> =\lambda t.
> }
> $$
>
> Với $0\le s<t$, số gia:
>
> $$
> \boxed{
> N(t)-N(s)\sim
> \operatorname{Poisson}(\lambda(t-s)).
> }
> $$
>
> Đặc biệt:
>
> $$
> \boxed{
> \operatorname{Cov}(N(s),N(t))
> =\lambda\min(s,t).
> }
> $$
>
> **Quy ước:** $\lambda$ là số sự kiện trung bình trên một đơn vị thời gian; mọi khoảng thời gian phải được đổi về cùng đơn vị với $\lambda$.

> [!exm] Mô hình chung cho toàn bộ Phần 4
> Khách hàng đến một cửa hàng theo quá trình Poisson với tốc độ:
>
> $$
> \boxed{\lambda=6\text{ khách/giờ}.}
> $$
>
> Cửa hàng bắt đầu theo dõi lúc 8 giờ sáng, đặt $t=0$ tại thời điểm này.
>
> Gọi:
> - $N(t)$: số khách đến trong $t$ giờ đầu tiên.
> - $X_n$: thời gian giữa hai lượt khách liên tiếp.
> - $S_n=X_1+\cdots+X_n$: thời điểm khách thứ $n$ đến.
>
> Ta có:
>
> $$
> N(t)\sim\operatorname{Poisson}(6t),
> \qquad
> X_n\overset{\mathrm{iid}}{\sim}\operatorname{Exp}(6).
> $$
>
> Các dạng bài sau đều sử dụng mô hình này. Khi cần xét khách mua hàng, giả sử thêm rằng mỗi khách mua hàng độc lập với xác suất $p=\frac13$.

## II. Các dạng bài tập cơ bản

### Dạng 1. Xác suất số sự kiện trong một khoảng thời gian

> [!thm] D1. Phân phối số sự kiện
> Với quá trình Poisson tốc độ $\lambda$:
>
> $$
> \boxed{
> \mathbb P(N(t)=k)
> =e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
> }
> $$
>
> Các biến thể thường gặp:
>
> **Không có sự kiện:**
>
> $$
> \boxed{\mathbb P(N(t)=0)=e^{-\lambda t}.}
> $$
>
> **Ít nhất một sự kiện:**
>
> $$
> \boxed{\mathbb P(N(t)\ge1)=1-e^{-\lambda t}.}
> $$
>
> **Không quá $k$ sự kiện:**
>
> $$
> \boxed{
> \mathbb P(N(t)\le k)
> =\sum_{j=0}^{k}e^{-\lambda t}
> \frac{(\lambda t)^j}{j!}.
> }
> $$
>
> **Ít nhất $k$ sự kiện, với $k\ge1$:**
>
> $$
> \boxed{
> \mathbb P(N(t)\ge k)
> =1-\sum_{j=0}^{k-1}
> e^{-\lambda t}\frac{(\lambda t)^j}{j!}.
> }
> $$

> [!exm] D1. Đếm số khách đến cửa hàng
> **Câu a.** Tính xác suất có đúng 2 khách đến trong 20 phút đầu.
>
> **Giải.**
>
> Đổi đơn vị:
>
> $$
> t=\frac{20}{60}=\frac13\text{ giờ}.
> $$
>
> Khi đó:
>
> $$
> \lambda t=6\cdot\frac13=2.
> $$
>
> Do đó:
>
> $$
> N(1/3)\sim\operatorname{Poisson}(2).
> $$
>
> Suy ra:
>
> $$
> \begin{aligned}
> \mathbb P(N(1/3)=2)
> &=e^{-2}\frac{2^2}{2!}\\
> &=\boxed{2e^{-2}\approx0.2707}.
> \end{aligned}
> $$
>
> **Câu b.** Xác suất không có khách nào đến trong 10 phút?
>
> **Giải.**
>
> $$
> \lambda t=6\cdot\frac16=1.
> $$
>
> Vậy:
>
> $$
> \boxed{\mathbb P(N(1/6)=0)=e^{-1}.}
> $$
>
> **Câu c.** Xác suất có ít nhất 2 khách trong 20 phút?
>
> **Giải.**
>
> Dùng biến cố đối:
>
> $$
> \begin{aligned}
> \mathbb P(N(1/3)\ge2)
> &=1-\mathbb P(N(1/3)=0)\\
> &\quad-\mathbb P(N(1/3)=1)\\
> &=1-e^{-2}-2e^{-2}\\
> &=\boxed{1-3e^{-2}\approx0.5940}.
> \end{aligned}
> $$
>
> **Nhận diện:** Đề hỏi "đúng $k$", "không có", "ít nhất", "không quá" trong một khoảng thời gian xác định thì dùng phân phối Poisson.

### Dạng 2. Số gia độc lập và xác suất trên nhiều khoảng

> [!thm] D2. Số gia của quá trình Poisson
> Với $0\le s<t$:
>
> $$
> \boxed{
> N(t)-N(s)\sim
> \operatorname{Poisson}(\lambda(t-s)).
> }
> $$
>
> Nếu hai khoảng thời gian không giao nhau, số sự kiện trên hai khoảng độc lập.
>
> Với $0\le a<b\le c<d$:
>
> $$
> \boxed{
> N(b)-N(a)\perp N(d)-N(c).
> }
> $$
>
> Do đó, xác suất đồng thời bằng tích các xác suất riêng.
>
> Nếu hai khoảng chồng lấn, không được mặc nhiên nhân các xác suất.

> [!exm] D2. Số khách trên các khoảng thời gian
> **Câu a.** Tính xác suất có đúng 3 khách đến từ 8 giờ đến 8 giờ 30 và đúng 2 khách từ 8 giờ 30 đến 9 giờ.
>
> **Giải.**
>
> Đặt:
>
> $$
> X=N(1/2),\qquad
> Y=N(1)-N(1/2).
> $$
>
> Vì hai khoảng rời nhau:
>
> $$
> X\perp Y.
> $$
>
> Đồng thời:
>
> $$
> X,Y\sim\operatorname{Poisson}(3).
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> &\mathbb P(X=3,Y=2)\\
> &=\mathbb P(X=3)\mathbb P(Y=2)\\
> &=\left(e^{-3}\frac{3^3}{3!}\right)
> \left(e^{-3}\frac{3^2}{2!}\right)\\
> &=\boxed{\frac{243}{12}e^{-6}}.
> \end{aligned}
> $$
>
> **Câu b.** Tính $\mathbb P(N(1)=5,N(2)=8)$.
>
> **Giải.**
>
> Biến cố được viết lại:
>
> $$
> \{N(1)=5,N(2)-N(1)=3\}.
> $$
>
> Do số gia độc lập:
>
> $$
> \begin{aligned}
> &\mathbb P(N(1)=5,N(2)=8)\\
> &=\mathbb P(N(1)=5)
> \mathbb P(N(2)-N(1)=3)\\
> &=\left(e^{-6}\frac{6^5}{5!}\right)
> \left(e^{-6}\frac{6^3}{3!}\right)\\
> &=\boxed{e^{-12}\frac{6^8}{5!\,3!}}.
> \end{aligned}
> $$
>
> **Lưu ý:** $N(1)$ và $N(2)$ không độc lập. Chỉ $N(1)$ và $N(2)-N(1)$ độc lập.

### Dạng 3. Kỳ vọng, phương sai, hiệp phương sai

> [!thm] D3. Các moment của quá trình Poisson
> Với $N(t)\sim\operatorname{Poisson}(\lambda t)$:
>
> $$
> \boxed{
> \mathbb E[N(t)]
> =\operatorname{Var}(N(t))
> =\lambda t.
> }
> $$
>
> Moment bậc hai:
>
> $$
> \boxed{
> \mathbb E[N(t)^2]
> =\lambda t+(\lambda t)^2.
> }
> $$
>
> Với $s\le t$:
>
> $$
> \boxed{
> \operatorname{Cov}(N(s),N(t))
> =\lambda s.
> }
> $$
>
> Tổng quát, với các hằng số $a,b$:
>
> $$
> \begin{aligned}
> &\operatorname{Var}(aN(s)+bN(t))\\
> &=a^2\lambda s+b^2\lambda t
> +2ab\lambda\min(s,t).
> \end{aligned}
> $$
>
> **Chứng minh công thức hiệp phương sai.**
>
> Với $s<t$:
>
> $$
> N(t)=N(s)+[N(t)-N(s)].
> $$
>
> Do số gia độc lập:
>
> $$
> \begin{aligned}
> \operatorname{Cov}(N(s),N(t))
> &=\operatorname{Cov}(N(s),N(s))\\
> &\quad+\operatorname{Cov}(N(s),N(t)-N(s))\\
> &=\operatorname{Var}(N(s))+0\\
> &=\lambda s.
> \end{aligned}
> $$

> [!exm] D3. Kỳ vọng và phương sai của tổ hợp
> Tính:
>
> $$
> \mathbb E[2N(1)-3N(2)]
> $$
>
> và:
>
> $$
> \operatorname{Var}(2N(1)-3N(2)).
> $$
>
> **Giải kỳ vọng.**
>
> Vì $\mathbb E[N(1)]=6$, $\mathbb E[N(2)]=12$:
>
> $$
> \begin{aligned}
> \mathbb E[2N(1)-3N(2)]
> &=2\cdot6-3\cdot12\\
> &=\boxed{-24}.
> \end{aligned}
> $$
>
> **Giải phương sai.**
>
> Ta có:
>
> $$
> \operatorname{Var}(N(1))=6,
> \quad
> \operatorname{Var}(N(2))=12,
> $$
>
> $$
> \operatorname{Cov}(N(1),N(2))=6.
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> &\operatorname{Var}(2N(1)-3N(2))\\
> &=4\operatorname{Var}(N(1))
> +9\operatorname{Var}(N(2))\\
> &\quad-12\operatorname{Cov}(N(1),N(2))\\
> &=4\cdot6+9\cdot12-12\cdot6\\
> &=\boxed{60}.
> \end{aligned}
> $$
>
> **Lưu ý:** Không được bỏ số hạng hiệp phương sai vì $N(1)$ và $N(2)$ không độc lập.

### Dạng 4. Phân phối có điều kiện khi biết tổng số sự kiện

> [!thm] D4. Phân phối nhị thức có điều kiện
> Cho $0<s<t$. Nếu biết $N(t)=n$, số sự kiện xảy ra trong khoảng $(0,s]$ có phân phối:
>
> $$
> \boxed{
> N(s)\mid N(t)=n
> \sim\operatorname{Bin}\left(n,\frac{s}{t}\right).
> }
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb P(N(s)=k\mid N(t)=n)
> =
> \binom nk
> \left(\frac{s}{t}\right)^k
> \left(1-\frac{s}{t}\right)^{n-k}.
> }
> $$
>
> Kỳ vọng:
>
> $$
> \boxed{
> \mathbb E[N(s)\mid N(t)=n]
> =n\frac{s}{t}.
> }
> $$
>
> Phương sai:
>
> $$
> \boxed{
> \operatorname{Var}(N(s)\mid N(t)=n)
> =n\frac{s}{t}\left(1-\frac{s}{t}\right).
> }
> $$
>
> **Giải thích:** Khi biết có đúng $n$ sự kiện trong $(0,t]$, mỗi sự kiện có xác suất $s/t$ nằm trong $(0,s]$.
>
> Tổng quát, nếu biết $N(b)-N(a)=n$, số sự kiện trong khoảng con $(c,d]\subseteq(a,b]$ có phân phối:
>
> $$
> \boxed{
> \operatorname{Bin}\left(n,\frac{d-c}{b-a}\right).
> }
> $$

> [!exm] D4. Biết tổng số khách trong hai giờ
> Biết từ 8 giờ đến 10 giờ có đúng 8 khách đến.
>
> **Câu a.** Xác suất có đúng 3 khách đến trong giờ đầu?
>
> **Giải.**
>
> Ta có:
>
> $$
> N(1)\mid N(2)=8
> \sim\operatorname{Bin}(8,1/2).
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> &\mathbb P(N(1)=3\mid N(2)=8)\\
> &=\binom83\left(\frac12\right)^3
> \left(\frac12\right)^5\\
> &=\frac{56}{256}\\
> &=\boxed{\frac7{32}}.
> \end{aligned}
> $$
>
> **Câu b.** Tính kỳ vọng và phương sai số khách trong giờ đầu, với điều kiện trên.
>
> **Giải.**
>
> $$
> \boxed{
> \mathbb E[N(1)\mid N(2)=8]
> =8\cdot\frac12=4.
> }
> $$
>
> $$
> \boxed{
> \operatorname{Var}(N(1)\mid N(2)=8)
> =8\cdot\frac12\cdot\frac12=2.
> }
> $$
>
> **Nhận diện:** Nếu đề cho tổng số sự kiện trên khoảng lớn và hỏi số sự kiện trên khoảng con, sử dụng phân phối nhị thức có điều kiện, không dùng trực tiếp Poisson.

### Dạng 5. Kỳ vọng có điều kiện khi biết số sự kiện trong quá khứ

> [!thm] D5. Điều kiện theo số sự kiện đã xảy ra
> Với $0\le s<t$:
>
> $$
> N(t)=N(s)+[N(t)-N(s)].
> $$
>
> Vì số gia độc lập:
>
> $$
> \boxed{
> \mathbb E[N(t)\mid N(s)=k]
> =k+\lambda(t-s).
> }
> $$
>
> $$
> \boxed{
> \operatorname{Var}(N(t)\mid N(s)=k)
> =\lambda(t-s).
> }
> $$
>
> Nếu biết số sự kiện ở thời điểm tương lai, dùng Dạng 4:
>
> $$
> \boxed{
> \mathbb E[N(s)\mid N(t)=k]
> =k\frac{s}{t}.
> }
> $$
>
> Nếu khoảng cần xét nằm hoàn toàn sau thời điểm đã biết, số gia đó độc lập với quá khứ:
>
> $$
> \boxed{
> \mathbb E[N(t)-N(s)\mid N(u)=k]
> =\lambda(t-s),\quad u\le s.
> }
> $$

> [!exm] D5. Điều kiện theo số khách đã đến
> **Câu a.** Biết trong giờ đầu có đúng 4 khách, tính số khách kỳ vọng đến hết giờ thứ ba.
>
> **Giải.**
>
> $$
> \begin{aligned}
> \mathbb E[N(3)\mid N(1)=4]
> &=4+6(3-1)\\
> &=\boxed{16}.
> \end{aligned}
> $$
>
> **Câu b.** Biết trong hai giờ đầu có 8 khách, tính số khách kỳ vọng trong giờ đầu.
>
> **Giải.**
>
> Đây là điều kiện theo tổng tương lai:
>
> $$
> \begin{aligned}
> \mathbb E[N(1)\mid N(2)=8]
> &=8\frac12\\
> &=\boxed4.
> \end{aligned}
> $$
>
> **Câu c.** Biết giờ đầu có 4 khách, tính số khách kỳ vọng đến trong khoảng từ giờ thứ hai đến giờ thứ tư.
>
> **Giải.**
>
> Vì khoảng $(2,4]$ không giao với $(0,1]$:
>
> $$
> \begin{aligned}
> &\mathbb E[N(4)-N(2)\mid N(1)=4]\\
> &=6(4-2)\\
> &=\boxed{12}.
> \end{aligned}
> $$
>
> **Phân biệt:** Biết quá khứ thì cộng số gia độc lập; biết tổng tương lai thì dùng phân phối nhị thức có điều kiện.

### Dạng 6. Thời gian chờ và tính không nhớ của phân phối mũ

> [!thm] D6. Thời gian giữa hai sự kiện liên tiếp
> Với quá trình Poisson tốc độ $\lambda$, các thời gian giữa hai sự kiện liên tiếp $X_1,X_2,\ldots$ độc lập và cùng phân phối mũ:
>
> $$
> \boxed{X_i\sim\operatorname{Exp}(\lambda).}
> $$
>
> Mật độ:
>
> $$
> \boxed{
> f_X(x)=\lambda e^{-\lambda x},
> \quad x\ge0.
> }
> $$
>
> Hàm phân phối:
>
> $$
> \boxed{
> \mathbb P(X\le t)=1-e^{-\lambda t}.
> }
> $$
>
> Hàm sống sót:
>
> $$
> \boxed{
> \mathbb P(X>t)=e^{-\lambda t}.
> }
> $$
>
> Kỳ vọng và phương sai:
>
> $$
> \boxed{
> \mathbb E[X]=\frac1\lambda,
> \qquad
> \operatorname{Var}(X)=\frac1{\lambda^2}.
> }
> $$
>
> **Tính không nhớ (Memoryless):**
>
> $$
> \boxed{
> \mathbb P(X>s+t\mid X>s)
> =\mathbb P(X>t)
> =e^{-\lambda t}.
> }
> $$
>
> **Chứng minh.**
>
> $$
> \begin{aligned}
> &\mathbb P(X>s+t\mid X>s)\\
> &=\frac{\mathbb P(X>s+t)}{\mathbb P(X>s)}\\
> &=\frac{e^{-\lambda(s+t)}}{e^{-\lambda s}}\\
> &=e^{-\lambda t}.
> \end{aligned}
> $$

> [!exm] D6. Thời gian chờ khách tiếp theo
> **Câu a.** Tính xác suất phải chờ hơn 15 phút mới có khách đầu tiên.
>
> **Giải.**
>
> Đặt $X_1$ là thời gian chờ khách đầu tiên:
>
> $$
> X_1\sim\operatorname{Exp}(6).
> $$
>
> Đổi 15 phút thành $1/4$ giờ:
>
> $$
> \begin{aligned}
> \mathbb P(X_1>1/4)
> &=e^{-6/4}\\
> &=\boxed{e^{-3/2}\approx0.2231}.
> \end{aligned}
> $$
>
> **Câu b.** Biết đã chờ 15 phút mà chưa có khách, tính xác suất phải chờ thêm hơn 10 phút nữa.
>
> **Giải.**
>
> Áp dụng tính không nhớ:
>
> $$
> \begin{aligned}
> &\mathbb P(X_1>25/60\mid X_1>15/60)\\
> &=\mathbb P(X_1>10/60)\\
> &=e^{-6(1/6)}\\
> &=\boxed{e^{-1}}.
> \end{aligned}
> $$
>
> **Câu c.** Thời gian chờ trung bình khách tiếp theo?
>
> **Giải.**
>
> $$
> \mathbb E[X_1]=\frac16\text{ giờ}.
> $$
>
> Đổi đơn vị:
>
> $$
> \boxed{\mathbb E[X_1]=10\text{ phút}.}
> $$
>
> **Nhận diện:** Các câu hỏi về thời gian chờ một sự kiện, tuổi thọ, thời gian phục vụ và tính không nhớ thường sử dụng phân phối mũ.

### Dạng 7. Thời điểm xảy ra sự kiện thứ n

> [!thm] D7. Phân phối Gamma/Erlang
> Gọi $S_n$ là thời điểm xảy ra sự kiện thứ $n$.
>
> Vì:
>
> $$
> S_n=X_1+\cdots+X_n,
> \qquad X_i\overset{\mathrm{iid}}{\sim}\operatorname{Exp}(\lambda),
> $$
>
> nên:
>
> $$
> \boxed{
> S_n\sim\operatorname{Gamma}(n,\lambda),
> }
> $$
>
> với tham số thứ hai là **rate** $\lambda$.
>
> Mật độ:
>
> $$
> \boxed{
> f_{S_n}(t)
> =\frac{\lambda^n t^{n-1}e^{-\lambda t}}{(n-1)!},
> \quad t>0.
> }
> $$
>
> Kỳ vọng và phương sai:
>
> $$
> \boxed{
> \mathbb E[S_n]=\frac n\lambda,
> \qquad
> \operatorname{Var}(S_n)=\frac n{\lambda^2}.
> }
> $$
>
> Quan hệ quan trọng giữa thời điểm đến và số sự kiện:
>
> $$
> \boxed{
> \{S_n\le t\}=\{N(t)\ge n\}.
> }
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb P(S_n\le t)
> =1-\sum_{k=0}^{n-1}
> e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
> }
> $$

> [!exm] D7. Thời điểm khách thứ ba đến
> **Câu a.** Tính kỳ vọng thời điểm khách thứ ba đến.
>
> **Giải.**
>
> $$
> S_3\sim\operatorname{Gamma}(3,6).
> $$
>
> Vì vậy:
>
> $$
> \mathbb E[S_3]=\frac36=\frac12\text{ giờ}.
> $$
>
> Vậy:
>
> $$
> \boxed{\mathbb E[S_3]=30\text{ phút sau 8 giờ}.}
> $$
>
> **Câu b.** Tính xác suất khách thứ ba đến trong vòng 20 phút.
>
> **Giải.**
>
> Ta có:
>
> $$
> \{S_3\le1/3\}
> =\{N(1/3)\ge3\}.
> $$
>
> Vì $N(1/3)\sim\operatorname{Poisson}(2)$:
>
> $$
> \begin{aligned}
> \mathbb P(S_3\le1/3)
> &=1-\sum_{k=0}^{2}e^{-2}\frac{2^k}{k!}\\
> &=1-e^{-2}(1+2+2)\\
> &=\boxed{1-5e^{-2}\approx0.3233}.
> \end{aligned}
> $$
>
> **Câu c.** Biết sau một giờ đã có đúng 2 khách, tính kỳ vọng thời điểm khách thứ ba đến.
>
> **Giải.**
>
> Vì $N(1)=2$, khách thứ ba chưa đến ở thời điểm $1$.
>
> Nhờ số gia độc lập, thời gian chờ thêm $Y$ từ thời điểm 1 đến khách tiếp theo có phân phối:
>
> $$
> Y\sim\operatorname{Exp}(6).
> $$
>
> Do đó:
>
> $$
> S_3=1+Y
> \quad\text{trên biến cố }N(1)=2.
> $$
>
> Suy ra:
>
> $$
> \begin{aligned}
> \mathbb E[S_3\mid N(1)=2]
> &=1+\frac16\\
> &=\boxed{\frac76\text{ giờ}}.
> \end{aligned}
> $$
>
> Tức là thời điểm trung bình là 9 giờ 10 phút.

### Dạng 8. Phân phối của thời điểm sự kiện khi biết tổng số sự kiện

> [!thm] D8. Phân phối đều có điều kiện
> Biết $N(T)=n$, các thời điểm xảy ra $n$ sự kiện trong $(0,T]$ có cùng phân phối như các thống kê thứ tự của $n$ biến độc lập:
>
> $$
> U_1,\ldots,U_n\overset{\mathrm{iid}}{\sim}
> \operatorname{Uniform}(0,T).
> $$
>
> Nếu $S_k$ là thời điểm sự kiện thứ $k$, thì:
>
> $$
> \boxed{
> \frac{S_k}{T}\mid N(T)=n
> \sim\operatorname{Beta}(k,n-k+1).
> }
> $$
>
> Đặc biệt:
>
> $$
> \boxed{
> \mathbb E[S_k\mid N(T)=n]
> =\frac{kT}{n+1}.
> }
> $$
>
> Xác suất tất cả $n$ sự kiện nằm trong khoảng $(0,s]$, với $s<T$:
>
> $$
> \boxed{
> \mathbb P(S_n\le s\mid N(T)=n)
> =\left(\frac{s}{T}\right)^n.
> }
> $$
>
> Đây là tính chất khác với Dạng 7: ở Dạng 7 chưa biết tổng số sự kiện, còn ở đây đã điều kiện theo $N(T)=n$.

> [!exm] D8. Biết trong hai giờ có đúng 3 khách
> Biết $N(2)=3$. Tính kỳ vọng thời điểm khách thứ hai đến.
>
> **Giải.**
>
> Áp dụng:
>
> $$
> \mathbb E[S_k\mid N(T)=n]
> =\frac{kT}{n+1}.
> $$
>
> Với $k=2$, $T=2$, $n=3$:
>
> $$
> \begin{aligned}
> \mathbb E[S_2\mid N(2)=3]
> &=\frac{2\cdot2}{3+1}\\
> &=\boxed{1\text{ giờ}}.
> \end{aligned}
> $$
>
> Tức là thời điểm kỳ vọng khách thứ hai đến là 9 giờ sáng.
>
> **Câu bổ sung.** Tính xác suất cả 3 khách đều đến trong giờ đầu.
>
> $$
> \begin{aligned}
> \mathbb P(S_3\le1\mid N(2)=3)
> &=\left(\frac12\right)^3\\
> &=\boxed{\frac18}.
> \end{aligned}
> $$

### Dạng 9. Làm mỏng quá trình Poisson (Thinning)

> [!thm] D9. Phân loại sự kiện độc lập
> Cho $N(t)$ là quá trình Poisson tốc độ $\lambda$.
>
> Giả sử mỗi sự kiện được chọn vào loại A độc lập với xác suất $p$.
>
> Khi đó số sự kiện loại A, ký hiệu $N_A(t)$, là quá trình Poisson:
>
> $$
> \boxed{
> N_A(t)\sim\operatorname{Poisson}(\lambda pt).
> }
> $$
>
> Số sự kiện không thuộc A:
>
> $$
> \boxed{
> N_B(t)\sim\operatorname{Poisson}(\lambda(1-p)t).
> }
> $$
>
> Hai quá trình $N_A,N_B$ độc lập.
>
> Thời gian chờ sự kiện loại A đầu tiên:
>
> $$
> \boxed{
> T_A\sim\operatorname{Exp}(\lambda p).
> }
> $$
>
> Do đó:
>
> $$
> \boxed{\mathbb E[T_A]=\frac1{\lambda p}.}
> $$

> [!exm] D9. Khách đến và quyết định mua hàng
> Giả sử mỗi khách mua hàng độc lập với xác suất:
>
> $$
> p=\frac13.
> $$
>
> **Câu a.** Tìm số lượt mua hàng kỳ vọng trong 8 giờ.
>
> **Giải.**
>
> Tốc độ khách mua hàng:
>
> $$
> \lambda_A=\lambda p
> =6\cdot\frac13=2\text{ lượt/giờ}.
> $$
>
> Vì vậy:
>
> $$
> N_A(8)\sim\operatorname{Poisson}(16).
> $$
>
> Suy ra:
>
> $$
> \boxed{\mathbb E[N_A(8)]=16.}
> $$
>
> **Câu b.** Tính xác suất có ít nhất 3 lượt mua trong một giờ.
>
> **Giải.**
>
> $$
> N_A(1)\sim\operatorname{Poisson}(2).
> $$
>
> Do đó:
>
> $$
> \begin{aligned}
> \mathbb P(N_A(1)\ge3)
> &=1-\sum_{k=0}^2e^{-2}\frac{2^k}{k!}\\
> &=\boxed{1-5e^{-2}}.
> \end{aligned}
> $$
>
> **Câu c.** Thời gian trung bình đến lượt mua đầu tiên?
>
> **Giải.**
>
> $$
> T_A\sim\operatorname{Exp}(2).
> $$
>
> Vậy:
>
> $$
> \mathbb E[T_A]=\frac12\text{ giờ}.
> $$
>
> Suy ra:
>
> $$
> \boxed{\mathbb E[T_A]=30\text{ phút}.}
> $$

### Dạng 10. Tổng hợp các quá trình Poisson độc lập

> [!thm] D10. Superposition
> Giả sử $N_1(t),\ldots,N_m(t)$ là các quá trình Poisson độc lập, có tốc độ $\lambda_1,\ldots,\lambda_m$.
>
> Khi đó:
>
> $$
> \boxed{
> N(t)=\sum_{i=1}^{m}N_i(t)
> }
> $$
>
> là quá trình Poisson với tốc độ:
>
> $$
> \boxed{\lambda=\sum_{i=1}^{m}\lambda_i.}
> $$
>
> Nếu biết có một sự kiện vừa xảy ra trong quá trình tổng hợp, xác suất sự kiện đó thuộc nguồn $i$ là:
>
> $$
> \boxed{
> \mathbb P(\text{nguồn }i)
> =\frac{\lambda_i}{\sum_j\lambda_j}.
> }
> $$

> [!exm] D10. Khách đến từ hai kênh
> Giả sử tổng lượng khách của mô hình chung gồm:
>
> - Khách đến trực tiếp: tốc độ $\lambda_1=4$ khách/giờ.
> - Khách đặt lịch trước: tốc độ $\lambda_2=2$ khách/giờ.
>
> Hai quá trình độc lập.
>
> **Câu a.** Tính phân phối tổng số khách trong một giờ.
>
> **Giải.**
>
> $$
> \lambda=\lambda_1+\lambda_2=6.
> $$
>
> Vì vậy:
>
> $$
> \boxed{N(1)\sim\operatorname{Poisson}(6).}
> $$
>
> **Câu b.** Một khách vừa đến. Xác suất khách đó thuộc nhóm đặt lịch trước?
>
> **Giải.**
>
> $$
> \boxed{
> \mathbb P(\text{đặt lịch})
> =\frac{\lambda_2}{\lambda_1+\lambda_2}
> =\frac26=\frac13.
> }
> $$
>
> **Câu c.** Xác suất có đúng 2 khách trực tiếp và 1 khách đặt lịch trong một giờ?
>
> **Giải.**
>
> Vì hai quá trình độc lập:
>
> $$
> \begin{aligned}
> &\mathbb P(N_1(1)=2,N_2(1)=1)\\
> &=\left(e^{-4}\frac{4^2}{2!}\right)
> \left(e^{-2}\frac{2^1}{1!}\right)\\
> &=\boxed{16e^{-6}}.
> \end{aligned}
> $$

## III. Các dạng bổ sung

### Dạng 11. Thời điểm quan sát ngẫu nhiên độc lập

> [!thm] D11. Kỳ vọng và phương sai tại thời điểm ngẫu nhiên
> Giả sử $T\ge0$ độc lập với quá trình Poisson $N(t)$ và có kỳ vọng, phương sai hữu hạn.
>
> Khi biết $T=t$:
>
> $$
> N(T)\mid T=t\sim\operatorname{Poisson}(\lambda t).
> $$
>
> Do đó:
>
> $$
> \boxed{
> \mathbb E[N(T)\mid T]=\lambda T.
> }
> $$
>
> $$
> \boxed{
> \operatorname{Var}(N(T)\mid T)=\lambda T.
> }
> $$
>
> Áp dụng kỳ vọng toàn phần:
>
> $$
> \boxed{
> \mathbb E[N(T)]=\lambda\mathbb E[T].
> }
> $$
>
> Áp dụng phương sai toàn phần:
>
> $$
> \begin{aligned}
> \operatorname{Var}(N(T))
> &=\mathbb E[\operatorname{Var}(N(T)\mid T)]\\
> &\quad+\operatorname{Var}(\mathbb E[N(T)\mid T])\\
> &=\boxed{
> \lambda\mathbb E[T]
> +\lambda^2\operatorname{Var}(T).
> }
> \end{aligned}
> $$
>
> Moment bậc hai:
>
> $$
> \boxed{
> \mathbb E[N(T)^2]
> =\lambda\mathbb E[T]
> +\lambda^2\mathbb E[T^2].
> }
> $$

> [!exm] D11. Cửa hàng đóng cửa tại thời điểm ngẫu nhiên
> Giả sử cửa hàng đóng cửa tại thời điểm $T$, tính từ 8 giờ sáng, với:
>
> $$
> T\sim\operatorname{Uniform}(0,1),
> $$
>
> độc lập với quá trình khách đến.
>
> Tính kỳ vọng và phương sai số khách đến trước khi đóng cửa.
>
> **Giải.**
>
> Với phân phối đều $(0,1)$:
>
> $$
> \mathbb E[T]=\frac12,
> \qquad
> \operatorname{Var}(T)=\frac1{12}.
> $$
>
> Kỳ vọng:
>
> $$
> \begin{aligned}
> \mathbb E[N(T)]
> &=6\cdot\frac12\\
> &=\boxed3.
> \end{aligned}
> $$
>
> Phương sai:
>
> $$
> \begin{aligned}
> \operatorname{Var}(N(T))
> &=6\cdot\frac12
> +36\cdot\frac1{12}\\
> &=3+3\\
> &=\boxed6.
> \end{aligned}
> $$
>
> **Lưu ý:** Khi $T$ ngẫu nhiên, nhìn chung $\operatorname{Var}(N(T))\ne\mathbb E[N(T)]$.

### Dạng 12. Phân phối mũ cạnh tranh

> [!thm] D12. Minimum of independent exponentials
> Giả sử:
>
> $$
> X\sim\operatorname{Exp}(\alpha),
> \qquad
> Y\sim\operatorname{Exp}(\beta),
> $$
>
> độc lập.
>
> Khi đó:
>
> $$
> \boxed{
> \min(X,Y)\sim\operatorname{Exp}(\alpha+\beta).
> }
> $$
>
> Xác suất $X$ xảy ra trước:
>
> $$
> \boxed{
> \mathbb P(X<Y)=\frac{\alpha}{\alpha+\beta}.
> }
> $$
>
> Xác suất $Y$ xảy ra trước:
>
> $$
> \boxed{
> \mathbb P(Y<X)=\frac{\beta}{\alpha+\beta}.
> }
> $$
>
> **Chứng minh.**
>
> $$
> \begin{aligned}
> \mathbb P(X<Y)
> &=\int_0^\infty
> \mathbb P(Y>x)f_X(x)\,dx\\
> &=\int_0^\infty
> e^{-\beta x}\alpha e^{-\alpha x}\,dx\\
> &=\alpha\int_0^\infty e^{-(\alpha+\beta)x}\,dx\\
> &=\frac{\alpha}{\alpha+\beta}.
> \end{aligned}
> $$

> [!exm] D12. Khách đến trước khi hệ thống ngừng hoạt động
> Giả sử thời gian đến khách tiếp theo:
>
> $$
> X\sim\operatorname{Exp}(6).
> $$
>
> Thời gian đến khi hệ thống ngừng hoạt động:
>
> $$
> Y\sim\operatorname{Exp}(2).
> $$
>
> Hai biến độc lập.
>
> Tính xác suất có khách đến trước khi hệ thống ngừng hoạt động.
>
> **Giải.**
>
> $$
> \begin{aligned}
> \mathbb P(X<Y)
> &=\frac6{6+2}\\
> &=\boxed{\frac34}.
> \end{aligned}
> $$
>
> Thời gian kỳ vọng đến sự kiện đầu tiên trong hai sự kiện:
>
> $$
> \boxed{
> \mathbb E[\min(X,Y)]
> =\frac18\text{ giờ}.
> }
> $$

### Dạng 13. Quá trình Poisson không thuần nhất

> [!thm] D13. Nonhomogeneous Poisson Process
> Cho quá trình Poisson có hàm cường độ phụ thuộc thời gian $\lambda(t)\ge0$.
>
> Đặt hàm cường độ tích lũy:
>
> $$
> \boxed{
> \Lambda(t)=\int_0^t\lambda(u)\,du.
> }
> $$
>
> Khi đó:
>
> $$
> \boxed{
> N(t)\sim\operatorname{Poisson}(\Lambda(t)).
> }
> $$
>
> Trên khoảng $(s,t]$:
>
> $$
> \boxed{
> N(t)-N(s)\sim
> \operatorname{Poisson}
> \left(\int_s^t\lambda(u)\,du\right).
> }
> $$
>
> Kỳ vọng và phương sai:
>
> $$
> \boxed{
> \mathbb E[N(t)]
> =\operatorname{Var}(N(t))
> =\Lambda(t).
> }
> $$
>
> Xác suất không có sự kiện trên $(s,t]$:
>
> $$
> \boxed{
> \exp\left(-\int_s^t\lambda(u)\,du\right).
> }
> $$
>
> **Nhận diện:** Nếu tốc độ thay đổi theo giờ, theo từng khoảng hoặc là hàm $\lambda(t)$, phải tích phân cường độ thay vì lấy $\lambda t$ với một hằng số.

> [!exm] D13. Lượng khách thay đổi theo giờ
> Xét biến thể của mô hình cửa hàng:
>
> $$
> \lambda(t)=
> \begin{cases}
> 6,&0\le t<1,\\
> 8,&1\le t\le2.
> \end{cases}
> $$
>
> Tính xác suất có đúng 10 khách đến trong hai giờ đầu.
>
> **Giải.**
>
> Cường độ tích lũy:
>
> $$
> \begin{aligned}
> \Lambda(2)
> &=\int_0^1 6\,dt+\int_1^2 8\,dt\\
> &=6+8\\
> &=14.
> \end{aligned}
> $$
>
> Vì vậy:
>
> $$
> N(2)\sim\operatorname{Poisson}(14).
> $$
>
> Suy ra:
>
> $$
> \boxed{
> \mathbb P(N(2)=10)
> =e^{-14}\frac{14^{10}}{10!}.
> }
> $$

### Dạng 14. Quá trình Poisson phức

> [!thm] D14. Compound Poisson Process
> Cho $N(t)$ là quá trình Poisson tốc độ $\lambda$.
>
> Giả sử $Y_1,Y_2,\ldots$ độc lập, cùng phân phối, độc lập với $N(t)$, có:
>
> $$
> \mathbb E[Y_i]=\mu,
> \qquad
> \operatorname{Var}(Y_i)=\sigma^2.
> $$
>
> Đặt:
>
> $$
> X(t)=\sum_{i=1}^{N(t)}Y_i.
> $$
>
> Khi đó:
>
> $$
> \boxed{
> \mathbb E[X(t)]=\lambda t\mu.
> }
> $$
>
> $$
> \boxed{
> \operatorname{Var}(X(t))
> =\lambda t(\sigma^2+\mu^2)
> =\lambda t\mathbb E[Y_i^2].
> }
> $$
>
> Với $s,t\ge0$:
>
> $$
> \boxed{
> \operatorname{Cov}(X(s),X(t))
> =\lambda\min(s,t)\mathbb E[Y_i^2].
> }
> $$
>
> **Giải thích:** Điều kiện theo $N(t)=n$:
>
> $$
> \mathbb E[X(t)\mid N(t)=n]=n\mu,
> $$
>
> $$
> \operatorname{Var}(X(t)\mid N(t)=n)=n\sigma^2.
> $$
>
> Áp dụng kỳ vọng và phương sai toàn phần để thu được các công thức trên.

> [!exm] D14. Tổng doanh thu từ các lượt mua
> Tiếp tục mô hình Dạng 9: lượt mua hàng đến với tốc độ $2$ lượt/giờ.
>
> Giả sử số tiền mỗi lượt mua $Y_i$ độc lập, có:
>
> $$
> \mathbb E[Y_i]=100\,000\text{ đồng},
> $$
>
> $$
> \operatorname{Var}(Y_i)
> =(50\,000)^2\text{ đồng}^2.
> $$
>
> Gọi $X(t)$ là tổng doanh thu trong $t$ giờ.
>
> **Câu a.** Kỳ vọng doanh thu trong 2 giờ?
>
> **Giải.**
>
> $$
> \begin{aligned}
> \mathbb E[X(2)]
> &=2\cdot2\cdot100\,000\\
> &=\boxed{400\,000\text{ đồng}}.
> \end{aligned}
> $$
>
> **Câu b.** Phương sai doanh thu trong 2 giờ?
>
> **Giải.**
>
> $$
> \begin{aligned}
> \operatorname{Var}(X(2))
> &=4\left[(50\,000)^2+(100\,000)^2\right]\\
> &=\boxed{50\,000\,000\,000\text{ đồng}^2}.
> \end{aligned}
> $$

## V. Các điểm lý thuyết cần phân biệt

> [!prp] P4. Những tính chất quan trọng
>
> **1. Phân phối Poisson và phân phối mũ**
>
> - $N(t)$ đếm số sự kiện trong một khoảng thời gian: phân phối Poisson.
> - $X_i$ là thời gian giữa hai sự kiện liên tiếp: phân phối mũ.
> - $S_n$ là thời điểm sự kiện thứ $n$: phân phối Gamma/Erlang.
>
> **2. Số gia độc lập không có nghĩa $N(s)$ và $N(t)$ độc lập**
>
> Với $s<t$, $N(s)$ và $N(t)$ phụ thuộc vì $N(t)$ chứa toàn bộ số sự kiện đã xảy ra trước $s$.
>
> Nhưng:
>
> $$
> \boxed{N(s)\perp[N(t)-N(s)].}
> $$
>
> **3. Phân phối có điều kiện**
>
> - Biết số sự kiện quá khứ: cộng số gia Poisson độc lập.
> - Biết tổng số sự kiện tương lai: phân phối nhị thức trên khoảng con.
>
> **4. Phân phối mũ có tính không nhớ**
>
> $$
> \boxed{
> \mathbb P(X>s+t\mid X>s)=e^{-\lambda t}.
> }
> $$
>
> **5. Thời điểm sự kiện thứ $n$ và số sự kiện**
>
> $$
> \boxed{
> S_n\le t\iff N(t)\ge n.
> }
> $$
>
> Đây là công cụ để chuyển bài toán thời gian chờ thành bài toán đếm.
>
> **6. Phân phối Poisson thuần nhất có số gia dừng**
>
> Phân phối của $N(t+s)-N(s)$ chỉ phụ thuộc $t$.
>
> Với quá trình Poisson không thuần nhất, số gia vẫn độc lập nhưng nhìn chung không dừng.
>
> **7. Đơn vị tham số**
>
> Nếu $\lambda$ có đơn vị sự kiện/giờ, thời gian $t$ phải tính bằng giờ.
>
> Tham số $\lambda t$ trong phân phối Poisson là một số không có đơn vị.
>
> **8. Tốc độ và thời gian chờ trung bình là nghịch đảo**
>
> $$
> \boxed{
> \lambda=\frac1{\mathbb E[X]}.
> }
> $$
>
> Ví dụ trung bình 10 phút có một khách:
>
> $$
> \lambda=\frac1{10/60}=6\text{ khách/giờ}.
> $$
>
> **9. Khi đề cho nhiều quá trình**
>
> - Gộp các quá trình độc lập: cộng tốc độ.
> - Chia loại độc lập: nhân tốc độ với xác suất chọn.
>
> **10. Khi đề hỏi tổng giá trị thay vì số sự kiện**
>
> Sử dụng quá trình Poisson phức và điều kiện theo $N(t)$.
