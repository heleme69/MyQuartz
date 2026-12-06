
# I. Công cụ giải tích và phân phối nền tảng

> [!rem] (Ký hiệu và quy ước)
> Không gian trạng thái $E$ là tập đếm được (một số tài liệu ký hiệu là $S$); các trạng thái ký hiệu bằng các chỉ số $i, j, k, l, r \in E$. Ký hiệu $I$ dành riêng cho **ma trận đơn vị** trên $E$, và $\mathbf{1} = (1, 1, \dots)^\top$ là vector cột có mọi tọa độ bằng $1$.
> 
> Đối với quá trình ngẫu nhiên thời gian liên tục $\{X(t), t \ge 0\}$ nhận giá trị trong $E$:
> 
> * $\mathbb{P}_i(\,\cdot\,) := \mathbb{P}(\,\cdot \mid X(0) = i)$ và $\mathbb{E}_i[\,\cdot\,] := \mathbb{E}[\,\cdot \mid X(0) = i]$ là xác suất và kỳ vọng khi quá trình khởi đầu tại trạng thái $i$ (với $\mathbb{P}(X(0) = i) > 0$).
> * $\mathcal{F}_s = \sigma(X(u) : 0 \le u \le s)$ là $\sigma$-đại số biểu diễn toàn bộ thông tin lịch sử của quá trình tính đến thời điểm $s$, và $\mathcal{F}_{s^-} = \sigma(X(u) : 0 \le u < s)$ là $\sigma$-đại số lịch sử nghiêm ngặt trước thời điểm $s$.
> * Các quỹ đạo $t \mapsto X(t)(\omega)$ được xét là các hàm bậc thang liên tục phải và có giới hạn trái (*càdlàg*): $X(t) = X(t^+)$ với mọi $t \ge 0$, và giới hạn trái $X(t^-)$ tồn tại với mọi $t > 0$.
> * Đối với ma trận thực hoặc phức $A = (a_{ij})_{i, j \in E}$, **chuẩn hàng** (*maximum row sum norm*) được ký hiệu và định nghĩa bởi $\|A\|_\infty := \sup_{i \in E} \sum_{j \in E} |a_{ij}|$ (khi $E$ hữu hạn, $\sup$ trở thành $\max$).

> [!def] (Ký hiệu o nhỏ)
> Một hàm số $f(h)$ được gọi là **ký hiệu o nhỏ** của $h$, ký hiệu là $o(h)$, nếu khi $h \to 0^+$:
> 
> $$
> \lim_{h \to 0^+} \frac{f(h)}{h} = 0.
> $$
> 
> Dấu "$=$" trong các đẳng thức dạng $f = o(h)$ có nghĩa "$f$ thuộc lớp $o(h)$" và chỉ đọc theo một chiều từ trái sang phải.

> [!obs] (Đại số o nhỏ)
> * **Tổng:** nếu $f/h \to 0$ và $g/h \to 0$ thì $(f+g)/h = f/h + g/h \to 0$. Vậy $o(h) + o(h) = o(h)$, và bằng quy nạp mọi tổng hữu hạn các số hạng $o(h)$ đều là $o(h)$.
> * **Nhân hằng số:** $(cf)/h = c\,(f/h) \to 0$ với $c \in \mathbb{R}$. Vậy $c \cdot o(h) = o(h)$.
> * **Nhân hàm bị chặn:** nếu $|g(h)| \le M$ gần $0$ thì $|gf/h| \le M\,|f/h| \to 0$. Đặc biệt $h \cdot o(h) = o(h)$.
> * **Lũy thừa:** với $n > 1$, $h^n / h = h^{n-1} \to 0$. Vậy $h^n = o(h)$.

> [!def] (Phân phối Mũ, phân phối Hình học và phân phối Nhị thức âm)
> 1. **Phân phối Mũ:** Biến ngẫu nhiên liên tục $T$ có **phân phối Mũ** (*exponential distribution*) với tham số tỷ lệ $\lambda > 0$, ký hiệu $T \sim \text{Exp}(\lambda)$, nếu hàm mật độ xác suất của nó cho bởi $f_T(x) = \lambda e^{-\lambda x}\mathbb{1}_{\{x \ge 0\}}$. Khi đó:
>    * Hàm xác suất đuôi: $\mathbb{P}(T > t) = e^{-\lambda t}$ với mọi $t \ge 0$.
>    * Kỳ vọng và phương sai: $\mathbb{E}[T] = \dfrac{1}{\lambda}$ và $\text{Var}(T) = \dfrac{1}{\lambda^2}$.
>    * Hàm sinh moment (MGF): với mọi $u < \lambda$,
> 
> $$
> M_T(u) = \mathbb{E}[e^{uT}] = \int_0^\infty \lambda e^{-(\lambda - u)x}\,dx = \frac{\lambda}{\lambda - u}.
> $$
> 
> 2. **Phân phối Hình học:** Biến ngẫu nhiên rời rạc $G$ nhận giá trị trong $\{1, 2, \dots\}$ có **phân phối Hình học** (*geometric distribution*) tham số $p \in (0, 1)$, ký hiệu $G \sim \text{Geom}(p)$, nếu hàm khối xác suất của nó là $\mathbb{P}(G = m) = (1 - p)^{m-1}p$ với mọi $m \ge 1$.
> 3. **Phân phối Nhị thức âm:** Tổng $G_k = \sum_{r=1}^k \Gamma_r$ của $k$ biến ngẫu nhiên độc lập $\Gamma_1, \dots, \Gamma_k \overset{\text{i.i.d.}}{\sim} \text{Geom}(p)$ có **phân phối Nhị thức âm** (*negative binomial distribution*), ký hiệu $G_k \sim \text{NegBin}(k, p)$, với hàm khối xác suất:
> 
> $$
> \mathbb{P}(G_k = m) = \binom{m-1}{k-1} p^k (1 - p)^{m-k}, \qquad \forall m \ge k.
> $$

> [!prp] (Tính không nhớ và đặc trưng của phân phối mũ)
> 1. Nếu $T \sim \text{Exp}(\lambda)$ thì với mọi $s, t \ge 0$, $T$ thỏa mãn **tính không nhớ** (*memoryless property*):
> 
> $$
> \mathbb{P}(T > s + t \mid T > s) = \mathbb{P}(T > t).
> $$
> 
> 2. Ngược lại, giả sử biến ngẫu nhiên $T$ nhận giá trị trong $(0, \infty]$ có hàm xác suất đuôi $H(t) = \mathbb{P}(T > t)$ thỏa mãn phương trình hàm Cauchy dạng nhân:
> 
> $$
> H(s + t) = H(s)\,H(t), \qquad \forall s, t \ge 0.
> $$
> 
> Khi đó chỉ xảy ra một trong hai khả năng:
> * Hoặc $H(1) = 1$, suy ra $H(t) = 1$ với mọi $t \ge 0$, tức $T = \infty$ hầu chắc chắn;
> * Hoặc $0 < H(1) < 1$, suy ra $T \sim \text{Exp}(\lambda)$ với tham số $\lambda = -\ln H(1) > 0$.

> [!prf]
> **(1)** Biến cố $\{T > s + t\}$ là tập con của $\{T > s\}$, nên giao của chúng là $\{T > s + t\}$. Do đó:
> 
> $$
> \mathbb{P}(T > s + t \mid T > s) = \frac{\mathbb{P}(T > s + t)}{\mathbb{P}(T > s)} = \frac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = \mathbb{P}(T > t).
> $$
> 
> **(2)** Hàm $H(t) = \mathbb{P}(T > t)$ không tăng và liên tục phải trên $[0, \infty)$, với $H(0) = \mathbb{P}(T > 0) = 1$. Quy nạp theo $n \in \mathbb{N}^+$ từ phương trình hàm $H(s + t) = H(s)H(t)$ cho $H(1) = H(\tfrac{1}{n})^n$ và $H(m) = H(1)^m$ với mọi $m \in \mathbb{N}$.
> 
> * **Loại trừ $H(1) = 0$:** Nếu $H(1) = 0$ thì $H(\tfrac{1}{n}) = 0$ với mọi $n \ge 1$, tức $\mathbb{P}(T > \tfrac{1}{n}) = 0$. Lấy giới hạn khi $n \to \infty$ cho $\mathbb{P}(T > 0) = 0$, mâu thuẫn với giả thiết $T > 0$.
> * **Trường hợp $H(1) = 1$:** Khi đó $H(m) = 1^m = 1$ với mọi $m \in \mathbb{N}$. Do $H$ không tăng và bị chặn trên bởi $1$, $H(t) = 1$ với mọi $t \ge 0$, tức $\mathbb{P}(T = \infty) = \lim_{m \to \infty} H(m) = 1$.
> * **Trường hợp $0 < H(1) < 1$:** Đặt $\lambda = -\ln H(1) > 0$, khi đó $H(1) = e^{-\lambda}$. Với mọi số hữu tỉ dương $\frac{m}{n}$ ($m, n \in \mathbb{N}^+$):
> 
> $$
> H\Big(\frac{m}{n}\Big) = H\Big(\frac{1}{n}\Big)^m = H(1)^{m/n} = e^{-\lambda m/n}.
> $$
> 
> Với $t > 0$ bất kỳ, chọn dãy số hữu tỉ $q_k \downarrow t$. Do $H$ liên tục phải nên $H(t) = \lim_{k \to \infty} H(q_k) = \lim_{k \to \infty} e^{-\lambda q_k} = e^{-\lambda t}$. Kết hợp với $H(0) = 1 = e^0$, ta được $\mathbb{P}(T > t) = e^{-\lambda t}$ với mọi $t \ge 0$, tức $T \sim \text{Exp}(\lambda)$.

> [!lem] (Cực tiểu và cạnh tranh của các biến phân phối mũ)
> Cho $T_1, T_2, \dots, T_n$ là $n$ biến ngẫu nhiên độc lập với $T_r \sim \text{Exp}(\lambda_r)$ ($\lambda_r > 0$, $r = 1, \dots, n$). Đặt $M = \min_{1 \le r \le n} T_r$ và $\Lambda = \sum_{r=1}^n \lambda_r$. Khi đó:
> 
> 1. $M \sim \text{Exp}(\Lambda)$;
> 2. Với mỗi chỉ số $k \in \{1, \dots, n\}$, xác suất biến $T_k$ đạt giá trị nhỏ nhất (xảy ra sự kiện thứ $k$ trước các sự kiện còn lại) là:
> 
> $$
> \mathbb{P}\big(T_k = M\big) = \mathbb{P}\big(T_k < T_r \ \forall r \ne k\big) = \frac{\lambda_k}{\Lambda}.
> $$
> 
> Đặc biệt với $n = 2$: $\min(T_1, T_2) \sim \text{Exp}(\lambda_1 + \lambda_2)$ và $\mathbb{P}(T_1 < T_2) = \dfrac{\lambda_1}{\lambda_1 + \lambda_2}$.

> [!prf]
> **(1)** Với mọi $s \ge 0$, biến cố $\{M > s\}$ xảy ra khi và chỉ khi $T_r > s$ với mọi $r = 1, \dots, n$. Do tính độc lập:
> 
> $$
> \mathbb{P}(M > s) = \prod_{r=1}^n \mathbb{P}(T_r > s) = \prod_{r=1}^n e^{-\lambda_r s} = e^{-\left(\sum_{r=1}^n \lambda_r\right)s} = e^{-\Lambda s}.
> $$
> 
> Đây chính là hàm xác suất đuôi của $\text{Exp}(\Lambda)$.
> 
> **(2)** Do các biến phân phối mũ là liên tục và độc lập nên $\mathbb{P}(T_k = T_r) = 0$ với mọi $r \ne k$. Điều kiện hóa theo giá trị của $T_k = u > 0$ và sử dụng tính độc lập của họ $\{T_r\}$:
> 
> $$
> \begin{aligned}
> \mathbb{P}\big(T_k < T_r \ \forall r \ne k\big) &= \int_0^\infty \mathbb{P}\big(T_r > u \ \forall r \ne k \mid T_k = u\big)\, f_{T_k}(u)\,du \\
> &= \int_0^\infty \left(\prod_{r \ne k} e^{-\lambda_r u}\right) \lambda_k e^{-\lambda_k u}\,du \\
> &= \lambda_k \int_0^\infty e^{-\Lambda u}\,du = \frac{\lambda_k}{\Lambda}.
> \end{aligned}
> $$

> [!lem] (Hàm đuôi của tổng các biến phân phối mũ khác tham số - Phân phối Hypoexponential)
> Cho $X_i, X_{i+1}, \dots, X_j$ ($i \le j$) là các biến ngẫu nhiên độc lập với $X_k \sim \text{Exp}(\lambda_k)$, trong đó các tham số $\lambda_i, \lambda_{i+1}, \dots, \lambda_j > 0$ đôi một phân biệt ($\lambda_r \ne \lambda_k$ với mọi $r \ne k$). Khi đó, với mọi $t \ge 0$:
> 
> $$
> \mathbb{P}\Big(\sum_{k=i}^j X_k > t\Big) = \sum_{k=i}^j e^{-\lambda_k t} \prod_{\substack{r=i \\ r \ne k}}^j \frac{\lambda_r}{\lambda_r - \lambda_k},
> $$
> 
> trong đó tích rỗng khi $i = j$ được quy ước bằng $1$.

> [!prf]
> Đặt $S = \sum_{k=i}^j X_k$ và $\lambda_* = \min_{i \le k \le j} \lambda_k > 0$. Với mọi $u < \lambda_*$, do các biến $X_k$ độc lập nên hàm sinh moment của $S$ phân rã thành tích các MGF của $\text{Exp}(\lambda_k)$:
> 
> $$
> M_S(u) = \mathbb{E}\big[e^{uS}\big] = \prod_{k=i}^j \mathbb{E}\big[e^{uX_k}\big] = \prod_{k=i}^j \frac{\lambda_k}{\lambda_k - u}.
> $$
> 
> Vì các cực $\lambda_i, \dots, \lambda_j$ đôi một phân biệt và bậc của tử thức nhỏ hơn bậc của mẫu thức (khi $j > i$; còn $j = i$ hiển nhiên), khai triển phân thức hữu tỉ cho duy nhất bộ hằng số $c_i, \dots, c_j \in \mathbb{R}$ sao cho:
> 
> $$
> \prod_{r=i}^j \frac{\lambda_r}{\lambda_r - u} = \sum_{k=i}^j \frac{c_k \lambda_k}{\lambda_k - u}.
> $$
> 
> Nhân hai vế với $(\lambda_k - u)$ rồi cho $u \to \lambda_k$, ta xác định được:
> 
> $$
> c_k \lambda_k = \lambda_k \prod_{\substack{r=i \\ r \ne k}}^j \frac{\lambda_r}{\lambda_r - \lambda_k} \implies c_k = \prod_{\substack{r=i \\ r \ne k}}^j \frac{\lambda_r}{\lambda_r - \lambda_k}.
> $$
> 
> Xét hàm $g(x) = \sum_{k=i}^j c_k \lambda_k e^{-\lambda_k x}\mathbb{1}_{\{x \ge 0\}}$. Với mọi $u < \lambda_*$:
> 
> $$
> \int_{-\infty}^\infty e^{ux} g(x)\,dx = \sum_{k=i}^j c_k \int_0^\infty \lambda_k e^{-(\lambda_k - u)x}\,dx = \sum_{k=i}^j \frac{c_k \lambda_k}{\lambda_k - u} = M_S(u).
> $$
> 
> Theo định lý xác định duy nhất phân phối qua hàm sinh moment trên khoảng $(-\infty, \lambda_*)$ chứa lân cận của $0$, hàm $g$ chính là hàm mật độ xác suất của $S$. Lấy tích phân từ $t \ge 0$ đến $\infty$:
> 
> $$
> \mathbb{P}(S > t) = \int_t^\infty g(x)\,dx = \sum_{k=i}^j c_k \int_t^\infty \lambda_k e^{-\lambda_k x}\,dx = \sum_{k=i}^j c_k e^{-\lambda_k t} = \sum_{k=i}^j e^{-\lambda_k t} \prod_{\substack{r=i \\ r \ne k}}^j \frac{\lambda_r}{\lambda_r - \lambda_k}.
> $$

> [!prp] (Chuẩn hàng và sự hội tụ của hàm mũ ma trận)
> Cho các ma trận thực hoặc phức $A = (a_{ij})_{i, j \in E}$ và $B = (b_{ij})_{i, j \in E}$ có chuẩn hàng hữu hạn. Khi đó:
> 
> 1. **Tính dưới nhân và chuẩn ma trận ngẫu nhiên:** $\|AB\|_\infty \le \|A\|_\infty \|B\|_\infty$, suy ra $\|A^n\|_\infty \le \|A\|_\infty^n$ với mọi $n \in \mathbb{N}$ (với $A^0 = I$); nếu $P$ là ma trận ngẫu nhiên thì $\|P\|_\infty = 1$.
> 2. **Hội tụ tuyệt đối của hàm mũ ma trận:** Với mọi ma trận $A$ thỏa $\|A\|_\infty < \infty$ và mọi $t \in \mathbb{R}$, chuỗi lũy thừa ma trận
> 
> $$
> e^{tA} := \sum_{n=0}^\infty \frac{t^n}{n!} A^n = I + tA + \frac{t^2}{2!} A^2 + \dots
> $$
> 
> hội tụ tuyệt đối theo từng phần tử và hội tụ đều theo chuẩn $\|\cdot\|_\infty$ trên mọi đoạn hữu hạn $[-T, T]$, đồng thời thỏa mãn $\|e^{tA}\|_\infty \le e^{|t|\|A\|_\infty}$.
> 3. **Tính chất giải tích – đại số của $e^{tA}$:**
>    * Nếu $AB = BA$ thì $e^{A + B} = e^A e^B$; nói riêng $e^{(s+t)A} = e^{sA}e^{tA}$ và $(e^{tA})^{-1} = e^{-tA}$ với mọi $s, t \in \mathbb{R}$.
>    * Hàm $t \mapsto e^{tA}$ khả vi tại mọi $t \in \mathbb{R}$ với $\dfrac{d}{dt}e^{tA} = A e^{tA} = e^{tA} A$ và $e^{0 \cdot A} = I$.
>    * Nếu $A$ chéo hóa được dưới dạng $A = V D V^{-1}$ ($D = \operatorname{diag}(\lambda_1, \dots, \lambda_d)$) thì $e^{tA} = V e^{tD} V^{-1} = V \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_d t}) V^{-1}$.

> [!prf]
> **(1)** Với mọi $i \in E$, áp dụng bất đẳng thức tam giác và định nghĩa chuẩn hàng:
> 
> $$
> \sum_{j \in E} \big|(AB)_{ij}\big| = \sum_{j \in E} \left|\sum_{k \in E} a_{ik} b_{kj}\right| \le \sum_{k \in E} |a_{ik}| \left(\sum_{j \in E} |b_{kj}|\right) \le \|B\|_\infty \sum_{k \in E} |a_{ik}| \le \|A\|_\infty \|B\|_\infty.
> $$
> 
> Lấy cận trên đúng theo $i \in E$ cho $\|AB\|_\infty \le \|A\|_\infty \|B\|_\infty$, và quy nạp theo $n$ thu được $\|A^n\|_\infty \le \|A\|_\infty^n$. Nếu $P = (p_{ij})$ là ma trận ngẫu nhiên thì $p_{ij} \ge 0$ và $\sum_{j \in E} p_{ij} = 1$ với mọi $i \in E$, nên $\|P\|_\infty = \sup_{i \in E} \sum_{j \in E} p_{ij} = 1$.
> 
> **(2)** Với mọi $t \in [-T, T]$ và $n \ge 0$, số hạng tổng quát của chuỗi $e^{tA}$ bị chặn theo chuẩn:
> 
> $$
> \left\|\frac{t^n}{n!} A^n\right\|_\infty = \frac{|t|^n}{n!} \|A^n\|_\infty \le \frac{\big(T\|A\|_\infty\big)^n}{n!}.
> $$
> 
> Vì chuỗi số thực $\sum_{n=0}^\infty \frac{(T\|A\|_\infty)^n}{n!} = e^{T\|A\|_\infty} < \infty$ hội tụ, theo tiêu chuẩn Weierstrass chuỗi ma trận $\sum_{n=0}^\infty \frac{t^n}{n!}A^n$ hội tụ tuyệt đối theo từng phần tử và hội tụ đều theo chuẩn $\|\cdot\|_\infty$ trên $[-T, T]$. Lấy chuẩn hai vế và áp dụng bất đẳng thức tam giác cho:
> 
> $$
> \|e^{tA}\|_\infty \le \sum_{n=0}^\infty \frac{|t|^n}{n!} \|A\|_\infty^n = e^{|t|\|A\|_\infty}.
> $$
> 
> **(3)** Nhờ sự hội tụ tuyệt đối của hai chuỗi lũy thừa $e^A$ và $e^B$, ta được phép nhân theo tích Cauchy và sắp xếp lại các số hạng:
> 
> $$
> e^A e^B = \left(\sum_{m=0}^\infty \frac{A^m}{m!}\right)\left(\sum_{k=0}^\infty \frac{B^k}{k!}\right) = \sum_{n=0}^\infty \frac{1}{n!} \sum_{m=0}^n \binom{n}{m} A^m B^{n-m}.
> $$
> 
> Khi $AB = BA$, khai triển nhị thức Newton áp dụng được cho cặp ma trận giao hoán $(A, B)$, nên $\sum_{m=0}^n \binom{n}{m} A^m B^{n-m} = (A + B)^n$, suy ra $e^A e^B = e^{A+B}$. Thay $A \mapsto sA$ và $B \mapsto tA$ (luôn giao hoán) cho $e^{(s+t)A} = e^{sA}e^{tA}$; chọn $s = -t$ cho $e^{-tA}e^{tA} = e^{0 \cdot A} = I$.
> 
> Vì chuỗi đạo hàm từng số hạng $\sum_{n=1}^\infty \frac{t^{n-1}}{(n-1)!}A^n = A e^{tA} = e^{tA}A$ hội tụ đều theo chuẩn $\|\cdot\|_\infty$ trên mọi đoạn hữu hạn $[-T, T]$, định lý đạo hàm chuỗi hàm hội tụ đều cho phép lấy đạo hàm từng số hạng và thu được $\frac{d}{dt}e^{tA} = A e^{tA} = e^{tA}A$.
> 
> Cuối cùng, nếu $A = V D V^{-1}$ thì quy nạp cho $A^n = V D^n V^{-1}$ với mọi $n \ge 0$, do đó:
> 
> $$
> e^{tA} = \sum_{n=0}^\infty \frac{t^n}{n!} V D^n V^{-1} = V \left(\sum_{n=0}^\infty \frac{t^n}{n!} D^n\right) V^{-1} = V e^{tD} V^{-1} = V \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_d t}) V^{-1}.
> $$

# II. Định nghĩa Xích Markov thời gian liên tục và xác suất chuyển

> [!def] (Xích Markov thời gian liên tục và tính thuần nhất)
> Một quá trình ngẫu nhiên thời gian liên tục $\{X(t), t \ge 0\}$ nhận giá trị trong không gian trạng thái đếm được $E$ được gọi là một **xích Markov thời gian liên tục** (*continuous-time Markov chain*, viết tắt CTMC) nếu với mọi mốc thời gian $s, t \ge 0$, mọi trạng thái $i, j \in E$ và mọi quỹ đạo quá khứ $x(u) \in E$ ($0 \le u < s$) sao cho biến cố điều kiện có xác suất dương:
> 
> $$
> \mathbb{P}\big(X(t+s) = j \;\big|\; X(s) = i,\, X(u) = x(u),\, 0 \le u < s\big) = \mathbb{P}\big(X(t+s) = j \;\big|\; X(s) = i\big).
> $$
> 
> Tương đương, với mọi biến cố quá khứ $H \in \mathcal{F}_{s^-} = \sigma(X(u) : 0 \le u < s)$ thỏa mãn $\mathbb{P}(H \cap \{X(s) = i\}) > 0$, tương lai $X(t+s)$ khi biết trạng thái hiện tại $X(s) = i$ hoàn toàn độc lập có điều kiện với quá khứ $H$:
> 
> $$
> \mathbb{P}\big(X(t+s) = j \;\big|\; X(s) = i,\, H\big) = \mathbb{P}\big(X(t+s) = j \;\big|\; X(s) = i\big).
> $$
> 
> Xích Markov thời gian liên tục được gọi là **thuần nhất theo thời gian** (*time-homogeneous*) nếu xác suất chuyển không phụ thuộc vào thời điểm gốc $s$:
> 
> $$
> \mathbb{P}\big(X(t+s) = j \;\big|\; X(s) = i\big) = \mathbb{P}\big(X(t) = j \;\big|\; X(0) = i\big), \qquad \forall s, t \ge 0.
> $$
> 
> Trong toàn bộ phần tiếp theo, ta mặc định xét các CTMC thuần nhất theo thời gian.

> [!def] (Xác suất chuyển trạng thái và ma trận chuyển)
> Đối với một CTMC thuần nhất theo thời gian $\{X(t), t \ge 0\}$ trên không gian trạng thái $E$, **xác suất chuyển trạng thái** (*transition probability*) từ $i$ sang $j$ sau khoảng thời gian $t \ge 0$ được định nghĩa bởi:
> 
> $$
> P_{ij}(t) := \mathbb{P}\big(X(s+t) = j \;\big|\; X(s) = i\big) = \mathbb{P}_i\big(X(t) = j\big), \qquad \forall i, j \in E,\ t \ge 0.
> $$
> 
> Họ các xác suất chuyển tại thời điểm $t$ lập thành **ma trận chuyển** $P(t) = \big(P_{ij}(t)\big)_{i, j \in E}$, với quy ước tại $t = 0$:
> 
> $$
> P_{ij}(0) = \delta_{\{i=j\}} \iff P(0) = I.
> $$

> [!rem] (Khác biệt với thời gian rời rạc và trường hợp không thuần nhất)
> 1. Khác với xích Markov thời gian rời rạc vốn được đặc trưng bởi một ma trận chuyển một bước duy nhất $P$ (do thời gian tiến theo từng đơn vị nguyên $n = 1, 2, \dots$), trong thời gian liên tục không tồn tại khoảng thời gian dương nhỏ nhất ngay sau $0$. Vì vậy, động lực của hệ thống được mô tả bởi một họ liên tục các ma trận $\{P(t), t \ge 0\}$.
> 2. Nếu quá trình không thuần nhất theo thời gian, xác suất chuyển phụ thuộc vào cả hai mốc đầu và cuối: $P_{ij}(s, s+t) = \mathbb{P}(X(s+t) = j \mid X(s) = i)$.

> [!prp] (Tính chất ma trận ngẫu nhiên và phương trình Chapman – Kolmogorov liên tục)
> Cho $\{X(t), t \ge 0\}$ là một CTMC thuần nhất với họ ma trận chuyển $\{P(t), t \ge 0\}$. Khi đó:
> 
> 1. Với mọi $t \ge 0$, $P(t)$ là một **ma trận ngẫu nhiên** (*stochastic matrix*):
> 
> $$
> P_{ij}(t) \ge 0 \quad (\forall i, j \in E), \qquad \sum_{j \in E} P_{ij}(t) = 1 \quad (\forall i \in E).
> $$
> 
> 2. **Phương trình Chapman – Kolmogorov liên tục:** Với mọi $s, t \ge 0$ và mọi $i, j \in E$:
> 
> $$
> P_{ij}(s + t) = \sum_{k \in E} P_{ik}(s)\,P_{kj}(t).
> $$
> 
> Viết dưới dạng tích ma trận, $\{P(t), t \ge 0\}$ lập thành một **nửa nhóm ma trận ngẫu nhiên** (*semigroup of stochastic matrices*):
> 
> $$
> P(s + t) = P(s)P(t), \qquad \forall s, t \ge 0.
> $$

> [!prf]
> **(1)** Tính không âm $P_{ij}(t) = \mathbb{P}_i(X(t) = j) \ge 0$ suy ra từ tính không âm của độ đo xác suất. Vì họ biến cố $\{X(t) = j\}_{j \in E}$ lập thành một hệ đầy đủ của không gian mẫu $\Omega$, ta có:
> 
> $$
> \sum_{j \in E} P_{ij}(t) = \sum_{j \in E} \mathbb{P}_i\big(X(t) = j\big) = \mathbb{P}_i\Big(\bigsqcup_{j \in E} \{X(t) = j\}\Big) = \mathbb{P}_i(\Omega) = 1.
> $$
> 
> **(2)** Phân hoạch biến cố $\{X(s+t) = j\}$ theo trạng thái trung gian của quá trình tại thời điểm $s$:
> 
> $$
> P_{ij}(s+t) = \mathbb{P}\big(X(s+t) = j \;\big|\; X(0) = i\big) = \sum_{k \in E} \mathbb{P}\big(X(s+t) = j \;\big|\; X(s) = k,\, X(0) = i\big)\,\mathbb{P}\big(X(s) = k \;\big|\; X(0) = i\big).
> $$
> 
> Theo tính chất Markov tại mốc hiện tại $s$ và tính thuần nhất theo thời gian, với mọi $k \in E$ thỏa $\mathbb{P}_i(X(s) = k) > 0$:
> 
> $$
> \mathbb{P}\big(X(s+t) = j \;\big|\; X(s) = k,\, X(0) = i\big) = \mathbb{P}\big(X(s+t) = j \;\big|\; X(s) = k\big) = P_{kj}(t).
> $$
> 
> (Các số hạng có $P_{ik}(s) = \mathbb{P}_i(X(s) = k) = 0$ bằng $0$ ở cả hai vế.) Thay vào tổng trên:
> 
> $$
> P_{ij}(s+t) = \sum_{k \in E} P_{ik}(s)\,P_{kj}(t),
> $$
> 
> chính là phần tử hàng $i$, cột $j$ của tích ma trận $P(s)P(t)$.

> [!obs] (Đối chiếu cấu trúc với xích Markov rời rạc và quá trình Poisson)
> Phương trình $P(s+t) = P(s)P(t)$ đóng vai trò bản lề kết nối hai lớp quá trình đã biết:
> 
> * **So với xích Markov thời gian rời rạc:** Hệ thức $P(s+t) = P(s)P(t)$ với $s, t \in [0, \infty)$ là sự mở rộng liên tục trực tiếp của phương trình Chapman – Kolmogorov rời rạc $P^{(m+n)} = P^{(m)} P^{(n)}$ với $m, n \in \mathbb{N}$.
> * **So với quá trình Poisson:** Nếu $\{\mu_t, t \ge 0\}$ là họ phân phối gia số của quá trình Poisson thì $\mu_{t+s} = \mu_t * \mu_s$ (phép tích chập phân phối trên $\mathbb{N}$). Khi coi quá trình Poisson $\{N(t), t \ge 0\}$ là một CTMC trên $E = \mathbb{N}$ với $P_{ij}(t) = \mu_t(\{j-i\})$ ($j \ge i$), phép nhân ma trận $P(s+t) = P(s)P(t)$ chính là biểu diễn ma trận của phép tích chập $\mu_{s+t} = \mu_s * \mu_t$.

# III. Cấu trúc kiến tạo, ma trận cường độ và phương trình Kolmogorov

> [!def] (Thời gian lưu lại trạng thái)
> Giả sử CTMC $\{X(t), t \ge 0\}$ ở tại trạng thái $i \in E$ tại thời điểm $0$ (tức $X(0) = i$). **Thời gian lưu lại trạng thái** (*holding time* hay *sojourn time*) tại $i$, ký hiệu $T_i$, là khoảng thời gian tính từ gốc $0$ cho đến lần đầu tiên quá trình rời khỏi trạng thái $i$:
> 
> $$
> T_i := \inf\{t > 0 : X(t) \ne i\}
> $$
> 
> (với quy ước $\inf \emptyset = \infty$). Do quỹ đạo liên tục phải tại $0$, trên $\{X(0) = i\}$ ta luôn có $T_i > 0$ và $\{T_i > t\} = \{X(u) = i \ \forall u \in [0, t]\}$.

> [!prp] (Phân phối mũ của thời gian lưu lại trạng thái)
> Cho $\{X(t), t \ge 0\}$ là một CTMC thuần nhất và $i \in E$ là trạng thái không tức thời (tức $\mathbb{P}_i(T_i > t) > 0$ với mọi $t > 0$ đủ nhỏ). Khi đó tồn tại duy nhất một hằng số $\nu_i \in [0, \infty)$, gọi là **tốc độ rời trạng thái** (*exit rate*) của trạng thái $i$, sao cho:
> 
> * Nếu $\nu_i = 0$: $\mathbb{P}_i(T_i = \infty) = 1$, tức một khi đi vào $i$ thì quá trình ở lại $i$ mãi mãi; khi đó $i$ được gọi là **trạng thái hấp thụ** (*absorbing state*), với $P_{ii}(t) = 1$ với mọi $t \ge 0$.
> * Nếu $\nu_i > 0$: $T_i \sim \text{Exp}(\nu_i)$, và kỳ vọng thời gian lưu lại trạng thái $i$ trước khi chuyển sang trạng thái khác là:
> 
> $$
> \mathbb{E}_i[T_i] = \frac{1}{\nu_i}.
> $$

> [!prf]
> Cố định $s, t \ge 0$. Biến cố $\{T_i > s + t\}$ (quá trình giữ nguyên trạng thái $i$ suốt đoạn $[0, s+t]$) tương đương với giao của hai biến cố: giữ nguyên trạng thái $i$ trên $[0, s]$ và giữ nguyên trạng thái $i$ trên $(s, s+t]$:
> 
> $$
> \{T_i > s + t\} = \{T_i > s\} \cap \big\{X(u) = i \ \forall u \in (s, s+t]\big\}.
> $$
> 
> Khi $\mathbb{P}_i(T_i > s) > 0$, theo định nghĩa xác suất có điều kiện:
> 
> $$
> \mathbb{P}_i(T_i > s + t \mid T_i > s) = \mathbb{P}_i\big(X(u) = i \ \forall u \in (s, s+t] \;\big|\; X(s) = i,\, X(v) = i \ \forall v \in [0, s)\big).
> $$
> 
> Biến cố $\{X(v) = i \ \forall v \in [0, s)\}$ thuộc về lịch sử nghiêm ngặt $\mathcal{F}_{s^-}$. Áp dụng tính chất Markov tại mốc hiện tại $s$ (đối với biến cố tương lai trên $(s, s+t]$) và tính thuần nhất theo thời gian:
> 
> $$
> \mathbb{P}_i(T_i > s + t \mid T_i > s) = \mathbb{P}\big(X(u) = i \ \forall u \in (s, s+t] \;\big|\; X(s) = i\big) = \mathbb{P}_i\big(X(u) = i \ \forall u \in (0, t]\big) = \mathbb{P}_i(T_i > t).
> $$
> 
> Đặt $H(t) = \mathbb{P}_i(T_i > t)$, hệ thức trên viết lại thành $H(s+t) = H(s)H(t)$ với mọi $s, t \ge 0$. Áp dụng mệnh đề **Tính không nhớ và đặc trưng của phân phối mũ**, ta suy ra ngay $T_i = \infty$ hầu chắc chắn ($\nu_i = 0$) hoặc $T_i \sim \text{Exp}(\nu_i)$ với $\nu_i = -\ln H(1) > 0$.

> [!def] (Định nghĩa kiến tạo của Xích Markov thời gian liên tục)
> Một CTMC thuần nhất (không có trạng thái tức thời và không bùng nổ) được xác định hoàn toàn và duy nhất bởi hai thành phần:
> 
> 1. **Họ tốc độ rời trạng thái** $\{\nu_i\}_{i \in E}$ ($\nu_i \in [0, \infty)$): mỗi lần quá trình đi vào trạng thái $i$, thời gian lưu lại $T_i$ tuân theo phân phối $\text{Exp}(\nu_i)$ (với quy ước $\text{Exp}(0) = \delta_\infty$ khi $\nu_i = 0$) và độc lập với toàn bộ lịch sử trước đó.
> 2. **Ma trận xác suất chuyển của xích nhúng** (*embedded jump chain*) $\widetilde{P} = (p_{ij})_{i, j \in E}$: khi hết thời gian lưu lại tại trạng thái $i$ ($\nu_i > 0$), quá trình nhảy sang trạng thái $j \ne i$ với xác suất $p_{ij}$ độc lập với $T_i$ và lịch sử, thỏa mãn:
> 
> $$
> p_{ii} = 0, \qquad p_{ij} \ge 0, \qquad \sum_{j \ne i} p_{ij} = 1 \quad (\forall i \in E \text{ với } \nu_i > 0),
> $$
> 
> (còn khi $\nu_i = 0$, ta quy ước $p_{ii} = 1$ và $p_{ij} = 0$ với $j \ne i$).
> 
> Gọi $S_0 = 0$, $S_n = \sum_{r=1}^n T^{(r)}$ là thời điểm nhảy thứ $n$ (với $T^{(r)}$ là các thời gian lưu liên tiếp). Điều kiện **không bùng nổ** (*non-explosion*) đòi hỏi $\mathbb{P}_i(\lim_{n \to \infty} S_n = \infty) = 1$ với mọi $i \in E$, bảo đảm quá trình chỉ có hữu hạn bước nhảy trên mọi đoạn thời gian hữu hạn $[0, t]$.

> [!obs] (Kế thừa từ định lý kiến tạo quá trình Poisson)
> Định nghĩa kiến tạo trên là sự tổng quát hóa trực tiếp của cấu trúc thời gian trong quá trình Poisson:
> 
> * Trong quá trình Poisson tốc độ $\lambda$, mọi trạng thái $i \in \mathbb{N}$ đều có chung tốc độ rời $\nu_i = \lambda$ và bước nhảy tất định $p_{i, i+1} = 1$.
> * Trong CTMC tổng quát, tốc độ rời $\nu_i$ phụ thuộc vào trạng thái hiện tại $i$, và trạng thái đích $j$ sau bước nhảy được chọn ngẫu nhiên theo ma trận chuyển rời rạc $(p_{ij})$ (gọi là **xích Markov nhúng**, *embedded discrete-time Markov chain*). Tại mọi thời điểm nhảy $S_n$, quá trình tái sinh độc lập với quá khứ (tính chất Markov mạnh).

> [!prp] (Tính chất Markov của xích nhúng rời rạc)
> Cho CTMC thuần nhất $\{X(t), t \ge 0\}$ trên $E$ xác định bởi họ tốc độ rời $\{\nu_i\}_{i \in E}$ và ma trận xác suất nhảy $\widetilde{P} = (p_{ij})_{i, j \in E}$ (không bùng nổ). Gọi $S_0 := 0$ và $S_n := \inf\{t > S_{n-1} : X(t) \ne X(S_{n-1})\}$ ($n \ge 1$) là dãy các **thời điểm nhảy** (*jump times*, quy ước $S_n = \infty$ nếu $X(S_{n-1})$ là trạng thái hấp thụ), với các khoảng thời gian lưu liên tiếp $T^{(n)} := S_n - S_{n-1}$. Đặt $Y_n := X(S_n)$ là trạng thái của quá trình ngay sau bước nhảy thứ $n$ (quy ước $Y_n = Y_{n-1}$ nếu $S_n = \infty$).
> 
> Khi đó, quá trình rời rạc $\{Y_n, n \in \mathbb{N}\}$ là một **xích Markov thời gian rời rạc** thuần nhất trên $E$ với ma trận chuyển một bước $\widetilde{P} = (p_{ij})_{i, j \in E}$ (trong đó $p_{ii} = 0$ nếu $\nu_i > 0$, và $p_{ii} = 1$ nếu $\nu_i = 0$):
> 
> $$
> \mathbb{P}\big(Y_{n+1} = j \;\big|\; Y_n = i, Y_{n-1} = i_{n-1}, \dots, Y_0 = i_0\big) = p_{ij}, \qquad \forall n \in \mathbb{N},\ \forall i, j \in E.
> $$

> [!prf]
> Từ **Định nghĩa kiến tạo của Xích Markov thời gian liên tục**, tại mỗi bước nhảy thứ $r \ge 1$ xuất phát từ trạng thái $Y_{r-1} = i_{r-1}$ (với $\nu_{i_{r-1}} > 0$), thời gian lưu $T^{(r)} \sim \text{Exp}(\nu_{i_{r-1}})$ và trạng thái kế tiếp $Y_r = i_r$ (chọn theo phân phối $p_{i_{r-1} i_r}$) độc lập nhau và độc lập với toàn bộ lịch sử $(Y_0, T^{(1)}, Y_1, \dots, T^{(r-1)}, Y_{r-1})$. Áp dụng quy tắc nhân xác suất liên tiếp qua $n$ bước nhảy đầu tiên, với mọi $t_1, \dots, t_n \ge 0$ và mọi $i_0, \dots, i_n \in E$ (nếu $i_{r-1}$ hấp thụ thì $\nu_{i_{r-1}} = 0$, $p_{i_{r-1} i_{r-1}} = 1$ và quy ước $e^{-0 \cdot t_r} = 1$):
> 
> $$
> \mathbb{P}_{i_0}\big(T^{(1)} > t_1, Y_1 = i_1, \dots, T^{(n)} > t_n, Y_n = i_n\big) = \prod_{r=1}^n \Big(e^{-\nu_{i_{r-1}} t_r} p_{i_{r-1} i_r}\Big).
> $$
> 
> Cho $t_1 = t_2 = \dots = t_n = 0$ trong đẳng thức trên (lưu ý $\mathbb{P}(T^{(r)} > 0) = 1$), ta thu được phân phối đồng thời của $n$ bước đầu tiên của chuỗi $\{Y_n\}$:
> 
> $$
> \mathbb{P}_{i_0}\big(Y_1 = i_1, \dots, Y_n = i_n\big) = p_{i_0 i_1} p_{i_1 i_2} \cdots p_{i_{n-1} i_n}.
> $$
> 
> Theo đặc trưng phân phối đồng thời của xích Markov rời rạc, $\{Y_n, n \in \mathbb{N}\}$ là một xích Markov thuần nhất trên $E$ với ma trận chuyển một bước $\widetilde{P} = (p_{ij})_{i, j \in E}$.

> [!prp] (Độc lập có điều kiện của các thời gian lưu theo quỹ đạo xích nhúng)
> Giữ nguyên các ký hiệu của **Tính chất Markov của xích nhúng rời rạc**. Khi biết trước quỹ đạo trạng thái của xích nhúng $(Y_0 = i_0, Y_1 = i_1, \dots, Y_n = i_n)$ với $\nu_{i_r} > 0$ ($\forall r = 0, \dots, n - 1$) và $p_{i_0 i_1} \cdots p_{i_{n-1} i_n} > 0$, các khoảng thời gian lưu $T^{(1)}, T^{(2)}, \dots, T^{(n)}$ là các biến ngẫu nhiên **độc lập có điều kiện** và tuân theo phân phối Mũ tương ứng:
> 
> $$
> \mathbb{P}_{i_0}\big(T^{(1)} > t_1, \dots, T^{(n)} > t_n \;\big|\; Y_1 = i_1, \dots, Y_n = i_n\big) = \prod_{r=1}^n e^{-\nu_{i_{r-1}} t_r}, \qquad \forall t_1, \dots, t_n \ge 0.
> $$

> [!prf]
> Từ hai biểu thức phân phối đồng thời đã thiết lập trong chứng minh của **Tính chất Markov của xích nhúng rời rạc**, áp dụng định nghĩa xác suất có điều kiện ta có với mọi $t_1, \dots, t_n \ge 0$:
> 
> $$
> \begin{array}{l}
> \mathbb{P}_{i_0}\big(T^{(1)} > t_1, \dots, T^{(n)} > t_n \;\big|\; Y_1 = i_1, \dots, Y_n = i_n\big) \\[8pt]
> \qquad = \dfrac{\mathbb{P}_{i_0}\big(T^{(1)} > t_1, Y_1 = i_1, \dots, T^{(n)} > t_n, Y_n = i_n\big)}{\mathbb{P}_{i_0}\big(Y_1 = i_1, \dots, Y_n = i_n\big)} \\[14pt]
> \qquad = \dfrac{\displaystyle\prod_{r=1}^n \Big(e^{-\nu_{i_{r-1}} t_r} p_{i_{r-1} i_r}\Big)}{\displaystyle\prod_{r=1}^n p_{i_{r-1} i_r}} \\[16pt]
> \qquad = \displaystyle\prod_{r=1}^n e^{-\nu_{i_{r-1}} t_r}.
> \end{array}
> $$
> 
> Lấy $t_k = 0$ cho mọi $k \ne r$ cho thấy xác suất đuôi biên có điều kiện của từng biến $T^{(r)}$ là $\mathbb{P}_{i_0}(T^{(r)} > t_r \mid Y_1 = i_1, \dots, Y_n = i_n) = e^{-\nu_{i_{r-1}} t_r}$, tức $T^{(r)} \sim \text{Exp}(\nu_{i_{r-1}})$, và phân phối đuôi đồng thời tách thành tích các phân phối đuôi biên, chứng tỏ $T^{(1)}, \dots, T^{(n)}$ độc lập có điều kiện.

> [!def] (Ma trận cường độ chuyển - Ma trận sinh vô cùng bé)
> Cho CTMC thuần nhất xác định bởi các tốc độ rời $\{\nu_i\}_{i \in E}$ và xác suất nhảy $\{p_{ij}\}_{i, j \in E}$. Với mỗi cặp trạng thái phân biệt $i \ne j$, **tốc độ chuyển tức thời** (*transition rate*) từ $i$ sang $j$ được định nghĩa bởi:
> 
> $$
> q_{ij} := \nu_i p_{ij} \ge 0 \qquad (i \ne j),
> $$
> 
> và phần tử trên đường chéo chính được đặt bằng:
> 
> $$
> q_{ii} := -\nu_i = -\sum_{j \ne i} q_{ij} \le 0 \qquad (\forall i \in E).
> $$
> 
> Ma trận $Q = (q_{ij})_{i, j \in E}$ được gọi là **ma trận cường độ chuyển** (*transition rate matrix*), **ma trận sinh (vô cùng bé)** (*(infinitesimal) generator matrix*) hay một **$Q$-matrix** của CTMC, đặc trưng bởi hai điều kiện: $q_{ij} \ge 0$ với mọi $i \ne j$ và $\sum_{j \in E} q_{ij} = 0$ với mọi $i \in E$ (tức $Q\mathbf{1} = \mathbf{0}$).

> [!prp] (Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov)
> Giả sử CTMC thuần nhất $\{X(t), t \ge 0\}$ trên $E$ có tốc độ rời bị chặn đều: $\Lambda := \sup_{i \in E} \nu_i < \infty$ (điều này luôn thỏa mãn khi $E$ hữu hạn). Khi đó:
> 
> 1. **Khai triển tiệm cận khi $h \to 0^+$ (tốc độ chuyển tức thời):**
> 
> $$
> \begin{gathered}
> P_{ij}(h) = q_{ij} h + o(h) \iff \lim_{h \to 0^+} \frac{P_{ij}(h) - P_{ij}(0)}{h} = q_{ij} \quad (\forall i \ne j), \\[6pt]
> P_{ii}(h) = 1 - \nu_i h + o(h) \iff \lim_{h \to 0^+} \frac{P_{ii}(h) - P_{ii}(0)}{h} = q_{ii} = -\nu_i, \\[6pt]
> \mathbb{P}_i\big(\text{có từ } 2 \text{ bước nhảy trở lên trong } (0, h]\big) = o(h),
> \end{gathered}
> $$
> 
> trong đó các phần dư $o(h)$ hội tụ về $0$ khi chia cho $h$ một cách đều theo mọi $i, j \in E$. Dưới dạng ma trận bị chặn đều (hoặc trên $E$ hữu hạn): $Q = \lim_{h \to 0^+} \dfrac{P(h) - I}{h}$.
> 
> 2. **Hệ phương trình vi phân Kolmogorov:** Với mọi $t \ge 0$ và mọi $i, j \in E$, hàm $t \mapsto P_{ij}(t)$ khả vi và thỏa mãn:
>    * **Phương trình Kolmogorov tiến** (*Kolmogorov forward equations*):
> $$
> P'_{ij}(t) = \sum_{k \in E} P_{ik}(t) q_{kj} \iff \frac{d}{dt}P(t) = P(t) Q,
> $$
>    * **Phương trình Kolmogorov lùi** (*Kolmogorov backward equations*):
> 
> $$
> P'_{ij}(t) = \sum_{k \in E} q_{ik} P_{kj}(t) \iff \frac{d}{dt}P(t) = Q P(t).
> $$

> [!prf]
> **(1)** Với $X(0) = i$, gọi $S_1 = T^{(1)} \sim \text{Exp}(\nu_i)$ là thời điểm nhảy đầu tiên và $S_2 = T^{(1)} + T^{(2)}$ là thời điểm nhảy thứ hai. Vì mỗi $T^{(r)}$ bị chặn dưới ngẫu nhiên bởi biến $\text{Exp}(\Lambda)$, xác suất có ít nhất hai bước nhảy trong $(0, h]$ thỏa mãn:
> 
> $$
> \mathbb{P}_i(S_2 \le h) \le \mathbb{P}\big(\text{Poisson}(\Lambda h) \ge 2\big) = 1 - e^{-\Lambda h} - \Lambda h e^{-\Lambda h} \le \frac{(\Lambda h)^2}{2} = o(h),
> $$
> 
> đều theo $i \in E$. Do đó:
> 
> * Xác suất ở tại $i$ lúc $h$ bằng xác suất không nhảy lần nào cộng với xác suất nhảy ít nhất 2 lần rồi quay lại $i$:
> 
> $$
> P_{ii}(h) = \mathbb{P}_i(S_1 > h) + \mathbb{P}_i(S_2 \le h,\, X(h) = i) = e^{-\nu_i h} + o(h) = 1 - \nu_i h + o(h).
> $$
> 
> * Với $j \ne i$, biến cố $\{X(h) = j\}$ phân hoạch thành nhảy đúng 1 lần sang $j$ và nhảy ít nhất 2 lần:
> 
> $$
> \begin{aligned}
> P_{ij}(h) &= \mathbb{P}_i(S_1 \le h < S_2,\, X(S_1) = j) + \mathbb{P}_i(S_2 \le h,\, X(h) = j) \\
> &= p_{ij} \int_0^h \nu_i e^{-\nu_i u} e^{-\nu_j(h-u)}\,du + o(h).
> \end{aligned}
> $$
> 
> Vì $e^{-\Lambda h} \le e^{-\nu_i u} e^{-\nu_j(h-u)} \le 1$ với $u \in [0, h]$, tích phân trên nằm giữa $\nu_i h e^{-\Lambda h}$ và $\nu_i h$, nên bằng $\nu_i h + o(h)$. Nhân với $p_{ij}$ cho $P_{ij}(h) = \nu_i p_{ij} h + o(h) = q_{ij} h + o(h)$ đều theo $i, j$. Chia hai vế cho $h$ (sau khi trừ $P_{ij}(0) = \delta_{\{i=j\}}$) và cho $h \to 0^+$ cho công thức đạo hàm tại $0$.
> 
> **(2)** *Chứng minh phương trình Kolmogorov tiến:* Áp dụng **Tính chất ma trận ngẫu nhiên và phương trình Chapman – Kolmogorov liên tục** tại mốc $t$ và tách riêng số hạng $k = j$:
> 
> $$
> P_{ij}(t+h) = \sum_{k \in E} P_{ik}(t) P_{kj}(h) = P_{ij}(t) P_{jj}(h) + \sum_{k \ne j} P_{ik}(t) P_{kj}(h).
> $$
> 
> Trừ hai vế cho $P_{ij}(t)$ rồi chia cho $h > 0$:
> 
> $$
> \frac{P_{ij}(t+h) - P_{ij}(t)}{h} = P_{ij}(t)\frac{P_{jj}(h) - 1}{h} + \sum_{k \ne j} P_{ik}(t)\frac{P_{kj}(h)}{h}.
> $$
> 
> Cho $h \to 0^+$, nhờ tính đều của $o(h)$ trong khẳng định (1) (hoặc tổng hữu hạn khi $E$ hữu hạn) và $\sum_{k \ne j} P_{ik}(t) \le 1$, ta thu được đạo hàm phải:
> 
> $$
> P'_{ij}(t) = P_{ij}(t) q_{jj} + \sum_{k \ne j} P_{ik}(t) q_{kj} = \sum_{k \in E} P_{ik}(t) q_{kj} = \big(P(t)Q\big)_{ij}.
> $$
> 
> Lập luận tương tự cho sai phân lùi $\frac{P_{ij}(t) - P_{ij}(t-h)}{h} = \sum_{k \in E} P_{ik}(t-h)\frac{P_{kj}(h) - \delta_{\{k=j\}}}{h}$ khi $0 < h < t$ kết hợp tính liên tục đều của $P_{ik}(\cdot)$ (suy ra từ $|P_{ik}(t) - P_{ik}(t-h)| \le 1 - P_{ii}(h) + \sum_{r \ne i} P_{ir}(h) \le 2\Lambda h \to 0$) cho đạo hàm trái trùng với đạo hàm phải. Ở cấp độ ma trận (khi $E$ hữu hạn hoặc $\|Q\|_\infty < \infty$), phép biến đổi trên chính là:
> 
> $$
> P'(t) = \lim_{h \to 0} \frac{P(t+h) - P(t)}{h} = \lim_{h \to 0} \frac{P(t)P(h) - P(t)}{h} = P(t)\left(\lim_{h \to 0} \frac{P(h) - P(0)}{h}\right) = P(t)Q.
> $$
> 
> *Chứng minh phương trình Kolmogorov lùi:* Đảo thứ tự phân hoạch trong phương trình Chapman – Kolmogorov thành $P_{ij}(t+h) = \sum_{k \in E} P_{ik}(h) P_{kj}(t) = P_{ii}(h)P_{ij}(t) + \sum_{k \ne i} P_{ik}(h)P_{kj}(t)$, trừ hai vế cho $P_{ij}(t)$, chia cho $h$ và cho $h \to 0$ thu được hoàn toàn đối xứng:
> 
> $$
> P'_{ij}(t) = q_{ii} P_{ij}(t) + \sum_{k \ne i} q_{ik} P_{kj}(t) = \sum_{k \in E} q_{ik} P_{kj}(t) \iff P'(t) = QP(t).
> $$

> [!prp] (Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận)
> Cho ma trận $Q = (q_{ij})_{i, j \in E}$ có chuẩn hàng hữu hạn $\|Q\|_\infty < \infty$ (đặc biệt đúng với mọi ma trận vuông khi $E$ hữu hạn). Với mỗi $t \ge 0$, định nghĩa họ ma trận $\{P(t)\}_{t \ge 0}$ bởi chuỗi hàm mũ ma trận:
> 
> $$
> P(t) := e^{tQ} = \sum_{n=0}^\infty \frac{t^n}{n!} Q^n.
> $$
> 
> Khi đó $\{P(t)\}_{t \ge 0}$ thỏa mãn đồng thời bốn tính chất giải tích sau:
> 
> 1. **Tính chất nửa nhóm:** $P(s + t) = P(s)P(t)$ với mọi $s, t \ge 0$, và $P(0) = I$.
> 2. **Nghiệm duy nhất của phương trình Kolmogorov tiến:** $(P(t))_{t \ge 0}$ là nghiệm duy nhất của bài toán giá trị đầu
> 
> $$
> \frac{d}{dt}P(t) = P(t)Q, \qquad P(0) = I.
> $$
> 
> 3. **Nghiệm duy nhất của phương trình Kolmogorov lùi:** $(P(t))_{t \ge 0}$ là nghiệm duy nhất của bài toán giá trị đầu
> 
> $$
> \frac{d}{dt}P(t) = QP(t), \qquad P(0) = I.
> $$
> 
> 4. **Đạo hàm bậc cao tại $t = 0$:** Với mọi số nguyên $k \in \mathbb{N}$ và mọi $t \ge 0$, $\dfrac{d^k}{dt^k}P(t) = Q^k P(t) = P(t) Q^k$; nói riêng tại $t = 0$:
> 
> $$
> \left.\frac{d^k}{dt^k}P(t)\right|_{t=0} = Q^k.
> $$

> [!prf]
> **1. Chứng minh tính chất nửa nhóm:**  
> Tại $t = 0$, $P(0) = e^{0 \cdot Q} = Q^0 = I$. Với mọi $s, t \ge 0$, hai ma trận $sQ$ và $tQ$ giao hoán với nhau vì $(sQ)(tQ) = st Q^2 = (tQ)(sQ)$. Áp dụng **Chuẩn hàng và sự hội tụ của hàm mũ ma trận** (mục 3), ta thu được:
> 
> $$
> P(s + t) = e^{(s+t)Q} = e^{sQ + tQ} = e^{sQ} e^{tQ} = P(s)P(t).
> $$
> 
> **2. Chứng minh nghiệm duy nhất của phương trình Kolmogorov tiến:**  
> *Sự thỏa mãn:* Cũng theo **Chuẩn hàng và sự hội tụ của hàm mũ ma trận** (mục 2 và 3), chuỗi lũy thừa $P(t) = \sum_{n=0}^\infty \frac{t^n}{n!} Q^n$ hội tụ đều theo chuẩn $\|\cdot\|_\infty$ trên mọi đoạn hữu hạn $[0, T]$, nên ta được phép lấy đạo hàm từng số hạng theo $t$:
> 
> $$
> \frac{d}{dt}P(t) = \sum_{n=1}^\infty \frac{t^{n-1}}{(n-1)!} Q^n = \left(\sum_{n=1}^\infty \frac{t^{n-1}}{(n-1)!} Q^{n-1}\right) Q = \left(\sum_{m=0}^\infty \frac{t^m}{m!} Q^m\right) Q = P(t)Q,
> $$
> 
> với điều kiện đầu $P(0) = I$.
> 
> *Tính duy nhất:* Giả sử $(R(t))_{t \ge 0}$ là một họ ma trận khả vi bất kỳ thỏa mãn $\frac{d}{dt}R(t) = R(t)Q$ và $R(0) = I$ (với $\|R(t)\|_\infty$ bị chặn trên từng đoạn hữu hạn). Xét hàm ma trận phụ trợ $F(t) := R(t) e^{-tQ}$ với $t \ge 0$. Áp dụng quy tắc đạo hàm của tích hai hàm ma trận khả vi và hệ thức $\frac{d}{dt}e^{-tQ} = -Q e^{-tQ}$:
> 
> $$
> \begin{aligned}
> F'(t) &= R'(t) e^{-tQ} + R(t)\frac{d}{dt}\big(e^{-tQ}\big) \\
> &= \big(R(t)Q\big) e^{-tQ} + R(t)\big(-Q e^{-tQ}\big) \\
> &= \big(R(t)Q - R(t)Q\big) e^{-tQ} = \mathbf{0}, \qquad \forall t \ge 0.
> \end{aligned}
> $$
> 
> Vì $F'(t) = \mathbf{0}$ với mọi $t \ge 0$ nên $F(t)$ là ma trận hằng theo $t$, tức là:
> 
> $$
> R(t) e^{-tQ} = F(t) = F(0) = R(0) e^{0 \cdot Q} = I \cdot I = I, \qquad \forall t \ge 0.
> $$
> 
> Nhân hai vế bên phải với $e^{tQ}$ và sử dụng $e^{-tQ} e^{tQ} = I$ (từ **Chuẩn hàng và sự hội tụ của hàm mũ ma trận**), ta suy ra:
> 
> $$
> R(t) = R(t)\big(e^{-tQ} e^{tQ}\big) = \big(R(t) e^{-tQ}\big) e^{tQ} = I \cdot e^{tQ} = e^{tQ} = P(t), \qquad \forall t \ge 0.
> $$
> 
> Vậy nghiệm của phương trình Kolmogorov tiến là duy nhất.
> 
> **3. Chứng minh nghiệm duy nhất của phương trình Kolmogorov lùi:**  
> Trong khai triển đạo hàm từng số hạng ở mục 2, tách nhân tử $Q$ sang bên trái ($Q^n = Q \cdot Q^{n-1}$) thu được ngay $\frac{d}{dt}P(t) = Q P(t)$ với $P(0) = I$. Về tính duy nhất, giả sử $R(t)$ thỏa mãn $R'(t) = Q R(t)$ và $R(0) = I$; xét hàm phụ trợ $G(t) := e^{-tQ} R(t)$ và lấy đạo hàm:
> 
> $$
> G'(t) = \big(-e^{-tQ} Q\big) R(t) + e^{-tQ} R'(t) = e^{-tQ}\big(-Q R(t) + Q R(t)\big) = \mathbf{0}, \qquad \forall t \ge 0.
> $$
> 
> Do đó $e^{-tQ} R(t) = G(0) = I$; nhân hai vế bên trái với $e^{tQ}$ cho $R(t) = e^{tQ} = P(t)$.
> 
> **4. Chứng minh công thức đạo hàm bậc cao tại $t = 0$:**  
> Ta chứng minh bằng quy nạp theo $k \in \mathbb{N}$ rằng $\frac{d^k}{dt^k}P(t) = Q^k P(t) = P(t) Q^k$ với mọi $t \ge 0$:
> * Với $k = 0$: $\frac{d^0}{dt^0}P(t) = P(t) = I \cdot P(t) = Q^0 P(t)$ (đúng).
> * Giả sử đẳng thức đúng với bậc $k \ge 0$, tức $\frac{d^k}{dt^k}P(t) = Q^k P(t)$. Lấy đạo hàm hai vế theo $t$ và sử dụng phương trình Kolmogorov lùi $P'(t) = Q P(t)$:
> 
> $$
> \frac{d^{k+1}}{dt^{k+1}}P(t) = \frac{d}{dt}\big(Q^k P(t)\big) = Q^k P'(t) = Q^k \big(Q P(t)\big) = Q^{k+1} P(t).
> $$
> 
> (Tương tự từ $P'(t) = P(t)Q$ suy ra $\frac{d^k}{dt^k}P(t) = P(t)Q^k$.) Thay $t = 0$ vào đẳng thức trên và sử dụng $P(0) = I$, ta thu được:
> 
> $$
> \left.\frac{d^k}{dt^k}P(t)\right|_{t=0} = Q^k P(0) = Q^k I = Q^k.
> $$

> [!thm] (Đặc trưng tương đương của Q-matrix qua tính ngẫu nhiên của hàm mũ ma trận)
> Cho không gian trạng thái $E$ hữu hạn (hoặc tổng quát, cho ma trận $Q = (q_{ij})_{i, j \in E}$ có chuẩn hàng hữu hạn $\|Q\|_\infty < \infty$). Ma trận $Q$ là một **$Q$-matrix** (tức thỏa mãn $q_{ij} \ge 0$ với mọi $i \ne j$ và $\sum_{j \in E} q_{ij} = 0$ với mọi $i \in E$) **khi và chỉ khi** $P(t) := e^{tQ}$ là một **ma trận ngẫu nhiên** với mọi $t \ge 0$ (tức $P_{ij}(t) \ge 0$ với mọi $i, j \in E$ và $\sum_{j \in E} P_{ij}(t) = 1$ với mọi $i \in E$).

> [!prf]
> **Chiều thuận ($\implies$):** Giả sử $Q$ là một $Q$-matrix thỏa $\|Q\|_\infty < \infty$. Ta kiểm tra hai điều kiện của ma trận ngẫu nhiên đối với $P(t) = e^{tQ}$ với mọi $t \ge 0$:
> 
> 1. *Tính không âm của các phần tử ($P_{ij}(t) \ge 0$):*  
>    Đặt $c := \sup_{i \in E} (-q_{ii})$. Vì $-q_{ii} = |q_{ii}| \le \|Q\|_\infty < \infty$ và $q_{ii} \le 0$ nên $0 \le c < \infty$. Xét ma trận dịch chuyển $B := Q + cI$:
>    * Với $i \ne j$: $B_{ij} = q_{ij} + 0 = q_{ij} \ge 0$.
>    * Với $i = j$: $B_{ii} = q_{ii} + c \ge q_{ii} + (-q_{ii}) = 0$.
>    
>    Như vậy mọi phần tử của $B$ đều không âm ($B_{ij} \ge 0$ với mọi $i, j \in E$). Bằng quy nạp, lũy thừa $B^n$ cũng có mọi phần tử không âm với mọi $n \ge 0$. Với $t \ge 0$, vì $\frac{t^n}{n!} \ge 0$ nên chuỗi $e^{tB} = \sum_{n=0}^\infty \frac{t^n}{n!} B^n$ có mọi phần tử không âm: $(e^{tB})_{ij} \ge 0$.
>    
>    Mặt khác, vì $Q$ và $-cI$ giao hoán với nhau ($Q(-cI) = -cQ = (-cI)Q$), áp dụng **Chuẩn hàng và sự hội tụ của hàm mũ ma trận** (mục 3) ta tách được:
>    
>    $$
>    P(t) = e^{tQ} = e^{-ctI + t(Q + cI)} = e^{-ctI} e^{tB} = e^{-ct} e^{tB}.
>    $$
>    
>    Do $e^{-ct} > 0$ và $(e^{tB})_{ij} \ge 0$, suy ra $P_{ij}(t) = e^{-ct}(e^{tB})_{ij} \ge 0$ với mọi $i, j \in E$ và mọi $t \ge 0$.
> 
> 2. *Tính tổng mỗi hàng bằng $1$ ($\sum_{j \in E} P_{ij}(t) = 1$):*  
>    Điều kiện $\sum_{j \in E} q_{ij} = 0$ ($\forall i \in E$) viết gọn dưới dạng vector cột $\mathbf{1} = (1, 1, \dots)^\top$ là $Q\mathbf{1} = \mathbf{0}$. Bằng quy nạp theo $n \ge 1$, nếu $Q^{n-1}\mathbf{1} = \mathbf{0}$ thì $Q^n \mathbf{1} = Q(Q^{n-1}\mathbf{1}) = Q\mathbf{0} = \mathbf{0}$. Nhân chuỗi $P(t) = I + \sum_{n=1}^\infty \frac{t^n}{n!}Q^n$ với vector $\mathbf{1}$ (hoán đổi tổng hợp lệ nhờ sự hội tụ tuyệt đối theo chuẩn $\|\cdot\|_\infty$):
>    
>    $$
>    P(t)\mathbf{1} = I\mathbf{1} + \sum_{n=1}^\infty \frac{t^n}{n!} \big(Q^n \mathbf{1}\big) = \mathbf{1} + \sum_{n=1}^\infty \frac{t^n}{n!} \mathbf{0} = \mathbf{1},
>    $$
>    
>    tức là $\sum_{j \in E} P_{ij}(t) = 1$ với mọi $i \in E$.
> 
> Kết hợp (1) và (2), $P(t) = e^{tQ}$ là ma trận ngẫu nhiên với mọi $t \ge 0$.
> 
> **Chiều đảo ($\impliedby$):** Giả sử $P(t) = e^{tQ}$ là một ma trận ngẫu nhiên với mọi $t \ge 0$, nghĩa là $P_{ij}(t) \ge 0$ ($\forall i, j \in E$) và $\sum_{j \in E} P_{ij}(t) = 1$ ($\forall i \in E$). Theo **Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận** (mục 4 với $k = 1$), ma trận $Q$ chính là đạo hàm phải của $P(t)$ tại $t = 0$:
> 
> $$
> Q = \left.\frac{d}{dt}P(t)\right|_{t=0} = \lim_{h \to 0^+} \frac{P(h) - P(0)}{h} = \lim_{h \to 0^+} \frac{P(h) - I}{h}.
> $$
> 
> Xét từng phần tử của giới hạn trên khi $h \to 0^+$:
> * **Với $i \ne j$:** Vì $I_{ij} = 0$ và $P_{ij}(h) \ge 0$ với mọi $h > 0$, thương sai phân $\dfrac{P_{ij}(h)}{h} \ge 0$. Qua giới hạn khi $h \to 0^+$ bảo toàn dấu bất đẳng thức không nghiêm ngặt, ta được:
> 
> $$
> q_{ij} = \lim_{h \to 0^+} \frac{P_{ij}(h)}{h} \ge 0.
> $$
> 
> * **Tổng theo hàng $i \in E$:** Với mọi $h > 0$, vì $P(h)$ là ma trận ngẫu nhiên nên $\sum_{j \in E} P_{ij}(h) = 1$, đồng thời $\sum_{j \in E} I_{ij} = 1$. Nhờ sự hội tụ đều theo chuẩn $\|\cdot\|_\infty$ của $\frac{P(h) - I}{h} \to Q$, ta lấy tổng theo $j \in E$ trước khi qua giới hạn:
> 
> $$
> \sum_{j \in E} q_{ij} = \lim_{h \to 0^+} \sum_{j \in E} \frac{P_{ij}(h) - I_{ij}}{h} = \lim_{h \to 0^+} \frac{\sum_{j \in E} P_{ij}(h) - 1}{h} = \lim_{h \to 0^+} \frac{1 - 1}{h} = 0.
> $$
> 
> Vậy $Q$ thỏa mãn đầy đủ hai điều kiện của một $Q$-matrix.

> [!prp] (Tiến hóa phân phối trạng thái vô điều kiện)
> Cho CTMC thuần nhất $\{X(t), t \ge 0\}$ trên $E$ với họ ma trận chuyển $\{P(t), t \ge 0\}$ và ma trận sinh $Q$ ($\|Q\|_\infty < \infty$). Đặt $\lambda^{(0)} = (\lambda_i^{(0)})_{i \in E}$ là vector hàng biểu diễn **phân phối ban đầu** ($\lambda_i^{(0)} = \mathbb{P}(X(0) = i)$), và $\lambda^{(t)} = (\lambda_j^{(t)})_{j \in E}$ là vector hàng biểu diễn **phân phối vô điều kiện** tại thời điểm $t \ge 0$ ($\lambda_j^{(t)} = \mathbb{P}(X(t) = j)$). Khi đó:
> 
> 1. Với mọi $t \ge 0$:
> 
> $$
> \lambda_j^{(t)} = \sum_{i \in E} \lambda_i^{(0)} P_{ij}(t) \iff \lambda^{(t)} = \lambda^{(0)} P(t) = \lambda^{(0)} e^{tQ}.
> $$
> 
> 2. Vector hàm $t \mapsto \lambda^{(t)}$ thỏa mãn phương trình vi phân tuyến tính $\dfrac{d}{dt}\lambda^{(t)} = \lambda^{(t)} Q$ với điều kiện đầu $\lambda^{(0)}$.

> [!prf]
> **(1)** Cố định $t \ge 0$ và $j \in E$. Họ các biến cố xuất phát $\{X(0) = i\}_{i \in E}$ đôi một xung khắc và phủ kín không gian mẫu $\Omega$, lập thành một hệ đầy đủ. Áp dụng công thức xác suất toàn phần cho biến cố $\{X(t) = j\}$:
> 
> $$
> \lambda_j^{(t)} = \mathbb{P}(X(t) = j) = \sum_{i \in E} \mathbb{P}(X(0) = i)\,\mathbb{P}\big(X(t) = j \;\big|\; X(0) = i\big) = \sum_{i \in E} \lambda_i^{(0)} P_{ij}(t)
> $$
> 
> (các số hạng có $\lambda_i^{(0)} = 0$ bằng $0$ ở cả hai vế). Biểu thức vế phải chính là tọa độ thứ $j$ của tích giữa vector hàng $\lambda^{(0)}$ và ma trận $P(t) = e^{tQ}$, nên $\lambda^{(t)} = \lambda^{(0)} P(t) = \lambda^{(0)} e^{tQ}$.
> 
> **(2)** Lấy đạo hàm theo $t$ của $\lambda^{(t)} = \lambda^{(0)} P(t)$ (hợp lệ nhờ $\sum_{i \in E} \lambda_i^{(0)} = 1$ và tính hội tụ đều theo chuẩn hàng của $P'(t)$) rồi thay phương trình Kolmogorov tiến $P'(t) = P(t)Q$ từ **Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận**:
> 
> $$
> \frac{d}{dt}\lambda^{(t)} = \lambda^{(0)} P'(t) = \lambda^{(0)} P(t) Q = \lambda^{(t)} Q.
> $$

> [!rem] (So sánh ma trận sinh $Q$ với sai phân $P - I$ và khối $Q$ chính tắc)
> 1. **Đối ngẫu với xích Markov thời gian rời rạc:** Trên trục thời gian rời rạc, toán tử sinh động lực tương ứng với $Q = P'(0)$ là ma trận sai phân một bước $L := P - I$ (ngoài đường chéo $L_{ij} = p_{ij} \ge 0$, trên đường chéo $L_{ii} = -(1 - p_{ii}) \le 0$, tổng hàng bằng $0$), với phương trình tiến hóa $\Delta P^{(n)} = L P^{(n)}$ và nghiệm $P^{(n)} = (I + L)^n$. Về mặt trực quan, $Q$ đóng vai trò **vận tốc dòng chảy xác suất** giữa các trạng thái.
> 2. **Tránh nhầm ký hiệu với dạng chính tắc trong DTMC:** Trong bài toán hấp thụ của xích Markov rời rạc, ký hiệu $Q$ thường dùng để chỉ khối ma trận xác suất chuyển con thu hẹp trên tập trạng thái thoáng qua $E_0$ (có $0 \le Q_{ij} \le 1$ và tổng hàng $\le 1$). Trong CTMC, $Q$ là ma trận tốc độ trên toàn không gian $E$ với đường chéo âm và tổng hàng bằng $0$.

> [!prp] (Phân phối dừng và phương trình cân bằng của Xích Markov thời gian liên tục)
> Cho CTMC thuần nhất $\{X(t), t \ge 0\}$ với họ ma trận chuyển $\{P(t), t \ge 0\}$ và ma trận cường độ chuyển $Q = (q_{ij})_{i,j \in E}$ (với $\sup_{i \in E} \nu_i < \infty$). Một phân phối xác suất $\pi = (\pi_i)_{i \in E}$ ($\pi_i \ge 0$, $\sum_{i \in E} \pi_i = 1$) được gọi là **phân phối dừng** (*stationary distribution*) nếu $\pi P(t) = \pi$ với mọi $t \ge 0$. Khi đó:
> 
> 1. **Phương trình cân bằng toàn cục (cân bằng dòng):** $\pi$ là phân phối dừng khi và chỉ khi $\pi Q = 0$, tức là tại mọi trạng thái $j \in E$, tổng dòng xác suất rời khỏi $j$ bằng tổng dòng xác suất đi vào $j$:
> 
> $$
> \pi_j \nu_j = \sum_{i \ne j} \pi_i q_{ij}, \qquad \forall j \in E.
> $$
> 
> 2. **Phương trình cân bằng chi tiết (tính đảo ngược):** Nếu $\pi$ thỏa mãn:
> 
> $$
> \pi_i q_{ij} = \pi_j q_{ji}, \qquad \forall i, j \in E,
> $$
> 
> thì $\pi$ là một phân phối dừng và CTMC tương ứng được gọi là **đảo ngược được theo thời gian** (*time-reversible*).

> [!prf]
> **(1)** Nếu $\pi P(t) = \pi$ với mọi $t \ge 0$, lấy đạo hàm hai vế tại $t = 0$ theo **Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov**:
> 
> $$
> 0 = \left.\frac{d}{dt}\big(\pi P(t)\big)\right|_{t=0} = \pi P'(0) = \pi Q,
> $$
> 
> tương đương với $\sum_{i \in E} \pi_i q_{ij} = 0 \iff \pi_j (-q_{jj}) = \sum_{i \ne j} \pi_i q_{ij} \iff \pi_j \nu_j = \sum_{i \ne j} \pi_i q_{ij}$. Ngược lại, nếu $\pi Q = 0$ thì từ phương trình Kolmogorov tiến $P'(t) = P(t)Q$ ta có $\frac{d}{dt}(\pi P(t)) = \pi P(t) Q = 0$ (nhờ tính bị chặn đều của $Q$), nên $\pi P(t) = \pi P(0) = \pi$ với mọi $t \ge 0$.
> 
> **(2)** Cộng hai vế của $\pi_i q_{ij} = \pi_j q_{ji}$ theo mọi $i \ne j$:
> 
> $$
> \sum_{i \ne j} \pi_i q_{ij} = \pi_j \sum_{i \ne j} q_{ji} = \pi_j \nu_j,
> $$
> 
> suy ra $\pi$ thỏa mãn phương trình cân bằng toàn cục ở mục (1) và do đó là phân phối dừng.

> [!prp] (Quá trình Poisson dưới góc nhìn Xích Markov thời gian liên tục)
> Quá trình Poisson $\{N(t), t \ge 0\}$ với tốc độ $\lambda > 0$ là một CTMC thuần nhất trên không gian trạng thái $E = \mathbb{N} = \{0, 1, 2, \dots\}$ xác định bởi:
> 
> * Tốc độ rời trạng thái hằng: $\nu_i = \lambda$ với mọi $i \ge 0$;
> * Ma trận xác suất nhảy tất định: $p_{i, i+1} = 1$ và $p_{ij} = 0$ với $j \ne i + 1$;
> * Tốc độ chuyển: $q_{i, i+1} = \lambda$, $q_{ii} = -\lambda$, và $q_{ij} = 0$ với $j \notin \{i, i+1\}$.
> 
> Xác suất chuyển trạng thái của quá trình là:
> 
> $$
> P_{ij}(t) = \begin{cases} e^{-\lambda t} \dfrac{(\lambda t)^{j-i}}{(j-i)!}, & \text{nếu } j \ge i, \\[8pt] 0, & \text{nếu } j < i. \end{cases}
> $$

> [!prf]
> Trong quá trình Poisson tốc độ $\lambda$, khoảng thời gian giữa hai sự kiện liên tiếp là các biến ngẫu nhiên độc lập có phân phối $\text{Exp}(\lambda)$ và mỗi sự kiện làm trạng thái tăng đúng $1$ đơn vị ($i \to i+1$), nên $\{N(t), t \ge 0\}$ khớp chính xác với **Định nghĩa kiến tạo của Xích Markov thời gian liên tục** với $\nu_i = \lambda$ và $p_{i, i+1} = 1$.
> 
> Với $j < i$, quỹ đạo không giảm nên $P_{ij}(t) = 0$. Với $j \ge i$, do tính chất số gia dừng và phân phối Poisson của gia số trên $(0, t]$:
> 
> $$
> P_{ij}(t) = \mathbb{P}\big(N(t) = j \mid N(0) = i\big) = \mathbb{P}\big(N(t) - N(0) = j - i\big) = e^{-\lambda t} \frac{(\lambda t)^{j-i}}{(j-i)!}.
> $$

> [!exm] (Hệ phục vụ nối tiếp hai công đoạn không hàng chờ)
> Xét một trạm rửa xe tự động gồm hai công đoạn nối tiếp: công đoạn 1 (rửa và xịt bọt) và công đoạn 2 (thổi khô). Xe đến theo quá trình Poisson tốc độ $\lambda > 0$, nhưng chỉ được vào hệ thống khi cả hai công đoạn đều trống (nếu có xe bên trong thì xe mới đến bị từ chối). Thời gian xử lý tại công đoạn 1 và công đoạn 2 là các biến ngẫu nhiên độc lập lần lượt phân phối theo $\text{Exp}(\mu_1)$ và $\text{Exp}(\mu_2)$ ($\mu_1, \mu_2 > 0$).
> 
> 1. **Mô hình hóa thành CTMC:** Không gian trạng thái gồm $3$ trạng thái $E = \{0, 1, 2\}$, trong đó $0$ là hệ thống trống, $1$ là có xe ở công đoạn 1, và $2$ là có xe ở công đoạn 2.
> 2. **Tốc độ rời và xác suất nhảy:**
>    * Tại trạng thái $0$, thời gian chờ đến khi có xe mới vào là thời gian đến của sự kiện đầu tiên trong quá trình Poisson tốc độ $\lambda$, nên $T_0 \sim \text{Exp}(\lambda) \implies \nu_0 = \lambda$ và $p_{01} = 1$.
>    * Tại trạng thái $1$, thời gian lưu là thời gian xử lý công đoạn 1: $T_1 \sim \text{Exp}(\mu_1) \implies \nu_1 = \mu_1$ và $p_{12} = 1$.
>    * Tại trạng thái $2$, thời gian lưu là thời gian xử lý công đoạn 2: $T_2 \sim \text{Exp}(\mu_2) \implies \nu_2 = \mu_2$ và $p_{20} = 1$.
> 3. **Ma trận cường độ chuyển và phân phối dừng:**
> 
> $$
> Q = \begin{pmatrix} -\lambda & \lambda & 0 \\ 0 & -\mu_1 & \mu_1 \\ \mu_2 & 0 & -\mu_2 \end{pmatrix}.
> $$
> 
> Theo **Phân phối dừng và phương trình cân bằng của Xích Markov thời gian liên tục**, giải hệ $\pi Q = 0$:
> 
> $$
> \lambda \pi_0 = \mu_1 \pi_1 = \mu_2 \pi_2 \implies \pi_1 = \frac{\lambda}{\mu_1}\pi_0, \quad \pi_2 = \frac{\lambda}{\mu_2}\pi_0.
> $$
> 
> Chuẩn hóa $\pi_0 + \pi_1 + \pi_2 = 1$ thu được phân phối dừng duy nhất:
> 
> $$
> \pi = \left(1 + \frac{\lambda}{\mu_1} + \frac{\lambda}{\mu_2}\right)^{-1} \left(1,\, \frac{\lambda}{\mu_1},\, \frac{\lambda}{\mu_2}\right).
> $$

# IV. Các phương pháp xác định ma trận chuyển $P(t)$ từ ma trận sinh $Q$

> [!prp] (Phương pháp trị riêng và điều kiện đầu tại $t = 0$)
> Giả sử CTMC thuần nhất trên không gian trạng thái hữu hạn $E$ có $|E| = d$ trạng thái và ma trận sinh $Q$ có $d$ trị riêng thực (hoặc phức) phân biệt $\lambda_1, \lambda_2, \dots, \lambda_d$. Khi đó:
> 
> 1. Với mọi cặp trạng thái $i, j \in E$, phần tử $P_{ij}(t) = (e^{tQ})_{ij}$ có dạng tổ hợp tuyến tính của các hàm mũ theo trị riêng:
> 
> $$
> P_{ij}(t) = \sum_{m=1}^d c_m e^{\lambda_m t}, \qquad \forall t \ge 0.
> $$
> 
> 2. Bộ hệ số $(c_1, \dots, c_d)$ được xác định duy nhất bằng cách giải hệ $d$ phương trình tuyến tính thu được từ các đạo hàm bậc $k = 0, 1, \dots, d - 1$ tại $t = 0$:
> 
> $$
> \sum_{m=1}^d c_m \lambda_m^k = (Q^k)_{ij}, \qquad k = 0, 1, \dots, d - 1
> $$
> 
> (với quy ước $Q^0 = I$ và $0^0 = 1$).

> [!prf]
> **(1)** Vì ma trận vuông $Q$ cỡ $d \times d$ có $d$ trị riêng đôi một phân biệt $\lambda_1, \dots, \lambda_d$ nên $Q$ chéo hóa được: tồn tại ma trận khả nghịch $V$ sao cho $Q = V D V^{-1}$ với $D = \operatorname{diag}(\lambda_1, \dots, \lambda_d)$. Theo **Chuẩn hàng và sự hội tụ của hàm mũ ma trận**, ta có:
> 
> $$
> P(t) = e^{tQ} = V \operatorname{diag}\big(e^{\lambda_1 t}, \dots, e^{\lambda_d t}\big) V^{-1}.
> $$
> 
> Khai triển tích ma trận tại vị trí hàng $i$, cột $j$ cho $P_{ij}(t) = \sum_{m=1}^d V_{im} (V^{-1})_{mj} e^{\lambda_m t}$. Đặt $c_m := V_{im}(V^{-1})_{mj}$ ta được biểu diễn tổ hợp tuyến tính.
> 
> **(2)** Lấy đạo hàm bậc $k$ theo $t$ của $P_{ij}(t) = \sum_{m=1}^d c_m e^{\lambda_m t}$ rồi thay $t = 0$:
> 
> $$
> \left.\frac{d^k}{dt^k}P_{ij}(t)\right|_{t=0} = \sum_{m=1}^d c_m \lambda_m^k.
> $$
> 
> Mặt khác, theo **Biểu diễn ma trận mũ và đặc trưng tương đương của Q-matrix**, $\left.\frac{d^k}{dt^k}P(t)\right|_{t=0} = Q^k$. Đối chiếu phần tử hàng $i$, cột $j$ hai vế với $k = 0, 1, \dots, d - 1$ cho hệ phương trình tuyến tính xác định $(c_1, \dots, c_d)$. Ma trận hệ số là ma trận Vandermonde $W = (\lambda_m^k)_{0 \le k \le d-1,\, 1 \le m \le d}$ có định thức $\det W = \prod_{1 \le u < v \le d} (\lambda_v - \lambda_u) \ne 0$, nên nghiệm $(c_1, \dots, c_d)$ tồn tại và duy nhất.

> [!def] (Biến đổi Laplace và Ma trận Resolvent)
> 1. **Biến đổi Laplace:** Cho hàm số $f: [0, \infty) \to \mathbb{R}$ bị chặn hoặc khả tích trên $[0, \infty)$. **Biến đổi Laplace** của $f$, ký hiệu $\hat{f}$, là hàm số xác định với mọi $\lambda > 0$ bởi:
> 
> $$
> \hat{f}(\lambda) := \int_0^\infty e^{-\lambda t} f(t)\,dt.
> $$
> 
> Đặc biệt, với hàm mũ $f(t) = e^{-ct}$ ($c \in \mathbb{R}$), ta có:
> 
> $$
> \hat{f}(\lambda) = \int_0^\infty e^{-\lambda t} e^{-ct}\,dt = \int_0^\infty e^{-(\lambda + c)t}\,dt = \frac{1}{\lambda + c}, \qquad \forall \lambda > \max(0, -c).
> $$
> 
> 2. **Tính duy nhất của biến đổi Laplace:** Nếu hai hàm liên tục (hoặc *càdlàg*) bị chặn $f, g: [0, \infty) \to \mathbb{R}$ thỏa mãn $\hat{f}(\lambda) = \hat{g}(\lambda)$ với mọi $\lambda > 0$ đủ lớn thì $f(t) = g(t)$ với mọi $t \ge 0$.
> 3. **Ma trận Resolvent:** Đối với họ ma trận chuyển $\{P(t), t \ge 0\}$ của một CTMC, **ma trận Resolvent** $R(\lambda) = \big(r_{ij}(\lambda)\big)_{i, j \in E}$ với $\lambda > 0$ được định nghĩa là biến đổi Laplace theo từng phần tử của $P(t)$:
> 
> $$
> R(\lambda) := \int_0^\infty e^{-\lambda t} P(t)\,dt \iff r_{ij}(\lambda) = \int_0^\infty e^{-\lambda t} P_{ij}(t)\,dt = \hat{P}_{ij}(\lambda).
> $$

> [!thm] (Biểu diễn đại số của ma trận Resolvent)
> Cho CTMC thuần nhất trên không gian trạng thái $E$ có ma trận sinh $Q$ thỏa $\|Q\|_\infty < \infty$.
> 
> 1. Với mọi $\lambda > 0$ không phải là trị riêng của $Q$ (đặc biệt với mọi $\lambda > \|Q\|_\infty$), ma trận $\lambda I - Q$ khả nghịch và ma trận Resolvent cho bởi:
> 
> $$
> R(\lambda) = (\lambda I - Q)^{-1}.
> $$
> 
> 2. Khi $E$ hữu hạn ($|E| = d$), với mọi $i, j \in E$:
> 
> $$
> r_{ij}(\lambda) = \frac{(-1)^{i+j}}{\det(\lambda I - Q)}\,|M_{ji}|,
> $$
> 
> trong đó $M_{ji}$ là ma trận con cấp $(d - 1) \times (d - 1)$ thu được từ ma trận $(\lambda I - Q)$ bằng cách bỏ đi hàng $j$ và cột $i$.

> [!prf]
> **(1)** Theo **Biểu diễn ma trận mũ và đặc trưng tương đương của Q-matrix**, $P(t) = e^{tQ}$. Với $\lambda > \|Q\|_\infty$, sử dụng **Chuẩn hàng và sự hội tụ của hàm mũ ma trận**, vì $-\lambda I$ và $Q$ giao hoán nên $e^{-\lambda t} e^{tQ} = e^{-(\lambda I - Q)t}$ và:
> 
> $$
> \big\|e^{-(\lambda I - Q)t}\big\|_\infty \le e^{-\lambda t} \|e^{tQ}\|_\infty \le e^{-(\lambda - \|Q\|_\infty)t} \xrightarrow[t \to \infty]{} 0,
> $$
> 
> do đó tích phân suy rộng $R(\lambda) = \int_0^\infty e^{-(\lambda I - Q)t}\,dt$ hội tụ tuyệt đối. Hơn nữa:
> 
> $$
> (\lambda I - Q) R(\lambda) = \int_0^\infty (\lambda I - Q) e^{-(\lambda I - Q)t}\,dt = \Big[-e^{-(\lambda I - Q)t}\Big]_{t=0}^{t=\infty} = \mathbf{0} - (-I) = I.
> $$
> 
> Hoàn toàn tương tự, $R(\lambda)(\lambda I - Q) = I$, chứng tỏ $\lambda I - Q$ khả nghịch và $R(\lambda) = (\lambda I - Q)^{-1}$. Khi $E$ hữu hạn, cả hai vế đều là hàm phân thức hữu tỉ theo $\lambda$, nên theo nguyên lý thác triển giải tích đẳng thức $R(\lambda) = (\lambda I - Q)^{-1}$ đúng với mọi $\lambda > 0$ không phải là trị riêng của $Q$ (tức $\det(\lambda I - Q) \ne 0$).
> 
> **(2)** Trên không gian hữu hạn $d$ trạng thái, áp dụng công thức nghịch đảo ma trận qua ma trận phụ hợp (*adjugate matrix*):
> 
> $$
> R(\lambda) = (\lambda I - Q)^{-1} = \frac{1}{\det(\lambda I - Q)}\,\operatorname{adj}(\lambda I - Q).
> $$
> 
> Phần tử nằm ở hàng $i$, cột $j$ của ma trận phụ hợp $\operatorname{adj}(\lambda I - Q)$ chính là phần phụ đại số tại vị trí chuyển vị $(j, i)$, tức $(-1)^{j+i} |M_{ji}| = (-1)^{i+j}|M_{ji}|$, suy ra công thức cần chứng minh.

> [!obs] (Quy trình 3 bước tìm $P(t)$ qua biến đổi Laplace ngược)
> Để xác định xác suất chuyển $P_{ij}(t)$ từ ma trận sinh $Q$ trên không gian trạng thái hữu hạn $E$ bằng phương pháp Resolvent:
> 
> 1. **Tìm các trị riêng của $Q$:** Giải đa thức đặc trưng $\det(\lambda I - Q) = 0$.
> 2. **Tính phần tử Resolvent $r_{ij}(\lambda)$:** Áp dụng công thức phần phụ đại số $r_{ij}(\lambda) = \dfrac{(-1)^{i+j}}{\det(\lambda I - Q)}|M_{ji}|$ (hoặc tìm trực tiếp nghịch đảo $(\lambda I - Q)^{-1}$).
> 3. **Khai triển phân thức hữu tỉ và nghịch đảo Laplace:** Phân tích $r_{ij}(\lambda)$ thành tổng các phân thức đơn giản dạng $\sum_m \dfrac{a_m}{\lambda + c_m}$, sau đó đối chiếu với cặp biến đổi $\dfrac{1}{\lambda + c} \longleftrightarrow e^{-ct}$ và dùng tính duy nhất của biến đổi Laplace để suy ra $P_{ij}(t) = \sum_m a_m e^{-c_m t}$.

> [!exm] (Xích Markov liên tục đối xứng hai trạng thái)
> Xét CTMC thuần nhất $\{X(t), t \ge 0\}$ trên không gian trạng thái $E = \{0, 1\}$, trong đó thời gian lưu lại ở mỗi trạng thái trước khi chuyển sang trạng thái còn lại tuân theo phân phối $\text{Exp}(\lambda)$ ($\lambda > 0$), tức $\nu_0 = \nu_1 = \lambda$ và $p_{01} = p_{10} = 1$. Ta xác định ma trận chuyển $P(t)$ bằng ba cách:
> 
> 1. **Cách 1 — Giải phương trình vi phân Kolmogorov:**
>    Ma trận cường độ chuyển là $Q = \begin{pmatrix} -\lambda & \lambda \\ \lambda & -\lambda \end{pmatrix}$. Theo **Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov**, phương trình Kolmogorov tiến cho $P_{00}(t)$ là:
> 
> $$
> P'_{00}(t) = -\lambda P_{00}(t) + \lambda P_{01}(t).
> $$
> 
>    Vì $P(t)$ là ma trận ngẫu nhiên nên $P_{01}(t) = 1 - P_{00}(t)$, thay vào thu được phương trình vi phân tuyến tính cấp một:
> 
> $$
> P'_{00}(t) + 2\lambda P_{00}(t) = \lambda.
> $$
> 
>    Nhân hai vế với thừa số tích phân $e^{2\lambda t}$:
> 
> $$
> \frac{d}{dt}\Big[e^{2\lambda t} P_{00}(t)\Big] = \lambda e^{2\lambda t}.
> $$
> 
>    Lấy tích phân từ $0$ đến $t$ với điều kiện đầu $P_{00}(0) = 1$:
> 
> $$
> e^{2\lambda t} P_{00}(t) - 1 = \int_0^t \lambda e^{2\lambda u}\,du = \frac{e^{2\lambda t} - 1}{2} \implies P_{00}(t) = \frac{1 + e^{-2\lambda t}}{2}.
> $$
> 
>    Từ đó $P_{01}(t) = 1 - P_{00}(t) = \frac{1 - e^{-2\lambda t}}{2}$. Do tính đối xứng giữa hai trạng thái $0$ và $1$, ta cũng có $P_{11}(t) = P_{00}(t)$ và $P_{10}(t) = P_{01}(t)$.
> 
> 2. **Cách 2 — Khai triển chuỗi ma trận mũ:**
>    Viết $Q = \lambda(J - I)$ với $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ thỏa $J^{2n} = I$ và $J^{2n+1} = J$. Vì $J$ và $-I$ giao hoán:
> 
> $$
> P(t) = e^{tQ} = e^{-\lambda t} e^{\lambda t J} = e^{-\lambda t}\left(\sum_{n=0}^\infty \frac{(\lambda t)^{2n}}{(2n)!} I + \sum_{n=0}^\infty \frac{(\lambda t)^{2n+1}}{(2n+1)!} J\right) = e^{-\lambda t}\big(\cosh(\lambda t)I + \sinh(\lambda t)J\big),
> $$
> 
>    trùng khớp với công thức trên qua $\cosh(x) = \frac{e^x + e^{-x}}{2}$ và $\sinh(x) = \frac{e^x - e^{-x}}{2}$.
> 
> 3. **Cách 3 — Dùng ma trận Resolvent:**
>    Với tham số biến đổi Laplace $s > 0$, ta có $\det(sI - Q) = (s + \lambda)^2 - \lambda^2 = s(s + 2\lambda)$ và theo **Biểu diễn đại số của ma trận Resolvent**:
> 
> $$
> R(s) = (sI - Q)^{-1} = \frac{1}{s(s + 2\lambda)} \begin{pmatrix} s + \lambda & \lambda \\ \lambda & s + \lambda \end{pmatrix} = \begin{pmatrix} \dfrac{1/2}{s} + \dfrac{1/2}{s + 2\lambda} & \dfrac{1/2}{s} - \dfrac{1/2}{s + 2\lambda} \\[10pt] \dfrac{1/2}{s} - \dfrac{1/2}{s + 2\lambda} & \dfrac{1/2}{s} + \dfrac{1/2}{s + 2\lambda} \end{pmatrix}.
> $$
> 
>    Lấy biến đổi Laplace ngược từng phần tử thu được:
> 
> $$
> P(t) = \begin{pmatrix} \dfrac{1 + e^{-2\lambda t}}{2} & \dfrac{1 - e^{-2\lambda t}}{2} \\[8pt] \dfrac{1 - e^{-2\lambda t}}{2} & \dfrac{1 + e^{-2\lambda t}}{2} \end{pmatrix}.
> $$
> 
>    Cho $t \to \infty$, vì $e^{-2\lambda t} \to 0$ nên $\lim_{t \to \infty} P_{ij}(t) = \frac{1}{2}$ với mọi $i, j \in \{0, 1\}$, khớp với phân phối dừng duy nhất $\pi = \left(\frac{1}{2}, \frac{1}{2}\right)$.

> [!exm] (Tìm xác suất chuyển $P_{33}(t)$ của xích 3 trạng thái bằng cả hai phương pháp)
> Xét CTMC thuần nhất trên không gian trạng thái $E = \{1, 2, 3\}$ có ma trận cường độ chuyển:
> 
> $$
> Q = \begin{pmatrix} -3 & 1 & 2 \\ 0 & -1 & 1 \\ 1 & 1 & -2 \end{pmatrix}.
> $$
> 
> Ta tìm xác suất chuyển $P_{33}(t)$ bằng cả hai phương pháp trị riêng và biến đổi Laplace:
> 
> 1. **Tìm các trị riêng của $Q$:**
>    Tính đa thức đặc trưng theo cột 1:
> 
> $$
> \det(\lambda I - Q) = \begin{vmatrix} \lambda + 3 & -1 & -2 \\ 0 & \lambda + 1 & -1 \\ -1 & -1 & \lambda + 2 \end{vmatrix} = (\lambda + 3)\big((\lambda + 1)(\lambda + 2) - 1\big) - \big(1 + 2(\lambda + 1)\big) = \lambda^3 + 6\lambda^2 + 8\lambda = \lambda(\lambda + 2)(\lambda + 4).
> $$
> 
>    Do đó $Q$ có $3$ trị riêng phân biệt: $\lambda_1 = 0$, $\lambda_2 = -2$, và $\lambda_3 = -4$.
> 
> 2. **Cách 1 — Phương pháp trị riêng và điều kiện đầu tại $t = 0$:**
>    Theo **Phương pháp trị riêng và điều kiện đầu tại $t = 0$**, vì $Q$ có $3$ trị riêng phân biệt nên $P_{33}(t)$ có dạng:
> 
> $$
> P_{33}(t) = a e^{0 \cdot t} + b e^{-2t} + c e^{-4t} = a + b e^{-2t} + c e^{-4t}.
> $$
> 
>    Tính phần tử $(3, 3)$ của $Q^2$ bằng tích vô hướng hàng $3$ và cột $3$ của $Q$:
> 
> $$
> (Q^2)_{33} = (1,\, 1,\, -2)\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix} = 2 + 1 + 4 = 7.
> $$
> 
>    Thiết lập hệ $3$ phương trình tuyến tính từ $P_{33}(0) = 1$, $P'_{33}(0) = q_{33} = -2$, và $P''_{33}(0) = (Q^2)_{33} = 7$:
> 
> $$
> \begin{cases}
> a + b + c = 1, \\
> -2b - 4c = -2, \\
> 4b + 16c = 7.
> \end{cases}
> $$
> 
>    Từ phương trình thứ hai ta có $b = 1 - 2c$; thế vào phương trình thứ ba cho $4(1 - 2c) + 16c = 7 \iff 8c = 3 \implies c = \dfrac{3}{8}$. Suy ra $b = 1 - \dfrac{6}{8} = \dfrac{1}{4}$ và $a = 1 - \dfrac{1}{4} - \dfrac{3}{8} = \dfrac{3}{8}$. Vậy:
> 
> $$
> P_{33}(t) = \frac{3}{8} + \frac{1}{4}e^{-2t} + \frac{3}{8}e^{-4t}, \qquad \forall t \ge 0.
> $$
> 
> 3. **Cách 2 — Phương pháp Resolvent và biến đổi Laplace ngược:**
>    Áp dụng **Biểu diễn đại số của ma trận Resolvent** tại $i = j = 3$ (bỏ đi hàng $3$ và cột $3$ của $\lambda I - Q$):
> 
> $$
> r_{33}(\lambda) = \frac{(-1)^{3+3}}{\det(\lambda I - Q)} \begin{vmatrix} \lambda + 3 & -1 \\ 0 & \lambda + 1 \end{vmatrix} = \frac{(\lambda + 1)(\lambda + 3)}{\lambda(\lambda + 2)(\lambda + 4)}.
> $$
> 
>    Khai triển phân thức hữu tỉ dưới dạng:
> 
> $$
> r_{33}(\lambda) = \frac{a}{\lambda} + \frac{b}{\lambda + 2} + \frac{c}{\lambda + 4}.
> $$
> 
>    Nhân hai vế với mẫu chung rồi lần lượt cho $\lambda = 0, -2, -4$:
>    * $\lambda = 0$: $a = \dfrac{(0 + 1)(0 + 3)}{(0 + 2)(0 + 4)} = \dfrac{3}{8}$;
>    * $\lambda = -2$: $b = \dfrac{(-2 + 1)(-2 + 3)}{(-2)(-2 + 4)} = \dfrac{-1}{-4} = \dfrac{1}{4}$;
>    * $\lambda = -4$: $c = \dfrac{(-4 + 1)(-4 + 3)}{(-4)(-4 + 2)} = \dfrac{3}{8}$.
> 
>    Do đó:
> 
> $$
> r_{33}(\lambda) = \frac{3}{8}\cdot\frac{1}{\lambda} + \frac{1}{4}\cdot\frac{1}{\lambda + 2} + \frac{3}{8}\cdot\frac{1}{\lambda + 4}.
> $$
> 
>    Sử dụng biến đổi Laplace ngược $\frac{1}{\lambda + c} \longleftrightarrow e^{-ct}$ từ **Biến đổi Laplace và Ma trận Resolvent**, ta thu được cùng kết quả:
> 
> $$
> P_{33}(t) = \frac{3}{8} + \frac{1}{4}e^{-2t} + \frac{3}{8}e^{-4t}, \qquad \forall t \ge 0.
> $$

# V. Quá trình Sinh – Tử và các mô hình hàng đợi

> [!def] (Quá trình Sinh – Tử)
> Một CTMC thuần nhất $\{X(t), t \ge 0\}$ trên không gian trạng thái $E = \mathbb{N} = \{0, 1, 2, \dots\}$ được gọi là một **quá trình Sinh – Tử** (*birth–death process*) nếu từ mỗi trạng thái $n \in \mathbb{N}$, quá trình chỉ có thể chuyển sang hai trạng thái lân cận $n + 1$ (gọi là một lần **sinh**, *birth*) hoặc $n - 1$ (khi $n \ge 1$, gọi là một lần **tử**, *death*).
> 
> Quá trình được xác định bởi hai dãy tham số không âm:
> 
> * $\{\lambda_n\}_{n=0}^\infty$: **tốc độ sinh** (*birth rates* hay *arrival rates*), với $\lambda_n \ge 0$;
> * $\{\mu_n\}_{n=1}^\infty$: **tốc độ tử** (*death rates* hay *departure rates*), với $\mu_n \ge 0$ (quy ước $\mu_0 = 0$).
> 
> Ma trận cường độ chuyển $Q = (q_{ij})_{i, j \in \mathbb{N}}$ có dạng ba đường chéo:
> 
> $$
> q_{n, n+1} = \lambda_n \ (n \ge 0), \qquad q_{n, n-1} = \mu_n \ (n \ge 1), \qquad q_{nn} = -(\lambda_n + \mu_n),
> $$
> 
> và $q_{ij} = 0$ nếu $|i - j| \ge 2$.

> [!prp] (Cấu trúc kiến tạo và phân phối dừng của quá trình Sinh – Tử)
> Xét quá trình Sinh – Tử với các tốc độ $\{\lambda_n\}_{n \ge 0}$ và $\{\mu_n\}_{n \ge 1}$ thỏa mãn $\lambda_n + \mu_n > 0$ với mọi $n \ge 0$. Tại trạng thái $i \ge 1$, gọi $B_i \sim \text{Exp}(\lambda_i)$ là thời gian chờ đến lần sinh kế tiếp và $D_i \sim \text{Exp}(\mu_i)$ là thời gian chờ đến lần tử kế tiếp, hai biến ngẫu nhiên độc lập nhau (nếu $\lambda_i = 0$ thì $B_i = \infty$, nếu $\mu_i = 0$ thì $D_i = \infty$). Khi đó:
> 
> 1. **Thời gian lưu và tốc độ rời trạng thái:** Thời gian lưu lại trạng thái $i$ là $T_i = \min(B_i, D_i) \sim \text{Exp}(\lambda_i + \mu_i)$ với $i \ge 1$, và $T_0 = B_0 \sim \text{Exp}(\lambda_0)$, tức là:
> 
> $$
> \nu_i = \lambda_i + \mu_i \quad (\forall i \ge 0).
> $$
> 
> 2. **Xác suất nhảy của xích nhúng:** Với $i \ge 1$, xác suất chuyển lên $i + 1$ hoặc xuống $i - 1$ cho bởi:
> 
> $$
> p_{i, i+1} = \mathbb{P}(B_i < D_i) = \frac{\lambda_i}{\lambda_i + \mu_i}, \qquad p_{i, i-1} = \mathbb{P}(D_i < B_i) = \frac{\mu_i}{\lambda_i + \mu_i},
> $$
> 
> còn tại $i = 0$ (khi $\lambda_0 > 0$), $p_{01} = 1$.
> 
> 3. **Phân phối dừng qua cân bằng chi tiết:** Giả sử $\lambda_n > 0$ với mọi $n \ge 0$ và $\mu_n > 0$ với mọi $n \ge 1$. Quá trình Sinh – Tử (khi không bùng nổ) có phân phối dừng $\pi = (\pi_n)_{n \ge 0}$ khi và chỉ khi chuỗi sau hội tụ:
> 
> $$
> S := 1 + \sum_{n=1}^\infty \frac{\lambda_0 \lambda_1 \cdots \lambda_{n-1}}{\mu_1 \mu_2 \cdots \mu_n} < \infty.
> $$
> 
> Khi đó, phân phối dừng là duy nhất, đảo ngược được theo thời gian, và xác định bởi:
> 
> $$
> \pi_0 = \frac{1}{S}, \qquad \pi_n = \pi_0 \prod_{k=1}^n \frac{\lambda_{k-1}}{\mu_k} \quad (\forall n \ge 1).
> $$

> [!prf]
> **(1) và (2)** Tại trạng thái $i \ge 1$, hai biến độc lập $B_i \sim \text{Exp}(\lambda_i)$ và $D_i \sim \text{Exp}(\mu_i)$ cạnh tranh nhau để xác định bước chuyển tiếp theo. Nếu $\lambda_i > 0$ và $\mu_i > 0$, áp dụng trực tiếp bổ đề **Cực tiểu và cạnh tranh của các biến phân phối mũ** cho $n = 2$ ta thu được $T_i = \min(B_i, D_i) \sim \text{Exp}(\lambda_i + \mu_i)$ và $\mathbb{P}(B_i < D_i) = \frac{\lambda_i}{\lambda_i + \mu_i}$, $\mathbb{P}(D_i < B_i) = \frac{\mu_i}{\lambda_i + \mu_i}$. Nếu $\mu_i = 0$ thì $D_i = \infty$, suy ra $T_i = B_i \sim \text{Exp}(\lambda_i)$ và $p_{i, i+1} = 1$; tương tự nếu $\lambda_i = 0$.
> 
> **(3)** Phương trình cân bằng toàn cục $\pi Q = 0$ của quá trình Sinh – Tử tại trạng thái $0$ cho:
> 
> $$
> \pi_0 \lambda_0 = \pi_1 \mu_1 \iff \pi_1 = \frac{\lambda_0}{\mu_1}\pi_0.
> $$
> 
> Tại trạng thái $n \ge 1$, phương trình cân bằng toàn cục là:
> 
> $$
> \pi_n (\lambda_n + \mu_n) = \pi_{n-1} \lambda_{n-1} + \pi_{n+1} \mu_{n+1}.
> $$
> 
> Bằng quy nạp theo $n \ge 1$, từ $\pi_{n-1} \lambda_{n-1} = \pi_n \mu_n$ ta rút gọn được $\pi_n \lambda_n = \pi_{n+1} \mu_{n+1}$ với mọi $n \ge 0$ (chính là phương trình cân bằng chi tiết). Do đó:
> 
> $$
> \pi_n = \frac{\lambda_{n-1}}{\mu_n}\pi_{n-1} = \pi_0 \prod_{k=1}^n \frac{\lambda_{k-1}}{\mu_k}, \qquad \forall n \ge 1.
> $$
> 
> Để $\pi$ là một phân phối xác suất ($\pi_n \ge 0$ và $\sum_{n=0}^\infty \pi_n = 1$), điều kiện cần và đủ là $\pi_0 \cdot S = 1$ với $S < \infty$, kéo theo $\pi_0 = 1/S$ và tính duy nhất của $\pi$.

> [!def] (Quá trình sinh thuần và quá trình Yule)
> 1. **Quá trình sinh thuần** (*pure birth process*): Là quá trình Sinh – Tử không có sự tử vong, tức $\mu_n = 0$ với mọi $n \ge 1$. Khi đó từ trạng thái $i$, quá trình chỉ chuyển lên $i + 1$ với thời gian lưu $T_i \sim \text{Exp}(\lambda_i)$ và $p_{i, i+1} = 1$.
>    * Khi $\lambda_n = \lambda > 0$ với mọi $n \ge 0$, quá trình sinh thuần chính là **quá trình Poisson** tốc độ $\lambda$.
> 2. **Quá trình Yule** (*Yule process*): Là quá trình sinh thuần trên không gian trạng thái $E = \{1, 2, \dots\}$ mô tả một quần thể bất tử trong đó mỗi cá thể hiện có sinh sản độc lập với cùng tốc độ $\lambda > 0$ và không chết. Khi quần thể có $n$ cá thể, $n$ đồng hồ phân phối $\text{Exp}(\lambda)$ độc lập cùng chạy; theo bổ đề **Cực tiểu và cạnh tranh của các biến phân phối mũ**, thời gian đến lần sinh tiếp theo là cực tiểu của $n$ biến $\text{Exp}(\lambda)$ độc lập, nên tuân theo $\text{Exp}(n\lambda)$. Vậy quá trình Yule có tham số:
> 
> $$
> \lambda_n = n\lambda \quad (\forall n \ge 1), \qquad \mu_n = 0 \quad (\forall n \ge 1).
> $$

> [!prp] (Xây dựng ma trận sinh của quá trình Yule qua khai triển tiệm cận $o(h)$)
> Xét quá trình sinh thuần $\{X(t), t \ge 0\}$ trên $E = \{1, 2, \dots\}$ mô tả quần thể bất tử, trong đó mỗi cá thể hoạt động độc lập và trong mỗi khoảng thời gian $(t, t+h]$ ($h \to 0^+$): sinh thêm $1$ cá thể với xác suất $\lambda h + o(h)$, sinh nhiều hơn $1$ cá thể với xác suất $o(h)$, và không sinh với xác suất $1 - \lambda h + o(h)$. Khi đó, với mọi $n \ge 1$:
> 
> 1. Xác suất chuyển trạng thái của cả quần thể thỏa mãn:
> 
> $$
> \begin{aligned}
> P_{n, n}(h) &= 1 - n\lambda h + o(h), \\
> P_{n, n+1}(h) &= n\lambda h + o(h), \\
> P_{n, n+k}(h) &= o(h) \qquad (\forall k \ge 2).
> \end{aligned}
> $$
> 
> 2. Ma trận sinh vô cùng bé $Q = (q_{ij})_{i, j \ge 1}$ có phần tử $q_{j, j+1} = j\lambda$, $q_{jj} = -j\lambda$ ($\forall j \ge 1$), và $q_{ij} = 0$ ở mọi vị trí khác:
> 
> $$
> Q = \begin{pmatrix}
> -\lambda & \lambda & 0 & 0 & \cdots \\
> 0 & -2\lambda & 2\lambda & 0 & \cdots \\
> 0 & 0 & -3\lambda & 3\lambda & \cdots \\
> \vdots & \vdots & \vdots & \vdots & \ddots
> \end{pmatrix}.
> $$

> [!prf]
> **(1)** Giả sử tại thời điểm $t$, quần thể có $X(t) = n$ cá thể. Do $n$ cá thể hoạt động độc lập nhau, theo **Đại số o nhỏ**:
> 
> * **Giữ nguyên $n$ cá thể ($X(t+h) = n$):** Xảy ra khi cả $n$ cá thể đều không sinh:
> 
> $$
> P_{n, n}(h) = \mathbb{P}\big(X(t+h) = n \mid X(t) = n\big) = \big(1 - \lambda h + o(h)\big)^n = 1 - n\lambda h + o(h).
> $$
> 
> * **Tăng thêm $1$ cá thể ($X(t+h) = n+1$):** Xảy ra khi có đúng $1$ trong $n$ cá thể sinh $1$ con và $n - 1$ cá thể còn lại không sinh:
> 
> $$
> P_{n, n+1}(h) = n \cdot \big(\lambda h + o(h)\big)\big(1 - \lambda h + o(h)\big)^{n-1} = n\lambda h\big(1 - \lambda h\big)^{n-1} + o(h) = n\lambda h + o(h).
> $$
> 
> * **Tăng thêm $k$ cá thể ($k \ge 2$):** Xác suất có ít nhất một cá thể sinh $\ge 2$ con bị chặn bởi $n \cdot o(h) = o(h)$; còn xác suất có $k$ cá thể mỗi cá thể sinh $1$ con là:
> 
> $$
> \binom{n}{k}\big(\lambda h + o(h)\big)^k \big(1 - \lambda h + o(h)\big)^{n-k} = \binom{n}{k}(\lambda h)^k(1 - \lambda h)^{n-k} + o(h) = o(h),
> $$
> 
> vì $k \ge 2 \implies h^k = o(h)$. Cộng hai khả năng lại cho $P_{n, n+k}(h) = o(h)$.
> 
> **(2)** Đối chiếu khai triển ở khẳng định (1) với định nghĩa tốc độ chuyển tức thời trong **Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov**, với mọi $j \ge 1$ ta thu được $q_{jj} = -j\lambda$, $q_{j, j+1} = j\lambda$, và $q_{ij} = 0$ với mọi $i \notin \{j, j+1\}$.

> [!def] (Quá trình tăng trưởng tuyến tính có nhập cư)
> Một quá trình Sinh – Tử trên $E = \mathbb{N}$ được gọi là **quá trình tăng trưởng tuyến tính có nhập cư** (*linear growth process with immigration*) với tốc độ sinh cá thể $\lambda > 0$, tốc độ tử cá thể $\mu > 0$ và tốc độ nhập cư từ bên ngoài $\alpha \ge 0$ nếu:
> 
> $$
> \lambda_n = n\lambda + \alpha \quad (\forall n \ge 0), \qquad \mu_n = n\mu \quad (\forall n \ge 1).
> $$
> 
> Mô hình này phản ánh quần thể mà mỗi cá thể tự sinh sản với tốc độ $\lambda$, rời đi với tốc độ $\mu$, đồng thời có nguồn bổ sung từ bên ngoài theo quá trình Poisson tốc độ $\alpha$.

> [!prp] (Kỳ vọng kích thước quần thể trong mô hình tăng trưởng tuyến tính có nhập cư)
> Xét quá trình tăng trưởng tuyến tính có nhập cư $\{X(t), t \ge 0\}$ với tốc độ $\lambda_n = n\lambda + \alpha$ ($n \ge 0$) và $\mu_n = n\mu$ ($n \ge 1$), khởi đầu từ $X(0) = i \in \mathbb{N}$. Đặt $M(t) := \mathbb{E}_i[X(t)]$. Khi đó $M(t)$ thỏa mãn phương trình vi phân tuyến tính:
> 
> $$
> M'(t) = (\lambda - \mu)M(t) + \alpha, \qquad M(0) = i,
> $$
> 
> và có nghiệm tường minh:
> 
> $$
> M(t) = \begin{cases} i\,e^{(\lambda - \mu)t} + \dfrac{\alpha}{\lambda - \mu}\big(e^{(\lambda - \mu)t} - 1\big), & \text{nếu } \lambda \ne \mu, \\[10pt] i + \alpha t, & \text{nếu } \lambda = \mu. \end{cases}
> $$

> [!prf]
> Đặt $P_n(t) = P_{in}(t) = \mathbb{P}_i(X(t) = n)$ với $n \ge 0$ (quy ước $P_{-1}(t) \equiv 0$, $\lambda_{-1} = 0$, $\mu_0 = 0$). Theo phương trình Kolmogorov tiến trong **Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov**:
> 
> $$
> P'_n(t) = \lambda_{n-1} P_{n-1}(t) - (\lambda_n + \mu_n) P_n(t) + \mu_{n+1} P_{n+1}(t), \qquad \forall n \ge 0.
> $$
> 
> Nhân hai vế với $n$ và lấy tổng theo $n \ge 1$ (việc hoán đổi đạo hàm và tổng chuỗi được bảo đảm nhờ tính hữu hạn của các moment bậc cao của quá trình tăng trưởng tuyến tính):
> 
> $$
> M'(t) = \sum_{n=1}^\infty n P'_n(t) = \sum_{n=1}^\infty n \lambda_{n-1} P_{n-1}(t) - \sum_{n=1}^\infty n (\lambda_n + \mu_n) P_n(t) + \sum_{n=1}^\infty n \mu_{n+1} P_{n+1}(t).
> $$
> 
> Đổi chỉ số lấy tổng ở tổng thứ nhất ($m = n - 1 \ge 0$) và tổng thứ ba ($m = n + 1 \ge 2$, lưu ý số hạng $m = 1$ ở tổng thứ ba bằng $(1 - 1)\mu_1 P_1(t) = 0$):
> 
> $$
> \begin{aligned}
> M'(t) &= \sum_{m=0}^\infty (m + 1)\lambda_m P_m(t) - \sum_{m=0}^\infty m(\lambda_m + \mu_m)P_m(t) + \sum_{m=1}^\infty (m - 1)\mu_m P_m(t) \\
> &= \sum_{m=0}^\infty (\lambda_m - \mu_m) P_m(t).
> \end{aligned}
> $$
> 
> Thay $\lambda_m - \mu_m = (m\lambda + \alpha) - m\mu = (\lambda - \mu)m + \alpha$ và sử dụng $\sum_{m=0}^\infty P_m(t) = 1$:
> 
> $$
> M'(t) = (\lambda - \mu)\sum_{m=0}^\infty m P_m(t) + \alpha \sum_{m=0}^\infty P_m(t) = (\lambda - \mu)M(t) + \alpha.
> $$
> 
> Giải phương trình vi phân này với điều kiện đầu $M(0) = \mathbb{E}_i[X(0)] = i$:
> 
> * Nếu $\lambda = \mu$: $M'(t) = \alpha \implies M(t) = i + \alpha t$.
> * Nếu $\lambda \ne \mu$: nhân hai vế với thừa số tích phân $e^{-(\lambda - \mu)t}$ ta được $\frac{d}{dt}\big[e^{-(\lambda - \mu)t} M(t)\big] = \alpha e^{-(\lambda - \mu)t}$. Lấy tích phân từ $0$ đến $t$:
> 
> $$
> e^{-(\lambda - \mu)t} M(t) - i = \frac{\alpha}{\lambda - \mu}\big(1 - e^{-(\lambda - \mu)t}\big) \implies M(t) = i\,e^{(\lambda - \mu)t} + \frac{\alpha}{\lambda - \mu}\big(e^{(\lambda - \mu)t} - 1\big).
> $$

> [!prp] (Hệ hàng đợi Markov một và nhiều máy phục vụ $M/M/1$ và $M/M/s$)
> Xét hệ phục vụ có phòng chờ vô hạn, nguyên tắc phục vụ đến trước phục vụ trước (FIFO), trong đó khách hàng đến theo quá trình Poisson tốc độ $\lambda > 0$ và thời gian phục vụ mỗi khách tại mỗi máy độc lập, tuân theo phân phối $\text{Exp}(\mu)$ ($\mu > 0$). Gọi $X(t) \in \mathbb{N}$ là tổng số khách có mặt trong hệ thống (đang được phục vụ cộng đang xếp hàng chờ) tại thời điểm $t$.
> 
> 1. **Hệ hàng đợi một máy phục vụ ($M/M/1$):** Là quá trình Sinh – Tử với:
> 
> $$
> \lambda_n = \lambda \quad (\forall n \ge 0), \qquad \mu_n = \mu \quad (\forall n \ge 1).
> $$
> 
> Đặt hệ số sử dụng (*utilization*) $\rho = \dfrac{\lambda}{\mu}$. Hệ ổn định (tồn tại phân phối dừng) khi và chỉ khi $\rho < 1$, và khi đó phân phối dừng duy nhất là phân phối hình học dịch chuyển:
> 
> $$
> \pi_n = (1 - \rho)\rho^n, \qquad \forall n \in \mathbb{N}.
> $$
> 
> 2. **Hệ hàng đợi $s$ máy phục vụ song song ($M/M/s$, $s \in \mathbb{N}^+$):** Khi hệ thống có $n$ khách, số máy đang hoạt động đồng thời là $\min(n, s)$. Theo bổ đề **Cực tiểu và cạnh tranh của các biến phân phối mũ**, cực tiểu của $\min(n, s)$ biến thời gian phục vụ độc lập $\text{Exp}(\mu)$ tuân theo $\text{Exp}\big(\min(n, s)\mu\big)$. Do đó $\{X(t), t \ge 0\}$ là quá trình Sinh – Tử với:
> 
> $$
> \lambda_n = \lambda \quad (\forall n \ge 0), \qquad \mu_n = \min(n, s)\mu = \begin{cases} n\mu, & 1 \le n \le s, \\ s\mu, & n > s. \end{cases}
> $$
> 
> Đặt $\rho = \dfrac{\lambda}{s\mu}$. Hệ ổn định (tồn tại phân phối dừng) khi và chỉ khi $\rho < 1$, và phân phối dừng duy nhất cho bởi:
> 
> $$
> \pi_n = \begin{cases} \pi_0 \dfrac{(s\rho)^n}{n!}, & 0 \le n \le s, \\[10pt] \pi_0 \dfrac{s^s \rho^n}{s!}, & n > s, \end{cases} \qquad \text{với } \pi_0 = \left(\sum_{n=0}^{s-1} \frac{(s\rho)^n}{n!} + \frac{(s\rho)^s}{s!(1 - \rho)}\right)^{-1}.
> $$

> [!prf]
> **(1)** Áp dụng mục (3) của mệnh đề **Cấu trúc kiến tạo và phân phối dừng của quá trình Sinh – Tử** với $\lambda_k = \lambda$ và $\mu_k = \mu$:
> 
> $$
> S = 1 + \sum_{n=1}^\infty \prod_{k=1}^n \frac{\lambda}{\mu} = \sum_{n=0}^\infty \rho^n.
> $$
> 
> Chuỗi cấp số nhân này hội tụ khi và chỉ khi $\rho < 1$, và khi đó $S = \frac{1}{1 - \rho}$, suy ra $\pi_0 = 1 - \rho$ và $\pi_n = (1 - \rho)\rho^n$.
> 
> **(2)** Với hệ $M/M/s$, tỷ số các tốc độ trong mục (3) của mệnh đề **Cấu trúc kiến tạo và phân phối dừng của quá trình Sinh – Tử** là:
> 
> * Với $1 \le n \le s$: $\prod_{k=1}^n \frac{\lambda}{k\mu} = \frac{(\lambda/\mu)^n}{n!} = \frac{(s\rho)^n}{n!}$.
> * Với $n > s$: $\left(\prod_{k=1}^s \frac{\lambda}{k\mu}\right)\left(\prod_{k=s+1}^n \frac{\lambda}{s\mu}\right) = \frac{(s\rho)^s}{s!} \rho^{n-s} = \frac{s^s \rho^n}{s!}$.
> 
> Tổng chuẩn hóa là:
> 
> $$
> S = \sum_{n=0}^{s-1} \frac{(s\rho)^n}{n!} + \frac{s^s}{s!} \sum_{n=s}^\infty \rho^n.
> $$
> 
> Chuỗi đuôi $\sum_{n=s}^\infty \rho^n$ hội tụ khi và chỉ khi $\rho < 1$, với tổng bằng $\frac{\rho^s}{1 - \rho}$, từ đó suy ra biểu thức tường minh của $\pi_0$ và $\pi_n$.

# VI. Xác suất chuyển của Quá trình Sinh thuần và Quá trình Yule

> [!prp] (Đồng nhất thức đếm – chờ của quá trình sinh thuần)
> Cho $\{X(t), t \ge 0\}$ là một quá trình sinh thuần không bùng nổ với các tốc độ sinh $\lambda_k > 0$ ($\forall k \ge 0$). Khởi đầu tại trạng thái $X(0) = i \in \mathbb{N}$, gọi $X_k \sim \text{Exp}(\lambda_k)$ ($k \ge i$) là các thời gian lưu lại độc lập tại từng trạng thái $k$ trước khi chuyển sang $k + 1$. Khi đó:
> 
> 1. Trên từng quỹ đạo, với mọi số nguyên $j > i$ và mọi $t \ge 0$, biến cố quá trình chưa chạm đến trạng thái $j$ tại thời điểm $t$ trùng với biến cố tổng thời gian lưu qua các trạng thái $i, i+1, \dots, j-1$ vượt quá $t$:
> 
> $$
> \big\{X(t) < j\big\} = \Big\{\sum_{k=i}^{j-1} X_k > t\Big\}.
> $$
> 
> 2. Xác suất chuyển trạng thái $P_{ij}(t) = \mathbb{P}_i(X(t) = j)$ thỏa mãn:
> 
> $$
> P_{ij}(t) = \begin{cases} \mathbb{P}(X_i > t) = e^{-\lambda_i t}, & \text{nếu } j = i, \\[8pt] \mathbb{P}\Big(\displaystyle\sum_{k=i}^{j} X_k > t\Big) - \mathbb{P}\Big(\displaystyle\sum_{k=i}^{j-1} X_k > t\Big), & \text{nếu } j > i, \\[8pt] 0, & \text{nếu } j < i. \end{cases}
> $$

> [!prf]
> **(1)** Do quá trình là sinh thuần nên quỹ đạo $t \mapsto X(t)$ không giảm, liên tục phải và chỉ nhảy từng bước $+1$. Xuất phát từ $X(0) = i$, để đạt đến trạng thái $j > i$, quá trình phải lần lượt đi qua các trạng thái $i, i+1, \dots, j-1$ với thời gian lưu tại mỗi trạng thái $k$ là $X_k$. Do đó thời điểm đầu tiên quá trình chạm tới trạng thái $j$ là $S_{i \to j} = \sum_{k=i}^{j-1} X_k$. Vì quỹ đạo không giảm nên $X(t) < j$ khi và chỉ khi thời điểm chạm $j$ nằm sau $t$, tức $\sum_{k=i}^{j-1} X_k > t$.
> 
> **(2)** Với $j < i$, vì $X(t) \ge X(0) = i > j$ nên $P_{ij}(t) = 0$. Với $j = i$, $P_{ii}(t) = \mathbb{P}_i(T_i > t) = \mathbb{P}(X_i > t) = e^{-\lambda_i t}$. Với $j > i$, vì $X(t)$ nhận giá trị nguyên nên:
> 
> $$
> \{X(t) = j\} = \{X(t) < j + 1\} \setminus \{X(t) < j\}.
> $$
> 
> Vì $\{X(t) < j\} \subseteq \{X(t) < j + 1\}$, lấy xác suất $\mathbb{P}_i$ hai vế và áp dụng khẳng định (1) cho hai mốc $j + 1$ và $j$:
> 
> $$
> P_{ij}(t) = \mathbb{P}_i\big(X(t) < j + 1\big) - \mathbb{P}_i\big(X(t) < j\big) = \mathbb{P}\Big(\sum_{k=i}^{j} X_k > t\Big) - \mathbb{P}\Big(\sum_{k=i}^{j-1} X_k > t\Big).
> $$

> [!obs] (Đối ngẫu đếm – chờ giữa quá trình Poisson và quá trình sinh thuần)
> Đồng nhất thức $\{X(t) < j\} = \{\sum_{k=i}^{j-1} X_k > t\}$ chính là sự mở rộng tự nhiên của đồng nhất thức quỹ đạo $\{N(t) < n\} = \{S_n > t\}$ trong quá trình Poisson:
> 
> * Khi $\lambda_k \equiv \lambda$ không đổi (quá trình Poisson), các biến $X_k \overset{\text{i.i.d.}}{\sim} \text{Exp}(\lambda)$ có tổng $\sum_{k=i}^{j-1} X_k \sim \text{Gamma}(j - i, \lambda)$, và hiệu hai xác suất đuôi phân phối Gamma rút gọn trực tiếp thành hàm khối $e^{-\lambda t}\frac{(\lambda t)^{j-i}}{(j-i)!}$.
> * Khi các tốc độ $\lambda_k$ thay đổi theo trạng thái và đôi một phân biệt, tổng $\sum_{k=i}^{j-1} X_k$ tuân theo phân phối Hypoexponential, dẫn đến định lý tổng quát dưới đây.

> [!thm] (Xác suất chuyển của quá trình sinh thuần có tốc độ phân biệt)
> Giả sử quá trình sinh thuần $\{X(t), t \ge 0\}$ có các tốc độ sinh $\lambda_k > 0$ ($k \ge 0$) đôi một khác nhau ($\lambda_r \ne \lambda_k$ với mọi $r \ne k$). Khi đó, với mọi $t \ge 0$:
> 
> * Nếu $j = i$: $P_{ii}(t) = e^{-\lambda_i t}$.
> * Nếu $j > i$:
> 
> $$
> P_{ij}(t) = \sum_{k=i}^j e^{-\lambda_k t} \prod_{\substack{r=i \\ r \ne k}}^j \frac{\lambda_r}{\lambda_r - \lambda_k} - \sum_{k=i}^{j-1} e^{-\lambda_k t} \prod_{\substack{r=i \\ r \ne k}}^{j-1} \frac{\lambda_r}{\lambda_r - \lambda_k}.
> $$

> [!prf]
> Theo **Đồng nhất thức đếm – chờ của quá trình sinh thuần**, với $j > i$ ta có:
> 
> $$
> P_{ij}(t) = \mathbb{P}\Big(\sum_{k=i}^{j} X_k > t\Big) - \mathbb{P}\Big(\sum_{k=i}^{j-1} X_k > t\Big),
> $$
> 
> trong đó các biến $X_k \sim \text{Exp}(\lambda_k)$ độc lập. Vì các tốc độ $\lambda_i, \dots, \lambda_j > 0$ đôi một phân biệt, áp dụng bổ đề **Hàm đuôi của tổng các biến phân phối mũ khác tham số - Phân phối Hypoexponential** cho hai tổng $\sum_{k=i}^j X_k$ và $\sum_{k=i}^{j-1} X_k$ ta thu được ngay công thức cần chứng minh.

> [!thm] (Xác suất chuyển của quá trình Yule)
> Xét quá trình Yule $\{X(t), t \ge 0\}$ với tốc độ sinh cá thể $\lambda > 0$ (tức $\lambda_n = n\lambda$ với $n \ge 1$, $\mu_n = 0$). Khi đó, với mọi $t \ge 0$:
> 
> 1. **Khởi đầu từ $1$ cá thể ($X(0) = 1$):** Với mọi $j \ge 1$, $X(t)$ khi biết $X(0) = 1$ tuân theo phân phối hình học $\text{Geom}(e^{-\lambda t})$:
> 
> $$
> P_{1j}(t) = \mathbb{P}\big(X(t) = j \;\big|\; X(0) = 1\big) = e^{-\lambda t}\big(1 - e^{-\lambda t}\big)^{j-1}.
> $$
> 
> 2. **Khởi đầu từ $i$ cá thể ($X(0) = i \ge 1$):** Với mọi $j \ge i \ge 1$, $X(t)$ khi biết $X(0) = i$ tuân theo phân phối nhị thức âm $\text{NegBin}(i, e^{-\lambda t})$:
> 
> $$
> P_{ij}(t) = \mathbb{P}\big(X(t) = j \;\big|\; X(0) = i\big) = \binom{j-1}{i-1} e^{-i\lambda t}\big(1 - e^{-\lambda t}\big)^{j-i},
> $$
> 
> và $P_{ij}(t) = 0$ nếu $j < i$.

> [!prf]
> **(1)** Với $j = 1$, $P_{11}(t) = e^{-\lambda_1 t} = e^{-\lambda t}$, khớp với công thức. Xét $j > 1$. Vì các tốc độ $\lambda_k = k\lambda$ ($k \ge 1$) dương và đôi một phân biệt, áp dụng định lý **Xác suất chuyển của quá trình sinh thuần có tốc độ phân biệt** tại $i = 1$ và rút gọn thừa số chung $\lambda$ ở tử và mẫu:
> 
> $$
> P_{1j}(t) = \underbrace{\sum_{k=1}^j e^{-k\lambda t} \prod_{\substack{r=1 \\ r \ne k}}^j \frac{r}{r - k}}_{A} - \underbrace{\sum_{k=1}^{j-1} e^{-k\lambda t} \prod_{\substack{r=1 \\ r \ne k}}^{j-1} \frac{r}{r - k}}_{B}.
> $$
> 
> Tách số hạng ứng với $k = j$ trong tổng $A$:
> 
> $$
> \prod_{r=1}^{j-1} \frac{r}{r - j} = \prod_{r=1}^{j-1} (-1)\frac{r}{j - r} = (-1)^{j-1} \frac{(j-1)!}{(j-1)!} = (-1)^{j-1} = (-1)^{j-1}\binom{j-1}{j-1}.
> $$
> 
> Với mỗi $k \in \{1, \dots, j-1\}$, gộp hai số hạng tương ứng ở $A$ và $B$:
> 
> $$
> \begin{aligned}
> e^{-k\lambda t}\left(\prod_{\substack{r=1 \\ r \ne k}}^j \frac{r}{r - k} - \prod_{\substack{r=1 \\ r \ne k}}^{j-1} \frac{r}{r - k}\right)
> &= e^{-k\lambda t}\left(\frac{j}{j - k} - 1\right)\prod_{\substack{r=1 \\ r \ne k}}^{j-1} \frac{r}{r - k} \\
> &= e^{-k\lambda t}\frac{k}{j - k}\cdot\frac{1 \cdots (k-1)(k+1) \cdots (j-1)}{(1-k)\cdots(-1)(1)\cdots(j-1-k)} \\
> &= e^{-k\lambda t}\frac{(j-1)!}{(-1)^{k-1}(k-1)!\,(j-k)!} \\
> &= (-1)^{k-1}\binom{j-1}{k-1}e^{-k\lambda t}.
> \end{aligned}
> $$
> 
> Cộng số hạng $k = j$ với các số hạng $k = 1, \dots, j-1$ rồi đổi chỉ số $m = k - 1$:
> 
> $$
> P_{1j}(t) = \sum_{k=1}^j (-1)^{k-1}\binom{j-1}{k-1}e^{-k\lambda t} = e^{-\lambda t}\sum_{m=0}^{j-1} \binom{j-1}{m}\big(-e^{-\lambda t}\big)^m = e^{-\lambda t}\big(1 - e^{-\lambda t}\big)^{j-1},
> $$
> 
> trong đó bước cuối dùng khai triển nhị thức Newton.
> 
> **(2)** Trong quá trình Yule, các cá thể sinh sản hoàn toàn độc lập với nhau và không tương tác. Do đó, khi hệ bắt đầu từ $i$ cá thể phân biệt ($X(0) = i$), tổng số cá thể tại thời điểm $t$ phân rã thành tổng của $i$ quá trình Yule con độc lập xuất phát từ từng cá thể ban đầu:
> 
> $$
> X(t) = \sum_{r=1}^i Y^{(r)}(t),
> $$
> 
> trong đó $Y^{(1)}(t), \dots, Y^{(i)}(t)$ độc lập và có cùng phân phối với $X(t) \mid X(0) = 1$. Theo khẳng định (1), mỗi $Y^{(r)}(t) \sim \text{Geom}(p)$ với tham số $p = e^{-\lambda t}$. Theo định nghĩa **Phân phối Mũ, phân phối Hình học và phân phối Nhị thức âm**, tổng của $i$ biến độc lập $\text{Geom}(e^{-\lambda t})$ tuân theo phân phối $\text{NegBin}(i, e^{-\lambda t})$, suy ra:
> 
> $$
> P_{ij}(t) = \mathbb{P}\Big(\sum_{r=1}^i Y^{(r)}(t) = j\Big) = \binom{j-1}{i-1} e^{-i\lambda t}\big(1 - e^{-\lambda t}\big)^{j-i}, \qquad \forall j \ge i \ge 1.
> $$

Bảng đối chiếu cấu trúc giữa quá trình Poisson, xích Markov rời rạc và xích Markov liên tục)

$$
\begin{array}{|l|l|l|l|}
\hline
\begin{array}{@{}l@{}}\textbf{Thành phần} \\ \textbf{cấu trúc}\end{array} & \begin{array}{@{}l@{}}\textbf{Xích Markov} \\ \textbf{rời rạc (DTMC)}\end{array} & \begin{array}{@{}l@{}}\textbf{Quá trình} \\ \textbf{Poisson}\end{array} & \begin{array}{@{}l@{}}\textbf{Xích Markov} \\ \textbf{liên tục (CTMC)}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Trục thời gian} \\ \textbf{\& không gian}\end{array} & 
\begin{array}{@{}l@{}}n \in \mathbb{N}, \\ E \text{ đếm được}\end{array} & 
\begin{array}{@{}l@{}}t \in [0, \infty), \\ E = \mathbb{N}\end{array} & 
\begin{array}{@{}l@{}}t \in [0, \infty), \\ E \text{ đếm được}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Toán tử sinh} \\ \textbf{động lực}\end{array} & 
\begin{array}{@{}l@{}}\text{Sai phân } L = P - I, \\ \text{ma trận } P = (p_{ij})\end{array} & 
\begin{array}{@{}l@{}}\text{Tốc độ hằng } \lambda > 0, \\ \text{nhảy } +1\end{array} & 
\begin{array}{@{}l@{}}\text{Ma trận sinh } Q = P'(0) = (q_{ij}), \\ \text{tốc độ rời } \nu_i\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Thời gian lưu} \\ \textbf{tại trạng thái}\end{array} & 
\begin{array}{@{}l@{}}T_i \sim \text{Geom}(1 - p_{ii}) \\ \text{(không nhớ rời rạc)}\end{array} & 
T_n \overset{\text{i.i.d.}}{\sim} \text{Exp}(\lambda) & 
\begin{array}{@{}l@{}}T_i \sim \text{Exp}(\nu_i) \\ \text{(không nhớ liên tục)}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Phương trình} \\ \textbf{\& nghiệm tiến hóa}\end{array} & 
\begin{array}{@{}l@{}}P^{(m+n)} = P^{(m)} P^{(n)}, \\ P^{(n)} = P^n\end{array} & 
\begin{array}{@{}l@{}}\mu_{t+s} = \mu_t * \mu_s, \\ \mathbb{P}'_n(t) = -\lambda \mathbb{P}_n(t) \\ \phantom{\mathbb{P}'_n(t) =} + \lambda \mathbb{P}_{n-1}(t)\end{array} & 
\begin{array}{@{}l@{}}P(s+t) = P(s)P(t), \\ P'(t) = QP(t) = P(t)Q, \\ P(t) = e^{tQ}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Phương pháp} \\ \textbf{giải tường minh}\end{array} & 
\begin{array}{@{}l@{}}\text{Chéo hóa } P = VDV^{-1} \\ \implies P^n = VD^nV^{-1}\end{array} & 
\begin{array}{@{}l@{}}\text{Khai triển Taylor /} \\ \text{tích phân từng phần}\end{array} & 
\begin{array}{@{}l@{}}\text{Chéo hóa + đạo hàm tại } 0, \\ \text{hoặc Resolvent:} \\ R(\lambda) = (\lambda I - Q)^{-1}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Cạnh tranh} \\ \textbf{\& cộng gộp}\end{array} & 
\begin{array}{@{}l@{}}\min(U, V) \sim \\ \text{Geom}(p_1 + p_2 - p_1 p_2)\end{array} & 
\begin{array}{@{}l@{}}\min\big(T_1^{(1)}, T_1^{(2)}\big) \sim \\ \text{Exp}(\lambda_1 + \lambda_2)\end{array} & 
\begin{array}{@{}l@{}}\text{Sinh – Tử:} \\ T_i = \min(B_i, D_i) \\ \phantom{T_i} \sim \text{Exp}(\lambda_i + \mu_i), \\ p_{i,i+1} = \frac{\lambda_i}{\lambda_i+\mu_i}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Đối ngẫu} \\ \textbf{đếm – chờ}\end{array} & 
\begin{array}{@{}l@{}}\{X(m) \ge k\} \\ = \{G_k \le m\}\end{array} & 
\begin{array}{@{}l@{}}\{N(t) < n\} = \{S_n > t\}, \\ S_n \sim \text{Gamma}(n, \lambda)\end{array} & 
\begin{array}{@{}l@{}}\text{Sinh thuần:} \\ \{X(t) < j\} = \left\{\sum_{k=i}^{j-1} X_k > t\right\} \\ \text{(Hypoexponential)}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Điều kiện} \\ \textbf{phân phối dừng}\end{array} & 
\begin{array}{@{}l@{}}\pi P = \pi \iff \pi L = 0 \\ \pi_j(1 - p_{jj}) = \sum_{i \ne j}\pi_i p_{ij}\end{array} & 
\begin{array}{@{}l@{}}\text{Không có} \\ \text{(trạng thái thoát ra } \infty\text{)}\end{array} & 
\begin{array}{@{}l@{}}\pi P(t) = \pi \iff \pi Q = 0 \\ \pi_j \nu_j = \sum_{i \ne j}\pi_i q_{ij}\end{array} \\
\hline
\end{array}
$$
