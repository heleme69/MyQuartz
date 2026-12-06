
# I. Công cụ giải tích

> [!def] (Ký hiệu o nhỏ)
> Một hàm số $f(h)$ được gọi là **Ký hiệu o nhỏ** của $h$, ký hiệu là $o(h)$, nếu khi $h \to 0^+$:
> 
> $$
> \lim_{h \to 0^+} \frac{f(h)}{h} = 0
> $$
> 
> Dấu "$=$" trong các đẳng thức dạng $f = o(h)$ có nghĩa "$f$ thuộc lớp $o(h)$" và chỉ đọc theo một chiều.

> [!obs] (Đại số o nhỏ)
> * **Tổng:** nếu $f/h \to 0$ và $g/h \to 0$ thì $(f+g)/h = f/h + g/h \to 0$. Vậy $o(h) + o(h) = o(h)$.
> 
> * **Nhân hằng số:** $(cf)/h = c\,(f/h) \to 0$ với $c \in \mathbb{R}$. Vậy $c \cdot o(h) = o(h)$.
> 
> * **Nhân hàm bị chặn:** nếu $|g(h)| \le M$ gần $0$ thì $|g f/h| \le M\,|f/h| \to 0$. Đặc biệt $\lambda h \cdot o(h) = o(h)$.
> 
> * **Lũy thừa:** với $n > 1$, $h^n / h = h^{n-1} \to 0$. Vậy $h^n = o(h)$.

> [!lem] (Chặn dư của $e^{-x}$)
> Với mọi $x \ge 0$: $e^{-x} = 1 - x + r(x)$ với $0 \le r(x) \le \dfrac{x^2}{2}$.

> [!prf]
> Khai triển Taylor bậc hai tại $0$ với phần dư Lagrange: tồn tại $\xi \in [0, x]$ sao cho
> 
> $$
> e^{-x} = 1 - x + \frac{x^2}{2} e^{-\xi}.
> $$
> 
> Đặt $r(x) = \frac{x^2}{2} e^{-\xi}$. Vì $0 < e^{-\xi} \le 1$ nên $0 \le r(x) \le \frac{x^2}{2}$.

> [!lem] (Chặn của $\ln(1-y)$)
> Với mọi $y \in [0, \tfrac12]$: $\ \big|\ln(1-y) + y\big| \le y^2$.

> [!prf]
> Với $0 \le y < 1$, $\ln(1-y) = -\sum_{k \ge 1}\frac{y^k}{k}$, nên
> 
> $$
> \big|\ln(1-y) + y\big| = \sum_{k \ge 2}\frac{y^k}{k} \le \frac12\sum_{k \ge 2}y^k = \frac{y^2}{2(1-y)} \le y^2,
> $$
> 
> trong đó bước cuối dùng $1 - y \ge \tfrac12$.

> [!lem] (Công thức kỳ vọng qua xác suất đuôi - Tail sum formula)
> Cho $T$ là biến ngẫu nhiên nhận giá trị trong $\mathbb{N} \cup \{\infty\}$. Khi đó:
> 
> $$
> \mathbb{E}[T] = \sum_{t=0}^\infty \mathbb{P}(T > t).
> $$

> [!prf]
> Nếu $\mathbb{P}(T = \infty) > 0$ thì $\mathbb{E}[T] = \infty$ và $\mathbb{P}(T > t) \ge \mathbb{P}(T = \infty) > 0$ với mọi $t$, nên chuỗi vế phải phân kỳ; hai vế cùng bằng $\infty$. Giả sử $T < \infty$ hầu chắc chắn. Viết $T = \sum_{t=0}^\infty \mathbb{1}_{\{T > t\}}$ (với $T(\omega) = n$ thì đúng $n$ chỉ thị $t = 0, \dots, n-1$ bằng $1$). Các số hạng không âm, nên theo định lý hội tụ đơn điệu ta hoán đổi kỳ vọng và tổng:
> 
> $$
> \mathbb{E}[T] = \sum_{t=0}^\infty \mathbb{E}\big[\mathbb{1}_{\{T > t\}}\big] = \sum_{t=0}^\infty \mathbb{P}(T > t).
> $$

> [!lem] (Thể tích simplex)
> Với $m \ge 0$ và $s > 0$, tập $\Delta_m(s) = \{0 < s_1 < s_2 < \dots < s_m < s\}$ có thể tích $V_m(s) = \dfrac{s^m}{m!}$ (quy ước $V_0 \equiv 1$).

> [!prf]
> Cố định biến cuối $s_m = u \in (0, s)$; khi đó $(s_1, \dots, s_{m-1}) \in \Delta_{m-1}(u)$. Theo định lý Fubini, $V_m(s) = \int_0^s V_{m-1}(u)\, du$. Quy nạp: nếu $V_{m-1}(u) = \frac{u^{m-1}}{(m-1)!}$ thì $V_m(s) = \int_0^s \frac{u^{m-1}}{(m-1)!} du = \frac{s^m}{m!}$.

> [!lem] (Bổ đề Scheffé - dạng xác suất)
> Cho $E$ là tập đếm được, $X_n$ và $X$ là các biến ngẫu nhiên nhận giá trị trong $E$ với hàm khối $p_n(x) = \mathbb{P}(X_n = x)$ và $p(x) = \mathbb{P}(X = x)$. Nếu $p_n(x) \to p(x)$ với mọi $x \in E$ thì:
> 
> 1. $\displaystyle \sum_{x \in E}|p_n(x) - p(x)| \to 0$;
> 
> 2. $\displaystyle \sup_{A \subset E}\big|\mathbb{P}(X_n \in A) - \mathbb{P}(X \in A)\big| \to 0$;
> 
> 3. $\mathbb{E}[g(X_n)] \to \mathbb{E}[g(X)]$ với mọi hàm bị chặn $g$ trên $E$; nói riêng $X_n$ hội tụ theo phân phối về $X$.

> [!prf]
> **Bước 1.** Vì $\sum_x p_n(x) = \sum_x p(x) = 1$ nên $\sum_x\big(p_n - p\big) = 0$, suy ra $\sum_x(p_n - p)^+ = \sum_x(p_n - p)^-$ với $u^+ = \max(u,0)$, $u^- = \max(-u,0)$. Do $|u| = u^+ + u^-$ và $(p_n - p)^- = (p - p_n)^+$:
> 
> $$
> \sum_x|p_n(x) - p(x)| = 2\sum_x\big(p(x) - p_n(x)\big)^+.
> $$
> 
> **Bước 2.** Với mỗi $x$: $0 \le (p(x) - p_n(x))^+ \le p(x)$ và $(p(x) - p_n(x))^+ \to 0$. Dãy chặn $p(x)$ khả tổng, nên theo định lý hội tụ bị chặn cho chuỗi, $\sum_x(p - p_n)^+ \to 0$. Cùng Bước 1 cho khẳng định 1.
> 
> **Bước 3.** Với mọi $A \subset E$: $\big|\mathbb{P}(X_n \in A) - \mathbb{P}(X \in A)\big| = \big|\sum_{x \in A}(p_n - p)\big| \le \sum_{x \in E}|p_n - p|$, vế phải không phụ thuộc $A$ và $\to 0$ (khẳng định 2). Với $|g| \le M$: $\big|\mathbb{E}[g(X_n)] - \mathbb{E}[g(X)]\big| \le M\sum_x|p_n(x) - p(x)| \to 0$ (khẳng định 3).

> [!def] (Tích chập của hai phân phối trên $\mathbb{N}$)
> Cho $\mu, \nu$ là hai phân phối xác suất trên $\mathbb{N} = \{0, 1, 2, \dots\}$. **Tích chập** của $\mu$ và $\nu$, ký hiệu $\mu * \nu$, là phân phối xác suất trên $\mathbb{N}$ được định nghĩa bởi:
> 
> $$(\mu * \nu)(\{k\}) := \sum_{j=0}^{k} \mu(\{j\})\,\nu(\{k-j\}), \quad \forall k \in \mathbb{N}.$$
> 
> Tương đương, nếu $X \sim \mu$ và $Y \sim \nu$ là hai biến ngẫu nhiên độc lập nhận giá trị trên $\mathbb{N}$, thì $\mu * \nu$ chính là phân phối của tổng $X + Y$:
> 
> $$\mathbb{P}(X + Y = k) = \sum_{j=0}^{k} \mathbb{P}(X = j)\,\mathbb{P}(Y = k-j).$$

# II. Các họ phân phối và xấp xỉ từ rời rạc sang liên tục

## II.1. Phân phối nhị thức và phân phối Poisson

> [!def] (Phân phối Bernoulli)
> Biến ngẫu nhiên $\xi$ có **Phân phối Bernoulli** với tham số $p \in [0, 1]$, ký hiệu $\xi \sim \text{Bernoulli}(p)$, nếu $\mathbb{P}(\xi = 1) = p$ và $\mathbb{P}(\xi = 0) = q := 1 - p$.

> [!def] (Phân phối nhị thức)
> Cho $\xi_1, \dots, \xi_m$ là các biến $\text{Bernoulli}(p)$ độc lập. Biến ngẫu nhiên $X = \sum_{i=1}^m \xi_i$ (số lần thành công trong $m$ phép thử) có **Phân phối nhị thức**, ký hiệu $X \sim \text{Bin}(m, p)$. Với $m = 0$, $X = 0$.

> [!prp] (Hàm khối xác suất của phân phối nhị thức)
> Nếu $X \sim \text{Bin}(m, p)$ thì với $k = 0, 1, \dots, m$:
> 
> $$
> \mathbb{P}(X = k) = \binom{m}{k}p^k q^{m-k}.
> $$

> [!prf]
> $\{X = k\}$ xảy ra khi và chỉ khi có đúng $k$ chỉ số $i$ mà $\xi_i = 1$. Với mỗi tập chỉ số $J \subset \{1, \dots, m\}$ có $|J| = k$, do tính độc lập,
> 
> $$
> \mathbb{P}\big(\xi_i = 1\ \forall i \in J,\ \xi_i = 0\ \forall i \notin J\big) = p^k q^{m-k}.
> $$
> 
> Các biến cố ứng với các tập $J$ khác nhau là rời nhau và hợp của chúng là $\{X = k\}$. Có $\binom{m}{k}$ tập $J$, nên $\mathbb{P}(X = k) = \binom{m}{k}p^k q^{m-k}$.

> [!prp] (Kỳ vọng và phương sai của phân phối nhị thức)
> Nếu $X \sim \text{Bin}(m, p)$ thì $\mathbb{E}[X] = mp$ và $\text{Var}(X) = mpq$.

> [!prf]
> Viết $X = \sum_{i=1}^m \xi_i$ với $\xi_i \sim \text{Bernoulli}(p)$ độc lập.
> 
> * **Kỳ vọng:** $\mathbb{E}[\xi_i] = 1 \cdot p + 0 \cdot q = p$. Theo tính tuyến tính, $\mathbb{E}[X] = mp$.
> 
> * **Phương sai:** vì $\xi_i \in \{0,1\}$ nên $\xi_i^2 = \xi_i$, suy ra $\mathbb{E}[\xi_i^2] = p$ và $\text{Var}(\xi_i) = p - p^2 = pq$. Với $i \ne j$, độc lập cho $\mathbb{E}[\xi_i\xi_j] = \mathbb{E}[\xi_i]\mathbb{E}[\xi_j]$, nên $\text{Cov}(\xi_i, \xi_j) = 0$. Do đó $\text{Var}(X) = \sum_i \text{Var}(\xi_i) + 2\sum_{i<j}\text{Cov}(\xi_i,\xi_j) = mpq$.

> [!def] (Phân phối Poisson)
> Biến ngẫu nhiên rời rạc $X$ nhận giá trị nguyên không âm có **Phân phối Poisson** với tham số trung bình $\alpha > 0$, ký hiệu $X \sim \text{Poisson}(\alpha)$, nếu hàm khối xác suất của nó cho bởi:
> 
> $$
> \mathbb{P}(X = k) = e^{-\alpha} \frac{\alpha^k}{k!}, \quad \forall k \in \{0, 1, 2, \dots\}
> $$
> 
> Với $\alpha = 0$, $\text{Poisson}(0)$ là phân phối tập trung tại $0$ (quy ước $0^0 = 1$).

> [!prp] (Kỳ vọng và phương sai của phân phối Poisson)
> Nếu $X \sim \text{Poisson}(\alpha)$ thì $\mathbb{E}[X] = \alpha$ và $\text{Var}(X) = \alpha$.

> [!prf]
> Kỳ vọng. Số hạng $k=0$ bằng $0$; đổi chỉ số $m = k - 1$:
> 
> $$
> \mathbb{E}[X] = \sum_{k=1}^\infty k\, e^{-\alpha}\frac{\alpha^k}{k!} = \alpha \sum_{k=1}^\infty e^{-\alpha}\frac{\alpha^{k-1}}{(k-1)!} = \alpha \sum_{m=0}^\infty e^{-\alpha}\frac{\alpha^m}{m!} = \alpha.
> $$
> 
> Moment giai thừa. Các số hạng $k=0,1$ bằng $0$; đổi chỉ số $m = k-2$:
> 
> $$
> \mathbb{E}[X(X-1)] = \sum_{k=2}^\infty k(k-1)\, e^{-\alpha}\frac{\alpha^k}{k!} = \alpha^2 \sum_{m=0}^\infty e^{-\alpha}\frac{\alpha^m}{m!} = \alpha^2.
> $$
> 
> Do đó $\mathbb{E}[X^2] = \alpha^2 + \alpha$ và $\text{Var}(X) = \alpha^2 + \alpha - \alpha^2 = \alpha$.

> [!prp] (Tổng của các biến Poisson độc lập)
> Nếu $X \sim \text{Poisson}(\alpha)$ và $Y \sim \text{Poisson}(\beta)$ độc lập thì $X + Y \sim \text{Poisson}(\alpha + \beta)$.

> [!prf]
> Phân hoạch theo giá trị của $X$ và dùng tính độc lập:
> 
> $$
> \mathbb{P}(X + Y = n) = \sum_{k=0}^n e^{-\alpha}\frac{\alpha^k}{k!}\, e^{-\beta}\frac{\beta^{n-k}}{(n-k)!} = \frac{e^{-(\alpha+\beta)}}{n!} \sum_{k=0}^n \binom{n}{k} \alpha^k \beta^{n-k} = e^{-(\alpha+\beta)}\frac{(\alpha+\beta)^n}{n!},
> $$
> 
> trong đó bước giữa nhân và chia cho $n!$, bước cuối dùng khai triển nhị thức Newton.

> [!lem] (Làm mỏng phân phối Poisson)
> Cho $N \sim \text{Poisson}(\alpha)$. Với $p \in (0,1)$, $q = 1 - p$, giả sử khi biết $N = n$, biến $N_1$ có phân phối $\text{Bin}(n, p)$, và đặt $N_2 = N - N_1$. Khi đó $N_1 \sim \text{Poisson}(\alpha p)$, $N_2 \sim \text{Poisson}(\alpha q)$ và $N_1$, $N_2$ **độc lập**.

> [!prf]
> Với $j, k \ge 0$, theo công thức xác suất toàn phần (chỉ có số hạng $N = j + k$ đóng góp) và **Hàm khối xác suất của phân phối nhị thức**:
> 
> $$
> \mathbb{P}(N_1 = j, N_2 = k) = \mathbb{P}(N = j+k)\binom{j+k}{j}p^j q^k = e^{-\alpha}\frac{\alpha^{j+k}}{(j+k)!}\cdot\frac{(j+k)!}{j!\,k!}\,p^j q^k = e^{-\alpha}\frac{(\alpha p)^j (\alpha q)^k}{j!\,k!}.
> $$
> 
> Vì $p + q = 1$ nên $e^{-\alpha} = e^{-\alpha p} e^{-\alpha q}$, do đó
> 
> $$
> \mathbb{P}(N_1 = j, N_2 = k) = \Big[e^{-\alpha p}\frac{(\alpha p)^j}{j!}\Big]\Big[e^{-\alpha q}\frac{(\alpha q)^k}{k!}\Big].
> $$
> 
> Xác suất đồng thời phân rã thành tích hai hàm khối Poisson, nên (lấy tổng theo biến còn lại) $N_1 \sim \text{Poisson}(\alpha p)$, $N_2 \sim \text{Poisson}(\alpha q)$ và chúng độc lập.

> [!prp] (Khai triển Taylor cho xác suất Poisson)
> Xét $N \sim \text{Poisson}(\lambda h)$ với $\lambda > 0$ cố định và $h \to 0^+$. Khi đó:
> 
> 1. $\mathbb{P}(N = 0) = 1 - \lambda h + o(h)$
> 
> 2. $\mathbb{P}(N = 1) = \lambda h + o(h)$
> 
> 3. $\mathbb{P}(N \ge 2) = o(h)$

> [!prf]
> Đặt $r = r(\lambda h)$ theo **Chặn dư của $e^{-x}$**: $e^{-\lambda h} = 1 - \lambda h + r$ với $0 \le r \le \frac{(\lambda h)^2}{2} = o(h)$.
> 
> * **$\mathbb{P}(N = 0)$:** $e^{-\lambda h} = 1 - \lambda h + r = 1 - \lambda h + o(h)$.
> 
> * **$\mathbb{P}(N = 1)$:** $\mathbb{P}(N = 1) = \lambda h\, e^{-\lambda h} = \lambda h (1 - \lambda h + r) = \lambda h - \lambda^2 h^2 + \lambda h\, r$. Do đó $\big|\mathbb{P}(N=1) - \lambda h\big| \le \lambda^2 h^2 + \lambda h \cdot \frac{(\lambda h)^2}{2}$. Chia cho $h$ rồi cho $h \to 0^+$, vế phải $\to 0$.
> 
> * **$\mathbb{P}(N \ge 2)$:** $\mathbb{P}(N \ge 2) = 1 - (1 - \lambda h + r) - (\lambda h - \lambda^2 h^2 + \lambda h\, r) = -r + \lambda^2 h^2 - \lambda h\, r$. Mỗi số hạng là $o(h)$ theo **Đại số o nhỏ**, nên tổng là $o(h)$.

> [!def] (Dãy tham số tiệm cận)
> Cho $\lambda > 0$. Dãy $(p_n)_{n \ge 1} \subset (0,1)$ được gọi là **Dãy tham số tiệm cận** với cường độ $\lambda$ nếu $p_n \to 0$ và $np_n \to \lambda$ (ví dụ $p_n = \frac{\lambda}{n}$ với $n > \lambda$). Với $0 \le s \le t$, đặt $m_n(s,t) = \lfloor nt \rfloor - \lfloor ns \rfloor$ (số các số nguyên $i$ thỏa $ns < i \le nt$) và $m_n(t) = m_n(0,t) = \lfloor nt \rfloor$.

> [!lem] (Giới hạn của số lần thử trong một đoạn)
> Với dãy tham số tiệm cận cường độ $\lambda$ và $0 \le s \le t$: $\ m_n(s,t)\,p_n \to \lambda(t-s)$.

> [!prf]
> Đặt $\theta_t = nt - \lfloor nt \rfloor \in [0,1)$ và $\theta_s = ns - \lfloor ns \rfloor \in [0,1)$. Khi đó
> 
> $$
> m_n(s,t) = (nt - \theta_t) - (ns - \theta_s) = n(t-s) - (\theta_t - \theta_s), \qquad |\theta_t - \theta_s| < 1.
> $$
> 
> Chia cho $n$: $\big|\frac{m_n(s,t)}{n} - (t-s)\big| < \frac1n \to 0$. Do đó $m_n(s,t)\,p_n = \frac{m_n(s,t)}{n}\cdot np_n \to (t-s)\lambda$.

> [!prp] (Xấp xỉ Poisson của phân phối nhị thức)
> Cho các số nguyên $m_n \ge 0$ và $p_n \in (0, 1)$ với $p_n \to 0$ và $m_n p_n \to \alpha \in [0, \infty)$ khi $n \to \infty$. Gọi $X_n \sim \text{Bin}(m_n, p_n)$. Khi đó với mỗi $k \in \mathbb{N}$:
> 
> $$
> \lim_{n \to \infty}\mathbb{P}(X_n = k) = e^{-\alpha}\frac{\alpha^k}{k!}.
> $$
> 
> Giới hạn là một hàm khối xác suất, nên theo **Bổ đề Scheffé - dạng xác suất**, $X_n$ hội tụ theo phân phối về $\text{Poisson}(\alpha)$.

> [!prf]
> Từ **Hàm khối xác suất của phân phối nhị thức**, với mọi $n$ và $k \in \mathbb{N}$:
> 
> $$
> \mathbb{P}(X_n = k) = \binom{m_n}{k}p_n^k(1-p_n)^{m_n-k}.
> $$
> 
> Vì $\binom{m_n}{k} = \frac{1}{k!}\prod_{j=0}^{k-1}(m_n - j)$ (bằng $0$ nếu $m_n < k$, do có thừa số $m_n - j = 0$), ghép mỗi $p_n$ vào một thừa số:
> 
> $$
> \mathbb{P}(X_n = k) = \underbrace{\frac{1}{k!}\prod_{j=0}^{k-1}\big(m_n p_n - j\,p_n\big)}_{A_n}\cdot\underbrace{(1-p_n)^{m_n}}_{B_n}\cdot\underbrace{(1-p_n)^{-k}}_{C_n}.
> $$
> 
> * **$A_n$:** mỗi thừa số $m_n p_n - j p_n \to \alpha$ (vì $p_n \to 0$), nên tích hữu hạn $\to \alpha^k$ và $A_n \to \frac{\alpha^k}{k!}$ (bằng $1$ khi $k = 0$).
> 
> * **$B_n$:** với $n$ đủ lớn thì $p_n \le \tfrac12$. Nhờ **Chặn của $\ln(1-y)$**,
> 
> $$
> \big|m_n\ln(1-p_n) + m_n p_n\big| \le m_n p_n^2 = (m_n p_n)\cdot p_n \to \alpha \cdot 0 = 0.
> $$
> 
> Vì $m_n p_n \to \alpha$ nên $m_n \ln(1-p_n) \to -\alpha$, suy ra $B_n \to e^{-\alpha}$.
> 
> * **$C_n$:** $(1-p_n)^{-k} \to 1$ vì $p_n \to 0$ và $k$ cố định.
> 
> Do đó $\mathbb{P}(X_n = k) = A_nB_nC_n \to \frac{\alpha^k}{k!}\cdot e^{-\alpha}\cdot 1$.

## II.2. Phân phối hình học và phân phối mũ

> [!def] (Phân phối hình học)
> Cho $\xi_1, \xi_2, \dots$ là các biến $\text{Bernoulli}(p)$ độc lập với $p \in (0,1)$. Biến $G = \min\{i \ge 1 : \xi_i = 1\}$ (số phép thử cho đến lần thành công đầu tiên) có **Phân phối hình học** tham số $p$, ký hiệu $G \sim \text{Geom}(p)$.

> [!prp] (Hàm khối, đuôi và moment của phân phối hình học)
> Nếu $G \sim \text{Geom}(p)$ thì:
> 
> 1. $\mathbb{P}(G = m) = q^{m-1}p$ với $m \ge 1$, và $\mathbb{P}(G > m) = q^m$ với $m \in \mathbb{N}$;
> 
> 2. $\mathbb{E}[G] = \dfrac1p$ và $\text{Var}(G) = \dfrac{q}{p^2}$.

> [!prf]
> **(1)** $\{G = m\}$ xảy ra khi và chỉ khi $\xi_1 = \dots = \xi_{m-1} = 0$ và $\xi_m = 1$; do độc lập, xác suất là $q^{m-1}p$. $\{G > m\}$ xảy ra khi và chỉ khi $\xi_1 = \dots = \xi_m = 0$, nên $\mathbb{P}(G > m) = q^m$. Vì $\sum_{m \ge 1}q^{m-1}p = \frac{p}{1-q} = 1$ nên $G < \infty$ hầu chắc chắn.
> 
> **(2)** Kỳ vọng. Áp dụng **Công thức kỳ vọng qua xác suất đuôi - Tail sum formula**:
> 
> $$
> \mathbb{E}[G] = \sum_{m=0}^\infty \mathbb{P}(G > m) = \sum_{m=0}^\infty q^m = \frac{1}{1-q} = \frac1p.
> $$
> 
> Phương sai. Đạo hàm hai lần từng số hạng của chuỗi $\sum_{m \ge 0}x^m = \frac{1}{1-x}$ ($|x|<1$) cho $\sum_{m \ge 2}m(m-1)x^{m-2} = \frac{2}{(1-x)^3}$. Do đó
> 
> $$
> \mathbb{E}[G(G-1)] = \sum_{m \ge 2}m(m-1)q^{m-1}p = pq\sum_{m \ge 2}m(m-1)q^{m-2} = pq\cdot\frac{2}{(1-q)^3} = \frac{2q}{p^2}.
> $$
> 
> Suy ra $\mathbb{E}[G^2] = \mathbb{E}[G(G-1)] + \mathbb{E}[G] = \frac{2q}{p^2} + \frac1p$ và
> 
> $$
> \text{Var}(G) = \frac{2q}{p^2} + \frac1p - \frac1{p^2} = \frac{2q + p - 1}{p^2} = \frac{q}{p^2},
> $$
> 
> trong đó $p - 1 = -q$.

> [!prp] (Tính không nhớ và đặc trưng của phân phối hình học)
> 1. Nếu $G \sim \text{Geom}(p)$ thì với mọi $m, j \in \mathbb{N}$: $\ \mathbb{P}(G > m + j \mid G > m) = \mathbb{P}(G > j)$.
> 
> 2. Ngược lại, nếu $G$ nhận giá trị trong $\{1, 2, \dots\}$, hàm đuôi $H(m) = \mathbb{P}(G > m)$ thỏa $H(m+j) = H(m)H(j)$ với mọi $m, j \in \mathbb{N}$ và $0 < H(1) < 1$, thì $G \sim \text{Geom}(p)$ với $p = 1 - H(1)$.

> [!prf]
> **(1)** $\{G > m+j\} \subset \{G > m\}$ nên, dùng hàm đuôi $\mathbb{P}(G > m) = q^m$,
> 
> $$
> \mathbb{P}(G > m+j \mid G > m) = \frac{\mathbb{P}(G > m+j)}{\mathbb{P}(G > m)} = \frac{q^{m+j}}{q^m} = q^j = \mathbb{P}(G > j).
> $$
> 
> **(2)** Từ $H(m+1) = H(m)H(1)$ và $H(0) = 1$, quy nạp cho $H(m) = H(1)^m$. Đặt $q = H(1)$, $p = 1 - q$. Khi đó
> 
> $$
> \mathbb{P}(G = m) = H(m-1) - H(m) = q^{m-1} - q^m = q^{m-1}p, \qquad m \ge 1,
> $$
> 
> đây là hàm khối của $\text{Geom}(p)$.

> [!lem] (Cực tiểu của các biến hình học)
> Cho $U \sim \text{Geom}(p_1)$ và $V \sim \text{Geom}(p_2)$ độc lập, $q_i = 1 - p_i$. Khi đó $\min(U, V) \sim \text{Geom}(p_1 + p_2 - p_1p_2)$ và
> 
> $$
> \mathbb{P}(U < V) = \frac{p_1 q_2}{1 - q_1q_2}.
> $$

> [!prf]
> Với $m \in \mathbb{N}$, do độc lập, $\mathbb{P}(\min(U,V) > m) = \mathbb{P}(U > m)\mathbb{P}(V > m) = (q_1q_2)^m$. Đây là hàm đuôi của $\text{Geom}(p_*)$ với $1 - p_* = q_1q_2$, tức $p_* = 1 - (1-p_1)(1-p_2) = p_1 + p_2 - p_1p_2$. Hàm đuôi xác định phân phối trên $\mathbb{N}^+$.
> 
> Với xác suất $U < V$, phân hoạch theo giá trị của $U$:
> 
> $$
> \mathbb{P}(U < V) = \sum_{m \ge 1}\mathbb{P}(U = m)\,\mathbb{P}(V > m) = \sum_{m \ge 1}q_1^{m-1}p_1\,q_2^{m} = p_1q_2\sum_{m \ge 1}(q_1q_2)^{m-1} = \frac{p_1q_2}{1 - q_1q_2}.
> $$

> [!def] (Phân phối Mũ)
> Biến ngẫu nhiên liên tục $X$ có **Phân phối Mũ** với tham số tỷ lệ $\lambda > 0$, ký hiệu $X \sim \text{Exp}(\lambda)$, nếu hàm mật độ xác suất của nó cho bởi $f_X(x) = \lambda e^{-\lambda x}$ với $x \ge 0$ và bằng $0$ nếu ngược lại.
> 
> Hàm xác suất đuôi tương ứng là: $\mathbb{P}(X > t) = \int_t^\infty \lambda e^{-\lambda x} dx = e^{-\lambda t}$ với mọi $t \ge 0$.

> [!prp] (Tính không nhớ và đặc trưng của phân phối mũ)
> 1. Nếu $T \sim \text{Exp}(\lambda)$ thì với mọi $s, t \ge 0$: $\ \mathbb{P}(T > s + t \mid T > s) = \mathbb{P}(T > t)$.
> 
> 2. Ngược lại, nếu $T$ nhận giá trị trong $(0, \infty)$ và hàm đuôi $H(t) = \mathbb{P}(T > t)$ thỏa $H(s+t) = H(s)\,H(t)$ với mọi $s, t \ge 0$, thì $T \sim \text{Exp}(\lambda)$ với $\lambda = -\ln H(1)$.

> [!prf]
> **(1)** Biến cố $\{T > s + t\}$ là tập con của $\{T > s\}$, nên giao của chúng là $\{T > s+t\}$. Do đó
> 
> $$
> \mathbb{P}(T > s + t \mid T > s) = \frac{\mathbb{P}(T > s + t)}{\mathbb{P}(T > s)} = \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = \mathbb{P}(T > t).
> $$
> 
> **(2)** $H$ không tăng và liên tục phải. Quy nạp theo $n$ từ phương trình hàm cho $H(1) = H(\tfrac1n)^n$.
> 
> * **$H(1) > 0$:** nếu $H(1) = 0$ thì $H(\tfrac1n) = 0$ với mọi $n$, tức $\mathbb{P}(T > \tfrac1n) = 0$ với mọi $n$, suy ra $\mathbb{P}(T > 0) = 0$, mâu thuẫn với $T > 0$.
> 
> * **$H(1) < 1$:** nếu $H(1) = 1$ thì $H(m) = H(1)^m = 1$ với mọi $m \in \mathbb{N}$, nên $T = \infty$ hầu chắc chắn, mâu thuẫn với $T$ hữu hạn.
> 
> Đặt $\lambda = -\ln H(1) > 0$. Với số hữu tỉ $m/n > 0$: $H(m/n) = H(1/n)^m = H(1)^{m/n} = e^{-\lambda m/n}$. Với $t > 0$ bất kỳ, lấy dãy hữu tỉ $q_k \downarrow t$; do $H$ liên tục phải, $H(t) = \lim_k e^{-\lambda q_k} = e^{-\lambda t}$.

> [!lem] (Cực tiểu của các biến phân phối mũ)
> Cho $U \sim \text{Exp}(\lambda_1)$ và $V \sim \text{Exp}(\lambda_2)$ là hai biến ngẫu nhiên độc lập. Gọi $M = \min(U, V)$. Khi đó $M \sim \text{Exp}(\lambda_1 + \lambda_2)$ và $\mathbb{P}(U < V) = \frac{\lambda_1}{\lambda_1 + \lambda_2}$.

> [!prf]
> **Phần 1.** $M > s$ khi và chỉ khi $U > s$ và $V > s$. Do độc lập:
> 
> $$
> \mathbb{P}(M > s) = \mathbb{P}(U > s)\,\mathbb{P}(V > s) = e^{-\lambda_1 s}e^{-\lambda_2 s} = e^{-(\lambda_1 + \lambda_2)s},
> $$
> 
> là hàm đuôi của $\text{Exp}(\lambda_1 + \lambda_2)$.
> 
> **Phần 2.** Điều kiện theo $U$:
> 
> $$
> \mathbb{P}(U < V) = \mathbb{E}\big[\mathbb{P}(V > U \mid U)\big] = \int_0^\infty e^{-\lambda_2 u}\lambda_1e^{-\lambda_1 u}du = \lambda_1\Big[\frac{e^{-(\lambda_1+\lambda_2)u}}{-(\lambda_1+\lambda_2)}\Big]_0^\infty = \frac{\lambda_1}{\lambda_1 + \lambda_2}.
> $$

> [!prp] (Xấp xỉ phân phối mũ của phân phối hình học)
> Cho $(p_n)$ là dãy tham số tiệm cận cường độ $\lambda$ và $G_n \sim \text{Geom}(p_n)$. Khi đó:
> 
> 1. Với mọi $t \ge 0$: $\mathbb{P}(G_n/n > t) \to e^{-\lambda t}$; tức $G_n/n$ hội tụ theo phân phối về $\text{Exp}(\lambda)$.
> 
> 2. Với mọi $s, t \ge 0$: $\mathbb{P}\big(G_n/n > s + t \mid G_n/n > s\big) \to e^{-\lambda t}$; tính không nhớ của phân phối hình học hội tụ về tính không nhớ của phân phối mũ.

> [!prf]
> **(1)** Vì $G_n$ nguyên, $\{G_n/n > t\} = \{G_n > nt\} = \{G_n > m_n(t)\}$. Từ **Hàm khối, đuôi và moment của phân phối hình học**,
> 
> $$
> \mathbb{P}(G_n/n > t) = (1 - p_n)^{m_n(t)} = \mathbb{P}(X_n = 0), \qquad X_n \sim \text{Bin}(m_n(t), p_n).
> $$
> 
> Theo **Giới hạn của số lần thử trong một đoạn**, $m_n(t)p_n \to \lambda t$; áp dụng **Xấp xỉ Poisson của phân phối nhị thức** với $k = 0$ cho $\mathbb{P}(X_n = 0) \to e^{-\lambda t}$. Vậy $\mathbb{P}(G_n/n \le t) \to 1 - e^{-\lambda t}$ tại mọi $t \ge 0$ (cùng bằng $0$ với $t < 0$). Hàm phân phối giới hạn liên tục nên $G_n/n \xrightarrow{d} \text{Exp}(\lambda)$.
> 
> **(2)** Vì $\{G_n > m_n(s+t)\} \subset \{G_n > m_n(s)\}$, hàm đuôi hình học cho
> 
> $$
> \mathbb{P}\big(G_n/n > s+t \mid G_n/n > s\big) = \frac{q_n^{\lfloor n(s+t) \rfloor}}{q_n^{\lfloor ns \rfloor}} = (1-p_n)^{m_n(s,s+t)} = \mathbb{P}(X_n' = 0), \qquad X_n' \sim \text{Bin}\big(m_n(s,s+t), p_n\big).
> $$
> 
> Theo **Giới hạn của số lần thử trong một đoạn**, $m_n(s,s+t)p_n \to \lambda t$, và **Xấp xỉ Poisson của phân phối nhị thức** với $k=0$ cho giới hạn $e^{-\lambda t}$.

## II.3. Phân phối nhị thức âm và phân phối Gamma

> [!def] (Phân phối nhị thức âm)
> Cho $\xi_1, \xi_2, \dots$ là các biến $\text{Bernoulli}(p)$ độc lập, $p \in (0,1)$. Đặt $X(m) = \sum_{i=1}^m\xi_i$ ($X(0) = 0$) và với $k \ge 1$:
> 
> $$
> G_k = \min\{m \ge 1 : X(m) = k\}
> $$
> 
> (số phép thử cho đến lần thành công thứ $k$). Biến $G_k$ có **Phân phối nhị thức âm**, ký hiệu $G_k \sim \text{NegBin}(k, p)$. Đặt $\Gamma_1 = G_1$ và $\Gamma_i = G_i - G_{i-1}$ với $i \ge 2$.

> [!prp] (Khoảng giữa các lần thành công của dãy Bernoulli)
> 1. Nếu $\xi_i$ là các biến $\text{Bernoulli}(p)$ độc lập thì với mọi $k \ge 1$, $\Gamma_1, \dots, \Gamma_k$ độc lập và cùng phân phối $\text{Geom}(p)$.
> 
> 2. Ngược lại, nếu $\Gamma_1, \Gamma_2, \dots$ là các biến $\text{Geom}(p)$ độc lập, $G_k = \Gamma_1 + \dots + \Gamma_k$ và $\xi_i = \mathbb{1}\{i \in \{G_1, G_2, \dots\}\}$, thì $\xi_1, \xi_2, \dots$ là các biến $\text{Bernoulli}(p)$ độc lập.
> 
> Hệ quả: $G_k = \Gamma_1 + \dots + \Gamma_k$, $\ \mathbb{E}[G_k] = \dfrac{k}{p}$, $\ \text{Var}(G_k) = \dfrac{kq}{p^2}$ và
> 
> $$
> \mathbb{P}(G_k = m) = \binom{m-1}{k-1}p^k q^{m-k}, \qquad m \ge k.
> $$

> [!prf]
> **(1)** Cố định $(m_1, \dots, m_k) \in \{1, 2, \dots\}^k$, đặt $G_i = m_1 + \dots + m_i$ và $M = G_k$. Biến cố $\{\Gamma_i = m_i\ \forall i\}$ xảy ra khi và chỉ khi trong $M$ phép thử đầu, các phép thử có chỉ số trong $\{G_{i-1}+1, \dots, G_i - 1\}$ thất bại và phép thử $G_i$ thành công. Đây là một cấu hình xác định của $(\xi_1, \dots, \xi_M)$ với $k$ thành công và $M - k$ thất bại, nên
> 
> $$
> \mathbb{P}(\Gamma_i = m_i\ \forall i) = p^kq^{M-k} = \prod_{i=1}^k q^{m_i - 1}p.
> $$
> 
> Hàm khối đồng thời phân rã thành tích các hàm khối $\text{Geom}(p)$ và tổng của nó trên $\{1,2,\dots\}^k$ bằng $1$, nên $(\Gamma_1, \dots, \Gamma_k)$ hữu hạn hầu chắc chắn, các $\Gamma_i$ độc lập và cùng phân phối $\text{Geom}(p)$.
> 
> **(2)** Cố định $M$ và cấu hình $c = (c_1, \dots, c_M) \in \{0,1\}^M$ với $k$ thành công tại các vị trí $g_1 < \dots < g_k$; đặt $m_1 = g_1$, $m_i = g_i - g_{i-1}$. Khi đó $\{\xi = c\} = \{\Gamma_i = m_i,\ i \le k;\ \Gamma_{k+1} > M - g_k\}$, và do độc lập,
> 
> $$
> \mathbb{P}(\xi = c) = \prod_{i=1}^k q^{m_i - 1}p\cdot q^{M - g_k} = p^k q^{(g_k - k) + (M - g_k)} = p^kq^{M-k}.
> $$
> 
> Đây là xác suất của cấu hình $c$ khi $\xi_1, \dots, \xi_M$ độc lập $\text{Bernoulli}(p)$. Vậy $\xi_i$ là các biến Bernoulli độc lập.
> 
> **Hệ quả.** Theo khẳng định (1), với mọi $k \ge 1$, các biến $\Gamma_1, \dots, \Gamma_k$ độc lập và cùng phân phối $\text{Geom}(p)$.
> 
> * **Biểu diễn tổng, kỳ vọng và phương sai:** Theo định nghĩa, $G_k = \Gamma_1 + \dots + \Gamma_k$. Vì các $\Gamma_i$ độc lập và cùng phân phối $\text{Geom}(p)$, áp dụng **Hàm khối, đuôi và moment của phân phối hình học** cho:
> 
> $$
> \mathbb{E}[G_k] = \sum_{i=1}^k \mathbb{E}[\Gamma_i] = k \cdot \frac{1}{p} = \frac{k}{p}, \qquad \text{Var}(G_k) = \sum_{i=1}^k \text{Var}(\Gamma_i) = k \cdot \frac{q}{p^2} = \frac{kq}{p^2}.
> $$
> 
> * **Hàm khối xác suất:** Với $m \ge k$, biến cố $\{G_k = m\}$ xảy ra khi và chỉ khi trong $m - 1$ phép thử đầu có đúng $k - 1$ lần thành công và $\xi_m = 1$:
> 
> $$
> \mathbb{P}(G_k = m) = \binom{m-1}{k-1}p^{k-1}q^{m-k}\cdot p = \binom{m-1}{k-1}p^kq^{m-k}.
> $$

> [!prp] (Đồng nhất thức nhị thức - nhị thức âm)
> Với $k \ge 1$ và $m \in \mathbb{N}$: $\{X(m) \ge k\} = \{G_k \le m\}$. Do đó
> 
> $$
> \mathbb{P}(G_k \le m) = \sum_{j=k}^m\binom{m}{j}p^jq^{m-j}, \qquad \mathbb{P}(G_k > m) = \mathbb{P}(X(m) \le k-1).
> $$

> [!prf]
> Dãy $X(0), X(1), \dots$ không giảm và mỗi bước tăng $0$ hoặc $1$. Nếu $X(m) \ge k$ thì dãy đạt giá trị $k$ tại một chỉ số $\le m$, tức $G_k \le m$. Ngược lại nếu $G_k \le m$ thì $X(m) \ge X(G_k) = k$. Vì $X(m) \sim \text{Bin}(m, p)$, hai công thức còn lại suy ra từ **Hàm khối xác suất của phân phối nhị thức** và lấy phần bù.

> [!def] (Phân phối Gamma)
> Biến ngẫu nhiên liên tục $S$ có **Phân phối Gamma** với tham số hình dạng $n \in \mathbb{Z}^+$ và tham số tỷ lệ $\lambda > 0$, ký hiệu $S \sim \text{Gamma}(n, \lambda)$, nếu nó có hàm mật độ xác suất:
> 
> $$
> f_S(s) = \frac{\lambda^n}{(n-1)!} s^{n-1} e^{-\lambda s} \cdot \mathbb{1}_{\{s \ge 0\}}
> $$
> 
> Với $n = 1$, $\text{Gamma}(1, \lambda) = \text{Exp}(\lambda)$.

> [!lem] (Tích phân Gamma)
> Với $\mu > 0$ và $k \in \mathbb{N}$: $\displaystyle \int_0^\infty s^k e^{-\mu s}\, ds = \frac{k!}{\mu^{k+1}}$.

> [!prf]
> Đặt $I_k$ là tích phân trên. Với $k = 0$: $I_0 = \frac{1}{\mu}$. Với $k \ge 1$, tích phân từng phần ($u = s^k$, $dv = e^{-\mu s} ds$):
> 
> $$
> I_k = \Big[-\frac{s^k e^{-\mu s}}{\mu}\Big]_0^\infty + \frac{k}{\mu}\int_0^\infty s^{k-1} e^{-\mu s} ds = \frac{k}{\mu} I_{k-1},
> $$
> 
> vì số hạng biên bằng $0$ tại cả hai đầu. Quy nạp: $I_k = \frac{k}{\mu}\cdot\frac{(k-1)!}{\mu^k} = \frac{k!}{\mu^{k+1}}$.
> 
> Với $\mu = \lambda$, $k = n-1$: $\int_0^\infty f_S(s)\,ds = \frac{\lambda^n}{(n-1)!}\cdot\frac{(n-1)!}{\lambda^n} = 1$, nên $f_S$ là hàm mật độ hợp lệ.

> [!prp] (Moment của phân phối Gamma)
> Nếu $S \sim \text{Gamma}(n, \lambda)$ thì $\mathbb{E}[S] = \dfrac{n}{\lambda}$ và $\text{Var}(S) = \dfrac{n}{\lambda^2}$.

> [!prf]
> Từ **Tích phân Gamma**:
> 
> $$
> \mathbb{E}[S] = \frac{\lambda^n}{(n-1)!}\int_0^\infty s^n e^{-\lambda s}ds = \frac{\lambda^n}{(n-1)!}\cdot\frac{n!}{\lambda^{n+1}} = \frac{n}{\lambda},\qquad \mathbb{E}[S^2] = \frac{\lambda^n}{(n-1)!}\cdot\frac{(n+1)!}{\lambda^{n+2}} = \frac{n(n+1)}{\lambda^2}.
> $$
> 
> Suy ra $\text{Var}(S) = \frac{n(n+1)}{\lambda^2} - \frac{n^2}{\lambda^2} = \frac{n}{\lambda^2}$.

> [!lem] (Đuôi của phân phối Gamma)
> Nếu $S \sim \text{Gamma}(k, \lambda)$ thì với mọi $t \ge 0$:
> 
> $$
> \mathbb{P}(S > t) = \sum_{j=0}^{k-1}e^{-\lambda t}\frac{(\lambda t)^j}{j!}.
> $$

> [!prf]
> Đặt $r_j(t) = e^{-\lambda t}\frac{(\lambda t)^j}{j!}$ và $R(t) = \sum_{j=0}^{k-1}r_j(t)$. Theo quy tắc đạo hàm của tích, $r_0' = -\lambda r_0$ và $r_j' = -\lambda r_j + \lambda r_{j-1}$ với $j \ge 1$ (dùng $\frac{j}{j!} = \frac{1}{(j-1)!}$). Cộng theo $j$ thì các số hạng triệt tiêu từng cặp:
> 
> $$
> R'(t) = -\lambda\sum_{j=0}^{k-1}r_j(t) + \lambda\sum_{j=0}^{k-2}r_j(t) = -\lambda r_{k-1}(t) = -\frac{\lambda^k t^{k-1}e^{-\lambda t}}{(k-1)!} = -f_S(t).
> $$
> 
> Vì $R(u) \to 0$ khi $u \to \infty$, theo Newton-Leibniz $\mathbb{P}(S > t) = \int_t^\infty f_S(u)\,du = -\int_t^\infty R'(u)\,du = R(t)$.

> [!lem] (Liên hệ giữa tổng phân phối Mũ và phân phối Gamma)
> Cho $\{T_1, \dots, T_n\}$ là các biến ngẫu nhiên độc lập và cùng phân phối $\text{Exp}(\lambda)$. Khi đó $S_n = \sum_{i=1}^n T_i \sim \text{Gamma}(n, \lambda)$.

> [!prf]
> Dùng hàm sinh moment (MGF). Với $u < \lambda$:
> 
> $$
> M_{T_i}(u) = \mathbb{E}[e^{u T_i}] = \int_0^\infty \lambda e^{-(\lambda - u)t} dt = \frac{\lambda}{\lambda - u}.
> $$
> 
> Do độc lập, $M_{S_n}(u) = \prod_{i=1}^n M_{T_i}(u) = \big(\frac{\lambda}{\lambda - u}\big)^n$. Mặt khác, **Tích phân Gamma** với $\mu = \lambda - u > 0$ cho MGF của $\text{Gamma}(n, \lambda)$:
> 
> $$
> \int_0^\infty e^{us}\frac{\lambda^n}{(n-1)!}s^{n-1}e^{-\lambda s}ds = \frac{\lambda^n}{(n-1)!}\cdot\frac{(n-1)!}{(\lambda-u)^n} = \Big(\frac{\lambda}{\lambda-u}\Big)^n.
> $$
> 
> Hai MGF trùng nhau trên khoảng $u < \lambda$ chứa lân cận của $0$. Theo định lý xác định duy nhất phân phối qua MGF, $S_n \sim \text{Gamma}(n, \lambda)$.

> [!prp] (Xấp xỉ phân phối Gamma của phân phối nhị thức âm)
> Cho $(p_n)$ là dãy tham số tiệm cận cường độ $\lambda$ và $G_k^{(n)} \sim \text{NegBin}(k, p_n)$. Khi đó $G_k^{(n)}/n$ hội tụ theo phân phối về $\text{Gamma}(k, \lambda)$. Với $k = 1$, kết quả trùng với phần (1) của **Xấp xỉ phân phối mũ của phân phối hình học**.

> [!prf]
> Vì $G_k^{(n)}$ nguyên, $\{G_k^{(n)}/n \le t\} = \{G_k^{(n)} \le m_n(t)\}$. **Đồng nhất thức nhị thức - nhị thức âm** cho
> 
> $$
> \mathbb{P}\big(G_k^{(n)}/n \le t\big) = 1 - \sum_{j=0}^{k-1}\mathbb{P}(X_n = j), \qquad X_n \sim \text{Bin}\big(m_n(t), p_n\big).
> $$
> 
> Theo **Giới hạn của số lần thử trong một đoạn**, $m_n(t)p_n \to \lambda t$, nên **Xấp xỉ Poisson của phân phối nhị thức** cho $\mathbb{P}(X_n = j) \to e^{-\lambda t}\frac{(\lambda t)^j}{j!}$. Tổng có hữu hạn ($k$) số hạng, nên
> 
> $$
> \mathbb{P}\big(G_k^{(n)}/n \le t\big) \to 1 - \sum_{j=0}^{k-1}e^{-\lambda t}\frac{(\lambda t)^j}{j!} = \mathbb{P}\big(\text{Gamma}(k, \lambda) \le t\big),
> $$
> 
> trong đó đẳng thức cuối là **Đuôi của phân phối Gamma**. Hàm phân phối giới hạn liên tục, nên có hội tụ theo phân phối.

## II.4. Cấu trúc liên kết của ba cặp phân phối

> [!obs] (Hai cơ chế liên kết giữa sáu phân phối nền tảng)
> Sáu họ phân phối trong mục II.1–II.3 có thể được tổng kết qua hai cơ chế góc nhìn:
> 
> 1. **Giới hạn từ rời rạc sang liên tục khi $n \to \infty$ ($p_n \to 0$, $np_n \to \lambda$):**
>    * **Số lần thành công trong $\lfloor nt \rfloor$ phép thử:** $\text{Bin}(\lfloor nt \rfloor, p_n) \xrightarrow{d} \text{Poisson}(\lambda t)$ (**Xấp xỉ Poisson của phân phối nhị thức**).
>    * **Số phép thử đến lần thành công đầu tiên (đổi thang $1/n$):** $G_1^{(n)}/n \xrightarrow{d} \text{Exp}(\lambda)$ với $G_1^{(n)} \sim \text{Geom}(p_n)$ (**Xấp xỉ phân phối mũ của phân phối hình học**).
>    * **Số phép thử đến lần thành công thứ $k$ (đổi thang $1/n$):** $G_k^{(n)}/n \xrightarrow{d} \text{Gamma}(k, \lambda)$ với $G_k^{(n)} \sim \text{NegBin}(k, p_n)$ (**Xấp xỉ phân phối Gamma của phân phối nhị thức âm**).
> 
> 2. **Quan hệ giữa biến đếm và biến chỉ số lần thành công trên cùng miền:**
>    * **Miền rời rạc:** $G_k = \sum_{i=1}^k \Gamma_i$ với $\Gamma_i \overset{\text{i.i.d.}}{\sim} \text{Geom}(p)$ (**Khoảng giữa các lần thành công của dãy Bernoulli**), và $\{X(m) \ge k\} = \{G_k \le m\}$ (**Đồng nhất thức nhị thức - nhị thức âm**).
>    * **Miền liên tục:** $S_k = \sum_{i=1}^k T_i \sim \text{Gamma}(k, \lambda)$ với $T_i \overset{\text{i.i.d.}}{\sim} \text{Exp}(\lambda)$ (**Liên hệ giữa tổng phân phối Mũ và phân phối Gamma**), và $\mathbb{P}(S_k > t) = \sum_{j=0}^{k-1} e^{-\lambda t}\frac{(\lambda t)^j}{j!}$ (**Đuôi của phân phối Gamma**).
> 
> 3. **Bảo toàn tính chất đặc trưng qua giới hạn:**
>    * **Tính không nhớ** ở cặp **Hình học – Mũ**: $\mathbb{P}(G > m+j \mid G > m) = \mathbb{P}(G > j)$ hội tụ về $\mathbb{P}(T > s+t \mid T > s) = \mathbb{P}(T > t)$ (**Tính không nhớ và đặc trưng của phân phối hình học**, **Tính không nhớ và đặc trưng của phân phối mũ**).
>    * **Tính tích chập (cộng tính của tổng độc lập)** ở hai cặp còn lại:
>      * **Nhị thức – Poisson** (cộng theo số phép thử / độ dài): $\text{Bin}(m_1, p) * \text{Bin}(m_2, p) = \text{Bin}(m_1 + m_2, p)$ và $\text{Poisson}(\alpha) * \text{Poisson}(\beta) = \text{Poisson}(\alpha + \beta)$ (**Tổng của các biến Poisson độc lập**).
>      * **Nhị thức âm – Gamma** (cộng theo bậc $k$): $\text{NegBin}(k_1, p) * \text{NegBin}(k_2, p) = \text{NegBin}(k_1 + k_2, p)$ và $\text{Gamma}(n_1, \lambda) * \text{Gamma}(n_2, \lambda) = \text{Gamma}(n_1 + n_2, \lambda)$ (hệ quả trực tiếp từ biểu diễn tổng $G_k = \sum_{i=1}^k \Gamma_i$ và $S_n = \sum_{i=1}^n T_i$).

# III. Quá trình đếm

> [!def] (Quá trình đếm)
> Một quá trình ngẫu nhiên $\{N(t), t \ge 0\}$ được gọi là **Quá trình đếm** nếu trạng thái $N(t)$ biểu diễn tổng số sự kiện đã xảy ra trong hệ thống tính từ gốc thời gian $0$ cho đến thời điểm $t$.

> [!rem] (Đặc tính giải tích của quỹ đạo - Càdlàg)
> Quỹ đạo $t \mapsto N(t)$ của một **Quá trình đếm** thỏa các tính chất sau:
> 
> 1. $N(t) \in \mathbb{N} = \{0, 1, 2, \dots\}$ với mọi $t \ge 0$; nói riêng $N(t) < \infty$ (quá trình không bùng nổ).
> 
> 2. Với mọi $s < t$: $N(s) \le N(t)$.
> 
> 3. Với mọi $s < t$, $N(t) - N(s)$ bằng số sự kiện xảy ra trong khoảng nửa mở $(s, t]$.
> 
> 4. Quỹ đạo là hàm bậc thang (có hữu hạn bước nhảy trên mọi đoạn hữu hạn), liên tục phải ($N(t) = N(t^+)$) và có giới hạn trái tại mọi điểm. Khi một sự kiện xảy ra đúng tại mốc $t$, $N(t)$ đã bao gồm sự kiện đó.
> 
> 5. Đặt $S_n = \inf\{t \ge 0 : N(t) \ge n\}$ (với $\inf \emptyset = \infty$) là thời điểm xảy ra sự kiện thứ $n$, và $S_0 = 0$. Vì $N$ không giảm và liên tục phải nên tập $\{t : N(t) \ge n\}$ có dạng $[S_n, \infty)$. Do đó, trên từng quỹ đạo,
> 
> $$
> N(t) \ge n \iff S_n \le t, \qquad N(t) = n \iff S_n \le t < S_{n+1}.
> $$
> 
> Đồng nhất thức này là bản liên tục của **Đồng nhất thức nhị thức - nhị thức âm**.

> [!def] (Số gia độc lập)
> Một **Quá trình đếm** $\{N(t), t \ge 0\}$ được gọi là có **Số gia độc lập** nếu với mọi họ hữu hạn các mốc $0 \le t_0 < t_1 < \dots < t_n$, các biến ngẫu nhiên
> 
> $$
> N(t_1) - N(t_0),\ N(t_2) - N(t_1),\ \dots,\ N(t_n) - N(t_{n-1})
> $$
> 
> độc lập với nhau.

> [!def] (Số gia dừng)
> Một **Quá trình đếm** $\{N(t), t \ge 0\}$ được gọi là có **Số gia dừng** nếu với mọi $t > s \ge 0$, biến ngẫu nhiên $N(t) - N(s)$ có cùng phân phối với $N(t-s) - N(0)$.

> [!obs] (Tính độc lập và dừng của số gia với hàm đuôi)
> Trên quá trình đếm có $N(0) = 0$, **Số gia độc lập** và **Số gia dừng**, biến cố không có sự kiện nào $\{N(t) = 0\}$ liên hệ trực tiếp với hàm đuôi của thời điểm sự kiện đầu tiên qua $\{S_1 > t\} = \{N(t) = 0\}$ (từ **Đặc tính giải tích của quỹ đạo - Càdlàg**, mục 5).
> 
> Khi chia đoạn $(0, s+t]$ thành hai khoảng rời nhau $(0, s]$ và $(s, s+t]$, ta có
> 
> $$
> \{S_1 > s + t\} = \{N(s + t) = 0\} = \{N(s) = 0\} \cap \big\{N(s + t) - N(s) = 0\big\}.
> $$
> 
> Nhờ **Số gia độc lập**, xác suất giao của hai biến cố trên hai khoảng rời nhau tách thành tích:
> 
> $$
> \mathbb{P}(S_1 > s + t) = \mathbb{P}\big(N(s) = 0\big)\,\mathbb{P}\big(N(s + t) - N(s) = 0\big).
> $$
> 
> Nhờ **Số gia dừng** và $N(0) = 0$, phân phối của gia số trên $(s, s+t]$ chỉ phụ thuộc độ dài $t$, nên $\mathbb{P}\big(N(s + t) - N(s) = 0\big) = \mathbb{P}\big(N(t) = 0\big) = \mathbb{P}(S_1 > t)$. Đặt $H(t) = \mathbb{P}(S_1 > t)$, ta thu được quy luật nhân cho hàm đuôi:
> 
> $$
> H(s + t) = H(s)H(t), \qquad \forall s, t \ge 0.
> $$

> [!rem] (Chưa đủ điều kiện xác định phân phối của $N(t)$ ở mức quá trình đếm tổng quát)
> **Số gia độc lập** và **Số gia dừng** mới ràng buộc sự phân rã/tích chập của gia số trên các khoảng rời nhau, chưa khóa được phân phối của $N(t)$ vì chưa kiểm soát bước nhảy của quỹ đạo.
> 
> Việc này chỉ hoàn tất khi có giới hạn lưới rời rạc ($p_n \to 0,\ np_n \to \lambda$) ở mục IV gợi ra $\text{Poisson}(\lambda t)$, và được chốt ở mục V qua hai điều kiện tiệm cận $\mathbb{P}(N(h)=1) = \lambda h + o(h)$, $\mathbb{P}(N(h)\ge 2) = o(h)$ hoặc định lý kiến tạo từ dãy khoảng cách độc lập $\text{Exp}(\lambda)$.

> [!def] (Tính đơn của quá trình đếm - Simple Counting Process)
> Một quá trình đếm $\{N(t), t \ge 0\}$ được gọi là có **Tính đơn** nếu với xác suất $1$ mọi bước nhảy của quỹ đạo đều bằng $1$, tức $\Delta N(t) = N(t) - N(t^-) \in \{0, 1\}$ với mọi $t \ge 0$. Một bước nhảy $\ge 2$ tại thời điểm $\tau$ nghĩa là $S_i = S_{i+1} = \tau$ với một $i$ nào đó, nên tính đơn tương đương với $\mathbb{P}(S_i < S_{i+1}\ \forall i \ge 1) = 1$.

> [!def] (Phân phối hữu hạn chiều và hội tụ hữu hạn chiều)
> Cho các quá trình đếm $X = \{X(t), t \ge 0\}$ và $Y = \{Y(t), t \ge 0\}$. Với $0 \le t_1 < \dots < t_k$, phân phối của véc-tơ $\big(X(t_1), \dots, X(t_k)\big)$ được gọi là một **Phân phối hữu hạn chiều** của $X$. Hai quá trình có **cùng phân phối hữu hạn chiều** nếu mọi phân phối hữu hạn chiều tương ứng trùng nhau. Dãy quá trình $X_n$ **hội tụ hữu hạn chiều** về $X$, ký hiệu $X_n \xrightarrow{\text{fdd}} X$, nếu với mọi $k$ và mọi $0 \le t_1 < \dots < t_k$:
> 
> $$
> \big(X_n(t_1), \dots, X_n(t_k)\big) \xrightarrow{d} \big(X(t_1), \dots, X(t_k)\big).
> $$

> [!lem] (Luật của quá trình đếm được xác định bởi phân phối hữu hạn chiều)
> Cho $N$ và $N'$ là hai quá trình đếm có cùng phân phối hữu hạn chiều. Gọi $\mathcal{C}$ là $\sigma$-đại số sinh bởi các ánh xạ tọa độ $N \mapsto N(t)$, $t \ge 0$. Khi đó:
> 
> 1. $\mathbb{P}(N \in A) = \mathbb{P}(N' \in A)$ với mọi $A \in \mathcal{C}$;
> 
> 2. các thời điểm sự kiện $S_n$ và các đại lượng $N(S_n)$ là hàm đo được theo $\mathcal{C}$ của quỹ đạo, nên $\big(N, (S_n)_{n}\big)$ và $\big(N', (S_n')_{n}\big)$ có cùng luật.
> 
> Kết luận tương tự đúng cho cặp quá trình đếm $(N_1, N_2)$ với tọa độ $\big(N_1(t), N_2(t)\big)$.

> [!prf]
> **(1)** Họ các tập trụ $\{N(t_1) \in B_1, \dots, N(t_k) \in B_k\}$ đóng kín với phép giao và sinh ra $\mathcal{C}$. Luật của $N$ và của $N'$ là hai độ đo xác suất trùng nhau trên họ này (giả thiết), nên theo định lý duy nhất của độ đo ($\pi$-$\lambda$ của Dynkin) chúng trùng nhau trên $\mathcal{C}$.
> 
> **(2)** Vì $N$ không giảm và liên tục phải, $\{t : N(t) \ge n\} = [S_n, \infty)$, nên $S_n = \inf\{q \in \mathbb{Q}_{\ge 0} : N(q) \ge n\}$ là hàm của đếm được tọa độ. Với thời điểm ngẫu nhiên đo được $S$, đặt $a_m = \lceil mS \rceil / m \downarrow S$. Do liên tục phải,
> 
> $$
> N(S) = \lim_{m \to \infty} N(a_m) = \lim_{m \to \infty}\sum_{j \ge 0} N\big(\tfrac jm\big)\,\mathbb{1}_{\{a_m = j/m\}},
> $$
> 
> là giới hạn của các hàm đo được. Hai quá trình có cùng luật trên $\mathcal{C}$ nên các hàm này có cùng luật.

> [!prp] (Luật hữu hạn chiều của quá trình có số gia độc lập và dừng)
> Cho $N$ là quá trình đếm có $N(0) = 0$, **Số gia độc lập** và **Số gia dừng**; gọi $\mu_t$ là phân phối của $N(t)$ ($\mu_0 = \delta_0$). Khi đó:
> 
> 1. Với $0 = t_0 < t_1 < \dots < t_k$, các gia số $N(t_j) - N(t_{j-1})$ độc lập và $N(t_j) - N(t_{j-1}) \sim \mu_{t_j - t_{j-1}}$. Do đó luật của $N$ được xác định hoàn toàn bởi họ $\{\mu_t, t > 0\}$;
> 
> 2. $\mu_{t+s} = \mu_t * \mu_s$ (tích chập) với mọi $s, t \ge 0$.

> [!prf]
> **(1)** Tính độc lập là định nghĩa số gia độc lập. Theo số gia dừng và $N(0) = 0$, $N(t_j) - N(t_{j-1}) \overset{d}{=} N(t_j - t_{j-1}) - N(0) = N(t_j - t_{j-1}) \sim \mu_{t_j - t_{j-1}}$. Véc-tơ $\big(N(t_1), \dots, N(t_k)\big)$ là các tổng dồn của các gia số độc lập này, nên phân phối hữu hạn chiều của $N$ chỉ phụ thuộc $\{\mu_t\}$. Theo bổ đề trên, luật của $N$ cũng vậy.
> 
> **(2)** $N(t+s) = N(s) + \big(N(t+s) - N(s)\big)$, hai số hạng độc lập (số gia trên $(0,s]$ và $(s, t+s]$), với luật lần lượt là $\mu_s$ và $\mu_t$ (số gia dừng). Phân phối của tổng hai biến độc lập là tích chập $\mu_s * \mu_t$.

> [!obs] (Ý tưởng xây dựng quá trình đếm theo thời gian liên tục)
> Mệnh đề trên quy việc mô tả một quá trình đếm có $N(0) = 0$, số gia độc lập và dừng về việc chọn họ phân phối $\{\mu_t\}$ trên $\mathbb{N}$ thỏa $\mu_{t+s} = \mu_t * \mu_s$. Mục II đã có hai họ thỏa tính chất này:
> 
> * **Nhị thức**, chỉ số $m \in \mathbb{N}$ rời rạc: $\text{Bin}(m, p) * \text{Bin}(m', p) = \text{Bin}(m+m', p)$, vì ghép $m$ và $m'$ phép thử Bernoulli độc lập được $m + m'$ phép thử;
> 
> * **Poisson**, chỉ số $t \ge 0$ liên tục: $\text{Poisson}(\lambda t) * \text{Poisson}(\lambda s) = \text{Poisson}(\lambda(t+s))$ (**Tổng của các biến Poisson độc lập**).
> 
> Hai họ liên hệ bởi giới hạn $\text{Bin}(\lfloor nt \rfloor, p_n) \to \text{Poisson}(\lambda t)$ (**Xấp xỉ Poisson của phân phối nhị thức**). Lộ trình của các mục sau:
> 
> 1. **Mục IV:** đặt các phép thử Bernoulli lên lưới thời gian, được mô hình đếm có $N(0) = 0$, gia số độc lập, gia số gần dừng, rồi tìm giới hạn các phân phối hữu hạn chiều khi lưới mịn dần.
> 
> 2. **Mục V.1:** lấy luật giới hạn làm định nghĩa quá trình Poisson, đối chiếu với hệ tiên đề tiệm cận.
> 
> 3. **Mục V.2:** dựng trực tiếp quá trình từ các khoảng giữa hai sự kiện độc lập $\text{Exp}(\lambda)$. Bước này cần thiết vì hội tụ hữu hạn chiều chưa cho biết một quá trình đếm giới hạn có tồn tại, và chưa mô tả quỹ đạo của nó.

# IV. Quá trình Bernoulli rời rạc hóa và giới hạn

## IV.1. Lưới thời gian và quá trình Bernoulli

> [!def] (Lưới thời gian)
> Với $n \in \mathbb{N}^+$, **Lưới thời gian** bước $\frac1n$ là tập các điểm $\frac in$, $i \in \mathbb{N}$. Lưới chia $(0, \infty)$ thành các **ô** $C_i^{(n)} = \big(\frac{i-1}{n}, \frac in\big]$, $i \ge 1$, mỗi ô có độ dài $h = \frac1n$ (độ mịn của lưới). Ô $C_i^{(n)}$ được tính vào khoảng $(s,t]$ khi điểm cuối $\frac in$ thuộc $(s,t]$, tức $ns < i \le nt$. Số ô như vậy là $m_n(s,t) = \lfloor nt \rfloor - \lfloor ns \rfloor$ (đã định nghĩa ở **Dãy tham số tiệm cận**).

> [!def] (Quá trình Bernoulli)
> Cho $p \in (0,1)$. Dãy $\xi_1, \xi_2, \dots$ độc lập $\text{Bernoulli}(p)$ cùng quá trình đếm thời gian rời rạc $X(m) = \sum_{i=1}^m \xi_i$ ($X(0) = 0$) được gọi là **Quá trình Bernoulli**; $\xi_i = 1$ nghĩa là phép thử $i$ thành công. Các đại lượng $G_k$ và $\Gamma_k$ ở mục II.3 là chỉ số của lần thành công thứ $k$ và khoảng cách giữa các lần thành công liên tiếp của quá trình này.

> [!def] (Quá trình Bernoulli rời rạc hóa)
> Cho $\lambda > 0$ và $(p_n)$ là **Dãy tham số tiệm cận** cường độ $\lambda$ (ví dụ $p_n = \frac\lambda n$ với $n > \lambda$), $q_n = 1 - p_n$. Với mỗi $n$, gọi $X^{(n)}$ là **Quá trình Bernoulli** tham số $p_n$ (dãy $\xi_i^{(n)}$ độc lập $\text{Bernoulli}(p_n)$) và gán phép thử $i$ cho ô $C_i^{(n)}$: $\xi_i^{(n)} = 1$ nghĩa là ô $C_i^{(n)}$ chứa một sự kiện. **Quá trình Bernoulli rời rạc hóa** là quá trình đếm trong thời gian liên tục
> 
> $$
> N_n(t) = X^{(n)}(\lfloor nt \rfloor) = \sum_{i=1}^{\lfloor nt \rfloor}\xi_i^{(n)} = \#\big\{\text{ô } C_i^{(n)} \text{ chứa sự kiện},\ \tfrac in \le t\big\}, \qquad t \ge 0.
> $$
> 
> $N_n$ không giảm, nhận giá trị nguyên, liên tục phải và chỉ nhảy tại các điểm $\frac in$ với bước nhảy $\xi_i^{(n)} \in \{0,1\}$, nên $N_n$ là quá trình đếm có tính đơn. Gọi $G_k^{(n)}$ là chỉ số ô chứa sự kiện thứ $k$ và $\Gamma_i^{(n)} = G_i^{(n)} - G_{i-1}^{(n)}$ ($G_0^{(n)} = 0$). **Đồng nhất thức nhị thức - nhị thức âm** cho $\{N_n(t) \ge k\} = \{G_k^{(n)} \le \lfloor nt \rfloor\} = \{G_k^{(n)}/n \le t\}$. Vậy $S_k^{(n)} := G_k^{(n)}/n$ là thời điểm sự kiện thứ $k$ của $N_n$, và $N_n$ thỏa cùng đồng nhất thức đếm - chờ như quá trình đếm tổng quát (**Đặc tính giải tích của quỹ đạo - Càdlàg**, mục 5).

> [!obs] (Ý tưởng của lưới thời gian và mục tiêu của mục IV)
> * **Ý tưởng.** Thay vì ghi nhận thời điểm chính xác của từng sự kiện trên $(0,t]$, ta chỉ ghi nhận ô nào của lưới chứa sự kiện. Khi $n$ tăng, các ô nhỏ dần và thông tin chi tiết dần.
> 
> * **Mô hình.** Mỗi ô độc lập chứa sự kiện với cùng xác suất $p_n$ và chứa tối đa một sự kiện. Điều kiện $np_n \to \lambda$ giữ số sự kiện kỳ vọng trên một đơn vị thời gian ở mức $\mathbb{E}[N_n(1)] = np_n \to \lambda$.
> 
> * **Ba điều kiện cấu trúc của mục III trên lưới:**
>   1. **Số gia độc lập:** Các ô trên lưới độc lập nhau, nên gia số trên các khoảng rời nhau cũng độc lập; ở giới hạn $n \to \infty$ cho ra các gia số Poisson độc lập.
>   2. **Số gia dừng:** Mọi ô có cùng xác suất $p_n$, nên gia số trên $(s,t]$ tuân theo phân phối $\operatorname{Bin}(m_n(s,t), p_n)$ với $|m_n(s,t) - n(t-s)| < 1$; ở giới hạn $n \to \infty$, luật phân phối của gia số chỉ phụ thuộc vào độ dài khoảng $t - s$.
>   3. **Tính đơn:** Mỗi ô chứa tối đa một sự kiện; ở giới hạn $n \to \infty$ đảm bảo không có hai sự kiện xảy ra đồng thời.
> 
> * **Mục tiêu.** Mục IV.2 tìm giới hạn hữu hạn chiều của $N_n$, của khoảng cách và thời điểm sự kiện. Mục IV.3 nêu các đại lượng liên quan trên lưới (điều kiện theo tổng, nhãn, hai dãy). Luật giới hạn tìm được là ứng viên cho quá trình Poisson, và mục V xác nhận, đối chiếu tiên đề, rồi dựng trực tiếp.

## IV.2. Giới hạn của quá trình đếm và của các thời điểm sự kiện

> [!prp] (Giới hạn của các gia số)
> Với mọi $k \ge 1$, mọi mốc $0 = t_0 < t_1 < \dots < t_k$, đặt $\Delta_j = t_j - t_{j-1}$ và $X_j^{(n)} = N_n(t_j) - N_n(t_{j-1})$. Khi đó:
> 
> 1. Với mỗi $n$, các gia số $X_1^{(n)}, \dots, X_k^{(n)}$ độc lập, với $X_j^{(n)} \sim \text{Bin}\big(m_n(t_{j-1},t_j), p_n\big)$.
> 
> 2. Với mọi $(a_1, \dots, a_k) \in \mathbb{N}^k$:
> 
> $$
> \lim_{n\to\infty}\mathbb{P}\big(X_j^{(n)} = a_j\ \forall j = 1, \dots, k\big) = \prod_{j=1}^k e^{-\lambda\Delta_j}\frac{(\lambda\Delta_j)^{a_j}}{a_j!}.
> $$
> 
> Do đó $\big(X_1^{(n)}, \dots, X_k^{(n)}\big)$ hội tụ theo phân phối về véc-tơ các biến $\text{Poisson}(\lambda\Delta_j)$ độc lập, và $\big(N_n(t_1), \dots, N_n(t_k)\big)$ hội tụ theo phân phối về $\big(N(t_1), \dots, N(t_k)\big)$ với $N(0) = 0$ và các gia số $N(t_j) - N(t_{j-1}) \sim \text{Poisson}(\lambda\Delta_j)$ độc lập.

> [!prf]
> **Bước 1: Độc lập và luật của từng gia số.** $X_j^{(n)} = \sum_{i = \lfloor nt_{j-1}\rfloor + 1}^{\lfloor nt_j \rfloor}\xi_i^{(n)}$ là tổng của $m_n(t_{j-1},t_j)$ biến Bernoulli độc lập, nên $X_j^{(n)} \sim \text{Bin}\big(m_n(t_{j-1},t_j), p_n\big)$. Các khoảng $(t_{j-1}, t_j]$ rời nhau nên các khối chỉ số ô rời nhau, suy ra $X_1^{(n)}, \dots, X_k^{(n)}$ độc lập và hàm khối đồng thời bằng tích các hàm khối nhị thức.
> 
> **Bước 2: Điều kiện của xấp xỉ Poisson.** **Giới hạn của số lần thử trong một đoạn** cho $m_n(t_{j-1},t_j)\,p_n \to \lambda\Delta_j$, và $p_n \to 0$ theo định nghĩa dãy tham số tiệm cận.
> 
> **Bước 3: Qua giới hạn.** **Xấp xỉ Poisson của phân phối nhị thức** với $m_n = m_n(t_{j-1},t_j)$ và $\alpha = \lambda\Delta_j$ cho $\mathbb{P}\big(X_j^{(n)} = a_j\big) \to e^{-\lambda\Delta_j}\frac{(\lambda\Delta_j)^{a_j}}{a_j!}$. Tích hữu hạn $k$ dãy hội tụ hội tụ về tích các giới hạn, cho khẳng định 2.
> 
> **Bước 4: Hội tụ theo phân phối.** Giới hạn ở khẳng định 2 là hàm khối xác suất trên $\mathbb{N}^k$ (tích các hàm khối Poisson). **Bổ đề Scheffé - dạng xác suất** với $E = \mathbb{N}^k$ cho véc-tơ gia số hội tụ theo phân phối. Ánh xạ cộng dồn $(x_1, \dots, x_k) \mapsto (x_1, x_1 + x_2, \dots, x_1 + \dots + x_k)$ liên tục trên $\mathbb{N}^k$ (tôpô rời rạc) và biến véc-tơ gia số thành $\big(N_n(t_1), \dots, N_n(t_k)\big)$, nên $\big(N_n(t_j)\big)_j$ hội tụ theo phân phối về $\big(N(t_j)\big)_j$ với $N(0) = 0$ và các gia số $N(t_j) - N(t_{j-1}) \sim \text{Poisson}(\lambda\Delta_j)$ độc lập.

> [!prp] (Giới hạn của thời gian giữa hai sự kiện)
> Với mọi $k \ge 1$, các biến $\Gamma_1^{(n)}, \dots, \Gamma_k^{(n)}$ độc lập và cùng phân phối $\text{Geom}(p_n)$, và
> 
> $$
> \Big(\frac{\Gamma_1^{(n)}}{n}, \dots, \frac{\Gamma_k^{(n)}}{n}\Big) \xrightarrow{d} (T_1, \dots, T_k), \qquad T_i \text{ độc lập, cùng phân phối } \text{Exp}(\lambda).
> $$

> [!prf]
> Tính độc lập và phân phối $\text{Geom}(p_n)$ của $\Gamma_i^{(n)}$ là **Khoảng giữa các lần thành công của dãy Bernoulli**. Với $t_1, \dots, t_k \ge 0$ và tập chỉ số $I \subset \{1, \dots, k\}$, do độc lập và hàm đuôi trong **Hàm khối, đuôi và moment của phân phối hình học**:
> 
> $$
> \mathbb{P}\Big(\frac{\Gamma_i^{(n)}}{n} > t_i\ \forall i \in I\Big) = \prod_{i \in I}\mathbb{P}\big(\Gamma_i^{(n)} > \lfloor nt_i \rfloor\big) = \prod_{i \in I}q_n^{\lfloor nt_i \rfloor} \to \prod_{i \in I}e^{-\lambda t_i},
> $$
> 
> trong đó từng thừa số hội tụ theo **Xấp xỉ phân phối mũ của phân phối hình học**. Hàm phân phối đồng thời là tổng đan dấu hữu hạn của các xác suất dạng trên:
> 
> $$
> \mathbb{P}\Big(\frac{\Gamma_i^{(n)}}{n} \le t_i\ \forall i\Big) = \sum_{I \subset \{1..k\}}(-1)^{|I|}\mathbb{P}\Big(\frac{\Gamma_i^{(n)}}{n} > t_i\ \forall i \in I\Big) \to \prod_{i=1}^k\big(1 - e^{-\lambda t_i}\big),
> $$
> 
> là hàm phân phối đồng thời của $k$ biến $\text{Exp}(\lambda)$ độc lập. Hàm này liên tục nên có hội tụ theo phân phối.

> [!prp] (Giới hạn của thời điểm sự kiện thứ $k$)
> Với mọi $k \ge 1$, đặt $S_j^{(n)} = G_j^{(n)}/n$ ($1 \le j \le k$). Cho $T_1, \dots, T_k$ là các biến ngẫu nhiên độc lập, cùng phân phối $\text{Exp}(\lambda)$ và đặt $S_j = \sum_{i=1}^j T_i$. Khi đó:
> 
> 1. $\big(S_1^{(n)}, \dots, S_k^{(n)}\big) \xrightarrow{d} (S_1, \dots, S_k)$;
> 
> 2. Với từng $k \ge 1$, $S_k^{(n)} \xrightarrow{d} S_k \sim \text{Gamma}(k, \lambda)$.

> [!prf]
> **(1)** Theo **Khoảng giữa các lần thành công của dãy Bernoulli**, $G_j^{(n)} = \sum_{i=1}^j \Gamma_i^{(n)}$, nên
> 
> $$
> \big(S_1^{(n)}, \dots, S_k^{(n)}\big) = \Big(\frac{\Gamma_1^{(n)}}{n},\ \frac{\Gamma_1^{(n)}}{n} + \frac{\Gamma_2^{(n)}}{n},\ \dots,\ \sum_{i=1}^k \frac{\Gamma_i^{(n)}}{n}\Big).
> $$
> 
> Ánh xạ cộng dồn $\Phi(x_1, \dots, x_k) = (x_1, x_1 + x_2, \dots, x_1 + \dots + x_k)$ liên tục trên $\mathbb{R}^k$. Kết hợp **Giới hạn của thời gian giữa hai sự kiện** với định lý ánh xạ liên tục, ta được $\big(S_1^{(n)}, \dots, S_k^{(n)}\big) \xrightarrow{d} (S_1, \dots, S_k)$.
> 
> **(2)** Phân phối giới hạn $S_k \sim \text{Gamma}(k, \lambda)$ suy ra từ **Liên hệ giữa tổng phân phối Mũ và phân phối Gamma**, đồng thời trùng khớp trực tiếp với **Xấp xỉ phân phối Gamma của phân phối nhị thức âm** áp dụng cho $G_k^{(n)} \sim \text{NegBin}(k, p_n)$.

> [!lem] (Xác suất có từ hai sự kiện trong một ô Poisson)
> Với $p \ge 0$: $\ \mathbb{P}\big(\text{Poisson}(p) \ge 2\big) \le \dfrac{p^2}{2}$.

> [!prf]
> Dùng $(j+2)! \ge 2\cdot j!$:
> 
> $$
> \mathbb{P}\big(\text{Poisson}(p) \ge 2\big) = e^{-p}\sum_{k \ge 2}\frac{p^k}{k!} = e^{-p}p^2\sum_{j \ge 0}\frac{p^j}{(j+2)!} \le \frac{p^2}{2}e^{-p}\sum_{j \ge 0}\frac{p^j}{j!} = \frac{p^2}{2}.
> $$

> [!rem] (Liên hệ với các tiên đề tiệm cận)
> Trên lưới, xác suất ô chứa đúng một sự kiện là $p_n \approx \lambda h$ và xác suất ô chứa từ hai sự kiện bằng $0$. Hai tiên đề $\mathbb{P}(N(h) = 1) = \lambda h + o(h)$ và $\mathbb{P}(N(h) \ge 2) = o(h)$ của **Định nghĩa quá trình Poisson qua tiệm cận** là dạng giới hạn $h \to 0^+$ của hai tính chất này. Nếu thay mỗi ô bằng một biến $\text{Poisson}(p_n)$ (cho phép nhiều sự kiện trong một ô), **Xác suất có từ hai sự kiện trong một ô Poisson** cho kỳ vọng số ô chứa từ hai sự kiện trên đoạn có $m_n$ ô không quá $\frac{m_np_n^2}{2} \to 0$. Vì vậy quy ước "mỗi ô tối đa một sự kiện" không làm đổi giới hạn.

## IV.3. Các đại lượng liên quan trên lưới

> [!def] (Phân phối lấy mẫu không hoàn lại - Phân phối siêu bội)
> Một hộp có $M$ quả cầu, trong đó $m$ quả đỏ ($0 \le m \le M$). Rút ngẫu nhiên đều $r$ quả không hoàn lại ($0 \le r \le M$) và gọi $J$ là số quả đỏ rút được. Mọi tập con $r$ quả đều có cùng xác suất $\binom{M}{r}^{-1}$, và số tập con chứa đúng $j$ quả đỏ là $\binom{m}{j}\binom{M-m}{r-j}$, nên
> 
> $$
> \mathbb{P}(J = j) = \frac{\binom{m}{j}\binom{M-m}{r-j}}{\binom{M}{r}}.
> $$
> 
> Phân phối này được gọi là **Phân phối lấy mẫu không hoàn lại** (tên khác: phân phối siêu bội). Nếu rút có hoàn lại thì $J \sim \text{Bin}\big(r, \tfrac{m}{M}\big)$.

> [!prp] (Phân phối có điều kiện theo tổng số thành công trên lưới)
> Cho $\xi_1, \xi_2, \dots$ là các biến $\text{Bernoulli}(p)$ độc lập, $X(m) = \sum_{i \le m}\xi_i$ và $0 \le m \le M$, $0 \le j \le r \le M$. Khi đó:
> 
> 1. Có điều kiện $X(M) = r$, tập vị trí thành công là tập con $r$ phần tử của $\{1, \dots, M\}$ phân phối đều: mỗi tập có xác suất $\binom{M}{r}^{-1}$.
> 
> 2. $\displaystyle \mathbb{P}\big(X(m) = j \mid X(M) = r\big) = \frac{\binom{m}{j}\binom{M-m}{r-j}}{\binom{M}{r}}$, tức số thành công nằm trong $m$ ô đầu có phân phối lấy mẫu không hoàn lại (hộp $M$ ô, $m$ ô đầu là "quả đỏ", rút $r$ vị trí thành công).
> 
> 3. Với $r$ cố định, $m_n = \lfloor ns \rfloor$, $M_n = \lfloor nt \rfloor$, $0 < s < t$, khi $n \to \infty$ biểu thức ở khẳng định 2 hội tụ về $\binom{r}{j}\big(\frac st\big)^j\big(1 - \frac st\big)^{r-j}$, tức $\text{Bin}\big(r, \frac st\big)$.

> [!prf]
> **(1)** Mỗi cấu hình $(\xi_1, \dots, \xi_M)$ có đúng $r$ thành công xảy ra với xác suất $p^rq^{M-r}$, không phụ thuộc vị trí. Có $\binom{M}{r}$ cấu hình như vậy và $\mathbb{P}(X(M) = r) = \binom{M}{r}p^rq^{M-r}$, nên xác suất có điều kiện của mỗi cấu hình là $\binom{M}{r}^{-1}$.
> 
> **(2)** Số cấu hình có $j$ thành công trong $m$ ô đầu và $r - j$ thành công trong $M - m$ ô sau là $\binom{m}{j}\binom{M-m}{r-j}$. Nhân với xác suất $\binom{M}{r}^{-1}$ của mỗi cấu hình.
> 
> **(3)** Đặt $[x]_a = x(x-1)\cdots(x-a+1)$, nên $\binom{x}{a} = \frac{[x]_a}{a!}$. Khi đó
> 
> $$
> \frac{\binom{m}{j}\binom{M-m}{r-j}}{\binom{M}{r}} = \binom{r}{j}\frac{[m]_j\,[M-m]_{r-j}}{[M]_r}.
> $$
> 
> Vì $m_n/n \to s$, $M_n/n \to t$, $(M_n - m_n)/n \to t - s$ và mỗi $[x_n]_a/n^a$ là tích hữu hạn của $a$ thừa số $(x_n - i)/n$ cùng hội tụ về $\lim x_n/n$, ta có $[m_n]_j/n^j \to s^j$, $[M_n - m_n]_{r-j}/n^{r-j} \to (t-s)^{r-j}$, $[M_n]_r/n^r \to t^r$. Do đó biểu thức $\to \binom{r}{j}\frac{s^j(t-s)^{r-j}}{t^r} = \binom{r}{j}\big(\frac st\big)^j\big(1 - \frac st\big)^{r-j}$.

> [!prp] (Hiệp phương sai của hai loại nhãn thành công trên lưới)
> Trên lưới, mỗi ô độc lập có sự kiện với xác suất $p_n$; mỗi sự kiện được gán độc lập nhãn $1$ với xác suất $p \in (0,1)$ và nhãn $2$ với xác suất $1 - p$. Gọi $X_1, X_2$ là số ô mang nhãn $1$, nhãn $2$ trong $m$ ô. Khi đó
> 
> $$
> \text{Cov}(X_1, X_2) = -m\,p_n^2\,p(1-p) < 0.
> $$
> 
> Do đó $X_1, X_2$ không độc lập với mọi $m$ hữu hạn. Nếu $m_np_n \to \alpha$ và $p_n \to 0$ thì $\text{Cov}(X_1, X_2) = -(m_np_n)\,p_n\,p(1-p) \to 0$.

> [!prf]
> Gọi $\zeta_i = \mathbb{1}\{\text{ô } i \text{ mang nhãn } 1\}$ và $\eta_i = \mathbb{1}\{\text{ô } i \text{ mang nhãn } 2\}$, nên $\mathbb{E}[\zeta_i] = p_np$, $\mathbb{E}[\eta_i] = p_n(1-p)$, $X_1 = \sum_i\zeta_i$, $X_2 = \sum_i\eta_i$. Khai triển $\text{Cov}(X_1, X_2) = \sum_{i,j}\text{Cov}(\zeta_i, \eta_j)$. Với $i \ne j$, các ô độc lập nên $\text{Cov}(\zeta_i, \eta_j) = 0$. Với $i = j$, một ô không thể mang cả hai nhãn nên $\zeta_i\eta_i = 0$ và
> 
> $$
> \text{Cov}(\zeta_i, \eta_i) = 0 - p_np\cdot p_n(1-p) = -p_n^2\,p(1-p).
> $$
> 
> Cộng $m$ số hạng $i = j$ cho kết quả. Biến độc lập có hiệp phương sai bằng $0$, nên hiệp phương sai khác $0$ kéo theo không độc lập.

> [!prp] (Cực tiểu và thứ tự xuất hiện đầu tiên của hai dãy thành công trên lưới)
> Cho hai quá trình Bernoulli độc lập trên cùng lưới, với xác suất mỗi ô $p_n^{(i)} = \frac{\lambda_i}{n}$ ($i = 1, 2$). Gọi $U_n \sim \text{Geom}(p_n^{(1)})$ và $V_n \sim \text{Geom}(p_n^{(2)})$ là chỉ số ô chứa sự kiện đầu tiên của từng dãy; khi đó $\min(U_n, V_n)$ là chỉ số ô đầu tiên chứa sự kiện của ít nhất một dãy. Ta có:
> 
> 1. $\min(U_n, V_n) \sim \text{Geom}\big(p_n^{(1)} + p_n^{(2)} - p_n^{(1)}p_n^{(2)}\big)$ và $\min(U_n, V_n)/n \xrightarrow{d} \text{Exp}(\lambda_1 + \lambda_2)$;
> 
> 2. $\mathbb{P}(U_n < V_n) \to \dfrac{\lambda_1}{\lambda_1 + \lambda_2}$.

> [!prf]
> **(1)** Phân phối của $\min(U_n, V_n)$ là kết quả của **Cực tiểu của các biến hình học**, với $p_*^{(n)} = p_n^{(1)} + p_n^{(2)} - p_n^{(1)}p_n^{(2)}$. Ta có $p_*^{(n)} \to 0$ và $np_*^{(n)} = \lambda_1 + \lambda_2 - \frac{\lambda_1\lambda_2}{n} \to \lambda_1 + \lambda_2$, nên $(p_*^{(n)})$ là dãy tham số tiệm cận cường độ $\lambda_1 + \lambda_2$. **Xấp xỉ phân phối mũ của phân phối hình học** cho $\min(U_n, V_n)/n \xrightarrow{d} \text{Exp}(\lambda_1 + \lambda_2)$, trùng với **Cực tiểu của các biến phân phối mũ**.
> 
> **(2)** **Cực tiểu của các biến hình học** cho $\mathbb{P}(U_n < V_n) = \frac{p_n^{(1)}q_n^{(2)}}{p_*^{(n)}}$. Nhân tử số và mẫu số với $n$: $\frac{\lambda_1(1 - \lambda_2/n)}{\lambda_1 + \lambda_2 - \lambda_1\lambda_2/n} \to \frac{\lambda_1}{\lambda_1 + \lambda_2}$.

> [!obs] (Hiệu ứng của lưới hữu hạn biến mất khi $n \to \infty$)
> * **Điều kiện theo tổng:** ở lưới hữu hạn, các thành công nằm ở các ô phân biệt nên phân phối có điều kiện là siêu bội; khi $n \to \infty$ nó hội tụ về $\text{Bin}(r, s/t)$.
> 
> * **Hai nhãn:** một ô không thể mang cả hai nhãn nên $\text{Cov}(X_1, X_2) = -m\,p_n^2\,p(1-p) < 0$; hiệp phương sai này $\to 0$ khi $m_np_n \to \alpha$ và $p_n \to 0$.
> 
> * **Hai dãy độc lập:** số ô kỳ vọng mà cả hai dãy cùng có sự kiện trên $(0,t]$ là $m_n(t)\,p_n^{(1)}p_n^{(2)} \approx \frac{t\lambda_1\lambda_2}{n} \to 0$.

# V. Quá trình Poisson

## V.1. Hai hệ tiên đề, hội tụ từ Bernoulli và các tính chất cơ bản

> [!def] (Định nghĩa quá trình Poisson qua phân phối)
> Một **Quá trình đếm** $\{N(t), t \ge 0\}$ là một **Quá trình Poisson** với tốc độ $\lambda > 0$ nếu nó thỏa mãn đồng thời 3 tiên đề:
> 
> 1. $N(0) = 0$ hầu chắc chắn.
> 
> 2. Có **Số gia độc lập** và **Số gia dừng**.
> 
> 3. Với mọi $s, t \ge 0$, $N(t+s) - N(s) \sim \text{Poisson}(\lambda t)$:
> 
> $$
> \mathbb{P}(N(t+s) - N(s) = n) = e^{-\lambda t} \frac{(\lambda t)^n}{n!}, \quad \forall n \in \mathbb{N}
> $$

> [!rem] (Tính dư thừa của tiên đề số gia dừng)
> Tiên đề 3 đã kéo theo số gia dừng, vì luật của $N(t+s) - N(s)$ chỉ phụ thuộc $t$. Số gia dừng vẫn được liệt kê trong tiên đề 2 để song song với định nghĩa qua tiệm cận bên dưới, nơi nó không dư thừa.

> [!def] (Định nghĩa quá trình Poisson qua tiệm cận)
> Một **Quá trình đếm** $\{N(t), t \ge 0\}$ là một **Quá trình Poisson** với tốc độ $\lambda > 0$ nếu nó thỏa mãn đồng thời 4 tiên đề:
> 
> 1. $N(0) = 0$.
> 
> 2. Có **Số gia độc lập** và **Số gia dừng**.
> 
> 3. $\mathbb{P}(N(h) = 1) = \lambda h + o(h)$.
> 
> 4. $\mathbb{P}(N(h) \ge 2) = o(h)$.

> [!obs] (Chặn xác suất đa sự kiện)
> Nếu $\{C_k\}$ là dãy hệ số thuộc $[0,1]$ thì
> 
> $$
> \sum_{k=2}^n C_k \cdot \mathbb{P}(N(h) = k) \le \sum_{k=2}^\infty \mathbb{P}(N(h)=k) = \mathbb{P}(N(h) \ge 2) = o(h).
> $$
> 
> Bất đẳng thức đầu dùng $C_k \ge 0$ (giữ chiều) và $C_k \le 1$ (thay bằng $1$). Chặn này không phụ thuộc vào các $C_k$, nên khi $C_k = \mathbb{P}(N(t) = n-k)$ nó đều theo $t$.

> [!prp] (Sự tương đương của hai hệ tiên đề Poisson)
> Hai hệ tiên đề **Định nghĩa quá trình Poisson qua phân phối** và **Định nghĩa quá trình Poisson qua tiệm cận** là tương đương.

> [!prf]
> Hai hệ chung tiên đề $N(0)=0$, số gia độc lập và số gia dừng, nên chỉ cần chứng minh điều kiện phân phối tương đương với cặp điều kiện tiệm cận. Đặt $\mathbb{P}_n(t) = \mathbb{P}(N(t) = n)$. Do số gia dừng, $\mathbb{P}(N(t+s) - N(s) = n) = \mathbb{P}_n(t)$.
> 
> **Phần 1: Chiều thuận.** Nếu $\mathbb{P}_n(t) = e^{-\lambda t} \frac{(\lambda t)^n}{n!}$ thì $N(h) \sim \text{Poisson}(\lambda h)$. **Khai triển Taylor cho xác suất Poisson** cho $\mathbb{P}(N(h) = 1) = \lambda h + o(h)$ và $\mathbb{P}(N(h) \ge 2) = o(h)$.
> 
> **Phần 2: Chiều đảo.** Giả sử $\mathbb{P}_1(h) = \lambda h + o(h)$ và $\mathbb{P}_{\ge 2}(h) = \mathbb{P}(N(h) \ge 2) = o(h)$. Đặt $\varphi(h) = \mathbb{P}(N(h) \ge 1) = \mathbb{P}_1(h) + \mathbb{P}_{\ge 2}(h) = \lambda h + o(h)$, suy ra $\mathbb{P}_0(h) = 1 - \varphi(h)$. Quy ước $\mathbb{P}_{-1} \equiv 0$.
> 
> *Bước 0: Công thức bước nhảy.* Phân hoạch theo số sự kiện trong $[0, t]$ ($n \ge 0$):
> 
> $$
> \{N(t+h) = n\} = \bigsqcup_{k=0}^n \{N(t) = n-k,\ N(t+h) - N(t) = k\}.
> $$
> 
> Do số gia độc lập và dừng, mỗi biến cố có xác suất $\mathbb{P}_{n-k}(t)\,\mathbb{P}_k(h)$. Tách $k = 0$, $k = 1$ và nhóm $k \ge 2$:
> 
> $$
> \mathbb{P}_n(t+h) = \mathbb{P}_n(t)\,(1 - \varphi(h)) + \mathbb{P}_{n-1}(t)\,\mathbb{P}_1(h) + \rho_n(t,h), \qquad \rho_n(t,h) = \sum_{k=2}^n \mathbb{P}_{n-k}(t)\,\mathbb{P}_k(h).
> $$
> 
> **Chặn xác suất đa sự kiện** với $C_k = \mathbb{P}_{n-k}(t) \in [0,1]$ cho $0 \le \rho_n(t,h) \le \mathbb{P}_{\ge 2}(h) = o(h)$, không phụ thuộc $t$.
> 
> *Bước 1: $\mathbb{P}_n$ liên tục.* Từ Bước 0:
> 
> $$
> \mathbb{P}_n(t+h) - \mathbb{P}_n(t) = \underbrace{-\mathbb{P}_n(t)\,\varphi(h)}_{\in [-\varphi(h),\,0]} + \underbrace{\mathbb{P}_{n-1}(t)\,\mathbb{P}_1(h) + \rho_n(t,h)}_{\in [0,\ \mathbb{P}_1(h) + \mathbb{P}_{\ge 2}(h)] = [0,\ \varphi(h)]}.
> $$
> 
> Một số hạng thuộc $[-\varphi(h), 0]$ và một số hạng thuộc $[0, \varphi(h)]$, nên $|\mathbb{P}_n(t+h) - \mathbb{P}_n(t)| \le \varphi(h) \to 0$ khi $h \to 0^+$, đều theo $t$. Vậy $\mathbb{P}_n$ liên tục trên $[0, \infty)$.
> 
> *Bước 2: Phương trình vi phân.*
> 
> * **Đạo hàm phải.** Chia Bước 0 cho $h$ và cho $h \to 0^+$, dùng $\varphi(h)/h \to \lambda$, $\mathbb{P}_1(h)/h \to \lambda$, $\rho_n/h \to 0$:
> 
> $$
> \frac{\mathbb{P}_n(t+h) - \mathbb{P}_n(t)}{h} = -\mathbb{P}_n(t)\frac{\varphi(h)}{h} + \mathbb{P}_{n-1}(t)\frac{\mathbb{P}_1(h)}{h} + \frac{\rho_n(t,h)}{h} \longrightarrow -\lambda \mathbb{P}_n(t) + \lambda \mathbb{P}_{n-1}(t).
> $$
> 
> * **Đạo hàm trái** ($t > 0$, $0 < h < t$). Áp dụng Bước 0 tại điểm $t - h$:
> 
> $$
> \frac{\mathbb{P}_n(t) - \mathbb{P}_n(t-h)}{h} = -\mathbb{P}_n(t-h)\frac{\varphi(h)}{h} + \mathbb{P}_{n-1}(t-h)\frac{\mathbb{P}_1(h)}{h} + \frac{\rho_n(t-h,h)}{h}.
> $$
> 
> Nhờ Bước 1, $\mathbb{P}_n(t-h) \to \mathbb{P}_n(t)$ và $\mathbb{P}_{n-1}(t-h) \to \mathbb{P}_{n-1}(t)$, nên giới hạn bằng $-\lambda\mathbb{P}_n(t) + \lambda\mathbb{P}_{n-1}(t)$.
> 
> Hai đạo hàm một phía trùng nhau, nên $\mathbb{P}_n$ khả vi và $\mathbb{P}_n'(t) = -\lambda \mathbb{P}_n(t) + \lambda \mathbb{P}_{n-1}(t)$ với $n \ge 0$.
> 
> *Bước 3: Giải bằng thừa số tích phân và quy nạp.* Nhân hai vế với $e^{\lambda t}$:
> 
> $$
> \frac{d}{dt}\Big[e^{\lambda t}\mathbb{P}_n(t)\Big] = e^{\lambda t}\big(\mathbb{P}_n'(t) + \lambda \mathbb{P}_n(t)\big) = \lambda e^{\lambda t}\mathbb{P}_{n-1}(t).
> $$
> 
> * $n = 0$: đạo hàm bằng $0$ nên $e^{\lambda t}\mathbb{P}_0(t)$ là hằng số, bằng $\mathbb{P}_0(0) = 1$. Vậy $\mathbb{P}_0(t) = e^{-\lambda t}$.
> 
> * $n \ge 1$: giả sử $\mathbb{P}_{n-1}(t) = e^{-\lambda t}\frac{(\lambda t)^{n-1}}{(n-1)!}$. Khi đó $\frac{d}{dt}\big[e^{\lambda t}\mathbb{P}_n(t)\big] = \frac{\lambda^n t^{n-1}}{(n-1)!}$ là hàm liên tục, nên áp dụng được Newton-Leibniz. Với $\mathbb{P}_n(0) = 0$:
> 
> $$
> e^{\lambda t}\mathbb{P}_n(t) = \int_0^t \frac{\lambda^n u^{n-1}}{(n-1)!}du = \frac{(\lambda t)^n}{n!} \implies \mathbb{P}_n(t) = e^{-\lambda t}\frac{(\lambda t)^n}{n!}.
> $$

> [!prp] (Hội tụ hữu hạn chiều của quá trình Bernoulli rời rạc hóa về quá trình Poisson)
> Cho $\{N_n(t), t \ge 0\}$ là **Quá trình Bernoulli rời rạc hóa** với cường độ $\lambda > 0$ và $\{N(t), t \ge 0\}$ là **Quá trình Poisson** với tốc độ $\lambda$. Khi đó với mọi $k \ge 1$ và mọi mốc $0 = t_0 < t_1 < \dots < t_k$:
> 
> $$
> \big(N_n(t_1), \dots, N_n(t_k)\big) \xrightarrow[n \to \infty]{d} \big(N(t_1), \dots, N(t_k)\big).
> $$

> [!prf]
> Theo **Giới hạn của các gia số** (mục IV.1), $\big(N_n(t_1), \dots, N_n(t_k)\big)$ hội tụ theo phân phối về véc-tơ $\big(\tilde{N}(t_1), \dots, \tilde{N}(t_k)\big)$ với $\tilde{N}(0) = 0$ và các gia số $\tilde{N}(t_j) - \tilde{N}(t_{j-1}) \sim \text{Poisson}(\lambda(t_j - t_{j-1}))$ độc lập. Theo **Định nghĩa quá trình Poisson qua phân phối**, các gia số $N(t_j) - N(t_{j-1})$ của quá trình Poisson $N$ cũng độc lập và cùng phân phối $\text{Poisson}(\lambda(t_j - t_{j-1}))$ với $N(0) = 0$. Do đó $\big(\tilde{N}(t_1), \dots, \tilde{N}(t_k)\big) \overset{d}{=} \big(N(t_1), \dots, N(t_k)\big)$, suy ra điều phải chứng minh.

> [!prp] (Kỳ vọng và phương sai của quá trình Poisson)
> Nếu $\{N(t)\}$ là quá trình Poisson tốc độ $\lambda$ thì $\mathbb{E}[N(t)] = \text{Var}(N(t)) = \lambda t$ với mọi $t \ge 0$.

> [!prf]
> Với $s = 0$ và $N(0) = 0$, **Định nghĩa quá trình Poisson qua phân phối** cho $N(t) \sim \text{Poisson}(\lambda t)$. Lấy $\alpha = \lambda t$ trong **Kỳ vọng và phương sai của phân phối Poisson**.

> [!lem] (Tính đơn của quá trình Poisson)
> Quá trình Poisson có tính đơn: với xác suất $1$, quỹ đạo chỉ có các bước nhảy bằng $1$.

> [!prf]
> Cố định $t > 0$ và $m \in \mathbb{N}^+$. Chia $(0, t]$ thành $m$ đoạn bằng nhau $J_j = \big(\tfrac{(j-1)t}{m}, \tfrac{jt}{m}\big]$. Nếu quỹ đạo có bước nhảy $\ge 2$ tại $\tau \in (0, t]$ thì với đoạn $J_j \ni \tau$: $N(J_j) \ge N(\tau) - N(\tau^-) \ge 2$. Vậy
> 
> $$
> \mathbb{P}(\exists\ \text{bước nhảy} \ge 2\ \text{trong}\ (0,t]) \le \sum_{j=1}^m \mathbb{P}\big(N(J_j) \ge 2\big) = m\,\mathbb{P}\big(N(\tfrac tm) \ge 2\big) = t\cdot\frac{\mathbb{P}(N(h) \ge 2)}{h}\Big|_{h = t/m}.
> $$
> 
> Theo **Khai triển Taylor cho xác suất Poisson**, vế phải $\to 0$ khi $m \to \infty$. Vế trái không phụ thuộc $m$ nên bằng $0$. Lấy hợp theo $t = 1, 2, 3, \dots$ ta được khẳng định.

## V.2. Cấu trúc thời gian, đối ngẫu quỹ đạo và định lý kiến tạo

> [!def] (Thời gian giữa hai sự kiện và thời gian chờ đợi)
> Đối với một quá trình Poisson $\{N(t), t \ge 0\}$, gọi $S_n$ là thời điểm xảy ra sự kiện thứ $n$ ($S_0 = 0$). **Thời gian giữa hai sự kiện** (interarrival times) là $T_n = S_n - S_{n-1}$ với $n \ge 1$, và **Thời gian chờ đợi** (waiting time) đến sự kiện thứ $n$ là $S_n = T_1 + \dots + T_n$ (tổng dãy co).

> [!lem] (Đồng nhất thức đếm - chờ ở mức xác suất)
> Với mọi $t \ge 0$ và $n \ge 0$:
> 
> 1. $\mathbb{P}(N(t) = n) = \mathbb{P}(S_n \le t) - \mathbb{P}(S_{n+1} \le t)$;
> 
> 2. $\mathbb{P}(S_n > t) = \mathbb{P}(N(t) \le n-1)$ với $n \ge 1$.

> [!prf]
> Từ **Đặc tính giải tích của quỹ đạo - Càdlàg** (mục 5), $\{N(t) \ge n\} = \{S_n \le t\}$ trên từng quỹ đạo.
> 
> **(1)** $\{N(t) = n\} = \{N(t) \ge n\} \setminus \{N(t) \ge n+1\} = \{S_n \le t\} \setminus \{S_{n+1} \le t\}$. Vì $S_n \le S_{n+1}$ nên $\{S_{n+1} \le t\} \subset \{S_n \le t\}$, và xác suất của hiệu hai tập lồng nhau bằng hiệu hai xác suất.
> 
> **(2)** Lấy phần bù của $\{S_n \le t\} = \{N(t) \ge n\}$.

> [!lem] (Mật độ đồng thời của các thời điểm sự kiện)
> Với quá trình Poisson tốc độ $\lambda$ và mọi $n \ge 1$, vector $(S_1, \dots, S_n)$ có hàm mật độ
> 
> $$
> f(s_1, \dots, s_n) = \lambda^n e^{-\lambda s_n}\,\mathbb{1}_{\{0 < s_1 < \dots < s_n\}}.
> $$

> [!prf]
> Đặt $\Delta = \{0 < s_1 < \dots < s_n\}$.
> 
> **Bước 1: Biểu diễn biến cố qua gia số.** Xét hộp tách rời $B = \prod_{i=1}^n (a_i, b_i]$ với $0 < a_1 < b_1 < a_2 < b_2 < \dots < a_n < b_n$, đặt $\ell_i = b_i - a_i$. Theo **Đặc tính giải tích của quỹ đạo - Càdlàg** (mục 5), $S_i \in (a_i, b_i] \iff N(a_i) \le i - 1$ và $N(b_i) \ge i$. Ta khẳng định
> 
> $$
> \{S_i \in (a_i, b_i]\ \forall i\} = \Big\{N(a_1) = 0;\ N(b_i) - N(a_i) = 1,\ N(a_{i+1}) - N(b_i) = 0\ (1 \le i \le n-1);\ N(b_n) - N(a_n) \ge 1\Big\}.
> $$
> 
> * ($\Rightarrow$) $N(a_1) \le 0$ nên $N(a_1) = 0$. Với $i < n$: $N(a_{i+1}) \le i$ và, do $b_i < a_{i+1}$, $N(a_{i+1}) \ge N(b_i) \ge i$; suy ra $N(b_i) = N(a_{i+1}) = i$. Vì $N(a_i) \le i - 1$ và $N(a_i) = N(b_{i-1}) = i - 1$ (với $i \ge 2$; còn $N(a_1) = 0$), ta được $N(b_i) - N(a_i) = 1$. Cuối cùng $N(b_n) \ge n$ và $N(a_n) = n-1$ cho $N(b_n) - N(a_n) \ge 1$.
> 
> * ($\Leftarrow$) Cộng dồn các gia số được $N(a_i) = i - 1$, $N(b_i) = i$ với $i < n$, và $N(b_n) \ge n$. Các điều kiện $N(a_i) \le i-1$, $N(b_i) \ge i$ đều thỏa.
> 
> **Bước 2: Tính xác suất.** Các khoảng $(0, a_1]$, $(a_i, b_i]$, $(b_i, a_{i+1}]$, $(a_n, b_n]$ rời nhau, nên các gia số tương ứng độc lập. Từ định nghĩa phân phối: $\mathbb{P}(N(I) = 1) = \lambda |I| e^{-\lambda |I|}$, $\mathbb{P}(N(I) = 0) = e^{-\lambda |I|}$, $\mathbb{P}(N(I) \ge 1) = 1 - e^{-\lambda |I|}$. Vậy
> 
> $$
> \mathbb{P}(S \in B) = e^{-\lambda a_1}\prod_{i<n}\big(\lambda \ell_i e^{-\lambda \ell_i}\big)\prod_{i<n}e^{-\lambda(a_{i+1} - b_i)}\cdot\big(1 - e^{-\lambda \ell_n}\big).
> $$
> 
> Tổng các số mũ (không kể thừa số cuối) là $a_1 + \sum_{i<n}(b_i - a_i) + \sum_{i<n}(a_{i+1} - b_i) = a_1 + \sum_{i<n}(a_{i+1} - a_i) = a_n$. Do đó
> 
> $$
> \mathbb{P}(S \in B) = \lambda^{n-1}\prod_{i<n}\ell_i\cdot e^{-\lambda a_n}\big(1 - e^{-\lambda \ell_n}\big) = \lambda^{n-1}\prod_{i<n}\ell_i\cdot\big(e^{-\lambda a_n} - e^{-\lambda b_n}\big).
> $$
> 
> Mặt khác, trên $B$ ta có $\mathbb{1}_\Delta = 1$ và
> 
> $$
> \int_B f = \prod_{i<n}\ell_i \cdot \int_{a_n}^{b_n}\lambda^n e^{-\lambda s}ds = \prod_{i<n}\ell_i\cdot\lambda^{n-1}\big(e^{-\lambda a_n} - e^{-\lambda b_n}\big).
> $$
> 
> Hai biểu thức bằng nhau: $\mathbb{P}(S \in B) = \int_B f$ cho mọi hộp tách rời $B$.
> 
> **Bước 3: Mở rộng sang mọi tập Borel.**
> 
> * $(S_1, \dots, S_n) \in \Delta$ hầu chắc chắn: $S_1 > 0$ vì $N(0) = 0$ và $N$ liên tục phải nên $N \equiv 0$ trên một khoảng $[0, \varepsilon)$; $S_i < S_{i+1}$ nhờ **Tính đơn của quá trình Poisson**; và $S_n < \infty$ vì, theo **Đồng nhất thức đếm - chờ ở mức xác suất**, $\mathbb{P}(S_n > t) = \mathbb{P}(N(t) \le n-1) = \sum_{k<n}e^{-\lambda t}\frac{(\lambda t)^k}{k!} \to 0$ khi $t \to \infty$.
> 
> * $\int_\Delta f = \int_0^\infty \lambda^n e^{-\lambda s}\,V_{n-1}(s)\,ds = \frac{\lambda^n}{(n-1)!}\int_0^\infty s^{n-1}e^{-\lambda s}ds = 1$, dùng **Thể tích simplex** và **Tích phân Gamma**.
> 
> Phân phối của $(S_1, \dots, S_n)$ và độ đo $f\,dx$ đều là độ đo xác suất trên $\Delta$, trùng nhau trên họ các hộp tách rời. Họ này đóng kín với phép giao ($\pi$-hệ), và mọi tập mở của $\Delta$ là hợp đếm được các hộp tách rời có đầu mút hữu tỉ, nên nó sinh ra $\sigma$-đại số Borel của $\Delta$. Theo định lý duy nhất của độ đo ($\pi$-$\lambda$ của Dynkin), hai độ đo trùng nhau trên mọi tập Borel.

> [!prp] (Phân phối của thời gian giữa hai sự kiện)
> Dãy $\{T_n, n = 1, 2, \dots\}$ trong một quá trình Poisson tốc độ $\lambda$ là dãy các biến ngẫu nhiên độc lập và cùng phân phối $\text{Exp}(\lambda)$.

> [!prf]
> Cố định $n \ge 1$. Xét phép đổi biến tuyến tính $\Phi: (s_1, \dots, s_n) \mapsto (t_1, \dots, t_n)$ với $t_1 = s_1$, $t_i = s_i - s_{i-1}$ ($i \ge 2$). Ma trận Jacobi của $\Phi$ là tam giác dưới với đường chéo bằng $1$, nên $|\det| = 1$. Ngược lại $s_n = t_1 + \dots + t_n$ và $\Phi(\Delta) = (0, \infty)^n$. Công thức đổi biến cho mật độ, áp dụng vào **Mật độ đồng thời của các thời điểm sự kiện**, cho $(T_1, \dots, T_n)$ mật độ
> 
> $$
> g(t_1, \dots, t_n) = \lambda^n e^{-\lambda(t_1 + \dots + t_n)} = \prod_{i=1}^n \lambda e^{-\lambda t_i}, \qquad t_i > 0.
> $$
> 
> Mật độ phân rã thành tích các mật độ $\text{Exp}(\lambda)$, nên $T_1, \dots, T_n$ độc lập và cùng phân phối $\text{Exp}(\lambda)$. Vì $n$ tùy ý, kết luận đúng cho cả dãy.

> [!prp] (Phân phối của thời gian chờ đợi)
> Đối với một quá trình Poisson tốc độ $\lambda$, $S_n \sim \text{Gamma}(n, \lambda)$.

> [!prf]
> Lấy tích phân mật độ đồng thời $f(s_1, \dots, s_n) = \lambda^n e^{-\lambda s_n}\mathbb{1}_{\Delta}$ theo $s_1, \dots, s_{n-1}$. Với $s_n = s$ cố định, miền lấy tích phân $\{0 < s_1 < \dots < s_{n-1} < s\}$ có thể tích $V_{n-1}(s) = \frac{s^{n-1}}{(n-1)!}$ (**Thể tích simplex**), còn hàm dưới dấu tích phân chỉ phụ thuộc $s$. Vậy với $s > 0$:
> 
> $$
> f_{S_n}(s) = \lambda^n e^{-\lambda s}\cdot\frac{s^{n-1}}{(n-1)!},
> $$
> 
> là mật độ của $\text{Gamma}(n, \lambda)$. Kết quả cũng suy ra từ **Phân phối của thời gian giữa hai sự kiện** kết hợp với **Liên hệ giữa tổng phân phối Mũ và phân phối Gamma**.

> [!prp] (Hội tụ của khoảng cách và thời điểm sự kiện rời rạc hóa về quá trình Poisson)
> Cho $\{N_n(t)\}$ là **Quá trình Bernoulli rời rạc hóa** cường độ $\lambda$ với khoảng cách ô $\Gamma_i^{(n)}$ và thời điểm sự kiện $S_k^{(n)} = G_k^{(n)}/n$, còn $\{N(t)\}$ là **Quá trình Poisson** tốc độ $\lambda$ với khoảng cách $T_i$ và thời điểm $S_k$. Khi đó với mọi $k \ge 1$:
> 
> $$
> \Big(\frac{\Gamma_1^{(n)}}{n}, \dots, \frac{\Gamma_k^{(n)}}{n}\Big) \xrightarrow[n \to \infty]{d} (T_1, \dots, T_k), \qquad \big(S_1^{(n)}, \dots, S_k^{(n)}\big) \xrightarrow[n \to \infty]{d} (S_1, \dots, S_k).
> $$

> [!prf]
> Hội tụ thứ nhất suy ra trực tiếp từ **Giới hạn của thời gian giữa hai sự kiện** (mục IV.1) kết hợp với **Phân phối của thời gian giữa hai sự kiện** (cho biết $(T_1, \dots, T_k)$ gồm $k$ biến $\text{Exp}(\lambda)$ độc lập). Áp dụng ánh xạ cộng dồn liên tục $(x_1, \dots, x_k) \mapsto (x_1, x_1 + x_2, \dots, x_1 + \dots + x_k)$ trên $\mathbb{R}^k$ và định lý ánh xạ liên tục, ta thu được $\big(S_1^{(n)}, \dots, S_k^{(n)}\big) \xrightarrow{d} (S_1, \dots, S_k)$.

> [!prp] (Đối ngẫu tích lũy trên cùng không gian mẫu)
> Cho $\{N(t), t \ge 0\}$ là quá trình Poisson tốc độ $\lambda > 0$ xác định trên không gian mẫu $\Omega$, với các thời điểm sự kiện $S_k = \inf\{t \ge 0 : N(t) \ge k\}$ ($k \ge 1$, quy ước $S_0 = 0$). Khi đó với mọi $k \ge 1$ và mọi $t \ge 0$:
> 
> 1. Trên từng quỹ đạo $\omega \in \Omega$: $\{S_k \le t\} = \{N(t) \ge k\}$ và $\{S_k > t\} = \{N(t) \le k - 1\}$ (riêng $k = 1$, $S_1 = T_1$ cho $\{T_1 > t\} = \{N(t) = 0\}$).
> 
> 2. Lấy xác suất trên cùng không gian mẫu $\Omega$, hàm đuôi của $S_k \sim \text{Gamma}(k, \lambda)$ bằng tổng tích lũy của $N(t) \sim \text{Poisson}(\lambda t)$:
> 
> $$
> \mathbb{P}(S_k > t) = \mathbb{P}(N(t) \le k - 1) = \sum_{j=0}^{k-1} e^{-\lambda t}\frac{(\lambda t)^j}{j!}.
> $$

> [!prf]
> **(1)** Đẳng thức $\{S_k \le t\} = \{N(t) \ge k\}$ là mục 5 của **Đặc tính giải tích của quỹ đạo - Càdlàg**; lấy phần bù hai vế và dùng $N(t) \in \mathbb{N}$ cho $\{S_k > t\} = \{N(t) \le k - 1\}$.
> 
> **(2)** Hai biến cố $\{S_k > t\}$ và $\{N(t) \le k - 1\}$ trùng nhau trên cùng không gian mẫu $\Omega$ nên có cùng xác suất. Dùng $N(t) \sim \text{Poisson}(\lambda t)$ (**Định nghĩa quá trình Poisson qua phân phối**) thu được tổng vế phải, trùng khớp với **Đuôi của phân phối Gamma** và là bản liên tục của **Đồng nhất thức nhị thức - nhị thức âm**.

> [!lem] (Quá trình kiến tạo không bùng nổ)
> Cho $\{T_n, n \ge 1\}$ là các biến ngẫu nhiên độc lập cùng phân phối $\text{Exp}(\lambda)$. Đặt $S_0 = 0$, $S_n = \sum_{i=1}^n T_i$ và $N(t) = \max\{n \ge 0 : S_n \le t\}$. Khi đó $\mathbb{P}(N(t) = \infty) = 0$ với mọi $t \ge 0$ (tương đương $\mathbb{P}(S_\infty = \infty) = 1$ với $S_\infty = \lim_n S_n$). Hơn nữa $N(t) \ge n \iff S_n \le t$ với mọi $n \ge 0$.

> [!prf]
> Với $n \ge 1$, bằng độc lập: $\mathbb{E}[e^{-S_n}] = \prod_{i=1}^n \mathbb{E}[e^{-T_i}] = \Big(\int_0^\infty \lambda e^{-\lambda x}e^{-x}dx\Big)^n = \Big(\frac{\lambda}{\lambda+1}\Big)^n$. Theo bất đẳng thức Markov cho $e^{-S_n}$:
> 
> $$
> \mathbb{P}(S_n \le t) = \mathbb{P}\big(e^{-S_n} \ge e^{-t}\big) \le e^{t}\,\mathbb{E}[e^{-S_n}] = e^{t}\Big(\frac{\lambda}{\lambda + 1}\Big)^n \xrightarrow[n \to \infty]{} 0.
> $$
> 
> Các biến cố $\{S_n \le t\}$ giảm theo $n$ và $\{N(t) = \infty\} = \bigcap_n\{S_n \le t\} = \{S_\infty \le t\}$, nên $\mathbb{P}(N(t) = \infty) = \lim_n \mathbb{P}(S_n \le t) = 0$.
> 
> Về đồng nhất thức: $N(t) \ge n \iff \exists m \ge n: S_m \le t \iff S_n \le t$, vì $S$ tăng (chiều $\Leftarrow$ lấy $m = n$; chiều $\Rightarrow$ $S_n \le S_m \le t$).

> [!lem] (Thời gian chờ còn lại)
> Cho $\{T_n, n \ge 1\} \overset{\text{i.i.d.}}{\sim} \text{Exp}(\lambda)$, đặt $S_0 = 0$, $S_n = \sum_{i=1}^n T_i$ và $N(t) = \max\{n \ge 0 : S_n \le t\}$. Cố định $s \ge 0$, đặt $W = S_{N(s)+1} - s$ (thời gian từ $s$ đến sự kiện kế tiếp) và
> 
> $$
> W_1' = W, \qquad W_j' = T_{N(s)+j}\ \ (j \ge 2).
> $$
> 
> Khi đó $(W_1', W_2', \dots)$ là dãy biến ngẫu nhiên độc lập cùng phân phối $\text{Exp}(\lambda)$, và độc lập với $\big(N(s), S_1, \dots, S_{N(s)}\big)$.

> [!prf]
> Cố định $m \ge 0$, tập Borel $A \subset \mathbb{R}^m$ và $r_1, \dots, r_k \ge 0$. Ta tính
> 
> $$
> \mathbb{P}\Big(N(s) = m,\ (S_1, \dots, S_m) \in A,\ W_1' > r_1, \dots, W_k' > r_k\Big).
> $$
> 
> Theo **Quá trình kiến tạo không bùng nổ**, $\{N(s) = m\} = \{S_m \le s < S_{m+1}\} = \{S_m \le s,\ T_{m+1} > s - S_m\}$. Trên biến cố này, $W = S_m + T_{m+1} - s$, nên $\{W > r_1\} = \{T_{m+1} > s - S_m + r_1\}$ (đã kéo theo $T_{m+1} > s - S_m$), và $W_j' = T_{m+j}$ với $j \ge 2$. Vậy biến cố cần tính bằng
> 
> $$
> \{(T_1, \dots, T_m) \in B\} \cap \{T_{m+1} > s - S_m + r_1\} \cap \{T_{m+2} > r_2\} \cap \dots \cap \{T_{m+k} > r_k\},
> $$
> 
> với $B = \{S_m \le s,\ (S_1, \dots, S_m) \in A\}$ chỉ phụ thuộc $(T_1, \dots, T_m)$. Do các $T_i$ độc lập, điều kiện theo $(T_1, \dots, T_m)$ và dùng đuôi mũ:
> 
> $$
> \mathbb{P}\big(T_{m+1} > s - S_m + r_1 \,\big|\, T_1, \dots, T_m\big) = e^{-\lambda(s - S_m)}e^{-\lambda r_1}.
> $$
> 
> Do đó
> 
> $$
> \mathbb{P}(\dots) = e^{-\lambda r_1}\,\mathbb{E}\Big[\mathbb{1}_{\{(T_1..T_m) \in B\}}e^{-\lambda(s - S_m)}\Big]\prod_{j=2}^k e^{-\lambda r_j}.
> $$
> 
> Vì $\mathbb{E}\big[\mathbb{1}_B\, e^{-\lambda(s-S_m)}\big] = \mathbb{P}\big((T_1..T_m) \in B,\ T_{m+1} > s - S_m\big) = \mathbb{P}\big(N(s) = m, (S_1..S_m) \in A\big)$, ta được
> 
> $$
> \mathbb{P}(\dots) = \mathbb{P}\big(N(s) = m, (S_i)_{i \le m} \in A\big)\cdot e^{-\lambda(r_1 + \dots + r_k)}.
> $$
> 
> Vế phải là (xác suất của quá khứ) $\times$ (tích các đuôi mũ), nên các $W_j'$ độc lập cùng phân phối $\text{Exp}(\lambda)$ và độc lập với quá khứ. Cộng theo $m$ được khẳng định không điều kiện.

> [!prp] (Định lý kiến tạo quá trình Poisson)
> Cho $\{T_n, n \ge 1\}$ là các biến ngẫu nhiên độc lập và cùng phân phối $\text{Exp}(\lambda)$. Đặt $S_0 = 0$, $S_n = \sum_{i=1}^n T_i$ và $N(t) = \max\{n \ge 0 : S_n \le t\}$. Khi đó $\{N(t), t \ge 0\}$ là một quá trình Poisson với tốc độ $\lambda$.

> [!prf]
> Theo **Quá trình kiến tạo không bùng nổ**, $N$ hữu hạn, không giảm, nguyên, liên tục phải và có $S_n$ là các thời điểm nhảy. Ta kiểm tra ba tiên đề của **Định nghĩa quá trình Poisson qua phân phối**.
> 
> **(1) $N(0) = 0$.** $S_1 = T_1 > 0$ hầu chắc chắn nên $N(0) = 0$.
> 
> **(2) Số gia dừng và độc lập.** Cố định $s \ge 0$ và đặt $N'(t) = N(s + t) - N(s)$. Sự kiện thứ $N(s) + j$ xảy ra tại $S_{N(s)+j} = s + W_1' + \dots + W_j'$ (với $W_j'$ trong **Thời gian chờ còn lại**). Do đó
> 
> $$
> N'(t) = \#\{j \ge 1 : W_1' + \dots + W_j' \le t\} = \max\{j \ge 0 : W_1' + \dots + W_j' \le t\} =: F(W')(t).
> $$
> 
> Đây là cùng một hàm $F$ như trong định nghĩa $N = F(T)$. Vì $W' \overset{d}{=} T$ và $W'$ độc lập với quá khứ (**Thời gian chờ còn lại**):
> 
> * $N' \overset{d}{=} N$; nói riêng $N(s + t) - N(s) \overset{d}{=} N(t)$: số gia dừng.
> 
> * $N'$ độc lập với $\big(N(s), S_1, \dots, S_{N(s)}\big)$, vốn xác định $(N(u))_{u \le s}$. Với $0 \le t_0 < \dots < t_n$, lấy $s = t_{n-1}$: số gia cuối $N(t_n) - N(t_{n-1}) = N'(t_n - t_{n-1})$ độc lập với các số gia trước đó (là hàm của $(N(u))_{u \le t_{n-1}}$). Quy nạp theo $n$ cho tính độc lập của cả họ: số gia độc lập.
> 
> **(3) Luật Poisson.** Theo (2), chỉ cần chứng minh $N(t) \sim \text{Poisson}(\lambda t)$. Với mọi $n \ge 0$ (quy ước $\mathbb{P}(S_0 > t) = 0$), **Đồng nhất thức đếm - chờ ở mức xác suất** cho $\mathbb{P}(N(t) = n) = \mathbb{P}(S_{n+1} > t) - \mathbb{P}(S_n > t)$. Vì $S_n \sim \text{Gamma}(n, \lambda)$ (**Liên hệ giữa tổng phân phối Mũ và phân phối Gamma**), **Đuôi của phân phối Gamma** cho
> 
> $$
> \mathbb{P}(N(t) = n) = \sum_{j=0}^{n}e^{-\lambda t}\frac{(\lambda t)^j}{j!} - \sum_{j=0}^{n-1}e^{-\lambda t}\frac{(\lambda t)^j}{j!} = e^{-\lambda t}\frac{(\lambda t)^n}{n!}.
> $$
> 
> Ba tiên đề đều thỏa, nên $N$ là quá trình Poisson với tốc độ $\lambda$.

> [!obs] (Vai trò của định lý kiến tạo)
> * **Chứng minh tồn tại:** Hai hệ tiên đề ở mục V.1 đặt điều kiện trên phân phối gia số; định lý kiến tạo dựng trực tiếp một quá trình thỏa mãn các điều kiện đó từ dãy $T_n \overset{\text{i.i.d.}}{\sim} \text{Exp}(\lambda)$.
> 
> * **Tái sinh tại mốc $s$ cố định:** Từ $N(s+t) - N(s) = \max\{j \ge 0 : W_1' + \dots + W_j' \le t\}$, phần tương lai của quá trình sau mốc $s$ có cùng phân phối với $N$ và độc lập với lịch sử $\big(N(s), S_1, \dots, S_{N(s)}\big)$.

> [!prp] (Ba mô tả tương đương của quá trình Poisson)
> Cho $\{N(t), t \ge 0\}$ là quá trình đếm với $N(0) = 0$ và $\lambda > 0$. Ba khẳng định sau tương đương:
> 
> (A) $N$ thỏa **Định nghĩa quá trình Poisson qua phân phối**;
> 
> (B) $N$ thỏa **Định nghĩa quá trình Poisson qua tiệm cận**;
> 
> (C) các thời gian giữa hai sự kiện $T_1, T_2, \dots$ của $N$ độc lập và cùng phân phối $\text{Exp}(\lambda)$.

> [!prf]
> (A) $\iff$ (B) là **Sự tương đương của hai hệ tiên đề Poisson**. (A) $\Rightarrow$ (C) là **Phân phối của thời gian giữa hai sự kiện**. (C) $\Rightarrow$ (A): vì $T_n \sim \text{Exp}(\lambda)$ nên $T_n > 0$ hầu chắc chắn, các $S_n$ tăng ngặt (tức $N$ có tính đơn) và theo **Đặc tính giải tích của quỹ đạo - Càdlàg** (mục 5), $N(t) = \#\{n \ge 1 : S_n \le t\} = \max\{n : S_n \le t\}$ với $S_n = \sum_{i \le n}T_i$. Đây chính là quá trình trong **Định lý kiến tạo quá trình Poisson**, nên $N$ là quá trình Poisson.
> 
> Mô tả (C) là bản liên tục của đặc trưng "dãy Bernoulli độc lập $\iff$ khoảng giữa các lần thành công độc lập cùng phân phối hình học" trong **Khoảng giữa các lần thành công của dãy Bernoulli**.

> [!obs] (Hệ quả của thời gian chờ còn lại)
> * **Độc lập quá khứ.** Với $s \ge 0$ cố định, $W = S_{N(s)+1} - s \sim \text{Exp}(\lambda)$ và độc lập với toàn bộ lịch sử đến $s$, kể cả thời điểm sự kiện cuối cùng trước $s$. Do đó điều kiện hóa trên thời điểm sự kiện cuối cùng không làm đổi phân phối của $W$.
> 
> * **Nghịch lý kiểm tra (Inspection paradox).** Khoảng giữa hai sự kiện liên tiếp chứa điểm $t$ có độ dài $A + W$ với tuổi $A = t - S_{N(t)}$ và $W$ như trên, độc lập nhau. Với $0 \le a < t$: $A > a \iff$ không có sự kiện nào trong $(t - a, t]$ (bỏ qua biến cố xác suất $0$ có sự kiện đúng tại $t - a$), nên $\mathbb{P}(A > a) = e^{-\lambda a}$, và $A \le t$ vì $S_0 = 0$. Viết $A = \int_0^\infty \mathbb{1}_{\{A > a\}}da$ và hoán đổi kỳ vọng với tích phân (Tonelli):
> 
> $$
> \mathbb{E}[A] = \int_0^t e^{-\lambda a}da = \frac{1 - e^{-\lambda t}}{\lambda}, \qquad \mathbb{E}[A + W] = \frac{2 - e^{-\lambda t}}{\lambda} \xrightarrow[t \to \infty]{} \frac{2}{\lambda}.
> $$
> 
> Khoảng chứa một điểm cố định có độ dài trung bình tiến tới $\frac{2}{\lambda}$, gấp đôi $\mathbb{E}[T_i] = \frac1\lambda$, vì khoảng chứa $t$ không phải là một $T_i$ cố định: khoảng dài có xác suất chứa $t$ cao hơn.

> [!prp] (Luật số lớn cho quá trình Poisson)
> Với quá trình Poisson tốc độ $\lambda$: $\displaystyle \frac{N(t)}{t} \xrightarrow[t \to \infty]{} \lambda$ hầu chắc chắn.

> [!prf]
> Theo **Phân phối của thời gian giữa hai sự kiện**, $T_i$ độc lập cùng phân phối $\text{Exp}(\lambda)$ với $\mathbb{E}[T_i] = \frac1\lambda$ (**Moment của phân phối Gamma** với $n = 1$). Theo luật mạnh số lớn, $\frac{S_n}{n} \to \frac1\lambda$ hầu chắc chắn.
> 
> Mọi $S_n$ đều hữu hạn hầu chắc chắn, nên $N(t) \to \infty$ khi $t \to \infty$. Khi $N(t) \ge 1$, **Đặc tính giải tích của quỹ đạo - Càdlàg** (mục 5) cho $S_{N(t)} \le t < S_{N(t)+1}$. Chia cho $N(t)$:
> 
> $$
> \frac{S_{N(t)}}{N(t)} \le \frac{t}{N(t)} < \frac{S_{N(t)+1}}{N(t)+1}\cdot\frac{N(t)+1}{N(t)}.
> $$
> 
> Khi $t \to \infty$, cả hai biên $\to \frac1\lambda$. Do đó $\frac{t}{N(t)} \to \frac1\lambda$, tức $\frac{N(t)}{t} \to \lambda$.

## V.3. Phân phối có điều kiện và các phép toán trên quá trình

> [!def] (Thống kê thứ tự - Order Statistics)
> Cho $X_1, X_2, \dots, X_n$ là $n$ biến ngẫu nhiên nhận giá trị thực. Các biến ngẫu nhiên thu được bằng cách sắp xếp lại mẫu $(X_1, \dots, X_n)$ theo thứ tự tăng dần:
> 
> $$
> X_{(1)} \le X_{(2)} \le \dots \le X_{(n)}
> $$
> 
> được gọi là các **Thống kê thứ tự** (Order Statistics) của mẫu. Trong đó, $X_{(k)}$ là giá trị nhỏ thứ $k$ trong mẫu ban đầu.

> [!lem] (Mật độ của thống kê thứ tự của biến đều)
> Cho $U_1, \dots, U_n$ độc lập cùng phân phối $U(0, t)$. Vector $(U_{(1)}, \dots, U_{(n)})$ có mật độ $\dfrac{n!}{t^n}$ trên $\Delta_t = \{0 < s_1 < \dots < s_n < t\}$.

> [!prf]
> Với hộp tách rời $B = \prod(a_i, b_i]$ ($0 < a_1 < b_1 < \dots < a_n < b_n < t$, $\ell_i = b_i - a_i$), biến cố $\{U_{(i)} \in (a_i, b_i]\ \forall i\}$ xảy ra khi và chỉ khi mỗi hộp $(a_i, b_i]$ chứa đúng một biến $U_j$. Có $n!$ cách gán các chỉ số $j$ cho các hộp, mỗi cách có xác suất $\prod_i \frac{\ell_i}{t}$. Vậy $\mathbb{P}(U_{(\cdot)} \in B) = \frac{n!}{t^n}\prod_i\ell_i = \int_B\frac{n!}{t^n}ds$. Tổng khối lượng $\int_{\Delta_t}\frac{n!}{t^n}ds = \frac{n!}{t^n}V_n(t) = 1$ nhờ **Thể tích simplex**. Hai độ đo xác suất trên $\Delta_t$ trùng nhau trên $\pi$-hệ các hộp tách rời, nên trùng nhau theo lập luận $\pi$-$\lambda$ ở Bước 3 của **Mật độ đồng thời của các thời điểm sự kiện**.

> [!prp] (Phân phối có điều kiện của các thời điểm sự kiện khi biết $N(t) = n$)
> Cho $t > 0$, $n \ge 1$. Với quá trình Poisson, khi biết $N(t) = n$, vector $(S_1, \dots, S_n)$ có mật độ
> 
> $$
> f(s_1, \dots, s_n \mid N(t) = n) = \frac{n!}{t^n}, \qquad 0 < s_1 < \dots < s_n < t,
> $$
> 
> tức có cùng phân phối với thống kê thứ tự của $n$ biến độc lập $U(0, t)$. Với $n = 1$: $T_1 \mid N(t) = 1 \sim U(0, t)$.

> [!prf]
> Xét hộp tách rời $B = \prod(a_i, b_i]$ với $0 < a_1 < b_1 < \dots < a_n < b_n < t$. Theo Bước 1 của chứng minh **Mật độ đồng thời của các thời điểm sự kiện**, trên $\{N(t) = n\}$, biến cố $\{S \in B\} \cap \{N(t) = n\}$ tương đương với: $N(a_1) = 0$; $N(b_i) - N(a_i) = 1$ và $N(a_{i+1}) - N(b_i) = 0$ với $i < n$; $N(b_n) - N(a_n) = 1$ (vì $N(b_n) \ge n = N(t) \ge N(b_n)$ nên $N(b_n) = n$ và $N(a_n) = n-1$); và $N(t) - N(b_n) = 0$. Các khoảng tương ứng rời nhau và có tổng độ dài $t$, nên
> 
> $$
> \mathbb{P}(S \in B, N(t) = n) = e^{-\lambda a_1}\prod_{i=1}^n\big(\lambda\ell_i e^{-\lambda \ell_i}\big)\prod_{i<n}e^{-\lambda(a_{i+1} - b_i)}\cdot e^{-\lambda(t - b_n)} = \lambda^n e^{-\lambda t}\prod_{i=1}^n \ell_i.
> $$
> 
> Chia cho $\mathbb{P}(N(t) = n) = e^{-\lambda t}\frac{(\lambda t)^n}{n!}$:
> 
> $$
> \mathbb{P}(S \in B \mid N(t) = n) = \frac{n!}{t^n}\prod_{i=1}^n\ell_i = \int_B \frac{n!}{t^n}\,ds.
> $$
> 
> Có điều kiện $N(t) = n$ thì $S_n \le t$, và $\mathbb{P}(S_n = t) = 0$ vì $S_n$ có mật độ (**Phân phối của thời gian chờ đợi**); cùng $S_1 > 0$, $S_i < S_{i+1}$ hầu chắc chắn, phân phối có điều kiện là độ đo xác suất trên $\Delta_t$. Nó trùng với mật độ $\frac{n!}{t^n}$ trên $\pi$-hệ các hộp tách rời, nên trùng với phân phối của thống kê thứ tự của biến đều trong **Mật độ của thống kê thứ tự của biến đều**.

> [!prp] (Số sự kiện đến thời điểm $s$ khi biết $N(t) = n$)
> Với $0 < s < t$ và $0 \le k \le n$: $\ N(s) \mid N(t) = n \sim \text{Bin}\big(n, \tfrac{s}{t}\big)$ (là giới hạn của **Phân phối có điều kiện theo tổng số thành công trên lưới**).

> [!prf]
> $\{N(s) = k, N(t) = n\} = \{N(s) = k,\ N(t) - N(s) = n - k\}$. Do số gia độc lập và dừng:
> 
> $$
> \mathbb{P}(N(s) = k \mid N(t) = n) = \frac{e^{-\lambda s}\frac{(\lambda s)^k}{k!}\cdot e^{-\lambda(t-s)}\frac{(\lambda(t-s))^{n-k}}{(n-k)!}}{e^{-\lambda t}\frac{(\lambda t)^n}{n!}} = \binom{n}{k}\Big(\frac st\Big)^k\Big(1 - \frac st\Big)^{n-k}.
> $$

> [!obs] (Ba phép toán trên các quá trình đếm)
> Mỗi quá trình đếm $N$ tương ứng với một dãy thời điểm sự kiện $S_1 < S_2 < \dots$ (**Đặc tính giải tích của quỹ đạo - Càdlàg**, mục 5). Khi khảo sát nhiều quá trình trên cùng trục thời gian, có ba phép toán cơ bản; mỗi phép toán đã có dạng trên lưới ở mục IV.3 và dựa trên một tính chất phân phối ở mục II.
> 
> 1. **Phân chia (Thinning):** từ một quá trình $N$, gán cho mỗi sự kiện nhãn $1$ với xác suất $p$ và nhãn $2$ với xác suất $q = 1 - p$, độc lập giữa các sự kiện; thu được hai quá trình thành phần $N_1, N_2$ đếm các sự kiện mang từng nhãn.
>    * **Dạng trên lưới:** hiệp phương sai của hai loại nhãn thành công.
>    * **Cơ sở phân phối:** **Làm mỏng phân phối Poisson**.
>    * **Kết quả cho quá trình Poisson:** $N_1, N_2$ là hai quá trình Poisson độc lập với tốc độ $\lambda p$ và $\lambda q$.
> 
> 2. **Cộng gộp (Superposition):** từ hai quá trình độc lập $N_1, N_2$, lập quá trình $N_1 + N_2$ đếm mọi sự kiện của cả hai.
>    * **Dạng trên lưới:** cực tiểu của hai dãy thành công.
>    * **Cơ sở phân phối:** **Tổng của các biến Poisson độc lập**.
>    * **Kết quả cho quá trình Poisson:** $N_1 + N_2$ là quá trình Poisson với tốc độ $\lambda_1 + \lambda_2$.
> 
> 3. **Cạnh tranh (Racing):** từ hai quá trình độc lập $N_1, N_2$, so sánh thời điểm sự kiện đầu tiên $S_1^{(1)}, S_1^{(2)}$ để xác định quá trình nào có sự kiện trước.
>    * **Dạng trên lưới:** thứ tự xuất hiện đầu tiên của hai dãy thành công.
>    * **Cơ sở phân phối:** **Cực tiểu của các biến phân phối mũ**.
>    * **Kết quả cho quá trình Poisson:** $\min\big(S_1^{(1)}, S_1^{(2)}\big) \sim \text{Exp}(\lambda_1 + \lambda_2)$ và $\mathbb{P}\big(S_1^{(1)} < S_1^{(2)}\big) = \frac{\lambda_1}{\lambda_1 + \lambda_2}$.
> 
> Phân chia và cộng gộp là hai chiều ngược nhau: phân chia tách một quá trình Poisson thành hai quá trình độc lập, cộng gộp ghép hai quá trình độc lập thành một. Chứng minh phần (b) của **Cộng gộp các quá trình Poisson độc lập** dùng kết quả của **Phân chia quá trình Poisson**.

> [!def] (Phân chia / Làm mỏng quá trình đếm - Thinning)
> Cho $\{N(t), t \ge 0\}$ là một quá trình đếm. Phép **Phân chia** (Thinning) phân loại ngẫu nhiên từng sự kiện: mỗi sự kiện được gán vào luồng 1 (loại I) với xác suất $p \in (0, 1)$ hoặc luồng 2 (loại II) với xác suất $q = 1 - p$, độc lập với các sự kiện khác. Hai quá trình thành phần là
> 
> $$
> N_1(t) = \sum_{i=1}^{N(t)} \xi_i, \qquad N_2(t) = N(t) - N_1(t),
> $$
> 
> trong đó $\xi_i \overset{\text{i.i.d.}}{\sim} \text{Bernoulli}(p)$ độc lập với $N$.

> [!prp] (Phân chia quá trình Poisson)
> Nếu $N$ là quá trình Poisson tốc độ $\lambda$ thì $N_1$ và $N_2$ là hai quá trình Poisson **độc lập** với tốc độ lần lượt $\lambda p$ và $\lambda q$.

> [!prf]
> $N_1, N_2$ là các quá trình đếm và $N_1(0) = N_2(0) = 0$. Cố định $0 = t_0 < t_1 < \dots < t_k$, $I_j = (t_{j-1}, t_j]$, $M_j = N(I_j)$. Các $M_j$ độc lập, $M_j \sim \text{Poisson}(\lambda|I_j|)$.
> 
> Gia số $N_1(I_j) = \sum_{i = N(t_{j-1}) + 1}^{N(t_j)}\xi_i$ là tổng của $M_j$ biến $\xi$ có chỉ số thuộc các khối rời nhau. Vì $\xi$ độc lập cùng phân phối và độc lập với $N$, khi biết $(M_1, \dots, M_k) = (m_1, \dots, m_k)$, các $N_1(I_j)$ độc lập với $N_1(I_j) \sim \text{Bin}(m_j, p)$. Vậy với $a_j, b_j \ge 0$:
> 
> $$
> \mathbb{P}\big(N_1(I_j) = a_j,\ N_2(I_j) = b_j\ \forall j\big) = \prod_{j=1}^k \mathbb{P}(M_j = a_j + b_j)\binom{a_j + b_j}{a_j}p^{a_j}q^{b_j} = \prod_{j=1}^k\Big[e^{-\lambda p|I_j|}\frac{(\lambda p |I_j|)^{a_j}}{a_j!}\Big]\Big[e^{-\lambda q|I_j|}\frac{(\lambda q |I_j|)^{b_j}}{b_j!}\Big],
> $$
> 
> trong đó bước cuối là tính toán của **Làm mỏng phân phối Poisson** với $\alpha = \lambda|I_j|$. Xác suất đồng thời phân rã thành tích theo $j$ và theo loại, nên tất cả các gia số $N_1(I_j), N_2(I_j)$ độc lập; $N_1(I_j) \sim \text{Poisson}(\lambda p|I_j|)$ và $N_2(I_j) \sim \text{Poisson}(\lambda q |I_j|)$, luật chỉ phụ thuộc $|I_j|$. Vậy $N_1$, $N_2$ là các quá trình Poisson tốc độ $\lambda p$, $\lambda q$ và độc lập với nhau (phù hợp với $\text{Cov}(X_1, X_2) \to 0$ trong **Hiệp phương sai của hai loại nhãn thành công trên lưới**).

> [!prp] (Phân loại sự kiện với xác suất phụ thuộc thời gian)
> Cho $\{N(t)\}$ là quá trình Poisson tốc độ $\lambda$. Mỗi sự kiện xảy ra tại thời điểm $s$ được gán độc lập vào loại $i \in \{1, \dots, k\}$ với xác suất $P_i(s)$ (các hàm đo được, $\sum_{i=1}^k P_i(s) = 1$). Gọi $N_i(t)$ là số sự kiện loại $i$ trong $(0, t]$. Khi đó, với $t$ cố định, $N_1(t), \dots, N_k(t)$ độc lập và
> 
> $$
> N_i(t) \sim \text{Poisson}\Big(\lambda\int_0^t P_i(s)\,ds\Big).
> $$

> [!prf]
> Điều kiện theo $N(t) = n$. Theo **Phân phối có điều kiện của các thời điểm sự kiện khi biết $N(t) = n$**, các thời điểm $(S_1, \dots, S_n)$ có phân phối của thống kê thứ tự của $U_1, \dots, U_n$ độc lập $U(0, t)$. Vector đếm $(N_1(t), \dots, N_k(t))$ chỉ phụ thuộc vào tập các cặp (thời điểm, nhãn), không phụ thuộc thứ tự, nên có cùng phân phối với trường hợp gán cho mỗi $U_j$ một nhãn độc lập với xác suất $P_i(U_j)$. Các cặp $(U_j, \text{nhãn}_j)$ độc lập cùng phân phối, nên các nhãn độc lập cùng phân phối với
> 
> $$
> \mathbb{P}(\text{nhãn} = i) = \mathbb{E}[P_i(U)] = \frac1t\int_0^t P_i(s)\,ds =: p_i, \qquad \sum_i p_i = 1.
> $$
> 
> Vậy khi biết $N(t) = n$, $(N_1(t), \dots, N_k(t)) \sim \text{Multinomial}(n; p_1, \dots, p_k)$. Với $n_1 + \dots + n_k = n$:
> 
> $$
> \mathbb{P}(N_i(t) = n_i\ \forall i) = e^{-\lambda t}\frac{(\lambda t)^n}{n!}\cdot\frac{n!}{\prod_i n_i!}\prod_i p_i^{n_i} = \prod_{i=1}^k e^{-\lambda t p_i}\frac{(\lambda t p_i)^{n_i}}{n_i!},
> $$
> 
> trong đó dùng $\sum_i p_i = 1$ để viết $e^{-\lambda t} = \prod_i e^{-\lambda t p_i}$ và $(\lambda t)^n = \prod_i(\lambda t)^{n_i}$. Xác suất đồng thời là tích các hàm khối Poisson với tham số $\lambda t p_i = \lambda\int_0^t P_i(s)ds$.

> [!def] (Cộng gộp các quá trình đếm - Superposition)
> Cho $\{N_1(t)\}$ và $\{N_2(t)\}$ là hai quá trình đếm độc lập. Quá trình **Cộng gộp** là $N(t) = N_1(t) + N_2(t)$ với mọi $t \ge 0$, ghi nhận tổng toàn bộ sự kiện của cả hai loại trong $[0, t]$.

> [!def] (Cạnh tranh giữa các thời gian chờ - Racing)
> Cho $T^{(1)}$ và $T^{(2)}$ là hai biến ngẫu nhiên không âm độc lập, biểu thị thời gian chờ đến sự kiện đầu tiên của hai luồng. **Cạnh tranh** giữa hai thời gian chờ khảo sát hai đại lượng: thời điểm sự kiện đầu tiên của hai luồng gộp lại $M = \min(T^{(1)}, T^{(2)})$, và xác suất luồng 1 có sự kiện trước, $\mathbb{P}(T^{(1)} < T^{(2)}) = \int_0^\infty \mathbb{P}(T^{(2)} > t)\,f_{T^{(1)}}(t)\,dt$ (khi $T^{(1)}$ có mật độ $f_{T^{(1)}}$).

> [!prp] (Cộng gộp các quá trình Poisson độc lập)
> Cho $N_1, N_2$ là hai quá trình Poisson độc lập với tốc độ $\lambda_1, \lambda_2$. Đặt $N = N_1 + N_2$, $\lambda = \lambda_1 + \lambda_2$, $p = \frac{\lambda_1}{\lambda}$. Khi đó:
> 
> (a) $N$ là quá trình Poisson tốc độ $\lambda_1 + \lambda_2$.
> 
> (b) Hầu chắc chắn $N_1, N_2$ không có sự kiện đồng thời. Gọi $L_i \in \{1, 2\}$ là loại của sự kiện thứ $i$ của $N$. Khi đó $L_1, L_2, \dots$ độc lập cùng phân phối với $\mathbb{P}(L_i = 1) = p$, và độc lập với $N$.

> [!prf]
> **(a)** $N$ là quá trình đếm với $N(0) = 0$. Với các khoảng rời nhau $I_1, \dots, I_k$, họ $2k$ biến $N_1(I_j), N_2(I_j)$ độc lập (mỗi quá trình có số gia độc lập và hai quá trình độc lập nhau), nên các tổng $N_1(I_j) + N_2(I_j)$ độc lập. **Tổng của các biến Poisson độc lập** cho $N(I_j) \sim \text{Poisson}\big((\lambda_1 + \lambda_2)|I_j|\big)$, luật chỉ phụ thuộc $|I_j|$.
> 
> **(b)** Nếu $N_1, N_2$ cùng nhảy tại một thời điểm thì $N$ có bước nhảy $\ge 2$, xác suất bằng $0$ theo **Tính đơn của quá trình Poisson** áp dụng cho $N$ (là Poisson theo (a)). Vậy mọi sự kiện của $N$ thuộc đúng một loại.
> 
> Lấy $N'$ Poisson tốc độ $\lambda$ và $\xi_i \sim \text{Bernoulli}(p)$ độc lập, độc lập với $N'$; đặt $N_1'(t) = \sum_{i \le N'(t)}\xi_i$ và $N_2' = N' - N_1'$. **Phân chia quá trình Poisson** cho $(N_1', N_2')$ là cặp quá trình Poisson độc lập tốc độ $\lambda p = \lambda_1$ và $\lambda q = \lambda_2$. Với mọi $0 = t_0 < \dots < t_k$, véc-tơ gia số $\big(N_1(I_j), N_2(I_j)\big)_j$ của cặp $(N_1, N_2)$ và của cặp $(N_1', N_2')$ đều gồm các biến Poisson độc lập với tham số $\lambda_1|I_j|$ và $\lambda_2|I_j|$, nên hai cặp có cùng các phân phối hữu hạn chiều, tức $(N_1, N_2) \overset{d}{=} (N_1', N_2')$. Nhãn $L_i = \mathbb{1}\{N_1(S_i) - N_1(S_{i-1}) = 1\}$, với $S_i$ là thời điểm nhảy thứ $i$ của $N_1 + N_2$ ($S_0 = 0$), là hàm đo được của cặp quá trình theo **Luật của quá trình đếm được xác định bởi phân phối hữu hạn chiều**; do đó $(N, L) \overset{d}{=} (N', L')$ với $L_i' = 1$ nếu $\xi_i = 1$ ($\mathbb{P}(L_i' = 1) = p$, độc lập cùng phân phối và độc lập với $N'$), và (b) đúng.

> [!prp] (Cạnh tranh giữa hai quá trình Poisson độc lập)
> Cho $N_1, N_2$ là hai quá trình Poisson độc lập với tốc độ $\lambda_1, \lambda_2$; gọi $T_1^{(1)}, T_1^{(2)}$ lần lượt là thời gian chờ đến sự kiện đầu tiên của $N_1$ và $N_2$. Khi đó:
> 
> 1. Thời điểm sự kiện đầu tiên của quá trình gộp $N = N_1 + N_2$ thỏa $M = \min\big(T_1^{(1)}, T_1^{(2)}\big) \sim \text{Exp}(\lambda_1 + \lambda_2)$;
> 
> 2. Xác suất $N_1$ có sự kiện đầu tiên trước $N_2$ là $\mathbb{P}\big(T_1^{(1)} < T_1^{(2)}\big) = \dfrac{\lambda_1}{\lambda_1 + \lambda_2}$.

> [!prf]
> Theo **Phân phối của thời gian giữa hai sự kiện** và tính độc lập của $N_1, N_2$, hai biến $T_1^{(1)} \sim \text{Exp}(\lambda_1)$ và $T_1^{(2)} \sim \text{Exp}(\lambda_2)$ độc lập. Áp dụng trực tiếp **Cực tiểu của các biến phân phối mũ** (mục II.2) thu được (1) và (2), trùng với giới hạn của **Cực tiểu và thứ tự xuất hiện đầu tiên của hai dãy thành công trên lưới** (mục IV.2).

> [!prp] (Hai quá trình Poisson độc lập: $n$ sự kiện của quá trình này trước $m$ sự kiện của quá trình kia)
> Cho $N_1, N_2$ là hai quá trình Poisson độc lập với tốc độ $\lambda_1, \lambda_2$; gọi $S_n^{(1)}$ là thời điểm sự kiện thứ $n$ của $N_1$ và $S_m^{(2)}$ là thời điểm sự kiện thứ $m$ của $N_2$. Với $p = \frac{\lambda_1}{\lambda_1 + \lambda_2}$, $q = 1 - p$:
> 
> $$
> \mathbb{P}\big(S_n^{(1)} < S_m^{(2)}\big) = \sum_{k=n}^{n+m-1}\binom{k-1}{n-1}p^n q^{k-n} = \sum_{j=n}^{n+m-1}\binom{n+m-1}{j}p^jq^{n+m-1-j}.
> $$

> [!prf]
> Xét quá trình gộp $N = N_1 + N_2$ với các nhãn $L_1, L_2, \dots$ độc lập cùng phân phối, $\mathbb{P}(L = 1) = p$ (**Cộng gộp các quá trình Poisson độc lập**, (b)). Gọi $K$ là vị trí (trong thứ tự sự kiện của $N$) mà tại đó nhãn $1$ xuất hiện lần thứ $n$; theo **Phân phối nhị thức âm**, $K \sim \text{NegBin}(n, p)$, hữu hạn hầu chắc chắn.
> 
> Khi $K = k$, có đúng $k - n$ sự kiện loại $2$ đứng trước sự kiện loại $1$ thứ $n$. Sự kiện loại $2$ thứ $m$ xảy ra sau nó khi và chỉ khi $k - n \le m - 1$. Vậy $\{S_n^{(1)} < S_m^{(2)}\} = \{K \le n + m - 1\}$, và **Khoảng giữa các lần thành công của dãy Bernoulli** cho $\mathbb{P}(K = k) = \binom{k-1}{n-1}p^nq^{k-n}$. Cộng theo $k = n, \dots, n+m-1$ cho đẳng thức đầu.
> 
> **Đồng nhất thức nhị thức - nhị thức âm** (với $m \to n+m-1$, $k \to n$) cho $\mathbb{P}(K \le n+m-1) = \sum_{j=n}^{n+m-1}\binom{n+m-1}{j}p^jq^{n+m-1-j}$, tức đẳng thức sau.

## V.4. Đối chiếu rời rạc - liên tục

Với ô thời gian $h = \frac{1}{n}$, $p_n = \frac{\lambda}{n}$, $q_n = 1 - p_n$, $m = \lfloor nt \rfloor$:

$$
\begin{array}{|l|l|l|l|}
\hline
\text{Đại lượng} & \text{Mô hình rời rạc} & \text{Giới hạn} & \text{Đổi thang} \\ \hline
\text{Số sự kiện trong } (0,t] & \operatorname{Bin}(\lfloor nt\rfloor, p_n) & \operatorname{Poisson}(\lambda t) & \text{không đổi} \\ \hline
\text{Chờ sự kiện đầu tiên} & \operatorname{Geom}(p_n) & \operatorname{Exp}(\lambda) & G/n \\ \hline
\text{Chờ sự kiện thứ } k & \operatorname{NegBin}(k, p_n) & \operatorname{Gamma}(k, \lambda) & G_k/n \\ \hline
\text{Khoảng giữa hai sự kiện} & \Gamma_i \text{ độc lập, } \operatorname{Geom}(p_n) & T_i \text{ độc lập, } \operatorname{Exp}(\lambda) & \Gamma_i/n \\ \hline
\text{Đồng nhất thức đếm – chờ} & \begin{array}[c]{@{}l@{}}\{X(m) \ge k\}\\= \{G_k \le m\}\end{array} & \begin{array}[c]{@{}l@{}}\{N(t) \ge k\}\\= \{S_k \le t\}\end{array} & m = \lfloor nt\rfloor \\ \hline
\text{Tính không nhớ} & \begin{array}[c]{@{}l@{}}\mathbb{P}(G > m+j \mid G > m)\\= q_n^{\,j}\end{array} & \begin{array}[c]{@{}l@{}}\mathbb{P}(T > s+t \mid T > s)\\= e^{-\lambda t}\end{array} & j = \lfloor nt\rfloor \\ \hline
\text{Cực tiểu quá trình cộng gộp} & \operatorname{Geom}(p^{(1)}_n + p^{(2)}_n - p^{(1)}_n p^{(2)}_n) & \operatorname{Exp}(\lambda_1 + \lambda_2) & \min/n \\ \hline
\text{Quá trình cạnh tranh} & \dfrac{p^{(1)}_n q^{(2)}_n}{1 - q^{(1)}_n q^{(2)}_n} & \dfrac{\lambda_1}{\lambda_1 + \lambda_2} & \text{không đổi} \\ \hline
\text{Phân bố theo tổng } r & \text{siêu bội} & \operatorname{Bin}\!\left(r, \dfrac{s}{t}\right) & \begin{array}[c]{@{}l@{}}m = \lfloor ns\rfloor,\\M = \lfloor nt\rfloor\end{array} \\ \hline
\text{Quá trình phân chia} & \operatorname{Cov}(X_1, X_2) = -m\,p_n^2\,p(1-p) & N_1, N_2 \text{ độc lập} & \text{không đổi} \\ \hline
\end{array}
$$

> [!obs] (Hai biểu diễn của quá trình Poisson)
> Quá trình Poisson có thể được tiếp cận qua hai góc nhìn đối ngẫu, liên hệ chặt chẽ với nhau qua đồng nhất thức biến cố $\{N(t) \ge k\} = \{S_k \le t\}$ trên từng quỹ đạo:
> 
> 1. **Biểu diễn theo quá trình đếm $N(t)$:**
>    - **Đại lượng cơ bản:** Các gia số độc lập có phân phối Poisson.
>    - **Nguồn gốc trên lưới rời rạc:** Giới hạn của dãy phân phối nhị thức $\operatorname{Bin}(m_n(s,t), p_n) \to \operatorname{Poisson}$.
>    - **Kết quả chính:** Tính chất phân chia (thinning), cộng gộp (superposition) và phân phối có điều kiện (thống kê thứ tự).
> 
> 2. **Biểu diễn theo thời điểm xuất hiện $S_k$ và khoảng cách $T_k$:**
>    - **Đại lượng cơ bản:** Dãy khoảng thời gian chờ $T_k$ độc lập cùng phân phối Mũ ($\operatorname{Exp}$), và thời điểm $S_k = \sum_{i=1}^k T_i$ tuân theo phân phối Gamma.
>    - **Nguồn gốc trên lưới rời rạc:** Giới hạn sau khi đổi thang từ phân phối Hình học ($\operatorname{Geom}$) và Nhị thức âm ($\operatorname{NegBin}$).
>    - **Kết quả chính:** Định lý kiến tạo (constructive definition), tính không nhớ / thời gian chờ còn lại (residual life) và bài toán cạnh tranh giữa các quá trình độc lập.