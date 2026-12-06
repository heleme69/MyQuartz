

# 1. Mạng nơ-ron truyền thẳng với hàm kích hoạt đa thức

> [!def] Mạng nơ-ron truyền thẳng với hàm kích hoạt đa thức
> Xét mạng nơ-ron truyền thẳng gồm $L \in \mathbb{N}^*$ tầng ẩn với kích thước các tầng $C_0, C_1, \dots, C_{L+1} \in \mathbb{N}^*$, các ma trận trọng số $W_l \in \mathbb{R}^{C_l \times C_{l-1}}$, các vector độ lệch $b_l \in \mathbb{R}^{C_l}$ ($l \in \{1, \dots, L+1\}$) và hàm kích hoạt $\sigma : \mathbb{R} \to \mathbb{R}$ tác động theo từng tọa độ. Với đầu vào $h^{(0)} = x \in \mathbb{R}^{C_0}$, quá trình lan truyền tiến xác định đệ quy qua các tầng:
> $$ z^{(l)} = W_l h^{(l-1)} + b_l, \qquad h^{(l)} = \sigma(z^{(l)}), \quad l \in \{1, \dots, L\}, $$
> và ánh xạ đầu ra của mạng là $F(x) = W_{L+1} h^{(L)} + b_{L+1} \in \mathbb{R}^{C_{L+1}}$. Khi $\sigma \in \mathcal{P}_d$ ($d \in \mathbb{N}^*$), $F$ được gọi là mạng nơ-ron hàm kích hoạt đa thức bậc $d$.

> [!prp] Mạng nơ-ron hàm kích hoạt đa thức là ánh xạ đa thức nhiều biến
> Cho $F : \mathbb{R}^{C_0} \to \mathbb{R}^{C_{L+1}}$ là mạng nơ-ron truyền thẳng gồm $L$ tầng ẩn với hàm kích hoạt $\sigma \in \mathcal{P}_d$ ($d \ge 1$). Khi đó, mỗi thành phần tọa độ $F_i : \mathbb{R}^{C_0} \to \mathbb{R}$ ($i \in \{1, \dots, C_{L+1}\}$) là một đa thức nhiều biến theo $x = (x_1, \dots, x_{C_0})$ có bậc toàn phần không vượt quá $d^L$.

> [!prf]
> Ta chứng minh bằng quy nạp theo chỉ số tầng $l \in \{1, \dots, L\}$ rằng mỗi tọa độ $h_j^{(l)}(x)$ ($j \in \{1, \dots, C_l\}$) là một đa thức nhiều biến theo $x$ có bậc toàn phần không vượt quá $d^l$.
>
> *Bước cơ sở ($l = 1$).* Mỗi thành phần $z_j^{(1)}(x) = \sum_{s=1}^{C_0} (W_1)_{js} x_s + (b_1)_j$ là hàm afin theo $x$, tức là đa thức bậc toàn phần không vượt quá $1$. Viết tường minh $\sigma(t) = \sum_{m=0}^{d} a_m t^m \in \mathcal{P}_d$, ta có
> $$ h_j^{(1)}(x) = \sigma\big(z_j^{(1)}(x)\big) = \sum_{m=0}^{d} a_m \big(z_j^{(1)}(x)\big)^m. $$
> Với mỗi $m \in \{0, \dots, d\}$, lũy thừa $\big(z_j^{(1)}(x)\big)^m$ là đa thức nhiều biến có bậc toàn phần không vượt quá $m \cdot 1 \le d$. Tổ hợp tuyến tính của các đa thức này cho $h_j^{(1)}(x)$ có bậc toàn phần không vượt quá $d = d^1$.
>
> *Bước quy nạp.* Giả sử với $l - 1 \ge 1$, mỗi tọa độ $h_r^{(l-1)}(x)$ ($r \in \{1, \dots, C_{l-1}\}$) là đa thức nhiều biến có bậc toàn phần không vượt quá $d^{l-1}$. Khi đó, mỗi thành phần tiền kích hoạt
> $$ z_j^{(l)}(x) = \sum_{r=1}^{C_{l-1}} (W_l)_{jr} h_r^{(l-1)}(x) + (b_l)_j $$
> là tổ hợp tuyến tính cộng hằng số của các đa thức bậc không vượt quá $d^{l-1}$, nên có bậc toàn phần không vượt quá $d^{l-1}$. Áp dụng $\sigma \in \mathcal{P}_d$ cho $z_j^{(l)}(x)$, mỗi số hạng $a_m \big(z_j^{(l)}(x)\big)^m$ ($0 \le m \le d$) là đa thức nhiều biến có bậc toàn phần không vượt quá $m \cdot d^{l-1} \le d \cdot d^{l-1} = d^l$. Suy ra $h_j^{(l)}(x)$ có bậc toàn phần không vượt quá $d^l$.
>
> *Kết luận.* Tại tầng đầu ra, $F_i(x) = \sum_{j=1}^{C_L} (W_{L+1})_{ij} h_j^{(L)}(x) + (b_{L+1})_i$ là tổ hợp tuyến tính cộng hằng số của các thành phần thuộc $h^{(L)}(x)$, do đó $F_i(x)$ là đa thức nhiều biến có bậc toàn phần không vượt quá $d^L$.

> [!rem] Tham số hóa hàm kích hoạt qua khai triển Newton
> Xét hàm kích hoạt đa thức $\sigma \in \mathcal{P}_n$ và một dãy mốc tùy ý $X = (x_0, \dots, x_n)$ (có thể lặp). Theo **Nội suy chính xác trên không gian đa thức (mốc lặp)** và **Khai triển Newton cho nội suy Hermite**, $\sigma$ trùng với đa thức nội suy Hermite của chính nó trên $X$ và có biểu diễn duy nhất qua cơ sở Newton suy rộng $\{\pi_k\}_{k=0}^n$:
> $$ \sigma(z) = \sum_{k=0}^{n} c_k \pi_k(z), \qquad c_k = \sigma[x_0, \dots, x_k], \quad \pi_0(z) = 1, \quad \pi_k(z) = \prod_{j=0}^{k-1} (z - x_j). $$
> Trong mô hình học có hàm kích hoạt tham số hóa, vector hệ số $c = (c_0, \dots, c_n)^\top \in \mathbb{R}^{n+1}$ đóng vai trò tham số học được của hàm kích hoạt, hoặc được xác định duy nhất từ vector giá trị hàm và đạo hàm $F$ tại các mốc thông qua hệ phương trình tam giác dưới $\Pi c = F$ trong **Ma trận chuyển cơ sở là tam giác dưới** và **Giải bằng thế tiến và liên hệ với bảng tỷ sai phân**.

# 2. Lan truyền tiến và lan truyền ngược qua sơ đồ Horner mở rộng

> [!def] Quy tắc lan truyền tiến và lan truyền ngược qua lớp kích hoạt
> Cho hàm mất mát khả vi $\mathcal{L} : \mathbb{R}^{C_{L+1}} \to \mathbb{R}$. Xét tầng ẩn thứ $l$ với tiền kích hoạt $z^{(l)} \in \mathbb{R}^{C_l}$, đầu ra $h^{(l)} = \sigma(z^{(l)})$ tác động theo từng tọa độ ($h_i^{(l)} = \sigma(z_i^{(l)})$), và gradient ngược nhận từ tầng sau là $g^{(l)} = \frac{\partial \mathcal{L}}{\partial h^{(l)}} \in \mathbb{R}^{C_l}$. Theo quy tắc đạo hàm hàm hợp, pha lan truyền ngược qua tầng $l$ tính:
> 1. Gradient theo tiền kích hoạt $z^{(l)}$:
> $$ \delta^{(l)} := \frac{\partial \mathcal{L}}{\partial z^{(l)}} = g^{(l)} \odot \sigma'(z^{(l)}), \quad \text{tức là } \delta_i^{(l)} = g_i^{(l)} \sigma'(z_i^{(l)}), $$
> trong đó $\odot$ ký hiệu tích từng phần tử (tích Hadamard).
> 2. Gradient theo tham số tuyến tính và đầu vào tầng:
> $$ \frac{\partial \mathcal{L}}{\partial W_l} = \delta^{(l)} \big(h^{(l-1)}\big)^\top, \qquad \frac{\partial \mathcal{L}}{\partial b_l} = \delta^{(l)}, \qquad g^{(l-1)} = \frac{\partial \mathcal{L}}{\partial h^{(l-1)}} = W_l^\top \delta^{(l)}. $$
> 3. Khi $\sigma(z) = \sum_{k=0}^{n} c_k \pi_k(z)$ có các hệ số $c_0, \dots, c_n$ dùng chung cho các nơ-ron của tầng $l$, gradient theo từng hệ số $c_k$ là:
> $$ \frac{\partial \mathcal{L}}{\partial c_k} = \sum_{i=1}^{C_l} g_i^{(l)} \frac{\partial \sigma(z_i^{(l)})}{\partial c_k} = \sum_{i=1}^{C_l} g_i^{(l)} \pi_k(z_i^{(l)}). $$

> [!prp] Sơ đồ Horner mở rộng tính đồng thời giá trị và đạo hàm
> Cho đa thức $p_n(z) = \sum_{k=0}^{n} c_k \pi_k(z)$ khai triển theo cơ sở Newton trên dãy mốc $(x_0, \dots, x_n)$ như trong **Khai triển Newton cho nội suy Hermite**. Tại mỗi điểm $z \in \mathbb{R}$, định nghĩa hai dãy truy hồi lùi:
> $$
> \begin{cases}
> b_n = c_n, & b_k = c_k + (z - x_k) b_{k+1} \quad (k = n-1, \dots, 0), \\
> d_n = 0, & d_k = b_{k+1} + (z - x_k) d_{k+1} \quad (k = n-1, \dots, 0).
> \end{cases}
> $$
> Khi đó $p_n(z) = b_0$ và $p_n'(z) = d_0$, với tổng chi phí tính toán $\mathcal{O}(n)$ phép tính số học.

> [!prf]
> Xét dãy các đa thức dư $Q_k \in \mathcal{P}_{n-k}$ ($k \in \{0, \dots, n\}$) định nghĩa truy hồi lùi bởi
> $$ Q_n(z) = c_n, \qquad Q_k(z) = c_k + (z - x_k) Q_{k+1}(z) \quad (k = n-1, \dots, 0). $$
> Theo chứng minh của **Sơ đồ Horner dạng Newton**, ta có $Q_k(z) = b_k$ với mọi $k \in \{0, \dots, n\}$ và $Q_0(z) = p_n(z)$, do đó $p_n(z) = b_0$.
>
> Lấy đạo hàm theo biến $z$ hai vế của đẳng thức đa thức $Q_k(z) = c_k + (z - x_k) Q_{k+1}(z)$ bằng quy tắc đạo hàm của tích, ta thu được
> $$ Q_n'(z) = 0, \qquad Q_k'(z) = Q_{k+1}(z) + (z - x_k) Q_{k+1}'(z) \quad (k = n-1, \dots, 0). $$
> Ta chứng minh quy nạp lùi theo $k \in \{0, \dots, n\}$ rằng $d_k = Q_k'(z)$. Với $k = n$: $d_n = 0 = Q_n'(z)$. Giả sử $d_{k+1} = Q_{k+1}'(z)$ với $k \le n - 1$; khi đó sử dụng $Q_{k+1}(z) = b_{k+1}$ ta có
> $$ d_k = b_{k+1} + (z - x_k) d_{k+1} = Q_{k+1}(z) + (z - x_k) Q_{k+1}'(z) = Q_k'(z). $$
> Đặt $k = 0$ ta nhận được $d_0 = Q_0'(z) = p_n'(z)$. Ở mỗi bước $k \in \{n-1, \dots, 0\}$, việc tính $b_k$ và $d_k$ tiêu tốn $2$ phép cộng/trừ và $2$ phép nhân, nên toàn bộ quá trình cần đúng $4n$ phép tính số học, tức chi phí $\mathcal{O}(n)$.

> [!algo] Thuật toán lan truyền tiến và ngược cho lớp kích hoạt đa thức
> Với mỗi phần tử tiền kích hoạt $z \in \mathbb{R}$ của lớp kích hoạt $\sigma(z) = p_n(z) = \sum_{k=0}^{n} c_k \pi_k(z)$ trên dãy mốc $(x_0, \dots, x_n)$:
> 4. **Pha lan truyền tiến:** Tính và lưu giá trị các đa thức cơ sở $\pi_0(z) = 1$, $\pi_{k+1}(z) = \pi_k(z)(z - x_k)$ ($k = 0, \dots, n-1$), đồng thời tính đầu ra $h = p_n(z) = b_0$ bằng **Sơ đồ Horner dạng Newton** với chi phí $\mathcal{O}(n)$.
> 5. **Pha lan truyền ngược:** Nhận gradient ngược $g = \frac{\partial \mathcal{L}}{\partial h}$, tính đồng thời $p_n'(z) = d_0$ bằng **Sơ đồ Horner mở rộng tính đồng thời giá trị và đạo hàm** trong $\mathcal{O}(n)$ phép tính. Sau đó cập nhật:
> $$ \delta = \frac{\partial \mathcal{L}}{\partial z} = g \cdot d_0, \qquad \frac{\partial \mathcal{L}}{\partial c_k} \leftarrow \frac{\partial \mathcal{L}}{\partial c_k} + g \cdot \pi_k(z) \quad (k = 0, \dots, n). $$
> Tổng chi phí tính toán cho cả hai pha tại mỗi nơ-ron là $\mathcal{O}(n)$ phép tính số học.

> [!rem] Tính ổn định số trị của sơ đồ Horner dạng Newton
> Khi tính đa thức dưới dạng đơn thức $\sum_{k=0}^{n} a_k z^k$, việc tính riêng các lũy thừa bậc cao $z^k$ dễ gây tràn số hoặc mất chữ số có nghĩa do sai số làm tròn dấu phẩy động khi bậc $n$ tăng. **Sơ đồ Horner mở rộng tính đồng thời giá trị và đạo hàm** chỉ sử dụng các phép nhân-cộng lồng nhau theo các hiệu $(z - x_k)$ quanh các mốc nội suy, vừa đạt chi phí tuyến tính $\mathcal{O}(n)$ cho cả lan truyền tiến lẫn lan truyền ngược, vừa cải thiện độ ổn định số trị.

# 3. Nội suy Hermite trong xấp xỉ hàm kích hoạt và bảo toàn gradient

> [!prp] Công thức và chặn trên sai số đạo hàm trong nội suy Hermite
> Cho $f \in C^{n+2}(I)$ và $p_n \in \mathcal{P}_n$ là đa thức nội suy Hermite của $f$ trên dãy mốc $X = (x_0, \dots, x_n)$ thuộc khoảng đóng $I$ (có thể lặp). Với mọi $x \in I$, sai số của đạo hàm cấp một thỏa mãn
> $$ f'(x) - p_n'(x) = f[x_0, \dots, x_n, x, x] \, \omega_X(x) + f[x_0, \dots, x_n, x] \, \omega_X'(x), $$
> trong đó $\omega_X(x) = \prod_{j=0}^{n}(x - x_j) = \prod_{i=1}^{r}(x - z_i)^{\alpha(z_i)+1}$. Hơn nữa, tồn tại $\xi_1, \xi_2$ thuộc khoảng đóng nhỏ nhất chứa $x_0, \dots, x_n, x$ sao cho
> $$ f'(x) - p_n'(x) = \frac{f^{(n+2)}(\xi_1)}{(n+2)!} \, \omega_X(x) + \frac{f^{(n+1)}(\xi_2)}{(n+1)!} \, \omega_X'(x), $$
> và suy ra chặn trên đều trên $I$:
> $$ |f'(x) - p_n'(x)| \le \frac{\sup_{t \in I} |f^{(n+2)}(t)|}{(n+2)!} |\omega_X(x)| + \frac{\sup_{t \in I} |f^{(n+1)}(t)|}{(n+1)!} |\omega_X'(x)|. $$

> [!prf]
> Theo **Sai số nội suy Hermite**, với mọi $x \in I$ ta có đồng nhất thức
> $$ f(x) - p_n(x) = f[x_0, \dots, x_n, x] \, \omega_X(x). $$
> Xét hàm $\psi(x) = f[x_0, \dots, x_n, x]$ trên $I$. Vì $f \in C^{n+2}(I)$, sử dụng **Tuyến tính và đối xứng của tỷ sai phân Hermite** để đưa biến $x$ lên vị trí đầu tiên và áp dụng **Đạo hàm của tỷ sai phân theo mốc** cho dãy $n+2$ mốc $(x, x_0, \dots, x_n)$, hàm $\psi$ khả vi trên $I$ và
> $$ \psi'(x) = \frac{d}{dx} f[x, x_0, \dots, x_n] = f[x, x, x_0, \dots, x_n] = f[x_0, \dots, x_n, x, x]. $$
> Lấy đạo hàm hai vế của hệ thức $f(x) - p_n(x) = \psi(x) \omega_X(x)$ theo quy tắc đạo hàm của tích (lưu ý đa thức $\omega_X$ khả vi mọi cấp), ta được
> $$ f'(x) - p_n'(x) = \psi'(x) \omega_X(x) + \psi(x) \omega_X'(x) = f[x_0, \dots, x_n, x, x] \, \omega_X(x) + f[x_0, \dots, x_n, x] \, \omega_X'(x). $$
> Tiếp theo, gọi $I_x \subseteq I$ là đoạn đóng nhỏ nhất chứa $x_0, \dots, x_n, x$. Áp dụng **Công thức Hermite–Genocchi** cho $n+3$ mốc $(x_0, \dots, x_n, x, x)$ (cấp $n+2$) và cho $n+2$ mốc $(x_0, \dots, x_n, x)$ (cấp $n+1$), vì $f^{(n+2)}$ và $f^{(n+1)}$ liên tục trên đoạn compact $I_x$ và đơn hình $\Sigma_m$ compact liên thông có thể tích $|\Sigma_m| = 1/m!$, định lý giá trị trung bình cho tích phân (như trong chứng minh của **Sai số nội suy Hermite**) bảo đảm tồn tại $\xi_1, \xi_2 \in I_x$ sao cho
> $$ f[x_0, \dots, x_n, x, x] = \frac{f^{(n+2)}(\xi_1)}{(n+2)!}, \qquad f[x_0, \dots, x_n, x] = \frac{f^{(n+1)}(\xi_2)}{(n+1)!}. $$
> Thay hai biểu thức này vào đồng nhất thức đạo hàm ở trên và lấy trị tuyệt đối bằng bất đẳng thức tam giác thu được công thức sai số và chặn trên cần chứng minh.

> [!prp] Bảo toàn động lực học gradient khi xấp xỉ hàm kích hoạt trơn
> Giả sử ta thay thế hàm kích hoạt trơn $\sigma \in C^{n+2}(I)$ trong một mạng nơ-ron đã huấn luyện bởi đa thức nội suy Hermite $p_n \in \mathcal{P}_n$ trên tập mốc phân biệt $Z = \{z_1, \dots, z_r\} \subset I$.
> 1. Nếu sử dụng nội suy Lagrange ($\alpha(z_i) = 0$ với mọi $i$), thì tại mọi mốc $z_i \in Z$ chỉ bảo đảm trùng khớp lan truyền tiến $p_n(z_i) = \sigma(z_i)$, trong khi sai số đạo hàm cục bộ trong lan truyền ngược tại mốc $z_i$ bằng
> $$ \sigma'(z_i) - p_n'(z_i) = \sigma[z_1, \dots, z_r, z_i] \prod_{\substack{j=1 \\ j \ne i}}^{r} (z_i - z_j), $$
> nói chung khác $0$ và có thể gây dao động gradient khi bậc đa thức lớn.
> 2. Nếu sử dụng nội suy Hermite với cấp bội tối thiểu $2$ tại mọi mốc ($\alpha(z_i) \ge 1$ với mọi $i \in \{1, \dots, r\}$), thì tại mọi mốc $z_i \in Z$, sai số truyền thẳng và sai số đạo hàm cục bộ trong lan truyền ngược đồng thời triệt tiêu:
> $$ p_n(z_i) = \sigma(z_i), \qquad p_n'(z_i) = \sigma'(z_i). $$

> [!prf]
> 1. Khi $\alpha(z_i) = 0$ với mọi $i \in \{1, \dots, r\}$, theo **Nội suy Lagrange là trường hợp riêng của Hermite**, đa thức $p_n$ ($n = r - 1$) là đa thức nội suy Lagrange nên $p_n(z_i) = \sigma(z_i)$, và $\omega_X(x) = \prod_{j=1}^{r} (x - z_j)$. Tại $x = z_i$, ta có $\omega_X(z_i) = 0$ và $\omega_X'(z_i) = \prod_{j \ne i} (z_i - z_j) \ne 0$. Thay $x = z_i$ vào **Công thức và chặn trên sai số đạo hàm trong nội suy Hermite** cho trực tiếp biểu thức sai số $\sigma'(z_i) - p_n'(z_i) = \sigma[z_1, \dots, z_r, z_i] \, \omega_X'(z_i)$.
> 2. Khi $\alpha(z_i) \ge 1$ với mọi $i \in \{1, \dots, r\}$, số mũ $\alpha(z_i) + 1 \ge 2$ trong $\omega_X(x) = \prod_{j=1}^{r}(x - z_j)^{\alpha(z_j)+1}$. Do đó $(x - z_i)^2 \mid \omega_X(x)$, kéo theo $\omega_X(z_i) = 0$ và $\omega_X'(z_i) = 0$. Áp dụng **Định lý nội suy Hermite (tồn tại và duy nhất)** và thay $x = z_i$ vào **Công thức và chặn trên sai số đạo hàm trong nội suy Hermite** ta được $p_n(z_i) = \sigma(z_i)$ và $\sigma'(z_i) - p_n'(z_i) = 0$, tức $p_n'(z_i) = \sigma'(z_i)$.

> [!exm] Xấp xỉ hàm kích hoạt bằng nội suy Hermite hai mốc đôi
> Xét hàm kích hoạt trơn $\sigma(z) = \frac{1}{2}\big(z + \sqrt{z^2 + 1}\big)$ trên đoạn $I = [-1, 1]$ với đạo hàm $\sigma'(z) = \frac{1}{2}\big(1 + \frac{z}{\sqrt{z^2 + 1}}\big)$. Chọn dãy mốc $X = (-1, -1, 1, 1)$ gồm hai mốc đôi ($r = 2$, $z_1 = -1$, $z_2 = 1$, $\alpha(-1) = \alpha(1) = 1$, $n = 3$). Dữ liệu đầu vào tại hai mốc là:
> $$ \sigma(-1) = \frac{\sqrt{2}-1}{2}, \quad \sigma'(-1) = \frac{2-\sqrt{2}}{4}, \quad \sigma(1) = \frac{\sqrt{2}+1}{2}, \quad \sigma'(1) = \frac{2+\sqrt{2}}{4}. $$
> Bảng tỷ sai phân lập theo **Truy hồi tỷ sai phân Hermite**:
> $$
> \begin{array}{c|c|c|c|c}
> x_i & \sigma[x_i] & \text{cấp 1} & \text{cấp 2} & \text{cấp 3} \\ \hline
> -1 & \frac{\sqrt{2}-1}{2} & & & \\
>    & & \frac{2-\sqrt{2}}{4} & & \\
> -1 & \frac{\sqrt{2}-1}{2} & & \frac{\sqrt{2}}{8} & \\
>    & & \frac{1}{2} & & 0 \\
>  1 & \frac{\sqrt{2}+1}{2} & & \frac{\sqrt{2}}{8} & \\
>    & & \frac{2+\sqrt{2}}{4} & & \\
>  1 & \frac{\sqrt{2}+1}{2} & & & \\
> \end{array}
> $$
> Từ đường chéo trên cùng và **Khai triển Newton cho nội suy Hermite**, đa thức nội suy Hermite bậc $3$ là
> $$ p_3(z) = \frac{\sqrt{2}-1}{2} + \frac{2-\sqrt{2}}{4}(z + 1) + \frac{\sqrt{2}}{8}(z + 1)^2 = \frac{\sqrt{2}}{8}z^2 + \frac{1}{2}z + \frac{3\sqrt{2}}{8}, $$
> với đạo hàm $p_3'(z) = \frac{\sqrt{2}}{4}z + \frac{1}{2}$. Đa thức $p_3$ khớp chính xác cả giá trị truyền thẳng và đạo hàm lan truyền ngược tại hai biên $z = \pm 1$, đồng thời cho phép mở rộng liên tục khả vi ($C^1$) ra ngoài $[-1, 1]$ bằng chính hàm $\sigma(z)$ mà không tạo bước nhảy đạo hàm tại điểm nối.

> [!rem] Mở rộng sang hàm kích hoạt Hermite từng khúc
> Khi miền giá trị tiền kích hoạt trải rộng trên một đoạn lớn $[a, b]$, việc tăng bậc đa thức toàn cục $n$ có thể làm tăng đại lượng $|\omega_X(x)|$ ở vùng biên. Thay vào đó, chia $[a, b]$ thành các đoạn con $[a_m, a_m + h]$ và xây dựng đa thức nội suy Hermite bậc ba trên dãy mốc $(a_m, a_m, a_m + h, a_m + h)$ như trong **Nội suy Hermite bậc ba từng khúc** cho phép giữ cố định bậc $n = 3$, bảo đảm tính trơn $C^1(\mathbb{R})$ của hàm kích hoạt trên toàn trục thực và thu hẹp sai số theo lũy thừa của bước lưới $h$.

# 4. Tỷ sai phân và xấp xỉ đạo hàm trong tối ưu hóa

> [!prp] Sai số xấp xỉ đạo hàm bằng tỷ sai phân tiến và trung tâm
> Cho $f \in C^3(I)$, điểm $x \in I$ và bước $h \ne 0$ sao cho $x - h, x + h \in I$.
> 1. Tỷ sai phân cấp một $f[x, x+h] = \frac{f(x+h) - f(x)}{h}$ (tức thương sai phân tiến) xấp xỉ đạo hàm $f'(x) = f[x, x]$ với sai số bậc $\mathcal{O}(|h|)$:
> $$ f[x, x+h] - f[x, x] = \frac{f''(\xi_+)}{2} h, $$
> trong đó $\xi_+$ nằm giữa $x$ và $x + h$.
> 2. Tỷ sai phân trung tâm $f[x-h, x+h] = \frac{f(x+h) - f(x-h)}{2h}$ xấp xỉ $f'(x)$ với sai số bậc $\mathcal{O}(h^2)$:
> $$ \big| f[x-h, x+h] - f'(x) \big| \le \frac{h^2}{2} \sup_{t \in I} |f'''(t)|. $$

> [!prf]
> 1. Xét dãy mốc đôi $X = (x, x)$ ($n = 1$). Theo **Đa thức Taylor là nội suy Hermite một mốc**, đa thức nội suy Hermite bậc nhất của $f$ trên $X$ là $p_1(t) = f(x) + f'(x)(t - x)$, với $\omega_X(t) = (t - x)^2$. Áp dụng **Sai số nội suy Hermite** tại điểm $t = x + h$, tồn tại $\xi_+$ nằm giữa $x$ và $x + h$ sao cho
> $$ f(x + h) - f(x) - f'(x)h = \frac{f''(\xi_+)}{2} h^2. $$
> Chia hai vế cho $h \ne 0$ và sử dụng **Hai cách định nghĩa tỷ sai phân Hermite trùng nhau** ($f[x, x] = f'(x)$), ta thu được
> $$ f[x, x+h] - f[x, x] = \frac{f(x+h) - f(x)}{h} - f'(x) = \frac{f''(\xi_+)}{2} h. $$
> 2. Tương tự, áp dụng **Sai số nội suy Hermite** cho $p_1(t)$ tại điểm $t = x - h$, tồn tại $\xi_-$ nằm giữa $x - h$ và $x$ sao cho
> $$ f(x - h) - f(x) + f'(x)h = \frac{f''(\xi_-)}{2} h^2. $$
> Lấy đẳng thức thứ nhất trừ đẳng thức thứ hai rồi chia hai vế cho $2h \ne 0$:
> $$ f[x-h, x+h] - f'(x) = \frac{f(x+h) - f(x-h)}{2h} - f'(x) = \frac{f''(\xi_+) - f''(\xi_-)}{4} h. $$
> Vì $f \in C^3(I)$, áp dụng định lý giá trị trung bình Lagrange cho $f''$ trên đoạn nối $\xi_-$ và $\xi_+$ (có độ dài $|\xi_+ - \xi_-| \le |x + h - (x - h)| = 2|h|$), tồn tại $\eta \in I$ sao cho $|f''(\xi_+) - f''(\xi_-)| = |f'''(\eta)| |\xi_+ - \xi_-| \le 2|h| \sup_{t \in I} |f'''(t)|$. Thay vào đẳng thức trên suy ra
> $$ \big| f[x-h, x+h] - f'(x) \big| \le \frac{2|h| \sup_{t \in I} |f'''(t)|}{4} |h| = \frac{h^2}{2} \sup_{t \in I} |f'''(t)|. $$

> [!rem] Tỷ sai phân của đạo hàm có hướng trong tối ưu hóa bậc hai
> Khi kiểm tra tính đúng đắn của thuật toán lan truyền ngược trên mạng nơ-ron, **Sai số xấp xỉ đạo hàm bằng tỷ sai phân tiến và trung tâm** cung cấp cơ sở giải tích cho phép kiểm tra gradient số trị dọc theo từng tọa độ tham số $\theta_i$ thông qua tỷ sai phân trung tâm $\mathcal{L}[\theta - h e_i, \theta + h e_i]$. Ngoài ra, trong các phương pháp tối ưu hóa tựa Newton (quasi-Newton), xét hàm mất mát thu hẹp dọc theo hướng dịch chuyển đơn vị $u = \frac{\theta_{t+1} - \theta_t}{\|\theta_{t+1} - \theta_t\|_2}$, ký hiệu $\varphi(\tau) = \mathcal{L}(\theta_t + \tau u)$ với $\tau_0 = 0$ và $\tau_1 = \|\theta_{t+1} - \theta_t\|_2 > 0$. Độ cong cát tuyến dọc hướng $u$ chính là tỷ sai phân cấp một của đạo hàm $\varphi'[\tau_0, \tau_1] = \frac{\varphi'(\tau_1) - \varphi'(\tau_0)}{\tau_1 - \tau_0}$, và theo **Tính liên tục của tỷ sai phân Hermite** cùng **Hai cách định nghĩa tỷ sai phân Hermite trùng nhau**, đại lượng này hội tụ về đạo hàm bậc hai có hướng $\varphi''(0) = \varphi'[\tau_0, \tau_0] = u^\top \nabla^2 \mathcal{L}(\theta_t) u$ khi bước cập nhật tiến về $0$.