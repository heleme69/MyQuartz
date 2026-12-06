
# 0. Mở đầu

Ký hiệu $\mathcal{P}_n$ là không gian các đa thức hệ số thực có bậc không vượt quá $n$, $\dim \mathcal{P}_n = n+1$. Hàm $f$ xác định trên một khoảng đóng $I \subset \mathbb{R}$ chứa các mốc nội suy. Với dãy mốc $X = (x_0, \dots, x_n)$, đặt
$$ \omega_X(x) = \prod_{j=0}^{n} (x - x_j). $$

> [!rem] Lộ trình
> 1. Mốc phân biệt: cơ sở Lagrange, cơ sở Newton, tỷ sai phân, công thức sai số.
> 2. Mốc lặp (Hermite): các kết quả của mục 1 được mở rộng, trong đó điều kiện $f(x_i) = p(x_i)$ được thay bằng điều kiện trùng khớp đạo hàm đến cấp $\alpha - 1$ tại mốc bội $\alpha$.
> 3. Trường hợp đặc biệt: Lagrange (mọi mốc đơn), Taylor (một mốc duy nhất).
> 4. Biểu diễn ma trận và thuật toán tính.

# 1. Nội suy với mốc phân biệt

> [!def] Bài toán nội suy Lagrange
> Cho $n+1$ mốc phân biệt $x_0, \dots, x_n \in I$ và hàm $f : I \to \mathbb{R}$. Bài toán yêu cầu xác định $p_n \in \mathcal{P}_n$ thỏa mãn
> $$ p_n(x_i) = f(x_i), \quad \forall i \in \{0, 1, \dots, n\}. $$

> [!prp] Định lý nội suy Lagrange (tồn tại và duy nhất)
> Với $n+1$ mốc phân biệt, tồn tại duy nhất $p_n \in \mathcal{P}_n$ thỏa mãn $p_n(x_i) = f(x_i)$ với mọi $i$.

> [!prf]
> Xét ánh xạ tuyến tính
> $$ T : \mathcal{P}_n \to \mathbb{R}^{n+1}, \quad T(q) = (q(x_0), q(x_1), \dots, q(x_n)). $$
> Giả sử $T(q) = 0$. Ta chứng minh quy nạp theo $k \in \{0, 1, \dots, n+1\}$ rằng $\pi_k \mid q$, với $\pi_k = \prod_{j=0}^{k-1} (x - x_j)$ và $\pi_0 = 1$.
> Với $k = 0$: hiển nhiên. Giả sử $\pi_k \mid q$ với $k \le n$, tức $q = \pi_k Q$. Tại $x_k$: $0 = q(x_k) = \pi_k(x_k) \, Q(x_k)$. Vì các mốc phân biệt nên $\pi_k(x_k) = \prod_{j<k}(x_k - x_j) \ne 0$, suy ra $Q(x_k) = 0$, tức $(x - x_k) \mid Q$ và $\pi_{k+1} = \pi_k (x - x_k) \mid q$.
> Với $k = n+1$: $\omega_X = \pi_{n+1} \mid q$. Vì $\deg \omega_X = n+1 > \deg q$ nên $q \equiv 0$. Vậy $\ker T = \{0\}$.
> Do $\dim \mathcal{P}_n = \dim \mathbb{R}^{n+1} = n+1$ và $T$ đơn ánh nên $T$ là song ánh. Phần tử $p_n = T^{-1}(f(x_0), \dots, f(x_n))$ tồn tại và duy nhất.

> [!rem] Liên hệ với định thức Vandermonde
> Trong cơ sở đơn thức, $T$ có ma trận Vandermonde $V = (x_i^k)_{0 \le i,k \le n}$ với $\det V = \prod_{0 \le i < j \le n} (x_j - x_i)$. Định thức này khác $0$ khi và chỉ khi các mốc phân biệt, phù hợp với kết luận $T$ khả nghịch.

> [!def] Cơ sở Lagrange
> Với mốc phân biệt $x_0, \dots, x_n$, các đa thức
> $$ \ell_i(x) = \prod_{\substack{j=0 \\ j \ne i}}^{n} \frac{x - x_j}{x_i - x_j}, \quad i \in \{0, \dots, n\} $$
> thuộc $\mathcal{P}_n$ và thỏa mãn $\ell_i(x_k) = \delta_{ik}$.

> [!prp] Công thức nội suy Lagrange
> $$ p_n(x) = \sum_{i=0}^{n} f(x_i) \, \ell_i(x). $$
> Hệ $\{\ell_i\}_{i=0}^n$ là cơ sở của $\mathcal{P}_n$.

> [!prf]
> Đặt $q = \sum_{i=0}^n f(x_i) \ell_i \in \mathcal{P}_n$. Với mỗi $k$,
> $$ q(x_k) = \sum_{i=0}^n f(x_i) \ell_i(x_k) = \sum_{i=0}^n f(x_i) \delta_{ik} = f(x_k). $$
> Do tính duy nhất, $q = p_n$.
> Giả sử $\sum_i c_i \ell_i = 0$. Tính giá trị tại $x_k$ cho $c_k = 0$ với mọi $k$. Vậy $\{\ell_i\}$ độc lập tuyến tính gồm $n+1$ phần tử trong không gian $(n+1)$ chiều, nên là cơ sở.

> [!rem] Hạn chế của cơ sở Lagrange
> Mỗi $\ell_i$ phụ thuộc vào toàn bộ tập mốc. Khi bổ sung mốc $x_{n+1}$, mọi $\ell_i$ thay đổi và $p_{n+1}$ không thể suy ra từ $p_n$ bằng một hiệu chỉnh đơn giản. Cơ sở Newton dưới đây có tính chất lồng nhau $\pi_k \mid \pi_{k+1}$ nên khắc phục hạn chế này.

> [!def] Cơ sở Newton và tỷ sai phân
> Với dãy mốc $(x_0, x_1, \dots, x_n)$, cơ sở Newton $\{\pi_k\}_{k=0}^n$ được định nghĩa bởi
> $$ \pi_0(x) = 1, \quad \pi_k(x) = \prod_{j=0}^{k-1} (x - x_j), \quad k \in \{1, \dots, n\}. $$
> Với mỗi $k$, gọi $p_k$ là đa thức nội suy của $f$ trên $(x_0, \dots, x_k)$. Tỷ sai phân cấp $k$, ký hiệu $f[x_0, \dots, x_k]$, là hệ số của $x^k$ trong $p_k$.

> [!prp] Tuyến tính và đối xứng của tỷ sai phân
> Với mốc phân biệt:
> 1. Với $\alpha, \beta \in \mathbb{R}$: $(\alpha f + \beta g)[x_0, \dots, x_n] = \alpha f[x_0, \dots, x_n] + \beta g[x_0, \dots, x_n]$.
> 2. Với mọi hoán vị $\sigma$ của $\{0, \dots, n\}$: $f[x_{\sigma(0)}, \dots, x_{\sigma(n)}] = f[x_0, \dots, x_n]$.

> [!prf]
> (1) Gọi $p_f, p_g$ là đa thức nội suy của $f, g$ trên $(x_0, \dots, x_n)$. Đa thức $\alpha p_f + \beta p_g \in \mathcal{P}_n$ thỏa mãn $(\alpha p_f + \beta p_g)(x_i) = \alpha f(x_i) + \beta g(x_i)$ với mọi $i$. Theo tính duy nhất, $\alpha p_f + \beta p_g = p_{\alpha f + \beta g}$. Hệ số của $x^n$ là ánh xạ tuyến tính theo đa thức, nên đẳng thức cần chứng minh thu được bằng cách so sánh hệ số của $x^n$ ở hai vế.
> (2) Điều kiện $p_n(x_i) = f(x_i)$ với mọi $i$ chỉ phụ thuộc vào tập $\{x_0, \dots, x_n\}$, không phụ thuộc thứ tự liệt kê. Do đó $p_n$ không đổi qua hoán vị mốc, và hệ số của $x^n$ cũng không đổi.

> [!prp] Khai triển Newton
> $$ p_n(x) = \sum_{k=0}^{n} f[x_0, \dots, x_k] \, \pi_k(x). $$

> [!prf]
> Ta chứng minh $p_k - p_{k-1} = f[x_0, \dots, x_k] \, \pi_k$ với mọi $k \in \{1, \dots, n\}$.
> Đặt $R_k = p_k - p_{k-1} \in \mathcal{P}_k$. Với $j \in \{0, \dots, k-1\}$, cả $p_k$ và $p_{k-1}$ nội suy $f$ tại $x_j$ nên
> $$ R_k(x_j) = f(x_j) - f(x_j) = 0. $$
> Như trong chứng minh định lý nội suy Lagrange, $R_k$ nhận $k$ mốc phân biệt $x_0, \dots, x_{k-1}$ làm nghiệm nên $R_k = \pi_k \, Q$ với $Q$ là đa thức. Vì $\deg R_k \le k$ và $\deg \pi_k = k$ nên $\deg Q \le 0$, tức $R_k = \gamma_k \pi_k$ với $\gamma_k \in \mathbb{R}$.
> So sánh hệ số của $x^k$: $\deg p_{k-1} \le k-1$ nên hệ số của $x^k$ trong $R_k$ bằng hệ số của $x^k$ trong $p_k$, tức $f[x_0, \dots, x_k]$. Hệ số của $x^k$ trong $\gamma_k \pi_k$ là $\gamma_k$ (do $\pi_k$ monic). Vậy $\gamma_k = f[x_0, \dots, x_k]$.
> Với $k = 0$, $p_0 = f(x_0) = f[x_0] \pi_0$. Cộng các đẳng thức theo $k$ (tổng thu gọn):
> $$ p_n = p_0 + \sum_{k=1}^{n} (p_k - p_{k-1}) = \sum_{k=0}^{n} f[x_0, \dots, x_k] \, \pi_k. $$

> [!prp] Nội suy chính xác trên không gian đa thức
> Cho $x_0, \dots, x_n$ phân biệt và $p_n$ là đa thức nội suy của $f$ trên $(x_0, \dots, x_n)$.
> 1. Nếu $f \in \mathcal{P}_n$ thì $p_n = f$.
> 2. Nếu $f \in \mathcal{P}_n$ thì $f[x_0, \dots, x_n]$ bằng hệ số của $x^n$ trong $f$. Đặc biệt $f \in \mathcal{P}_{n-1} \implies f[x_0, \dots, x_n] = 0$ và $f(x) = x^n \implies f[x_0, \dots, x_n] = 1$.

> [!prf]
> Đa thức $f \in \mathcal{P}_n$ trùng khớp với chính nó trên $X$, nên $f$ thỏa mãn mọi điều kiện trùng khớp. Theo tính duy nhất của đa thức nội suy Hermite, $p_n = f$. Hệ số của $x^n$ trong $p_n$ là $f[x_0, \dots, x_n]$ theo định nghĩa, từ đó có các kết luận còn lại: hệ số này bằng $0$ nếu $\deg f \le n-1$ và bằng $1$ nếu $f(x) = x^n$.

> [!prp] Nhân tử bậc nhất cho mốc lặp
> Cho $X = (x_0, \dots, x_n)$ có thể lặp, mốc bổ sung $c \in \mathbb{R}$ và $h(x) = (x - c) f(x)$. Khi đó
> $$ h[x_0, \dots, x_n, c] = f[x_0, \dots, x_n]. $$

> [!prf]
> (1) Đa thức $f \in \mathcal{P}_n$ thỏa mãn $f(x_i) = f(x_i)$ với mọi $i$ nên là đa thức thuộc $\mathcal{P}_n$ nội suy $f$ trên $(x_0, \dots, x_n)$. Theo tính duy nhất, $p_n = f$.
> (2) Theo định nghĩa, $f[x_0, \dots, x_n]$ là hệ số của $x^n$ trong $p_n$. Theo (1), $p_n = f$ nên hệ số này là hệ số của $x^n$ trong $f$. Nếu $\deg f \le n-1$ thì hệ số này bằng $0$. Nếu $f(x) = x^n$ thì hệ số bằng $1$.

> [!prp] Nhân tử bậc nhất
> Cho $x_0, \dots, x_{n+1}$ phân biệt và $h(x) = (x - x_{n+1}) f(x)$. Khi đó
> $$ h[x_0, \dots, x_{n+1}] = f[x_0, \dots, x_n]. $$

> [!prf]
> Gọi $p_n$ là đa thức nội suy của $f$ trên $(x_0, \dots, x_n)$ và đặt $H(x) = (x - x_{n+1}) p_n(x) \in \mathcal{P}_{n+1}$.
> Với $j \in \{0, \dots, n\}$: $H(x_j) = (x_j - x_{n+1}) p_n(x_j) = (x_j - x_{n+1}) f(x_j) = h(x_j)$.
> Với $j = n+1$: $H(x_{n+1}) = 0 = h(x_{n+1})$.
> Vậy $H \in \mathcal{P}_{n+1}$ nội suy $h$ trên $n+2$ mốc $(x_0, \dots, x_{n+1})$, nên $H$ là đa thức nội suy duy nhất. Hệ số của $x^{n+1}$ trong $H$ bằng hệ số của $x^n$ trong $p_n$, tức $f[x_0, \dots, x_n]$. Theo định nghĩa, hệ số đó là $h[x_0, \dots, x_{n+1}]$.

> [!algo] Công thức truy hồi và bảng tỷ sai phân
> Với $n \ge 1$ và $x_0, \dots, x_n$ phân biệt:
> $$ f[x_0, \dots, x_n] = \frac{f[x_1, \dots, x_n] - f[x_0, \dots, x_{n-1}]}{x_n - x_0}, \qquad f[x_i] = f(x_i). $$
> Bảng tỷ sai phân được lập theo từng cột: cột cấp $0$ gồm $f[x_i]$; mỗi phần tử cột cấp $k$ là hiệu hai phần tử liền kề của cột cấp $k-1$ chia cho $x_{i+k} - x_i$. Các phần tử $f[x_0, \dots, x_k]$ ở đường chéo trên cùng là hệ số của khai triển Newton.

> [!prf]
> Đặt $u(x) = (x - x_n) f(x)$ và $v(x) = (x - x_0) f(x)$.
> *Tính $u$.* Áp dụng mệnh đề nhân tử bậc nhất với dãy cơ sở $(x_0, \dots, x_{n-1})$ và mốc bổ sung $x_n$:
> $$ u[x_0, \dots, x_{n-1}, x_n] = f[x_0, \dots, x_{n-1}]. $$
> *Tính $v$.* Áp dụng mệnh đề nhân tử bậc nhất với dãy cơ sở $(x_1, \dots, x_n)$ và mốc bổ sung $x_0$:
> $$ v[x_1, \dots, x_n, x_0] = f[x_1, \dots, x_n]. $$
> Dãy $(x_1, \dots, x_n, x_0)$ là hoán vị của $(x_0, \dots, x_n)$, nên theo tính đối xứng $v[x_0, \dots, x_n] = v[x_1, \dots, x_n, x_0] = f[x_1, \dots, x_n]$.
> *Kết hợp.* Vì $(v - u)(x) = (x - x_0) f(x) - (x - x_n) f(x) = (x_n - x_0) f(x)$, tính tuyến tính cho
> $$ (x_n - x_0) \, f[x_0, \dots, x_n] = v[x_0, \dots, x_n] - u[x_0, \dots, x_n] = f[x_1, \dots, x_n] - f[x_0, \dots, x_{n-1}]. $$
> Chia hai vế cho $x_n - x_0 \ne 0$ ta thu được công thức truy hồi.

> [!exm] Bảng tỷ sai phân với $f(x) = x^3$
> Mốc $(0, 1, 2, 3)$, giá trị $f = (0, 1, 8, 27)$.
>
> $$
> \begin{array}{c|c|c|c|c}
> x_i & f[x_i] & \text{cấp 1} & \text{cấp 2} & \text{cấp 3} \\ \hline
> 0 & 0 & & & \\
>   &   & \frac{1-0}{1-0}=1 & & \\
> 1 & 1 & & \frac{7-1}{2-0}=3 & \\
>   &   & \frac{8-1}{2-1}=7 & & \frac{6-3}{3-0}=1 \\
> 2 & 8 & & \frac{19-7}{3-1}=6 & \\
>   &   & \frac{27-8}{3-2}=19 & & \\
> 3 & 27 & & & \\
> \end{array}
> $$
>
> Khai triển Newton:
> $$ p_3(x) = 0 + 1 \cdot x + 3 \, x(x-1) + 1 \cdot x(x-1)(x-2) = x + (3x^2 - 3x) + (x^3 - 3x^2 + 2x) = x^3. $$
> Hệ số $f[x_0, x_1, x_2, x_3] = 1$ bằng hệ số bậc cao nhất của $f$, phù hợp với $f'''(\xi)/3! = 1$ (xem định lý giá trị trung bình bên dưới).

> [!def] Sai phân tiến và mốc cách đều
> Với bước $h > 0$, toán tử sai phân tiến $\Delta$ được định nghĩa bởi $\Delta f(x) = f(x + h) - f(x)$ và $\Delta^k = \Delta(\Delta^{k-1})$, $\Delta^0 f = f$. Dãy mốc cách đều là $x_i = x_0 + ih$, $i \in \{0, \dots, n\}$. Ký hiệu
> $$ \binom{s}{k} = \frac{s(s-1)\cdots(s-k+1)}{k!}, \qquad \binom{s}{0} = 1. $$

> [!prp] Tỷ sai phân và công thức Newton tiến với mốc cách đều
> 1. Với mọi $a \in \mathbb{R}$ và $k \in \mathbb{N}$:
> $$ f[a, a+h, \dots, a+kh] = \frac{\Delta^k f(a)}{k! \, h^k}. $$
> 2. Với $x_i = x_0 + ih$ và $x = x_0 + sh$:
> $$ p_n(x_0 + sh) = \sum_{k=0}^{n} \binom{s}{k} \Delta^k f(x_0). $$

> [!prf]
> (1) Quy nạp theo $k$, với khẳng định "đúng với mọi $a$".
> Với $k = 0$: $f[a] = f(a) = \Delta^0 f(a) / (0! \, h^0)$.
> Giả sử khẳng định đúng với $k - 1$ và mọi $a$. Áp dụng công thức truy hồi cho dãy $(a, a+h, \dots, a+kh)$, trong đó mốc cuối trừ mốc đầu bằng $kh$:
> $$ f[a, \dots, a+kh] = \frac{f[a+h, \dots, a+kh] - f[a, \dots, a+(k-1)h]}{kh}. $$
> Dãy $(a+h, \dots, a+kh)$ và $(a, \dots, a+(k-1)h)$ đều gồm $k$ mốc cách đều bước $h$, bắt đầu tại $a + h$ và $a$. Theo giả thiết quy nạp:
> $$ f[a, \dots, a+kh] = \frac{1}{kh} \cdot \frac{\Delta^{k-1} f(a+h) - \Delta^{k-1} f(a)}{(k-1)! \, h^{k-1}} = \frac{\Delta^k f(a)}{k! \, h^k}. $$
> (2) Với $x = x_0 + sh$, $\pi_k(x) = \prod_{j=0}^{k-1} (sh - jh) = h^k \, s(s-1)\cdots(s-k+1) = h^k \, k! \binom{s}{k}$. Thay vào khai triển Newton và dùng (1):
> $$ p_n(x_0 + sh) = \sum_{k=0}^{n} \frac{\Delta^k f(x_0)}{k! \, h^k} \cdot h^k \, k! \binom{s}{k} = \sum_{k=0}^{n} \binom{s}{k} \Delta^k f(x_0). $$

> [!exm] Kiểm tra với $f(x) = x^3$, $x_0 = 0$, $h = 1$
> $\Delta f(0) = 1$, $\Delta^2 f(0) = f(2) - 2f(1) + f(0) = 6$, $\Delta^3 f(0) = f(3) - 3f(2) + 3f(1) - f(0) = 6$. Do đó
> $$ p_3(s) = s + 6 \cdot \frac{s(s-1)}{2} + 6 \cdot \frac{s(s-1)(s-2)}{6} = s^3, $$
> và $f[0, 1, 2, 3] = \frac{6}{3! \cdot 1^3} = 1$, khớp với bảng tỷ sai phân.

> [!prp] Công thức tường minh của tỷ sai phân
> Với mốc phân biệt,
> $$ f[x_0, \dots, x_n] = \sum_{i=0}^{n} \frac{f(x_i)}{\omega_X'(x_i)}, \qquad \omega_X'(x_i) = \prod_{\substack{j=0 \\ j \ne i}}^{n} (x_i - x_j). $$

> [!prf]
> Ta có $\ell_i(x) = \dfrac{1}{\omega_X'(x_i)} \prod_{j \ne i} (x - x_j)$. Tích $\prod_{j \ne i}(x - x_j)$ là đa thức monic bậc $n$, nên hệ số của $x^n$ trong $\ell_i$ là $1/\omega_X'(x_i)$.
> Từ $p_n = \sum_i f(x_i) \ell_i$, hệ số của $x^n$ trong $p_n$ là $\sum_i f(x_i)/\omega_X'(x_i)$. Theo định nghĩa, đó là $f[x_0, \dots, x_n]$.

> [!prp] Sai số nội suy dạng tỷ sai phân
> Cho $x \in I \setminus \{x_0, \dots, x_n\}$. Khi đó
> $$ f(x) - p_n(x) = f[x_0, \dots, x_n, x] \; \omega_X(x). $$

> [!prf]
> Gọi $p_{n+1}$ là đa thức nội suy của $f$ trên dãy $(x_0, \dots, x_n, x)$ gồm $n+2$ mốc phân biệt. Áp dụng khai triển Newton cho dãy này, với $\pi_{n+1} = \omega_X$:
> $$ p_{n+1}(t) = p_n(t) + f[x_0, \dots, x_n, x] \, \omega_X(t). $$
> Thay $t = x$ và dùng $p_{n+1}(x) = f(x)$:
> $$ f(x) = p_n(x) + f[x_0, \dots, x_n, x] \, \omega_X(x). $$

> [!prp] Định lý giá trị trung bình cho tỷ sai phân
> Cho $f \in C^n(I)$ và $x_0, \dots, x_n \in I$ phân biệt. Tồn tại $\xi \in [\min_i x_i, \max_i x_i]$ sao cho
> $$ f[x_0, \dots, x_n] = \frac{f^{(n)}(\xi)}{n!}. $$
> Hệ quả: nếu $f \in C^{n+1}(I)$ và $x \notin \{x_0, \dots, x_n\}$ thì tồn tại $\xi$ thuộc khoảng nhỏ nhất chứa $x_0, \dots, x_n, x$ sao cho
> $$ f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} \, \omega_X(x). $$

> [!prf]
> Với $n = 0$: $f[x_0] = f(x_0)$, chọn $\xi = x_0$. Xét $n \ge 1$ và đặt $g = f - p_n \in C^n(I)$, $\alpha = \min_i x_i$, $\beta = \max_i x_i$. Hàm $g$ có $n+1$ nghiệm phân biệt $x_0, \dots, x_n$ trong $[\alpha, \beta]$.
> Ta chứng minh quy nạp theo $k \in \{1, \dots, n\}$: $g^{(k)}$ có ít nhất $n+1-k$ nghiệm phân biệt trong $(\alpha, \beta)$. Với $k = 1$: giữa hai nghiệm liền kề của $g$, định lý Rolle cho một nghiệm của $g'$; các khoảng này rời nhau nên ta được $n$ nghiệm phân biệt. Bước $k \to k+1$ lặp lại lập luận trên cho $g^{(k)}$, từ $n+1-k$ nghiệm phân biệt thu được $n-k$ nghiệm phân biệt của $g^{(k+1)}$.
> Với $k = n$, tồn tại $\xi \in (\alpha, \beta)$ với $g^{(n)}(\xi) = 0$, tức $f^{(n)}(\xi) = p_n^{(n)}(\xi)$. Vì $p_n$ có hệ số bậc cao nhất $f[x_0, \dots, x_n]$ nên $p_n^{(n)} \equiv n! \, f[x_0, \dots, x_n]$. Suy ra $f^{(n)}(\xi) = n! \, f[x_0, \dots, x_n]$.
> Hệ quả thu được bằng cách áp dụng kết quả trên cho dãy $n+2$ mốc phân biệt $(x_0, \dots, x_n, x)$ và thay vào công thức sai số.

> [!rem] Cầu nối sang mốc lặp
> Công thức truy hồi mất ý nghĩa khi $x_n = x_0$ (dạng $0/0$). Tuy nhiên, định lý giá trị trung bình cho $|f[x_0, \dots, x_n]| \le \sup|f^{(n)}|/n!$ với mọi bộ mốc phân biệt, nên tỷ sai phân bị chặn khi các mốc tiến lại gần nhau. Mục 2 xác định tỷ sai phân trên dãy mốc có lặp bằng đa thức nội suy Hermite và chứng minh nó là giới hạn của tỷ sai phân trên các mốc phân biệt.

# 2. Nội suy Hermite (mốc lặp)

> [!prp] Điều kiện triệt tiêu đạo hàm và nghiệm bội
> Cho $q$ là đa thức, $z \in \mathbb{R}$, $m \in \mathbb{N}^*$. Khi đó
> $$ q^{(l)}(z) = 0 \;\; \forall l \in \{0, \dots, m-1\} \iff (x - z)^m \mid q. $$

> [!prf]
> Khai triển Taylor của đa thức tại $z$ (hữu hạn và chính xác):
> $$ q(x) = \sum_{l=0}^{\deg q} \frac{q^{(l)}(z)}{l!} (x - z)^l. $$
> ($\Rightarrow$) Các số hạng $l \le m-1$ có hệ số bằng $0$, nên mọi số hạng còn lại chứa nhân tử $(x-z)^m$.
> ($\Leftarrow$) Giả sử $q = (x - z)^m g$. Theo quy tắc Leibniz, với $l \le m-1$:
> $$ q^{(l)}(z) = \sum_{k=0}^{l} \binom{l}{k} \big[(x-z)^m\big]^{(k)}\Big|_{x=z} \, g^{(l-k)}(z). $$
> Với $k \le l < m$, $\big[(x-z)^m\big]^{(k)} = \frac{m!}{(m-k)!} (x-z)^{m-k}$ triệt tiêu tại $x = z$ do $m - k \ge 1$. Vậy $q^{(l)}(z) = 0$.

> [!def] Dãy mốc lặp và điều kiện trùng khớp
> Cho dãy $X = (x_0, \dots, x_n) \in \mathbb{R}^{n+1}$ (các mốc không nhất thiết phân biệt). Gọi $Z = \{z_1, \dots, z_r\}$ là tập các giá trị phân biệt của $X$ và $\alpha(z_i) + 1$ là số lần $z_i$ xuất hiện trong $X$. Khi đó
> $$ \sum_{i=1}^{r} (\alpha(z_i) + 1) = n + 1. $$
> Cho $f$ khả vi liên tục đến cấp $\max_i \alpha(z_i)$ trên $I$. Đa thức $p \in \mathcal{P}_n$ trùng khớp với $f$ trên $X$ nếu
> $$ p^{(l)}(z_i) = f^{(l)}(z_i), \quad \forall i \in \{1, \dots, r\}, \; \forall l \in \{0, \dots, \alpha(z_i)\}. $$
> Điều kiện này gồm $n+1$ ràng buộc và chỉ phụ thuộc vào các cặp $(z_i, \alpha(z_i))$, không phụ thuộc thứ tự liệt kê trong $X$.

> [!prp] Định lý nội suy Hermite (tồn tại và duy nhất)
> Tồn tại duy nhất $p_n \in \mathcal{P}_n$ trùng khớp với $f$ trên $X$.

> [!prf]
> Xét ánh xạ tuyến tính
> $$ T : \mathcal{P}_n \to \mathbb{R}^{n+1}, \quad T(q) = \big( q^{(l)}(z_i) \big)_{1 \le i \le r, \, 0 \le l \le \alpha(z_i)}. $$
> Giả sử $T(q) = 0$. Với mỗi $i$, $q^{(l)}(z_i) = 0$ với mọi $l \in \{0, \dots, \alpha(z_i)\}$, nên theo mệnh đề trên $(x - z_i)^{\alpha(z_i)+1} \mid q$. Các nhân tử $(x - z_i)^{\alpha(z_i)+1}$ đôi một nguyên tố cùng nhau (các $z_i$ phân biệt) nên tích của chúng chia hết $q$:
> $$ \prod_{i=1}^{r} (x - z_i)^{\alpha(z_i)+1} = \omega_X(x) \mid q. $$
> Vì $\deg \omega_X = n+1 > \deg q$ nên $q \equiv 0$. Vậy $T$ đơn ánh. Do $\dim \mathcal{P}_n = \dim \mathbb{R}^{n+1}$ nên $T$ là song ánh, suy ra $p_n = T^{-1}(f^{(l)}(z_i))$ tồn tại và duy nhất.

> [!def] Tỷ sai phân Hermite và cơ sở Newton suy rộng
> Với dãy $X = (x_0, \dots, x_n)$ có thể lặp, cơ sở Newton là
> $$ \pi_0 = 1, \quad \pi_k(x) = \prod_{j=0}^{k-1} (x - x_j). $$
> Ký hiệu $X_k = (x_0, \dots, x_k)$ và $p_k$ là đa thức nội suy Hermite của $f$ trên $X_k$. Tỷ sai phân $f[x_0, \dots, x_k]$ là hệ số của $x^k$ trong $p_k$. Với mốc phân biệt, định nghĩa này trùng với định nghĩa ở mục 1.

> [!prp] Tuyến tính và đối xứng của tỷ sai phân Hermite
> 1. $(\alpha f + \beta g)[x_0, \dots, x_n] = \alpha f[x_0, \dots, x_n] + \beta g[x_0, \dots, x_n]$.
> 2. $f[x_{\sigma(0)}, \dots, x_{\sigma(n)}] = f[x_0, \dots, x_n]$ với mọi hoán vị $\sigma$.

> [!prf]
> (1) Nếu $p_f, p_g$ trùng khớp với $f, g$ trên $X$ thì $\alpha p_f + \beta p_g \in \mathcal{P}_n$ thỏa mãn các điều kiện trùng khớp của $\alpha f + \beta g$ (đạo hàm tuyến tính). Theo tính duy nhất, đó là $p_{\alpha f + \beta g}$; so sánh hệ số của $x^n$.
> (2) Hệ điều kiện trùng khớp chỉ phụ thuộc vào các cặp $(z_i, \alpha(z_i))$, nên $p_n$ bất biến qua hoán vị $\sigma$. Hệ số của $x^n$ cũng bất biến.

> [!prp] Khai triển Newton cho nội suy Hermite
> $$ p_n(x) = \sum_{k=0}^{n} f[x_0, \dots, x_k] \, \pi_k(x). $$

> [!prf]
> Ta chứng minh $p_k - p_{k-1} = f[x_0, \dots, x_k] \, \pi_k$ với $k \in \{1, \dots, n\}$.
> Với $z \in \{x_0, \dots, x_{k-1}\}$, gọi $\mu_{k-1}(z)$ và $\mu_k(z)$ là số lần $z$ xuất hiện trong $X_{k-1}$ và $X_k$; khi đó $\mu_{k-1}(z) \le \mu_k(z)$. Đa thức $p_k$ thỏa mãn $p_k^{(l)}(z) = f^{(l)}(z)$ với $l < \mu_k(z)$, tức cũng với $l < \mu_{k-1}(z)$. Đa thức $p_{k-1}$ thỏa mãn cùng đẳng thức với $l < \mu_{k-1}(z)$. Đặt $R_k = p_k - p_{k-1} \in \mathcal{P}_k$, ta có
> $$ R_k^{(l)}(z) = 0, \quad \forall l < \mu_{k-1}(z), \; \forall z \in \{x_0, \dots, x_{k-1}\}. $$
> Theo mệnh đề nghiệm bội, $(x - z)^{\mu_{k-1}(z)} \mid R_k$ với mọi $z$. Các nhân tử này nguyên tố cùng nhau nên
> $$ \prod_z (x - z)^{\mu_{k-1}(z)} = \prod_{j=0}^{k-1} (x - x_j) = \pi_k \mid R_k. $$
> Vì $\deg R_k \le k = \deg \pi_k$ nên $R_k = \gamma_k \pi_k$ với $\gamma_k \in \mathbb{R}$. Hệ số của $x^k$ trong $R_k$ bằng hệ số của $x^k$ trong $p_k$ (do $\deg p_{k-1} \le k-1$), tức $f[x_0, \dots, x_k]$; còn trong $\gamma_k \pi_k$ là $\gamma_k$. Vậy $\gamma_k = f[x_0, \dots, x_k]$.
> Với $k = 0$: $p_0 = f(x_0) = f[x_0] \pi_0$. Tổng thu gọn $p_n = p_0 + \sum_{k=1}^n (p_k - p_{k-1})$ cho khai triển cần chứng minh.

> [!prp] Nội suy chính xác trên không gian đa thức (mốc lặp)
> Cho $X = (x_0, \dots, x_n)$ có thể lặp và $f \in \mathcal{P}_n$. Khi đó $p_n = f$, và $f[x_0, \dots, x_n]$ bằng hệ số của $x^n$ trong $f$. Đặc biệt $f \in \mathcal{P}_{n-1} \implies f[x_0, \dots, x_n] = 0$ và $f(x) = x^n \implies f[x_0, \dots, x_n] = 1$.

> [!prf]
> Gọi $p_n$ là đa thức nội suy Hermite của $f$ trên $X$ và đặt $H(x) = (x - c) p_n(x) \in \mathcal{P}_{n+1}$. Gọi $\mu(z)$ là số lần $z$ xuất hiện trong $X$ ($\mu(z) = 0$ nếu $z \notin X$) và $\mu'(z)$ là số lần trong $X' = (x_0, \dots, x_n, c)$. Khi đó
> $$ \mu'(z) = \mu(z) \;\; (z \ne c), \qquad \mu'(c) = \mu(c) + 1. $$
> Cần chứng minh $H^{(l)}(z) = h^{(l)}(z)$ với mọi $z \in X'$ và $l \in \{0, \dots, \mu'(z) - 1\}$.
> Với $\varphi \in \{f, p_n\}$ và $g = (x - c)\varphi$, quy tắc Leibniz cho
> $$ g(z) = (z - c) \varphi(z), \qquad g^{(l)}(z) = (z - c) \varphi^{(l)}(z) + l \, \varphi^{(l-1)}(z) \;\; (l \ge 1). \tag{$\dagger$} $$
> Các trường hợp:
> - $z \ne c$, $0 \le l \le \mu(z) - 1$: theo trùng khớp của $p_n$, $f^{(k)}(z) = p_n^{(k)}(z)$ với mọi $k \le l$. Thay vào $(\dagger)$ cho $\varphi = f$ và $\varphi = p_n$ ta được $h^{(l)}(z) = H^{(l)}(z)$.
> - $z = c$, $l = 0$: $h(c) = 0 = H(c)$.
> - $z = c$, $1 \le l \le \mu(c)$: số hạng chứa $(z - c)$ trong $(\dagger)$ triệt tiêu, nên $h^{(l)}(c) = l f^{(l-1)}(c)$ và $H^{(l)}(c) = l p_n^{(l-1)}(c)$. Vì $l - 1 \le \mu(c) - 1$ nên $f^{(l-1)}(c) = p_n^{(l-1)}(c)$ theo trùng khớp của $p_n$. Nếu $\mu(c) = 0$ thì không có $l \ge 1$ cần kiểm tra.
>
> Vậy $H \in \mathcal{P}_{n+1}$ trùng khớp với $h$ trên $X'$, nên $H$ là đa thức nội suy Hermite của $h$ trên $X'$. Hệ số của $x^{n+1}$ trong $H$ bằng hệ số của $x^n$ trong $p_n$, tức $f[x_0, \dots, x_n]$; theo định nghĩa, đó là $h[x_0, \dots, x_n, c]$.

> [!algo] Truy hồi tỷ sai phân Hermite
> $$ f[x_0, \dots, x_n] = \begin{cases} \dfrac{f^{(n)}(x)}{n!} & \text{nếu } x_0 = x_1 = \dots = x_n = x, \\[2mm] \dfrac{f[x_1, \dots, x_n] - f[x_0, \dots, x_{n-1}]}{x_n - x_0} & \text{nếu } x_0 \ne x_n. \end{cases} $$
> Nếu các mốc không đồng nhất nhưng $x_0 = x_n$, tính đối xứng cho phép hoán vị các mốc để thu được $x_0 \ne x_n$ rồi áp dụng trường hợp thứ hai.

> [!prf]
> Trường hợp các mốc trùng $x$: mốc $x$ có $\alpha(x) = n$. Đa thức
> $$ T_n(t) = \sum_{l=0}^{n} \frac{f^{(l)}(x)}{l!} (t - x)^l $$
> thuộc $\mathcal{P}_n$ và thỏa mãn $T_n^{(k)}(x) = f^{(k)}(x)$ với $k \le n$. Theo tính duy nhất, $T_n = p_n$, và hệ số của $t^n$ là $f^{(n)}(x)/n!$.
> Trường hợp $x_0 \ne x_n$: đặt $u(x) = (x - x_n) f(x)$, $v(x) = (x - x_0) f(x)$. Áp dụng nhân tử bậc nhất cho dãy $(x_0, \dots, x_{n-1})$ với mốc bổ sung $x_n$, và cho dãy $(x_1, \dots, x_n)$ với mốc bổ sung $x_0$ (cùng tính đối xứng):
> $$ u[x_0, \dots, x_n] = f[x_0, \dots, x_{n-1}], \qquad v[x_0, \dots, x_n] = f[x_1, \dots, x_n]. $$
> Vì $(v - u)(x) = (x_n - x_0) f(x)$, tính tuyến tính cho
> $$ (x_n - x_0) f[x_0, \dots, x_n] = f[x_1, \dots, x_n] - f[x_0, \dots, x_{n-1}]. $$

> [!prp] Công thức Leibniz cho tỷ sai phân
> Cho $X = (x_0, \dots, x_n)$ có thể lặp và $f, g$ khả vi liên tục đến cấp $\max_i \alpha(z_i)$. Khi đó
> $$ (fg)[x_0, \dots, x_n] = \sum_{k=0}^{n} f[x_0, \dots, x_k] \; g[x_k, \dots, x_n]. $$

> [!prf]
> Đặt $\mu(z)$ là số lần $z$ xuất hiện trong $X$.
> *Bước 1: hai đa thức nội suy.* Gọi $p$ là đa thức nội suy Hermite của $f$ trên $X$. Áp dụng khai triển Newton cho dãy đảo $(x_n, x_{n-1}, \dots, x_0)$, đa thức nội suy Hermite của $g$ (cùng điều kiện trùng khớp, vì điều kiện không phụ thuộc thứ tự) là
> $$ q(x) = \sum_{m=0}^{n} g[x_n, x_{n-1}, \dots, x_{n-m}] \prod_{i=n-m+1}^{n} (x - x_i), $$
> trong đó $g[x_n, \dots, x_{n-m}] = g[x_{n-m}, \dots, x_n]$ theo tính đối xứng. Ta có
> $$ p(x) = \sum_{k=0}^{n} f[x_0, \dots, x_k] \prod_{j=0}^{k-1} (x - x_j). $$
> *Bước 2: $pq$ trùng khớp với $fg$ trên $X$.* Với $z \in Z$ và $l \le \alpha(z)$, theo quy tắc Leibniz:
> $$ (pq)^{(l)}(z) = \sum_{j=0}^{l} \binom{l}{j} p^{(j)}(z) \, q^{(l-j)}(z) = \sum_{j=0}^{l} \binom{l}{j} f^{(j)}(z) \, g^{(l-j)}(z) = (fg)^{(l)}(z), $$
> vì $j \le l \le \alpha(z)$ và $l - j \le \alpha(z)$ nên $p, q$ trùng khớp với $f, g$ ở các cấp đang dùng.
> *Bước 3: rút gọn modulo $\omega_X$.* Khai triển tích $pq$ thành tổng các số hạng
> $$ c_{k,m} \prod_{j=0}^{k-1} (x - x_j) \prod_{i=n-m+1}^{n} (x - x_i), \qquad c_{k,m} = f[x_0, \dots, x_k] \, g[x_n, \dots, x_{n-m}]. $$
> - Nếu $k + m \ge n + 1$: hai tập chỉ số $\{0, \dots, k-1\}$ và $\{n-m+1, \dots, n\}$ có hợp là $\{0, \dots, n\}$ (vì $k \ge n - m + 1$), nên mỗi nhân tử $(x - x_j)$, $j \in \{0, \dots, n\}$, xuất hiện ít nhất một lần trong tích, tức $\omega_X$ chia hết số hạng đó.
> - Nếu $k + m \le n$: số hạng là đa thức monic bậc $k + m \le n$ nhân với $c_{k,m}$.
> Gọi $r$ là tổng các số hạng thuộc trường hợp thứ hai. Khi đó $r \in \mathcal{P}_n$ và $pq = r + \omega_X s$ với $s$ là đa thức.
> *Bước 4: $r$ là đa thức nội suy của $fg$.* Vì $\omega_X \mid \omega_X s$, theo mệnh đề điều kiện triệt tiêu đạo hàm và nghiệm bội, $(\omega_X s)^{(l)}(z) = 0$ với mọi $z \in Z$, $l \le \alpha(z)$. Do đó $r^{(l)}(z) = (pq)^{(l)}(z) = (fg)^{(l)}(z)$, tức $r \in \mathcal{P}_n$ trùng khớp với $fg$ trên $X$, nên $r$ là đa thức nội suy Hermite của $fg$.
> *Bước 5: so sánh hệ số bậc $n$.* Chỉ các số hạng $k + m = n$ có bậc $n$, mỗi số hạng có hệ số của $x^n$ bằng $c_{k,n-k}$. Vậy
> $$ (fg)[x_0, \dots, x_n] = \sum_{k=0}^{n} f[x_0, \dots, x_k] \, g[x_n, \dots, x_k] = \sum_{k=0}^{n} f[x_0, \dots, x_k] \, g[x_k, \dots, x_n]. $$

> [!rem] Nhân tử bậc nhất là trường hợp riêng
> Lấy $g(x) = x - c \in \mathcal{P}_1$ và dãy $(x_0, \dots, x_n, x_{n+1})$ với $x_{n+1} = c$. Theo công thức Leibniz,
> $$ (gf)[x_0, \dots, x_{n+1}] = \sum_{k=0}^{n+1} f[x_0, \dots, x_k] \; g[x_k, \dots, x_{n+1}]. $$
> Theo mệnh đề nội suy chính xác, $g[x_k, \dots, x_{n+1}] = 0$ khi dãy có từ ba mốc (tức $k \le n-1$), $g[x_n, x_{n+1}] = 1$, và $g[x_{n+1}] = g(c) = 0$. Do đó chỉ còn số hạng $k = n$:
> $$ ((x - c) f)[x_0, \dots, x_n, c] = f[x_0, \dots, x_n]. $$

> [!prp] Công thức Hermite–Genocchi
> Cho $f \in C^n(I)$ và dãy mốc $(x_0, \dots, x_n)$ bất kỳ (có thể lặp). Đặt
> $$ \Sigma_n = \Big\{ (t_1, \dots, t_n) \in \mathbb{R}^n : t_i \ge 0, \; \sum_{i=1}^n t_i \le 1 \Big\}. $$
> Khi đó
> $$ f[x_0, \dots, x_n] = \int_{\Sigma_n} f^{(n)}\Big( x_0 + \sum_{i=1}^{n} t_i (x_i - x_0) \Big) \, dt_1 \cdots dt_n, $$
> với quy ước $\Sigma_0$ là một điểm và tích phân trên $\Sigma_0$ là giá trị của hàm tại điểm đó. Điểm lấy giá trị của $f^{(n)}$ là tổ hợp lồi $\sum_{i=0}^n \lambda_i x_i$ với $\lambda_0 = 1 - \sum_{i \ge 1} t_i$, $\lambda_i = t_i$.

> [!prf]
> *Thể tích.* Lát cắt của $\Sigma_n$ tại $t_n = s$ là $(1 - s) \Sigma_{n-1}$ nên $|\Sigma_n| = \int_0^1 (1-s)^{n-1} |\Sigma_{n-1}| \, ds = |\Sigma_{n-1}| / n$. Với $|\Sigma_0| = 1$ ta được $|\Sigma_n| = 1/n!$.
> *Mệnh đề quy nạp.* Gọi $P(n)$: "với mọi dãy $(x_0, \dots, x_n)$ trong $I$ và mọi $f \in C^n(I)$, đẳng thức Hermite–Genocchi đúng". $P(0)$ đúng vì vế phải là $f(x_0) = f[x_0]$. Giả sử $P(n-1)$ đúng, $n \ge 1$.
> *Trường hợp A:* $x_0 = \dots = x_n = x$. Đối số của $f^{(n)}$ luôn bằng $x$, nên vế phải bằng $f^{(n)}(x) \, |\Sigma_n| = f^{(n)}(x)/n!$, bằng $f[x_0, \dots, x_n]$ theo truy hồi Hermite.
> *Trường hợp B:* tồn tại $j \in \{1, \dots, n\}$ với $x_j \ne x_0$. Đặt $\tau = (t_i)_{i \ne j} \in \Sigma_{n-1}$, $s = \sum_{i \ne j} t_i$, $a(\tau) = x_0 + \sum_{i \ne j} t_i (x_i - x_0)$. Miền $\Sigma_n$ gồm $\tau \in \Sigma_{n-1}$ và $t_j \in [0, 1 - s]$. Theo Fubini và nguyên hàm theo $t_j$ (hợp lệ vì $f^{(n)}$ liên tục và $x_j \ne x_0$):
> $$ \int_{\Sigma_n} f^{(n)}(\cdots) \, dt = \int_{\Sigma_{n-1}} \frac{f^{(n-1)}\big(a(\tau) + (1-s)(x_j - x_0)\big) - f^{(n-1)}\big(a(\tau)\big)}{x_j - x_0} \, d\tau. $$
> Tính đối số thứ nhất: $a(\tau) + (1-s)(x_j - x_0) = x_j + \sum_{i \ne j} t_i (x_i - x_j)$.
> *Hai lần dùng $P(n-1)$* (cho $f \in C^{n-1}$ và dãy $n$ mốc):
> - Với dãy $(x_j, \, x_i \,(i \notin \{0, j\}))$ gồm $n$ mốc, mốc đầu là $x_j$:
> $$ \int_{\Sigma_{n-1}} f^{(n-1)}\Big(x_j + \sum_{i \ne j} t_i (x_i - x_j)\Big) d\tau = f[x_j, x_i \,(i \notin \{0, j\})] = f[x_1, \dots, x_n]. $$
> Đẳng thức cuối do tập mốc của dãy này là $\{x_1, \dots, x_n\}$ và tính đối xứng.
> - Với dãy $(x_0, \, x_i \,(i \notin \{0, j\}))$:
> $$ \int_{\Sigma_{n-1}} f^{(n-1)}\big(a(\tau)\big) \, d\tau = f[x_0, \dots, \widehat{x_j}, \dots, x_n]. $$
> *Kết luận.* Vế phải của Hermite–Genocchi bằng
> $$ \frac{f[x_1, \dots, x_n] - f[x_0, \dots, \widehat{x_j}, \dots, x_n]}{x_j - x_0}. $$
> Hoán vị dãy thành $(y_0, \dots, y_n)$ với $y_0 = x_0$, $y_n = x_j$ và $y_1, \dots, y_{n-1}$ là các mốc còn lại. Khi đó $\{y_1, \dots, y_n\} = \{x_1, \dots, x_n\}$ và $\{y_0, \dots, y_{n-1}\} = \{x_0, \dots, x_n\} \setminus \{x_j\}$. Biểu thức trên chính là vế phải của truy hồi Hermite với $y_n - y_0 = x_j - x_0 \ne 0$, nên bằng $f[y_0, \dots, y_n] = f[x_0, \dots, x_n]$ theo tính đối xứng.

> [!prp] Tính liên tục của tỷ sai phân Hermite
> Cho $f \in C^n(I)$, $X = (x_0, \dots, x_n)$ và các dãy $X^{(k)} = (x_{0k}, \dots, x_{nk})$ với $\lim_{k \to \infty} x_{ik} = x_i$ với mọi $i$ (các mốc có thể lặp). Khi đó
> $$ \lim_{k \to \infty} f[x_{0k}, \dots, x_{nk}] = f[x_0, \dots, x_n]. $$

> [!prf]
> Đặt $\lambda_0 = 1 - \sum_{i \ge 1} t_i$, $\lambda_i = t_i$. Theo Hermite–Genocchi,
> $$ f[X^{(k)}] - f[X] = \int_{\Sigma_n} \Big[ f^{(n)}\Big(\sum_i \lambda_i x_{ik}\Big) - f^{(n)}\Big(\sum_i \lambda_i x_i\Big) \Big] dt. $$
> Mọi điểm $\sum_i \lambda_i x_{ik}$ và $\sum_i \lambda_i x_i$ thuộc đoạn compact $J \subset I$ chứa các mốc (với $k$ đủ lớn, $J$ có thể chọn không phụ thuộc $k$ vì các mốc hội tụ). Hàm $f^{(n)}$ liên tục đều trên $J$. Vì $\lambda_i \ge 0$, $\sum_i \lambda_i = 1$ nên
> $$ \Big| \sum_i \lambda_i x_{ik} - \sum_i \lambda_i x_i \Big| \le \max_{i} |x_{ik} - x_i| \xrightarrow[k \to \infty]{} 0 $$
> đều theo $t \in \Sigma_n$. Do đó hiệu dưới dấu tích phân hội tụ đều về $0$ trên $\Sigma_n$. Vì $|\Sigma_n| = 1/n!$ hữu hạn, $f[X^{(k)}] \to f[X]$.

> [!prp] Đạo hàm của tỷ sai phân theo mốc
> Cho $f \in C^{n+1}(I)$ và các mốc $x_1, \dots, x_n$ cố định. Khi đó hàm $x_0 \mapsto f[x_0, x_1, \dots, x_n]$ khả vi và
> $$ \frac{\partial}{\partial x_0} f[x_0, x_1, \dots, x_n] = f[x_0, x_0, x_1, \dots, x_n]. $$
> Theo tính đối xứng, $\dfrac{\partial}{\partial x_j} f[x_0, \dots, x_n] = f[x_j, x_0, \dots, x_n]$ với mọi $j$ ($x_j$ xuất hiện hai lần).

> [!prf]
> Đặt $\lambda_0 = 1 - \sum_{i=1}^n t_i$, $\lambda_i = t_i$. Theo Hermite–Genocchi,
> $$ f[x_0, \dots, x_n] = \int_{\Sigma_n} f^{(n)}\Big( \lambda_0 x_0 + \sum_{i=1}^n t_i x_i \Big) dt. $$
> Vì $f^{(n)} \in C^1$ và $\Sigma_n$ compact, đạo hàm theo $x_0$ được lấy dưới dấu tích phân:
> $$ \frac{\partial}{\partial x_0} f[x_0, \dots, x_n] = \int_{\Sigma_n} f^{(n+1)}\Big( \lambda_0 x_0 + \sum_{i=1}^n t_i x_i \Big) \lambda_0 \, dt. \tag{$*$} $$
> Mặt khác, áp dụng Hermite–Genocchi bậc $n+1$ cho dãy $(y_0, \dots, y_{n+1}) = (x_0, x_0, x_1, \dots, x_n)$ với tham số $s = (s_1, \dots, s_{n+1}) \in \Sigma_{n+1}$, $s_0 = 1 - \sum_{i \ge 1} s_i$:
> $$ f[x_0, x_0, x_1, \dots, x_n] = \int_{\Sigma_{n+1}} f^{(n+1)}\Big( (s_0 + s_1) x_0 + \sum_{i=1}^{n} s_{i+1} x_i \Big) ds. $$
> Đổi biến $t_i = s_{i+1}$ với $i \in \{1, \dots, n\}$ và giữ $s_1$. Khi đó $s_0 + s_1 = 1 - \sum_{i=1}^n t_i = \lambda_0$, $(t_1, \dots, t_n) \in \Sigma_n$, và với $t$ cố định, $s_1$ chạy trên $[0, \lambda_0]$ (vì $s_0 \ge 0$ tương đương $s_1 \le \lambda_0$). Biến $s_1$ không xuất hiện trong đối số của $f^{(n+1)}$, nên tích phân theo $s_1$ cho thừa số $\lambda_0$. Theo định lý Fubini, vế phải bằng $(*)$.

> [!rem] Kiểm tra và ý nghĩa
> Với $n = 0$: $\frac{d}{dx_0} f[x_0] = f'(x_0) = f[x_0, x_0]$, phù hợp với truy hồi Hermite. Nói chung, việc lặp một mốc trong tỷ sai phân tương ứng với phép lấy đạo hàm theo mốc đó.

> [!rem] Hai cách định nghĩa tỷ sai phân Hermite trùng nhau
> Tỷ sai phân Hermite được định nghĩa trực tiếp bằng hệ số bậc cao nhất của $p_n$. Theo tính liên tục, với mọi dãy hệ mốc phân biệt $X^{(k)} \to X$,
> $$ f[x_0, \dots, x_n] = \lim_{k \to \infty} f[X^{(k)}]. $$
> Riêng khi mọi mốc cùng tiến về $x_0$:
> $$ \lim_{(x_1, \dots, x_n) \to (x_0, \dots, x_0)} f[x_0, x_1, \dots, x_n] = \frac{f^{(n)}(x_0)}{n!}. $$
> Giá trị $f^{(n)}(x)/n!$ ở truy hồi Hermite vì thế là giới hạn duy nhất khi các mốc chập lại.

> [!prp] Sai số nội suy Hermite
> Cho $f \in C^{n+1}(I)$ và $p_n$ là đa thức nội suy Hermite của $f$ trên $X$. Với mọi $x \in I$:
> $$ f(x) - p_n(x) = f[x_0, \dots, x_n, x] \; \omega_X(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} \prod_{i=1}^{r} (x - z_i)^{\alpha(z_i)+1} $$
> với $\xi$ thuộc khoảng nhỏ nhất chứa $x_0, \dots, x_n, x$.

> [!prf]
> Gọi $p_{n+1}$ là đa thức nội suy Hermite của $f$ trên $(x_0, \dots, x_n, x)$. Theo khai triển Newton (hiệu $p_{n+1} - p_n$ trong chứng minh khai triển Newton, với $\pi_{n+1} = \omega_X$),
> $$ p_{n+1}(t) = p_n(t) + f[x_0, \dots, x_n, x] \, \omega_X(t). $$
> Trong dãy $(x_0, \dots, x_n, x)$, $x$ xuất hiện ít nhất một lần nên điều kiện trùng khớp cấp $0$ cho $p_{n+1}(x) = f(x)$. Thay $t = x$ ta được đẳng thức đầu.
> Với đẳng thức thứ hai, áp dụng Hermite–Genocchi cho $n+2$ mốc $y = (x_0, \dots, x_n, x)$, cấp $n+1$:
> $$ f[y_0, \dots, y_{n+1}] = \int_{\Sigma_{n+1}} g(t) \, dt, \qquad g(t) = f^{(n+1)}\Big(\sum_i \lambda_i y_i\Big). $$
> Hàm $g$ liên tục trên tập compact liên thông $\Sigma_{n+1}$ nên nhận mọi giá trị giữa $\min g$ và $\max g$. Giá trị trung bình $\frac{1}{|\Sigma_{n+1}|} \int g$ nằm giữa $\min g$ và $\max g$ nên bằng $g(t^*)$ với một $t^* \in \Sigma_{n+1}$. Đặt $\xi = \sum_i \lambda_i^* y_i$ (tổ hợp lồi, thuộc khoảng nhỏ nhất chứa các $y_i$). Vì $|\Sigma_{n+1}| = 1/(n+1)!$,
> $$ f[y_0, \dots, y_{n+1}] = \frac{f^{(n+1)}(\xi)}{(n+1)!}. $$

# 3. Trường hợp đặc biệt và ví dụ

> [!prp] Nội suy Lagrange là trường hợp riêng của Hermite
> Nếu $\alpha(z_i) = 0$ với mọi $i$ (mọi mốc đơn, $r = n+1$), điều kiện trùng khớp Hermite là $p(z_i) = f(z_i)$, trùng với bài toán ở mục 1. Do đó đa thức nội suy Hermite là đa thức nội suy Lagrange, tỷ sai phân Hermite là tỷ sai phân ở mục 1, và các công thức ở mục 1 là trường hợp riêng của mục 2.

> [!prp] Đa thức Taylor là nội suy Hermite một mốc
> Với $X = (x_0, \dots, x_0)$ ($n+1$ lần) và $f \in C^n(I)$:
> $$ p_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!} (x - x_0)^k, \qquad f[\underbrace{x_0, \dots, x_0}_{k+1}] = \frac{f^{(k)}(x_0)}{k!}. $$
> Với $f \in C^{n+1}(I)$, sai số là
> $$ f(x) - p_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!} (x - x_0)^{n+1}. $$

> [!prf]
> Đặt $T_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!} (x - x_0)^k \in \mathcal{P}_n$. Với $l \le n$:
> $$ T_n^{(l)}(x_0) = \sum_{k=l}^{n} \frac{f^{(k)}(x_0)}{k!} \cdot \frac{k!}{(k-l)!} (x - x_0)^{k-l} \Big|_{x = x_0} = f^{(l)}(x_0), $$
> vì chỉ số hạng $k = l$ khác $0$ tại $x = x_0$. Dãy $X = (x_0, \dots, x_0)$ có $r = 1$, $\alpha(x_0) = n$, nên $T_n$ trùng khớp với $f$ trên $X$. Theo tính duy nhất, $p_n = T_n$.
> Hệ số của $(x - x_0)^k$ trong khai triển Newton với $\pi_k = (x - x_0)^k$ là $f[\underbrace{x_0, \dots, x_0}_{k+1}]$. Đối chiếu với $T_n = \sum_k \frac{f^{(k)}(x_0)}{k!} \pi_k$ và tính duy nhất của khai triển theo cơ sở $\{\pi_k\}$ (độc lập tuyến tính) ta được $f[\underbrace{x_0, \dots, x_0}_{k+1}] = \frac{f^{(k)}(x_0)}{k!}$. Công thức sai số là trường hợp $r = 1$, $\alpha(z_1) = n$, $\omega_X(x) = (x - x_0)^{n+1}$ của sai số Hermite.

> [!exm] Nội suy Hermite bậc ba với hai mốc đôi
> Cho $f(x) = x^4$, dãy mốc $X = (0, 0, 1, 1)$. Dữ liệu: $f(0) = 0$, $f'(0) = 0$, $f(1) = 1$, $f'(1) = 4$.
>
> $$
> \begin{array}{c|c|c|c|c}
> x_i & f[x_i] & \text{cấp 1} & \text{cấp 2} & \text{cấp 3} \\ \hline
> 0 & 0 & & & \\
>   &   & f'(0)=0 & & \\
> 0 & 0 & & \frac{1-0}{1-0}=1 & \\
>   &   & \frac{1-0}{1-0}=1 & & \frac{3-1}{1-0}=2 \\
> 1 & 1 & & \frac{4-1}{1-0}=3 & \\
>   &   & f'(1)=4 & & \\
> 1 & 1 & & & \\
> \end{array}
> $$
>
> Cơ sở Newton: $\pi_2 = x^2$, $\pi_3 = x^2 (x - 1)$. Khai triển:
> $$ p_3(x) = 0 + 0 \cdot x + 1 \cdot x^2 + 2 \, x^2 (x - 1) = 2x^3 - x^2. $$
> Kiểm tra: $p_3(0) = 0$, $p_3'(0) = 0$, $p_3(1) = 1$, $p_3'(1) = 6 - 2 = 4$.
> Sai số: $f(x) - p_3(x) = x^4 - 2x^3 + x^2 = x^2 (x-1)^2 = \dfrac{f^{(4)}(\xi)}{4!} \, x^2 (x-1)^2$ với $f^{(4)} \equiv 24$, phù hợp công thức sai số Hermite.

> [!exm] So sánh Lagrange, Hermite, Taylor với $f(x) = x^4$
> Với $f(x) = x^4$, $f[x_0, \dots, x_3, x] = f^{(4)}/4! = 1$ nên sai số nội suy bậc $\le 3$ bằng chính $\omega_X(x)$. Tại $x = 1/4$:
>
> $$
> \begin{array}{l|c|c}
> \text{Dãy mốc} & \omega_X(x) & f(\tfrac14)-p_3(\tfrac14) \\ \hline
> \text{Lagrange } (0,\tfrac13,\tfrac23,1) & x(x-\tfrac13)(x-\tfrac23)(x-1) & -\tfrac{5}{768} \\
> \text{Hermite } (0,0,1,1) & x^2(x-1)^2 & \tfrac{9}{256} \\
> \text{Taylor } (0,0,0,0) & x^4 & \tfrac{1}{256} \\
> \end{array}
> $$

> [!rem] Nội suy Hermite bậc ba từng khúc
> Trên mỗi đoạn $[a, a+h]$ với dữ liệu $f, f'$ tại hai đầu, dãy mốc $(a, a, a+h, a+h)$ cho $p_3$ có sai số $\frac{f^{(4)}(\xi)}{4!} (x - a)^2 (x - a - h)^2$. Vì $\max_{[a, a+h]} |(x-a)(x-a-h)| = h^2/4$ nên
> $$ |f(x) - p_3(x)| \le \frac{h^4}{16 \cdot 24} \max |f^{(4)}| = \frac{h^4}{384} \max |f^{(4)}|. $$
> Hàm ghép các $p_3$ trên các đoạn liên tiếp liên tục và có đạo hàm liên tục tại các mốc chung, vì giá trị và đạo hàm tại mỗi mốc được lấy từ cùng dữ liệu $f, f'$.

# 4. Ma trận và thuật toán

> [!def] Hệ phiếm hàm điều kiện và cơ sở Lagrange suy rộng
> Sắp xếp $X$ sao cho các mốc bằng nhau đứng liên tiếp (hợp lệ nhờ tính đối xứng): $x_{s_i} = \dots = x_{s_i + m_i - 1} = z_i$, với $m_i = \alpha(z_i) + 1$, $s_1 = 0$, $s_i = m_1 + \dots + m_{i-1}$. Gán mỗi cặp $(i, l)$, $0 \le l \le m_i - 1$, chỉ số $\sigma(i, l) = s_i + l \in \{0, \dots, n\}$ và định nghĩa phiếm hàm
> $$ \lambda_{\sigma(i,l)}(q) = \frac{q^{(l)}(z_i)}{l!}. $$
> Ánh xạ $q \mapsto (\lambda_\sigma(q))_\sigma$ là song ánh $\mathcal{P}_n \to \mathbb{R}^{n+1}$ (cùng đơn ánh như ánh xạ $T$ ở mục 2, thay hệ số bởi các hằng số $1/l!$ khác $0$). Do đó tồn tại duy nhất cơ sở Lagrange suy rộng $\{\ell_\tau\}_{\tau=0}^{n}$ với $\lambda_\sigma(\ell_\tau) = \delta_{\sigma\tau}$. Đặt $L = (\ell_0, \dots, \ell_n)^\top$, $\Phi = (\pi_0, \dots, \pi_n)^\top$,
> $$ F_\sigma = \lambda_\sigma(f) = \frac{f^{(l)}(z_i)}{l!}, \qquad \Pi_{\sigma k} = \lambda_\sigma(\pi_k) = \frac{\pi_k^{(l)}(z_i)}{l!}, \qquad \Lambda = \big( f[x_0, \dots, x_k] \big)_{k=0}^{n}. $$
> Từ đây $x_0, \dots, x_n$ là dãy đã sắp xếp như trên: cơ sở Newton $\pi_k$ và các hệ số $\Lambda_k = f[x_0, \dots, x_k]$ đều được lấy theo thứ tự này. Với thứ tự khác, $p_n$ không đổi nhưng $\Pi$ và $\Lambda$ thay đổi tương ứng.

> [!prp] Ma trận chuyển cơ sở là tam giác dưới
> Ma trận $\Pi = (\Pi_{\sigma k})$ là ma trận tam giác dưới với các phần tử đường chéo khác $0$, và
> $$ \Phi = \Pi^\top L, \qquad L^\top = \Phi^\top \Pi^{-1}, \qquad \Pi \Lambda = F. $$

> [!prf]
> *Dạng tam giác.* Xét hàng $\sigma = s_i + l$ ($0 \le l \le m_i - 1$) và cột $k$. Vì các mốc bằng $z_i$ nằm ở vị trí $s_i, \dots, s_i + m_i - 1$, số lần nhân tử $(x - z_i)$ xuất hiện trong $\pi_k = \prod_{j<k}(x - x_j)$ là
> $$ \mu_k = \#\{ j < k : x_j = z_i \} = \min\big( \max(k - s_i, 0), \; m_i \big). $$
> Giả sử $k > \sigma = s_i + l$, tức $k - s_i \ge l + 1 \ge 1$. Khi đó $\mu_k = \min(k - s_i, m_i) \ge \min(l + 1, m_i) = l + 1$ (vì $l \le m_i - 1$). Vậy $(x - z_i)^{l+1} \mid \pi_k$, theo mệnh đề nghiệm bội $\pi_k^{(l)}(z_i) = 0$, tức $\Pi_{\sigma k} = 0$ với mọi $k > \sigma$. Do đó $\Pi$ là ma trận tam giác dưới.
> *Phần tử đường chéo.* Với $k = \sigma = s_i + l$: $\mu_k = l$, tức $\pi_k(x) = (x - z_i)^l \rho(x)$ với $\rho(x) = \prod_{j<k,\, x_j \ne z_i} (x - x_j)$ và $\rho(z_i) \ne 0$ (các mốc khác $z_i$). Theo Leibniz,
> $$ \Pi_{\sigma\sigma} = \frac{1}{l!} \sum_{q=0}^{l} \binom{l}{q} \big[(x - z_i)^l\big]^{(q)}\Big|_{z_i} \rho^{(l-q)}(z_i) = \frac{1}{l!} \, l! \, \rho(z_i) = \rho(z_i) \ne 0, $$
> vì $\big[(x - z_i)^l\big]^{(q)}(z_i) = 0$ với $q < l$ và $= l!$ với $q = l$. Vậy $\Pi$ khả nghịch.
> *Chuyển cơ sở.* Với mọi $q \in \mathcal{P}_n$ ta có $q = \sum_\tau \lambda_\tau(q) \ell_\tau$ (vì $\lambda_\sigma$ của vế phải bằng $\lambda_\sigma(q)$). Áp dụng cho $q = \pi_k$: $\pi_k = \sum_\tau \Pi_{\tau k} \ell_\tau$, tức $\Phi = \Pi^\top L$, suy ra $L^\top = \Phi^\top \Pi^{-1}$.
> *Hệ phương trình.* Theo định nghĩa, $p_n = \sum_k \Lambda_k \pi_k = \Lambda^\top \Phi$ (khai triển Newton) và $p_n = \sum_\tau F_\tau \ell_\tau = F^\top L$ (vì $\lambda_\tau(p_n) = F_\tau$). Thay $\Phi = \Pi^\top L$:
> $$ F^\top L = \Lambda^\top \Pi^\top L \;\Longrightarrow\; (F - \Pi \Lambda)^\top L = 0. $$
> Do $\{\ell_\tau\}$ độc lập tuyến tính nên $F = \Pi \Lambda$.

> [!rem] Giải bằng thế tiến và liên hệ với bảng tỷ sai phân
> Từ $\Pi \Lambda = F$ với $\Pi$ tam giác dưới, hệ số $\Lambda$ được xác định bằng phép thế tiến:
> $$ \Lambda_\sigma = \frac{1}{\Pi_{\sigma\sigma}} \Big( F_\sigma - \sum_{k < \sigma} \Pi_{\sigma k} \Lambda_k \Big), \quad \sigma = 0, 1, \dots, n, $$
> với chi phí $\mathcal{O}(n^2)$ phép tính khi $\Pi$ đã biết. Bảng tỷ sai phân (truy hồi Hermite) tính cùng $\Lambda$ với chi phí $\mathcal{O}(n^2)$ mà không cần lập $\Pi$.

> [!prp] Sơ đồ Horner dạng Newton
> Cho hệ số $c_k = f[x_0, \dots, x_k]$ và $x \in \mathbb{R}$. Định nghĩa
> $$ b_n = c_n, \qquad b_k = c_k + (x - x_k) \, b_{k+1}, \quad k = n-1, \dots, 0. $$
> Khi đó $p_n(x) = b_0$, với chi phí $\mathcal{O}(n)$ phép tính cho mỗi điểm $x$.

> [!prf]
> Ta chứng minh quy nạp lùi theo $k$:
> $$ b_k = \sum_{m=k}^{n} c_m \prod_{j=k}^{m-1} (x - x_j). $$
> Với $k = n$: $b_n = c_n$ (tích rỗng bằng $1$). Giả sử đúng với $k + 1$. Khi đó
> $$ b_k = c_k + (x - x_k) \sum_{m=k+1}^{n} c_m \prod_{j=k+1}^{m-1} (x - x_j) = c_k + \sum_{m=k+1}^{n} c_m \prod_{j=k}^{m-1} (x - x_j), $$
> tức công thức đúng với $k$. Với $k = 0$: $b_0 = \sum_{m=0}^n c_m \pi_m(x) = p_n(x)$.

> [!rem] Thứ tự mốc và sai số làm tròn
> Theo tính đối xứng, $p_n$ và $f[x_0, \dots, x_n]$ không phụ thuộc thứ tự mốc, nhưng các tỷ sai phân trung gian $f[x_0, \dots, x_k]$ và sai số làm tròn của sơ đồ Horner phụ thuộc thứ tự. Với mốc phân biệt, các thứ tự như thứ tự Leja thường được dùng để hạn chế sai số làm tròn (nhận xét này không được chứng minh ở đây).