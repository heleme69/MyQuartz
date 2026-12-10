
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
> \begin{align*}
> &\mathbb{P}_{i_0}(T^{(1)} > t_1, \dots, T^{(n)} > t_n \mid Y_1 = i_1, \dots, Y_n = i_n) \\
> &\qquad = \frac{\mathbb{P}_{i_0}(T^{(1)} > t_1, Y_1 = i_1, \dots, T^{(n)} > t_n, Y_n = i_n)}{\mathbb{P}_{i_0}(Y_1 = i_1, \dots, Y_n = i_n)} \\
> &\qquad = \frac{\prod_{r=1}^n (e^{-\nu_{i_{r-1}} t_r} p_{i_{r-1} i_r})}{\prod_{r=1}^n p_{i_{r-1} i_r}} \\
> &\qquad = \prod_{r=1}^n e^{-\nu_{i_{r-1}} t_r}.
> \end{align*}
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

> [!prp] (Khôi phục tham số kiến tạo và ý nghĩa thông tin của ma trận sinh $Q$)
> Cho CTMC thuần nhất (không có trạng thái tức thời) trên không gian trạng thái $E$ có ma trận cường độ chuyển $Q = (q_{ij})_{i, j \in E}$. Ma trận $Q$ mã hóa đầy đủ toàn bộ thông tin về sự tiến hóa theo thời gian của quá trình; cụ thể, từ duy nhất ma trận $Q$ ta khôi phục duy nhất hai thành phần trong **Định nghĩa kiến tạo của Xích Markov thời gian liên tục** cho mọi trạng thái $i \in E$:
> 
> 1. **Tốc độ rời trạng thái và phân phối thời gian lưu:** Tốc độ rời trạng thái $i$ là $\nu_i = -q_{ii} \in [0, \infty)$. Theo **Phân phối mũ của thời gian lưu lại trạng thái**, nếu $\nu_i = 0$ thì $i$ là trạng thái hấp thụ ($T_i = \infty$ hầu chắc chắn); nếu $\nu_i > 0$ thì thời gian lưu $T_i \sim \text{Exp}(-q_{ii})$ với kỳ vọng $\mathbb{E}_i[T_i] = \dfrac{1}{-q_{ii}}$.
> 2. **Ma trận xác suất chuyển của xích nhúng $\widetilde{P} = (p_{ij})_{i, j \in E}$:** Xác suất chọn trạng thái đích ngay sau khi rời khỏi trạng thái $i$ được xác định bởi:
> 
> $$
> p_{ij} = \begin{cases}
> \dfrac{q_{ij}}{-q_{ii}} = \dfrac{q_{ij}}{\displaystyle\sum_{k \ne i} q_{ik}}, & \text{nếu } q_{ii} < 0 \text{ và } j \ne i, \\[14pt]
> 0, & \text{nếu } q_{ii} < 0 \text{ và } j = i, \\[8pt]
> \delta_{\{i=j\}}, & \text{nếu } q_{ii} = 0.
> \end{cases}
> $$
> 
> Khi quá trình không bùng nổ, vì $(\{\nu_i\}_{i \in E}, \widetilde{P})$ xác định duy nhất luật của quá trình theo **Định nghĩa kiến tạo của Xích Markov thời gian liên tục**, ma trận $Q$ chứa trọn vẹn thông tin xác định động lực tiến hóa của CTMC.

> [!prf]
> Cố định một trạng thái bất kỳ $i \in E$.
> 
> **1. Khôi phục tốc độ rời trạng thái $\nu_i$:** Theo **Ma trận cường độ chuyển - Ma trận sinh vô cùng bé**, phần tử trên đường chéo chính của $Q$ được định nghĩa là $q_{ii} = -\nu_i$, suy ra trực tiếp $\nu_i = -q_{ii}$. Vì $\nu_i \in [0, \infty)$ nên $q_{ii} \le 0$ và $|q_{ii}| = -q_{ii} = \nu_i < \infty$. Áp dụng **Phân phối mũ của thời gian lưu lại trạng thái**, khi $\nu_i = -q_{ii} = 0$ thì $T_i = \infty$ hầu chắc chắn ($i$ là trạng thái hấp thụ); khi $\nu_i = -q_{ii} > 0$ thì $T_i \sim \text{Exp}(\nu_i) = \text{Exp}(-q_{ii})$ và $\mathbb{E}_i[T_i] = \frac{1}{\nu_i} = \frac{1}{-q_{ii}}$.
> 
> **2. Khôi phục ma trận xác suất nhảy $\widetilde{P} = (p_{ij})_{i, j \in E}$:**
> * *Trường hợp $q_{ii} = 0$ ($\nu_i = 0$):* Trạng thái $i$ là trạng thái hấp thụ. Theo quy ước trong **Định nghĩa kiến tạo của Xích Markov thời gian liên tục**, $p_{ii} = 1$ và $p_{ij} = 0$ với mọi $j \ne i$, tức là $p_{ij} = \delta_{\{i=j\}}$.
> * *Trường hợp $q_{ii} < 0$ ($\nu_i = -q_{ii} > 0$):* Theo quy ước của xích nhúng trong **Định nghĩa kiến tạo của Xích Markov thời gian liên tục**, quá trình không tự nhảy về chính nó tại thời điểm rời trạng thái nên $p_{ii} = 0$. Với $j \ne i$, từ định nghĩa $q_{ij} = \nu_i p_{ij}$ và tính chất tổng hàng bằng $0$ của $Q$ ($-q_{ii} = \nu_i = \sum_{k \ne i} q_{ik} > 0$), chia hai vế cho $\nu_i = -q_{ii} > 0$ ta thu được:
> 
> $$
> p_{ij} = \frac{q_{ij}}{\nu_i} = \frac{q_{ij}}{-q_{ii}} = \frac{q_{ij}}{\displaystyle\sum_{k \ne i} q_{ik}}.
> $$
> 
> Rõ ràng $p_{ij} \ge 0$ (do $q_{ij} \ge 0$ và $-q_{ii} > 0$) và $\sum_{j \ne i} p_{ij} = \frac{\sum_{j \ne i} q_{ij}}{-q_{ii}} = 1$, nên $\widetilde{P}$ là ma trận xác suất chuyển hợp lệ của xích nhúng.
> 
> **3. Tính đầy đủ thông tin của $Q$:** Hai mục (1) và (2) chứng tỏ ánh xạ $(\{\nu_i\}_{i \in E}, \widetilde{P}) \mapsto Q$ là một song ánh. Theo **Định nghĩa kiến tạo của Xích Markov thời gian liên tục**, cặp thành phần $(\{\nu_i\}_{i \in E}, \widetilde{P})$ (cùng điều kiện không bùng nổ) hoàn toàn xác định luật xác suất của CTMC trên toàn trục thời gian $[0, \infty)$; do đó ma trận $Q$ chứa đầy đủ mọi thông tin về sự tiến hóa của quá trình.

> [!prp] (Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov)
> Giả sử CTMC thuần nhất $\{X(t), t \ge 0\}$ trên $E$ có tốc độ rời bị chặn đều: $\bar\nu := \sup_{i \in E} \nu_i < \infty$ (điều này luôn thỏa mãn khi $E$ hữu hạn). Khi đó:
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
> **(1)** Với $X(0) = i$, gọi $S_1 = T^{(1)} \sim \text{Exp}(\nu_i)$ là thời điểm nhảy đầu tiên và $S_2 = T^{(1)} + T^{(2)}$ là thời điểm nhảy thứ hai. Vì mỗi $T^{(r)}$ bị chặn dưới ngẫu nhiên bởi biến $\text{Exp}(\bar\nu)$, xác suất có ít nhất hai bước nhảy trong $(0, h]$ thỏa mãn:
> 
> $$
> \mathbb{P}_i(S_2 \le h) \le \mathbb{P}\big(\text{Poisson}(\bar\nu h) \ge 2\big) = 1 - e^{-\bar\nu h} - \bar\nu h e^{-\bar\nu h} \le \frac{(\bar\nu h)^2}{2} = o(h),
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
> Vì $e^{-\bar\nu h} \le e^{-\nu_i u} e^{-\nu_j(h-u)} \le 1$ với $u \in [0, h]$, tích phân trên nằm giữa $\nu_i h e^{-\bar\nu h}$ và $\nu_i h$, nên bằng $\nu_i h + o(h)$. Nhân với $p_{ij}$ cho $P_{ij}(h) = \nu_i p_{ij} h + o(h) = q_{ij} h + o(h)$ đều theo $i, j$. Chia hai vế cho $h$ (sau khi trừ $P_{ij}(0) = \delta_{\{i=j\}}$) và cho $h \to 0^+$ cho công thức đạo hàm tại $0$.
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
> Lập luận tương tự cho sai phân lùi $\frac{P_{ij}(t) - P_{ij}(t-h)}{h} = \sum_{k \in E} P_{ik}(t-h)\frac{P_{kj}(h) - \delta_{\{k=j\}}}{h}$ khi $0 < h < t$ kết hợp tính liên tục đều của $P_{ik}(\cdot)$ (suy ra từ $|P_{ik}(t) - P_{ik}(t-h)| \le 1 - P_{ii}(h) + \sum_{r \ne i} P_{ir}(h) \le 2\bar\nu h \to 0$) cho đạo hàm trái trùng với đạo hàm phải. Ở cấp độ ma trận (khi $E$ hữu hạn hoặc $\|Q\|_\infty < \infty$), phép biến đổi trên chính là:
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
> Cho CTMC thuần nhất $\{X(t), t \ge 0\}$ trên $E$ với họ ma trận chuyển $\{P(t), t \ge 0\}$ và ma trận sinh $Q$ ($\|Q\|_\infty < \infty$). Đặt $\eta^{(0)} = (\eta_i^{(0)})_{i \in E}$ là vector hàng biểu diễn **phân phối ban đầu** ($\eta_i^{(0)} = \mathbb{P}(X(0) = i)$), và $\eta^{(t)} = (\eta_j^{(t)})_{j \in E}$ là vector hàng biểu diễn **phân phối vô điều kiện** tại thời điểm $t \ge 0$ ($\eta_j^{(t)} = \mathbb{P}(X(t) = j)$). Khi đó:
> 
> 1. Với mọi $t \ge 0$:
> 
> $$
> \eta_j^{(t)} = \sum_{i \in E} \eta_i^{(0)} P_{ij}(t) \iff \eta^{(t)} = \eta^{(0)} P(t) = \eta^{(0)} e^{tQ}.
> $$
> 
> 2. Vector hàm $t \mapsto \eta^{(t)}$ thỏa mãn phương trình vi phân tuyến tính $\dfrac{d}{dt}\eta^{(t)} = \eta^{(t)} Q$ với điều kiện đầu $\eta^{(0)}$.

> [!prf]
> **(1)** Cố định $t \ge 0$ và $j \in E$. Họ các biến cố xuất phát $\{X(0) = i\}_{i \in E}$ đôi một xung khắc và phủ kín không gian mẫu $\Omega$, lập thành một hệ đầy đủ. Áp dụng công thức xác suất toàn phần cho biến cố $\{X(t) = j\}$:
> 
> $$
> \eta_j^{(t)} = \mathbb{P}(X(t) = j) = \sum_{i \in E} \mathbb{P}(X(0) = i)\,\mathbb{P}\big(X(t) = j \;\big|\; X(0) = i\big) = \sum_{i \in E} \eta_i^{(0)} P_{ij}(t)
> $$
> 
> (các số hạng có $\eta_i^{(0)} = 0$ bằng $0$ ở cả hai vế). Biểu thức vế phải chính là tọa độ thứ $j$ của tích giữa vector hàng $\eta^{(0)}$ và ma trận $P(t) = e^{tQ}$, nên $\eta^{(t)} = \eta^{(0)} P(t) = \eta^{(0)} e^{tQ}$.
> 
> **(2)** Lấy đạo hàm theo $t$ của $\eta^{(t)} = \eta^{(0)} P(t)$ (hợp lệ nhờ $\sum_{i \in E} \eta_i^{(0)} = 1$ và tính hội tụ đều theo chuẩn hàng của $P'(t)$) rồi thay phương trình Kolmogorov tiến $P'(t) = P(t)Q$ từ **Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận**:
> 
> $$
> \frac{d}{dt}\eta^{(t)} = \eta^{(0)} P'(t) = \eta^{(0)} P(t) Q = \eta^{(t)} Q.
> $$

> [!obs] (Toán tử sinh trong thời gian rời rạc và thời gian liên tục)
> Xét không gian trạng thái đếm được $E$, ma trận đơn vị $I$, và vector cột $\mathbf{1} = (1, 1, \dots)^\top$. Động lực tiến hóa của xích Markov thuần nhất trên cả hai trục thời gian đều được điều khiển bởi một **toán tử sinh** (*generator*) đóng vai trò vận tốc dòng chảy xác suất giữa các trạng thái:
> 
> 1. **Toán tử sinh rời rạc (Ma trận sai phân một bước $L$):** Đối với xích Markov thời gian rời rạc (DTMC) có ma trận chuyển một bước $P = (p_{ij})_{i, j \in E}$, **toán tử sinh rời rạc** được định nghĩa là ma trận sai phân $L := P - I$, với các phần tử:
> 
> $$
> L_{ij} = p_{ij} \ge 0 \quad (i \ne j), \qquad L_{ii} = -(1 - p_{ii}) = -\sum_{j \ne i} p_{ij} \le 0, \qquad L\mathbf{1} = \mathbf{0}.
> $$
> 
> Gọi $\Delta P^{(n)} := P^{(n+1)} - P^{(n)}$ là sai phân tiến theo bước $n \in \mathbb{N}$ (với $P^{(n)} = P^n$ và $P^{(0)} = I$). Khi đó họ $\{P^{(n)}\}_{n \ge 0}$ thỏa mãn phương trình sai phân tuyến tính (tương đương rời rạc của hệ phương trình Kolmogorov tiến và lùi) và có nghiệm tường minh:
> 
> $$
> \Delta P^{(n)} = P^{(n)} L = L P^{(n)}, \qquad P^{(n)} = (I + L)^n = \sum_{k=0}^n \binom{n}{k} L^k, \qquad \forall n \in \mathbb{N}.
> $$
> 
> 2. **Toán tử sinh liên tục (Ma trận cường độ chuyển $Q$):** Đối với xích Markov thời gian liên tục (CTMC) có họ ma trận chuyển $\{P(t)\}_{t \ge 0}$ (với $P(0) = I$ và tốc độ rời bị chặn đều $\sup_{i \in E} \nu_i < \infty$), **toán tử sinh liên tục** là đạo hàm phải của họ ma trận chuyển tại gốc thời gian, $Q := P'(0) = \lim_{h \to 0^+} \dfrac{P(h) - I}{h}$, với các phần tử:
> 
> $$
> q_{ij} = \nu_i p_{ij} \ge 0 \quad (i \ne j), \qquad q_{ii} = -\nu_i = -\sum_{j \ne i} q_{ij} \le 0, \qquad Q\mathbf{1} = \mathbf{0},
> 
> $$
> 
> trong đó $\widetilde{P} = (p_{ij})_{i, j \in E}$ là ma trận xác suất chuyển của xích nhúng rời rạc.
> 
> $$
> \frac{d}{dt}P(t) = P(t)Q = QP(t), \qquad P(t) = e^{tQ} = \sum_{k=0}^\infty \frac{t^k}{k!} Q^k, \qquad \forall t \ge 0.
> $$
> 
> 3. **Đối chiếu trực quan và phân biệt ký hiệu:**
>    * **Cấu trúc đại số và cân bằng dòng:** Cả $L$ và $Q$ đều thuộc lớp ma trận có phần tử ngoài đường chéo không âm (dòng xác suất chảy vào), phần tử trên đường chéo không dương (tổng dòng xác suất thoát ra), và tổng mỗi hàng bằng $0$ (bảo toàn xác suất). Tại trạng thái cân bằng, điều kiện phân phối dừng $\pi$ đều biểu diễn sự triệt tiêu của vận tốc biến thiên phân phối: $\pi P = \pi \iff \pi L = 0$ trong DTMC và $\pi P(t) = \pi \iff \pi Q = 0$ trong CTMC.
>    * **Tránh nhầm ký hiệu với khối $Q$ chính tắc:** Trong bài toán hấp thụ của DTMC (xem **Dạng chính tắc của Ma trận chuyển (Canonical Form)** và **Ma trận Green và liên hệ với ma trận cơ bản trong bài toán hấp thụ**), ký hiệu $Q$ dùng để chỉ khối ma trận xác suất chuyển con thu hẹp trên tập trạng thái thoáng qua $E_0$, có $0 \le Q_{ij} \le 1$ và tổng hàng $\le 1$. Trong CTMC, $Q$ là ma trận tốc độ trên toàn không gian trạng thái $E$ với đường chéo âm và tổng hàng bằng $0$.

> [!prf]
> **1. Chứng minh cho toán tử sinh rời rạc $L = P - I$:**
> * *Tính chất phần tử:* Với $i \ne j$, $I_{ij} = 0$ nên $L_{ij} = p_{ij} - 0 = p_{ij} \ge 0$. Với $i = j$, $I_{ii} = 1$ nên $L_{ii} = p_{ii} - 1 = -(1 - p_{ii}) \le 0$ (do $0 \le p_{ii} \le 1$). Nhân ma trận $L$ với vector cột $\mathbf{1}$ và sử dụng tính chất ma trận ngẫu nhiên $P\mathbf{1} = \mathbf{1}$, $I\mathbf{1} = \mathbf{1}$:
> 
> $$
> L\mathbf{1} = (P - I)\mathbf{1} = P\mathbf{1} - I\mathbf{1} = \mathbf{1} - \mathbf{1} = \mathbf{0},
> $$
> 
> tức là $\sum_{j \in E} L_{ij} = 0$ với mọi $i \in E$, suy ra $L_{ii} = -\sum_{j \ne i} L_{ij} = -\sum_{j \ne i} p_{ij}$.
> * *Phương trình sai phân và nghiệm:* Theo phương trình Chapman – Kolmogorov rời rạc, $P^{(n+1)} = P^n P = P P^n$. Trừ hai vế cho $P^{(n)} = P^n I = I P^n$:
> 
> $$
> \Delta P^{(n)} = P^{(n+1)} - P^{(n)} = P^n(P - I) = P^{(n)} L \quad \text{và} \quad \Delta P^{(n)} = (P - I)P^n = L P^{(n)}.
> $$
> 
> Từ định nghĩa $L = P - I \iff P = I + L$, lấy lũy thừa bậc $n \in \mathbb{N}$ và áp dụng khai triển nhị thức Newton cho cặp ma trận giao hoán $(I, L)$ ($IL = LI = L$), ta thu được:
> 
> $$
> P^{(n)} = P^n = (I + L)^n = \sum_{k=0}^n \binom{n}{k} I^{n-k} L^k = \sum_{k=0}^n \binom{n}{k} L^k.
> $$
> 
> **2. Chứng minh cho toán tử sinh liên tục $Q = P'(0)$:**
> Các tính chất phần tử của $Q$ và hệ phương trình vi phân Kolmogorov tiến/lùi suy ra từ **Khai triển tiệm cận xác suất chuyển và hệ phương trình vi phân Kolmogorov**, còn biểu diễn nghiệm duy nhất $P(t) = e^{tQ}$ được thiết lập trong **Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận** và **Đặc trưng tương đương của Q-matrix qua tính ngẫu nhiên của hàm mũ ma trận**.
> 
> Hơn nữa, $e^{tQ}$ chính là giới hạn liên tục của toán tử rời rạc: chia đoạn $[0, t]$ thành $n$ bước nhỏ độ dài $h = \frac{t}{n}$, sử dụng xấp xỉ bậc nhất $P\big(\frac{t}{n}\big) = I + \frac{t}{n}Q + o\big(\frac{1}{n}\big)$ và tính chất nửa nhóm $P(t) = \big[P\big(\frac{t}{n}\big)\big]^n$, cho $n \to \infty$ (theo chuẩn hàng $\|\cdot\|_\infty$) ta được:
> 
> $$
> P(t) = \lim_{n \to \infty} \left(I + \frac{t}{n}Q + o\Big(\frac{1}{n}\Big)\right)^n = \lim_{n \to \infty} \left(I + \frac{t}{n}Q\right)^n = e^{tQ}.
> $$
> 
> **3. Chứng minh điều kiện cân bằng dòng:**
> * Trong DTMC, với phân phối $\pi = (\pi_i)_{i \in E}$, ta có $\pi L = \pi(P - I) = \pi P - \pi$, nên $\pi P = \pi \iff \pi L = 0$.
> * Trong CTMC, $\pi P(t) = \pi$ ($\forall t \ge 0$) $\iff \pi Q = 0$ sẽ được chứng minh trong **Phân phối dừng và phương trình cân bằng của Xích Markov thời gian liên tục** sau đây.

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
> Trong quá trình Poisson tốc độ $\lambda$, khoảng thời gian giữa hai sự kiện liên tiếp là các biến ngẫu nhiên độc lập có phân phối ${} \text{Exp}(\bar\nu)$ và mỗi sự kiện làm trạng thái tăng đúng $1$ đơn vị ($i \to i+1$), nên $\{N(t), t \ge 0\}$ khớp chính xác với **Định nghĩa kiến tạo của Xích Markov thời gian liên tục** với $\nu_i = \lambda$ và $p_{i, i+1} = 1$.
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

> [!rem] (Bài toán và hai hướng tiếp cận)
> Ta đã biết $P(t) = e^{tQ}$ (xem **Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận**), nhưng chuỗi $\sum_n \frac{t^n}{n!}Q^n$ chưa cho công thức tường minh của từng $P_{ij}(t)$. Trong phần này, ta xét $E = \{1, \dots, d\}$ hữu hạn và dùng hai cách đưa bài toán về đại số tuyến tính: rút $e^{tQ}$ về tổ hợp của các lũy thừa $Q$ nhờ phổ của $Q$, hoặc biến hệ vi phân Kolmogorov thành hệ đại số bằng biến đổi Laplace.
> 
> Các kết quả được phát biểu cho ma trận vuông $A$ cỡ $d$ rồi áp dụng với $A = Q$ (khi đó $e^{tA} = P(t)$). Ta ký hiệu $\theta_m$ là các trị riêng, $s$ là biến Laplace, và $\lambda$ chỉ dùng cho tốc độ trong các mô hình.

> [!obs] (Hướng phổ: rút $e^{tQ}$ về đa thức của $Q$)
> Khi biết các trị riêng của $Q$, ta rút được $e^{tQ}$ về một đa thức của $Q$ có bậc nhỏ hơn $d$. Nếu các trị riêng đều đơn thì $Q$ chéo hóa được và mọi thứ quy về nội suy Lagrange.

> [!thm] (Nội suy Lagrange – Sylvester và hệ Vandermonde cho trị riêng đơn)
> Giả sử $A$ có $d$ trị riêng đôi một phân biệt $\theta_1, \dots, \theta_d$. Đặt đa thức Lagrange $\ell_m(x) = \prod_{r \ne m}\frac{x - \theta_r}{\theta_m - \theta_r}$ và **ma trận thành phần phổ**
> 
> $$
> Z_m := \ell_m(A) = \prod_{r \ne m}\frac{A - \theta_r I}{\theta_m - \theta_r}.
> $$
> 
> Khi đó:
> 
> 1. $A^k = \sum_{m=1}^d \theta_m^k Z_m$ với mọi $k \in \mathbb{N}$, và $\sum_m Z_m = I$.
> 2. Với mọi $t \in \mathbb{R}$: $e^{tA} = \sum_{m=1}^d e^{\theta_m t}Z_m$.
> 3. Với mỗi cặp $(i, j)$, $(e^{tA})_{ij} = \sum_m c_m e^{\theta_m t}$ với $c_m = (Z_m)_{ij}$, và $(c_1, \dots, c_d)$ là **nghiệm duy nhất** của hệ
> 
> $$
> \sum_{m=1}^d c_m\theta_m^k = (A^k)_{ij}, \qquad k = 0, 1, \dots, d-1.
> $$

> [!prf]
> Vì $A$ có $d$ trị riêng phân biệt nên chéo hóa được: $A = VDV^{-1}$, $D = \operatorname{diag}(\theta_1, \dots, \theta_d)$. Với đa thức $g$ bất kỳ, $A^n = VD^nV^{-1}$ cho $g(A) = Vg(D)V^{-1}$ với $g(D) = \operatorname{diag}(g(\theta_1), \dots, g(\theta_d))$.
> 
> Lấy $g = \ell_m$. Do $\ell_m(\theta_n) = \delta_{\{m=n\}}$ nên $\ell_m(D) = E_{mm}$ (ma trận chỉ có phần tử $(m,m)$ bằng $1$), tức $Z_m = VE_{mm}V^{-1}$.
> 
> **(1)** Ta có $D^k = \sum_m \theta_m^k E_{mm}$ và $I = \sum_m E_{mm}$. Nhân $V$ bên trái, $V^{-1}$ bên phải:
> 
> $$
> A^k = VD^kV^{-1} = \sum_m \theta_m^k VE_{mm}V^{-1} = \sum_m \theta_m^k Z_m, \qquad I = \sum_m Z_m.
> $$
> 
> **(2)** Theo phần (3) của **Chuẩn hàng và sự hội tụ của hàm mũ ma trận**, $e^{tA} = Ve^{tD}V^{-1}$, mà $e^{tD} = \sum_m e^{\theta_m t}E_{mm}$. Do đó $e^{tA} = \sum_m e^{\theta_m t}Z_m$.
> 
> **(3)** Dạng của $(e^{tA})_{ij}$ là phần tử $(i, j)$ của (2). Lấy phần tử $(i, j)$ của (1) cho hệ phương trình đã nêu. Về tính duy nhất, giả sử $(c_m')$ cũng là nghiệm và đặt $\delta_m = c_m - c_m'$. Khi đó $\sum_m \delta_m\theta_m^k = 0$ với $k = 0, \dots, d-1$, nên $\sum_m \delta_m g(\theta_m) = 0$ với mọi đa thức $g$ bậc $\le d-1$. Chọn $g = \ell_n$ ta được $\delta_n = 0$ với mọi $n$.

> [!obs] (Quy trình ba bước tìm $P_{ij}(t)$ bằng hệ Vandermonde)
> Từ **Nội suy Lagrange – Sylvester và hệ Vandermonde cho trị riêng đơn**, ta tìm $P_{ij}(t)$ theo ba bước:
> 
> 1. Phân tích $\det(sI - Q)$ để tìm $d$ trị riêng đôi một phân biệt $\theta_1, \dots, \theta_d$ (luôn có $\theta = 0$ vì $Q\mathbf{1} = \mathbf{0}$).
> 2. Tính các phần tử $(Q^k)_{ij}$ với $k = 0, 1, \dots, d-1$ (với $Q^0 = I$) và lập hệ $\sum_{m=1}^d c_m\theta_m^k = (Q^k)_{ij}$. Đây chính là điều kiện $\frac{d^k}{dt^k}P_{ij}(t)\big|_{t=0} = (Q^k)_{ij}$ trong **Tính chất nửa nhóm và nghiệm duy nhất của hệ phương trình Kolmogorov qua hàm mũ ma trận**, và ma trận hệ số Vandermonde khả nghịch nên nghiệm $(c_1, \dots, c_d)$ duy nhất.
> 3. Giải hệ tìm $c_m$ rồi đọc $P_{ij}(t) = \sum_{m=1}^d c_m e^{\theta_m t}$. Ta chỉ cần trị riêng và các lũy thừa $Q^k$, không cần tìm vector riêng.

> [!rem] (Trị riêng bội và khối Jordan)
> Khi có trị riêng bội, $Q$ có thể không chéo hóa được và ta cần dạng chuẩn Jordan. Khối Jordan cỡ $k$ ứng với $\theta$ là $J_k(\theta) = \theta I_k + N_k$, trong đó $(N_k)_{a,a+1} = 1$ và các phần tử còn lại bằng $0$. Việc tính hàm mũ của khối Jordan rất đơn giản vì phần lũy linh $N_k$ triệt tiêu ở một lũy thừa hữu hạn.

> [!lem] (Hàm mũ của khối Jordan)
> Với khối Jordan $J_k(\theta) = \theta I_k + N_k$, ta có $N_k^k = 0$ và với mọi $t \in \mathbb{R}$:
> 
> $$
> e^{tJ_k(\theta)} = e^{\theta t}\sum_{l=0}^{k-1}\frac{t^l}{l!}N_k^l.
> $$
> 
> Đặc biệt, nếu $A = \theta I + N$ với $N^2 = 0$ (khối cỡ $2$) thì
> 
> $$
> e^{tA} = e^{\theta t}\big(I + tN\big) = e^{\theta t}\big(I + t(A - \theta I)\big).
> $$
> 
> Hơn nữa, nếu $A = VJV^{-1}$ với $J$ chéo khối gồm các khối Jordan thì $e^{tA} = Ve^{tJ}V^{-1}$, trong đó $e^{tJ}$ chéo khối với các khối $e^{tJ_k(\theta)}$.

> [!prf]
> Gọi $e_1, \dots, e_k$ là cơ sở chính tắc. Từ $(N_k)_{a, a+1} = 1$ ta có $N_ke_b = e_{b-1}$ (quy ước $e_0 = 0$), nên quy nạp cho $N_k^le_b = e_{b-l}$, và do đó $N_k^k = 0$.
> 
> Vì $\theta tI_k$ giao hoán với $tN_k$, phần (3) của **Chuẩn hàng và sự hội tụ của hàm mũ ma trận** cho
> 
> $$
> e^{tJ_k(\theta)} = e^{\theta t}e^{tN_k} = e^{\theta t}\sum_{l=0}^\infty\frac{t^l}{l!}N_k^l = e^{\theta t}\sum_{l=0}^{k-1}\frac{t^l}{l!}N_k^l.
> $$
> 
> Trường hợp riêng $k = 2$ cho công thức $e^{\theta t}(I + tN)$ với $N = A - \theta I$. Cuối cùng, lũy thừa của ma trận chéo khối là chéo khối với các khối được lũy thừa riêng. Chuỗi của $e^{tJ}$ vì thế tách theo từng khối, còn $A^n = VJ^nV^{-1}$ cho $e^{tA} = Ve^{tJ}V^{-1}$.

> [!obs] (Ý tưởng nội suy Hermite cho trị riêng bội)
> Công thức $e^{tA} = e^{\theta t}\big(I + t(A - \theta I)\big)$ ở trường hợp khối cỡ $2$ chính là $h_t(A)$ với $h_t(x) = e^{\theta t}\big(1 + t(x - \theta)\big)$. Đa thức bậc $1$ này khớp **giá trị và đạo hàm** của $f_t(x) = e^{tx}$ tại $\theta$: $h_t(\theta) = e^{\theta t}$ và $h_t'(\theta) = te^{\theta t} = f_t'(\theta)$. Tổng quát, nếu $\theta_m$ có bội cần xét là $k_m$ thì ta chọn đa thức $h_t$ khớp $f_t$ cùng $k_m - 1$ đạo hàm đầu tại mỗi $\theta_m$ và có $e^{tA} = h_t(A)$ (**nội suy Hermite**). Phiên bản đơn giản này là mở rộng tự nhiên của nội suy Lagrange, và mỗi trị riêng bội sinh ra các số hạng dạng $t^le^{\theta t}$.

> [!exm] (Trị riêng bội $2 \times 2$: khối thoáng qua của xích hai giai đoạn cùng tốc độ)
> Xét CTMC trên $E = \{0, 1, 2\}$: từ $0$ nhảy sang $1$ với tốc độ $\lambda$, từ $1$ nhảy sang $2$ với tốc độ $\lambda$, và $2$ là trạng thái hấp thụ. Khi đó
> 
> $$
> Q = \begin{pmatrix}-\lambda & \lambda & 0 \\ 0 & -\lambda & \lambda \\ 0 & 0 & 0\end{pmatrix} = \begin{pmatrix}A_0 & \mathbf{a} \\ \mathbf{0}^\top & 0\end{pmatrix}, \qquad A_0 = \begin{pmatrix}-\lambda & \lambda \\ 0 & -\lambda\end{pmatrix}.
> $$
> 
> **Rút về khối thoáng qua.** Quy nạp theo $n \ge 1$ cho $Q^n = \begin{pmatrix}A_0^n & A_0^{n-1}\mathbf{a} \\ \mathbf{0}^\top & 0\end{pmatrix}$. Thật vậy, nếu đúng với $n$ thì
> 
> $$
> Q^{n+1} = Q^nQ = \begin{pmatrix}A_0^{n+1} & A_0^n\mathbf{a} \\ \mathbf{0}^\top & 0\end{pmatrix}.
> $$
> 
> Do đó khối trên-trái của $e^{tQ} = \sum_n\frac{t^n}{n!}Q^n$ là $e^{tA_0}$, tức $P_{ij}(t) = (e^{tA_0})_{ij}$ với $i, j \in \{0, 1\}$, và $P_{i2}(t) = 1 - P_{i0}(t) - P_{i1}(t)$.
> 
> $A_0$ chỉ có trị riêng $\theta = -\lambda$ (bội đại số $2$) và $A_0 \ne -\lambda I$, nên $A_0$ không chéo hóa được. Ta tính $e^{tA_0}$ bằng hai cách.
> 
> **Cách 1 (Jordan).** Chọn $V = \operatorname{diag}(\lambda, 1)$ và $J = \begin{pmatrix}-\lambda & 1 \\ 0 & -\lambda\end{pmatrix} = J_2(-\lambda)$. Nhân ra: $(VJV^{-1})_{01} = \lambda \cdot 1 \cdot 1 = \lambda$ và các phần tử còn lại giữ nguyên, nên $A_0 = VJV^{-1}$. Theo **Hàm mũ của khối Jordan**, $e^{tJ} = e^{-\lambda t}\begin{pmatrix}1 & t \\ 0 & 1\end{pmatrix}$, suy ra
> 
> $$
> e^{tA_0} = Ve^{tJ}V^{-1} = e^{-\lambda t}\begin{pmatrix}1 & \lambda t \\ 0 & 1\end{pmatrix}.
> $$
> 
> **Cách 2 (Hermite).** Đặt $N = A_0 + \lambda I = \begin{pmatrix}0 & \lambda \\ 0 & 0\end{pmatrix}$, khi đó $N^2 = 0$. Đa thức Hermite $h_t(x) = e^{-\lambda t}\big(1 + t(x + \lambda)\big)$ cho
> 
> $$
> e^{tA_0} = h_t(A_0) = e^{-\lambda t}(I + tN) = e^{-\lambda t}\begin{pmatrix}1 & \lambda t \\ 0 & 1\end{pmatrix},
> $$
> 
> trùng với Cách 1.
> 
> **Kết luận và kiểm tra.** $P_{00}(t) = P_{11}(t) = e^{-\lambda t}$, $P_{10}(t) = 0$, $P_{01}(t) = \lambda te^{-\lambda t}$ và $P_{02}(t) = 1 - e^{-\lambda t}(1 + \lambda t)$. Giá trị $P_{01}(t)$ khớp với công thức Poisson $e^{-\lambda t}\frac{(\lambda t)^1}{1!}$ trong **Quá trình Poisson dưới góc nhìn Xích Markov thời gian liên tục**. Kiểm tra phương trình Kolmogorov tiến: $P_{01}'(t) = \lambda e^{-\lambda t} - \lambda^2te^{-\lambda t} = \lambda P_{00}(t) - \lambda P_{01}(t)$. Số hạng $te^{-\lambda t}$ do khối Jordan cỡ $2$ sinh ra.

> [!obs] (Hướng Laplace: từ hệ Kolmogorov sang hệ đại số)
> Cách thứ hai bắt đầu từ chính hệ vi phân Kolmogorov $P'(t) = P(t)Q$, $P(0) = I$. Biến đổi Laplace đổi phép đạo hàm theo $t$ thành phép nhân với $s$, nên hệ vi phân trở thành hệ đại số, và nghiệm bội không cần dựng khối Jordan mà xuất hiện dưới dạng cực bội của phân thức hữu tỉ.

> [!def] (Biến đổi Laplace và ma trận Resolvent)
> Biến đổi Laplace của hàm $f: [0, \infty) \to \mathbb{C}$ liên tục, thỏa $|f(t)| \le Ce^{\gamma t}$, là
> 
> $$
> \hat{f}(s) := \int_0^\infty e^{-st}f(t)\,dt, \qquad \operatorname{Re}s > \gamma.
> $$
> 
> Với hàm ma trận, phép biến đổi lấy theo từng phần tử. Ta thừa nhận **tính duy nhất**: nếu hai hàm liên tục $f, g$ như trên có $\hat{f}(s) = \hat{g}(s)$ với mọi $s$ đủ lớn thì $f = g$. **Ma trận Resolvent** của họ ma trận bị chặn $\{e^{tA}\}_{t \ge 0}$ là $R(s) := \int_0^\infty e^{-st}e^{tA}\,dt$ với $s > 0$. Với $A = Q$, $R(s) = \int_0^\infty e^{-st}P(t)\,dt$, tồn tại với mọi $s > 0$ vì $0 \le P_{ij}(t) \le 1$.

> [!lem] (Laplace của đạo hàm và của $t^ke^{-ct}$)
> 1. Nếu $f \in C^1[0, \infty)$ với $|f|, |f'| \le Ce^{\gamma t}$ thì $\widehat{f'}(s) = s\hat{f}(s) - f(0)$ với $\operatorname{Re}s > \gamma$.
> 2. Với $c \in \mathbb{C}$ và $k \in \mathbb{N}$, hàm $g_k(t) = \frac{t^k}{k!}e^{-ct}$ có $\hat{g}_k(s) = \frac{1}{(s + c)^{k+1}}$. Nói cách khác, $\frac{1}{(s - \theta)^{k+1}} \longleftrightarrow \frac{t^k}{k!}e^{\theta t}$.

> [!prf]
> **(1)** Tích phân từng phần trên $[0, T]$:
> 
> $$
> \int_0^Te^{-st}f'(t)\,dt = e^{-sT}f(T) - f(0) + s\int_0^Te^{-st}f(t)\,dt.
> $$
> 
> Vì $|e^{-sT}f(T)| \le Ce^{-(\operatorname{Re}s - \gamma)T} \to 0$ khi $T \to \infty$, ta được $\widehat{f'}(s) = s\hat{f}(s) - f(0)$.
> 
> **(2)** Với $k = 0$: $\hat{g}_0(s) = \int_0^\infty e^{-(s+c)t}dt = \frac{1}{s+c}$. Với $k \ge 1$, $g_k(0) = 0$ và $g_k' = g_{k-1} - cg_k$. Lấy Laplace hai vế và dùng (1): $s\hat{g}_k = \hat{g}_{k-1} - c\hat{g}_k$, tức $\hat{g}_k = \frac{\hat{g}_{k-1}}{s + c}$. Quy nạp theo $k$ cho $\hat{g}_k(s) = (s+c)^{-(k+1)}$.

> [!thm] (Ma trận Resolvent từ phương trình Kolmogorov)
> Cho ma trận vuông $A$ cỡ $d$ có các phần tử của $e^{tA}$ bị chặn trên $[0, \infty)$ (đúng với $A = Q$ và với các khối thoáng qua của $P(t)$). Khi đó với mọi $s > 0$, ma trận $sI - A$ khả nghịch và
> 
> $$
> R(s) = (sI - A)^{-1}, \qquad r_{ij}(s) = \frac{(-1)^{i+j}|M_{ji}(s)|}{\det(sI - A)},
> $$
> 
> trong đó $M_{ji}(s)$ là ma trận con thu được từ $sI - A$ bằng cách bỏ hàng $j$ và cột $i$. Mỗi $r_{ij}$ là phân thức hữu tỉ thực sự (tử bậc $\le d-1$, mẫu monic bậc $d$). Nếu $r_{ij}(s) = \sum_{m,l}\frac{b_{m,l}}{(s - \theta_m)^l}$ là khai triển phân thức đơn giản thì
> 
> $$
> \big(e^{tA}\big)_{ij} = \sum_{m, l}b_{m,l}\frac{t^{l-1}}{(l-1)!}e^{\theta_mt}.
> $$

> [!prf]
> Đặt $F(t) = e^{tA}$. Theo phần (3) của **Chuẩn hàng và sự hội tụ của hàm mũ ma trận**, $F'(t) = F(t)A$ (với $A = Q$ đây là phương trình Kolmogorov tiến), và $F'$ bị chặn vì mỗi phần tử của $F'$ là tổ hợp tuyến tính hữu hạn các phần tử của $F$. Áp dụng phần (1) của **Laplace của đạo hàm và của $t^ke^{-ct}$** cho từng phần tử với $\gamma = 0$:
> 
> $$
> sR(s) - F(0) = R(s)A \iff R(s)(sI - A) = I.
> $$
> 
> Từ $\det R(s)\cdot\det(sI - A) = 1$, ma trận $sI - A$ khả nghịch và $R(s) = (sI - A)^{-1}$. Công thức phần tử suy ra từ $B^{-1} = \frac{\operatorname{adj}B}{\det B}$ với $(\operatorname{adj}B)_{ij} = (-1)^{i+j}|M_{ji}|$. Mỗi phần tử của $sI - A$ là đa thức bậc $\le 1$ theo $s$ nên $|M_{ji}|$ có bậc $\le d-1$, còn $\det(sI - A)$ là đa thức monic bậc $d$.
> 
> Phân thức hữu tỉ thực sự luôn khai triển được thành tổng các phân thức đơn giản. Dùng phần (2) của **Laplace của đạo hàm và của $t^ke^{-ct}$** với $c = -\theta_m$, $k = l - 1$ ta nghịch đảo được từng số hạng. Hai hàm liên tục $(e^{tA})_{ij}$ và $\sum b_{m,l}\frac{t^{l-1}}{(l-1)!}e^{\theta_mt}$ có cùng biến đổi Laplace $r_{ij}(s)$ nên bằng nhau theo tính duy nhất.

> [!obs] (Quy trình ba bước tìm $P_{ij}(t)$ bằng biến đổi Laplace)
> Từ **Ma trận Resolvent từ phương trình Kolmogorov**, ta tìm $P_{ij}(t)$ theo ba bước:
> 
> 1. Phân tích $\det(sI - Q)$ để tìm trị riêng và bội (luôn có nghiệm $s = 0$ vì $Q\mathbf{1} = \mathbf{0}$).
> 2. Tính $r_{ij}(s)$ bằng công thức phần phụ đại số.
> 3. Khai triển phân thức đơn giản rồi nghịch đảo từng số hạng. Với cực đơn $\theta_m$, hệ số là $b_m = \big[(s - \theta_m)r_{ij}(s)\big]_{s = \theta_m}$.

> [!exm] (Trị riêng bội $2 \times 2$ bằng biến đổi Laplace)
> Xét lại khối thoáng qua $A_0 = \begin{pmatrix}-\lambda & \lambda \\ 0 & -\lambda\end{pmatrix}$. Các phần tử của $e^{tA_0}$ là xác suất chuyển nên nằm trong $[0, 1]$, do đó **Ma trận Resolvent từ phương trình Kolmogorov** áp dụng được. Ta có
> 
> $$
> sI - A_0 = \begin{pmatrix}s + \lambda & -\lambda \\ 0 & s + \lambda\end{pmatrix}, \qquad \det(sI - A_0) = (s + \lambda)^2,
> $$
> 
> nên $-\lambda$ là cực bội $2$. Ma trận phụ hợp của $\begin{pmatrix}p & q \\ 0 & p\end{pmatrix}$ là $\begin{pmatrix}p & -q \\ 0 & p\end{pmatrix}$, nên
> 
> $$
> R_0(s) = \frac{1}{(s+\lambda)^2}\begin{pmatrix}s + \lambda & \lambda \\ 0 & s + \lambda\end{pmatrix} = \begin{pmatrix}\dfrac{1}{s + \lambda} & \dfrac{\lambda}{(s + \lambda)^2} \\[8pt] 0 & \dfrac{1}{s + \lambda}\end{pmatrix}.
> $$
> 
> Các phần tử đã ở dạng phân thức đơn giản. Dùng $\frac{1}{s+\lambda} \leftrightarrow e^{-\lambda t}$ và $\frac{1}{(s+\lambda)^2} \leftrightarrow te^{-\lambda t}$:
> 
> $$
> e^{tA_0} = \begin{pmatrix}e^{-\lambda t} & \lambda te^{-\lambda t} \\ 0 & e^{-\lambda t}\end{pmatrix},
> $$
> 
> trùng với kết quả từ khối Jordan và nội suy Hermite. Cực bội $2$ chỉ xuất hiện ở phần tử $r_{01}$, tương ứng với khối Jordan cỡ $2$.

> [!obs] (Liên hệ giữa hai cách tiếp cận)
> Hai cách tiếp cận thực chất là một: **cực của Resolvent chính là trị riêng của $A$**, và **bậc cực bội bằng kích thước khối Jordan**. Với trị riêng đơn, $(sI - A)^{-1} = \sum_m\frac{Z_m}{s - \theta_m}$, nên hệ số $c_m = (Z_m)_{ij}$ trong **Nội suy Lagrange – Sylvester và hệ Vandermonde cho trị riêng đơn** chính là thặng dư của $r_{ij}$ tại $\theta_m$. Với trị riêng bội, cực bậc $l$ sinh ra số hạng $t^{l-1}e^{\theta t}$, giống như các lũy thừa $N^l$ trong **Hàm mũ của khối Jordan**. Hai cách chỉ khác nhau ở công cụ: một bên khai triển $e^{tA}$ theo các lũy thừa của $A$, một bên khai triển $(sI - A)^{-1}$ theo các phân thức đơn giản.

> [!exm] (Xích Markov 3 trạng thái với trị riêng đơn)
> Xét CTMC thuần nhất trên $E = \{1, 2, 3\}$ với
> 
> $$
> Q = \begin{pmatrix}-3 & 1 & 2 \\ 0 & -1 & 1 \\ 1 & 1 & -2\end{pmatrix}.
> $$
> 
> **Trị riêng.** Khai triển $\det(sI - Q)$ theo cột 1:
> $$
> \begin{align*}
> \det\begin{pmatrix}
> s+3 & -1 & -2 \\
> 0 & s+1 & -1 \\
> -1 & -1 & s+2
> \end{pmatrix}
> &= (s+3)\big[(s+1)(s+2)-1\big] - \big[1+2(s+1)\big] \\
> &= s^3 + 6s^2 + 8s \\
> &= s(s+2)(s+4).
> \end{align*}
> $$
> 
> Vậy $Q$ có ba trị riêng đơn $\theta_1 = 0$, $\theta_2 = -2$, $\theta_3 = -4$. Ta tính $P_{13}(t)$ bằng hai cách.
> 
> **Cách 1 (hệ Vandermonde).** Theo **Nội suy Lagrange – Sylvester và hệ Vandermonde cho trị riêng đơn**, $P_{13}(t) = c_1 + c_2e^{-2t} + c_3e^{-4t}$ với $(Q^0)_{13} = 0$, $(Q)_{13} = 2$ và
> 
> $$
> (Q^2)_{13} = (-3,\, 1,\, 2)\cdot(2,\, 1,\, -2)^\top = -6 + 1 - 4 = -9.
> $$
> 
> Hệ phương trình là
> 
> $$
> \begin{cases}c_1 + c_2 + c_3 = 0, \\ -2c_2 - 4c_3 = 2, \\ 4c_2 + 16c_3 = -9.\end{cases}
> $$
> 
> Từ phương trình thứ hai, $c_2 = -1 - 2c_3$. Thế vào phương trình thứ ba: $-4 - 8c_3 + 16c_3 = -9 \Rightarrow c_3 = -\frac{5}{8}$, suy ra $c_2 = \frac{1}{4}$ và $c_1 = \frac{3}{8}$. Vậy
> 
> $$
> P_{13}(t) = \frac{3}{8} + \frac{1}{4}e^{-2t} - \frac{5}{8}e^{-4t}.
> $$
> 
> **Cách 2 (Resolvent và Laplace ngược).** Bỏ hàng $3$ và cột $1$ của $sI - Q$ ta được $M_{31} = \begin{pmatrix}-1 & -2 \\ s+1 & -1\end{pmatrix}$, $|M_{31}| = 1 + 2(s+1) = 2s + 3$. Theo **Ma trận Resolvent từ phương trình Kolmogorov**:
> 
> $$
> r_{13}(s) = \frac{(-1)^{1+3}|M_{31}|}{\det(sI - Q)} = \frac{2s + 3}{s(s+2)(s+4)} = \frac{a}{s} + \frac{b}{s+2} + \frac{c}{s+4}.
> $$
> 
> Các cực đều đơn nên
> 
> $$
> a = \frac{3}{2 \cdot 4} = \frac{3}{8}, \qquad b = \frac{2(-2) + 3}{(-2)(-2+4)} = \frac{-1}{-4} = \frac{1}{4}, \qquad c = \frac{2(-4) + 3}{(-4)(-4+2)} = \frac{-5}{8}.
> $$
> 
> Nghịch đảo từng số hạng bằng $\frac{1}{s + c'} \leftrightarrow e^{-c't}$ cho cùng kết quả $P_{13}(t) = \frac{3}{8} + \frac{1}{4}e^{-2t} - \frac{5}{8}e^{-4t}$. Bộ hệ số $\big(\frac{3}{8}, \frac{1}{4}, -\frac{5}{8}\big)$ của hai cách trùng nhau, đúng như **Liên hệ giữa hai cách tiếp cận** (thặng dư $= (Z_m)_{13}$).
> 
> **Kiểm tra.** Tại $t = 0$: $\frac{3}{8} + \frac{1}{4} - \frac{5}{8} = 0 = P_{13}(0)$. Khi $t \to \infty$, $P_{13}(t) \to \frac{3}{8}$. Giá trị này khớp với $\pi_3$ của phân phối dừng $\pi = \big(\frac{1}{8}, \frac{1}{2}, \frac{3}{8}\big)$, thỏa $\pi Q = \big(-\frac{3}{8} + \frac{3}{8},\ \frac{1}{8} - \frac{1}{2} + \frac{3}{8},\ \frac{2}{8} + \frac{1}{2} - \frac{6}{8}\big) = (0, 0, 0)$ theo **Phân phối dừng và phương trình cân bằng của Xích Markov thời gian liên tục**.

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
\begin{array}{@{}l@{}}\mu_{t+s} = \mu_t * \mu_s, \\ P'_n(t) = -\lambda P_n(t) \\ \phantom{P'_n(t) =} + \lambda P_{n-1}(t) \end{array} & 
\begin{array}{@{}l@{}}P(s+t) = P(s)P(t), \\ P'(t) = QP(t) = P(t)Q, \\ P(t) = e^{tQ}\end{array} \\
\hline
\begin{array}{@{}l@{}}\textbf{Phương pháp} \\ \textbf{giải tường minh}\end{array} & 
\begin{array}{@{}l@{}}\text{Chéo hóa } P = VDV^{-1} \\ \implies P^n = VD^nV^{-1}\end{array} & 
\begin{array}{@{}l@{}}\text{Khai triển Taylor /} \\ \text{tích phân từng phần}\end{array} & 
\begin{array}{@{}l@{}}\text{Chéo hóa + đạo hàm tại } 0, \\ \text{hoặc Resolvent:} \\ R(s) = (sI - Q)^{-1}\end{array} \\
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
