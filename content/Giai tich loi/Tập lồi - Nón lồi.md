
# Tập Affine và Không gian con Chỉ phương

> [!def] (Tập affine)
> Cho X là một không gian vectơ, ta ký hiệu $L(x,y), [x,y], (x,y), [x,y)$ lần lượt là đường thẳng đi qua x, y, đoạn thẳng, khoảng mở và nửa khoảng nối hai điểm x và y. Tức là:
> $$
> \begin{align}
> L(x,y) &=  {λx+(1−λ)y \;|\; λ ∈ R}, \\
> [x, y] &=  {λx +(1−λ)y \;|\; λ ∈ [0,1]}, \\
> (x, y) &=  {λx+(1−λ)y \;|\; λ ∈ (0,1)}, \\
> [x, y) &=  {λx+(1−λ)y \;|\; λ ∈ (0,1]}.
> \end{align}
> $$
Một tập $M \subset X$ được gọi là đa tạp affine, hay đơn giản là tập affine, nếu với mọi cặp điểm x,y ∈ M ta có $L(x,y) \subset M$, nghĩa là nếu cứ hai điểm thì mọi đường thẳng qua hai điểm cũng nằm trong tập.

> [!def] (Không gian con chỉ phương và Siêu phẳng)
> a)
> Cho $M \subset \mathbb{R}^n$ là một tập affine khác rỗng. Khi đó tồn tại duy nhất một không gian con vectơ $L \subset \mathbb{R}^n$ và một điểm $a \in M$ sao cho:
> $$M = a + L = \{a + v \mid v \in L\}$$
> Không gian con vectơ $L$ đó được gọi là **không gian con chỉ phương** của tập affine $M$.
> 
> Tương đương, $L$ được xác định bởi hiệu của hai điểm bất kỳ thuộc $M$:
> $$L = M - M = \{x - y \mid x, y \in M\}$$
> 
> b)
> Một tập con $H \subset \mathbb{R}^n$ được gọi là một **siêu phẳng** nếu nó là một tập affine có số chiều bằng $n - 1$ (tức là có đối chiều bằng $1$).
> 
> Tương đương, $H$ là tập nghiệm của một phương trình tuyến tính không tầm thường:
> $$H = \{x \in \mathbb{R}^n \mid \langle c, x \rangle = \alpha\}$$
> trong đó $c \in \mathbb{R}^n \setminus \{0\}$ là vectơ pháp tuyến và $\alpha \in \mathbb{R}$ là một hằng số.

> [!prp] (Tính chất Tập Affine)
> a) Giao của một họ bất kỳ các đa tạp affine là một đa tạp affine
> 
> b) Đặt $\text{Aff}(A)$ (gọi là bao affine) là giao của tất cả các đa tạp affine chứa $A$: 
> $$
> \text{Aff}(A) := \bigcap_{\substack{M \supseteq A \\ M \text{ là đa tạp affine}}} M
> $$ 
> khi đó $\text{Aff}(A) = S$, với $S = \left\{ \sum_{i=1}^m \lambda_i a_i\;\middle\vert{}\; m \ge 1, a_i \in A, \sum_{i=1}^m \lambda_i = 1 \right\}$
> 
> c) $A$ là đa tạp affine $\iff A = \text{Aff}(A)$
> 
> d) Cho $M \neq \emptyset \subset X$. Khi đó, $M$ là một đa tạp affine khi và chỉ khi với mọi $m \in M$, tập $M - m$ là một không gian con của $X$ (tức $M = m + V$ với $V \le X$). Hơn nữa, không gian con $V = M - m = M - M$ là **duy nhất** và được gọi là **không gian con chỉ phương** của $M$. Ta định nghĩa:
> $$\dim M := \dim V, \quad \text{codim} M := \text{codim} V$$
> Khi $\text{codim} M = 1$, $M$ được gọi là một siêu phẳng.
> 
> e)  Bây giờ nếu Y cũng là một không gian vectơ, ta ký hiệu $L(X,Y)$ là không gian các ánh xạ tuyến tính từ $X$ vào $Y$. Đặc biệt nếu Y = $\mathbb{R}$, ta đặt $X^\# := L(X,R)$, là không gian các phiếm hàm tuyến tính trên X. Ta có:
> 
>  $$
>  M \subset X \text{ là siêu phẳng} \iff \exists f \in X^\# \setminus \{0\}, \;\alpha \in \mathbb{R} \text{ sao cho } M = f^{-1}(\alpha) = \{x \in X \mid f(x) = \alpha\}
> $$
> 
> f) Nếu $\text{codim} M = k \in \mathbb{N}$ thì tồn tại các siêu phẳng $M_1, \dots, M_k$ sao cho $M = \bigcap_{i=1}^k M_i$. Hệ quả (đối với không gian $\mathbb{R}^n$): Một tập con khác rỗng $S \subset \mathbb{R}^n$ là một đa tạp affine có đối chiều $k$ khi và chỉ khi tồn tại một ma trận $A \in \mathbb{R}^{k \times n}$ với $\text{rank}(A) = k$ và một vectơ $b \in \mathbb{R}^k$ sao cho $S = \{x \in \mathbb{R}^n \mid Ax = b\}$.

> [!prf]
> a)
> Giả sử $\{M_i\}_{i \in I}$ là một họ các đa tạp affine bất kỳ trong không gian vectơ $X$. Đặt $M = \bigcap_{i \in I} M_i$.
> 
> Nếu $M = \emptyset$, theo quy ước tập rỗng là một đa tạp affine. 
> 
> Nếu $M \neq \emptyset$, lấy hai điểm tùy ý $x, y \in M$ và số vô hướng bất kỳ $\lambda \in \mathbb{R}$. Với mọi $i \in I$, vì $x, y \in M$ nên $x, y \in M_i$: 
> $$
> \lambda x + (1 - \lambda)y \in M_i, \quad \forall i \in I
> $$
> Từ đó suy ra $\lambda x + (1 - \lambda)y \in \bigcap_{i \in I} M_i = M$ nên $M$ là một đa tạp affine.
> 
> b)
> **Bước 1: Chứng minh $S \subseteq \text{Aff}(A)$** 
> Lấy $M$ là một tập affine bất kỳ, ta sẽ chỉ ra $S \subseteq M$. Ta sẽ đi chứng minh bổ đề: Nếu $M$ là tập affine thì với mọi $m \ge 1$, $x_1, \dots, x_m \in M$ và các số $\lambda_1, \dots, \lambda_m \in \mathbb{R}$ thỏa mãn $\sum_{i=1}^m \lambda_i = 1$, ta luôn có: 
> $$
> \sum_{i=1}^m \lambda_i x_i \in M
> $$
> - Với $m = 1$: $\lambda_1 = 1$, hiển nhiên $1 \cdot x_1 = x_1 \in M$.
> 
> - Với $m = 2$: $\lambda_1 + \lambda_2 = 1 \implies \lambda_2 = 1 - \lambda_1$. Biểu thức có dạng $\lambda_1 x_1 + (1 - \lambda_1) x_2$. Theo đúng định nghĩa tập affine, đường thẳng nối hai điểm thuộc $M$ phải nằm trong $M$, nên phần tử này thuộc $M$.
> Giả sử mệnh đề đúng cho $m - 1$ điểm ($m \ge 3$). Xét tổ hợp của $m$ điểm: 
> $$
> x = \sum_{i=1}^m \lambda_i x_i \quad \text{với } \sum_{i=1}^m \lambda_i = 1
> $$
> Vì $m \ge 3$ và $\sum_{i=1}^m \lambda_i = 1$, các hệ số không thể đồng thời bằng $1$. Ta luôn chọn được một hệ số khác $1$, không mất tính tổng quát giả sử $\lambda_m \neq 1$. Khi đó $1 - \lambda_m \neq 0$, ta nhóm lại: 
> $$
> x = (1 - \lambda_m) \underbrace{\left( \sum_{i=1}^{m-1} \frac{\lambda_i}{1 - \lambda_m} x_i \right)}_{y} + \lambda_m x_m
> $$
> Tổng các hệ số bên trong ngoặc là: 
> $$
> \sum_{i=1}^{m-1} \frac{\lambda_i}{1 - \lambda_m} = \frac{1}{1 - \lambda_m} \sum_{i=1}^{m-1} \lambda_i = \frac{1 - \lambda_m}{1 - \lambda_m} = 1
> $$
> Theo giả thiết quy nạp, điểm $y = \sum_{i=1}^{m-1} \frac{\lambda_i}{1 - \lambda_m} x_i \in M$. Khi đó $x = (1 - \lambda_m)y + \lambda_m x_m$ là tổ hợp affine của 2 điểm $y, x_m \in M$. Theo trường hợp $m = 2$, ta có $x \in M$. Vậy bổ đề đã được chứng minh.
> 
> Áp dụng bổ đề: Vì $A \subseteq M$, mọi phần tử $a_i \in A$ đều thuộc $M$. Do đó mọi tổ hợp dạng $\sum_{i=1}^m \lambda_i a_i \in M$, tức $S \subseteq M$.
>
> Lấy giao trên mọi tập affine $M \supseteq A$, ta được: 
> $$
> S \subseteq \bigcap_{\substack{M \supseteq A \\ M \text{ affine}}} M = \text{Aff}(A)
> $$
> **Bước 2: Chứng minh $\text{Aff}(A) \subseteq S$**
> Ta sẽ chỉ ra $S$ là một tập affine chứa $A$. Ta nhận thấy với mỗi $a \in A$, ta chọn $m = 1, a_1 = a, \lambda_1 = 1$. Khi đó $a = 1 \cdot a \in S$. Do đó $A \subseteq S$.
> 
> Ta sẽ đi chứng minh $S$ là tập affine. Lấy hai điểm tùy ý $u, v \in S$ và số vô hướng bất kỳ $\alpha \in \mathbb{R}$. Cần chứng minh $\alpha u + (1 - \alpha) v \in S$.
> Vì $u \in S$, tồn tại $p \in \mathbb{N}^*$, các điểm $x_1, \dots, x_p \in A$ và các số $\beta_1, \dots, \beta_p$ sao cho: 
> $$
> u = \sum_{i=1}^p \beta_i x_i \quad \text{với } \sum_{i=1}^p \beta_i = 1
> $$
> Vì $v \in S$, tồn tại $q \in \mathbb{N}^*$, các điểm $y_1, \dots, y_q \in A$ và các số $\gamma_1, \dots, \gamma_q$ sao cho: 
> $$
> v = \sum_{j=1}^q \gamma_j y_j \quad \text{với } \sum_{j=1}^q \gamma_j = 1
> $$
> Xét điểm: 
> $$
> \alpha u + (1 - \alpha) v = \sum_{i=1}^p (\alpha \beta_i) x_i + \sum_{j=1}^q \big((1 - \alpha)\gamma_j\big) y_j
> $$
> Biểu thức này là một tổ hợp hữu hạn gồm $p + q$ phần tử thuộc $A$. Tổng tất cả các hệ số là:
> $$
> \sum_{i=1}^p \alpha \beta_i + \sum_{j=1}^q (1 - \alpha)\gamma_j = \alpha \underbrace{\left(\sum_{i=1}^p \beta_i\right)}_{=1} + (1 - \alpha)\underbrace{\left(\sum_{j=1}^q \gamma_j\right)}_{=1} = \alpha + (1 - \alpha) = 1
> $$
> Vậy $\alpha u + (1 - \alpha) v$ thỏa mãn đầy đủ tiêu chuẩn của tập $S \implies \alpha u + (1 - \alpha) v \in S$. Suy ra $S$ là một tập affine.
> Vì $S$ là một tập affine chứa $A$, nên $S$ là một trong các tập tham gia vào phép giao định nghĩa $\text{Aff}(A)$:
> $$
> \text{Aff}(A) = \bigcap_{\substack{M \supseteq A \\ M \text{ affine}}} M \subseteq S
> $$
> **Kết luận**: Từ hai chiều bao hàm $S \subseteq \text{Aff}(A)$ và $\text{Aff}(A) \subseteq S$, ta kết luận $\text{Aff}(A) = S$.
> 
> c)
> **Chiều $(\implies)$:** Nếu $A$ là một đa tạp affine, thì $A$ là một phần tử trong họ các đa tạp affine chứa chính nó. Do $\text{Aff}(A)$ là giao của tất cả các đa tạp affine chứa $A$, ta có $\text{Aff}(A) \subseteq A$. Mặt khác hiển nhiên $A \subseteq \text{Aff}(A)$, do đó $A = \text{Aff}(A)$.
> 
> **Chiều $(\impliedby)$:** Vì $\text{Aff}(A)$ luôn là một đa tạp affine (theo tính chất a), nếu $A = \text{Aff}(A)$ thì $A$ hiển nhiên là đa tạp affine.
> 
> d)
> Cố định một điểm $m_0 \in M$ bất kỳ. Đặt $V = M - m_0 = \{x - m_0 \mid x \in M\}$
> **Chiều $(\implies)$:** Giả sử $M$ là đa tạp affine. Ta chứng minh $V$ là không gian con của $X$:
> - **Chứa 0:** $0 = m_{0} - m_{0} \in V$.
> - **Đóng kín với phép nhân vô hướng:** Lấy $v \in V \implies v = x - m_0$ với $x \in M$. Với mọi $k \in \mathbb{R}$: 
> $$
> k v = k(x - m_0) = \big(k x + (1 - k)m_0\big) - m_0
> $$
> Vì $M$ affine nên $k x + (1 - k)m_0 \in M$. Do đó $k v \in M - m_0 = V$. 
> - **Đóng kín với phép cộng:** Lấy $u, v \in V \implies u = x - m_0, v = y - m_0$ ($x, y \in M$). Xét: 
> $$
> u + v = (x - m_0) + (y - m_0) = 2 \left(\frac{1}{2} x + \frac{1}{2} y\right) - 2 m_0
> $$
> Vì $\frac{1}{2} x + \frac{1}{2} y \in M$ (do $M$ affine), nên $w = \frac{1}{2} x + \frac{1}{2} y - m_0 \in V$. Áp dụng tính chất đóng kín với phép nhân vô hướng vừa chứng minh ở trên: $u + v = 2w \in V$.
> 
> Suy ra $V \le X$.
>
> **Tính duy nhất của không gian con chỉ phương $V$:**
> Giả sử tồn tại một không gian con $V'$ và điểm $m_0' \in M$ sao cho $M = m_0' + V'$. Ta chứng minh cả $V$ và $V'$ đều bằng tập hiệu $M - M = \{x - y \mid x, y \in M\}$:
> - Với mọi $v \in V$, vì $m_0 + v \in M$ và $m_0 \in M$ nên $v = (m_0 + v) - m_0 \in M - M$. Do đó $V \subseteq M - M$.
> - Ngược lại, với mọi $x, y \in M$, tồn tại $v_1, v_2 \in V$ sao cho $x = m_0 + v_1$ và $y = m_0 + v_2$. Khi đó $x - y = v_1 - v_2 \in V$ (do $V$ là không gian con nên đóng với phép trừ). Do đó $M - M \subseteq V$.
>
> Suy ra $V = M - M$. Chứng minh tương tự với biểu diễn $M = m_0' + V'$, ta cũng thu được $V' = M - M$. Vậy $V = V' = M - M$, chứng tỏ không gian con $V$ được xác định duy nhất độc lập với điểm mốc được chọn.
> 
> **Chiều $(\impliedby)$:** Giả sử $M = m_0 + V$ với $V \le X$.
> Lấy hai điểm $x, y \in M$ và $\lambda \in \mathbb{R}$. Khi đó $x = m_0 + v_1, y = m_0 + v_2$ với $v_1, v_2 \in V$.
> $$
> \lambda x + (1 - \lambda)y = \lambda (m_0 + v_1) + (1 - \lambda)(m_0 + v_2) = m_0 + \underbrace{\big(\lambda v_1 + (1 - \lambda)v_2\big)}_{\in V \text{ (vì } V \text{ là KG con)}} \in m_0 + V = M
> $$
> **Kết luận:** Vậy $M$ là đa tạp affine.
> 
> e)
> **Chiều $(\implies)$:** Giả sử $M$ là siêu phẳng, ta cần tìm $f \in X ^{\#} \setminus \{ 0 \}$ và $\alpha \in \mathbb{R}$ sao cho $M = f^{-1}(\alpha)$.
> 
> Vì $M$ là siêu phẳng, theo định nghĩa, $M$ là một đa tạp affine có đối chiều bằng $1$. Tức là $M = m_0 + V$ với $m_0 \in M$, $V$ là một không gian con của $X$ và $\text{codim} V = \dim(X/V) = 1$.
> 
> Vì $\dim(X/V) = 1$, không gian thương $X/V$ sinh bởi một vec-tơ cơ sở duy nhất. Chọn một vec-tơ $e \in X \setminus V$. Khi đó lớp tương đương $\bar{e} = e + V$ là một cơ sở của $X/V$. Điều này có nghĩa là mọi vec-tơ $x \in X$ đều có thể được phân tích một cách duy nhất dưới dạng: 
> $$
> x = v + c e \quad \text{với } v \in V \text{ và } c \in \mathbb{R}
> $$
> Tức là không gian $X$ được phân tích thành tổng trực tiếp:
> $$
> X = V \oplus \text{span}(e)
> $$
> Xét ánh xạ $f: X \to \mathbb{R}$ xác định bởi $f(x) = c$, với $c$ là hệ số duy nhất trong phân tích trên.
> - **$f$ là tuyến tính:** Lấy $x_1 = v_1 + c_1 e$ và $x_2 = v_2 + c_2 e$, với mọi $\lambda \in \mathbb{R}$:
> $$
> \lambda x_1 + x_2 = (\lambda v_1 + v_2) + (\lambda c_1 + c_2)e
> $$
> Suy ra $f(\lambda x_1 + x_2) = \lambda c_1 + c_2 = \lambda f(x_1) + f(x_2)$. Do đó $f \in X^\#$.
> - **$f \neq 0$:** Ta có $f(e) = 1 \neq 0$.
> - **Hạt nhân của $f$:** $x \in \ker f \iff f(x) = 0 \iff c = 0 \iff x = v \in V$. Do đó $\ker f = V$.
> 
> Bây giờ ta xác định hằng số $\alpha$. Đặt $\alpha = f(m_0)$. Với mọi $x \in M$, do $M = m_0 + V$, ta có $x = m_0 + v$ với $v \in V = \ker f$. Đánh giá giá trị của $f(x)$: 
> $$
> f(x) = f(m_0 + v) = f(m_0) + f(v) = \alpha + 0 = \alpha 
> $$
> Suy ra $M \subseteq f^{-1}(\alpha)$.
> Ngược lại, lấy bất kỳ $x \in f^{-1}(\alpha)$, ta có $f(x) = \alpha$. Khi đó:
> $$
> f(x - m_0) = f(x) - f(m_0) = \alpha - \alpha = 0
> $$
> Điều này dẫn đến $x - m_0 \in \ker f = V$. Do đó $x = m_0 + (x - m_0) \in m_0 + V = M$.  
> Suy ra $f^{-1}(\alpha) \subseteq M$.  
> 
> **Kết luận:** $M = f^{-1}(\alpha)$.  
> 
> **Chiều ($\impliedby$):** Giả sử tồn tại $f \in X^\# \setminus \{0\}$ và $\alpha \in \mathbb{R}$ sao cho $M = \{x \in X \mid f(x) = \alpha\}$. Ta cần chứng minh $M$ là một siêu phẳng.  
> 
> Vì $f \neq 0$, tồn tại ít nhất một vec-tơ $y \in X$ sao cho $f(y) \neq 0$. Chọn vec-tơ $m_0 = \frac{\alpha}{f(y)} y$. Áp dụng tính tuyến tính của $f$, ta có:  
> 
> $$  
> f(m_0) = f\left(\frac{\alpha}{f(y)} y\right) = \frac{\alpha}{f(y)} f(y) = \alpha  
> $$  
> Như vậy $m_0 \in M$, chứng tỏ tập $M$ không rỗng.  
> 
> Với mọi $x \in X$, ta có chuỗi biến đổi tương đương sau:  
> 
> $$  
> x \in M \iff f(x) = \alpha \iff f(x) - f(m_0) = 0 \iff f(x - m_0) = 0 \iff x - m_0 \in \ker f  
> $$  
> Từ đó suy ra $x \in m_0 + \ker f$. Vậy $M$ thực chất là một đa tạp affine có dạng $M = m_0 + V$ với không gian con $V = \ker f$.  
> 
> Để chứng minh $M$ là siêu phẳng, ta chỉ cần chỉ ra đối chiều của $V$ bằng $1$, tức là $\dim(X/\ker f) = 1$.  
> 
> Theo Định lý đẳng cấu thứ nhất (First Isomorphism Theorem) đối với không gian vector:  
> $$  
> X / \ker f \cong \text{Im} f  
> $$  
> Vì $f: X \to \mathbb{R}$ là một phiếm hàm tuyến tính khác $0$, ảnh của nó ${} \text{Im} f {}$ phải là một không gian con khác $\{0\}$ của $\mathbb{R}$. Không gian $\mathbb{R}$ chỉ có đúng hai không gian con là $\{0\}$ và chính nó. Do đó:  
> $$  
> \text{Im} f = \mathbb{R}  
> $$  
> Suy ra $\dim(X / \ker f) = \dim(\mathbb{R}) = 1$. Vậy ${} \text{codim} V = 1 {}$, chứng minh hoàn tất $M$ là một siêu phẳng.  
> 
> f) 
> Giả sử $M$ là một đa tạp affine có đối chiều bằng $k$. Theo định nghĩa, ta có thể viết $M = m_0 + V$, trong đó $m_0 \in M$ và $V$ là không gian con chỉ phương của $M$ thỏa mãn $\text{codim} V = \dim(X/V) = k$.  
> 
> **Bước 1: Xây dựng các phiếm hàm tuyến tính trên $X$**  
> Vì không gian thương $X/V$ có số chiều bằng $k$, ta có thể chọn một cơ sở cho không gian đối ngẫu $(X/V)^\#$ gồm $k$ phiếm hàm tuyến tính độc lập tuyến tính, ký hiệu là $\{\bar{f}_1, \bar{f}_2, \dots, \bar{f}_k\}$.  
> 
> Gọi $\pi: X \to X/V$ là phép chiếu chính tắc xác định bởi $\pi(x) = x + V$. Phép chiếu này là một ánh xạ tuyến tính.  
> Với mỗi $i \in \{1, \dots, k\}$, ta định nghĩa ánh xạ $f_i: X \to \mathbb{R}$ như sau:  
> $$  
> f_i = \bar{f}_i \circ \pi \implies f_i(x) = \bar{f}_i(x + V)  
> $$  
> Vì $\bar{f}_i$ và $\pi$ đều tuyến tính, các $f_i$ là các phiếm hàm tuyến tính trên $X$ ($f_i \in X^\#$). Hơn nữa, vì các $\bar{f}_i$ độc lập tuyến tính và $\pi$ toàn ánh, nên các $f_i$ cũng độc lập tuyến tính và khác không ($f_i \neq 0$).  
> 
> **Bước 2: Biểu diễn $V$ qua giao các hạt nhân**  
> Một vectơ $x$ thuộc $V$ khi và chỉ khi $\pi(x) = 0_{X/V}$.  
> Điều này tương đương với việc mọi phiếm hàm trong cơ sở của $(X/V)^\#$ đều triệt tiêu tại $\pi(x)$:  
> $$  
> x \in V \iff \bar{f}_i(\pi(x)) = 0 \quad (\forall i = 1, \dots, k)  
> $$  
> $$  
> x \in V \iff f_i(x) = 0 \quad (\forall i = 1, \dots, k)  
> $$  
> Điều này chứng tỏ $V$ chính là giao của các hạt nhân của $f_i$:  
> $$  
> V = \bigcap_{i=1}^k \ker f_i  
> $$  
> 
> **Bước 3: Dịch chuyển về điểm mốc $m_0$ để tạo siêu phẳng**  
> Với mỗi $i \in \{1, \dots, k\}$, đặt hằng số $\alpha_i = f_i(m_0)$.  
> Ta định nghĩa các tập hợp:  
> $$  
> M_i = \{x \in X \mid f_i(x) = \alpha_i\}  
> $$  
> Vì $f_i \in X^\# \setminus \{0\}$, theo tính chất e), mỗi $M_i$ là một siêu phẳng. Hơn nữa, $M_i = m_0 + \ker f_i$. 
> 
> Xét giao của $k$ siêu phẳng này:  
> $$  
> \bigcap_{i=1}^k M_i = \bigcap_{i=1}^k (m_0 + \ker f_i) = m_0 + \left( \bigcap_{i=1}^k \ker f_i \right) = m_0 + V = M  
> $$  
> Mệnh đề được chứng minh.  
> 
> **Chứng minh Hệ quả trong $\mathbb{R}^n$:**  
> 
> **Chiều ($\implies$):** Giả sử $S$ là một đa tạp affine trong $\mathbb{R}^n$ có đối chiều $k$. Ta cần tìm ma trận $A$ có hạng bằng $k$ và vector $b \in \mathbb{R}^k$ sao cho $Ax = b$, 
>   
> Áp dụng trực tiếp Mệnh đề f) vừa chứng minh, tồn tại $k$ siêu phẳng $S_1, \dots, S_k$ sao cho $S = \bigcap_{i=1}^k S_i$.  
> Mỗi siêu phẳng $S_i$ được định nghĩa bởi một phương trình dạng $f_i(x) = b_i$, với $f_i$ là phiếm hàm tuyến tính khác $0$.  
> 
> Trong không gian $\mathbb{R}^n$, mọi phiếm hàm tuyến tính $f_i(x)$ đều có thể biểu diễn dưới dạng tích vô hướng của một vectơ pháp tuyến cột $a_i \in \mathbb{R}^n$ với vectơ $x$:  
> $$  
> f_i(x) = a_i^T x  
> $$  
> Do đó, điểm $x \in S$ khi và chỉ khi nó thỏa mãn đồng thời $k$ phương trình:  
> $$  
> a_i^T x = b_i \quad (\forall i = 1, \dots, k)  
> $$  
> 
> Xây dựng ma trận $A \in \mathbb{R}^{k \times n}$ bằng cách xếp các vectơ $a_1^T, \dots, a_k^T$ thành $k$ hàng của ma trận. Đặt vectơ cột $b = (b_1, \dots, b_k)^T \in \mathbb{R}^k$. Khi đó hệ $k$ phương trình trên được viết gộp lại thành:  
> $$  
> Ax = b  
> $$  
> Vì các phiếm hàm $f_i$ trong chứng minh mệnh đề f) được xây dựng từ một cơ sở nên chúng độc lập tuyến tính. Suy ra $k$ hàng của ma trận $A$ độc lập tuyến tính, dẫn đến ${} \text{rank}(A) = k {}$.  
> 
> **Chiều ($\impliedby$):** Giả sử $S = \{x \in \mathbb{R}^n \mid Ax = b\}$ khác rỗng. Lấy hai điểm tùy ý $x, y \in S$, ta có:  
> $$  
> Ax = b \quad \text{và} \quad Ay = b  
> $$  
> Xét điểm $z = \lambda x + (1 - \lambda)y$ với $\lambda \in \mathbb{R}$ bất kỳ. Tác động ma trận $A$ lên $z$:  
> $$  
> Az = A(\lambda x + (1 - \lambda)y) = \lambda(Ax) + (1 - \lambda)(Ay)  
> $$  
> Thay $Ax = b$ và $Ay = b$ vào:  
> $$  
> Az = \lambda b + (1 - \lambda)b = (\lambda + 1 - \lambda)b = b  
> $$  
> Vì $Az = b$, nên $z \in S$. Do đó đường thẳng nối $x, y$ nằm hoàn toàn trong $S$, suy ra $S$ là đa tạp affine.  
> 
> **Kiểm tra đối chiều:**  
> Cố định một nghiệm $x_0 \in S$ (suy ra $Ax_0 = b$). Với mọi $x \in S$, đặt $v = x - x_0$, ta có:
> $$
> Av = A(x - x_0) = Ax - Ax_0 = b - b = 0 \implies v \in \ker A
> $$
> Suy ra $S \subseteq x_0 + \ker A$. Ngược lại, với mọi $v \in \ker A$, ta có $A(x_0 + v) = Ax_0 + Av = b + 0 = b$, nên $x_0 + \ker A \subseteq S$. Do đó $S = x_0 + \ker A$.
>
> Theo tính chất d), không gian con chỉ phương với biểu diễn của một đa tạp affine là duy nhất và bằng $S - S$. Do đó, không gian con chỉ phương của $S$ bắt buộc phải là $V = \ker A$.
>
> Áp dụng định lý Rank-Nullity (Định lý về hạng và số chiều không gian hạt nhân):  
> $$  
> \dim V = \dim(\ker A) = n - \text{rank}(A) = n - k  
> $$  
> Vậy đối chiều của $S$ là $\text{codim} V = n - \dim V = k$. Hệ quả được chứng minh hoàn toàn.

> [!def] (Tính Độc lập Affine)
> Các điểm $x^0, x^1, \dots, x^k$ trong $\mathbb{R}^n$ được gọi là **độc lập affine** nếu bao affine của chúng có số chiều bằng $k$, tức là:
> $$\dim \text{Aff}(x^0, x^1, \dots, x^k) = k$$

> [!prp] (Tính chất Đặc trưng của Hệ Độc lập Affine)
> Cho các điểm $x^0, x^1, \dots, x^k \in \mathbb{R}^n$. Các điều sau đây là tương đương:
> 
> (i) Các điểm $x^0, x^1, \dots, x^k$ độc lập affine.
> 
> (ii) Với mỗi chỉ số $i \in \{0, 1, \dots, k\}$, hệ gồm $k$ vectơ $\{x^j - x^i \mid j \in \{0, 1, \dots, k\}, j \neq i\}$ độc lập tuyến tính trong $\mathbb{R}^n$.
> 
> (iii) Các vectơ $(x^j, 1) \in \mathbb{R}^{n+1}$ ($j = 0, 1, \dots, k$) độc lập tuyến tính trong $\mathbb{R}^{n+1}$.

> [!prf] 
> Đặt $S = \{x^0, x^1, \dots, x^k\} \subset \mathbb{R}^n$. Gọi $L$ là không gian con chỉ phương của tập affine $\text{aff} S$.
> 
> Không giảm tổng quát, chọn chỉ số mốc $i = 0$. Đặt $y^j = x^j - x^0$ với $j = 1, \dots, k$.
> 
> Lấy $x \in \text{aff} S$ bất kỳ. Khi đó $x$ là một tổ hợp affine của $S$:
> $$x = \sum_{j=0}^k \mu_j x^j \quad \text{với } \sum_{j=0}^k \mu_j = 1$$
> Do $\mu_0 = 1 - \sum_{j=1}^k \mu_j$, ta biến đổi:
> $$x = \left(1 - \sum_{j=1}^k \mu_j\right)x^0 + \sum_{j=1}^k \mu_j x^j = x^0 + \sum_{j=1}^k \mu_j(x^j - x^0) = x^0 + \sum_{j=1}^k \mu_j y^j$$
> Suy ra:
> $$\text{aff} S = x^0 + \text{span}\{y^1, \dots, y^k\}$$
> Theo tính duy nhất của không gian con chỉ phương trong biểu diễn tập affine, ta có:
> $$L = \text{span}\{y^1, \dots, y^k\}$$
> Do đó, $\dim(\text{aff} S) = \dim L = k$ khi và chỉ khi hệ $k$ vectơ $\{y^1, \dots, y^k\}$ độc lập tuyến tính trong $\mathbb{R}^n$. Chứng tỏ $\text{(i)}$ và ${} \text{(ii)} {}$ tương đương.
> 
> Tiếp theo, xét phương trình tổ hợp tuyến tính trong $\mathbb{R}^{n+1}$:
> $$\sum_{j=0}^k c_j \begin{pmatrix} x^j \\ 1 \end{pmatrix} = \begin{pmatrix} 0_{\mathbb{R}^n} \\ 0 \end{pmatrix} \iff \begin{cases} \displaystyle \sum_{j=0}^k c_j x^j = 0_{\mathbb{R}^n} \\ \displaystyle \sum_{j=0}^k c_j = 0 \end{cases}
> $$
> Thay $c_0 = -\sum_{j=1}^k c_j$ vào phương trình trên:
> $$\sum_{j=1}^k c_j (x^j - x^0) = 0_{\mathbb{R}^n} \iff \sum_{j=1}^k c_j y^j = 0_{\mathbb{R}^n}$$
> 
> Nếu $\{y^1, \dots, y^k\}$ độc lập tuyến tính, thì $c_1 = \dots = c_k = 0$, kéo theo $c_0 = 0$. Suy ra $\{(x^j, 1)\}_{j=0}^k$ độc lập tuyến tính.
> 
> Ngược lại, nếu $\{(x^j, 1)\}_{j=0}^k$ độc lập tuyến tính, thì từ $\sum_{j=1}^k c_j y^j = 0$ (khi đặt thêm $c_0 = -\sum_{j=1}^k c_j$) ta lập tức có $c_1 = \dots = c_k = 0$. Suy ra $\{y^1, \dots, y^k\}$ độc lập tuyến tính.
> 
> Vậy $\text{(ii)}$ và $\text{(iii)}$ tương đương.

# Tập Lồi, Nón Lồi và Định lý Carathéodory

> [!def] (Phép Toán Tuyến Tính trên Tập Hợp)
> Cho $X$ là một không gian vectơ trên $\mathbb{R}$. Với hai tập con $A, B \subset X$ và vô hướng $\alpha \in \mathbb{R}$, ta định nghĩa:
> 
> a) **Tổng Minkowski** (hay tổng của hai tập hợp):
> $$A + B := \{a + b \mid a \in A, \, b \in B\}$$
> Đặc biệt, hiệu của hai tập hợp được định nghĩa là $A - B := A + (-1)B = \{a - b \mid a \in A, \, b \in B\}$.
> 
> b) **Phép nhân vô hướng với tập hợp**:
> $$\alpha A := \{\alpha a \mid a \in A\}$$

> [!def] (Tập lồi) 
> Một tập $C \subset X$ được gọi là lồi nếu với mọi cặp điểm $x, y \in C$, ta có $(x,y) \subset C$.

> [!prp] Tính chất Tập Lồi
> Cho $X$ là một không gian vectơ trên $\mathbb{R}$.
> 
> a) Giao của một họ bất kỳ các tập lồi là một tập lồi.
> 
> b) Đặt $\text{co}(A)$ (gọi là bao lồi) là giao của tất cả các tập lồi chứa $A$:
> $$\text{co}(A) := \bigcap_{\substack{C \supseteq A \\ C \text{ là tập lồi}}} C$$
> khi đó $\text{co}(A) = S$, với $S = \left\{\sum_{i=1}^m \lambda_i a_i \;\middle|\; m \ge 1, a_i \in A, \lambda_i \ge 0, \sum_{i=1}^m \lambda_i = 1\right\}$.
> 
> c) $A$ là tập lồi $\iff A = \text{co}(A)$.
> 
> d) Nếu $A, B \subset X$ là các tập lồi và $\alpha \in \mathbb{R}$, thì các tập $A + B$ và $\alpha A$ cũng là các tập lồi.  
> 
> e) Nếu $C \subset X$ là một tập lồi, ta định nghĩa số chiều của $C$ chính là số chiều của bao affine của nó: 
> 
> $$\dim C := \dim \text{Aff}(C)$$ 
> Lúc đó, $\dim C = \dim V$, trong đó $V = \text{Aff}(C) - c_0$ (với $c_0 \in C$) là không gian con chỉ phương duy nhất của $\text{Aff}(C)$.

> [!prf]
> a)
> Giả sử $\{C_i\}_{i \in I}$ là một họ các tập lồi bất kỳ trong không gian vectơ $X$. Đặt $C = \bigcap_{i \in I} C_i$.
> 
> Nếu $C = \emptyset$, theo quy ước tập rỗng là một tập lồi.
> 
> Nếu $C \neq \emptyset$, lấy hai điểm tùy ý $x, y \in C$ và số thực $\lambda \in [0, 1]$. Với mọi $i \in I$, vì $x, y \in C$ nên $x, y \in C_i$. Do mỗi $C_i$ là tập lồi, ta có:
> $$
> \lambda x + (1 - \lambda)y \in C_i, \quad \forall i \in I
> $$
> Từ đó suy ra $\lambda x + (1 - \lambda)y \in \bigcap_{i \in I} C_i = C$. Vậy $C$ là một tập lồi.
> 
> b)
> **Bước 1: Chứng minh $S \subseteq \text{co}(A)$**
> 
> Lấy $C$ là một tập lồi bất kỳ chứa $A$, ta sẽ chỉ ra $S \subseteq C$. Ta chứng minh bổ đề bằng quy nạp theo $m$: Nếu $C$ là tập lồi thì với mọi $m \ge 1$, $x_1, \dots, x_m \in C$ và các số $\lambda_1, \dots, \lambda_m \ge 0$ thỏa mãn $\sum_{i=1}^m \lambda_i = 1$, ta luôn có:
> $$
> \sum_{i=1}^m \lambda_i x_i \in C
> $$
> - Với $m = 1$: $\lambda_1 = 1$, hiển nhiên $1 \cdot x_1 = x_1 \in C$.
> - Với $m = 2$: $\lambda_1, \lambda_2 \ge 0$ và $\lambda_1 + \lambda_2 = 1 \implies \lambda_2 = 1 - \lambda_1$ với $\lambda_1 \in [0, 1]$. Biểu thức có dạng $\lambda_1 x_1 + (1 - \lambda_1) x_2$. Theo định nghĩa tập lồi, đoạn thẳng nối hai điểm thuộc $C$ nằm trong $C$, nên phần tử này thuộc $C$.
> - Giả sử bổ đề đúng cho $m - 1$ điểm ($m \ge 3$). Xét tổ hợp lồi của $m$ điểm:
> $$
> x = \sum_{i=1}^m \lambda_i x_i \quad \text{với } \lambda_i \ge 0, \sum_{i=1}^m \lambda_i = 1
> $$
> Nếu $\lambda_m = 1$, thì do $\sum_{i=1}^m \lambda_i = 1$ và $\lambda_i \ge 0$, ta có $\lambda_1 = \dots = \lambda_{m-1} = 0$, khi đó $x = x_m \in C$.
> Nếu $\lambda_m < 1$, ta có $1 - \lambda_m > 0$. Biến đổi $x$ thành:
> $$
> x = (1 - \lambda_m) \underbrace{\left( \sum_{i=1}^{m-1} \frac{\lambda_i}{1 - \lambda_m} x_i \right)}_{y} + \lambda_m x_m
> $$
> Đặt $\mu_i = \frac{\lambda_i}{1 - \lambda_m}$. Vì $\lambda_i \ge 0$ và $1 - \lambda_m > 0$ nên $\mu_i \ge 0$ với mọi $i = 1, \dots, m-1$. Tổng các hệ số là:
> $$
> \sum_{i=1}^{m-1} \mu_i = \frac{1}{1 - \lambda_m} \sum_{i=1}^{m-1} \lambda_i = \frac{1 - \lambda_m}{1 - \lambda_m} = 1
> $$
> Theo giả thiết quy nạp cho $m - 1$ điểm, điểm $y = \sum_{i=1}^{m-1} \mu_i x_i \in C$. Khi đó $x = (1 - \lambda_m)y + \lambda_m x_m$ với $y, x_m \in C$ và $\lambda_m \in [0, 1)$. Theo trường hợp $m = 2$, ta có $x \in C$. Vậy bổ đề được chứng minh.
> 
> Áp dụng bổ đề: Vì $A \subseteq C$, mọi phần tử $a_i \in A$ đều thuộc $C$. Do đó mọi tổ hợp lồi dạng $\sum_{i=1}^m \lambda_i a_i \in C$, tức $S \subseteq C$.
> 
> Lấy giao trên mọi tập lồi $C \supseteq A$, ta được:
> $$
> S \subseteq \bigcap_{\substack{C \supseteq A \\ C \text{ là tập lồi}}} C = \text{co}(A)
> $$
> 
> **Bước 2: Chứng minh $\text{co}(A) \subseteq S$**
> 
> Trước hết, với mỗi $a \in A$, chọn $m = 1, a_1 = a, \lambda_1 = 1 \ge 0$. Khi đó $a = 1 \cdot a \in S$. Do đó $A \subseteq S$.
> 
> Tiếp theo, ta chứng minh $S$ là một tập lồi. Lấy hai điểm tùy ý $u, v \in S$ và số thực $\alpha \in [0, 1]$. Cần chứng minh $\alpha u + (1 - \alpha) v \in S$.
> Vì $u \in S$, tồn tại $p \in \mathbb{N}^*$, các điểm $x_1, \dots, x_p \in A$ và các số $\beta_1, \dots, \beta_p \ge 0$ sao cho:
> $$
> u = \sum_{i=1}^p \beta_i x_i \quad \text{với } \sum_{i=1}^p \beta_i = 1
> $$
> Vì $v \in S$, tồn tại $q \in \mathbb{N}^*$, các điểm $y_1, \dots, y_q \in A$ và các số $\gamma_1, \dots, \gamma_q \ge 0$ sao cho:
> $$
> v = \sum_{j=1}^q \gamma_j y_j \quad \text{với } \sum_{j=1}^q \gamma_j = 1
> $$
> Xét điểm:
> $$
> \alpha u + (1 - \alpha) v = \sum_{i=1}^p (\alpha \beta_i) x_i + \sum_{j=1}^q \big((1 - \alpha)\gamma_j\big) y_j
> $$
> Vì $\alpha \in [0, 1]$, $\beta_i \ge 0$, $\gamma_j \ge 0$ nên tất cả các hệ số $\alpha \beta_i \ge 0$ và $(1 - \alpha)\gamma_j \ge 0$. Tổng các hệ số là:
> $$
> \sum_{i=1}^p \alpha \beta_i + \sum_{j=1}^q (1 - \alpha)\gamma_j = \alpha \underbrace{\left(\sum_{i=1}^p \beta_i\right)}_{=1} + (1 - \alpha)\underbrace{\left(\sum_{j=1}^q \gamma_j\right)}_{=1} = \alpha + (1 - \alpha) = 1
> $$
> Như vậy $\alpha u + (1 - \alpha) v$ là một tổ hợp lồi hữu hạn của các điểm thuộc $A$, suy ra $\alpha u + (1 - \alpha) v \in S$. Do đó $S$ là một tập lồi.
> 
> Vì $S$ là một tập lồi chứa $A$, nên $S$ là một phần tử tham gia vào phép giao định nghĩa $\text{co}(A)$:
> $$
> \text{co}(A) = \bigcap_{\substack{C \supseteq A \\ C \text{ là tập lồi}}} C \subseteq S
> $$
> 
> Từ hai chiều bao hàm $S \subseteq \text{co}(A)$ và $\text{co}(A) \subseteq S$, ta kết luận $\text{co}(A) = S$.
> 
> c)
> **Chiều $(\implies)$:** Nếu $A$ là tập lồi, thì $A$ là một phần tử trong họ các tập lồi chứa chính nó. Do $\text{co}(A)$ là giao của tất cả các tập lồi chứa $A$, ta có $\text{co}(A) \subseteq A$. Mặt khác hiển nhiên $A \subseteq \text{co}(A)$, do đó $A = \text{co}(A)$.
> 
> **Chiều $(\impliedby)$:** Vì $\text{co}(A)$ là giao của một họ các tập lồi nên $\text{co}(A)$ luôn là một tập lồi (theo tính chất a). Do đó, nếu $A = \text{co}(A)$ thì $A$ hiển nhiên là một tập lồi.
> 
> d)  
> **Chứng minh $A + B$ là tập lồi:**
> Lấy tùy ý hai điểm $x, y \in A + B$ và số thực $\lambda \in [0, 1]$.  
> Theo định nghĩa tổng Minkowski của hai tập hợp, tồn tại $a_1, a_2 \in A$ và $b_1, b_2 \in B$ sao cho:  
> 
> $$
> x = a_1 + b_1 \quad \text{và} \quad y = a_2 + b_2  
> $$
> Xét tổ hợp lồi của $x$ và $y$:  
> 
> $$
> \lambda x + (1 - \lambda)y = \lambda(a_1 + b_1) + (1 - \lambda)(a_2 + b_2) = \big(\lambda a_1 + (1 - \lambda)a_2\big) + \big(\lambda b_1 + (1 - \lambda)b_2\big)  
> $$
> Do $A$ là tập lồi và $a_1, a_2 \in A$, $\lambda \in [0, 1]$ nên:  
> 
> $$
> u = \lambda a_1 + (1 - \lambda)a_2 \in A  
> $$
> Tương tự, do $B$ là tập lồi và $b_1, b_2 \in B$, $\lambda \in [0, 1]$ nên:  
> 
> $$
> v = \lambda b_1 + (1 - \lambda)b_2 \in B  
> $$
> Do đó, $\lambda x + (1 - \lambda)y = u + v \in A + B$. Vậy $A + B$ là một tập lồi.  
> 
> **Chứng minh $\alpha A$ là tập lồi:**
> Xét $\alpha \in \mathbb{R}$ tùy ý.  
> - Nếu $\alpha = 0$: $\alpha A = \{0\}$ (nếu $A \neq \emptyset$) hoặc $\alpha A = \emptyset$ (nếu $A = \emptyset$). Cả hai trường hợp này đều là tập lồi.
> - Nếu $\alpha \neq 0$: Lấy tùy ý $u, v \in \alpha A$ và $\lambda \in [0, 1]$. Tồn tại $a_1, a_2 \in A$ sao cho $u = \alpha a_1$ và $v = \alpha a_2$. Khi đó:
> 
> $$
> \lambda u + (1 - \lambda)v = \lambda(\alpha a_1) + (1 - \lambda)(\alpha a_2) = \alpha\big(\lambda a_1 + (1 - \lambda)a_2\big)  
> $$
> Vì $A$ là tập lồi nên $\lambda a_1 + (1 - \lambda)a_2 \in A$. Suy ra $\lambda u + (1 - \lambda)v \in \alpha A$. Vậy $\alpha A$ là tập lồi.  
> 
> e)  
> Giả sử $C \subset X$ là tập lồi khác rỗng.  
> Bao affine $\text{Aff}(C)$ là một đa tạp affine khác rỗng chứa $C$. Cố định một điểm $c_0 \in C \subseteq \text{Aff}(C)$.  
> Theo tính chất của đa tạp affine, tồn tại duy nhất một không gian con vectơ $V \le X$ (không gian con chỉ phương) sao cho:  
> 
> $$
> \text{Aff}(C) = c_0 + V  
> $$
> trong đó $V = \text{Aff}(C) - c_0 = \text{Aff}(C) - \text{Aff}(C)$.  
> Số chiều của một đa tạp affine được định nghĩa duy nhất thông qua số chiều của không gian con chỉ phương của nó:  
> 
> $$
> \dim \text{Aff}(C) = \dim V  
> $$
> Do đó, số chiều của tập lồi $C$ được xác định nhất quán và duy nhất bởi:  
> 
> $$
> \dim C := \dim \text{Aff}(C) = \dim V  
> $$
> Định nghĩa này hoàn toàn độc lập với việc chọn điểm mốc $c_0 \in C$ nhờ tính duy nhất của không gian con chỉ phương $V$.  

> [!prp] (Đặc trưng Tập Lồi qua Phép Cộng và Phép Nhân Vô Hướng)
> Cho $C \subset X$ là một tập khác rỗng. Các khẳng định sau là tương đương:
> 
> (i) $C$ là tập lồi.
> 
> (ii) Với mọi $\alpha, \beta > 0$:
> $$\alpha C + \beta C = (\alpha + \beta)C$$
> 
> (iii) Với mọi $\lambda \in (0, 1)$:
> $$\lambda C + (1 - \lambda)C = C \quad (\text{hoặc } \lambda C + (1 - \lambda)C \subset C)$$

> [!prf]
> **Chiều $\text{(i)} \implies \text{(ii)}$:**
> Giả sử $C$ là tập lồi và $\alpha, \beta > 0$.
> - Bao hàm thức $(\alpha + \beta)C \subseteq \alpha C + \beta C$ luôn đúng với mọi tập hợp: Lấy $z \in (\alpha + \beta)C$, tồn tại $x \in C$ sao cho $z = (\alpha + \beta)x = \alpha x + \beta x \in \alpha C + \beta C$.
> - Ngược lại, lấy phần tử tùy ý $u \in \alpha C + \beta C$. Theo định nghĩa tổng tập hợp, tồn tại $x, y \in C$ sao cho $u = \alpha x + \beta y$. Ta phân tích:
> $$u = (\alpha + \beta)\left( \frac{\alpha}{\alpha + \beta}x + \frac{\beta}{\alpha + \beta}y \right)$$
> Đặt $\lambda = \frac{\alpha}{\alpha + \beta}$. Vì $\alpha, \beta > 0$ nên $\lambda \in (0, 1)$ và $1 - \lambda = \frac{\beta}{\alpha + \beta}$.
> Do $C$ là tập lồi và $x, y \in C$, ta có:
> $$\lambda x + (1 - \lambda)y \in C$$
> Suy ra $u \in (\alpha + \beta)C$. Do đó $\alpha C + \beta C \subseteq (\alpha + \beta)C$.
> Kết hợp cả hai chiều bao hàm, ta có $\alpha C + \beta C = (\alpha + \beta)C$.
> 
> **Chiều $\text{(ii)} \implies \text{(iii)}$:**
> Với $\lambda \in (0, 1)$, chọn $\alpha = \lambda > 0$ và $\beta = 1 - \lambda > 0$. Áp dụng $\text{(ii)}$:
> $$\lambda C + (1 - \lambda)C = (\lambda + 1 - \lambda)C = 1 \cdot C = C$$
> 
> **Chiều $\text{(iii)} \implies \text{(i)}$:**
> Giả sử $\lambda C + (1 - \lambda)C \subset C$ với mọi $\lambda \in (0, 1)$.
> Lấy hai điểm tùy ý $x, y \in C$ và $\lambda \in [0, 1]$.
> - Nếu $\lambda = 0$: $\lambda x + (1 - \lambda)y = y \in C$.
> - Nếu $\lambda = 1$: $\lambda x + (1 - \lambda)y = x \in C$.
> - Nếu $\lambda \in (0, 1)$: Theo định nghĩa phép nhân vô hướng của tập hợp, ta có $\lambda x \in \lambda C$ và $(1 - \lambda)y \in (1 - \lambda)C$.
> Do đó:
> $$\lambda x + (1 - \lambda)y \in \lambda C + (1 - \lambda)C \subset C$$
> Vậy mọi điểm thuộc đoạn thẳng $[x, y]$ đều thuộc $C$, chứng tỏ $C$ là tập lồi.

> [!def] (Nón lồi)
> Một tập $K \subset X$ được gọi là **nón** nếu với mọi điểm $k \in K$ và $\lambda > 0$, ta có $\lambda k \in K$. Nếu hơn nữa, $K$ là tập lồi thì nó sẽ được gọi là **nón lồi**.

> [!thm] (Đặc trưng Nón Lồi qua Phép Cộng)
> Cho $K \subset X$ là một nón. Khi đó $K$ là nón lồi khi và chỉ khi:
> $$K + K \subset K$$

> [!prf]
> **Chiều $(\implies)$:**
> Giả sử $K$ là nón lồi. Với bất kỳ $x, y \in K$, ta biểu diễn:
> $$x + y = 2\left(\frac{1}{2}x + \frac{1}{2}y\right)$$
> Vì $K$ là tập lồi và $x, y \in K$, ta có tổ hợp lồi $\frac{1}{2}x + \frac{1}{2}y \in K$.
> Mặt khác, vì $K$ là một nón và $2 > 0$, suy ra:
> $$x + y = 2\left(\frac{1}{2}x + \frac{1}{2}y\right) \in K$$
> Do đó $K + K \subset K$.
> 
> **Chiều $(\impliedby)$:**
> Giả sử $K + K \subset K$. Lấy hai điểm tùy ý $x, y \in K$ và số thực $\lambda \in [0, 1]$.
> - Nếu $\lambda = 0$: $\lambda x + (1 - \lambda)y = y \in K$.
> - Nếu $\lambda = 1$: $\lambda x + (1 - \lambda)y = x \in K$.
> - Nếu $\lambda \in (0, 1)$: Vì $K$ là một nón và $\lambda > 0$, $1 - \lambda > 0$, ta có:
> $$\lambda x \in K \quad \text{và} \quad (1 - \lambda)y \in K$$
> Do giả thiết $K + K \subset K$, ta suy ra:
> $$\lambda x + (1 - \lambda)y \in K + K \subset K$$
> Do đó $K$ là một tập lồi. Vì $K$ vừa là nón vừa là tập lồi, $K$ là nón lồi.

> [!prp] Tính chất Nón Lồi và Bao Nón Lồi
> Cho $X$ là một không gian vectơ trên $\mathbb{R}$.
> 
> a) Giao của một họ bất kỳ các nón lồi là một nón lồi.
> 
> b) Đặt $\text{con\,co}(A)$ (gọi là bao nón lồi) là giao của tất cả các nón lồi chứa $A$:
> $$\text{con\,co}(A) := \bigcap_{\substack{K \supseteq A \\ K \text{ là nón lồi}}} K$$
> Khi đó $\text{con\,co}(A) = S$, với $S = \left\{\sum_{i=1}^m \lambda_i a_i \;\middle|\; m \ge 1, a_i \in A, \lambda_i \ge 0, \sum_{i=1}^m \lambda_i > 0\right\}$.
> 
> c) $K$ là nón lồi $\iff K = \text{con\,co}(K)$.
> 
> d) Nếu $K_1, K_2 \subset X$ là các nón lồi chứa gốc tọa độ $0$, thì:
> $$K_1 + K_2 = \text{co}(K_1 \cup K_2)$$

> [!prf]
> a)
> Giả sử $\{K_i\}_{i \in I}$ là một họ các nón lồi bất kỳ trong $X$. Đặt $K = \bigcap_{i \in I} K_i$.
> 
> Nếu $K = \emptyset$, theo quy ước tập rỗng là một nón lồi.
> 
> Nếu $K \neq \emptyset$:
> - **Kiểm tra tính nón:** Lấy $x \in K$ và $\lambda > 0$ tùy ý. Với mọi $i \in I$, do $x \in K \subseteq K_i$ và $K_i$ là nón nên $\lambda x \in K_i$. Suy ra $\lambda x \in \bigcap_{i \in I} K_i = K$. Do đó $K$ là một nón.
> - **Kiểm tra tính lồi:** Ta kiểm tra điều kiện $K + K \subseteq K$. Lấy tùy ý $x, y \in K$. Với mọi $i \in I$, vì $x, y \in K_i$ và $K_i$ là nón lồi nên theo đặc trưng nón lồi ta có $x + y \in K_i + K_i \subseteq K_i$. Suy ra $x + y \in \bigcap_{i \in I} K_i = K$. Do đó $K + K \subseteq K$, chứng tỏ $K$ là một nón lồi.
> 
> b)
> **Bước 1: Chứng minh $S \subseteq \text{con\,co}(A)$**
> 
> Giả sử $K$ là một nón lồi bất kỳ chứa $A$. Ta sẽ chứng minh $S \subseteq K$ bằng cách chỉ ra mọi tổ hợp dương không tầm thường của các phần tử thuộc $K$ đều nằm trong $K$.
> 
> Xét $x = \sum_{i=1}^m \lambda_i a_i$ với $a_i \in A \subseteq K$, $\lambda_i \ge 0$ và $s = \sum_{i=1}^m \lambda_i > 0$. Ta có thể biến đổi:
> $$x = s \sum_{i=1}^m \frac{\lambda_i}{s} a_i$$
> Đặt $\mu_i = \frac{\lambda_i}{s}$. Vì $\lambda_i \ge 0$ và $s > 0$ nên $\mu_i \ge 0$ với mọi $i = 1, \dots, m$, đồng thời:
> $$\sum_{i=1}^m \mu_i = \sum_{i=1}^m \frac{\lambda_i}{s} = \frac{1}{s}\sum_{i=1}^m \lambda_i = \frac{s}{s} = 1$$
> Do đó, điểm $y = \sum_{i=1}^m \mu_i a_i$ là một tổ hợp lồi của các phần tử $a_i \in K$. Vì $K$ là tập lồi, ta suy ra $y \in K$.
> 
> Hơn nữa, vì $K$ là một nón và $s > 0$, ta có $x = s y \in K$.
> 
> Do $x \in K$ đúng với mọi $x \in S$, ta có $S \subseteq K$. Lấy giao trên tất cả các nón lồi $K \supseteq A$, ta được:
> $$S \subseteq \bigcap_{\substack{K \supseteq A \\ K \text{ là nón lồi}}} K = \text{con\,co}(A)$$
> 
> **Bước 2: Chứng minh $\text{con\,co}(A) \subseteq S$**
> 
> - *Chứa $A$:* Với mỗi $a \in A$, chọn $m = 1, a_1 = a, \lambda_1 = 1 > 0$. Khi đó $a = 1 \cdot a \in S$. Vậy $A \subseteq S$.
> - *Tính nón:* Lấy $x \in S$ và $\alpha > 0$. Tồn tại $m \ge 1, a_i \in A, \lambda_i \ge 0$ với $\sum_{i=1}^m \lambda_i > 0$ sao cho $x = \sum_{i=1}^m \lambda_i a_i$. Khi đó:
> $$\alpha x = \sum_{i=1}^m (\alpha \lambda_i) a_i$$
> Vì $\alpha > 0$ và $\lambda_i \ge 0$ nên $\alpha \lambda_i \ge 0$, và $\sum_{i=1}^m (\alpha \lambda_i) = \alpha \sum_{i=1}^m \lambda_i > 0$. Suy ra $\alpha x \in S$, do đó $S$ là một nón.
> - *Tính lồi:* Ta kiểm tra điều kiện $S + S \subseteq S$. Lấy tùy ý $u, v \in S$. Tồn tại các biểu diễn $u = \sum_{i=1}^p \beta_i x_i$ ($\beta_i \ge 0, \sum_{i=1}^p \beta_i > 0, x_i \in A$) và $v = \sum_{j=1}^q \gamma_j y_j$ ($\gamma_j \ge 0, \sum_{j=1}^q \gamma_j > 0, y_j \in A$). Khi đó:
> $$u + v = \sum_{i=1}^p \beta_i x_i + \sum_{j=1}^q \gamma_j y_j$$
> Biểu thức trên là một tổ hợp các phần tử thuộc $A$ với các hệ số không âm và tổng hệ số thỏa mãn:
> $$\sum_{i=1}^p \beta_i + \sum_{j=1}^q \gamma_j > 0$$
> Do đó $u + v \in S$, suy ra $S + S \subseteq S$. Theo đặc trưng nón lồi, $S$ là một tập lồi.
> 
> Vì $S$ là một nón lồi chứa $A$, theo định nghĩa bao nón lồi ta có:
> $$\text{con\,co}(A) = \bigcap_{\substack{K \supseteq A \\ K \text{ là nón lồi}}} K \subseteq S$$
> 
> Từ hai chiều bao hàm, ta kết luận $\text{con\,co}(A) = S$.
> 
> c)
> **Chiều $(\implies)$:** Nếu $K$ là nón lồi thì $K$ là một phần tử trong họ các nón lồi chứa chính nó. Do $\text{con\,co}(K)$ là giao của tất cả các nón lồi chứa $K$, ta có $\text{con\,co}(K) \subseteq K$. Mặt khác hiển nhiên $K \subseteq \text{con\,co}(K)$, do đó $K = \text{con\,co}(K)$.
> 
> **Chiều $(\impliedby)$:** Vì $\text{con\,co}(K)$ là giao của một họ các nón lồi nên theo tính chất a), $\text{con\,co}(K)$ luôn là một nón lồi. Do đó, nếu $K = \text{con\,co}(K)$ thì $K$ hiển nhiên là một nón lồi.
> 
> d)
> **Bước 1: Chứng minh $K_1 + K_2 \subseteq \text{co}(K_1 \cup K_2)$**
> Lấy $x \in K_1 + K_2$, tức là $x = k_1 + k_2$ với $k_1 \in K_1, k_2 \in K_2$.
> Vì $K_1, K_2$ là các nón chứa $0$, ta có $2 k_1 \in K_1$ và $2 k_2 \in K_2$. Do đó $2 k_1, 2 k_2 \in K_1 \cup K_2$.
> Biểu diễn $x$ dưới dạng:
> $$x = \frac{1}{2}(2 k_1) + \frac{1}{2}(2 k_2)$$
> Đây là một tổ hợp lồi của hai điểm thuộc $K_1 \cup K_2$. Do đó $x \in \text{co}(K_1 \cup K_2)$. Suy ra $K_1 + K_2 \subseteq \text{co}(K_1 \cup K_2)$.
> 
> **Bước 2: Chứng minh $\text{co}(K_1 \cup K_2) \subseteq K_1 + K_2$**
> - *Chứa tập hợp:* Do $0 \in K_2$, với mọi $k_1 \in K_1$ ta có $k_1 = k_1 + 0 \in K_1 + K_2$, suy ra $K_1 \subseteq K_1 + K_2$. Tương tự, $K_2 \subseteq K_1 + K_2$. Do đó:
> $$K_1 \cup K_2 \subseteq K_1 + K_2$$
> - *Tính lồi của $K_1 + K_2$:* Vì $K_1$ và $K_2$ là các nón lồi, theo đặc trưng nón lồi ta có $K_1 + K_1 \subseteq K_1$ và $K_2 + K_2 \subseteq K_2$. Khi đó:
> $$(K_1 + K_2) + (K_1 + K_2) = (K_1 + K_1) + (K_2 + K_2) \subseteq K_1 + K_2$$
> Áp dụng chiều ngược lại của đặc trưng nón lồi, $K_1 + K_2$ là một tập lồi.
> 
> Vì $\text{co}(K_1 \cup K_2)$ là tập lồi nhỏ nhất chứa $K_1 \cup K_2$, ta suy ra:
> $$\text{co}(K_1 \cup K_2) \subseteq K_1 + K_2$$
> 
> Từ hai chiều bao hàm, ta kết luận $K_1 + K_2 = \text{co}(K_1 \cup K_2)$.

> [!lem] (Biểu diễn nón qua hệ độc lập tuyến tính)
> Cho $A \subset X$. Lúc đó, với mọi $k \in \operatorname{con\,co} A \setminus \{0\}$, tồn tại hệ độc lập tuyến tính $\{a_1, a_2, \dots, a_m\} \subset A$ và các số dương $\lambda_1, \dots, \lambda_m > 0$ sao cho:
> $$k = \sum_{i=1}^m \lambda_i a_i$$

> [!prf]
> Giả sử $k \in \operatorname{con\,co} A \setminus \{0\}$. Theo định nghĩa bao nón lồi, $k$ biểu diễn được dưới dạng tổ hợp dương không tầm thường của các phần tử thuộc $A$. Bằng cách bỏ đi các số hạng có hệ số bằng 0, ta có thể viết:
> $$k = \sum_{i=1}^m \lambda_i a_i \quad \text{với } a_i \in A, \, \lambda_i > 0 \, (\forall i = 1, \dots, m)$$
> Trong các biểu diễn dạng này của $k$, ta chọn một biểu diễn có số lượng số hạng $m$ là **nhỏ nhất**. Ta sẽ chứng minh hệ $\{a_1, a_2, \dots, a_m\}$ độc lập tuyến tính.
> 
> Giả sử phản chứng hệ $\{a_1, a_2, \dots, a_m\}$ phụ thuộc tuyến tính. Khi đó, tồn tại bộ hệ số $(\mu_1, \dots, \mu_m)$ không đồng thời bằng 0 sao cho:
> $$\sum_{i=1}^m \mu_i a_i = 0$$
> Không mất tính tổng quát, ta có thể giả sử tồn tại ít nhất một chỉ số $j$ sao cho $\mu_j > 0$ (nếu mọi $\mu_i \le 0$, ta nhân hai vế với $-1$).
> 
> Bây giờ, xét giá trị cực tiểu:
> $$t_0 = \min \left\{ \frac{\lambda_j}{\mu_j} \;\middle|\; \mu_j > 0 \right\} = \frac{\lambda_s}{\mu_s} > 0$$
> với $s \in \{1, \dots, m\}$ là chỉ số đạt giá trị nhỏ nhất.
> 
> Đặt các hệ số mới:
> $$\bar{\lambda}_i := \lambda_i - t_0 \mu_i \quad (1 \le i \le m)$$
> - Nếu $\mu_i > 0$: Do $t_0 \le \frac{\lambda_i}{\mu_i}$ nên $\bar{\lambda}_i = \lambda_i - t_0 \mu_i \ge 0$. Đặc biệt, tại $i = s$ ta có $\bar{\lambda}_s = \lambda_s - \frac{\lambda_s}{\mu_s} \mu_s = 0$.
> - Nếu $\mu_i \le 0$: Do $\lambda_i > 0$ và $t_0 > 0$ nên $-t_0 \mu_i \ge 0$, dẫn đến $\bar{\lambda}_i = \lambda_i - t_0 \mu_i > 0$.
> 
> Do đó, $\bar{\lambda}_i \ge 0$ với mọi $i = 1, \dots, m$ và $\bar{\lambda}_s = 0$.
> 
> Khi đó:
> $$k = k - t_0 \cdot 0 = \sum_{i=1}^m \lambda_i a_i - t_0 \sum_{i=1}^m \mu_i a_i = \sum_{i=1}^m (\lambda_i - t_0 \mu_i) a_i = \sum_{i=1}^m \bar{\lambda}_i a_i = \sum_{i \neq s} \bar{\lambda}_i a_i$$
> Vì $k \neq 0$ nên các hệ số $\bar{\lambda}_i$ còn lại không thể đồng thời bằng 0. Biểu thức trên cho ta một biểu diễn của $k$ dưới dạng tổ hợp dương từ tập $A$ chỉ với nhiều nhất $m - 1$ phần tử. Điều này mâu thuẫn với tính nhỏ nhất của $m$.
> 
> Vậy hệ $\{a_1, \dots, a_m\}$ bắt buộc phải độc lập tuyến tính.

> [!thm] (Carathéodory)
> Giả sử $\dim X = n < \infty$ và $A \subset X$. Lúc đó, với mọi $x \in \operatorname{co} A$, $x$ là tổ hợp lồi của một họ không quá $n + 1$ vectơ thuộc $A$. Tức là, tồn tại hệ $\{a_0, a_1, \dots, a_m\} \subset A$ và các số $\lambda_0, \dots, \lambda_m \ge 0$ với $m \le n$ sao cho:
> $$\sum_{i=0}^m \lambda_i = 1 \quad \text{và} \quad x = \sum_{i=0}^m \lambda_i a_i$$

> [!prf]
> Xét không gian vectơ tích $Y = X \times \mathbb{R}$. Khi đó $\dim Y = \dim X + 1 = n + 1$.
> 
> Đặt $B = \{(a, 1) \mid a \in A\} \subset Y$. Dễ thấy:
> $$\operatorname{co} B = \operatorname{co} A \times \{1\}$$
> Do đó, với mọi $x \in \operatorname{co} A$, ta có điểm $y = (x, 1) \in \operatorname{co} B \subset \operatorname{con\,co} B$. Vì $y = (x, 1) \neq (0_X, 0)$, nên $y \in \operatorname{con\,co} B \setminus \{0\}$.
> 
> Áp dụng Bổ đề Biểu diễn nón qua hệ độc lập tuyến tính cho tập $B \subset Y$, tồn tại một hệ các vectơ độc lập tuyến tính trong $Y$:
> $$\{(a_0, 1), (a_1, 1), \dots, (a_m, 1)\} \subset B$$
> và các số dương $\lambda_0, \lambda_1, \dots, \lambda_m > 0$ sao cho:
> $$(x, 1) = \sum_{i=0}^m \lambda_i (a_i, 1)$$
> Tách theo hai thành phần tọa độ của $Y = X \times \mathbb{R}$, đẳng thức trên tương đương với:
> $$x = \sum_{i=0}^m \lambda_i a_i \quad \text{và} \quad \sum_{i=0}^m \lambda_i = 1$$
> Mặt khác, do hệ $\{(a_0, 1), (a_1, 1), \dots, (a_m, 1)\}$ gồm $m + 1$ vectơ độc lập tuyến tính trong không gian $Y$ có số chiều $\dim Y = n + 1$, số lượng vectơ độc lập tuyến tính không thể vượt quá số chiều không gian:
> $$m + 1 \le \dim Y = n + 1 \implies m \le n$$
> Vậy $x$ được biểu diễn dưới dạng tổ hợp lồi của $m + 1 \le n + 1$ vectơ thuộc $A$. Định lý đã được chứng minh hoàn toàn.

# Cấu trúc Tôpô của Tập Lồi: Phần trong và Biên tương đối

> [!prp] Tính chất Tôpô của Tập Lồi: Phần Trong, Bao Đóng và Biên
> Cho $C$ là một tập lồi trong không gian định chuẩn $X$ (hoặc $\mathbb{R}^n$).
> 
> a) Bao đóng $\overline{C}$ là một tập lồi.
> 
> b) (Accessibility Lemma) 
> Nếu $x \in \operatorname{int} C$ và $y \in \overline{C}$, thì mọi điểm nằm trên nửa khoảng nối từ $x$ đến $y$ (không bao gồm $y$) đều thuộc phần trong của $C$:
> $$(1 - \lambda)x + \lambda y \in \operatorname{int} C, \quad \forall \lambda \in [0, 1)$$
> 
> c) Phần trong $\operatorname{int} C$ là một tập lồi.
> 
> d) Nếu $\operatorname{int} C \neq \emptyset$, thì:
> $$\operatorname{int} \overline{C} = \operatorname{int} C \quad \text{và} \quad \overline{\operatorname{int} C} = \overline{C}$$
> 
> e) Nếu $\operatorname{int} C \neq \emptyset$, biên $\operatorname{bd} C = \overline{C} \setminus \operatorname{int} C$ không chứa bất kỳ điểm trong nào và thỏa mãn:
> $$\operatorname{bd} C = \operatorname{bd} \overline{C} = \operatorname{bd}(\operatorname{int} C)$$

> [!prf]
> a) 
> Lấy $u, v \in \overline{C}$ và $\lambda \in [0, 1]$.
> Theo định nghĩa bao đóng, tồn tại hai dãy $\{u_k\}, \{v_k\} \subset C$ sao cho:
> $$\lim_{k \to \infty} u_k = u \quad \text{và} \quad \lim_{k \to \infty} v_k = v$$
> Vì $C$ là tập lồi nên với mọi $k$, ta có:
> $$w_k := (1 - \lambda)u_k + \lambda v_k \in C$$
> Do các phép toán không gian vectơ là liên tục đối với tôpô chuẩn:
> $$\lim_{k \to \infty} w_k = (1 - \lambda)u + \lambda v$$
> Dãy $\{w_k\} \subset C$ hội tụ về $(1 - \lambda)u + \lambda v$, do đó $(1 - \lambda)u + \lambda v \in \overline{C}$. Vậy $\overline{C}$ là tập lồi.
> 
> b)
> Cố định $\lambda \in [0, 1)$. Đặt $z = (1 - \lambda)x + \lambda y$. Ta cần chỉ ra tồn tại bán kính $r > 0$ sao cho hình cầu mở $B(z, r) \subset C$.
> 
> Vì $x \in \operatorname{int} C$, tồn tại $\varepsilon > 0$ sao cho hình cầu mở $B(x, \varepsilon) \subset C$.
> Do $y \in \overline{C}$, theo định nghĩa bao đóng, tồn tại $y' \in C$ đủ gần $y$ sao cho:
> $$\|y' - y\| < \frac{1 - \lambda}{\lambda} \cdot \frac{\varepsilon}{2} \quad (\text{với } \lambda > 0; \text{ nếu } \lambda = 0 \text{ thì } z = x \in \operatorname{int} C \text{ hiển nhiên})$$
> 
> Xét bán kính $r = (1 - \lambda)\frac{\varepsilon}{2} > 0$. Lấy một điểm tùy ý $w \in B(z, r)$, tức $\|w - z\| < r$.
> Ta phân tích $w$ dưới dạng tổ hợp:
> $$w = (1 - \lambda)x' + \lambda y'$$
> Đẳng thức này tương đương với:
> $$x' = \frac{w - \lambda y'}{1 - \lambda}$$
> Ta ước lượng khoảng cách từ $x'$ đến $x$:
> $$x' - x = \frac{w - \lambda y' - (1 - \lambda)x}{1 - \lambda} = \frac{w - \big((1 - \lambda)x + \lambda y\big) + \lambda(y - y')}{1 - \lambda} = \frac{(w - z) + \lambda(y - y')}{1 - \lambda}$$
> Sử dụng bất đẳng thức tam giác:
> $$\|x' - x\| \le \frac{\|w - z\| + \lambda \|y - y'\|}{1 - \lambda} < \frac{r + \lambda \cdot \frac{1 - \lambda}{\lambda}\frac{\varepsilon}{2}}{1 - \lambda} = \frac{(1 - \lambda)\frac{\varepsilon}{2} + (1 - \lambda)\frac{\varepsilon}{2}}{1 - \lambda} = \varepsilon$$
> Suy ra $x' \in B(x, \varepsilon) \subset C$.
> Vì $x' \in C$, $y' \in C$ và $C$ là tập lồi, ta có:
> $$w = (1 - \lambda)x' + \lambda y' \in C$$
> Như vậy, $B(z, r) \subset C$, kéo theo $z \in \operatorname{int} C$.
> 
> c)
> Nếu $\operatorname{int} C = \emptyset$, tập rỗng hiển nhiên là tập lồi.
> Nếu $\operatorname{int} C \neq \emptyset$, lấy $u, v \in \operatorname{int} C$ và $\lambda \in [0, 1]$.
> - Nếu $\lambda = 0$: $(1 - \lambda)u + \lambda v = u \in \operatorname{int} C$.
> - Nếu $\lambda = 1$: $(1 - \lambda)u + \lambda v = v \in \operatorname{int} C$.
> - Nếu $\lambda \in (0, 1)$: Vì $v \in \operatorname{int} C \subset \overline{C}$ và $u \in \operatorname{int} C$, áp dụng bổ đề đoạn thẳng ở câu b) với điểm đầu $u$ và điểm đích $v \in \overline{C}$, ta có ngay:
> $$(1 - \lambda)u + \lambda v \in \operatorname{int} C$$
> Vậy $\operatorname{int} C$ là một tập lồi.
> 
> d)
> Giả sử $\operatorname{int} C \neq \emptyset$.
> 
> **1. Chứng minh $\operatorname{int} \overline{C} = \operatorname{int} C$:**
> Hiển nhiên $C \subset \overline{C} \implies \operatorname{int} C \subset \operatorname{int} \overline{C}$.
> Ngược lại, lấy $y \in \operatorname{int} \overline{C}$. Ta sẽ chỉ ra $y \in \operatorname{int} C$.
> Vì $\operatorname{int} C \neq \emptyset$, chọn một điểm $x \in \operatorname{int} C \subset \overline{C}$.
> Do $y \in \operatorname{int} \overline{C}$, tồn tại một khoảng đủ nhỏ để ta kéo dài đoạn thẳng qua khỏi $y$: tồn tại $\mu > 1$ sao cho:
> $$z = (1 - \mu)x + \mu y \in \overline{C}$$
> Biến đổi biểu thức trên, ta biểu diễn lại $y$ qua $x$ và $z$:
> $$y = \frac{\mu - 1}{\mu} x + \frac{1}{\mu} z = (1 - \lambda)x + \lambda z \quad \text{với } \lambda = \frac{1}{\mu} \in (0, 1)$$
> Vì $x \in \operatorname{int} C$ và $z \in \overline{C}$, áp dụng bổ đề đoạn thẳng ở câu b), ta suy ra:
> $$y = (1 - \lambda)x + \lambda z \in \operatorname{int} C$$
> Do đó $\operatorname{int} \overline{C} \subset \operatorname{int} C$. Vậy $\operatorname{int} \overline{C} = \operatorname{int} C$.
> 
> **2. Chứng minh $\overline{\operatorname{int} C} = \overline{C}$:**
> Hiển nhiên $\operatorname{int} C \subset C \implies \overline{\operatorname{int} C} \subset \overline{C}$.
> Ngược lại, lấy $y \in \overline{C}$ tùy ý và cố định một điểm $x \in \operatorname{int} C$.
> Xét dãy điểm:
> $$y_k = \left(1 - \frac{1}{k}\right) y + \frac{1}{k} x \quad (k \ge 2)$$
> Theo bổ đề đoạn thẳng câu b), mỗi $y_k \in \operatorname{int} C$.
> Khi cho $k \to \infty$, ta có $\lim_{k \to \infty} y_k = y$.
> Vì $y$ là giới hạn của một dãy điểm nằm trong $\operatorname{int} C$, ta có $y \in \overline{\operatorname{int} C}$.
> Do đó $\overline{C} \subset \overline{\operatorname{int} C}$. Vậy $\overline{\operatorname{int} C} = \overline{C}$.
> 
> e)
> Theo định nghĩa tôpô học của biên một tập hợp $A$:
> $$\operatorname{bd} A = \overline{A} \setminus \operatorname{int} A$$
> Áp dụng trực tiếp hai đẳng thức đã chứng minh ở câu d):
> - Với tập $\overline{C}$:
>   $$\operatorname{bd} \overline{C} = \overline{\overline{C}} \setminus \operatorname{int}\overline{C} = \overline{C} \setminus \operatorname{int} C = \operatorname{bd} C$$
> - Với tập $\operatorname{int} C$:
>   $$\operatorname{bd}(\operatorname{int} C) = \overline{\operatorname{int} C} \setminus \operatorname{int}(\operatorname{int} C) = \overline{C} \setminus \operatorname{int} C = \operatorname{bd} C$$
> Vậy $\operatorname{bd} C = \operatorname{bd} \overline{C} = \operatorname{bd}(\operatorname{int} C)$.

> [!def] Phần trong Tương đối và Biên Tương đối 
> Cho $C$ là một tập lồi trong không gian $\mathbb{R}^n$ (hoặc không gian định chuẩn $X$).
> 
> a) Phần trong tương đối (Relative Interior):
> Phần trong tương đối của $C$, ký hiệu là $\operatorname{ri} C$, được định nghĩa là phần trong của $C$ xét trong tôpô cảm ứng của bao affine $\operatorname{aff} C$:
> $$\operatorname{ri} C := \{ x \in C \mid \exists \varepsilon > 0, \, B(x, \varepsilon) \cap \operatorname{aff} C \subset C \}$$
> trong đó $B(x, \varepsilon) = \{y \in X \mid \|y - x\| < \varepsilon\}$ là hình cầu mở trong không gian toàn phần.
> 
> *Quy ước:* Nếu $C = \{x_0\}$ là tập gồm một điểm duy nhất, thì $\operatorname{aff} C = \{x_0\}$ và $\operatorname{ri} C = \{x_0\}$. Nếu $C = \emptyset$, thì $\operatorname{ri} \emptyset = \emptyset$.
> 
> b) Biên tương đối (Relative Boundary):
> Biên tương đối của $C$, ký hiệu là $\operatorname{rbd} C$ (hoặc $\operatorname{rel\,bd} C$), là tập hợp các điểm thuộc bao đóng của $C$ nhưng không thuộc phần trong tương đối của nó:
> $$\operatorname{rbd} C := \overline{C} \setminus \operatorname{ri} C$$

> [!prp] Tính chất Tôpô của Tập Lồi: Phần Trong Tương Đối và Biên Tương Đối
> Cho $C$ là một tập lồi trong không gian $\mathbb{R}^n$ (hoặc không gian định chuẩn $X$).
> 
> a) Nếu $C \subset \mathbb{R}^n$ và $C \neq \emptyset$, thì:
> $$\operatorname{ri} C \neq \emptyset$$
> 
> b) (Relative Accessibility Lemma) 
> Nếu $x \in \operatorname{ri} C$ và $y \in \overline{C}$, thì:
> $$(1 - \lambda)x + \lambda y \in \operatorname{ri} C, \quad \forall \lambda \in [0, 1)$$
> 
> c) Phần trong tương đối $\operatorname{ri} C$ là một tập lồi.
> 
> d) Nếu $C \neq \emptyset$, thì:
> $$\operatorname{ri} \overline{C} = \operatorname{ri} C \quad \text{và} \quad \overline{\operatorname{ri} C} = \overline{C}$$
> 
> e) Bảo toàn bao affine:
> $$\operatorname{aff}(\operatorname{ri} C) = \operatorname{aff} C = \operatorname{aff}(\overline{C})$$
> 
> f) Nếu $C \neq \emptyset$, biên tương đối $\operatorname{rbd} C = \overline{C} \setminus \operatorname{ri} C$ thỏa mãn:
> $$\operatorname{rbd} C = \operatorname{rbd} \overline{C} = \operatorname{rbd}(\operatorname{ri} C)$$

> [!prf]
> Đặt $M = \operatorname{aff} C$. Bằng một phép tịnh tiến vectơ thích hợp, ta có thể giả sử $0 \in C$, do đó $M$ là một không gian con tuyến tính của $\mathbb{R}^n$ với $\dim M = k \le n$. Tôpô cảm ứng trên $M$ đẳng cự với không gian Euclid $\mathbb{R}^k$. Khi đó, $\operatorname{ri} C$ chính là phần trong của $C$ xét trong không gian metric $M$, và $\operatorname{rbd} C$ chính là biên của $C$ xét trong $M$.
> 
> a)
> Vì $C \neq \emptyset$, gọi $k = \dim C = \dim M$. Khi đó tồn tại $k + 1$ điểm $\{a_0, a_1, \dots, a_k\} \subset C$ độc lập affine.
> Xét đơn giác $S = \operatorname{co}\{a_0, a_1, \dots, a_k\} \subset C$.
> Điểm trọng tâm của đơn giác:
> $$x_0 = \frac{1}{k + 1}\sum_{i=0}^k a_i$$
> là một điểm thuộc phần trong của $S$ xét trong tôpô cảm ứng của $\operatorname{aff} S = M$. Do $S \subset C$, ta suy ra tồn tại $\varepsilon > 0$ sao cho:
> $$B(x_0, \varepsilon) \cap M \subset S \subset C$$
> Theo định nghĩa phần trong tương đối, điều này có nghĩa là $x_0 \in \operatorname{ri} C$. Vậy $\operatorname{ri} C \neq \emptyset$.
> 
> b)
> Vì $\operatorname{ri} C$ và $\overline{C}$ lần lượt chính là phần trong và bao đóng của tập lồi $C$ khi thu hẹp xét hoàn toàn trong không gian con affine $M$, khẳng định này suy ra trực tiếp từ Bổ đề đoạn thẳng (Accessibility Lemma) thông thường áp dụng cho không gian $M$.
> Cụ thể, với $x \in \operatorname{ri} C$, tồn tại quả cầu mở tương đối $B_M(x, \varepsilon) = B(x, \varepsilon) \cap M \subset C$.
> Với $y \in \overline{C}$ và $\lambda \in [0, 1)$, điểm $z = (1 - \lambda)x + \lambda y$ thỏa mãn:
> $$B_M(z, (1 - \lambda)\varepsilon) \subset C$$
> Do đó $z \in \operatorname{ri} C$.
> 
> c)
> Lấy $u, v \in \operatorname{ri} C$ và $\lambda \in [0, 1]$.
> Nếu $\lambda = 0$ hoặc $\lambda = 1$, khẳng định hiển nhiên.
> Nếu $\lambda \in (0, 1)$, vì $v \in \operatorname{ri} C \subset \overline{C}$ và $u \in \operatorname{ri} C$, áp dụng kết quả câu b với điểm đầu $u$ và điểm đích $v \in \overline{C}$, ta được ngay $(1 - \lambda)u + \lambda v \in \operatorname{ri} C$.
> Vậy $\operatorname{ri} C$ là một tập lồi.
> 
> d)
> Áp dụng tính chất bảo toàn phần trong và bao đóng của tập lồi trong không gian $M$ (khi phần trong tương đối khác rỗng theo câu a):
> 1. $\operatorname{ri} C \subset \operatorname{ri} \overline{C}$ là hiển nhiên vì $C \subset \overline{C}$. Ngược lại, lấy $y \in \operatorname{ri} \overline{C}$. Do $\operatorname{ri} C \neq \emptyset$, chọn $x \in \operatorname{ri} C \subset \overline{C}$. Vì $y$ thuộc phần trong tương đối của $\overline{C}$, ta có thể kéo dài đoạn thẳng qua khỏi $y$ trong $M$: tồn tại $\mu > 1$ sao cho $w = (1 - \mu)x + \mu y \in \overline{C}$. Biểu diễn lại $y = (1 - \frac{1}{\mu})x + \frac{1}{\mu}w$. Áp dụng câu b với $x \in \operatorname{ri} C$ và $w \in \overline{C}$, ta có $y \in \operatorname{ri} C$. Vậy $\operatorname{ri} \overline{C} = \operatorname{ri} C$.
> 2. Lấy $y \in \overline{C}$ và cố định $x \in \operatorname{ri} C$. Dãy điểm $y_k = (1 - \frac{1}{k})y + \frac{1}{k}x$ thuộc $\operatorname{ri} C$ theo câu b với mọi $k \ge 2$, và $\lim_{k \to \infty} y_k = y$. Suy ra $y \in \overline{\operatorname{ri} C}$, tức $\overline{C} \subset \overline{\operatorname{ri} C}$. Kết hợp với chiều hiển nhiên $\operatorname{ri} C \subset C \implies \overline{\operatorname{ri} C} \subset \overline{C}$, ta được $\overline{\operatorname{ri} C} = \overline{C}$.
> 
> e)
> Vì $\operatorname{ri} C \subset C \subset \overline{C}$, ta có ngay chuỗi bao hàm thức $\operatorname{aff}(\operatorname{ri} C) \subset \operatorname{aff} C \subset \operatorname{aff}(\overline{C})$.
> Theo chứng minh ở câu a, $\operatorname{ri} C$ chứa một đơn giác $S$ có $k + 1$ đỉnh độc lập affine của $C$. Do đó:
> $$\dim(\operatorname{aff}(\operatorname{ri} C)) \ge \dim(\operatorname{aff} S) = k = \dim(\operatorname{aff} C)$$
> Vì $\operatorname{aff}(\operatorname{ri} C) \subset \operatorname{aff} C$ và hai không gian affine này có cùng số chiều hữu hạn, ta có $\operatorname{aff}(\operatorname{ri} C) = \operatorname{aff} C$.
> Tương tự, vì $C \subset \overline{C} \subset \operatorname{aff} C$, lấy bao affine hai vế ta được $\operatorname{aff}(\overline{C}) \subset \operatorname{aff}(\operatorname{aff} C) = \operatorname{aff} C$.
> Vậy $\operatorname{aff}(\operatorname{ri} C) = \operatorname{aff} C = \operatorname{aff}(\overline{C})$.
> 
> f)
> Theo định nghĩa biên tương đối: $\operatorname{rbd} A = \overline{A} \setminus \operatorname{ri} A$.
> Sử dụng các đẳng thức đã chứng minh ở câu d:
> Với tập $\overline{C}$:
> $$\operatorname{rbd} \overline{C} = \overline{\overline{C}} \setminus \operatorname{ri} \overline{C} = \overline{C} \setminus \operatorname{ri} C = \operatorname{rbd} C$$
> Với tập $\operatorname{ri} C$:
> $$\operatorname{rbd}(\operatorname{ri} C) = \overline{\operatorname{ri} C} \setminus \operatorname{ri}(\operatorname{ri} C) = \overline{C} \setminus \operatorname{ri} C = \operatorname{rbd} C$$
> Vậy $\operatorname{rbd} C = \operatorname{rbd} \overline{C} = \operatorname{rbd}(\operatorname{ri} C)$.

# Định lý Hình chiếu Hilbert và Các Định lý Phân tách

> [!lem] Bổ đề Siêu phẳng Tách Điểm Cực tiểu Khoảng cách
> Cho $S \subset X$ là tập hợp lồi của không gian Euclid $X$ và các điểm $x \in X$, $y \in S$ thỏa mãn $x \neq y$ và $d(x, S) = d(x, y)$. Gọi $H$ là siêu phẳng đi qua $y$ và trực giao với $\vec{xy}$. Thế thì nửa không gian đóng xác định bởi siêu phẳng $H$ và không chứa $x$ thì sẽ chứa $S$. Hơn nữa, khẳng định trên vẫn đúng nếu $S$ là tập sao đối với $y$.

> [!prf]
> Nhắc lại định nghĩa chuẩn của khoảng cách từ một điểm $x$ đến tập hợp $S$:
> $$d(x, S) := \inf_{u \in S} d(x, u)$$
> Do giả thiết $d(x, y) = d(x, S)$, theo định nghĩa của cận dưới đúng (infimum), ta có bất đẳng thức:
> $$d(x, y) \le d(x, u), \quad \forall u \in S$$
> 
> Vectơ pháp tuyến của siêu phẳng $H$ hướng từ $y$ về $x$ là $x - y \neq 0$. Siêu phẳng $H$ đi qua $y$ được biểu diễn bởi:
> $$H = \{ z \in X \mid \langle x - y, z - y \rangle = 0 \}$$
> 
> Nửa không gian đóng xác định bởi $H$ và không chứa $x$ chính là:
> $$H^- = \{ z \in X \mid \langle x - y, z - y \rangle \le 0 \}$$
> 
> Ta cần chứng minh $S \subset H^-$, tức là với mọi $z \in S$:
> $$\langle x - y, z - y \rangle \le 0$$
> 
> Lấy tùy ý $z \in S$.
> Nếu $z = y$, ta có $\langle x - y, y - y \rangle = 0 \le 0$, bất đẳng thức hiển nhiên đúng.
> 
> Xét trường hợp $z \neq y$. Vì $S$ là tập lồi (hoặc tổng quát hơn, $S$ là tập sao đối với tâm $y$), đoạn thẳng nối $y$ và $z$ nằm trọn trong $S$:
> $$y_t := (1 - t)y + tz = y + t(z - y) \in S, \quad \forall t \in (0, 1]$$
> 
> Thay $u = y_t \in S$ vào bất đẳng thức khoảng cách ở trên:
> $$d(x, y) \le d(x, y_t) \iff \|x - y\|^2 \le \|x - y_t\|^2, \quad \forall t \in (0, 1]$$
> 
> Khai triển vế phải theo định nghĩa $y_t$:
> $$\|x - y_t\|^2 = \|(x - y) - t(z - y)\|^2 = \|x - y\|^2 - 2t \langle x - y, z - y \rangle + t^2 \|z - y\|^2$$
> 
> Thay vào bất đẳng thức khoảng cách:
> $$\|x - y\|^2 \le \|x - y\|^2 - 2t \langle x - y, z - y \rangle + t^2 \|z - y\|^2$$
> 
> Triệt tiêu $\|x - y\|^2$ ở cả hai vế:
> $$0 \le -2t \langle x - y, z - y \rangle + t^2 \|z - y\|^2$$
> 
> Chia cả hai vế cho $2t > 0$:
> $$\langle x - y, z - y \rangle \le \frac{t}{2} \|z - y\|^2$$
> 
> Cho $t \to 0^+$, ta thu được:
> $$\langle x - y, z - y \rangle \le 0$$
> 
> Điều này chứng tỏ $z \in H^-$. Do $z \in S$ là tùy ý, ta kết luận $S \subset H^-$.

> [!prp] Định lý Tính Duy nhất của Điểm Gần nhất
> Cho $S$ là tập hợp con lồi của không gian Euclid $X$ và $x \in X$. Khi đó tồn tại nhiều nhất một điểm $y \in S$ sao cho $d(x, y) = d(x, S)$.

> [!prf]
> Nếu $x \in S$, theo định nghĩa khoảng cách, $d(x, S) = 0$. Vì metric thỏa mãn $d(x, y) = 0 \iff y = x$, điểm thỏa mãn duy nhất là $y = x$.
> 
> Xét trường hợp $x \notin S$, tức $d(x, S) > 0$. Giả sử phản chứng tồn tại hai điểm phân biệt $y_1, y_2 \in S$ ($y_1 \neq y_2$) cùng đạt khoảng cách cực tiểu:
> $$d(x, y_1) = d(x, y_2) = d(x, S)$$
> Khi đó $x \neq y_1$ và $x \neq y_2$.
> 
> Áp dụng trực tiếp Bổ đề Siêu phẳng Tách Điểm Cực tiểu Khoảng cách:
> 1. Điểm $y_1$ là điểm cực tiểu và $y_2 \in S$, do đó $y_2$ thuộc nửa không gian $H^-$ tương ứng của $y_1$:
> $$\langle x - y_1, y_2 - y_1 \rangle \le 0 \quad (1)$$
> 
> 2. Đổi vai trò, điểm $y_2$ là điểm cực tiểu và $y_1 \in S$, do đó $y_1$ thuộc nửa không gian $H^-$ tương ứng của $y_2$:
> $$\langle x - y_2, y_1 - y_2 \rangle \le 0 \iff \langle y_2 - x, y_2 - y_1 \rangle \le 0 \quad (2)$$
> 
> Cộng hai bất đẳng thức (1) và (2) vế theo vế:
> $$\langle (x - y_1) + (y_2 - x), y_2 - y_1 \rangle \le 0 \iff \langle y_2 - y_1, y_2 - y_1 \rangle \le 0 \iff \|y_2 - y_1\|^2 \le 0$$
> 
> Chuẩn luôn không âm nên suy ra $\|y_2 - y_1\| = 0$, tức $y_1 = y_2$, mâu thuẫn với giả thiết $y_1 \neq y_2$.
> 
> Vậy tồn tại nhiều nhất một điểm $y \in S$ thỏa mãn $d(x, y) = d(x, S)$.

> [!thm] Định lý Hình chiếu Hilbert lên Tập Lồi Đóng 
> Cho $S$ là một tập con lồi, đóng, khác rỗng của không gian Euclid $X$ và điểm $y \notin S$. Khi đó tồn tại duy nhất một điểm $z \in S$ sao cho khoảng cách từ $y$ đến $z$ là ngắn nhất, tức là:
> $$d(y, z) = d(y, S) = \inf_{x \in S} d(y, x)$$

> [!prf]
> Đặt $d = d(y, S) = \inf_{x \in S} \|y - x\|$. Vì $S$ là tập đóng và $y \notin S$, ta có $d > 0$.
> 
> **Phần 1: Chứng minh Sự tồn tại**
> Cố định một điểm tùy ý $x_0 \in S$ và đặt $R = \|y - x_0\| \ge d$.
> Xét tập giao:
> $$S_0 = S \cap \bar{B}(y, R) = \{x \in S \mid \|y - x\| \le R\}$$
> Tập $S_0$ khác rỗng (vì chứa $x_0$). 
> Do $\bar{B}(y, R)$ là hình cầu đóng và bị chặn trong không gian Euclid hữu hạn chiều $X$, và $S$ là tập đóng, nên tập $S_0$ là tập con đóng và bị chặn trong $X$. Do đó, $S_0$ là tập compact.
> 
> Xét hàm khoảng cách $f: S_0 \to \mathbb{R}$ xác định bởi $f(x) = \|y - x\|$.
> Hàm $f$ là hàm liên tục trên tập compact $S_0$. Theo định lý Weierstrass về giá trị cực trị, hàm $f$ đạt giá trị nhỏ nhất trên $S_0$, nghĩa là tồn tại điểm $z \in S_0 \subset S$ thỏa mãn:
> $$\|y - z\| = \min_{x \in S_0} \|y - x\|$$
> 
> Với mọi $x \in S \setminus S_0$, theo định nghĩa của $S_0$, ta có:
> $$\|y - x\| > R \ge \|y - z\|$$
> Do đó, $\|y - z\| \le \|y - x\|$ với mọi $x \in S$. Điều này chứng minh sự tồn tại của điểm cực tiểu $z \in S$ đạt $d(y, z) = d(y, S)$.
> 
> **Phần 2: Chứng minh Tính duy nhất**
> Giả sử tồn tại hai điểm $z_1, z_2 \in S$ cùng thỏa mãn:
> $$d(y, z_1) = d(y, z_2) = d(y, S)$$
> Theo Định lý Tính Duy nhất của Điểm Gần nhất, tập lồi đóng $S$ chứa nhiều nhất một điểm đạt khoảng cách ngắn nhất đến $y$. Từ đó suy ra ngay:
> $$z_1 = z_2$$
> Vậy điểm $z \in S$ là duy nhất.

> [!thm] Định lý Đặc trưng Tính Lồi Motzkin
> Cho $S$ là tập hợp con đóng không rỗng của không gian Euclid $X$ sao cho với mọi $x \in X$, tồn tại một điểm duy nhất $y \in S$ thỏa mãn $d(x, y) = d(x, S)$. Khi đó $S$ là tập hợp lồi.

> [!prf]
> Giả sử phản chứng $S$ không lồi. Khi đó tồn tại hai điểm $x, y \in S$ sao cho đoạn thẳng nối chúng không nằm hoàn toàn trong $S$, tức là $[x, y] \not\subset S$.
> Do đó, tồn tại một điểm $z \in [x, y] \setminus S$, nghĩa là $z = \lambda x + (1 - \lambda)y$ với $\lambda \in (0, 1)$ và $z \notin S$.
> 
> Vì $S$ đóng và $z \notin S$, nên khoảng cách $d(z, S) > 0$. Do đó, tồn tại hình cầu đóng $B(z, r)$ (với tâm $z$ và bán kính $r > 0$) sao cho:
> $$S \cap B(z, r) = \emptyset$$
> 
> Xét họ $\mathcal{F}$ gồm tất cả các hình cầu đóng $B(w, t)$ trong $X$ thỏa mãn:
> 1. Chứa trọn hình cầu ban đầu: $B(z, r) \subset B(w, t)$, tương đương với $d(w, z) \le t - r$.
> 2. Phần trong của hình cầu không giao với $S$: $S \cap \operatorname{int} B(w, t) = \emptyset$, tương đương với $d(w, S) \ge t$.
> 
> Đặt $D = \{ (w, t) \in X \times \mathbb{R} \mid B(w, t) \in \mathcal{F} \}$.
> 
> **Bước 1: Chứng minh $D$ là tập compact**
> Hiển nhiên $D$ là tập đóng trong $X \times \mathbb{R}$ do được xác định bởi các bất đẳng thức liên tục không ngặt. Ta chứng minh $D$ bị chặn.
> 
> Lấy bất kỳ $(w, t) \in D$. Vì $x, y \in S$ và $d(w, S) \ge t$, ta có:
> $$d(x, w) = \|x - w\| \ge t \quad \text{và} \quad d(y, w) = \|y - w\| \ge t$$
> Đồng thời, do $d(z, w) \le t - r$, ta ước lượng:
> $$(t - r)^2 \ge \|z - w\|^2 = \|\lambda x + (1 - \lambda)y - w\|^2 = \|\lambda (x - w) + (1 - \lambda)(y - w)\|^2$$
> 
> Khai triển chuẩn theo tích vô hướng:
> $$\|\lambda (x - w) + (1 - \lambda)(y - w)\|^2 = \lambda^2 \|x - w\|^2 + (1 - \lambda)^2 \|y - w\|^2 + 2\lambda(1 - \lambda)\langle x - w, y - w \rangle$$
> 
> Sử dụng hằng đẳng thức $2\langle a, b \rangle = \|a\|^2 + \|b\|^2 - \|a - b\|^2$ cho hai vectơ $a = x - w$ và $b = y - w$:
> $$2\langle x - w, y - w \rangle = \|x - w\|^2 + \|y - w\|^2 - \|x - y\|^2$$
> 
> Thay vào biểu thức trên:
> $$\|z - w\|^2 = \lambda^2 \|x - w\|^2 + (1 - \lambda)^2 \|y - w\|^2 + \lambda(1 - \lambda)\big(\|x - w\|^2 + \|y - w\|^2 - \|x - y\|^2\big)$$
> $$= \big(\lambda^2 + \lambda(1 - \lambda)\big)\|x - w\|^2 + \big((1 - \lambda)^2 + \lambda(1 - \lambda)\big)\|y - w\|^2 - \lambda(1 - \lambda)\|x - y\|^2$$
> $$= \lambda \|x - w\|^2 + (1 - \lambda)\|y - w\|^2 - \lambda(1 - \lambda)\|x - y\|^2$$
> 
> Vì $\|x - w\| \ge t$ và $\|y - w\| \ge t$, ta được:
> $$(t - r)^2 \ge \lambda t^2 + (1 - \lambda)t^2 - \lambda(1 - \lambda)\|x - y\|^2 = t^2 - \lambda(1 - \lambda)\|x - y\|^2$$
> 
> Khai triển vế trái:
> $$t^2 - 2tr + r^2 \ge t^2 - \lambda(1 - \lambda)\|x - y\|^2$$
> $$-2tr + r^2 \ge -\lambda(1 - \lambda)\|x - y\|^2$$
> $$2tr \le \lambda(1 - \lambda)\|x - y\|^2 + r^2$$
> 
> Chia cả hai vế cho $2r > 0$:
> $$t \le \frac{1}{2} \left( \frac{\lambda(1 - \lambda)\|x - y\|^2}{r} + r \right)$$
> 
> Do đó bán kính $t$ bị chặn trên. Kéo theo từ bất đẳng thức $\|w - x\| \le \|w - z\| + \|z - x\| \le (t - r) + \|z - x\|$, tâm $w$ cũng bị chặn.
> Vậy $D$ bị chặn. Do $X$ là không gian hữu hạn chiều, $D$ đóng và bị chặn nên $D$ là tập compact.
> 
> **Bước 2: Tìm hình cầu cực đại và tạo mâu thuẫn**
> Vì hàm mục tiêu $(w, t) \mapsto t$ liên tục trên tập compact $D$, nó đạt giá trị lớn nhất tại một điểm $(w_0, t_0) \in D$:
> $$t_0 = \max \{ t \mid \exists w, (w, t) \in D \}$$
> 
> Xét hình cầu $B(w_0, t_0)$. Vì $t_0$ là giá trị lớn nhất, hình cầu này phải tiếp xúc với biên của $S$, tức là $B(w_0, t_0) \cap \operatorname{bd}(S) \neq \emptyset$.
> Theo giả thiết của định lý, điểm cực tiểu khoảng cách từ $w_0$ đến $S$ là **duy nhất**, nên hình cầu $B(w_0, t_0)$ chỉ tiếp xúc với tập $S$ tại đúng một điểm duy nhất $q \in \operatorname{bd}(S)$.
> 
> Xét hai mặt cầu $S(w_0, t_0)$ và $S(z, r)$:
> - Nếu $S(w_0, t_0) \cap S(z, r) = \emptyset$, ta đặt $p = z$.
> - Nếu $S(w_0, t_0) \cap S(z, r)$ tiếp xúc nhau tại một điểm, ta đặt giao điểm duy nhất đó là $p$.
> 
> Vì $q \neq p$ (do $q \in S$ còn $B(z, r) \cap S = \emptyset$), ta có vectơ $p - q \neq 0$.
> Khi đó, tồn tại một số vô cùng bé $\alpha > 0$ sao cho phép tịnh tiến hình cầu $B(w_0, t_0)$ theo hướng $p - q$:
> $$w^* = w_0 + \alpha(p - q)$$
> tạo thành hình cầu mới $B(w^*, t_0)$ dịch chuyển xa khỏi điểm tiếp xúc duy nhất $q$ mà vẫn đảm bảo chứa trọn $B(z, r)$. Do đó:
> $$S \cap B(w^*, t_0) = \emptyset \quad \text{và} \quad B(z, r) \subset B(w^*, t_0)$$
> 
> Vì $S$ đóng và hình cầu mới nằm cách rời hoàn toàn khỏi $S$, ta có thể mở rộng nhẹ bán kính $t_0$ lên thành $t_1 > t_0$ mà vẫn giữ nguyên điều kiện:
> $$B(z, r) \subset B(w_1, t_1) \quad \text{và} \quad S \cap \operatorname{int} B(w_1, t_1) = \emptyset$$
> với tâm $w_1$ được điều chỉnh thích hợp từ $w^*$.
> 
> Điều này suy ra tồn tại $(w_1, t_1) \in D$ với $t_1 > t_0$, mâu thuẫn trực tiếp với tính tối đại của bán kính $t_0$.
> 
> Mâu thuẫn này chứng tỏ giả thiết phản chứng là sai. Vậy $S$ phải là một tập hợp lồi.

> [!thm] Định lý Tách Nghiêm ngặt giữa Điểm và Tập Lồi Đóng
> Cho $S$ là một tập con lồi đóng của $\mathbb{R}^n$ và điểm $y \notin S$. Khi đó tồn tại vectơ $v \in \mathbb{R}^n \setminus \{0\}$ sao cho:
> $$\sup_{x \in S} \langle v, x \rangle < \langle v, y \rangle$$

> [!prf]
> Vì $S$ là tập lồi đóng khác rỗng và $y \notin S$, theo Định lý Hình chiếu lên Tập Lồi Đóng, tồn tại duy nhất hình chiếu của $y$ lên $S$:
> $$z := \operatorname{Pr}_S(y) \in S$$
> Đặt vectơ sai số là $v := y - z$. Vì $y \notin S$ nên $y \neq z$, suy ra $v \neq 0$.
> 
> Vì $z$ là điểm đạt khoảng cách cực tiểu từ $y$ đến $S$, áp dụng Bổ đề Siêu phẳng Tách Điểm Cực tiểu Khoảng cách, ta có:
> $$\langle y - z, x - z \rangle \le 0, \quad \forall x \in S$$
> Thay $y - z = v$ và $z = y - v$ vào bất đẳng thức trên:
> $$\langle v, x - (y - v) \rangle \le 0, \quad \forall x \in S$$
> Khai triển tích vô hướng:
> $$\langle v, x - y + v \rangle \le 0 \iff \langle v, x \rangle - \langle v, y \rangle + \|v\|^2 \le 0$$
> Suy ra:
> $$\langle v, x \rangle \le \langle v, y \rangle - \|v\|^2, \quad \forall x \in S$$
> Lấy cận trên đúng (supremum) trên toàn bộ $x \in S$ ở hai vế:
> $$\sup_{x \in S} \langle v, x \rangle \le \langle v, y \rangle - \|v\|^2$$
> Vì $v \neq 0$ nên $\|v\|^2 > 0$, từ đó:
> $$\sup_{x \in S} \langle v, x \rangle < \langle v, y \rangle$$
> Ta có điều phải chứng minh.

> [!cor] (Biểu diễn Tập Lồi Đóng qua Giao các Nửa Không Gian Đóng)
> a) Giao của một họ bất kỳ các nửa không gian đóng trong $\mathbb{R}^n$ là một tập lồi đóng.
> 
> b) Ngược lại, mọi tập con lồi đóng khác rỗng $S \subset \mathbb{R}^n$ bằng đúng giao của tất cả các nửa không gian đóng chứa nó:
> $$S = \bigcap_{\substack{H^- \supseteq S \\ H^- \text{ là nửa không gian đóng}}} H^-$$

> [!prf]
> a) Mỗi nửa không gian đóng trong $\mathbb{R}^n$ có dạng $H^- = \{x \in \mathbb{R}^n \mid \langle c, x \rangle \le \alpha\}$ với $c \neq 0$ và $\alpha \in \mathbb{R}$.
> Vì ánh xạ tuyến tính $x \mapsto \langle c, x \rangle$ là liên tục, nên $H^-$ là một tập đóng và lồi. Do giao của một họ bất kỳ các tập lồi là tập lồi, và giao của một họ các tập đóng là tập đóng, nên giao của một họ bất kỳ các nửa không gian đóng luôn là một tập lồi đóng.
> 
> b) Đặt $M$ là giao của tất cả các nửa không gian đóng chứa $S$:
> $$M = \bigcap_{\substack{H^- \supseteq S \\ H^- \text{ là nửa không gian đóng}}} H^-$$
> - Vì mỗi nửa không gian đóng $H^-$ trong họ đều chứa $S$ ($S \subseteq H^-$), nên hiển nhiên $S \subseteq M$.
> - Ta chứng minh chiều ngược lại bằng phản chứng: Giả sử tồn tại một điểm $y \in M$ nhưng $y \notin S$.
> Vì $S$ là tập lồi đóng khác rỗng trong $\mathbb{R}^n$ và $y \notin S$, áp dụng Định lý Tách Nghiêm ngặt giữa Điểm và Tập Lồi Đóng, tồn tại vectơ $v \in \mathbb{R}^n \setminus \{0\}$ sao cho:
> $$\sup_{x \in S} \langle v, x \rangle < \langle v, y \rangle$$
> Đặt $\alpha = \sup_{x \in S} \langle v, x \rangle \in \mathbb{R}$. Khi đó $\langle v, y \rangle > \alpha$.
> Xét nửa không gian đóng:
> $$H_0^- := \{x \in \mathbb{R}^n \mid \langle v, x \rangle \le \alpha\}$$
> Khi đó:
> 1. Với mọi $x \in S$, theo định nghĩa của $\alpha$ ta có $\langle v, x \rangle \le \alpha \implies S \subseteq H_0^-$. Do đó $H_0^-$ là một trong các nửa không gian đóng tham gia vào phép giao định nghĩa tập $M$.
> 2. Mặt khác, vì $\langle v, y \rangle > \alpha$ nên $y \notin H_0^-$, kéo theo $y \notin M$.
> Điều này mâu thuẫn trực tiếp với giả thiết $y \in M$.
> 
> Mâu thuẫn trên chứng tỏ không tồn tại điểm $y \in M \setminus S$, suy ra $M \subseteq S$.
> Kết hợp cả hai chiều bao hàm, ta kết luận $S = M$.

> [!thm] Định lý Tách Rộng Hai Tập Lồi Rời Nhau
> Cho $C, D \subset \mathbb{R}^n$ là hai tập lồi khác rỗng thỏa mãn $C \cap D = \emptyset$. Khi đó tồn tại vectơ $c \in \mathbb{R}^n \setminus \{0\}$ sao cho:
> $$\inf_{x \in C} \langle c, x \rangle \ge \sup_{y \in D} \langle c, y \rangle$$

> [!prf]
> Xét hiệu Minkowski của hai tập:
> $$S := C - D = \{ x - y \mid x \in C, \, y \in D \}$$
> 
> Ta kiểm tra $S$ là tập lồi thông qua đặc trưng đại số của tập lồi: Với mọi $\lambda \in (0, 1)$, ta có:
> $$\lambda S + (1 - \lambda)S = \lambda(C - D) + (1 - \lambda)(C - D) = \big(\lambda C + (1 - \lambda)C\big) - \big(\lambda D + (1 - \lambda)D\big)$$
> Do $C$ và $D$ là các tập lồi nên $\lambda C + (1 - \lambda)C = C$ và $\lambda D + (1 - \lambda)D = D$. Suy ra:
> $$\lambda S + (1 - \lambda)S = C - D = S$$
> Do đó $S$ là một tập lồi trong $\mathbb{R}^n$.
> 
> Mặt khác, vì $C \cap D = \emptyset$, không tồn tại cặp $(x, y) \in C \times D$ sao cho $x = y$, suy ra $0 \notin S$.
> 
> Xét phần trong tương đối $\operatorname{ri} S$:
> Vì $S$ là tập lồi khác rỗng trong $\mathbb{R}^n$, theo Tính chất Tôpô của Tập Lồi cho Phần trong Tương đối, ta có $\operatorname{ri} S \neq \emptyset$.
> 
> **Trường hợp 1: $0 \notin \overline{S}$.**
> Khi đó $\overline{S}$ là tập lồi đóng và $0 \notin \overline{S}$. Áp dụng trực tiếp Định lý Tách Nghiêm ngặt giữa Điểm và Tập Lồi Đóng cho điểm $0$ và tập $\overline{S}$, tồn tại vectơ $c \in \mathbb{R}^n \setminus \{0\}$ sao cho:
> $$\sup_{s \in \overline{S}} \langle -c, s \rangle < \langle -c, 0 \rangle = 0$$
> Suy ra:
> $$\langle c, s \rangle > 0, \quad \forall s \in S \subset \overline{S}$$
> Lấy $s = x - y$ với $x \in C, y \in D$:
> $$\langle c, x - y \rangle > 0 \implies \langle c, x \rangle > \langle c, y \rangle, \quad \forall x \in C, \, \forall y \in D$$
> Lấy infimum theo $x \in C$ và supremum theo $y \in D$, ta được $\inf_{x \in C} \langle c, x \rangle \ge \sup_{y \in D} \langle c, y \rangle$.
> 
> **Trường hợp 2: $0 \in \overline{S} \setminus \operatorname{ri} S$.**
> Chọn một dãy điểm $\{z_k\} \subset \mathbb{R}^n \setminus \overline{S}$ sao cho $\lim_{k \to \infty} z_k = 0$.
> Với mỗi $k$, vì $z_k \notin \overline{S}$ và $\overline{S}$ lồi đóng, áp dụng Định lý Tách Nghiêm ngặt giữa Điểm và Tập Lồi Đóng, tồn tại vectơ $c_k \neq 0$ sao cho:
> $$\langle c_k, s \rangle > \langle c_k, z_k \rangle, \quad \forall s \in S$$
> Chuẩn hóa các vectơ: đặt $u_k = \frac{c_k}{\|c_k\|}$, ta có $\|u_k\| = 1$ và:
> $$\langle u_k, s \rangle > \langle u_k, z_k \rangle, \quad \forall s \in S$$
> Dãy $\{u_k\}$ nằm trên mặt cầu đơn vị compact $S^{n-1} = \{u \in \mathbb{R}^n \mid \|u\| = 1\}$. Theo định lý Bolzano–Weierstrass, tồn tại dãy con $\{u_{k_j}\}$ hội tụ về một vectơ $c$ với $\|c\| = 1$, do đó $c \neq 0$.
> Cho $j \to \infty$:
> $$\lim_{j \to \infty} \langle u_{k_j}, s \rangle = \langle c, s \rangle$$
> $$\lim_{j \to \infty} \langle u_{k_j}, z_{k_j} \rangle = \langle c, 0 \rangle = 0$$
> Suy ra:
> $$\langle c, s \rangle \ge 0, \quad \forall s \in S$$
> Vì mỗi $s \in S$ có dạng $s = x - y$ với $x \in C$ và $y \in D$, bất đẳng thức trên tương đương với:
> $$\langle c, x - y \rangle \ge 0 \iff \langle c, x \rangle \ge \langle c, y \rangle, \quad \forall x \in C, \, \forall y \in D$$
> Do bất đẳng thức đúng với mọi $x \in C$ và $y \in D$, lấy infimum theo $x \in C$ ở vế trái và supremum theo $y \in D$ ở vế phải, ta thu được:
> $$\inf_{x \in C} \langle c, x \rangle \ge \sup_{y \in D} \langle c, y \rangle$$
> Vậy luôn tồn tại vectơ $c \neq 0$ thỏa mãn điều kiện tách.

> [!def] Siêu phẳng Tựa (Supporting Hyperplane)
> Cho $S$ là một tập con khác rỗng của không gian Euclid $\mathbb{R}^n$ (hoặc không gian định chuẩn $X$). Một siêu phẳng 
> $$H = \{x \in \mathbb{R}^n \mid \langle c, x \rangle = \alpha\} \quad (c \neq 0, \, \alpha \in \mathbb{R})$$
> được gọi là một **siêu phẳng tựa** của $S$ nếu:
> 1. Tập $S$ nằm hoàn toàn về một phía của siêu phẳng $H$, tức là:
>    $$\langle c, x \rangle \le \alpha, \quad \forall x \in S \quad (\text{hoặc } \langle c, x \rangle \ge \alpha, \, \forall x \in S)$$
> 2. Siêu phẳng $H$ tiếp xúc với bao đóng của $S$, tức là tồn tại ít nhất một điểm $x^* \in \overline{S}$ sao cho:
>    $$\langle c, x^* \rangle = \alpha$$
> Khi đó, $\alpha = \sup_{x \in S} \langle c, x \rangle$ (hoặc $\alpha = \inf_{x \in S} \langle c, x \rangle$). Nếu $x^* \in S$, ta nói $H$ là **siêu phẳng tựa của $S$ tại điểm $x^*$**.

> [!prp] Sự Tồn tại của Siêu phẳng Tựa tại Điểm Biên
> Cho $S \subset \mathbb{R}^n$ là một tập lồi khác rỗng. Khi đó, qua mọi điểm biên $x_0 \in \operatorname{bd} S$ (hoặc biên tương đối $x_0 \in \operatorname{rbd} S$), luôn tồn tại ít nhất một siêu phẳng tựa của $S$ đi qua $x_0$.

> [!prf]
> Vì $x_0 \in \operatorname{rbd} S$, ta có $\{x_0\} \cap \operatorname{ri} S = \emptyset$.
> Cả $\{x_0\}$ và $\operatorname{ri} S$ đều là các tập lồi khác rỗng và rời nhau. 
> Áp dụng Định lý Tách Rộng Hai Tập Lồi Rời Nhau, tồn tại vectơ $c \neq 0$ sao cho:
> $$\langle c, x_0 \rangle \ge \sup_{x \in \operatorname{ri} S} \langle c, x \rangle$$
> Vì $\overline{\operatorname{ri} S} = \overline{S}$, lấy supremum trên $\operatorname{ri} S$ cũng bằng supremum trên $\overline{S} \supseteq S$. Do đó:
> $$\langle c, x_0 \rangle \ge \sup_{x \in S} \langle c, x \rangle$$
> Mặt khác, vì $x_0 \in \overline{S}$, ta có $\langle c, x_0 \rangle \le \sup_{x \in S} \langle c, x \rangle$.
> Do đó $\langle c, x_0 \rangle = \sup_{x \in S} \langle c, x \rangle =: \alpha$.
> Vậy siêu phẳng $H = \{x \in \mathbb{R}^n \mid \langle c, x \rangle = \alpha\}$ là siêu phẳng tựa của $S$ đi qua $x_0$.

# Điểm Cực biên và Định lý Biểu diễn Minkowski

> [!def] Điểm Cực biên (Extreme Point)
> Cho $S$ là một tập hợp lồi trong không gian vectơ và $e \in S$. Điểm $e$ được gọi là **điểm cực biên** của $S$ nếu không tồn tại hai điểm phân biệt $x, y \in S$ và vô hướng $\lambda \in (0, 1)$ sao cho:
> $$e = \lambda x + (1 - \lambda)y$$
> Tập hợp tất cả các điểm cực biên của $S$ được ký hiệu là $S_e$ (hoặc $\operatorname{ext}(S)$).

> [!prp] Vị trí Tôpô của Điểm Cực biên đối với Phần trong và Biên
> Cho $S$ là một tập hợp lồi trong không gian định chuẩn $X$ (hoặc $\mathbb{R}^n$). Khi đó:
> 
> a) Nếu $S$ chứa nhiều hơn một điểm, thì điểm cực biên không thể thuộc phần trong tương đối của $S$:
> $$\operatorname{ext}(S) \cap \operatorname{ri} S = \emptyset$$
> Đặc biệt, ta luôn có $\operatorname{ext}(S) \cap \operatorname{int} S = \emptyset$.
> 
> b) Mọi điểm cực biên của $S$ bắt buộc phải nằm trên biên tương đối và biên thông thường của $S$:
> $$\operatorname{ext}(S) \subset \operatorname{rbd} S \subset \operatorname{bd} S$$
> 
> c) Nếu $S$ là tập lồi mở, thì $S$ không có điểm cực biên:
> $$\operatorname{ext}(S) = \emptyset$$

> [!prf]
> a)
> Giả sử phản chứng tồn tại một điểm cực biên $e \in \operatorname{ext}(S)$ thỏa mãn $e \in \operatorname{ri} S$.
> 
> Vì $S$ chứa nhiều hơn một điểm, nên tồn tại điểm $u \in S$ sao cho $u \neq e$.
> Vectơ sai số $v := u - e$ là một vectơ khác không ($v \neq 0$) và song song với không gian affine $\operatorname{aff} S$, tức là $e \pm \varepsilon v \in \operatorname{aff} S$ với mọi $\varepsilon > 0$.
> 
> Theo định nghĩa của phần trong tương đối $\operatorname{ri} S$, tồn tại bán kính $r > 0$ sao cho hình cầu mở tương đối thỏa mãn:
> $$B(e, r) \cap \operatorname{aff} S \subset S$$
> 
> Chọn một số thực $\lambda \in (0, 1)$ đủ nhỏ sao cho $\lambda \|v\| < r$. Đặt:
> $$x = e + \lambda v \quad \text{và} \quad y = e - \lambda v$$
> Khi đó:
> 1. $\|x - e\| = \lambda \|v\| < r$ và $x \in \operatorname{aff} S$, suy ra $x \in S$.
> 2. $\|y - e\| = \lambda \|v\| < r$ và $y \in \operatorname{aff} S$, suy ra $y \in S$.
> 3. Vì $v \neq 0$ và $\lambda > 0$, hai điểm $x$ và $y$ là phân biệt ($x \neq y$).
> 
> Xét tổ hợp lồi với trọng số đối xứng:
> $$\frac{1}{2}x + \frac{1}{2}y = \frac{(e + \lambda v) + (e - \lambda v)}{2} = e$$
> 
> Như vậy, điểm $e$ được biểu diễn thành trung điểm của đoạn thẳng nối hai điểm phân biệt $x, y \in S$. Điều này mâu thuẫn trực tiếp với định nghĩa của điểm cực biên.
> 
> Do đó, $\operatorname{ext}(S) \cap \operatorname{ri} S = \emptyset$.
> Vì $\operatorname{int} S \subset \operatorname{ri} S$, ta suy ra ngay $\operatorname{ext}(S) \cap \operatorname{int} S = \emptyset$.
> 
> b)
> Theo định nghĩa, mọi điểm cực biên $e \in \operatorname{ext}(S)$ đều thuộc $S$.
> Vì $S \subset \overline{S}$, ta có $e \in \overline{S}$.
> 
> - Nếu $S$ chỉ gồm duy nhất một điểm $S = \{e_0\}$, thì $\operatorname{aff} S = \{e_0\}$, $\operatorname{ri} S = \{e_0\}$, và $\operatorname{rbd} S = \overline{S} \setminus \operatorname{ri} S = \emptyset$. Đây là trường hợp suy biến duy nhất.
> - Nếu $S$ chứa từ hai điểm trở lên:
>   Từ kết quả câu a, $e \notin \operatorname{ri} S$.
>   Vì $e \in \overline{S}$ và $e \notin \operatorname{ri} S$, theo định nghĩa của biên tương đối:
>   $$e \in \overline{S} \setminus \operatorname{ri} S = \operatorname{rbd} S$$
>   Do đó $\operatorname{ext}(S) \subset \operatorname{rbd} S$.
> 
> Lại có $\operatorname{int} S \subset \operatorname{ri} S$, nên $\overline{S} \setminus \operatorname{ri} S \subset \overline{S} \setminus \operatorname{int} S = \operatorname{bd} S$.
> Vậy ta thu được chuỗi bao hàm thức:
> $$\operatorname{ext}(S) \subset \operatorname{rbd} S \subset \operatorname{bd} S$$
> 
> c)
> Giả sử $S$ là tập lồi mở, tức là $S = \operatorname{int} S$.
> Theo kết quả của câu a:
> $$\operatorname{ext}(S) \subset S \setminus \operatorname{int} S = S \setminus S = \emptyset$$
> Vậy $\operatorname{ext}(S) = \emptyset$.

> [!prp] Đặc trưng Điểm Cực biên qua Tập Bỏ Điểm
> Cho $S$ là một tập con lồi khác rỗng trong không gian vectơ. Khi đó, một điểm $z \in S$ là điểm cực biên của $S$ khi và chỉ khi tập hiệu $S \setminus \{z\}$ là một tập lồi.

> [!prf]
> Ta chứng minh tính tương đương theo hai chiều:
> 
> Chiều ($\implies$): Giả sử $z \in S$ là một điểm cực biên của $S$. Ta cần chứng minh tập hợp $S \setminus \{z\}$ là tập lồi.
> Lấy tùy ý hai điểm phân biệt $u, v \in S \setminus \{z\}$ và số thực $t \in (0, 1)$. Đặt $w_t = tu + (1 - t)v$.
> Vì $u, v \in S$ và $S$ là tập lồi, nên $w_t \in S$.
> Giả sử phản chứng $w_t \notin S \setminus \{z\}$, điều này buộc $w_t = z$.
> Khi đó ta có biểu diễn $z = tu + (1 - t)v$ với $u, v \in S$ ($u \neq v$) và $t \in (0, 1)$.
> Đẳng thức này mâu thuẫn với giả thiết $z$ là điểm cực biên của $S$.
> Do đó $w_t \neq z$, tức là $w_t \in S \setminus \{z\}$. Vậy $S \setminus \{z\}$ là một tập lồi.
> 
> Chiều ($\impliedby$): Giả sử tập $S \setminus \{z\}$ là tập lồi. Ta cần chứng minh $z$ là điểm cực biên của $S$.
> Giả sử phản chứng $z$ không phải là điểm cực biên của $S$. Khi đó tồn tại hai điểm phân biệt $x, y \in S$ ($x \neq y$) và $\lambda \in (0, 1)$ sao cho:
> $$z = \lambda x + (1 - \lambda)y$$
> Vì $\lambda \in (0, 1)$ và $x \neq y$, nên cả hai đầu mút đều không thể trùng với $z$ (nếu $x = z$ thì $(1 - \lambda)z = (1 - \lambda)y \implies y = z = x$, mâu thuẫn).
> Do đó $x \in S \setminus \{z\}$ và $y \in S \setminus \{z\}$.
> Vì giả thiết $S \setminus \{z\}$ là tập lồi, nên toàn bộ đoạn thẳng nối $x$ và $y$ phải nằm trong $S \setminus \{z\}$:
> $$\lambda x + (1 - \lambda)y \in S \setminus \{z\}$$
> Suy ra $z \in S \setminus \{z\}$, mâu thuẫn hiển nhiên.
> Vậy $z$ phải là điểm cực biên của $S$.

> [!prp] Bổ đề Kế thừa Điểm Cực biên trên Siêu phẳng Tựa
> Cho $S$ là một tập lồi và $H_c^\alpha = \{ x \in X \mid \langle c, x \rangle = \alpha \}$ là một siêu phẳng tựa của $S$ (với $c \neq 0$ và $\langle c, x \rangle \le \alpha$ với mọi $x \in S$). Khi đó, một điểm $z \in S \cap H_c^\alpha$ là điểm cực biên của $S$ khi và chỉ khi $z$ là điểm cực biên của vết cắt $S \cap H_c^\alpha$.

> [!prf]
> Chiều ($\implies$): Giả sử $z \in S \cap H_c^\alpha$ là một điểm cực biên của $S$.
> Giả sử phản chứng $z$ không phải là điểm cực biên của tập con $S \cap H_c^\alpha$.
> Theo định nghĩa điểm cực biên, tồn tại hai điểm phân biệt $x, y \in S \cap H_c^\alpha$ và $t \in (0, 1)$ sao cho:
> $$z = tx + (1 - t)y \in (x, y)$$
> Vì $x, y \in S \cap H_c^\alpha \subset S$, nên đoạn thẳng mở $(x, y) \subset S$.
> Suy ra $z$ là tổ hợp lồi ngặt của hai điểm $x, y \in S$, điều này mâu thuẫn với giả thiết $z$ là điểm cực biên của $S$.
> Vậy $z$ phải là điểm cực biên của $S \cap H_c^\alpha$.
> 
> Chiều ($\impliedby$): Giả sử $z$ là một điểm cực biên của $S \cap H_c^\alpha$. Ta cần chứng minh $z$ cũng là điểm cực biên của $S$.
> Giả sử phản chứng $z$ không phải là điểm cực biên của $S$. Khi đó tồn tại hai điểm phân biệt $x, y \in S$ và $t \in (0, 1)$ sao cho:
> $$z = tx + (1 - t)y$$
> 
> Vì $H_c^\alpha$ là siêu phẳng tựa của $S$, ta có $\langle c, u \rangle \le \alpha$ với mọi $u \in S$. Đặc biệt:
> $$\langle c, x \rangle \le \alpha \quad \text{và} \quad \langle c, y \rangle \le \alpha$$
> 
> Do $z \in H_c^\alpha$, ta có $\langle c, z \rangle = \alpha$. Lấy tích vô hướng hai vế với vectơ $c$:
> $$\alpha = \langle c, z \rangle = \langle c, tx + (1 - t)y \rangle = t\langle c, x \rangle + (1 - t)\langle c, y \rangle$$
> 
> Nếu có ít nhất một trong hai giá trị $\langle c, x \rangle$ hoặc $\langle c, y \rangle$ nhỏ hơn hẳn $\alpha$ (chẳng hạn $\langle c, x \rangle < \alpha$ như trường hợp $x \notin H_c^\alpha$), thì vì $t > 0$ và $1 - t > 0$, ta suy ra:
> $$\alpha = t\langle c, x \rangle + (1 - t)\langle c, y \rangle < t\alpha + (1 - t)\alpha = \alpha$$
> Đây là điều mâu thuẫn vô lý ($\alpha < \alpha$).
> 
> Do đó, bắt buộc phải xảy ra đồng thời dấu bằng:
> $$\langle c, x \rangle = \alpha \quad \text{và} \quad \langle c, y \rangle = \alpha$$
> Điều này có nghĩa là cả hai điểm $x$ và $y$ đều thuộc siêu phẳng $H_c^\alpha$, kéo theo $x, y \in S \cap H_c^\alpha$.
> 
> Như vậy, ta có $z = tx + (1 - t)y$ với hai điểm phân biệt $x, y \in S \cap H_c^\alpha$ và $t \in (0, 1)$.
> Điều này mâu thuẫn trực tiếp với giả thiết $z$ là điểm cực biên của $S \cap H_c^\alpha$.
> 
> Mâu thuẫn trên chứng tỏ $z$ bắt buộc phải là điểm cực biên của $S$.

> [!thm] Định lý Tồn tại Điểm Cực biên trên Siêu phẳng Tựa
> Mọi siêu phẳng tựa của một tập lồi compact khác rỗng trong không gian Euclid đều chứa ít nhất một điểm cực biên của tập hợp đó.

> [!prf]
> Cho $S$ là một tập con lồi compact khác rỗng của không gian Euclid $X$.
> Xét $H_c^\alpha = \{ x \in X \mid \langle c, x \rangle = \alpha \}$ là một siêu phẳng tựa của $S$ với vectơ pháp tuyến $c \neq 0$ và:
> $$\langle c, x \rangle \le \alpha, \quad \forall x \in S$$
> 
> Theo định nghĩa của siêu phẳng tựa, tồn tại một điểm tiếp xúc $x^* \in \overline{S}$ sao cho $\langle c, x^* \rangle = \alpha$.
> Vì $S$ là tập compact, $S$ là tập đóng nên $\overline{S} = S$, do đó $x^* \in S$.
> 
> Xét tập vết cắt $F := S \cap H_c^\alpha$:
> 1. Vì $x^* \in S$ và $\langle c, x^* \rangle = \alpha$, ta có $x^* \in F$, nên $F \neq \emptyset$.
> 2. Giao của hai tập lồi ($S$ và siêu phẳng $H_c^\alpha$) là một tập lồi.
> 3. Vì $S$ compact và $H_c^\alpha$ đóng, nên $F$ là tập con đóng của một tập compact, do đó $F$ là một tập compact.
> 
> Vì $F$ là một tập lồi compact khác rỗng trong không gian Euclid, hàm khoảng cách hoặc một dạng tuyến tính liên tục luôn đạt cực trị trên $F$, bảo đảm $F$ có ít nhất một điểm cực biên $s_e \in F$ (tức là $s_e$ là điểm cực biên của vết cắt $S \cap H_c^\alpha$).
> 
> Áp dụng trực tiếp Bổ đề Kế thừa Điểm Cực biên trên Siêu phẳng Tựa:
> Do $H_c^\alpha$ là siêu phẳng tựa của $S$ và $s_e \in S \cap H_c^\alpha$ là điểm cực biên của $S \cap H_c^\alpha$, ta suy ra $s_e$ cũng chính là một điểm cực biên của $S$.
> 
> Đồng thời, vì $s_e \in F \subset H_c^\alpha$, điểm cực biên $s_e$ này thuộc siêu phẳng tựa $H_c^\alpha$.
> Vậy siêu phẳng tựa $H_c^\alpha$ chứa ít nhất một điểm cực biên của $S$.

> [!thm] Định lý Biểu diễn Minkowski (Minkowski's Representation Theorem)
> Cho $S$ là một tập con lồi compact khác rỗng trong không gian Euclid $\mathbb{R}^n$. Khi đó, tập các điểm cực biên $\operatorname{ext}(S)$ là khác rỗng và $S$ bằng đúng bao lồi của các điểm cực biên của nó:
> $$S = \operatorname{co}(\operatorname{ext}(S))$$

> [!prf]
> Ta tiến hành chứng minh bằng phương pháp quy nạp theo số chiều của không gian affine sinh bởi $S$, đặt $k = \dim(\operatorname{aff} S) \le n$.
> 
> Cơ sở quy nạp ($k = 0$):
> Nếu $\dim(\operatorname{aff} S) = 0$, tập $S$ chỉ gồm duy nhất một điểm: $S = \{x_0\}$.
> Khi đó điểm duy nhất này hiển nhiên là điểm cực biên, $\operatorname{ext}(S) = \{x_0\}$, và $\operatorname{co}(\operatorname{ext}(S)) = \{x_0\} = S$. Khẳng định đúng.
> 
> Giả thiết quy nạp:
> Giả sử định lý đúng với mọi tập lồi compact có số chiều không gian affine nhỏ hơn $k$ (với $k \ge 1$).
> 
> Bước quy nạp:
> Xét tập lồi compact khác rỗng $S$ với $\dim(\operatorname{aff} S) = k$. Không mất tính tổng quát, bằng một phép tịnh tiến vectơ, ta có thể xem không gian affine sinh bởi $S$ trùng với $\mathbb{R}^k$.
> 
> Hiển nhiên $\operatorname{ext}(S) \subset S$. Vì $S$ là tập lồi, theo định nghĩa bao lồi ta luôn có:
> $$\operatorname{co}(\operatorname{ext}(S)) \subset S$$
> Ta cần chứng minh chiều ngược lại: với mọi $x \in S$, ta đều có $x \in \operatorname{co}(\operatorname{ext}(S))$.
> 
> **Trường hợp 1: $x$ thuộc biên tương đối của $S$ ($x \in \operatorname{rbd} S$).**
> Theo Định lý Tách Rộng Hai Tập Lồi Rời Nhau (áp dụng cho tập $\{x\}$ và $\operatorname{ri} S$), tồn tại một siêu phẳng tựa $H_c^\alpha$ của $S$ đi qua điểm $x$.
> Xét vết cắt $F = S \cap H_c^\alpha$:
> 1. Vì $x \in S \cap H_c^\alpha$, tập $F \neq \emptyset$.
> 2. Giao của tập lồi compact $S$ với siêu phẳng đóng $H_c^\alpha$ là một tập lồi compact.
> 3. Vì $F \subset H_c^\alpha$, ta có:
>    $$\dim(\operatorname{aff} F) \le \dim(H_c^\alpha) = k - 1 < k$$
> Áp dụng giả thiết quy nạp cho tập lồi compact $F$, ta có:
> $$F = \operatorname{co}(\operatorname{ext}(F))$$
> Do $x \in F$, điểm $x$ được biểu diễn thành tổ hợp lồi của các điểm thuộc $\operatorname{ext}(F)$:
> $$x \in \operatorname{co}(\operatorname{ext}(F))$$
> Mặt khác, áp dụng Bổ đề Kế thừa Điểm Cực biên trên Siêu phẳng Tựa, mọi điểm cực biên của vết cắt $S \cap H_c^\alpha$ đều là điểm cực biên của $S$:
> $$\operatorname{ext}(F) = \operatorname{ext}(S \cap H_c^\alpha) \subset \operatorname{ext}(S)$$
> Từ đó suy ra:
> $$x \in \operatorname{co}(\operatorname{ext}(F)) \subset \operatorname{co}(\operatorname{ext}(S))$$
> 
> **Trường hợp 2: $x$ thuộc phần trong tương đối của $S$ ($x \in \operatorname{ri} S$).**
> Nếu $S$ chỉ gồm một điểm, trường hợp này đã được giải quyết ở cơ sở quy nạp. Giả sử $S$ chứa nhiều hơn một điểm, do đó tồn tại một điểm khác $y \in S$ ($y \neq x$).
> Xét đường thẳng đi qua hai điểm $x$ và $y$ trong $\operatorname{aff} S$:
> $$L = \{ x + t(y - x) \mid t \in \mathbb{R} \}$$
> Vì $S$ là tập compact (đóng và bị chặn) và $x \in \operatorname{ri} S$, giao của đường thẳng $L$ với $S$ là một đoạn thẳng đóng bị chặn $[u, v]$ với $u \neq v$:
> $$L \cap S = [u, v]$$
> trong đó hai đầu mút $u, v$ bắt buộc phải thuộc biên tương đối của $S$, tức là $u, v \in \operatorname{rbd} S$.
> Vì $x$ nằm giữa đoạn thẳng nối $u$ và $v$, tồn tại $\lambda \in (0, 1)$ sao cho:
> $$x = \lambda u + (1 - \lambda)v$$
> Theo kết quả đã chứng minh ở Trường hợp 1, vì $u, v \in \operatorname{rbd} S$, ta có:
> $$u \in \operatorname{co}(\operatorname{ext}(S)) \quad \text{và} \quad v \in \operatorname{co}(\operatorname{ext}(S))$$
> Vì bao lồi $\operatorname{co}(\operatorname{ext}(S))$ là một tập lồi, nên tổ hợp lồi của hai phần tử $u, v$ cũng phải thuộc tập lồi đó:
> $$x = \lambda u + (1 - \lambda)v \in \operatorname{co}(\operatorname{ext}(S))$$
> 
> Kết hợp cả hai trường hợp, ta có $S \subset \operatorname{co}(\operatorname{ext}(S))$.
> Vì $S \neq \emptyset$, tập $\operatorname{ext}(S)$ bắt buộc phải khác rỗng (nếu $\operatorname{ext}(S) = \emptyset$ thì $\operatorname{co}(\operatorname{ext}(S)) = \emptyset \neq S$).
> 
> Vậy $S = \operatorname{co}(\operatorname{ext}(S))$.

# Nón Đối cực, Nón Pháp tuyến và Nón Tiếp xúc

> [!def] (Nón Đối cực)
> Cho nón con $K \subset \mathbb{R}^n$ khác rỗng. Ta gọi tập:
> $$K^* := \{ y \in \mathbb{R}^n \mid \langle y, x \rangle \le 0, \;\forall x \in K \}$$
> là **nón đối cực** của nón con $K$.

> [!prp] (Tính chất Cơ bản của Nón Đối cực)
> Cho $K, H \subset \mathbb{R}^n$ là các tập khác rỗng. Khi đó:
> 
> a) $K^*$ luôn là một nón lồi đóng có đỉnh tại gốc tọa độ $0$.
> 
> b) $K \subset K^{**}$, trong đó $K^{**} := (K^*)^*$ là nón đối cực của $K^*$.
> 
> c) Nếu $K \subset H$ thì $H^* \subset K^*$ (tính đảo thứ tự bao hàm).
> 
> d) Nếu $K$ và $H$ là các nón thì $(K + H)^* \subset K^* \cap H^*$.
> 
> e) Nếu $K$ là nón lồi thì $K^{**} \subset \overline{K}$.
> Đặc biệt, nếu $K$ là nón lồi đóng chứa gốc tọa độ $0$ thì $K^{**} = K$ (Định lý Lưỡng cực - Bipolar Theorem).

> [!prf]
> a)
> - **Tính nón:** Lấy $y \in K^*$ và $\lambda > 0$. Với mọi $x \in K$, do $\langle y, x \rangle \le 0$ nên $\langle \lambda y, x \rangle = \lambda \langle y, x \rangle \le 0$, suy ra $\lambda y \in K^*$. Do đó $K^*$ là một nón.
> - **Tính lồi:** Áp dụng đặc trưng nón lồi, ta kiểm tra điều kiện $K^* + K^* \subseteq K^*$. Lấy tùy ý $y_1, y_2 \in K^*$. Với mọi $x \in K$, theo định nghĩa ta có $\langle y_1, x \rangle \le 0$ và $\langle y_2, x \rangle \le 0$. Nhờ tính tuyến tính của tích vô hướng:
> $$\langle y_1 + y_2, x \rangle = \langle y_1, x \rangle + \langle y_2, x \rangle \le 0 + 0 = 0, \quad \forall x \in K$$
> Suy ra $y_1 + y_2 \in K^* \implies K^* + K^* \subseteq K^*$. Vậy $K^*$ là tập lồi.
> - **Tính đóng:** Với mỗi $x \in K$, phiếm hàm $y \mapsto \langle y, x \rangle$ là liên tục, nên nửa không gian $H_x^- = \{y \in \mathbb{R}^n \mid \langle y, x \rangle \le 0\}$ là tập đóng. Vì $K^* = \bigcap_{x \in K} H_x^-$ là giao của một họ các tập đóng nên $K^*$ đóng. Đồng thời $0 \in K^*$ hiển nhiên.
> 
> b)
> Lấy $x \in K$ tùy ý. Với mọi $y \in K^*$, theo định nghĩa nón đối cực ta có $\langle x, y \rangle = \langle y, x \rangle \le 0$. Bất đẳng thức này đúng với mọi $y \in K^*$, do đó theo định nghĩa của $(K^*)^*$ ta có $x \in (K^*)^* = K^{**}$. Vậy $K \subset K^{**}$.
> 
> c)
> Giả sử $K \subset H$. Lấy tùy ý $y \in H^*$. Theo định nghĩa, $\langle y, u \rangle \le 0$ với mọi $u \in H$. Vì $K \subset H$, bất đẳng thức trên cũng đúng với mọi $u \in K$, tức là $\langle y, u \rangle \le 0$ với mọi $u \in K$. Suy ra $y \in K^*$. Vậy $H^* \subset K^*$.
> 
> d)
> Giả sử $K$ và $H$ là các nón. 
> Do $0 \in \overline{K}$ và $0 \in \overline{H}$ (hoặc các nón chứa $0$), ta luôn có $K \subset K + H$ và $H \subset K + H$. 
> Áp dụng trực tiếp tính chất đảo thứ tự bao hàm ở câu c:
> - $K \subset K + H \implies (K + H)^* \subset K^*$.
> - $H \subset K + H \implies (K + H)^* \subset H^*$.
> Lấy giao hai vế ta được $(K + H)^* \subset K^* \cap H^*$.
> 
> e)
> Giả sử $K$ là nón lồi. Bao đóng $\overline{K}$ là một nón lồi đóng chứa gốc $0$.
> Giả sử phản chứng tồn tại $z \in K^{**}$ nhưng $z \notin \overline{K}$.
> Áp dụng Định lý Tách Nghiêm ngặt giữa Điểm và Tập Lồi Đóng cho điểm $z$ và tập lồi đóng $\overline{K}$, tồn tại vectơ $c \in \mathbb{R}^n \setminus \{0\}$ sao cho:
> $$\sup_{x \in \overline{K}} \langle c, x \rangle < \langle c, z \rangle$$
> Vì $K \subset \overline{K}$, ta có $\sup_{x \in K} \langle c, x \rangle \le \sup_{x \in \overline{K}} \langle c, x \rangle < \langle c, z \rangle$.
> Do $K$ là nón:
> - Nếu tồn tại $x_0 \in K$ sao cho $\langle c, x_0 \rangle > 0$, thì $\sup_{\lambda > 0} \langle c, \lambda x_0 \rangle = +\infty$, mâu thuẫn với việc bị chặn trên bởi $\langle c, z \rangle$.
> Do đó, bắt buộc $\langle c, x \rangle \le 0$ với mọi $x \in K$, suy ra $c \in K^*$.
> - Vì $0 \in \overline{K}$ nên $\sup_{x \in \overline{K}} \langle c, x \rangle \ge \langle c, 0 \rangle = 0$. Kết hợp với bất đẳng thức tách ta suy ra:
> $$0 \le \sup_{x \in \overline{K}} \langle c, x \rangle < \langle c, z \rangle \iff \langle c, z \rangle > 0$$
> Mặt khác, vì $c \in K^*$ và $z \in K^{**} = (K^*)^*$, theo định nghĩa bắt buộc phải có $\langle c, z \rangle \le 0$.
> Mâu thuẫn này chứng tỏ không tồn tại ${} z \in K^{**} \setminus \overline{K} {}$, tức là $K^{**} \subset \overline{K}$.
> 
> *Hệ quả:* Khi $K$ là nón lồi đóng chứa $0$, ta có $\overline{K} = K$. Kết hợp câu b ($K \subset K^{**}$) và câu e ($K^{**} \subset \overline{K} = K$), ta suy ra ngay đẳng thức lưỡng cực $K^{**} = K$.

> [!exm] (Tìm Nón Đối Cực trong Không Gian Hai Chiều)
> Trong không gian $\mathbb{R}^2$, hãy tìm nón đối cực của nón con $K = \{(0, 2), (1, 0)\}$.
> 
> *Lời giải:*
> Theo định nghĩa:
> $$K^* = \{ y = (y_1, y_2) \in \mathbb{R}^2 \mid \langle y, (0, 2) \rangle \le 0 \text{ và } \langle y, (1, 0) \rangle \le 0 \}$$
> Khai triển tích vô hướng:
> $$\begin{cases} 0 \cdot y_1 + 2 \cdot y_2 \le 0 \\ 1 \cdot y_1 + 0 \cdot y_2 \le 0 \end{cases} \iff \begin{cases} y_2 \le 0 \\ y_1 \le 0 \end{cases}$$
> Vậy $K^* = \mathbb{R}_- \times \mathbb{R}_- = \{ (y_1, y_2) \in \mathbb{R}^2 \mid y_1 \le 0, \, y_2 \le 0 \}$ (tương ứng với góc phần tư thứ ba trong mặt phẳng tọa độ).

> [!def] (Nón Pháp tuyến)
> Cho tập lồi $S \subset \mathbb{R}^n$ và $z \in S$. Ta gọi vectơ $v \in \mathbb{R}^n$ thỏa mãn $\langle v, x - z \rangle \le 0$ với mọi $x \in S$ là **vectơ pháp tuyến** của $S$ tại $z$.
> Ta ký hiệu $N_S(z)$ là tập tất cả các vectơ pháp tuyến của $S$ tại $z$:
> $$N_S(z) := \{ v \in \mathbb{R}^n \mid \langle v, x - z \rangle \le 0, \;\forall x \in S \}$$
> Ta quy ước $N_S(z) = \emptyset$ nếu $z \notin S$.
> 
> *Nhận xét:* $N_S(z) = (S - z)^*$.

> [!prp] (Tính chất Cơ bản của Nón Pháp tuyến)
> Cho $S \subset \mathbb{R}^n$ là một tập lồi và $z \in S$:
> 
> a) $N_S(z)$ là một nón lồi đóng có đỉnh tại gốc tọa độ $0$.
> 
> b) Nếu $z \in \operatorname{int} S$, thì $N_S(z) = \{0\}$.
> 
> c) (Tính đảo thứ tự bao hàm) Nếu $S_1, S_2$ là hai tập lồi thỏa mãn $S_1 \subset S_2$ và $z \in S_1$, thì:
> $$N_{S_2}(z) \subset N_{S_1}(z)$$
> 
> d) (Trường hợp $S$ là một nón lồi $K$) Cho $K$ là một nón lồi và $x \in K$:
> - Tại đỉnh nón ($x = 0$): $N_K(0) = K^*$.
> - Tại điểm $x \in K$ bất kỳ:
> $$v \in N_K(x) \iff v \in K^* \quad \text{và} \quad \langle v, x \rangle = 0$$

> [!prf]
> a) Vì $N_S(z) = (S - z)^*$, tính chất này suy ra trực tiếp từ tính chất của nón đối cực ứng với tập khác rỗng $S - z$.
> 
> b) Giả sử $z \in \operatorname{int} S$. Khi đó tồn tại $\varepsilon > 0$ sao cho hình cầu mở $B(z, \varepsilon) \subset S$. Lấy tùy ý vectơ $v \in N_S(z)$. Với mọi vectơ đơn vị $u \in \mathbb{R}^n$ ($\|u\| = 1$), điểm $x = z + \frac{\varepsilon}{2}u \in B(z, \varepsilon) \subset S$. Thay vào định nghĩa nón pháp tuyến:
> $$\left\langle v, \left(z + \frac{\varepsilon}{2}u\right) - z \right\rangle \le 0 \iff \frac{\varepsilon}{2}\langle v, u \rangle \le 0 \implies \langle v, u \rangle \le 0$$
> Nếu $v \neq 0$, ta chọn hướng $u = \frac{v}{\|v\|}$, thu được $\|v\| \le 0 \implies v = 0$. Ngược lại, hiển nhiên $0 \in N_S(z)$. Vậy $N_S(z) = \{0\}$.
> 
> c) Vì $S_1 \subset S_2$ nên $S_1 - z \subset S_2 - z$. Áp dụng tính chất đảo thứ tự bao hàm của nón đối cực:
> $$N_{S_2}(z) = (S_2 - z)^* \subset (S_1 - z)^* = N_{S_1}(z)$$
> 
> d) 
> Khi $x = 0$: Theo định nghĩa $N_K(0) = (K - 0)^* = K^*$.
> Khi $x \in K$ bất kỳ:
> **(Chiều $(\implies)$:** Giả sử $v \in N_K(x)$, tức là $\langle v, y - x \rangle \le 0$ với mọi $y \in K$.
> -  Chọn $y = 0 \in \overline{K}$ (hoặc lấy $y \to 0$): $\langle v, -x \rangle \le 0 \implies \langle v, x \rangle \ge 0$.
> - Chọn $y = 2x \in K$: $\langle v, 2x - x \rangle \le 0 \implies \langle v, x \rangle \le 0$.
> Từ hai bất đẳng thức trên suy ra $\langle v, x \rangle = 0$.
> Khi đó, với mọi $y \in K$: $\langle v, y - x \rangle = \langle v, y \rangle - \langle v, x \rangle = \langle v, y \rangle \le 0 \implies v \in K^*$.
>  
> **Chiều $(\impliedby)$:** Giả sử $v \in K^*$ và $\langle v, x \rangle = 0$. Khi đó với mọi $y \in K$:
>     $$\langle v, y - x \rangle = \langle v, y \rangle - \langle v, x \rangle = \langle v, y \rangle - 0 \le 0$$
>     Theo định nghĩa, điều này chứng tỏ $v \in N_K(x)$.

> [!prp] (Nón Pháp tuyến của Tích Descartes và Tổng Minkowski)
> Cho $S_1 \subset \mathbb{R}^n$ và $S_2 \subset \mathbb{R}^p$ là hai tập lồi. Với $(z_1, z_2) \in S_1 \times S_2$, ta có các khẳng định sau:
> 
> a) $N_{S_1 \times S_2}(z_1, z_2) = N_{S_1}(z_1) \times N_{S_2}(z_2)$.
> 
> b) Nếu $n = p$ thì $N_{S_1 + S_2}(z_1 + z_2) = N_{S_1}(z_1) \cap N_{S_2}(z_2)$.

> [!prf]
> a) Lấy vectơ $v = (v_1, v_2) \in \mathbb{R}^n \times \mathbb{R}^p$.
> Theo định nghĩa, $v \in N_{S_1 \times S_2}(z_1, z_2)$ khi và chỉ khi với mọi $x_1 \in S_1$ và $x_2 \in S_2$:
> $$\langle (v_1, v_2), (x_1, x_2) - (z_1, z_2) \rangle \le 0 \iff \langle v_1, x_1 - z_1 \rangle + \langle v_2, x_2 - z_2 \rangle \le 0$$
> - Nếu $v \in N_{S_1 \times S_2}(z_1, z_2)$: Cố định $x_2 = z_2 \in S_2$, ta được $\langle v_1, x_1 - z_1 \rangle \le 0$ với mọi $x_1 \in S_1 \implies v_1 \in N_{S_1}(z_1)$. Cố định $x_1 = z_1 \in S_1$, ta được $\langle v_2, x_2 - z_2 \rangle \le 0$ với mọi $x_2 \in S_2 \implies v_2 \in N_{S_2}(z_2)$. Suy ra $v \in N_{S_1}(z_1) \times N_{S_2}(z_2)$.
> - Ngược lại, nếu $v_1 \in N_{S_1}(z_1)$ và $v_2 \in N_{S_2}(z_2)$, hiển nhiên tổng hai tích vô hướng luôn $\le 0$, suy ra $v \in N_{S_1 \times S_2}(z_1, z_2)$.
> 
> b)
> Giả sử $v \in N_{S_1}(z_1) \cap N_{S_2}(z_2)$. Với mỗi $x \in S_1 + S_2$, tồn tại $x_1 \in S_1, x_2 \in S_2$ sao cho $x = x_1 + x_2$. Khi đó:
> $$\langle v, x - (z_1 + z_2) \rangle = \langle v, x_1 - z_1 \rangle + \langle v, x_2 - z_2 \rangle \le 0 + 0 = 0$$
> Suy ra $v \in N_{S_1 + S_2}(z_1 + z_2)$.
> 
> Ngược lại, giả sử $v \in N_{S_1 + S_2}(z_1 + z_2)$. Với mỗi $x_1 \in S_1$, xét điểm $x_1 + z_2 \in S_1 + S_2$. Khi đó:
> $$\langle v, (x_1 + z_2) - (z_1 + z_2) \rangle \le 0 \iff \langle v, x_1 - z_1 \rangle \le 0 \implies v \in N_{S_1}(z_1)$$
> Tương tự, với mỗi $x_2 \in S_2$, xét điểm $z_1 + x_2 \in S_1 + S_2$, ta được $\langle v, x_2 - z_2 \rangle \le 0 \implies v \in N_{S_2}(z_2)$.
> Do đó $v \in N_{S_1}(z_1) \cap N_{S_2}(z_2)$.

> [!prp] (Đặc trưng Điểm Biên qua Nón Pháp tuyến)
> Cho $S \subset \mathbb{R}^n$ là một tập lồi và $z \in S$. Khi đó:
> $$z \in \operatorname{bd} S \iff N_S(z) \neq \{0\}$$
> (nghĩa là $N_S(z)$ là một nón không tầm thường).

> [!prf]
> **Chiều $(\impliedby)$:**
> Giả sử $N_S(z) \neq \{0\}$.
> Nếu $z \in \operatorname{int} S$, theo Tính chất Cơ bản của Nón Pháp tuyến ta phải có $N_S(z) = \{0\}$, điều này mâu thuẫn với giả thiết $N_S(z) \neq \{0\}$.
> Do đó $z \notin \operatorname{int} S$. Vì $z \in S \subset \overline{S}$, theo định nghĩa tôpô của biên ta có:
> $$z \in \overline{S} \setminus \operatorname{int} S = \operatorname{bd} S$$
> 
> **Chiều $(\implies)$:**
> Giả sử $z \in \operatorname{bd} S$.
> Theo Mệnh đề Sự tồn tại của Siêu phẳng Tựa tại Điểm Biên, luôn tồn tại ít nhất một siêu phẳng tựa của $S$ đi qua điểm $z$. Nghĩa là tồn tại vectơ pháp tuyến $c \in \mathbb{R}^n \setminus \{0\}$ sao cho:
> $$\langle c, x \rangle \le \langle c, z \rangle, \quad \forall x \in S \iff \langle c, x - z \rangle \le 0, \quad \forall x \in S$$
> Bất đẳng thức này chứng tỏ $c \in N_S(z)$. Vì $c \neq 0$, nón $N_S(z)$ chứa phần tử khác không, tức là $N_S(z) \neq \{0\}$.

> [!def] (Hướng Chấp nhận được)
> Cho tập $S \subset \mathbb{R}^n$ và $z \in S$. Ta gọi vectơ $d \in \mathbb{R}^n \setminus \{0\}$ là **hướng chấp nhận được** (feasible direction) của $S$ tại $z$ nếu tồn tại số $\bar{t} > 0$ sao cho:
> $$z + td \in S, \quad \forall t \in (0, \bar{t}]$$
> Ta ký hiệu $F_S(z)$ là tập tất cả các hướng chấp nhận được của $S$ tại $z$.

> [!def] (Vectơ Tiếp xúc và Nón Tiếp xúc)
> Cho tập lồi $S \subset \mathbb{R}^n$ và $z \in S$. Ta gọi vectơ $d \in \mathbb{R}^n \setminus \{0\}$ là **vectơ tiếp xúc** của $S$ tại $z$ nếu tồn tại một dãy $\{x_k\} \subset S$ hội tụ về $z$ và một dãy số dương $\{t_k\}$ hội tụ về $0$ sao cho:
> $$d = \lim_{k \to \infty} \frac{x_k - z}{t_k}$$
> Nón sinh bởi tập hợp tất cả các vectơ tiếp xúc hợp với $\{0\}$ được gọi là **nón tiếp xúc** (tangent cone) của $S$ tại $z$, ký hiệu là $T_S(z)$.

> [!prp] (Quan hệ Đối ngẫu giữa Nón Tiếp xúc và Nón Pháp tuyến)
> Cho $S \subset \mathbb{R}^n$ là tập lồi và $z \in S$. Khi đó nón tiếp xúc chính là bao đóng của nón sinh bởi các hướng chấp nhận được, và là nón đối ngẫu của nón pháp tuyến:
> $$T_S(z) = \overline{F_S(z)} = (N_S(z))^*$$

> [!prf]
> Ta có mối liên hệ $N_S(z) = (S - z)^*$.
> 1. Tập hợp các hướng chấp nhận được $F_S(z) \cup \{0\}$ chính là nón sinh bởi tập hợp $S - z$:
> $$F_S(z) \cup \{0\} = \operatorname{con}(S - z) = \{\lambda(x - z) \mid \lambda \ge 0, \, x \in S\}$$
> Nón đối cực của một tập hợp trùng với nón đối cực của nón sinh bởi nó:
> $$(F_S(z))^* = (S - z)^* = N_S(z)$$
> 2. Vì $S$ là tập lồi, nón $F_S(z) \cup \{0\}$ là một nón lồi chứa gốc $0$. Áp dụng Định lý Lưỡng cực (Bipolar Theorem) cho nón lồi này, bao đóng của nó chính là đối cực của đối cực:
> $$\overline{F_S(z)} = ((F_S(z))^*)^* = (N_S(z))^*$$
> 3. Mặt khác, xét định nghĩa dãy số của nón tiếp xúc: $d \in T_S(z) \iff$ tồn tại $x_k \in S, t_k > 0, t_k \to 0$ sao cho $\frac{x_k - z}{t_k} \to d$. Do mỗi $\frac{x_k - z}{t_k} \in F_S(z)$, điểm $d$ chính là điểm giới hạn của một dãy thuộc $F_S(z)$, dẫn đến $T_S(z) = \overline{F_S(z)}$.
> 
> Vậy $T_S(z) = \overline{F_S(z)} = (N_S(z))^*$.

> [!prp] (Tính chất Cơ bản của Nón Tiếp xúc)
> Cho $S \subset \mathbb{R}^n$ là một tập lồi và $z \in S$:
> 
> a) $T_S(z)$ luôn là một nón lồi đóng có đỉnh tại gốc tọa độ $0$.
> 
> b) (Tính bảo toàn thứ tự bao hàm thuận) Nếu $S_1, S_2 \subset \mathbb{R}^n$ là các tập lồi thỏa mãn $S_1 \subset S_2$ và $z \in S_1$, thì:
> $$T_{S_1}(z) \subset T_{S_2}(z)$$
> 
> c) (Phân hóa theo vị trí tôpô của điểm mốc $z$):
> - Nếu $z \in \operatorname{int} S$, thì:
> $$T_S(z) = \mathbb{R}^n$$
> - Nếu $z \in \operatorname{bd} S$, thì:
> $$T_S(z) \neq \mathbb{R}^n$$
> 
> d) (Tích Descartes) Cho $S_1 \subset \mathbb{R}^n$ và $S_2 \subset \mathbb{R}^p$ là hai tập lồi. Với $(z_1, z_2) \in S_1 \times S_2$, ta có:
> $$T_{S_1 \times S_2}(z_1, z_2) = T_{S_1}(z_1) \times T_{S_2}(z_2)$$
> 
> e) (Trường hợp $S$ là một nón lồi $K$):
> - Tại đỉnh nón ($z = 0$):
> $$T_K(0) = \overline{K} \quad (\text{đặc biệt, nếu } K \text{ đóng thì } T_K(0) = K)$$
> - Tại điểm $x \in K$ bất kỳ:
> $$T_K(x) = \{d \in \mathbb{R}^n \mid \langle v, d \rangle \le 0, \;\forall v \in N_K(x)\}$$

> [!prf]
> a) Theo hệ thức đối ngẫu, $T_S(z) = (N_S(z))^*$. Do nón đối cực của bất kỳ tập hợp nào trong $\mathbb{R}^n$ luôn là một nón lồi đóng có đỉnh tại gốc $0$, ta suy ra ngay $T_S(z)$ là một nón lồi đóng chứa $0$.
> 
> b) Giả sử $S_1 \subset S_2$ và $z \in S_1$. Áp dụng tính chất đảo thứ tự bao hàm của nón pháp tuyến:
> $$N_{S_2}(z) \subset N_{S_1}(z)$$
> Lấy đối cực hai vế, theo tính chất đảo thứ tự bao hàm của nón đối cực:
> $$(N_{S_1}(z))^* \subset (N_{S_2}(z))^*$$
> Vì $T_{S_1}(z) = (N_{S_1}(z))^*$ và $T_{S_2}(z) = (N_{S_2}(z))^*$, ta thu được $T_{S_1}(z) \subset T_{S_2}(z)$.
> 
> c) 
> - Nếu $z \in \operatorname{int} S$: Theo tính chất của nón pháp tuyến, $N_S(z) = \{0\}$. Khi đó:
> $$T_S(z) = (N_S(z))^* = \{0\}^* = \{d \in \mathbb{R}^n \mid \langle d, 0 \rangle \le 0\} = \mathbb{R}^n$$
> - Nếu $z \in \operatorname{bd} S$: Theo đặc trưng điểm biên qua nón pháp tuyến, tồn tại vectơ pháp tuyến $v \in N_S(z)$ với $v \neq 0$. Khi đó:
> $$T_S(z) = (N_S(z))^* \subseteq \{v\}^* = \{d \in \mathbb{R}^n \mid \langle v, d \rangle \le 0\}$$
> Vì nửa không gian $\{d \in \mathbb{R}^n \mid \langle v, d \rangle \le 0\} \subsetneq \mathbb{R}^n$ (chẳng hạn vectơ $d = v \neq 0$ có $\langle v, v \rangle = \|v\|^2 > 0$ nên không thuộc nửa không gian), suy ra $T_S(z) \neq \mathbb{R}^n$.
> 
> d) Áp dụng tính chất phân tách của nón pháp tuyến đối với tích Descartes:
> $$N_{S_1 \times S_2}(z_1, z_2) = N_{S_1}(z_1) \times N_{S_2}(z_2)$$
> Lấy đối cực hai vế:
> $$T_{S_1 \times S_2}(z_1, z_2) = (N_{S_1 \times S_2}(z_1, z_2))^* = (N_{S_1}(z_1) \times N_{S_2}(z_2))^*$$
> Mặt khác, với hai nón lồi $K_1 \subset \mathbb{R}^n$ và $K_2 \subset \mathbb{R}^p$, ta luôn có $(K_1 \times K_2)^* = K_1^* \times K_2^*$. Do đó:
> $$(N_{S_1}(z_1) \times N_{S_2}(z_2))^* = (N_{S_1}(z_1))^* \times (N_{S_2}(z_2))^* = T_{S_1}(z_1) \times T_{S_2}(z_2)$$
> Vậy $T_{S_1 \times S_2}(z_1, z_2) = T_{S_1}(z_1) \times T_{S_2}(z_2)$.
> 
> e) 
> - Khi $S = K$ là một nón lồi và $z = 0$: Theo tính chất nón pháp tuyến tại đỉnh nón, $N_K(0) = K^*$. Áp dụng Định lý Lưỡng cực (Bipolar Theorem):
> $$T_K(0) = (N_K(0))^* = (K^*)^* = K^{**} = \overline{K}$$
> Nếu $K$ đóng thì $\overline{K} = K$, dẫn đến $T_K(0) = K$.
> - Khi $x \in K$ bất kỳ: Đẳng thức $T_K(x) = (N_K(x))^*$ suy ra trực tiếp từ quan hệ đối ngẫu tổng quát. Theo định nghĩa nón đối cực:
> $$T_K(x) = (N_K(x))^* = \{d \in \mathbb{R}^n \mid \langle d, v \rangle \le 0, \;\forall v \in N_K(x)\}$$


> [!thm] (Bổ đề Farkas cho Nón Sinh Hữu hạn)
> Cho ma trận $A \in \mathbb{R}^{m \times n}$ gồm các cột $a_1, \dots, a_n \in \mathbb{R}^m$ và một vectơ $b \in \mathbb{R}^m$. Ta gọi tập 
> $$K = \operatorname{cone}(A) := \{ Ax \mid x \in \mathbb{R}^n, \, x \ge 0 \} = \left\{ \sum_{j=1}^n x_j a_j \;\middle|\; x_j \ge 0 \right\}$$
> là **nón sinh hữu hạn** bởi các cột của $A$. Khi đó, $K$ là một nón lồi đóng chứa gốc $0$, và đúng một trong hai hệ sau có nghiệm:
> 
> (i) Tồn tại $x \in \mathbb{R}^n$ sao cho $Ax = b$ và $x \ge 0$.
> 
> (ii) Tồn tại $y \in \mathbb{R}^m$ sao cho $A^T y \le 0$ và $b^T y > 0$.

> [!prf]
> **Bước 1: Tính lồi và tính đóng của $K$**
> - *Tính nón lồi chứa 0:* Với $x = 0 \in \mathbb{R}^n$, ta có $0 = A \cdot 0 \in K$. Với $u, v \in K$ (ứng với $x, x' \ge 0$) và $\alpha, \beta \ge 0$, ta có $\alpha u + \beta v = A(\alpha x + \beta x') \in K$ do $\alpha x + \beta x' \ge 0$. Do đó $K$ là nón lồi chứa $0$.
> - *Tính đóng:* Lấy dãy $\{y_k\} \subset K$ hội tụ về $y^* \in \mathbb{R}^m$. Áp dụng **Bổ đề Biểu diễn nón qua hệ độc lập tuyến tính**, mỗi phần tử $y_k \in K \setminus \{0\}$ đều biểu diễn được dưới dạng tổ hợp dương của một họ con độc lập tuyến tính trích từ các cột $\{a_1, \dots, a_n\}$. Do $\{a_1, \dots, a_n\}$ chỉ có hữu hạn các họ con độc lập tuyến tính, tồn tại một họ con độc lập tuyến tính cố định $I \subseteq \{1, \dots, n\}$ và một dãy con $\{y_{k_j}\}$ luôn thuộc nón sinh bởi các cột có chỉ số trong $I$.
>   Vì hệ $\{a_i\}_{i \in I}$ độc lập tuyến tính, ánh xạ tuyến tính xác định bởi các cột này là đơn ánh, biến nón góc phần tư đóng $\mathbb{R}_+^{|I|}$ thành nón ảnh đóng trong $\mathbb{R}^m$. Do đó điểm giới hạn $y^*$ bắt buộc phải thuộc nón sinh bởi $\{a_i\}_{i \in I} \subset K$. Suy ra $y^* \in K$, chứng tỏ $K$ là tập đóng.
> 
> **Bước 2: Xác định nón đối cực $K^*$**
> Theo định nghĩa nón đối cực của một tập hợp trong $\mathbb{R}^m$:
> $$
> \begin{align}
> K^* &= \left\{ y \in \mathbb{R}^m \;\middle|\; \langle y, u \rangle \le 0, \;\forall u \in K \right\} \\
> &= \left\{ y \in \mathbb{R}^m \;\middle|\; \langle y, Ax \rangle \le 0, \;\forall x \ge 0 \right\} \\
> &= \left\{ y \in \mathbb{R}^m \;\middle|\; \langle A^T y, x \rangle \le 0, \;\forall x \ge 0 \right\}
> \end{align}
> $$
> Điều kiện $\sum_{j=1}^n (A^T y)_j x_j \le 0$ nghiệm đúng với mọi $x \ge 0$ khi và chỉ khi từng thành phần $(A^T y)_j \le 0$ với mọi $j = 1, \dots, n$. Do đó:
> $$K^* = \{ y \in \mathbb{R}^m \mid A^T y \le 0 \}$$
> 
> **Bước 3: Vận dụng Định lý Lưỡng cực (${} K^{\star\star} = K {}$) để suy ra tính thay phiên**
> Vì $K$ là nón lồi đóng chứa gốc $0$, áp dụng **Định lý Lưỡng cực** (tính chất e của nón đối cực), ta có đẳng thức:
> $$K = K^{**} = (K^*)^*$$
> Theo định nghĩa nón đối cực của tập $K^*$:
> $$K^{**} = \left\{ z \in \mathbb{R}^m \;\middle|\; \langle z, y \rangle \le 0, \;\forall y \in K^* \right\}$$
> Do đó, với vectơ $b \in \mathbb{R}^m$ bất kỳ, ta có chuỗi tương đương:
> $$b \in K \iff b \in K^{**} \iff \langle y, b \rangle \le 0, \quad \forall y \in K^*$$
> Từ đây, ta xét hai trường hợp loại trừ lẫn nhau đối với vị trí của điểm $b$:
> - **Trường hợp 1:** $b \in K$. 
>   Điều này có nghĩa là tồn tại $x \ge 0$ để $Ax = b$, tức là **hệ (i) có nghiệm**. Đồng thời, theo quan hệ $b \in K^{**}$, ta có $b^T y \le 0$ với mọi $y \in K^* = \{y \in \mathbb{R}^m \mid A^T y \le 0\}$, do đó không thể tồn tại $y$ thỏa mãn $A^T y \le 0$ mà $b^T y > 0$, tức **hệ (ii) vô nghiệm**.
> - **Trường hợp 2:** $b \notin K$. 
>   Điều này có nghĩa là không tồn tại $x \ge 0$ để $Ax = b$, tức là **hệ (i) vô nghiệm**. Khi đó, lấy phủ định của khẳng định $b \in K^{**}$:
>   $$b \notin K^{**} \iff \exists y \in K^* \text{ sao cho } \langle y, b \rangle > 0$$
>   Thay dạng tường minh $K^* = \{y \in \mathbb{R}^m \mid A^T y \le 0\}$, điều này tương đương với:
>   $$\exists y \in \mathbb{R}^m : A^T y \le 0 \quad \text{và} \quad b^T y > 0$$
>   Tức là **hệ (ii) có nghiệm**.
> 
> Kết luận: Đúng một trong hai hệ (i) hoặc (ii) có nghiệm.