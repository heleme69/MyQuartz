# 1. Định lý Lusin

> [!def] Định nghĩa: Lớp hàm $\mathcal{L}^1$ và không gian thương $L^1$
> Gọi $\mathcal{L}^1(\mathbb{R}^N)$ là tập hợp tất cả các hàm thực $f: \mathbb{R}^N \to \mathbb{R}$ đo được và khả tích trên $\mathbb{R}^N$ theo độ đo Lebesgue.
> Trên không gian này, ta định nghĩa một quan hệ tương đương $f \sim g$ nếu và chỉ nếu $f(x) = g(x)$ hầu khắp nơi (almost everywhere - a.e).
> Không gian $L^1(\mathbb{R}^N)$ được định nghĩa là không gian thương của $\mathcal{L}^1(\mathbb{R}^N)$ qua quan hệ tương đương này:
> $$L^1(\mathbb{R}^N) = \mathcal{L}^1(\mathbb{R}^N) / \sim$$
> Trên không gian $L^1(\mathbb{R}^N)$, ta trang bị một chuẩn được xác định bởi tích phân Lebesgue:
> $$\|f\|_1 = \int_{\mathbb{R}^N} |f(x)|dx$$
> Việc chuyển qua lớp tương đương đảm bảo tính chất $\|f\|_1 = 0 \iff f = 0$ trong không gian $L^1$, biến đổi nó thành một không gian vector định chuẩn thực sự.

> [!thm] Định lý: Tính đầy đủ của không gian $L^1$
> Không gian vector định chuẩn $(L^1(\mathbb{R}^N), \|\cdot\|_1)$ là một không gian Banach.

> [!prf] 
> Để chứng minh $L^1$ là không gian Banach, ta cần chứng minh nó là một không gian đầy đủ, tức là mọi dãy Cauchy trong $L^1$ đều hội tụ về một phần tử thuộc chính không gian đó.
>
> Lấy một dãy Cauchy $\{f_n\}$ bất kỳ trong $L^1$. Theo định nghĩa dãy Cauchy, với mọi $\varepsilon > 0$, tồn tại số nguyên dương $N_0$ sao cho $\|f_m - f_n\|_1 < \varepsilon$ với mọi $m, n \ge N_0$.
> Một tính chất cơ bản của không gian định chuẩn là: một dãy Cauchy sẽ hội tụ nếu nó chứa một dãy con hội tụ. Do đó, bài toán quy về việc tìm và chứng minh một dãy con của $\{f_n\}$ hội tụ trong $L^1$.
>
> Bằng cách chọn $\varepsilon = 1/2^k$, ta có thể trích ra một dãy con $\{f_{n_k}\}_{k \in \mathbb{N}}$ với các chỉ số $n_1 < n_2 < \dots < n_k < \dots$ thỏa mãn điều kiện sai số giữa hai số hạng liên tiếp giảm rất nhanh:
> $$\|f_{n_{k+1}} - f_{n_k}\|_1 < \frac{1}{2^k}$$
>
> Xây dựng một dãy hàm phụ $g_K$ là tổng của các sai số tuyệt đối:
> $$g_K(x) = \sum_{i=1}^K |f_{n_{i+1}}(x) - f_{n_i}(x)|$$
> Rõ ràng $g_K(x) \ge 0$ và dãy $\{g_K\}$ là một dãy hàm tăng đơn điệu theo $K$.
> Đánh giá chuẩn của $g_K$, sử dụng bất đẳng thức tam giác cho chuẩn, ta có:
> $$\|g_K\|_1 \le \sum_{i=1}^K \|f_{n_{i+1}} - f_{n_i}\|_1 < \sum_{i=1}^K \frac{1}{2^i} < 1$$
>
> Gọi giới hạn điểm của dãy này là $g(x) = \sum_{i=1}^\infty |f_{n_{i+1}}(x) - f_{n_i}(x)|$. Vì $g_K \uparrow g$, áp dụng Định lý hội tụ đơn điệu (hoặc Bổ đề Fatou), giới hạn của tích phân bằng tích phân của giới hạn:
> $$\int_{\mathbb{R}^N} g(x)dx \le \liminf_{K \to \infty} \int_{\mathbb{R}^N} g_K(x)dx \le 1$$
>
> Điều này chứng tỏ $g \in L^1$, và do tích phân của $g$ hữu hạn, hàm $g(x)$ phải nhận giá trị hữu hạn hầu khắp nơi trên $\mathbb{R}^N$.
> Vì tổng các trị tuyệt đối hội tụ hầu khắp nơi, chuỗi $\sum_{i=1}^\infty (f_{n_{i+1}}(x) - f_{n_i}(x))$ hội tụ tuyệt đối hầu khắp nơi. Kéo theo đó, chuỗi ban đầu hội tụ thông thường hầu khắp nơi.
> Chú ý rằng tổng từng phần của chuỗi này chính là một dạng chuỗi lồng nhau (telescoping series):
> $$f_{n_1}(x) + \sum_{i=1}^K (f_{n_{i+1}}(x) - f_{n_i}(x)) = f_{n_{K+1}}(x)$$
> Từ sự hội tụ của chuỗi, dãy hàm $\{f_{n_K}(x)\}$ hội tụ điểm hầu khắp nơi về một hàm giới hạn $f(x)$ khi $K \to \infty$.
>
> Cuối cùng, ta chứng minh hàm giới hạn $f \in L^1$ và dãy con hội tụ về $f$ theo chuẩn $L^1$.
> Theo cấu trúc chuỗi, ta có $|f(x)| \le |f_{n_1}(x)| + g(x)$ hầu khắp nơi. Vì cả $f_{n_1}$ và $g$ đều thuộc $L^1$, hàm tổng của chúng thuộc $L^1$, suy ra $f \in L^1$.
> Đánh giá khoảng cách theo chuẩn:
> $$|f(x) - f_{n_K}(x)| \le \sum_{i=K}^\infty |f_{n_{i+1}}(x) - f_{n_i}(x)|$$
> Lấy tích phân hai vế, ta được đánh giá chặn trên cho sai số:
> $$\|f - f_{n_K}\|_1 \le \sum_{i=K}^\infty \frac{1}{2^i} = \frac{1}{2^{K-1}}$$
> Khi $K \to \infty$, đại lượng $\frac{1}{2^{K-1}}$ tiến về 0, chứng tỏ $\|f - f_{n_K}\|_1 \to 0$.
> Vậy dãy con $\{f_{n_K}\}$ hội tụ về $f$ trong không gian $L^1$. Như đã lập luận từ đầu, do $\{f_n\}$ là dãy Cauchy, sự hội tụ của một dãy con đảm bảo sự hội tụ của toàn bộ dãy ban đầu về cùng giới hạn $f$.
> Kết luận, $(L^1, \|\cdot\|_1)$ là một không gian Banach.

> [!def] Định nghĩa: Giá của hàm số (Support)
> Cho hàm số $f: \mathbb{R}^N \to \mathbb{R}$. Giá của hàm số $f$, ký hiệu là $\text{supp} f$, được định nghĩa là bao đóng của tập hợp tất cả các điểm trong không gian mà tại đó hàm số nhận giá trị khác không.
> Biểu diễn dưới dạng công thức toán học:
> $$\text{supp} f = \overline{\{x \in \mathbb{R}^N : f(x) \neq 0\}}$$

> [!def] Định nghĩa: Không gian $C_c(\mathbb{R}^N)$
> Không gian $C_c(\mathbb{R}^N)$ là tập hợp bao gồm tất cả các hàm số thực liên tục được xác định trên $\mathbb{R}^N$ sao cho giá của chúng là một tập hợp compact.
> Không gian này được viết dưới dạng tập hợp như sau:
> $$C_c(\mathbb{R}^N) = \{f: \mathbb{R}^N \to \mathbb{R} \mid f \text{ liên tục, } \text{supp} f \text{ compact}\}$$

> [!def] Định nghĩa: Khoảng cách từ một điểm đến tập hợp
> Cho một tập hợp $A \subset \mathbb{R}^N$ và một điểm $x \in \mathbb{R}^N$. Khoảng cách từ điểm $x$ đến tập $A$, ký hiệu là $d(x, A)$, được xác định bằng cận dưới đúng (infimum) của khoảng cách giữa $x$ và mọi điểm $y$ nằm trong $A$.
> Công thức tính khoảng cách này là:
> $$d(x, A) = \inf_{y \in A} \|x - y\|_2$$
> Khi tập $A$ cố định, ánh xạ $x \mapsto d(x, A)$ luôn luôn là một hàm liên tục trên toàn bộ không gian $\mathbb{R}^N$.

> [!thm] Định lý Lusin
> Cho không gian độ đo Lebesgue $(\mathbb{R}^N, \mathfrak{A}, \mu)$ và hàm $f: \mathbb{R}^N \to \mathbb{R}$ đo được.
> 
> Giả sử tồn tại một tập $A \in \mathfrak{A}$ sao cho $\mu(A) < \infty$ và $f(x) = 0$ với mọi $x \in A^c$.
> 
> Khi đó, với mọi $\varepsilon > 0$, tồn tại hàm liên tục có giá compact $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn:
> 
> (1) $\mu(\{x \in \mathbb{R}^N : f_\varepsilon(x) \neq f(x)\}) < \varepsilon$.
> 
> (2) $\sup_{x \in \mathbb{R}^N} |f_\varepsilon(x)| \le \sup_{x \in \mathbb{R}^N} |f(x)|$.

> [!lem] Bổ đề Urysohn trên không gian metric $\mathbb{R}^N$
> Cho hai tập con đóng và rời nhau $A, B \subset \mathbb{R}^N$ (tức là $A \cap B = \emptyset$). Khi đó, luôn tồn tại một hàm số liên tục $g: \mathbb{R}^N \to [0, 1]$ thỏa mãn:
> 
> 1. $g(x) = 1$ với mọi $x \in A$.
> 2. $g(x) = 0$ với mọi $x \in B$.
> 
> Trong trường hợp đặc biệt với $K$ là tập compact và $V$ là tập mở chứa $K$ ($K \subset V$), bằng cách chọn $A = K$ và $B = V^c$ (tập đóng), hàm số $g$ được xây dựng tường minh qua hàm khoảng cách:
> $$g(x) = \frac{d(x, V^c)}{d(x, K) + d(x, V^c)}$$
> Khi đó $g \in C_c(\mathbb{R}^N)$, $0 \le g(x) \le 1$ trên toàn không gian, $g \equiv 1$ trên $K$ và $\text{supp}\, g \subset \overline{V}$.

> [!prf] 
> Vì $K$ compact và $V^c$ đóng với $K \cap V^c = \emptyset$, khoảng cách giữa hai tập này là một số dương ngặt: 
> $$d(K, V^c) = \inf_{x \in K, y \in V^c} \|x - y\|_2 > 0$$
> Do đó, với mọi $x \in \mathbb{R}^N$, hai giá trị $d(x, K)$ và $d(x, V^c)$ không thể đồng thời bằng $0$, dẫn đến mẫu số:
> $$d(x, K) + d(x, V^c) > 0 \quad (\forall x \in \mathbb{R}^N)$$
> 
> Vì hàm khoảng cách $x \mapsto d(x, S)$ là hàm liên tục (thậm chí là Lipschitz với hằng số $1$), tử số và mẫu số đều là các hàm liên tục trên $\mathbb{R}^N$. Do mẫu số luôn dương ngặt, hàm thương số $g(x)$ liên tục trên toàn bộ không gian $\mathbb{R}^N$.
> 
> Kiểm tra các giá trị biên:
> - Nếu $x \in K$, ta có $d(x, K) = 0$, suy ra $g(x) = \frac{d(x, V^c)}{0 + d(x, V^c)} = 1$.
> - Nếu $x \in V^c$, ta có $d(x, V^c) = 0$, suy ra $g(x) = \frac{0}{d(x, K) + 0} = 0$.
> - Vì $d(x, \cdot) \ge 0$, rõ ràng $0 \le g(x) \le 1$ với mọi $x \in \mathbb{R}^N$.
> 
> Ngoài ra, vì $g(x) = 0$ với mọi $x \in V^c$, tập $\{x : g(x) \neq 0\} \subset V$, kéo theo $\text{supp}\, g = \overline{\{g \neq 0\}} \subset \overline{V}$. Khi $V$ bị chặn, giá của $g$ là tập compact, suy ra $g \in C_c(\mathbb{R}^N)$.

> [!obs] (Sơ đồ chứng minh Định lý Lusin)
> 
> **Phần 1** — xây $f_\varepsilon$ thỏa (1), nới lỏng giả thiết qua 4 bước:
> 
> **Bước 1.1.** $A$ compact, $f \ge 0$, $\sup|f| < 1$: xấp xỉ $f$ qua chuỗi hàm đơn giản $\sum 2^{-k}\chi_{A_k}$, dùng tính chính quy thay $\chi_{A_k}$ bằng hàm liên tục $g_k$ (kẹp giữa compact $K_k$ và mở $V_k$).
> 
> **Bước 1.2.** $A$ compact, $f$ bị chặn tùy ý: chuẩn hóa $h = f/M$, tách $h = h^+ - h^-$, áp dụng Bước 1.1 cho từng phần.
> 
> **Bước 1.3.** $\mu(A) < \infty$, $f$ bị chặn: thu $A$ về compact $K \subset A$ (tính chính quy), áp dụng Bước 1.2 cho $\bar{f} = f\chi_K$.
> 
> **Bước 1.4.** $\mu(A) < \infty$, $f$ đo được tùy ý: cắt phần $f$ không bị chặn ($B_n = {|f| \ge n}$, $\mu(B_n) \to 0$), áp dụng Bước 1.3 cho $\bar{f} = f\chi_{A\setminus B_{n_0}}$.
> 
> **Phần 2** — hiệu chỉnh để thêm (2): chặt cụt $f_\varepsilon$ bằng $\Theta_M = \max(-M,\min(\cdot,M))$, giữ (1) vì ${\bar f_\varepsilon \neq f} \subset {f_\varepsilon \neq f}$.

> [!prf] 
> 
> **Phần 1: Tìm $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn (1)**
> 
> Ta xây dựng $f_\varepsilon$ thỏa mãn (1) trong bốn bước, mỗi bước nới lỏng dần điều kiện đặt ra cho $A$ và $f$.
> 
> **Bước 1.1.** _Giả thiết:_ $A$ compact, $f \ge 0$, $\sup|f| < 1$.
> 
> Theo định lý xấp xỉ hàm đo được, tồn tại dãy hàm đơn giản không âm $f_n \uparrow f$ với biểu diễn dạng chuỗi:  
> $$
> f(x) = \sum_{k=1}^\infty \frac{1}{2^k} \chi_{A_k}(x), \quad A_k \in \mathfrak{A}, \, A_k \subset A  
> $$
> Với mỗi $k \in \mathbb{N}^*$, theo tính chính quy của độ đo Lebesgue, tồn tại tập compact $K_k$ và tập mở bị chặn $V_k$ sao cho $K_k \subset A_k \subset V_k$ và $\mu(V_k \setminus K_k) < \frac{\varepsilon}{2^{k+1}}$.  
> 
> Áp dụng **Bổ đề Urysohn trên không gian metric $\mathbb{R}^N$** cho cặp tập rời nhau $K_k$ và $V_k^c$, tồn tại hàm $g_k \in C_c(\mathbb{R}^N)$ thỏa mãn $0 \le g_k \le 1$, $g_k \equiv 1$ trên $K_k$, và $\text{supp}\, g_k \subset \overline{V_k}$. Khi đó, $g_k$ và $\chi_{A_k}$ chỉ sai khác nhau trên tập $V_k \setminus K_k$. Đặt:  
> $$
> f_\varepsilon(x) = \sum_{k=1}^\infty \frac{1}{2^k} g_k(x)  
> $$
> Vì $|g_k(x)| \le 1$, chuỗi hội tụ đều theo tiêu chuẩn Weierstrass (bị chặn trội bởi $\sum_{k=1}^\infty 2^{-k} = 1$), do đó $f_\varepsilon$ liên tục. Mặt khác, ta có thể chọn các lân cận mở $V_k$ nằm gọn trong một lân cận compact cố định của $A$, suy ra giá $\text{supp}\, f_\varepsilon$ compact, tức là $f_\varepsilon \in C_c(\mathbb{R}^N)$.  
> 
> Đánh giá độ đo tập sai khác:  
> $$
> \{f_\varepsilon \neq f\} \subset \bigcup_{k=1}^\infty (V_k \setminus K_k) \implies \mu(\{f_\varepsilon \neq f\}) \le \sum_{k=1}^\infty \mu(V_k \setminus K_k) < \sum_{k=1}^\infty \frac{\varepsilon}{2^{k+1}} = \frac{\varepsilon}{2} < \varepsilon  
> $$
> _Kết luận:_ Tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn (1). $\checkmark$  
> 
> **Bước 1.2.** _Giả thiết:_ $A$ compact, $f$ bị chặn tùy ý.
> 
> Đặt $M = \sup|f| < \infty$ (giả sử $M > 0$). Chuẩn hóa $h = f/M$, phân tích $h = h^+ - h^-$ với $h^\pm = \max(\pm h, 0)$. Khi đó $h^\pm \ge 0$, $\sup|h^\pm| \le 1$, và cả hai đều triệt tiêu ngoài $A$ compact. Áp dụng Bước 1.1 cho $h^+$ và $h^-$, mỗi hàm với ngưỡng $\varepsilon/2$: tồn tại $h_\varepsilon^+, h_\varepsilon^- \in C_c(\mathbb{R}^N)$ thỏa mãn $\mu({h_\varepsilon^\pm \neq h^\pm}) < \varepsilon/2$. Đặt $f_\varepsilon = M(h_\varepsilon^+ - h_\varepsilon^-)$. Khi đó $f_\varepsilon \in C_c(\mathbb{R}^N)$ và: $${f_\varepsilon \neq f} \subset {h_\varepsilon^+ \neq h^+} \cup {h_\varepsilon^- \neq h^-} \implies \mu({f_\varepsilon \neq f}) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
> 
> _Kết luận:_ Tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn (1). $\checkmark$
> 
> **Bước 1.3.** _Giả thiết:_ $A \in \mathfrak{A}$ với $\mu(A) < \infty$, $f$ bị chặn.
> 
> Theo tính chính quy của độ đo Lebesgue, ta tìm được tập compact $K \subset A$ với $\mu(A \setminus K) < \varepsilon/2$. Đặt $\bar{f} = f \cdot \chi_K$; hàm này bị chặn, triệt tiêu ngoài $K$ compact. Áp dụng Bước 1.2 cho $\bar{f}$ với ngưỡng $\varepsilon/2$: tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ với $\mu({f_\varepsilon \neq \bar{f}}) < \varepsilon/2$. Từ bao hàm thức: $${f_\varepsilon \neq f} \subset {f_\varepsilon \neq \bar{f}} \cup (A \setminus K) \implies \mu({f_\varepsilon \neq f}) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon.$$
> 
> _Kết luận:_ Tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn (1). $\checkmark$
> 
> **Bước 1.4.** _Giả thiết:_ $A \in \mathfrak{A}$ với $\mu(A) < \infty$, $f$ đo được tùy ý.
> 
> Xét $B_n = {x \in A : |f(x)| \ge n}$. Vì $f$ hữu hạn $\mu$-hầu khắp nơi, $B_n \downarrow \emptyset \pmod{\mu}$, và $\mu(B_1) \le \mu(A) < \infty$ nên theo tính liên tục từ trên: $\mu(B_n) \to 0$. Chọn $n_0$ sao cho $\mu(B_{n_0}) < \varepsilon/2$. Đặt $\bar{f} = f \cdot \chi_{A \setminus B_{n_0}}$; khi đó $|\bar{f}| < n_0$ (tức $\bar{f}$ bị chặn). Áp dụng Bước 1.3 cho $\bar{f}$ với ngưỡng $\varepsilon/2$: tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ với $\mu({f_\varepsilon \neq \bar{f}}) < \varepsilon/2$. Từ bao hàm thức: 
> $$
> {f_\varepsilon \neq f} \subset {f_\varepsilon \neq \bar{f}} \cup B_{n_0} \implies \mu({f_\varepsilon \neq f}) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
> $$
> 
> _Kết luận:_ Tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn (1). $\checkmark$
> 
> **Phần 2: Hiệu chỉnh $f_\varepsilon$ để thỏa mãn thêm (2)**
> 
> _Giả thiết:_ $f_\varepsilon \in C_c(\mathbb{R}^N)$ đã thỏa mãn (1) từ Phần 1. Đặt $M = \sup|f|$.
> 
> Nếu $M = \infty$ thì (2) hiển nhiên đúng. Xét $M < \infty$. Định nghĩa hàm chặt cụt: $$\Theta_M(t) = \max\bigl(-M,,\min(t,,M)\bigr),$$ và đặt $\bar{f}_\varepsilon = \Theta_M \circ f_\varepsilon$. Vì $\Theta_M$ liên tục và $\Theta_M(0) = 0$, hàm $\bar{f}_\varepsilon$ vẫn thuộc $C_c(\mathbb{R}^N)$.
> 
> - (2): Theo định nghĩa $\Theta_M$, hiển nhiên $|\bar{f}_\varepsilon(x)| \le M = \sup|f|$ với mọi $x$. $\checkmark$  
> - (1): Tại mọi điểm $x$ mà $f_\varepsilon(x) = f(x)$, do $|f(x)| \le M$, ta có $\Theta_M(f_\varepsilon(x)) = f_\varepsilon(x) = f(x)$, tức $\bar{f}_\varepsilon(x) = f(x)$. Do đó: 
> $$
> {\bar{f}_\varepsilon \neq f} \subset {f_\varepsilon \neq f} \implies \mu({\bar{f}_\varepsilon \neq f}) \le \mu({f_\varepsilon \neq f}) < \varepsilon. \checkmark
> $$     
> 
> **Kết luận:** Hàm $\bar{f}_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa mãn đồng thời (1) và (2). 

> [!prp] Mệnh đề (Prob. 9.19)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$ và $D \in \mathfrak{A}$. Giả sử $f: D \to \overline{\mathbb{R}}$ là một hàm số đo được nhận giá trị thực mở rộng. Giả sử thêm rằng $f$ là hàm nửa khả tích ($\mu$-semi-integrable) trên $D$, nghĩa là tích phân $\int_D f d\mu$ tồn tại trong $\overline{\mathbb{R}}$. 
> 
> Khi đó, tồn tại một dãy các hàm đơn giản $\{\varphi_n\}_{n \in \mathbb{N}}$ trên $D$ thỏa mãn đồng thời hai điều kiện sau:
> 
> 1. $|\varphi_n| \le |f|$ trên $D$ với mọi $n \in \mathbb{N}$ và $\lim_{n \to \infty} \varphi_n = f$ hầu khắp nơi ($\mu$-a.e.) trên $D$.
> 2. $\lim_{n \to \infty} \int_D \varphi_n d\mu = \int_D f d\mu$.

> [!rem] Nhận xét: Hai hướng tiếp cận chứng minh tính trù mật của $C_c(\mathbb{R}^N)$ trong $L^1(\mathbb{R}^N)$
> 
> Định lý trù mật ở trên có thể được tiếp cận theo hai sơ đồ tương đương:
> 
> * **Hướng 1 (Phương pháp Lusin trực tiếp - đã trình bày ở trên):**  
>   $$f \in L^1 \;\xrightarrow{\text{DCT}}\; \text{Giá compact } (f\chi_B) \;\xrightarrow{\text{MCT}}\; \text{Bị chặn } (f_k) \;\xrightarrow{\text{Lusin}}\; C_c(\mathbb{R}^N)$$
>   Ưu điểm của cách này là tận dụng trực tiếp tính khống chế biên độ của Định lý Lusin (phần 2), tránh việc phải bẻ gãy hàm số thành các hàm chỉ thị.
> 
> * **Hướng 2 (Cầu nối hàm đơn giản qua Prob 9.19):**  
>   $$L^1(\mathbb{R}^N) \;\xrightarrow[\text{Prob 9.19 + DCT}]{\text{trù mật}}\; \mathcal{S}_1(\mathbb{R}^N) \;\xrightarrow[\text{Lusin / Urysohn}]{\text{trù mật}}\; C_c(\mathbb{R}^N)$$
>   Áp dụng **Prob 9.19 (Generalized Simple Approximation Theorem)** cho $f \in L^1(\mathbb{R}^N)$, ta tìm được hàm đơn giản khả tích $\varphi = \sum_{i=1}^m c_i \chi_{A_i}$ thỏa mãn $\|f - \varphi\|_1 < \varepsilon/2$. Sau đó, với mỗi tập đo được $A_i$ có $\mu(A_i) < \infty$, ta dùng tính chính quy để kẹp $K_i \subset A_i \subset V_i$ và hàm khoảng cách Urysohn để xấp xỉ $\chi_{A_i}$ bởi hàm liên tục $g_i \in C_c(\mathbb{R}^N)$.

# 2. Định lý Trù mật

> [!thm] Định lý trù mật của $C_c(\mathbb{R}^N)$ trong $L^1(\mathbb{R}^N)$
> Không gian các hàm liên tục có giá compact $C_c(\mathbb{R}^N)$ là trù mật trong không gian khả tích $L^1(\mathbb{R}^N)$.
> 
> Về mặt topo, bao đóng của $C_c(\mathbb{R}^N)$ theo chuẩn khoảng cách $\|\cdot\|_1$ chính là không gian $L^1(\mathbb{R}^N)$:
> $$\overline{C_c(\mathbb{R}^N)}^{\|\cdot\|_1} = L^1(\mathbb{R}^N)$$
> 
> Phát biểu tương đương dưới dạng xấp xỉ: Với mọi $\varepsilon > 0$ và với mọi hàm $f \in L^1(\mathbb{R}^N)$, luôn luôn tồn tại một hàm $f_\varepsilon \in C_c(\mathbb{R}^N)$ sao cho:
> $$\|f_\varepsilon - f\|_1 < \varepsilon$$

> [!obs] (Sơ đồ chứng minh Định lý Trù mật)
> **Chiến lược chung:** Ta xấp xỉ $f$ qua ba lớp hàm trung gian, mỗi bước nới lỏng một ràng buộc, theo sơ đồ: $$f ;\xrightarrow{\text{chặn giá compact}}; f\chi_{B(0,n_\varepsilon)} ;\xrightarrow{\text{chặt cụt biên độ}}; f_{k_\varepsilon} ;\xrightarrow{\text{ Định lý Lusin}}; \psi_\varepsilon \in C_c(\mathbb{R}^N)$$ Ba mũi tên tương ứng với ba sai số cần kiểm soát, mỗi khoảng cách nhỏ hơn $\varepsilon/3$.

> [!prf] 
>**Bước 1.** Trường hợp $f$ bị chặn và có giá compact
> 
> Giả thiết: Tồn tại $M > 0$ sao cho $|f(x)| \le M$ với mọi $x$, và tồn tại $R > 0$ sao cho $f(x) = 0$ với mọi $x \notin \overline{B}(0,R)$.
> 
> Áp dụng Định lý Lusin cho hàm $f$ trên tập compact $K = \overline{B}(0,R)$ với sai số $\delta = \dfrac{\varepsilon}{2M}$, ta thu được hàm $f_\varepsilon \in C_c(\mathbb{R}^N)$ thỏa hai kết luận:
> 
> $$\text{(i)}\quad \mu\big({f_\varepsilon \neq f}\big) < \frac{\varepsilon}{2M}, \qquad \text{(ii)}\quad \sup_{\mathbb{R}^N} |f_\varepsilon| \le \sup_{\mathbb{R}^N} |f| \le M$$
> 
> Kết luận (i) cho biết $f_\varepsilon$ và $f$ trùng nhau hầu khắp nơi và sai khác trên tập có độ đo nhỏ tùy ý; kết luận (ii) cho biết $f_\varepsilon$ vẫn nằm trong cùng biên độ $M$, đây chính là điều kiện ta cần để đánh giá khoảng cách giữa hai hàm theo chuẩn $L^1$:
> $$\|f_\varepsilon - f\|_1 = \int_{\mathbb{R}^N} |f_\varepsilon(x) - f(x)| d\mu = \int_{\{f_\varepsilon \neq f\}} |f_\varepsilon(x) - f(x)| d\mu$$
> 
> Dùng bất đẳng thức tam giác và thay cận $M$ từ (ii): 
> $$\|f_\varepsilon - f\|_1 \le \int_{\{f_\varepsilon \neq f\}} (|f_\varepsilon(x)| + |f(x)|) d\mu \le \int_{\{f_\varepsilon \neq f\}} 2M d\mu = 2M \mu(\{f_\varepsilon \neq f\})$$
> 
> Thay kết quả độ đo tập sai khác từ (i): 
>  $$\|f_\varepsilon - f\|_1 < 2M \left( \frac{\varepsilon}{2M} \right) = \varepsilon$$
> 
> ✓ Kết quả Bước 1: Với $f$ bị chặn, giá compact, ta tìm được $f_\varepsilon \in C_c(\mathbb{R}^N)$ với $\|f_\varepsilon - f\|_1 < \varepsilon$.
> 
> **Bước 2.** Trường hợp $f \in L^1(\mathbb{R}^N)$, $f \ge 0$ tổng quát
> 
> Hàm $f$ tổng quát có thể vi phạm hai điều kiện ở Bước 1: giá có thể không compact ($x$ chạy ra vô hạn), và $f$ (giá trị) có thể không bị chặn. Ta xử lý lần lượt từng vấn đề, mỗi lần chặn bằng sai số $\varepsilon/3$.
> 
> (2a) Chặn giá - đưa về tập compact
> 
> Xét dãy hàm $|f|\cdot \chi_{B(0,n)^c}$, $n \in \mathbb{N}$. Vì $B(0,n) \uparrow \mathbb{R}^N$ khi $n \to \infty$, ta có: $$|f(x)|\cdot \chi_{B(0,n)^c}(x) \to 0 \quad \text{hầu khắp nơi}, \qquad |f|\cdot\chi_{B(0,n)^c} \le |f| \in L^1(\mathbb{R}^N)$$
> 
> $|f|$ đóng vai trò hàm trội (dominating function) không phụ thuộc $n$, nên áp dụng Định lý Hội tụ Trội (DCT): $$\lim_{n\to\infty} \int_{\mathbb{R}^N} |f|\cdot \chi_{B(0,n)^c}, d\mu = 0$$
> 
> ✓ Kết quả (2a): Tồn tại $n_\varepsilon \in \mathbb{N}$ sao cho: 
> $$
> \| f \cdot \chi_{B(0,n_\varepsilon)^c}\|_1 < \frac{\varepsilon}{3} \quad \Longleftrightarrow \quad \| f - f\cdot\chi_{B(0,n_\varepsilon)} \|_1 < \frac{\varepsilon}{3}
> $$ 
> Hàm $f \cdot \chi_{B(0,n_\varepsilon)}$ có giá compact $\subset \overline{B}(0,n_\varepsilon)$. Vậy vấn đề thứ nhất đã được giải quyết, nhưng hàm này có thể vẫn không bị chặn.
> 
> (2b) Chặt cụt biên độ - đưa về hàm bị chặn
> 
> Xét dãy hàm chặt cụt: $$f_k(x) = \min\big\{ f(x)\cdot\chi_{B(0,n_\varepsilon)}(x),\; k \big\}, \quad k \in \mathbb{N}$$
> 
> Vì $f \ge 0$, dãy $(f_k)$ là dãy không âm, tăng đơn điệu theo $k$ và hội tụ điểm: $$f_k(x) \uparrow f(x)\cdot \chi_{B(0,n_\varepsilon)}(x) \quad \text{khi } k \to \infty$$
> 
> Áp dụng Định lý Hội tụ Đơn điệu (MCT): $$\lim_{k\to\infty} \int_{\mathbb{R}^N} f_k d\mu = \int_{\mathbb{R}^N} f\cdot\chi_{B(0,n_\varepsilon)}, d\mu$$
> 
> Tương đương (do $0 \le f\cdot\chi_{B(0,n_\varepsilon)} - f_k \to 0$ và bị trội bởi $f\cdot\chi_{B(0,n_\varepsilon)} \in L^1$): $$\lim_{k\to\infty} \| f\cdot\chi_{B(0,n_\varepsilon)} - f_k \|_1 = 0$$
> 
> ✓ Kết quả (2b): Tồn tại $k_\varepsilon \in \mathbb{N}$ sao cho: $$\| f\cdot\chi_{B(0,n_\varepsilon)} - f_{k_\varepsilon} \|_1 < \frac{\varepsilon}{3}$$ Hàm $f_{k_\varepsilon}$ có giá compact $\subset \overline{B}(0,n_\varepsilon)$ (vì nhân với $\chi_{B(0,n_\varepsilon)}$) và bị chặn bởi $k_\varepsilon$, đúng hai giả thiết của Bước 1.
> 
> (2c) Áp dụng Bước 1 cho $f_{k_\varepsilon}$
> 
> Vì $f_{k_\varepsilon}$ thỏa giả thiết Bước 1 với $M = k_\varepsilon$, $R = n_\varepsilon$, tồn tại $\psi_\varepsilon \in C_c(\mathbb{R}^N)$ sao cho: $$\| f_{k_\varepsilon} - \psi_\varepsilon \|_1 < \frac{\varepsilon}{3}$$
> 
> Tổng hợp ba sai số bằng bất đẳng thức tam giác (chèn hai hàm trung gian $f\cdot\chi_{B(0,n_\varepsilon)}$ và $f_{k_\varepsilon}$): $$\|f - \psi_\varepsilon\|_1 \le \underbrace{\|f - f\cdot\chi_{B(0,n_\varepsilon)}\|_1}_{< \varepsilon/3 \text{ (2a)}} + \underbrace{\|f\cdot\chi_{B(0,n_\varepsilon)} - f_{k_\varepsilon}\|_1}_{< \varepsilon/3 \text{ (2b)}} + \underbrace{\|f_{k_\varepsilon} - \psi_\varepsilon \|_1}_{< \varepsilon/3 \text{ (2c)}} < \varepsilon$$
> 
> ✓ Kết quả Bước 2: Với $f \in L^1(\mathbb{R}^N)$, $f \ge 0$, tồn tại $\psi_\varepsilon \in C_c(\mathbb{R}^N)$ với ${} \|f - \psi_\varepsilon \|_1 < \varepsilon {}$.
> 
> **Bước 3.** Trường hợp $f \in L^1(\mathbb{R}^N)$ có dấu tùy ý
> 
> Phân tích $f = f^+ - f^-$ với $f^+ = \max(f,0) \ge 0$, $f^- = \max(-f,0) \ge 0$. Vì $f^\pm \le |f|$ và $f \in L^1(\mathbb{R}^N)$, ta có $f^+, f^- \in L^1(\mathbb{R}^N)$, cả hai thỏa giả thiết Bước 2.
> 
> Áp dụng Bước 2 cho $f^+$ và $f^-$, mỗi hàm với sai số $\varepsilon/2$, ta thu được $f_\varepsilon^+, f_\varepsilon^- \in C_c(\mathbb{R}^N)$ sao cho: $$\|f^+ - f_\varepsilon^+ \|_1 < \frac{\varepsilon}{2}, \qquad \|f^- - f_\varepsilon^-\|_1 < \frac{\varepsilon}{2}$$
> 
> Đặt $f_\varepsilon := f_\varepsilon^+ - f_\varepsilon^-$. Vì $C_c(\mathbb{R}^N)$ là không gian vector (đóng với phép trừ, giữ tính liên tục và giá compact), ta có $f_\varepsilon \in C_c(\mathbb{R}^N)$.
> 
> Đánh giá bằng bất đẳng thức tam giác: $$\|f - f_\varepsilon \|_1 = \|(f^+ - f^-) - (f_\varepsilon^+ - f_\varepsilon^-) \|_1 \le \|f^+ - f_\varepsilon^+ \|_1 + \|f^- - f_\varepsilon^- \|_1 < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$$
> 
> ✓ Kết quả Bước 3: Với $f \in L^1(\mathbb{R}^N)$ tùy ý (có dấu), tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ với ${} \|f - f_\varepsilon\|_1 < \varepsilon {}$.
> 
> **Kết luận:** Với mọi $f \in L^1(\mathbb{R}^N)$ và mọi $\varepsilon > 0$, tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ sao cho ${} \|f - f_\varepsilon\|_1 < \varepsilon {}$. Vậy $C_c(\mathbb{R}^N)$ trù mật trong $L^1(\mathbb{R}^N)$. 

> [!rem] Hướng tiếp cận thay thế: Chứng minh tính trù mật bằng Prob 9.19 và Bổ đề Urysohn
> 
> Thay vì sử dụng kỹ thuật cắt cụt miền giá trị và giá compact kết hợp trực tiếp với Định lý Lusin như trên, ta có thể xây dựng chuỗi trù mật thông qua không gian các hàm đơn giản khả tích $\mathcal{S}_1(\mathbb{R}^N)$:
> $$L^1(\mathbb{R}^N) \;\xrightarrow[\text{Prob 9.19 + DCT}]{\text{Bước 1}}\; \mathcal{S}_1(\mathbb{R}^N) \;\xrightarrow[\text{Bổ đề Urysohn}]{\text{Bước 2}}\; C_c(\mathbb{R}^N)$$
> 
> **Bước 1: Xấp xỉ $f \in L^1(\mathbb{R}^N)$ bằng hàm đơn giản khả tích**  
> Áp dụng **Prob 9.19 (Generalized Simple Approximation Theorem)** cho hàm $f \in L^1(\mathbb{R}^N)$, tồn tại dãy hàm đơn giản $\{\varphi_n\}$ thỏa mãn:
> $$|\varphi_n| \le |f| \in L^1(\mathbb{R}^N) \quad \text{và} \quad \lim_{n \to \infty} \varphi_n = f \quad \text{a.e. trên } \mathbb{R}^N$$
> Vì $|\varphi_n - f| \le 2|f| \in L^1(\mathbb{R}^N)$, áp dụng Định lý Hội tụ Bị chặn Lebesgue (DCT):
> $$\lim_{n \to \infty} \|f - \varphi_n\|_1 = \lim_{n \to \infty} \int_{\mathbb{R}^N} |f - \varphi_n| d\mu = 0$$
> Do đó, với mọi $\varepsilon > 0$, tồn tại chỉ số $n_0$ để hàm đơn giản $\varphi = \varphi_{n_0}$ thỏa mãn $\|f - \varphi\|_1 < \frac{\varepsilon}{2}$.
> 
> **Bước 2: Xấp xỉ hàm đơn giản $\varphi$ bằng hàm trơn trong $C_c(\mathbb{R}^N)$**  
> Biểu diễn $\varphi$ dưới dạng chuẩn tắc $\varphi = \sum_{i=1}^m c_i \chi_{A_i}$ với các tập $A_i$ đo được, rời nhau đôi một. Vì $\varphi \in L^1(\mathbb{R}^N)$ và $c_i \neq 0$, ta có $\mu(A_i) < \infty$ với mọi $i = 1, \dots, m$.
> 
> Với mỗi $i$, theo tính chính quy của độ đo Lebesgue, tồn tại tập compact $K_i$ và tập mở bị chặn $V_i$ sao cho:
> $$K_i \subset A_i \subset V_i \quad \text{và} \quad \mu(V_i \setminus K_i) < \frac{\varepsilon}{2m |c_i|}$$
> Áp dụng **Bổ đề Urysohn trên không gian metric $\mathbb{R}^N$** cho cặp tập rời nhau $K_i$ và $V_i^c$, tồn tại hàm liên tục $g_i \in C_c(\mathbb{R}^N)$ thỏa mãn $0 \le g_i \le 1$, $g_i \equiv 1$ trên $K_i$, và $\text{supp}\, g_i \subset \overline{V_i}$. Khi đó:
> $$\|\chi_{A_i} - g_i\|_1 = \int_{\mathbb{R}^N} |\chi_{A_i} - g_i| d\mu = \int_{V_i \setminus K_i} |\chi_{A_i} - g_i| d\mu \le \mu(V_i \setminus K_i) < \frac{\varepsilon}{2m |c_i|}$$
> 
> Đặt $g = \sum_{i=1}^m c_i g_i$. Vì mỗi $g_i \in C_c(\mathbb{R}^N)$, ta có $g \in C_c(\mathbb{R}^N)$. Đánh giá chuẩn $L^1$:
> $$\|\varphi - g\|_1 \le \sum_{i=1}^m |c_i| \|\chi_{A_i} - g_i\|_1 < \sum_{i=1}^m |c_i| \frac{\varepsilon}{2m |c_i|} = \frac{\varepsilon}{2}$$
> 
> **Tổng hợp:** Theo bất đẳng thức tam giác:
> $$\|f - g\|_1 \le \|f - \varphi\|_1 + \|\varphi - g\|_1 < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$$
> Cách chứng minh này làm nổi bật cấu trúc topo giải tích: $C_c(\mathbb{R}^N)$ trù mật trong $\mathcal{S}_1(\mathbb{R}^N)$, và $\mathcal{S}_1(\mathbb{R}^N)$ trù mật trong $L^1(\mathbb{R}^N)$ theo chuẩn $\|\cdot\|_1$.

# 3. Định lý Denjoy-Stepanoff

> [!def] Định nghĩa: Điểm mật độ và Tính liên tục xấp xỉ (Approximate Continuity)
> Cho không gian $(\mathbb{R}^N, \mathfrak{A}, \mu)$ và một tập đo được $E \in \mathfrak{A}$.
> 
> 1. Điểm $x_0 \in \mathbb{R}^N$ được gọi là một **điểm mật độ** (*point of density*) của tập $E$, ký hiệu $d(E, x_0) = 1$, nếu:
>    $$d(E, x_0) = \lim_{r \to 0^+} \frac{\mu(E \cap B(x_0, r))}{\mu(B(x_0, r))} = 1$$
> 
> 2. Cho hàm số $f: D \to \mathbb{R}$ xác định trên một lân cận của $x_0$. Hàm số $f$ được gọi là **liên tục xấp xỉ** (*approximately continuous*) tại điểm $x_0$ nếu tồn tại một tập đo được $E \subset D$ nhận $x_0$ làm điểm mật độ ($d(E, x_0) = 1$) sao cho hàm thu hẹp $f|_E$ liên tục tại $x_0$, tức là:
>    $$\lim_{x \to x_0, \, x \in E} f(x) = f(x_0)$$
>    Hàm $f$ được gọi là liên tục xấp xỉ trên $D$ nếu nó liên tục xấp xỉ tại mọi điểm thuộc $D$.

> [!lem] (Bổ đề phủ Vitali dạng hữu hạn - Vitali Covering Lemma)
> Cho $\mathcal{F} = \{B_1, B_2, \dots, B_m\}$ là một họ hữu hạn các quả cầu mở trong $\mathbb{R}^N$. Khi đó, luôn tồn tại một họ con rời nhau đôi một $\mathcal{G} \subset \mathcal{F}$ sao cho:
> $$\bigcup_{B \in \mathcal{F}} B \subset \bigcup_{B \in \mathcal{G}} 5B$$
> trong đó $5B$ ký hiệu là quả cầu có cùng tâm với $B$ nhưng bán kính gấp 5 lần. Kéo theo đó:
> $$\mu\left( \bigcup_{B \in \mathcal{F}} B \right) \le 5^N \sum_{B \in \mathcal{G}} \mu(B)$$

> [!prf] 
> Ta xây dựng họ $\mathcal{G}$ bằng thuật toán tham lam (greedy algorithm):
> 1. Chọn $B_1^* \in \mathcal{F}$ là quả cầu có bán kính lớn nhất (hoặc một trong các quả cầu có bán kính lớn nhất). Đặt $\mathcal{G}_1 = \{B_1^*\}$.
> 2. Loại bỏ khỏi $\mathcal{F}$ quả cầu $B_1^*$ cùng tất cả các quả cầu trong $\mathcal{F}$ có giao khác rỗng với $B_1^*$.
> 3. Trong số các quả cầu còn lại, chọn tiếp quả cầu $B_2^*$ có bán kính lớn nhất, đặt $\mathcal{G}_2 = \{B_1^*, B_2^*\}$.
> 4. Lặp lại quá trình này cho đến khi tập hợp các quả cầu bị loại hết (quá trình dừng sau hữu hạn bước do $\mathcal{F}$ hữu hạn).
> 
> Đặt $\mathcal{G} = \{B_1^*, B_2^*, \dots, B_k^*\}$. Rõ ràng theo cách dựng, các quả cầu trong $\mathcal{G}$ rời nhau đôi một. 
> Xét quả cầu $B \in \mathcal{F}$ bất kỳ. Nếu $B \notin \mathcal{G}$, $B$ phải bị loại ở một bước $j$ nào đó do giao với một quả cầu $B_j^* \in \mathcal{G}$. Do $B_j^*$ được chọn có bán kính lớn nhất ở bước đó, bán kính của $B$ thỏa mãn $r(B) \le r(B_j^*)$. Vì $B \cap B_j^* \neq \emptyset$, theo bất đẳng thức tam giác, khoảng cách từ tâm của $B_j^*$ đến điểm xa nhất của $B$ không vượt quá $r(B_j^*) + 2r(B) \le 3r(B_j^*) < 5r(B_j^*)$.
> Suy ra $B \subset 5B_j^*$. Do đó $\bigcup_{B \in \mathcal{F}} B \subset \bigcup_{B \in \mathcal{G}} 5B$. 
> Lấy độ đo Lebesgue hai vế, do tính cộng tính trên họ rời nhau và tính co giãn thể tích $\mu(5B) = 5^N \mu(B)$, ta thu được bất đẳng thức chặn độ đo. $\checkmark$

> [!thm] Định lý Mật độ Lebesgue (Lebesgue Density Theorem)
> Cho $E \subset \mathbb{R}^N$ là một tập đo được Lebesgue. Khi đó, hầu khắp mọi điểm của $E$ đều là điểm mật độ của $E$, tức là:
> $$d(E, x) = \lim_{r \to 0^+} \frac{\mu(E \cap B(x, r))}{\mu(B(x, r))} = 1 \quad \text{cho hầu khắp mọi } x \in E$$
> Tương đương, đối với phần bù $E^c$, ta có $d(E, x) = 0$ cho hầu khắp mọi $x \in E^c$.

> [!prf]
> Do $\mathbb{R}^N = \bigcup_{k=1}^\infty B(0, k)$, ta chỉ cần chứng minh định lý đúng cho trường hợp tập $E$ bị chặn (nghĩa là $\mu(E) < \infty$), sau đó lấy hợp đếm được.
> 
> Ta cần chứng minh tập các điểm thuộc $E$ có mật độ dưới nhỏ hơn 1 có độ đo bằng $0$. Cụ thể, với mỗi hằng số $\alpha \in (0, 1)$, xét tập:
> $$E_\alpha = \left\{ x \in E : \liminf_{r \to 0^+} \frac{\mu(E \cap B(x, r))}{\mu(B(x, r))} < \alpha \right\}$$
> Ta sẽ chứng minh $\mu(E_\alpha) = 0$ với mọi $\alpha \in (0, 1)$.
> 
> **Bước 1: Thiết lập tập mở bao bọc qua tính chính quy**  
> Cho trước $\varepsilon > 0$ tùy ý. Theo tính chính quy ngoài của độ đo Lebesgue, tồn tại một tập mở $V \subset \mathbb{R}^N$ chứa $E$ ($E \subset V$) thỏa mãn:
> $$\mu(V \setminus E) < \varepsilon$$
> 
> **Bước 2: Phủ Vitali cho tập con compact**  
> Xét một tập compact bất kỳ $K \subset E_\alpha$. Với mỗi $x \in K$, do $x \in E_\alpha$ và $V$ là tập mở chứa $x$, tồn tại một quả cầu mở $B_x = B(x, r_x) \subset V$ với bán kính $r_x > 0$ đủ nhỏ sao cho:
> $$\frac{\mu(E \cap B_x)}{\mu(B_x)} < \alpha \iff \mu(B_x) - \mu(E \cap B_x) > (1 - \alpha)\mu(B_x)$$
> Do $\mu(B_x) - \mu(E \cap B_x) = \mu(B_x \setminus E)$, ta có:
> $$\mu(B_x) < \frac{1}{1 - \alpha} \mu(B_x \setminus E)$$
> 
> Họ các quả cầu $\{B_x\}_{x \in K}$ lập thành một phủ mở của tập compact $K$. Do đó, tồn tại một phủ con hữu hạn $\{B_1, B_2, \dots, B_m\}$ phủ $K$:
> $$K \subset \bigcup_{j=1}^m B_j$$
> 
> **Bước 3: Đánh giá độ đo và triệt tiêu sai số**  
> Áp dụng Bổ đề phủ Vitali cho họ hữu hạn $\{B_1, \dots, B_m\}$, tồn tại một họ con các quả cầu rời nhau đôi một $\{B_{j_1}, \dots, B_{j_k}\}$ sao cho $K \subset \bigcup_{i=1}^k 5B_{j_i}$.
> Lấy độ đo hai vế và sử dụng tính rời nhau:
> $$\mu(K) \le \sum_{i=1}^k \mu(5B_{j_i}) = 5^N \sum_{i=1}^k \mu(B_{j_i})$$
> Thay bất đẳng thức thu được ở Bước 2 cho từng quả cầu $B_{j_i}$:
> $$\mu(K) \le \frac{5^N}{1 - \alpha} \sum_{i=1}^k \mu(B_{j_i} \setminus E) = \frac{5^N}{1 - \alpha} \mu\left( \bigcup_{i=1}^k B_{j_i} \setminus E \right)$$
> Vì toàn bộ các quả cầu đều nằm trong tập mở $V$, ta có $\bigcup_{i=1}^k B_{j_i} \setminus E \subset V \setminus E$. Do đó:
> $$\mu(K) \le \frac{5^N}{1 - \alpha} \mu(V \setminus E) < \frac{5^N}{1 - \alpha} \varepsilon$$
> 
> Bất đẳng thức trên đúng với mọi $\varepsilon > 0$. Cho $\varepsilon \to 0^+$, ta suy ra $\mu(K) = 0$.
> Vì điều này đúng với mọi tập compact $K \subset E_\alpha$, theo tính chính quy trong của độ đo Lebesgue, ta suy ra $\mu(E_\alpha) = 0$.
> 
> **Kết luận:**  
> Tập hợp các điểm $x \in E$ mà tại đó $d(E, x) \neq 1$ chính là:
> $$\left\{ x \in E : \liminf_{r \to 0^+} \frac{\mu(E \cap B(x, r))}{\mu(B(x, r))} < 1 \right\} = \bigcup_{n=1}^\infty E_{1 - 1/n}$$
> Vì là hợp đếm được của các tập có độ đo $0$, tập hợp này có độ đo bằng $0$.
> 
> Kết quả cho phần bù $E^c$ suy ra trực tiếp bằng cách thay $E$ bởi $E^c$ do quan hệ bù:
> $$\frac{\mu(E \cap B(x, r))}{\mu(B(x, r))} = 1 - \frac{\mu(E^c \cap B(x, r))}{\mu(B(x, r))}$$
> Định lý được chứng minh hoàn tất. $\checkmark$

> [!thm] Định lý Denjoy-Stepanoff
> Cho hàm số $f: \mathbb{R}^N \to \mathbb{R}$. Hàm số $f$ là hàm đo được Lebesgue khi và chỉ khi $f$ liên tục xấp xỉ (*approximately continuous*) tại hầu khắp mọi điểm trên $\mathbb{R}^N$.

> [!obs] (Sơ đồ chứng minh Định lý Denjoy-Stepanoff)
> 
> **Chiều thuận ($f$ đo được $\implies f$ liên tục xấp xỉ a.e.):**
> * **Bước 1:** Áp dụng Định lý Lusin, xấp xỉ $f$ bằng một hàm liên tục $g$ trên một tập $E$ có phần bù độ đo nhỏ tùy ý.
> * **Bước 2:** Áp dụng **Định lý mật độ Lebesgue** cho tập $E$, chỉ ra rằng tại hầu hết các điểm của $E$ (các điểm mật độ), giới hạn thu hẹp của $f$ được thừa hưởng trực tiếp tính liên tục từ hàm $g$.
> 
> **Chiều đảo ($f$ liên tục xấp xỉ a.e. $\implies f$ đo được):** Mục tiêu là chứng minh tập mức $A = \{f > a\}$ đo được.
> * **Bước 1 (Xây dựng tập Borel từ mật độ ngoài):** Với mỗi số hữu tỉ $r > a$, xét tập $S_r = \{f > r\}$. Dựa vào tính tách được của không gian, ta biểu diễn tập các điểm mật độ ngoài $\Phi(S_r)$ bằng phép giao/hợp đếm được theo các bán kính hữu tỉ, qua đó chứng minh $\Phi(S_r)$ là tập Borel (đo được).
> * **Bước 2 (Phân rã tập hợp):** Chứng minh sự tương đương hình học $A \cap C = \bigcup_{r \in \mathbb{Q}, \, r > a} (\Phi(S_r) \cap C)$, trong đó $C$ là tập các điểm mà $f$ liên tục xấp xỉ.
> * **Bước 3 (Khép kín tính đo được):** Biểu diễn $A = (A \cap C) \cup (A \setminus C)$. Vì $A \setminus C$ là một tập null, ta suy ra $A$ là hợp của các tập đo được.

> [!prf] 
> 
> **Chiều thuận ($\implies$): Giả sử $f$ là hàm đo được.**
> 
> **Bước 1: Xấp xỉ bằng hàm liên tục thông qua Định lý Lusin**
> Cho trước một $\varepsilon > 0$ tùy ý. Vì $f$ là hàm đo được, theo Định lý Lusin, tồn tại một hàm số liên tục $g$ trên $\mathbb{R}^N$ và một tập đo được $E$ sao cho $f(x) = g(x)$ với mọi $x \in E$, và phần bù của tập này có độ đo rất nhỏ: $\mu(E^c) < \varepsilon$.
> 
> **Bước 2: Đánh giá giới hạn tại điểm mật độ**
> Áp dụng **Định lý mật độ Lebesgue** cho tập $E$, hầu khắp mọi điểm $x \in E$ đều là điểm mật độ của chính nó, tức là $d(E, x) = 1$. 
> Gọi $x_0 \in E$ là một điểm mật độ như vậy. Vì $g$ liên tục tại $x_0$ theo nghĩa thông thường, và $f \equiv g$ trên $E$, ta thu được giới hạn thu hẹp:
> $$\lim_{x \to x_0, \, x \in E} f(x) = \lim_{x \to x_0, \, x \in E} g(x) = g(x_0) = f(x_0)$$
> Do $d(E, x_0) = 1$, điều này chứng tỏ $f$ liên tục xấp xỉ tại $x_0$.
> Tập các điểm mà $f$ không liên tục xấp xỉ sẽ bị chứa trong tập $E^c$ hợp với một tập null. Độ đo của tập ngoại lệ này nhỏ hơn $\varepsilon$. Vì $\varepsilon$ có thể chọn nhỏ tùy ý, tập các điểm không liên tục xấp xỉ bắt buộc phải có độ đo bằng $0$. $\checkmark$
> 
> **Chiều đảo ($\impliedby$): Giả sử $f$ liên tục xấp xỉ hầu khắp nơi.**
> Ta cần chứng minh mọi tập mức $A = \{x \in \mathbb{R}^N : f(x) > a\}$ đều đo được với mọi số thực $a$. 
> Gọi $C$ là tập hợp tất cả các điểm mà tại đó $f$ liên tục xấp xỉ. Theo giả thiết, $\mu(C^c) = 0$.
> 
> **Bước 1: Cấu trúc tập điểm mật độ ngoài (Outer density points)**
> Với mỗi số hữu tỉ $r \in \mathbb{Q}$, ta đặt tập mức trung gian $S_r = \{x \in \mathbb{R}^N : f(x) > r\}$ (ta chưa biết tập này có đo được hay không). Ta định nghĩa hàm mật độ ngoài của $S_r$ trên quả cầu tâm $x$, bán kính $h > 0$:
> $$D_h(x) = \frac{\mu^*(S_r \cap B(x, h))}{\mu(B(x, h))}$$
> Tập hợp các điểm có mật độ ngoài của $S_r$ bằng 1 được biểu diễn bởi:
> $$\Phi(S_r) = \left\{ x \in \mathbb{R}^N : \lim_{h \to 0^+} D_h(x) = 1 \right\}$$
> Nhờ tính tách được của $\mathbb{R}^N$, thay vì cho $h \to 0^+$ trên tập số thực, ta chỉ cần xét các bán kính hữu tỉ $q \in \mathbb{Q}^+$. Tập $\Phi(S_r)$ được viết lại dưới dạng giao/hợp đếm được:
> $$\Phi(S_r) = \bigcap_{k=1}^\infty \bigcup_{m=1}^\infty \bigcap_{q \in \mathbb{Q} \cap (0, 1/m)} \left\{ x \in \mathbb{R}^N : D_q(x) > 1 - \frac{1}{k} \right\}$$
> Hàm số $x \mapsto \mu^*(S_r \cap B(x, q))$ là hàm liên tục theo $x$, nên hàm $D_q(x)$ là hàm liên tục. Do đó, các tập hợp $\{x : D_q(x) > 1 - 1/k\}$ là các tập mở. Biểu diễn trên khẳng định $\Phi(S_r)$ là một **tập đo được Borel** (thuộc lớp $G_{\delta\sigma\delta}$).
> 
> **Bước 2: Phân rã tập mức $A$ bằng các tập $\Phi(S_r)$**
> Ta chứng minh hệ thức tập hợp: $A \cap C = \bigcup_{r \in \mathbb{Q}, \, r > a} (\Phi(S_r) \cap C)$
> 
> *   *Chiều thuận ($\subset$):* Lấy $x \in A \cap C$. Khi đó $f(x) > a$ và $f$ liên tục xấp xỉ tại $x$. Do tính trù mật của $\mathbb{Q}$, tồn tại $r \in \mathbb{Q}$ sao cho $f(x) > r > a$. Vì $f$ liên tục xấp xỉ tại $x$, tồn tại tập $E_x$ với $d(E_x, x) = 1$ sao cho $\lim_{t \to x, t \in E_x} f(t) = f(x) > r$. Do đó, tồn tại một bán kính $\delta > 0$ sao cho với mọi $t \in E_x \cap B(x, \delta)$, ta đều có $f(t) > r$, tức là $t \in S_r$. Suy ra $E_x \cap B(x, h) \subset S_r \cap B(x, h)$ với mọi $h < \delta$. Vì $E_x$ có mật độ $1$ tại $x$, tập $S_r$ cũng bắt buộc phải có mật độ ngoài bằng $1$ tại $x$. Vậy $x \in \Phi(S_r)$.
> *   *Chiều đảo ($\supset$):* Lấy $x \in \Phi(S_r) \cap C$ (với $r > a$). Ta cần chứng minh $f(x) > a$. Vì $x \in C$, $f$ liên tục xấp xỉ tại $x$, nên có tập $E_x$ với mật độ $1$ tại $x$ mà $f(t) \to f(x)$ trên $E_x$. Giả sử phản chứng $f(x) < r$. Khi đó với $t \in E_x$ đủ gần $x$, ta phải có $f(t) < r$, nghĩa là $t \notin S_r$. Điều này dẫn đến phần giao của $E_x$ và $S_r$ ở gần $x$ là rỗng. Tuy nhiên, giả thiết $x \in \Phi(S_r)$ (mật độ ngoài của $S_r$ bằng $1$) và mật độ của $E_x$ bằng $1$ khiến hai tập này không thể rời nhau trong các quả cầu lân cận (tổng mật độ lớn hơn $1$). Mâu thuẫn này chứng tỏ $f(x) \ge r > a$, tức là $x \in A$.
> 
> **Bước 3: Khép kín tính đo được**
> Từ hệ thức ở Bước 2, ta tách $A$ thành hai phần:
> $$A = (A \cap C) \cup (A \setminus C) = \left[ \bigcup_{r \in \mathbb{Q}, \, r > a} (\Phi(S_r) \cap C) \right] \cup (A \setminus C)$$
> * Vì $\Phi(S_r)$ là tập Borel (đo được) và $C$ đo được, giao của chúng đo được.
> * Hợp đếm được theo $r \in \mathbb{Q}$ của các tập đo được là một tập đo được.
> * Tập $A \setminus C \subset C^c$, mà $\mu(C^c) = 0$, nên $A \setminus C$ là tập null, do đó cũng đo được theo tính đầy đủ của độ đo Lebesgue.
> 
> Tổng hợp lại, $A$ là hợp của các tập đo được nên $A$ là tập đo được. Hàm $f$ là hàm đo được Lebesgue. $\checkmark$

> [!rem] Phiên bản khác của Định lý Lusin
> 
> Định lý Lusin đã chứng minh ở trên (phiên bản hàm mở rộng toàn cục $f_\varepsilon \in C_c(\mathbb{R}^N)$) còn được viết ở dạng topo thường gặp:
> 
> **Mệnh đề:** Nếu $f: D \to \mathbb{R}$ đo được trên tập $D$ có $\mu(D) < \infty$, thì với mọi $\varepsilon > 0$, tồn tại tập đóng $F \subset D$ với $\mu(D \setminus F) < \varepsilon$ sao cho hàm thu hẹp $f|_F$ liên tục. 
> 
> **Áp dụng phiên bản toàn cục:** Xem $f$ triệt tiêu ngoài $D$. Khi đó tồn tại $f_\varepsilon \in C_c(\mathbb{R}^N)$ sao cho $\mu(\{x \in D : f_\varepsilon(x) \neq f(x)\}) < \frac{\varepsilon}{2}$. Đặt $E = \{x \in D : f_\varepsilon(x) = f(x)\}$, ta có $\mu(D \setminus E) < \frac{\varepsilon}{2}$.
> 
>**Trích xuất tập đóng qua tính chính quy:** Theo tính chính quy trong của độ đo Lebesgue, luôn tồn tại một tập đóng (thậm chí compact) $F \subset E$ sao cho $\mu(E \setminus F) < \frac{\varepsilon}{2}$. Khi đó:
>   $$\mu(D \setminus F) \le \mu(D \setminus E) + \mu(E \setminus F) < \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon$$
> 
> **Kết luận về tính liên tục:** Vì $F \subset E$, ta có $f(x) = f_\varepsilon(x)$ với mọi $x \in F$. Do $f_\varepsilon$ liên tục trên toàn bộ không gian $\mathbb{R}^N$, hàm thu hẹp $f|_F = f_\varepsilon|_F$ hiển nhiên liên tục trên $F$ theo topo cảm sinh.
> 
> *Chiều ngược lại (từ phiên bản topo suy ra phiên bản toàn cục)* được bảo đảm nhờ **Định lý Mở rộng Tietze**: nếu có $f|_F$ liên tục trên tập đóng $F \subset \mathbb{R}^N$, ta luôn mở rộng được $f|_F$ thành một hàm liên tục $g$ trên toàn không gian $\mathbb{R}^N$ bảo toàn cận supremum, sau đó chặt cụt bằng một hàm lân cận compact mở (Bổ đề Urysohn) để đưa giá về compact.

> [!obs] Quan sát: Ba nguyên lý Littlewood và hệ thống định lý xấp xỉ
> 
> Giả sử không gian nền là $(\mathbb{R}^N, \mathcal{A}, \mu)$. Ba nguyên lý trực giác của J. E. Littlewood được cụ thể hóa bằng các kết quả giải tích sau:
> 
> **"1. Mọi tập đo được gần như là hợp hữu hạn các khoảng":**
> Với mọi $A \in \mathcal{A}$ có $\mu(A) < \infty$ và $\eta > 0$, tồn tại tập compact $K$ và tập mở $V$ sao cho $K \subset A \subset V$ và $\mu(V \setminus K) < \eta$.
> 
> Vì mọi tập mở $V \subset \mathbb{R}^N$ là hợp đếm được của các khối hộp mở rời nhau gần khắp nơi, tồn tại một hợp hữu hạn các khối hộp $U = \bigcup_{j=1}^m I_j$ sao cho $\mu(A \mathbin{\Delta} U) < \eta$.
> 
> **2. "Mọi hàm đo được gần như là hàm liên tục":**
>  **Dạng toàn cục (Định lý Lusin):** 
> Nếu $f: D \to \mathbb{R}$ đo được trên tập $D$ có $\mu(D) < \infty$, thì với mọi $\varepsilon > 0$, tồn tại tập đóng $F \subset D$ với $\mu(D \setminus F) < \varepsilon$ sao cho hàm thu hẹp $f|_F$ liên tục. 
> 
> **Dạng vi mô (Định lý Denjoy-Stepanoff):** 
> $f$ là hàm đo được khi và chỉ khi $f$ liên tục xấp xỉ tại hầu khắp nơi trên miền xác định: Với hầu hết mọi điểm $x$, tồn tại một tập đo được $E_x$ nhận $x$ làm điểm mật độ ($d(E_x, x) = 1$) sao cho:
> $$\lim_{t \to x, \, t \in E_x} f(t) = f(x)$$
> 
> **Dạng chuẩn tích phân (Tính trù mật trong $L^1$):** Kết hợp cấu trúc xấp xỉ hàm đơn giản $s = \sum_{i=1}^m c_i \chi_{A_i}$ từ Prob 9.19 và việc làm trơn hàm chỉ thị bằng Định lý Urysohn/Lusin, không gian $C_c(\mathbb{R}^N)$ trù mật trong $L^1(\mathbb{R}^N)$:
>      $$\forall f \in L^1(\mathbb{R}^N), \, \forall \varepsilon > 0, \, \exists g \in C_c(\mathbb{R}^N) : \|f - g\|_1 = \int_{\mathbb{R}^N} |f - g| d\mu < \varepsilon$$
> 
> **3. "Mọi dãy hàm hội tụ gần như là hội tụ đều":**
> **Định lý Egorov:** Cho dãy hàm đo được $\{f_n\}$ thỏa mãn $f_n \to f$ a.e. trên tập $D$ có $\mu(D) < \infty$. Khi đó với mọi $\varepsilon > 0$, tồn tại tập đo được $E \subset D$ sao cho $\mu(D \setminus E) < \varepsilon$ và $f_n \to f$ đều trên $E$.