
# Hàm đơn giản

> [!def] Hàm đơn giản
> Hàm $s: (E, \mathcal{E}) \to (\mathbb{R}, \mathcal{B})$ đo được và có tập giá trị hữu hạn $s(E) = \{\alpha_1, \dots, \alpha_n\}$ (các $\alpha_i$ phân biệt) được gọi là **hàm đơn giản**. Đặt $A_i = s^{-1}(\{\alpha_i\})$; vì $\{\alpha_i\} \in \mathcal{B}$ nên $A_i \in \mathcal{E}$, và $\{A_i\}_{i=1}^n$ là một phân hoạch đo được của $E$. Biểu diễn $s = \sum_{i=1}^n \alpha_i \mathbb{1}_{A_i}$ được gọi là **biểu diễn chuẩn tắc**.

> [!obs] Tính đóng của lớp hàm đơn giản
> Nếu $s, t$ là hàm đơn giản và $c \in \mathbb{R}$, $A \in \mathcal{E}$ thì $s + t$, $st$, $cs$, $\max(s, t)$, $s\mathbb{1}_A$ đều là hàm đơn giản:
> - Tính đo được suy ra từ Tính Đo được của Hàm Hợp qua Ánh xạ Borel, áp dụng cho các hàm liên tục $(u, v) \mapsto u + v,\ uv,\ \max(u, v)$ (liên tục nên đo được Borel theo Tính Đo được của Hàm Liên tục trên Không gian Metric).
> - Tập giá trị của chúng nằm trong tập hữu hạn các giá trị $\alpha_i + \beta_j$, $\alpha_i \beta_j$, $\max(\alpha_i, \beta_j)$, $c\alpha_i$, $0$.
> 
> Ngoài ra, nếu $X: (\Omega, \mathcal{A}) \to (E, \mathcal{E})$ đo được và $s$ là hàm đơn giản trên $E$ thì $s \circ X$ là hàm đơn giản trên $\Omega$, vì $(s \circ X)^{-1}(B) = X^{-1}(s^{-1}(B)) \in \mathcal{A}$ và $s \circ X$ nhận hữu hạn giá trị.

> [!def] Tích phân cho hàm đơn
> Cho $s$ là hàm đơn giản không âm và $\mu$ là một độ đo trên $\mathcal{E}$. Giả sử tập giá trị của $s$ là $s(E) = \{\alpha_1, \alpha_2, \dots, \alpha_n\}$. Với mỗi tập đo được $A \in \mathcal{E}$, tích phân của $s$ trên $A$ theo độ đo $\mu$ được định nghĩa là:  
> $$
> \int_A s(x) \, d\mu = \sum_{i=1}^n \alpha_i \, \mu\left(A \cap s^{-1}(\{\alpha_i\})\right)  
> $$
> với quy ước $0 \cdot \infty = 0$.

> [!obs] Tính tích phân trên phân hoạch tùy ý
> Giả sử $\{B_l\}_{l=1}^p$ là một phân hoạch đo được của $E$ (bỏ các $B_l$ rỗng) và $s$ nhận giá trị không đổi $\gamma_l$ trên $B_l$, trong đó các $\gamma_l$ **không nhất thiết phân biệt**. Khi đó:
> $$\int_A s \, d\mu = \sum_{l=1}^p \gamma_l \, \mu(A \cap B_l).$$
> Thật vậy, với mỗi giá trị $\alpha_i$ của $s$ ta có $s^{-1}(\{\alpha_i\}) = \bigsqcup_{l : \gamma_l = \alpha_i} B_l$. Theo tính cộng tính hữu hạn của độ đo:
> $$\mu\left(A \cap s^{-1}(\{\alpha_i\})\right) = \sum_{l : \gamma_l = \alpha_i} \mu(A \cap B_l).$$
> Nhân với $\alpha_i$ rồi cộng theo $i$ ta thu được công thức trên. Nhận xét này cho phép tính tích phân hàm đơn trên mọi phân hoạch mịn hơn phân hoạch chuẩn tắc, và được dùng ngầm ở các chứng minh dưới đây.

> [!prp] Các tính chất cơ bản của tích phân hàm đơn
> Cho $s$ là hàm đơn giản không âm. Khi đó:
> 
> 1. Ánh xạ $\nu: \mathcal{E} \to [0, +\infty]$ xác định bởi
>    $$\nu(A) = \int_A s(x) \, d\mu, \quad \forall A \in \mathcal{E}$$
>    là một độ đo trên $(E, \mathcal{E})$.
> 
> 2. Nếu $s(x) = \alpha \mathbb{1}_B(x)$ với $B \in \mathcal{E}$ và $\alpha \ge 0$, thì với mọi $A \in \mathcal{E}$:
>    $$\int_A s(x) \, d\mu = \alpha \, \mu(A \cap B)$$
> 
> 3. Với mọi $A \in \mathcal{E}$, tích phân trên tập $A$ tương đương với tích phân trên $E$ của $s\mathbb{1}_A$:
>    $$\int_A s(x) \, d\mu = \int_E s(x) \mathbb{1}_A(x) \, d\mu$$

> [!prf]
> Gọi $A_i = s^{-1}(\{\alpha_i\})$ là các tập của biểu diễn chuẩn tắc.
> 
> **Chứng minh tính chất 1:**
> - Tập rỗng: $\nu(\emptyset) = \sum_{i=1}^n \alpha_i \, \mu(\emptyset \cap A_i) = \sum_{i=1}^n \alpha_i \cdot 0 = 0$.
> - Tính $\sigma$-cộng tính: Cho họ các tập đôi một rời nhau $\{C_k\}_{k=1}^\infty \subset \mathcal{E}$, đặt $C = \bigcup_{k=1}^\infty C_k$. Với mỗi $i$, các tập $C_k \cap A_i$ đôi một rời nhau và hợp của chúng là $C \cap A_i$, nên theo tính $\sigma$-cộng tính của $\mu$:
>   $$\mu(C \cap A_i) = \sum_{k=1}^\infty \mu(C_k \cap A_i).$$
>   Nhân với $\alpha_i \ge 0$, cộng theo $i \in \{1, \dots, n\}$ rồi đổi thứ tự lấy tổng (tổng hữu hạn của các chuỗi số hạng không âm):
>   $$\nu(C) = \sum_{i=1}^n \alpha_i \sum_{k=1}^\infty \mu(C_k \cap A_i) = \sum_{k=1}^\infty \sum_{i=1}^n \alpha_i \, \mu(C_k \cap A_i) = \sum_{k=1}^\infty \nu(C_k).$$
> Vậy $\nu$ là một độ đo trên $(E, \mathcal{E})$.
> 
> **Chứng minh tính chất 2:**
> Hàm $s$ nhận giá trị $\alpha$ trên $B$ và $0$ trên $B^c$. Áp dụng Tính tích phân trên phân hoạch tùy ý với phân hoạch $\{B, B^c\}$:
> $$\int_A s \, d\mu = \alpha \cdot \mu(A \cap B) + 0 \cdot \mu(A \cap B^c) = \alpha \, \mu(A \cap B).$$
> 
> **Chứng minh tính chất 3:**
> Hàm $s\mathbb{1}_A$ là hàm đơn giản (Tính đóng của lớp hàm đơn giản), nhận giá trị $\alpha_i$ trên $A \cap A_i$ và giá trị $0$ trên $A^c$. Các tập $\{A \cap A_i\}_{i=1}^n \cup \{A^c\}$ lập thành một phân hoạch đo được của $E$. Theo Tính tích phân trên phân hoạch tùy ý:
> $$\int_E s\mathbb{1}_A \, d\mu = \sum_{i=1}^n \alpha_i \, \mu(E \cap A \cap A_i) + 0 \cdot \mu(A^c) = \sum_{i=1}^n \alpha_i \, \mu(A \cap A_i) = \int_A s \, d\mu.$$

> [!prp] Các tính chất đại số của tích phân cho hàm đơn
> Cho không gian đo $(E, \mathcal{E}, \mu)$ và $A \in \mathcal{E}$. Giả sử $s, t: E \to \mathbb{R}$ là hai hàm đơn giản không âm. Khi đó:
> 
> 1. Nếu $s(\omega) = t(\omega)$ với mọi $\omega \in A$, thì:
>    $$\int_A s \, d\mu = \int_A t \, d\mu$$
> 
> 2. Tính cộng tính:
>    $$\int_A (s + t) \, d\mu = \int_A s \, d\mu + \int_A t \, d\mu$$
> 
> 3. Tính thuần nhất với hằng số $c \ge 0$:
>    $$\int_A c s \, d\mu = c \int_A s \, d\mu$$
> 
> 4. Tính đơn điệu: Nếu $s \ge t \ge 0$ trên $A$, thì:
>    $$\int_A s \, d\mu \ge \int_A t \, d\mu$$

> [!prf]
> Giả sử biểu diễn chuẩn tắc của $s$ và $t$ lần lượt là:
> $$s = \sum_{i=1}^n \alpha_i \mathbb{1}_{E_i}, \quad t = \sum_{j=1}^m \beta_j \mathbb{1}_{F_j}$$
> Khi đó $\{E_i \cap F_j\}_{i, j}$ là một phân hoạch đo được của $E$ mịn hơn cả hai phân hoạch trên; trên mỗi mảnh $E_i \cap F_j$, $s$ hằng bằng $\alpha_i$ và $t$ hằng bằng $\beta_j$. Theo Tính tích phân trên phân hoạch tùy ý, ta tính được:
> $$\int_A s \, d\mu = \sum_{i, j} \alpha_i \, \mu(A \cap E_i \cap F_j), \qquad \int_A t \, d\mu = \sum_{i, j} \beta_j \, \mu(A \cap E_i \cap F_j).$$
> 
> **Chứng minh (1):**
> Với mỗi cặp $(i, j)$: nếu $A \cap E_i \cap F_j = \emptyset$ thì $\mu(A \cap E_i \cap F_j) = 0$; ngược lại tồn tại $\omega \in A \cap E_i \cap F_j$, và từ $s(\omega) = t(\omega)$ ta có $\alpha_i = \beta_j$. Cả hai trường hợp đều cho $\alpha_i \, \mu(A \cap E_i \cap F_j) = \beta_j \, \mu(A \cap E_i \cap F_j)$. Lấy tổng theo $(i, j)$ ta được $\int_A s \, d\mu = \int_A t \, d\mu$.
> 
> **Chứng minh (2):**
> Trên mỗi mảnh $E_i \cap F_j$, hàm $s + t$ hằng bằng $\alpha_i + \beta_j$. Theo Tính tích phân trên phân hoạch tùy ý:
> $$\int_A (s + t) \, d\mu = \sum_{i, j} (\alpha_i + \beta_j) \, \mu(A \cap E_i \cap F_j) = \int_A s \, d\mu + \int_A t \, d\mu.$$
> (Minh họa bằng sơ đồ bên dưới: tổng theo hàng cho $\int_A s$, tổng theo cột cho $\int_A t$.)
> 
> **Chứng minh (3):**
> Hàm $cs$ nhận giá trị $c\alpha_i$ trên $E_i$ (đơn giản theo Tính đóng của lớp hàm đơn giản). Theo Tính tích phân trên phân hoạch tùy ý với phân hoạch $\{E_i\}$:
> $$\int_A c s \, d\mu = \sum_{i=1}^n (c \alpha_i) \, \mu(A \cap E_i) = c \sum_{i=1}^n \alpha_i \, \mu(A \cap E_i) = c \int_A s \, d\mu.$$
> 
> **Chứng minh (4):**
> Đặt $u = (s - t)\mathbb{1}_A$. Vì $s \ge t$ trên $A$ và $u = 0$ trên $A^c$ nên $u \ge 0$ trên $E$; $u$ là hàm đơn giản theo Tính đóng của lớp hàm đơn giản. Hơn nữa $s\mathbb{1}_A = t\mathbb{1}_A + u$. Khi đó:
> - Theo (1), vì $s = s\mathbb{1}_A$ và $t = t\mathbb{1}_A$ trên $A$: $\int_A s \, d\mu = \int_A s\mathbb{1}_A \, d\mu$ và $\int_A t \, d\mu = \int_A t\mathbb{1}_A \, d\mu$.
> - Theo (2): $\int_A s\mathbb{1}_A \, d\mu = \int_A t\mathbb{1}_A \, d\mu + \int_A u \, d\mu$.
> - $\int_A u \, d\mu \ge 0$ vì là tổng các số hạng không âm.
> 
> Suy ra $\int_A s \, d\mu \ge \int_A t \, d\mu$.

```text
F_1 (t = β₁)         F_2 (t = β₂)
     ┌────────────────────┬────────────────────┐
 E_1 │     E_1 ∩ F_1      │     E_1 ∩ F_2      │ ──► Hàng E_1 (s = α₁)
     │    s+t = α₁+β₁     │    s+t = α₁+β₂     │     ∑ cột = μ(E_1)
     ├────────────────────┼────────────────────┤
 E_2 │     E_2 ∩ F_1      │     E_2 ∩ F_2      │ ──► Hàng E_2 (s = α₂)
     │    s+t = α₂+β₁     │    s+t = α₂+β₂     │     ∑ cột = μ(E_2)
     └────────────────────┴────────────────────┘
               │                    │
               ▼                    ▼
            Cột F_1              Cột F_2
         ∑ hàng = μ(F_1)      ∑ hàng = μ(F_2)
```

> [!cor] Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ)
> Nếu $s(\omega) = \sum_{j=1}^m \beta_j \mathbb{1}_{A_j}(\omega)$ với $\beta_j \ge 0$ và $A_j \in \mathcal{E}$ (các tập $A_j$ không nhất thiết phải rời nhau), thì với mọi $A \in \mathcal{E}$:
> 
> $$\int_A s(\omega) \, d\mu = \sum_{j=1}^m \beta_j \, \mu(A_j \cap A)$$

> [!prf]
> Mỗi $\beta_j \mathbb{1}_{A_j}$ là hàm đơn giản không âm, và $s$ là tổng của chúng. Áp dụng tính chất (2) và (3) của Các tính chất đại số của tích phân cho hàm đơn:
> 
> $$\int_A s(\omega) \, d\mu = \sum_{j=1}^m \beta_j \int_A \mathbb{1}_{A_j}(\omega) \, d\mu$$
> 
> Theo tính chất (2) của Các tính chất cơ bản của tích phân hàm đơn (với $\alpha = 1$, $B = A_j$):
> 
> $$\int_A \mathbb{1}_{A_j}(\omega) \, d\mu = \mu(A_j \cap A)$$
> 
> Thay vào biểu thức trên ta được điều phải chứng minh.

> [!def] Biến ngẫu nhiên đơn và Kỳ vọng
> Cho không gian xác suất $(\Omega, \mathcal{A}, \mathbb{P})$.
> 
> 1. Một biến ngẫu nhiên $X: \Omega \to \mathbb{R}$ được gọi là **đơn giản** (simple random variable) nếu nó là hàm đơn giản theo nghĩa trên, tức tập giá trị của nó hữu hạn. Khi đó, $X$ luôn có thể biểu diễn dưới dạng:
>    $$X = \sum_{i=1}^n a_i \mathbb{1}_{A_i}$$
>    trong đó $a_i \in \mathbb{R}$ và các biến cố $A_i \in \mathcal{A}$ ($1 \le i \le n$).
> 
> 2. **Kỳ vọng** của biến ngẫu nhiên đơn $X$ được định nghĩa là:
>    $$\mathbb{E}[X] = \int_\Omega X \, d\mathbb{P} = \sum_{i=1}^n a_i \mathbb{P}(A_i)$$

> [!obs] Tính xác định tốt (Well-definedness)
> Một biến ngẫu nhiên đơn $X$ có vô số cách biểu diễn dạng $X = \sum_{i=1}^n a_i \mathbb{1}_{A_i}$, trong đó các $A_i$ không nhất thiết rời nhau và các $a_i$ không nhất thiết phân biệt. Ta chứng minh $\sum_i a_i \mathbb{P}(A_i)$ không phụ thuộc vào cách biểu diễn.
> 
> Với mỗi $S \subseteq \{1, \dots, n\}$, đặt
> $$C_S = \bigcap_{i \in S} A_i \cap \bigcap_{i \notin S} A_i^c.$$
> Các tập $C_S$ lập thành một phân hoạch đo được của $\Omega$. Do $A_i = \bigsqcup_{S \ni i} C_S$, theo tính chất hợp rời của Đại Số Hàm Chỉ Thị ta có $\mathbb{1}_{A_i} = \sum_{S \ni i} \mathbb{1}_{C_S}$. Thay vào biểu thức của $X$:
> $$X = \sum_{i=1}^n a_i \mathbb{1}_{A_i} = \sum_{i=1}^n a_i \sum_{S \ni i} \mathbb{1}_{C_S} = \sum_S \left(\sum_{i \in S} a_i\right) \mathbb{1}_{C_S} = \sum_S x_S \mathbb{1}_{C_S}$$
> với $x_S = \sum_{i \in S} a_i$ là giá trị không đổi của $X$ trên $C_S$. Lấy kỳ vọng theo định nghĩa tổng rời nhau:
> $$\sum_{i=1}^n a_i \mathbb{P}(A_i) = \sum_S x_S \mathbb{P}(C_S).$$
> Gộp các $S$ có cùng giá trị $x_S = x$ (cộng tính hữu hạn một lần nữa, $\bigsqcup_{S : x_S = x} C_S = \{X = x\}$) ta được
> $$\sum_{i=1}^n a_i \mathbb{P}(A_i) = \sum_{x \in X(\Omega)} x \, \mathbb{P}(X = x),$$
> vế phải chỉ phụ thuộc vào $X$ (chính là biểu diễn chuẩn tắc). Vậy $\mathbb{E}[X]$ xác định tốt, và ta có thể tính từ bất kỳ biểu diễn tổng hàm chỉ thị nào. Khi $a_i \ge 0$, đây chính là Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ) với $A = \Omega$. Về sau, định nghĩa này trùng với tích phân Lebesgue của hàm có dấu nhờ tính tuyến tính trong Các tính chất cơ bản của tích phân hàm khả tích.

# Tính hầu khắp nơi

> [!prp] Tích phân trên tập có độ đo bằng 0
> Cho $(E, \mathcal{E}, \mu)$ là một không gian độ đo và $s: E \to [0, +\infty)$ là một hàm đơn giản không âm. Nếu $A \in \mathcal{E}$ thỏa mãn $\mu(A) = 0$, thì:
> 
> $$\int_A s \, d\mu = 0$$

> [!prf]
> Gọi $\{A_i\}_{i=1}^n$ là phân hoạch chuẩn tắc của $s$ với các giá trị $\alpha_i \ge 0$. Theo định nghĩa tích phân hàm đơn:
> 
> $$\int_A s \, d\mu = \sum_{i=1}^n \alpha_i \, \mu(A \cap A_i)$$
> 
> Vì $A \cap A_i \subseteq A$, theo tính đơn điệu của độ đo ta có $0 \le \mu(A \cap A_i) \le \mu(A) = 0$. Do đó $\mu(A \cap A_i) = 0$ với mọi $i$ và tổng trên bằng $0$.

> [!def] Hầu khắp nơi (Almost Everywhere - a.e)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$. Một tính chất $P(x)$ được gọi là nghiệm đúng **hầu khắp nơi theo độ đo $\mu$** trên tập $A \in \mathcal{E}$ (ký hiệu là $\mu\text{-a.e}$), nếu tập hợp các điểm trong $A$ mà tại đó tính chất không thỏa mãn có độ đo bằng $0$:
> 
> $$\mu\left(\{x \in A \mid P(x) \text{ sai}\}\right) = 0$$
> 
> (Ta luôn giả sử tập $\{x \in A \mid P(x) \text{ sai}\}$ đo được; nếu không, dùng phát biểu (b) của mệnh đề ngay dưới làm định nghĩa.)
> 
> Trong lý thuyết xác suất $(\Omega, \mathcal{A}, \mathbb{P})$, khái niệm này tương ứng với **hầu chắc chắn** (almost surely - $\mathbb{P}\text{-a.s.}$):
> 
> $$\mathbb{P}\left(\{\omega \in \Omega \mid P(\omega) \text{ đúng}\}\right) = 1$$

> [!prp] Phát biểu tương đương của tập có tính hầu khắp nơi
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và tập đo được $A \in \mathcal{E}$. Cho tính chất $P(x)$ với $x \in A$. Hai phát biểu sau là tương đương:
> 
> (a) $P(x)$ nghiệm đúng $\mu$-a.e trên $A$.
> 
> (b) Tồn tại tập $N \in \mathcal{E}$ sao cho $\mu(N) = 0$ và $P(x)$ đúng với mọi $x \in A \setminus N$.

> [!prf] 
> Đặt $N_0 = \{x \in A \mid P(x) \text{ sai}\}$.
> 
> Chiều $(\implies)$: Giả sử (a) đúng, tức là $\mu(N_0) = 0$. Chọn $N = N_0 \in \mathcal{E}$. Khi đó $\mu(N) = 0$, và hiển nhiên $P(x)$ nghiệm đúng với mọi $x \in A \setminus N$.
> 
> Chiều $(\impliedby)$: Giả sử tồn tại $N \in \mathcal{E}$ thỏa mãn $\mu(N) = 0$ và $P(x)$ đúng với mọi $x \in A \setminus N$. Khi đó $N_0 \subseteq N$. Theo tính đơn điệu của độ đo:
> $$0 \le \mu(N_0) \le \mu(N) = 0 \implies \mu(N_0) = 0$$
> Vậy $P(x)$ nghiệm đúng $\mu$-a.e trên $A$.

> [!prp] Tính chất cơ bản của các tập có độ đo không
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$. Giả sử $A, B \in \mathcal{E}$ và $A_n \in \mathcal{E}$ với mọi $n \in \mathbb{N}^*$. Khi đó:
> 
> 1. Nếu $B \subset A$ và $\mu(A) = 0$ thì $\mu(B) = 0$.
> 
> 2. Nếu $\mu(A_n) = 0$ với mọi $n \in \mathbb{N}^*$ thì:
>    $$\mu\left(\bigcup_{n=1}^\infty A_n\right) = 0$$

> [!prf] 
> **Chứng minh (1):**
> Theo tính đơn điệu của độ đo (Các tính chất cơ bản của độ đo), $0 \le \mu(B) \le \mu(A) = 0$.
> 
> **Chứng minh (2):**
> Theo tính $\sigma$-dưới cộng tính (Các tính chất cơ bản của độ đo):
> $$0 \le \mu\left(\bigcup_{n=1}^\infty A_n\right) \le \sum_{n=1}^\infty \mu(A_n) = \sum_{n=1}^\infty 0 = 0.$$

# Tích phân hàm không âm

> [!def] Định nghĩa (Tích phân của hàm đo được không âm)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$, hàm số $f: E \to [0, \infty]$ đo được không âm, và tập đo được $A \in \mathcal{E}$. Tích phân của $f$ trên $A$ theo độ đo $\mu$ được định nghĩa bởi:
> $$\int_A f \, d\mu = \sup_{0 \le s \le f, \, s \text{ đơn giản}} \left( \int_A s \, d\mu \right)$$

> [!obs] Tính nhất quán với tích phân hàm đơn
> Nếu $f$ chính là một hàm đơn giản không âm, định nghĩa trên trùng với tích phân hàm đơn: với mọi hàm đơn giản $0 \le s \le f$, tính đơn điệu (tính chất (4) của Các tính chất đại số của tích phân cho hàm đơn) cho $\int_A s \, d\mu \le \int_A f \, d\mu$ (tích phân hàm đơn), và $s = f$ là một ứng viên trong supremum. Vì vậy ta dùng chung ký hiệu $\int_A f \, d\mu$ mà không gây nhầm lẫn.

> [!lem] Bổ đề Xấp xỉ hàm đo được không âm bằng dãy hàm đơn giản tăng (Bổ đề Xấp xỉ)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và hàm đo được không âm $f: E \to [0, \infty]$ trên tập $A \in \mathcal{E}$. Khi đó tồn tại một dãy hàm đơn giản không âm $(s_n)_{n \ge 1}$ tăng dần về $f$ trên $A$ khi $n \to \infty$ ($s_n \nearrow f$). Một dãy cụ thể được xác định bởi:
> $$s_n(x) = \sum_{k=0}^{n2^n - 1} \frac{k}{2^n} \mathbb{1}_{\left\{x \in A : \frac{k}{2^n} \le f(x) < \frac{k+1}{2^n}\right\}}(x) + n \mathbb{1}_{\{x \in A : f(x) \ge n\}}(x)$$

> [!lem] Bổ đề Sự hội tụ của tích phân theo dãy hàm đơn giản tăng (Bổ đề Hội tụ)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và hàm đo được không âm $f: E \to [0, \infty]$ trên tập $A \in \mathcal{E}$. Nếu $(s_n)_{n \ge 1}$ là bất kỳ dãy hàm đơn giản không âm nào tăng dần về $f$ trên $A$ ($s_n \nearrow f$), thì dãy tích phân tương ứng tăng dần về tích phân của $f$:
> $$\lim_{n \to \infty} \int_A s_n \, d\mu = \int_A f \, d\mu$$

> [!prp] Mệnh đề (Các tính chất của tích phân cho hàm đo được không âm)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và hàm số $f: E \to [0, \infty]$ đo được không âm. Khi đó:
> 
> 1. Tính đơn điệu theo miền lấy tích phân: Với mọi $A, B \in \mathcal{E}$ thỏa mãn $A \subset B$, ta có:
>    $$\int_A f \, d\mu \le \int_B f \, d\mu$$
> 
> 2. Biểu diễn qua hàm chỉ thị: Với mọi $A \in \mathcal{E}$, ta có:
>    $$\int_A f \, d\mu = \int_E f \cdot \mathbb{1}_A \, d\mu$$
> 
> 3. Tính đơn điệu theo hàm: Nếu $g: E \to [0, \infty]$ đo được và $f \le g$ trên $A$, thì:
>    $$\int_A f \, d\mu \le \int_A g \, d\mu$$
> 
> 4. Tích phân của hàm hằng trên một tập: Nếu $f(x) = c \in [0, \infty)$ trên tập $A \in \mathcal{E}$, thì:
>    $$\int_A f \, d\mu = c \cdot \mu(A)$$
> 
> 5. Tính triệt tiêu trên tập độ đo không: Nếu $\mu(A) = 0$, thì:
>    $$\int_A f \, d\mu = 0$$
> 
> 6. Tính triệt tiêu hầu khắp nơi: $\int_E f \, d\mu = 0 \iff f = 0$ hầu khắp nơi ($\mu$-a.e.) trên $E$.

> [!prf]
> **Chứng minh (1):**
> Với mọi hàm đơn giản $0 \le s \le f$, theo tính chất (3) của Các tính chất cơ bản của tích phân hàm đơn... hay trực tiếp từ công thức $\int_A s \, d\mu = \sum_i \alpha_i \mu(A \cap A_i)$ và tính đơn điệu của $\mu$ (do $\alpha_i \ge 0$, $A \subset B$):
> $$\int_A s \, d\mu = \sum_{i=1}^n \alpha_i \, \mu(A \cap A_i) \le \sum_{i=1}^n \alpha_i \, \mu(B \cap A_i) = \int_B s \, d\mu \le \int_B f \, d\mu.$$
> Lấy supremum theo mọi hàm đơn giản $0 \le s \le f$ ở vế trái, ta được $\int_A f \, d\mu \le \int_B f \, d\mu$.
> 
> **Chứng minh (2):**
> Theo Bổ đề Xấp xỉ (với $A = E$), tồn tại các hàm đơn giản không âm $s_n \nearrow f$ trên $E$. Khi đó $(s_n\mathbb{1}_A)_{n \ge 1}$ là dãy hàm đơn giản không âm (Tính đóng của lớp hàm đơn giản) tăng dần về $f\mathbb{1}_A$ trên $E$. Áp dụng Bổ đề Hội tụ hai lần (cho $f$ trên $A$, rồi cho $f\mathbb{1}_A$ trên $E$) và tính chất (3) của Các tính chất cơ bản của tích phân hàm đơn:
> $$\int_A f \, d\mu = \lim_{n \to \infty} \int_A s_n \, d\mu = \lim_{n \to \infty} \int_E s_n \mathbb{1}_A \, d\mu = \int_E f \mathbb{1}_A \, d\mu.$$
> 
> **Chứng minh (3):**
> Vì $f \le g$ trên $A$ nên $f\mathbb{1}_A \le g\mathbb{1}_A$ trên toàn $E$. Mọi hàm đơn giản $0 \le s \le f\mathbb{1}_A$ cũng thỏa $s \le g\mathbb{1}_A$, nên tập các ứng viên của supremum cho $f\mathbb{1}_A$ nằm trong tập các ứng viên cho $g\mathbb{1}_A$. Suy ra $\int_E f\mathbb{1}_A \, d\mu \le \int_E g\mathbb{1}_A \, d\mu$; áp dụng (2) cho hai vế ta được điều phải chứng minh.
> 
> **Chứng minh (4):**
> - Với mọi hàm đơn giản $0 \le s \le f$: trên $A$ ta có $s \le c$, nên theo tính đơn điệu (tính chất (4) của Các tính chất đại số của tích phân hàm đơn) và tính chất (2) của Các tính chất cơ bản của tích phân hàm đơn (hàm hằng $c = c\mathbb{1}_E$):
>   $$\int_A s \, d\mu \le \int_A c \, d\mu = c \, \mu(A \cap E) = c\,\mu(A).$$
> - Ngược lại, $u = c\mathbb{1}_A$ là hàm đơn giản thỏa $0 \le u \le f$ trên $E$ (vì $f \ge 0$ và $f = c$ trên $A$), và $\int_A u \, d\mu = c\,\mu(A \cap A) = c\,\mu(A)$.
> 
> Vậy supremum bằng $c \, \mu(A)$.
> 
> **Chứng minh (5):**
> Với mọi hàm đơn giản $0 \le s \le f$, theo Tích phân trên tập có độ đo bằng 0 ta có $\int_A s \, d\mu = 0$. Lấy supremum ta được $\int_A f \, d\mu = 0$.
> 
> **Chứng minh (6):**
> ($\Longrightarrow$) Giả sử $\int_E f \, d\mu = 0$. Với mỗi $n \ge 1$, đặt $A_n = \{x \in E : f(x) \ge 1/n\} \in \mathcal{E}$. Hàm $\frac{1}{n}\mathbb{1}_{A_n}$ là hàm đơn giản thỏa $0 \le \frac{1}{n}\mathbb{1}_{A_n} \le f$, nên theo định nghĩa tích phân (supremum) và tính chất (2) của Các tính chất cơ bản của tích phân hàm đơn:
> $$\frac{1}{n}\mu(A_n) = \int_E \frac{1}{n}\mathbb{1}_{A_n} \, d\mu \le \int_E f \, d\mu = 0 \implies \mu(A_n) = 0.$$
> Vì $\{f > 0\} = \bigcup_{n=1}^\infty A_n$, theo Tính chất cơ bản của các tập có độ đo không (mục 2):
> $$\mu(\{f > 0\}) = \mu\left(\bigcup_{n=1}^\infty A_n\right) = 0.$$
> Vậy $f = 0$ $\mu$-a.e. trên $E$.
> 
> ($\Longleftarrow$) Giả sử $N = \{f > 0\}$ có $\mu(N) = 0$. Vì $f = f\mathbb{1}_N$, theo (2) rồi (5):
> $$\int_E f \, d\mu = \int_E f\mathbb{1}_N \, d\mu = \int_N f \, d\mu = 0.$$

> [!lem] Bổ đề Fatou
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và tập đo được $A \in \mathcal{E}$. Giả sử $(f_n)_{n \ge 1}$ là một dãy hàm đo được không âm trên tập $A$ ($f_n \ge 0$). Khi đó $\liminf_{n} f_n$ đo được (Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn) và:
> $$\int_A \liminf_{n \to \infty} f_n \, d\mu \le \liminf_{n \to \infty} \int_A f_n \, d\mu$$

> [!prf]
> Đặt $L = \liminf_{n \to \infty} \int_A f_n \, d\mu \in [0, +\infty]$.
> 
> **Trường hợp 1:** Nếu $L = +\infty$, bất đẳng thức hiển nhiên nghiệm đúng.
> 
> **Trường hợp 2:** Nếu $L < +\infty$.
> 
> **Bước 1: Trích dãy con đạt giới hạn tích phân**  
> Theo tính chất của giới hạn dưới của dãy số thực, tồn tại một dãy con $(f_{n_k})_{k \ge 1}$ sao cho:
> $$\lim_{k \to \infty} \int_A f_{n_k} \, d\mu = L$$
> 
> **Bước 2: Xây dựng dãy hàm tăng**  
> Với mỗi $k \ge 1$, đặt:
> $$g_k = \inf_{j \ge k} f_{n_j}$$
> Theo Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn, $g_k$ là hàm đo được không âm. Ta có $g_k \le f_{n_k}$, và $(g_k)_{k \ge 1}$ là dãy tăng đơn điệu:
> $$0 \le g_1 \le g_2 \le \dots \le g_k \le g_{k+1} \le \dots$$
> Dãy $(g_k)$ là dãy tăng nên hội tụ từng điểm về: 
> $$g = \lim_{k \to \infty} g_k = \sup_{k \ge 1} \inf_{j \ge k} f_{n_j} = \liminf_{k \to \infty} f_{n_k} \ge \liminf_{n \to \infty} f_n.$$ 
> 
> **Bước 3: Chéo hóa các hàm đơn giản (kỹ thuật Beppo Levi)**  
> Với mỗi $k \ge 1$, áp dụng Bổ đề Xấp xỉ cho hàm đo được không âm $g_k$: tồn tại dãy hàm đơn giản không âm $(s_{k, m})_{m \ge 1}$ với $s_{k, m} \nearrow g_k$ khi $m \to \infty$. Với mỗi $m \ge 1$, đặt:
> $$t_m = \max_{1 \le k \le m} s_{k, m}.$$
> Theo Tính đóng của lớp hàm đơn giản, $t_m$ là hàm đơn giản không âm. Hơn nữa:
> - **Tính đơn điệu:** Với $k \le m$, ta có $s_{k, m} \le s_{k, m+1} \le t_{m+1}$; kết hợp với $s_{m+1, m+1} \ge 0$ ta thu được $t_m \le t_{m+1}$.
> - **Chặn trên:** Với $k \le m$, $s_{k, m} \le g_k \le g_m \le g$, suy ra $t_m \le g_m \le g$ và $\lim_{m} t_m \le g$.
> - **Chặn dưới:** Cố định $k$. Với mọi $m \ge k$ ta có $s_{k, m} \le t_m$. Cho $m \to \infty$ được $g_k \le \lim_{m} t_m$. Cho $k \to \infty$ được $g \le \lim_{m} t_m$.
> 
> Vậy $t_m \nearrow g$ trên $A$.
> 
> ```text
> m = 1       m = 2       m = 3       ...    m (chỉ số cột: độ mịn hàm đơn s_{k,m})
>     ┌───────────┬───────────┬───────────┬───────┐
> k=1 │  s_{1,1}  │  s_{1,2}  │  s_{1,3}  │  ...  │ ──(m→∞)──►  g_1
>     ├───────────┼───────────┼───────────┼───────┤                ▲
> k=2 │  s_{2,1}  │  s_{2,2}  │  s_{2,3}  │  ...  │ ──(m→∞)──►  g_2    │
>     ├───────────┼───────────┼───────────┼───────┤                ▲    │ (k→∞)
> k=3 │  s_{3,1}  │  s_{3,2}  │  s_{3,3}  │  ...  │ ──(m→∞)──►  g_3    │ Dãy tăng g_k
>     ├───────────┼───────────┼───────────┼───────┤                ▲    │
>  :  │     :     │     :     │     :     │   \   │                :    ▼
>     └───────────┴───────────┴───────────┴───────┘             ─────
>                                                                g  (Đích cuối)
> ```
> ```text
> Bước m = 1:     Bước m = 2:               Bước m = 3:
> ┌───────────┐   ┌───────────────────┐     ┌───────────────────────────────┐
> │  s_{1,1}  │   │  s_{1,1}   s_{1,2}│     │  s_{1,1}   s_{1,2}   s_{1,3}  │
> └───────────┘   │  s_{2,1}  [s_{2,2}]     │  s_{2,1}   s_{2,2}   s_{2,3}  │
>                 └───────────────────┘     │  s_{3,1}   s_{3,2}  [s_{3,3}] │
> t_1 = s_{1,1}   t_2 = max (khối 2x2)      └───────────────────────────────┘
>                                           t_3 = max (khối 3x3)
> 
> ```
> 
> **Bước 4: Kết luận** Theo Bổ đề Hội tụ cho dãy đơn giản tăng $t_m \nearrow g$: $$\int_A g \, d\mu = \lim_{m \to \infty} \int_A t_m \, d\mu.$$ Do $t_m \le g_m \le f_{n_m}$, theo tính đơn điệu của tích phân ta có $\int_A t_m \, d\mu \le \int_A f_{n_m} \, d\mu$. Cho $m \to \infty$: $$\int_A g \, d\mu \le \lim_{m \to \infty} \int_A f_{n_m} \, d\mu = L.$$ Mặt khác, vì $\liminf_{n \to \infty} f_n \le g$, tiếp tục áp dụng tính đơn điệu của tích phân: $$\int_A \liminf_{n \to \infty} f_n \, d\mu \le \int_A g \, d\mu \le L = \liminf_{n \to \infty} \int_A f_n \, d\mu.$$

> [!thm] Định lý hội tụ đơn điệu (Beppo Levi, MCT)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$, tập đo được $A \in \mathcal{E}$ và $(f_n)_{n \ge 1}$ là dãy hàm đo được không âm tăng đơn điệu ($0 \le f_1 \le f_2 \le \dots$) hội tụ từng điểm về $f$ trên $A$. Khi đó $f$ đo được và:
> $$\lim_{n \to \infty} \int_A f_n \, d\mu = \int_A f \, d\mu$$
> (Bổ đề Hội tụ chính là trường hợp đặc biệt khi $f_n$ là các hàm đơn giản.)

> [!prf]
> Hàm $f = \sup_n f_n$ đo được theo Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn. Vì $f_n \le f_{n+1} \le f$, tính chất (3) của Các tính chất của tích phân cho hàm đo được không âm cho dãy số $\int_A f_n \, d\mu$ tăng và bị chặn trên bởi $\int_A f \, d\mu$, nên
> $$\lim_{n \to \infty} \int_A f_n \, d\mu \le \int_A f \, d\mu.$$
> Ngược lại, vì $f = \lim_n f_n = \liminf_n f_n$, Bổ đề Fatou cho
> $$\int_A f \, d\mu = \int_A \liminf_{n \to \infty} f_n \, d\mu \le \liminf_{n \to \infty} \int_A f_n \, d\mu = \lim_{n \to \infty} \int_A f_n \, d\mu.$$
> Hai bất đẳng thức cho điều phải chứng minh.

> [!cor] Tính tuyến tính của tích phân hàm đo được không âm
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và tập đo được $A \in \mathcal{E}$. Giả sử $f, g: E \to [0, \infty]$ là các hàm đo được không âm. Khi đó:
> 
> 1. Tính tuyến tính với phép cộng:
>    $$\int_A (f + g) \, d\mu = \int_A f \, d\mu + \int_A g \, d\mu$$
> 
> 2. Tính thuần nhất với hằng số $c \ge 0$:
>    $$\int_A c \cdot f \, d\mu = c \int_A f \, d\mu$$

> [!prf] 
> **Chứng minh (1):**
> Theo Bổ đề Xấp xỉ, tồn tại các hàm đơn giản không âm $s_n \nearrow f$ và $t_n \nearrow g$ trên $A$. Khi đó $(s_n + t_n)$ là dãy hàm đơn giản không âm (Tính đóng của lớp hàm đơn giản) tăng dần về $f + g$. Áp dụng Bổ đề Hội tụ cho $f + g$, rồi tính cộng tính của tích phân hàm đơn (tính chất (2) của Các tính chất đại số của tích phân cho hàm đơn), rồi Bổ đề Hội tụ lần lượt cho $f$ và $g$:
> $$\int_A (f + g) \, d\mu = \lim_{n \to \infty} \int_A (s_n + t_n) \, d\mu = \lim_{n \to \infty} \left( \int_A s_n \, d\mu + \int_A t_n \, d\mu \right) = \int_A f \, d\mu + \int_A g \, d\mu.$$
> 
> **Chứng minh (2):**
> Nếu $c = 0$, hai vế hiển nhiên bằng $0$. Nếu $c > 0$, lấy $s_n \nearrow f$ như trên; khi đó $c \cdot s_n \nearrow c \cdot f$. Áp dụng Bổ đề Hội tụ, tính thuần nhất của tích phân hàm đơn (tính chất (3) của Các tính chất đại số của tích phân cho hàm đơn) rồi Bổ đề Hội tụ cho $f$:
> $$\int_A c f \, d\mu = \lim_{n \to \infty} \int_A c s_n \, d\mu = c \lim_{n \to \infty} \int_A s_n \, d\mu = c \int_A f \, d\mu.$$

# Tích phân hàm có dấu bất kỳ

> [!def] Phân rã chính tắc và Định nghĩa tích phân Lebesgue
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$ và tập đo được $A \in \mathcal{E}$. Cho hàm số đo được $f: E \to [-\infty, +\infty]$.
> 
> 1. Phân rã chính tắc: Ta định nghĩa **phần dương** $f^+$ và **phần âm** $f^-$ của $f$ bởi:
>    $$f^+(x) = \max(f(x), 0) = f(x) \vee 0, \quad f^-(x) = \max(-f(x), 0) = -(f(x) \wedge 0)$$
>    Khi đó $f^+$ và $f^-$ là các hàm đo được không âm trên $E$ (Tính Đo được của Hàm Hợp qua Ánh xạ Borel), thỏa mãn:
>    $$f = f^+ - f^-, \quad |f| = f^+ + f^-$$
> 
> 2. Hàm khả tích: Hàm số $f$ được gọi là **khả tích** (integrable) trên $A$ theo độ đo $\mu$ nếu cả hai tích phân thành phần đều hữu hạn:
>    $$\int_A f^+ \, d\mu < \infty \quad \text{và} \quad \int_A f^- \, d\mu < \infty$$
>    Khi đó, **tích phân Lebesgue** của $f$ trên $A$ được định nghĩa là:
>    $$\int_A f \, d\mu = \int_A f^+ \, d\mu - \int_A f^- \, d\mu$$
>    Không gian tất cả các hàm khả tích trên $E$ được ký hiệu là $\mathcal{L}^1(E, \mathcal{E}, \mu)$.
> 
> 3. Quy ước mở rộng: Nếu có nhiều nhất một trong hai đại lượng $\int_A f^+ \, d\mu$ hoặc $\int_A f^- \, d\mu$ bằng $+\infty$, tích phân $\int_A f \, d\mu$ vẫn được xác định trong $[-\infty, +\infty]$ theo cùng công thức hiệu số trên. Nếu cả hai tích phân đều bằng $+\infty$, tích phân của $f$ không tồn tại.

> [!rem] Hàm khả tích hữu hạn hầu khắp nơi
> Nếu $f \in \mathcal{L}^1(E, \mathcal{E}, \mu)$ thì $|f| < \infty$ hầu khắp nơi. Thật vậy, đặt $N = \{|f| = \infty\} \in \mathcal{E}$; với mọi $n$, hàm đơn giản $n\mathbb{1}_N \le |f|$ nên theo định nghĩa tích phân $n\,\mu(N) \le \int_E |f| \, d\mu < \infty$, suy ra $\mu(N) \le \frac{1}{n}\int_E |f| \, d\mu \to 0$.
> Do đó khi nói về tổng $f + g$ của hai hàm khả tích (ở mệnh đề dưới), ta hiểu $f, g$ nhận giá trị thực (có thể đổi giá trị trên tập độ đo $0$ mà không đổi các tích phân, theo tính chất (4) của mệnh đề dưới).

> [!prp] Các tính chất cơ bản của tích phân hàm khả tích
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$, tập đo được $A \in \mathcal{E}$, và $f, g \in \mathcal{L}^1(E, \mathcal{E}, \mu)$. Khi đó:
> 
> 1. Tiêu chuẩn khả tích tuyệt đối và Bất đẳng thức tam giác: Ta có $f \in \mathcal{L}^1(E, \mathcal{E}, \mu)$ khi và chỉ khi $|f| \in \mathcal{L}^1(E, \mathcal{E}, \mu)$. Trong trường hợp đó:
>    $$\left| \int_A f \, d\mu \right| \le \int_A |f| \, d\mu$$
> 
> 2. Tính tuyến tính: Không gian $\mathcal{L}^1(E, \mathcal{E}, \mu)$ là một không gian vectơ thực, và với mọi $\alpha, \beta \in \mathbb{R}$:
>    $$\int_A (\alpha f + \beta g) \, d\mu = \alpha \int_A f \, d\mu + \beta \int_A g \, d\mu$$
> 
> 3. Tính bảo toàn thứ tự: Nếu $f \le g$ $\mu$-a.e trên $A$, thì:
>    $$\int_A f \, d\mu \le \int_A g \, d\mu$$
> 
> 4. Tính bất biến hầu khắp nơi: Nếu $f = g$ $\mu$-a.e trên $A$, thì:
>    $$\int_A f \, d\mu = \int_A g \, d\mu$$

> [!prf]
> **Chứng minh tiêu chuẩn khả tích tuyệt đối:**
> Do $|f| = f^+ + f^-$ và $f^+, f^-$ là các hàm đo được không âm, theo Tính tuyến tính của tích phân hàm đo được không âm:
> $$\int_A |f| \, d\mu = \int_A f^+ \, d\mu + \int_A f^- \, d\mu$$
> Do đó $\int_E |f| \, d\mu < \infty$ khi và chỉ khi $\int_E f^+ \, d\mu < \infty$ và $\int_E f^- \, d\mu < \infty$, tức $f \in \mathcal{L}^1(E, \mathcal{E}, \mu)$. Khi đó, theo tính đơn điệu theo miền (tính chất (1) của Các tính chất của tích phân cho hàm đo được không âm), $\int_A f^\pm \, d\mu \le \int_E f^\pm \, d\mu < \infty$ với mọi $A \in \mathcal{E}$, nên $\int_A f \, d\mu$ xác định.
> 
> Bất đẳng thức tam giác cho các số thực không âm $a = \int_A f^+ \, d\mu$, $b = \int_A f^- \, d\mu$:
> $$\left| \int_A f \, d\mu \right| = |a - b| \le a + b = \int_A |f| \, d\mu$$
> 
> **Chứng minh tính tuyến tính:**
> *Bước 1: $\mathcal{L}^1$ là không gian vectơ.* Với $f, g \in \mathcal{L}^1$, ta có $|f + g| \le |f| + |g|$. Theo tính đơn điệu theo hàm (tính chất (3) của Các tính chất của tích phân cho hàm đo được không âm) và Tính tuyến tính của tích phân hàm đo được không âm:
> $$\int_E |f + g| \, d\mu \le \int_E |f| \, d\mu + \int_E |g| \, d\mu < \infty$$
> nên $f + g \in \mathcal{L}^1$ (theo tiêu chuẩn khả tích tuyệt đối). Với $\alpha \in \mathbb{R}$, $\int_E |\alpha f| \, d\mu = |\alpha| \int_E |f| \, d\mu < \infty$ (tính thuần nhất của tích phân không âm), nên $\alpha f \in \mathcal{L}^1$.
> 
> *Bước 2: Tính cộng tính.* Đặt $h = f + g$. Từ $h^+ - h^- = (f^+ - f^-) + (g^+ - g^-)$ ta có
> $$h^+ + f^- + g^- = h^- + f^+ + g^+,$$
> hai vế là tổng của các hàm đo được không âm. Lấy tích phân trên $A$ cả hai vế và áp dụng Tính tuyến tính của tích phân hàm đo được không âm:
> $$\int_A h^+ \, d\mu + \int_A f^- \, d\mu + \int_A g^- \, d\mu = \int_A h^- \, d\mu + \int_A f^+ \, d\mu + \int_A g^+ \, d\mu.$$
> Tất cả các tích phân đều hữu hạn nên chuyển vế được:
> $$\int_A h \, d\mu = \int_A h^+ \, d\mu - \int_A h^- \, d\mu = \int_A f \, d\mu + \int_A g \, d\mu.$$
> 
> *Bước 3: Tính thuần nhất.* Với $\alpha \ge 0$: $(\alpha f)^\pm = \alpha f^\pm$, nên theo tính thuần nhất của tích phân không âm, $\int_A \alpha f \, d\mu = \alpha \int_A f \, d\mu$. Với $\alpha = -1$: $(-f)^+ = f^-$, $(-f)^- = f^+$, nên $\int_A (-f) \, d\mu = \int_A f^- \, d\mu - \int_A f^+ \, d\mu = -\int_A f \, d\mu$. Với $\alpha < 0$ bất kỳ: $\alpha f = |\alpha|(-f)$, ghép hai trường hợp trên. Kết hợp với Bước 2 ta được tính tuyến tính.
> 
> **Chứng minh tính bảo toàn thứ tự:**
> Theo Phát biểu tương đương của tập có tính hầu khắp nơi, tồn tại $N \in \mathcal{E}$ với $\mu(N) = 0$ và $f \le g$ trên $A \setminus N$. Đặt $\varphi = (g - f)^-$ (đo được không âm, và $g - f \in \mathcal{L}^1$ theo tính tuyến tính). Vì $g - f \ge 0$ trên $A \setminus N$ nên $\varphi = 0$ trên $A \setminus N$, do đó $\varphi\mathbb{1}_A = \varphi\mathbb{1}_{A \cap N}$. Theo tính chất (2) rồi (5) của Các tính chất của tích phân cho hàm đo được không âm (với $\mu(A \cap N) \le \mu(N) = 0$):
> $$\int_A \varphi \, d\mu = \int_E \varphi\mathbb{1}_{A \cap N} \, d\mu = \int_{A \cap N} \varphi \, d\mu = 0.$$
> Vậy $\int_A (g - f) \, d\mu = \int_A (g - f)^+ \, d\mu - 0 \ge 0$. Theo tính tuyến tính, $\int_A g \, d\mu - \int_A f \, d\mu \ge 0$.
> 
> **Chứng minh tính bất biến hầu khắp nơi:**
> Do $f = g$ $\mu$-a.e trên $A$, ta có đồng thời $f \le g$ và $g \le f$ $\mu$-a.e. trên $A$. Áp dụng tính bảo toàn thứ tự cho cả hai chiều: $\int_A f \, d\mu = \int_A g \, d\mu$.

> [!thm] Định lý hội tụ bị trội (Lebesgue, DCT)
> Cho không gian độ đo $(E, \mathcal{E}, \mu)$, tập đo được $A \in \mathcal{E}$ và $(f_n)_{n \ge 1}$ là dãy hàm đo được trên $A$ hội tụ hầu khắp nơi về $f$ ($f_n \to f$ $\mu$-a.e. trên $A$). Nếu tồn tại hàm khả tích không âm $g \in \mathcal{L}^1(A, \mathcal{E}, \mu)$ sao cho $|f_n| \le g$ $\mu$-a.e. trên $A$ với mọi $n \ge 1$, thì $f_n, f \in \mathcal{L}^1(A, \mathcal{E}, \mu)$ và:
> $$\lim_{n \to \infty} \int_A f_n \, d\mu = \int_A f \, d\mu, \qquad \lim_{n \to \infty} \int_A |f_n - f| \, d\mu = 0.$$

> [!prf]
> Nhờ **Tính bất biến hầu khắp nơi** và **Tính chất cơ bản của các tập có độ đo không**, ta có thể bỏ qua hợp đếm được các tập ngoại lệ có độ đo $0$ và coi $f_n \to f$, $|f_n| \le g$ tại mọi điểm trên $A$. Hàm $f = \lim_n f_n$ đo được theo **Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn** và thỏa $|f| \le g$. Theo tính bảo toàn thứ tự và tiêu chuẩn khả tích tuyệt đối trong **Các tính chất cơ bản của tích phân hàm khả tích**, $f_n, f \in \mathcal{L}^1(A, \mathcal{E}, \mu)$.
> 
> Hai dãy $g + f_n \ge 0$ và $g - f_n \ge 0$ đều đo được không âm trên $A$. Áp dụng **Bổ đề Fatou** lần lượt cho $g + f_n$ và $g - f_n$, kết hợp **Tính tuyến tính** của tích phân hàm khả tích (các tích phân đều hữu hạn nên tách được):
> $$\int_A g \, d\mu + \int_A f \, d\mu \le \liminf_{n \to \infty} \int_A (g + f_n) \, d\mu = \int_A g \, d\mu + \liminf_{n \to \infty} \int_A f_n \, d\mu,$$
> $$\int_A g \, d\mu - \int_A f \, d\mu \le \liminf_{n \to \infty} \int_A (g - f_n) \, d\mu = \int_A g \, d\mu - \limsup_{n \to \infty} \int_A f_n \, d\mu.$$
> Triệt tiêu số thực hữu hạn $\int_A g \, d\mu$ ở hai vế cho $\limsup_{n} \int_A f_n \, d\mu \le \int_A f \, d\mu \le \liminf_{n} \int_A f_n \, d\mu$, suy ra $\lim_{n \to \infty} \int_A f_n \, d\mu = \int_A f \, d\mu$. Áp dụng kết quả vừa chứng minh cho dãy $|f_n - f| \to 0$ (bị trội bởi $2g \in \mathcal{L}^1$) ta thu được $\lim_{n \to \infty} \int_A |f_n - f| \, d\mu = 0$.

> [!obs] Không gian thương $L^1$
> Quan hệ bằng nhau hầu khắp nơi ($f \sim g \iff f = g \text{ a.e.}$) là một quan hệ tương đương; nó tương thích với các phép toán vectơ vì hợp của hai tập có độ đo $0$ có độ đo $0$ (Tính chất cơ bản của các tập có độ đo không), và tích phân không đổi trên các lớp tương đương theo tính bất biến hầu khắp nơi.
> 
> Ta định nghĩa không gian thương:
> $$L^1(E, \mathcal{E}, \mu) = \mathcal{L}^1(E, \mathcal{E}, \mu) / \sim$$
> Trên $L^1(E, \mathcal{E}, \mu)$, đại lượng:
> $$\|f\|_{L^1} = \int_E |f| \, d\mu$$
> xác định một **chuẩn** (norm) thực sự:
> - Tính không suy biến: $\|f\|_{L^1} = 0 \iff \int_E |f| \, d\mu = 0 \iff |f| = 0 \text{ a.e.}$ (tính chất (6) của Các tính chất của tích phân cho hàm đo được không âm) $\iff f = 0$ trong không gian thương.
> - Tính thuần nhất: $\|\alpha f\|_{L^1} = |\alpha| \, \|f\|_{L^1}$ (tính thuần nhất của tích phân không âm).
> - Bất đẳng thức tam giác: $\|f + g\|_{L^1} \le \|f\|_{L^1} + \|g\|_{L^1}$, suy ra từ $|f + g| \le |f| + |g|$, tính đơn điệu theo hàm và Tính tuyến tính của tích phân hàm đo được không âm.
> 
> Ta quy ước đồng nhất mỗi hàm $f \in \mathcal{L}^1$ với lớp tương đương của nó trong $L^1$. (Tính đầy đủ của $L^1$, tức $L^1$ là không gian Banach, là định lý Riesz–Fischer, ta chưa chứng minh trong note này.)

# Kỹ thuật Standard Machine

> [!rem] Tiêu Chuẩn Hợp Lệ Để Xác Định Tích Phân Lebesgue
> Cho không gian đo $(E,\mathcal E,\mu)$ và hàm $f:E\to\overline{\mathbb R}$.
>
> 1. **Độ đo hợp lệ:** $\mu$ phải là độ đo trên $\mathcal E$. Nếu $\mu$ được định nghĩa mới, cần chứng minh $\mu(\emptyset)=0$ và $\sigma$-cộng tính.
> 2. **Hàm đo được:** $f$ phải $\mathcal E/\mathcal B(\overline{\mathbb R})$-đo được. Với hàm hợp $h\circ T$, cần $T:(E,\mathcal E)\to(F,\mathcal F)$ và $h:(F,\mathcal F)\to(\overline{\mathbb R},\mathcal B(\overline{\mathbb R}))$ đo được, khi đó
>    $$(h\circ T)^{-1}(B)=T^{-1}\big(h^{-1}(B)\big)\in\mathcal E,\quad \forall B\in\mathcal B(\overline{\mathbb R}).$$
> 3. **Tích phân xác định:** Nếu $f\ge0$ đo được thì $\int_E f\,d\mu\in[0,+\infty]$ luôn xác định. Nếu $f$ có dấu, $f=f^+-f^-$ và tích phân xác định khi $\min\{\int_E f^+\,d\mu,\int_E f^-\,d\mu\}<\infty$ (loại dạng $\infty-\infty$).
> 4. **Hàm khả tích:** $f\in\mathcal L^1(E,\mathcal E,\mu)$ khi và chỉ khi $\int_E|f|\,d\mu<\infty$. Khi đó $\int_E f^\pm\,d\mu$ đều hữu hạn nên phép tách $f=f^+-f^-$ và tính tuyến tính được áp dụng hợp lệ.

> [!obs] Standard Machine 3 Bước Cho Chứng Minh Đại Số (Hệ $\pi$-$\lambda$ Dynkin)
> Để chứng minh tính chất $\mathcal P(C)$ đúng với mọi $C\in\sigma(\mathcal C)$, khi $\mathcal P$ liên quan đến số đo:
>
> **Bước 1 (Chọn $\pi$-hệ):** Chọn họ sinh $\mathcal C$ đóng với giao hữu hạn sao cho $\sigma(\mathcal C)$ đúng là $\sigma$-đại số mục tiêu.
>
> **Bước 2 (Thiết lập $\lambda$-hệ):** Đặt $\mathcal H=\{C\in\sigma(\mathcal C):\mathcal P(C)\text{ đúng}\}$ và kiểm tra:
> - Toàn không gian: $\Omega\in\mathcal H$.
> - Đóng với hiệu chuẩn: $C_1\subseteq C_2$, $C_1,C_2\in\mathcal H\Rightarrow C_2\setminus C_1\in\mathcal H$ (nếu dùng tính chất trừ của độ đo thì cần độ đo hữu hạn).
> - Đóng với giới hạn tăng: $C_n\in\mathcal H$, $C_n\uparrow C\Rightarrow C\in\mathcal H$ (dùng tính liên tục dưới của độ đo).
>
> **Bước 3 (Kích hoạt Dynkin):** Kiểm tra trực tiếp $\mathcal P(C)$ với mọi $C\in\mathcal C$, tức $\mathcal C\subseteq\mathcal H$. Theo Định lý $\pi$-$\lambda$ của Dynkin, $\sigma(\mathcal C)\subseteq\mathcal H$, tức $\mathcal H=\sigma(\mathcal C)$.

> [!obs] Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được
> Cho $T:(E,\mathcal E)\to(F,\mathcal F)$ và độ đo $\nu$ trên $(F,\mathcal F)$ thỏa $\nu(B)=\mu(T^{-1}(B))$. Cần chứng minh
> $$\int_F h\,d\nu=\int_E h\circ T\,d\mu.$$
>
> **Xác lập trước:**
> - $T$ đo được (trực tiếp hoặc qua Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh).
> - $\nu=\mu\circ T^{-1}$ là độ đo hợp lệ (Tính Chất Hợp Lệ Của Độ Đo Đẩy).
> - $h\ge0$ đo được hoặc $h\in\mathcal L^1(F,\mathcal F,\nu)$.
>
> **Tầng 1 (Hàm chỉ thị):** Với $B\in\mathcal F$, ta có $\mathbb 1_B\circ T=\mathbb 1_{T^{-1}(B)}$ nên
> $$\int_F\mathbb 1_B\,d\nu=\nu(B)=\mu(T^{-1}(B))=\int_E\mathbb 1_B\circ T\,d\mu.$$
>
> **Tầng 2 (Hàm đơn giản không âm):** Với $s=\sum_{i=1}^m a_i\mathbb 1_{B_i}$, $a_i\ge0$, $B_i\in\mathcal F$, ta có $s\circ T=\sum_i a_i\mathbb 1_{T^{-1}(B_i)}$. Áp dụng Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ) ở cả hai không gian và Tầng 1:
> $$\int_F s\,d\nu=\sum_{i=1}^m a_i\,\nu(B_i)=\sum_{i=1}^m a_i\,\mu(T^{-1}(B_i))=\int_E s\circ T\,d\mu.$$
>
> **Tầng 3 (Hàm đo được không âm):** Với $h\ge0$, theo Bổ đề Xấp xỉ chọn các hàm đơn giản không âm $s_n\nearrow h$ trên $F$. Khi đó $s_n\circ T$ là hàm đơn giản không âm (Tính đóng của lớp hàm đơn giản) và $s_n\circ T\nearrow h\circ T$ trên $E$. Áp dụng Bổ đề Hội tụ ở cả hai không gian và Tầng 2:
> $$\int_F h\,d\nu=\lim_{n\to\infty}\int_F s_n\,d\nu=\lim_{n\to\infty}\int_E s_n\circ T\,d\mu=\int_E h\circ T\,d\mu.$$
>
> **Tầng 4 (Hàm khả tích có dấu):** Với $h\in\mathcal L^1(F,\mathcal F,\nu)$, áp dụng Tầng 3 cho $|h|$:
> $$\int_E|h\circ T|\,d\mu=\int_F|h|\,d\nu<\infty,$$
> nên $h\circ T\in\mathcal L^1(E,\mathcal E,\mu)$. Vì $(h\circ T)^\pm=h^\pm\circ T$, áp dụng Tầng 3 cho $h^\pm$ rồi lấy hiệu:
> $$\int_F h\,d\nu=\int_E h\circ T\,d\mu.$$
>
> **Trường hợp xác suất:** Khi $\mu=\mathbb P$ và $T=X$ là biến ngẫu nhiên, $\nu=\mathbb P^X$ và đẳng thức trở thành $\mathbb E[h(X)]=\int_F h\,d\mathbb P^X$ (LOTUS).

# Kỳ vọng

> [!def] Kỳ vọng
> Cho $(\Omega, \mathcal{A}, \mathbb{P})$ là một không gian xác suất. Đối với một biến ngẫu nhiên thực $X: \Omega \to \mathbb{R}$, nếu $X \ge 0$ hầu chắc chắn ($\mathbb{P}\text{-a.s.}$) hoặc $X$ khả tích ($X \in \mathcal{L}^1(\Omega, \mathcal{A}, \mathbb{P})$), ta định nghĩa giá trị kỳ vọng $\mathbb{E}X$ là tích phân Lebesgue của $X$ trên $\Omega$ theo độ đo xác suất $\mathbb{P}$:
> $$\mathbb{E}X := \int_{\Omega} X(\omega) \, d\mathbb{P}(\omega) = \int_{\Omega} X(\omega) \, \mathbb{P}(d\omega)$$
> (Khi $X \ge 0$ a.s., ta có $X^- = 0$ a.s. nên $\int_\Omega X^- \, d\mathbb{P} = 0$ theo tính chất (6) của Các tính chất của tích phân cho hàm đo được không âm, và $\mathbb{E}X = \int_\Omega X^+ \, d\mathbb{P} \in [0, \infty]$.)

> [!def] Phân phối xác suất & Hàm kéo về
> Cho không gian xác suất $(\Omega, \mathcal{A}, \mathbb{P})$, không gian đo được $(E, \mathcal{E})$ và $X: \Omega \to E$ là một biến ngẫu nhiên đo được.
> 
> 1. **Phân phối xác suất:** Ánh xạ $X$ cảm sinh một độ đo xác suất $\mathbb{P}^X$ (chính là độ đo đẩy $X_*\mathbb{P}$) trên $(E, \mathcal{E})$, định nghĩa bởi:
>    $$\mathbb{P}^X(B) := \mathbb{P}(X^{-1}(B)) = \mathbb{P}(X \in B), \quad \forall B \in \mathcal{E}$$
>    Độ đo $\mathbb{P}^X$ được gọi là phân phối (hay luật) của biến ngẫu nhiên $X$. Theo Tính Chất Hợp Lệ Của Độ Đo Đẩy, $\mathbb{P}^X$ là một độ đo xác suất hợp lệ trên $(E, \mathcal{E})$.
> 
> 2. **Hàm kéo về:** Cho hàm đo được $h: (E, \mathcal{E}) \to (\mathbb{R}, \mathcal{B})$. Phép toán kéo về của $h$ qua $X$, ký hiệu là $X^*h: \Omega \to \mathbb{R}$, xác định bởi ánh xạ hợp thành:
>    $$(X^*h)(\omega) := (h \circ X)(\omega) = h(X(\omega))$$
>    Do hợp của các ánh xạ đo được là một ánh xạ đo được (theo Tính Đo được của Hàm Hợp qua Ánh xạ Borel), $X^*h = h(X)$ tạo thành một biến ngẫu nhiên thực trên $\Omega$.

> [!lem] Quy tắc kỳ vọng (LOTUS: Law of the Unconscious Statistician)
> Cho biến ngẫu nhiên $X: (\Omega, \mathcal{A}) \to (E, \mathcal{E})$ có phân phối $\mathbb{P}^X$, và hàm đo được $h: (E, \mathcal{E}) \to (\mathbb{R}, \mathcal{B})$. Khi đó:
> 
> (a) Ta có $h(X) \in \mathcal{L}^1(\Omega, \mathcal{A}, \mathbb{P})$ khi và chỉ khi $h \in \mathcal{L}^1(E, \mathcal{E}, \mathbb{P}^X)$.
> 
> (b) Nếu $h \ge 0$ hoặc $h$ thỏa mãn điều kiện khả tích ở mục (a), ta có:
> $$\mathbb{E}\{h(X)\} = \int_{\Omega} h(X(\omega)) \, d\mathbb{P}(\omega) = \int_E h(x) \, d\mathbb{P}^X(x)$$

![[lotus-expectation-rule.webp|400]]

> [!prf]
> Ta chứng minh đẳng thức bằng Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được:
> 
> **Tầng 1: Hàm chỉ thị**  
> Xét $h = \mathbb{1}_B$ với $B \in \mathcal{E}$ bất kỳ. Ta có $\mathbb{1}_B(X(\omega)) = \mathbb{1}_{X^{-1}(B)}(\omega)$. Theo tính chất (2) của Các tính chất cơ bản của tích phân hàm đơn (với $\alpha = 1$, $A = \Omega$):
> $$\int_{\Omega} \mathbb{1}_B(X(\omega)) \, d\mathbb{P}(\omega) = \mathbb{P}(X^{-1}(B)).$$
> Mặt khác, cũng theo tính chất đó trên $(E, \mathcal{E}, \mathbb{P}^X)$ và định nghĩa $\mathbb{P}^X$:
> $$\int_E \mathbb{1}_B(x) \, d\mathbb{P}^X(x) = \mathbb{P}^X(B) = \mathbb{P}(X^{-1}(B)).$$
> Hai vế bằng nhau.
> 
> **Tầng 2: Hàm đơn giản không âm**  
> Xét $s = \sum_{i=1}^n c_i \mathbb{1}_{B_i}$ với $c_i \ge 0$ và $B_i \in \mathcal{E}$. Khi đó $s \circ X = \sum_i c_i \mathbb{1}_{X^{-1}(B_i)}$. Áp dụng Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ) ở cả hai không gian và kết quả Tầng 1:
> $$\int_{\Omega} s(X(\omega)) \, d\mathbb{P}(\omega) = \sum_{i=1}^n c_i \, \mathbb{P}(X^{-1}(B_i)) = \sum_{i=1}^n c_i \, \mathbb{P}^X(B_i) = \int_E s(x) \, d\mathbb{P}^X(x).$$
> 
> **Tầng 3: Hàm đo được không âm ($h \ge 0$)**  
> Giả sử $h: E \to [0, \infty]$ đo được. Theo Bổ đề Xấp xỉ, tồn tại các hàm đơn giản không âm $s_n \nearrow h$ trên $E$; khi đó $s_n \circ X$ là các hàm đơn giản không âm (Tính đóng của lớp hàm đơn giản) và $s_n \circ X \nearrow h \circ X$ trên $\Omega$. Áp dụng Bổ đề Hội tụ ở cả hai không gian $(\Omega, \mathcal{A}, \mathbb{P})$ và $(E, \mathcal{E}, \mathbb{P}^X)$, kết hợp với Tầng 2 cho mỗi $s_n$:
> $$\int_{\Omega} h(X) \, d\mathbb{P} = \lim_{n \to \infty} \int_{\Omega} s_n(X) \, d\mathbb{P} = \lim_{n \to \infty} \int_E s_n \, d\mathbb{P}^X = \int_E h \, d\mathbb{P}^X.$$
> 
> **Tầng 4: Hàm khả tích bất kỳ**  
> Áp dụng Tầng 3 cho $|h|$ (đo được không âm):
> $$\int_{\Omega} |h(X)| \, d\mathbb{P} = \int_E |h| \, d\mathbb{P}^X.$$
> Theo tiêu chuẩn khả tích tuyệt đối, $h(X) \in \mathcal{L}^1(\Omega, \mathcal{A}, \mathbb{P}) \iff h \in \mathcal{L}^1(E, \mathcal{E}, \mathbb{P}^X)$, đó là khẳng định (a).
> 
> Với (b), khi các tích phân hữu hạn: ta có $(h \circ X)^\pm = h^\pm \circ X$. Áp dụng Tầng 3 cho $h^+$ và $h^-$:
> $$\int_{\Omega} h^\pm(X) \, d\mathbb{P} = \int_E h^\pm \, d\mathbb{P}^X,$$
> rồi trừ hai vế theo định nghĩa tích phân của hàm khả tích:
> $$\int_{\Omega} h(X(\omega)) \, d\mathbb{P}(\omega) = \int_E h(x) \, d\mathbb{P}^X(x).$$

> [!rem] Kỳ vọng dạng thông thường
> Khi $E = \mathbb{R}$ và xét hàm đồng nhất $h(x) = x$, ta thu được các trường hợp cụ thể:
> 
> 1. **Trường hợp rời rạc:** Nếu $X$ có tập giá trị rời rạc với hàm khối lượng xác suất $p(x) = \mathbb{P}(X = x)$, phân phối tương ứng là $\mathbb{P}^X = \sum_x p(x) \delta_x$, công thức trở thành:
>    $$\mathbb{E}X = \sum_{x} x \, p(x)$$
> 
> 2. **Trường hợp liên tục:** Nếu phân phối $\mathbb{P}^X$ tuyệt đối liên tục đối với độ đo Lebesgue $m$, tức là $d\mathbb{P}^X(x) = f_X(x) \, dm(x)$ với hàm mật độ xác suất $f_X$, công thức trở thành:
>    $$\mathbb{E}X = \int_{\mathbb{R}} x \, f_X(x) \, dx$$

> [!prp] Tính chất liên hợp của hàm kéo về và phân phối xác suất
> Cho biến ngẫu nhiên $X: (\Omega, \mathcal{A}, \mathbb{P}) \to (E, \mathcal{E})$ và hàm đo được $h: E \to \mathbb{R}$ thỏa mãn $h \ge 0$ hoặc $h \in \mathcal{L}^1(E, \mathcal{E}, \mathbb{P}^X)$. Phép toán kéo về $X^*$ và phép lấy phân phối $\mathbb{P}^X$ thỏa mãn tính liên hợp qua tích phân:
> $$\langle X^*h, \mathbb{P} \rangle_{\Omega} = \langle h, \mathbb{P}^X \rangle_E$$
> hay dưới dạng tích phân:
> $$\int_{\Omega} (X^*h)(\omega) \, d\mathbb{P}(\omega) = \int_E h(x) \, d\mathbb{P}^X(x)$$

> [!prf]
> Theo định nghĩa các ký hiệu: $\langle X^*h, \mathbb{P} \rangle_{\Omega} := \int_{\Omega} h(X(\omega)) \, d\mathbb{P}(\omega)$ và $\langle h, \mathbb{P}^X \rangle_E := \int_E h(x) \, d\mathbb{P}^X(x)$. Hai đại lượng này bằng nhau theo Quy tắc kỳ vọng (LOTUS), phần (b). Đẳng thức khẳng định toán tử kéo về $X^*$ và toán tử cảm sinh phân phối $X_*$ là hai toán tử liên hợp của nhau qua phép tích phân.

# Độ đo Tích

> [!def] $\sigma$-Đại Số Tích và Hình Chữ Nhật Đo Được
> Cho hai không gian đo được $(E, \mathcal{E})$ và $(F, \mathcal{F})$.
> 
> 1. Một tập con của không gian tích $E \times F$ có dạng $A \times B$ với $A \in \mathcal{E}$ và $B \in \mathcal{F}$ được gọi là một **hình chữ nhật đo được** (measurable rectangle).
> 2. Họ tất cả các hình chữ nhật đo được được ký hiệu là:
>    $$\mathcal{E} \times \mathcal{F} \equiv \{ A \times B : A \in \mathcal{E}, \, B \in \mathcal{F} \}.$$
> 3. **$\sigma$-đại số tích** trên $E \times F$, ký hiệu là $\mathcal{E} \otimes \mathcal{F}$, là $\sigma$-đại số nhỏ nhất sinh bởi họ tất cả các hình chữ nhật đo được:
>    $$\mathcal{E} \otimes \mathcal{F} := \sigma(\mathcal{E} \times \mathcal{F}).$$

> [!obs] Họ hình chữ nhật là một $\pi$-hệ
> Với hai hình chữ nhật đo được, 
> $$(A_1 \times B_1) \cap (A_2 \times B_2) = (A_1 \cap A_2) \times (B_1 \cap B_2) \in \mathcal{E} \times \mathcal{F}$$
> vì $\mathcal{E}, \mathcal{F}$ đóng với phép giao hữu hạn. Vậy $\mathcal{E} \times \mathcal{F}$ là một $\pi$-hệ sinh ra $\mathcal{E} \otimes \mathcal{F}$. Đây là họ sinh ta dùng cho Standard Machine 3 bước và Định Lý Về Tính Duy Nhất Của Độ Đo Mở Rộng Từ $\pi$-Hệ ở các mục dưới.

> [!prp] Tính Đo Được Của Ánh Xạ Lát Cắt
> Cho hai không gian đo được $(E, \mathcal{E})$ và $(F, \mathcal{F})$. Giả sử hàm số $f: E \times F \to \mathbb{R}$ (hoặc $f: E \times F \to [0, \infty]$) là $(\mathcal{E} \otimes \mathcal{F})$-đo được.
> 
> Khi đó:
> 1. Với mỗi $x \in E$ cố định, ánh xạ lát cắt $f_x: F \to \mathbb{R}$ xác định bởi:
>    $$y \longmapsto f(x, y)$$
>    là một ánh xạ $\mathcal{F}$-đo được trên $F$.
> 2. Với mỗi $y \in F$ cố định, ánh xạ lát cắt $f^y: E \to \mathbb{R}$ xác định bởi:
>    $$x \longmapsto f(x, y)$$
>    là một ánh xạ $\mathcal{E}$-đo được trên $E$.

> [!prf]
> Do vai trò của $x$ và $y$ hoàn toàn đối xứng, ta chỉ cần chứng minh cho khẳng định (1): cố định $x \in E$, ánh xạ $f_x: y \mapsto f(x, y)$ là $\mathcal{F}$-đo được trên $F$.
> 
> Ta triển khai chứng minh theo Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được:
> 
> **Tầng 1: Hàm chỉ thị**  
> Xét $f = \mathbb{1}_C$ với $C \in \mathcal{E} \otimes \mathcal{F}$ tùy ý. Với mỗi $x \in E$ cố định, đặt lát cắt của tập $C$ tại $x$:
> $$C_x := \{ y \in F : (x, y) \in C \}.$$
> Khi đó với mọi $y \in F$, $f_x(y) = \mathbb{1}_C(x, y) = \mathbb{1}_{C_x}(y)$. Theo Tính Đo Được Của Hàm Chỉ Thị, ánh xạ $f_x = \mathbb{1}_{C_x}$ là $\mathcal{F}$-đo được khi và chỉ khi $C_x \in \mathcal{F}$.
> 
> Ta chứng minh $C_x \in \mathcal{F}$ với mọi $C \in \mathcal{E} \otimes \mathcal{F}$ bằng Standard Machine 3 Bước Cho Chứng Minh Đại Số (Hệ $\pi$-$\lambda$ Dynkin):
> - *Bước 1 (Chọn $\pi$-hệ):* $\mathcal{C} = \mathcal{E} \times \mathcal{F}$ là $\pi$-hệ với $\sigma(\mathcal{C}) = \mathcal{E} \otimes \mathcal{F}$ (Họ hình chữ nhật là một $\pi$-hệ).
> - *Bước 2 (Thiết lập $\lambda$-hệ):* Đặt $\mathcal{H} = \{ C \in \mathcal{E} \otimes \mathcal{F} : C_x \in \mathcal{F} \}$. Kiểm tra $\mathcal{H}$ là $\lambda$-hệ trên $E \times F$:
>   - Toàn không gian: $(E \times F)_x = F \in \mathcal{F}$, nên $E \times F \in \mathcal{H}$.
>   - Đóng với hiệu chuẩn: Cho $C_1, C_2 \in \mathcal{H}$ với $C_1 \subseteq C_2$. Phép lấy lát cắt bảo toàn phép hiệu: $(C_2 \setminus C_1)_x = (C_2)_x \setminus (C_1)_x \in \mathcal{F}$ vì $\mathcal{F}$ là $\sigma$-đại số; suy ra $C_2 \setminus C_1 \in \mathcal{H}$.
>   - Đóng với giới hạn tăng: Cho $\{C_n\} \subseteq \mathcal{H}$, $C_n \uparrow C$. Phép lấy lát cắt bảo toàn phép hợp đếm được: $C_x = \bigcup_{n} (C_n)_x \in \mathcal{F}$; suy ra $C \in \mathcal{H}$.
> - *Bước 3 (Kích hoạt Dynkin):* Với hình chữ nhật $A \times B$, lát cắt $(A \times B)_x$ bằng $B$ nếu $x \in A$ và bằng $\emptyset$ nếu $x \notin A$; cả hai đều thuộc $\mathcal{F}$, nên $\mathcal{C} \subseteq \mathcal{H}$. Theo Định lý $\pi$-$\lambda$ của Dynkin, $\mathcal{E} \otimes \mathcal{F} = \sigma(\mathcal{C}) \subseteq \mathcal{H}$, tức $\mathcal{H} = \mathcal{E} \otimes \mathcal{F}$.
> 
> **Tầng 2: Hàm đơn giản**  
> Giả sử $f = \sum_{i=1}^m c_i \mathbb{1}_{C_i}$ với $C_i \in \mathcal{E} \otimes \mathcal{F}$. Khi đó $f_x = \sum_{i=1}^m c_i \mathbb{1}_{(C_i)_x}$. Theo Tầng 1, mỗi $\mathbb{1}_{(C_i)_x}$ là $\mathcal{F}$-đo được; tổ hợp tuyến tính hữu hạn của các hàm đo được là đo được (Tính Đo được của Hàm Hợp qua Ánh xạ Borel với hàm liên tục $(u_1, \dots, u_m) \mapsto \sum c_i u_i$). Vậy $f_x$ là $\mathcal{F}$-đo được.
> 
> **Tầng 3: Hàm đo được không âm ($f \ge 0$)**  
> Theo Bổ đề Xấp xỉ (với $A = E \times F$), tồn tại các hàm đơn giản không âm $s_n \nearrow f$ trên $E \times F$. Cố định $x$; theo Tầng 2, mỗi $(s_n)_x$ là $\mathcal{F}$-đo được và $(s_n)_x(y) \nearrow f_x(y)$ với mọi $y$, tức $f_x = \sup_n (s_n)_x$. Theo Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn, $f_x$ là $\mathcal{F}$-đo được.
> 
> **Tầng 4: Hàm đo được có dấu bất kỳ**  
> Với $f: E \times F \to \mathbb{R}$ đo được, phân rã chính tắc $f = f^+ - f^-$ với $f^\pm \ge 0$ đo được. Ta có $f_x = (f^+)_x - (f^-)_x$; theo Tầng 3 cả hai thành phần là $\mathcal{F}$-đo được, nên hiệu của chúng cũng vậy (Tính Đo được của Hàm Hợp qua Ánh xạ Borel với hàm liên tục $(u, v) \mapsto u - v$). Vậy $f_x$ là $\mathcal{F}$-đo được.

> [!rem] (Chứng minh khác cho Tầng 1 của Tính Đo Được Của Ánh Xạ Lát Cắt)
> Ở Tầng 1, thay vì dùng Hệ $\pi$-$\lambda$, ta có thể chứng minh cách thông thường bằng cách chỉ ra họ các tập có lát cắt đo được là một $\sigma$-đại số chứa họ sinh. Cách này gọn hơn vì phép lấy lát cắt giao hoán với **mọi** phép toán tập hợp (bù, hợp đếm được), nên không cần kiểm $\mathcal{E} \times \mathcal{F}$ là $\pi$-hệ và không cần Định lý Dynkin.
> 
> Cố định $x \in E$. Với $C \in \mathcal{E} \otimes \mathcal{F}$, ta cần chứng minh $C_x = \{y \in F : (x, y) \in C\} \in \mathcal{F}$. Đặt:
> $$\mathcal{H} \equiv \big\{ C \in \mathcal{E} \otimes \mathcal{F} : C_x \in \mathcal{F} \big\}.$$
> 
> 1. **Kiểm tra bao hàm $\mathcal{E} \times \mathcal{F} \subseteq \mathcal{H}$:**
>    Với hình chữ nhật $A \times B$ ($A \in \mathcal{E}$, $B \in \mathcal{F}$), lát cắt là $(A \times B)_x = B$ nếu $x \in A$ và $\emptyset$ nếu $x \notin A$. Cả hai đều thuộc $\mathcal{F}$, nên $A \times B \in \mathcal{H}$.
> 
> 2. **Chứng minh $\mathcal{H}$ là một $\sigma$-đại số trên $E \times F$:**
>    - *Chứa không gian mẫu:* $(E \times F)_x = F \in \mathcal{F}$ và $E \times F \in \mathcal{E} \otimes \mathcal{F}$, suy ra $E \times F \in \mathcal{H}$.
>    - *Đóng với phép bù:* Lấy $C \in \mathcal{H}$. Khi đó $C^c \in \mathcal{E} \otimes \mathcal{F}$ và $(C^c)_x = \{y : (x, y) \notin C\} = (C_x)^c \in \mathcal{F}$ vì $\mathcal{F}$ là $\sigma$-đại số. Suy ra $C^c \in \mathcal{H}$.
>    - *Đóng với hợp đếm được:* Cho $\{C_n\}_{n \ge 1} \subseteq \mathcal{H}$. Khi đó $\bigcup_n C_n \in \mathcal{E} \otimes \mathcal{F}$ và $\big(\bigcup_n C_n\big)_x = \bigcup_n (C_n)_x \in \mathcal{F}$. Suy ra $\bigcup_n C_n \in \mathcal{H}$.
> 
> 3. **Kết luận:**
>    $\mathcal{H}$ là $\sigma$-đại số chứa họ sinh $\mathcal{E} \times \mathcal{F}$, nên theo tính tối tiểu của $\sigma$-đại số sinh:
>    $$\mathcal{E} \otimes \mathcal{F} = \sigma(\mathcal{E} \times \mathcal{F}) \subseteq \mathcal{H}.$$
>    Mặt khác, theo định nghĩa $\mathcal{H} \subseteq \mathcal{E} \otimes \mathcal{F}$, do đó $\mathcal{H} = \mathcal{E} \otimes \mathcal{F}$. Vậy $C_x \in \mathcal{F}$ với mọi $C \in \mathcal{E} \otimes \mathcal{F}$.
> 
> **Lưu ý khi nào cách này dùng được:** cách $\sigma$-đại số chỉ chạy khi đại lượng $T(C)$ giao hoán với bù và hợp đếm được bất kỳ (như lát cắt, tạo ảnh). Với Tính Đo Được Của Hàm Diện Tích Lát Cắt, họ $\mathcal{H} = \{C : x \mapsto \nu(C_x) \text{ đo được}\}$ không hiển nhiên đóng với bù hay hợp bất kỳ (số đo của hợp cần số đo của giao), chỉ đóng với hiệu chuẩn và dãy tăng. Khi đó bắt buộc dùng Hệ $\pi$-$\lambda$.

> [!prp] Tính Đo Được Của Hàm Diện Tích Lát Cắt
> Cho hai không gian độ đo hữu hạn $(E, \mathcal{E}, \mu)$ và $(F, \mathcal{F}, \nu)$ (tức $\mu(E) < \infty, \nu(F) < \infty$).
> 
> Với mọi tập $C \in \mathcal{E} \otimes \mathcal{F}$:
> 1. Ánh xạ diện tích lát cắt $x \mapsto \nu(C_x)$ là một hàm $\mathcal{E}$-đo được không âm trên $E$.
> 2. Ánh xạ diện tích lát cắt $y \mapsto \mu(C^y)$ là một hàm $\mathcal{F}$-đo được không âm trên $F$.
> 
> (Chứng minh phần (1) chỉ dùng $\nu(F) < \infty$; phần (2) chỉ dùng $\mu(E) < \infty$.)

> [!prf]
> Do tính đối xứng giữa hai không gian, ta chỉ cần chứng minh khẳng định (1). Lát cắt $C_x \in \mathcal{F}$ nên $\nu(C_x)$ có nghĩa (Tính Đo Được Của Ánh Xạ Lát Cắt, Tầng 1). Ta áp dụng Standard Machine 3 Bước Cho Chứng Minh Đại Số (Hệ $\pi$-$\lambda$ Dynkin):
> 
> **Bước 1: Chọn $\pi$-hệ họ sinh $\mathcal{C}$**  
> $\mathcal{C} = \mathcal{E} \times \mathcal{F}$ là $\pi$-hệ với $\sigma(\mathcal{C}) = \mathcal{E} \otimes \mathcal{F}$ (Họ hình chữ nhật là một $\pi$-hệ).
> 
> **Bước 2: Thiết lập $\lambda$-hệ kiểm tra $\mathcal{H}$**  
> Đặt $\mathcal{H} = \{ C \in \mathcal{E} \otimes \mathcal{F} : x \mapsto \nu(C_x) \text{ là hàm } \mathcal{E}\text{-đo được} \}$. Kiểm tra 3 tiên đề của $\lambda$-hệ:
> 1. *Toàn không gian:* $\nu((E \times F)_x) = \nu(F)$ là hàm hằng trên $E$ (đo được), nên $E \times F \in \mathcal{H}$.
> 2. *Đóng với hiệu chuẩn:* Cho $C_1, C_2 \in \mathcal{H}$, $C_1 \subseteq C_2$. Khi đó $(C_1)_x \subseteq (C_2)_x$ và $(C_2 \setminus C_1)_x = (C_2)_x \setminus (C_1)_x$. Vì $\nu$ hữu hạn, theo tính chất trừ của độ đo (Các tính chất cơ bản của độ đo):
>    $$\nu((C_2 \setminus C_1)_x) = \nu((C_2)_x) - \nu((C_1)_x).$$
>    Hiệu của hai hàm đo được nhận giá trị hữu hạn là hàm đo được (Tính Đo được của Hàm Hợp qua Ánh xạ Borel); vậy $C_2 \setminus C_1 \in \mathcal{H}$.
> 3. *Đóng với giới hạn tăng:* Cho $\{C_n\} \subseteq \mathcal{H}$, $C_n \uparrow C$. Khi đó $(C_n)_x \uparrow C_x$ trong $\mathcal{F}$. Theo tính liên tục của độ đo đối với dãy tăng (chiều (i) $\Rightarrow$ (v) của Tính tương đương của các điều kiện liên tục của độ đo xác suất; chứng minh chiều đó chỉ dùng tính $\sigma$-cộng tính nên áp dụng cho mọi độ đo):
>    $$\nu(C_x) = \lim_{n \to \infty} \nu((C_n)_x) = \sup_{n \ge 1} \nu((C_n)_x).$$
>    Theo Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn, $x \mapsto \nu(C_x)$ là $\mathcal{E}$-đo được; vậy $C \in \mathcal{H}$.
> 
> **Bước 3: Kích hoạt Định lý Dynkin**  
> Với $C = A \times B \in \mathcal{C}$: $\nu(C_x) = \nu(B)\mathbb{1}_A(x)$, là hàm đơn giản $\mathcal{E}$-đo được. Vậy $\mathcal{C} \subseteq \mathcal{H}$. Theo Định lý $\pi$-$\lambda$ của Dynkin, $\mathcal{E} \otimes \mathcal{F} \subseteq \mathcal{H}$, tức $\mathcal{H} = \mathcal{E} \otimes \mathcal{F}$.

> [!rem] Phương Pháp Chứng Minh Tính Đo Được Trên Không Gian Sinh Bởi $\pi$-Hệ (Tổng Quát Hóa Không Gian Tích)
> Xét các mệnh đề dạng: *"với mọi $C \in \sigma(\mathcal{C})$, đối tượng $T(C)$ có tính chất $\mathcal{P}$"*, trong đó $\mathcal{C}$ là họ sinh và $T$ là một **phép dựng** biến mỗi tập $C$ thành một đối tượng $T(C)$ (một tập, hoặc một hàm phụ thuộc $C$). Các ví dụ:
> - Tạo ảnh: $T(B) = X^{-1}(B)$, $\mathcal{P}$: thuộc $\mathcal{E}$ (Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh).
> - Vết: $T(B) = B \cap A$, $\mathcal{P}$: thuộc $\sigma_A(\mathcal{C} \cap A)$ (Trace $\sigma$-algebra).
> - Lát cắt: $T(C) = C_x$, $\mathcal{P}$: thuộc $\mathcal{F}$ (Tính Đo Được Của Ánh Xạ Lát Cắt).
> - Diện tích lát cắt: $T(C) = (x \mapsto \nu(C_x))$, $\mathcal{P}$: $\mathcal{E}$-đo được (Tính Đo Được Của Hàm Diện Tích Lát Cắt).
> - Độ đo trùng nhau: $T(A) = (\mu_1(A), \mu_2(A))$, $\mathcal{P}$: hai giá trị bằng nhau (Định Lý Về Tính Duy Nhất Của Độ Đo Mở Rộng Từ $\pi$-Hệ).
> 
> Vì $\sigma(\mathcal{C})$ được *định nghĩa* qua họ sinh nên ta không có biểu diễn tường minh cho một tập $C$ tùy ý. Cách duy nhất là kiểm tra trên họ sinh rồi mở rộng bằng Standard Machine 3 Bước Cho Chứng Minh Đại Số (Hệ $\pi$-$\lambda$ Dynkin). Không gian tích chỉ là trường hợp $\mathcal{C} = \mathcal{E} \times \mathcal{F}$ (hình chữ nhật) và $T(C) = C_x$.
> 
> 1. **Bước 1: Chọn $\pi$-hệ họ sinh $\mathcal{C}$**
>    - Tìm họ $\mathcal{C}$ đóng với giao hữu hạn sao cho $\sigma(\mathcal{C})$ đúng là $\sigma$-đại số mục tiêu.
>    - Các lựa chọn thường gặp: hình chữ nhật $A \times B$ (vì $(A_1 \times B_1) \cap (A_2 \times B_2) = (A_1 \cap A_2) \times (B_1 \cap B_2)$); các tia $(-\infty, x]$ trên $\mathbb{R}$; các trụ hữu hạn chiều (tích vô hạn).
>    - Nếu họ sinh tự nhiên không đóng với giao, thay bằng $\mathcal{C}^\cap$ (mọi giao hữu hạn của các phần tử $\mathcal{C}$); khi đó $\sigma(\mathcal{C}^\cap) = \sigma(\mathcal{C})$ (xem Bước 1 trong chứng minh Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh).
> 
> 2. **Bước 2: Kiểm tra $T$ tương thích với hiệu chuẩn và hợp tăng**
>    - Với $C_1 \subseteq C_2$ và $C_n \uparrow C$, cần:
>      $$T(C_2 \setminus C_1) = T(C_2) \setminus T(C_1), \qquad T\Big(\bigcup_{n} C_n\Big) = \bigcup_{n} T(C_n).$$
>    - Tạo ảnh $X^{-1}$, phép giao với $A$ và phép lấy lát cắt đều thỏa. Nếu $T$ không thỏa (ví dụ ảnh thuận $f(C)$ khi $f$ không đơn ánh) thì phương pháp không áp dụng được.
> 
> 3. **Bước 3: Thiết lập $\lambda$-hệ kiểm tra $\mathcal{H}$**
>    - Đặt $\mathcal{H} = \{C \in \sigma(\mathcal{C}) : T(C) \text{ có tính chất } \mathcal{P}\}$ và kiểm 3 tiên đề:
>    - *Chứa toàn không gian:* tính trực tiếp $T(\Omega)$ (thường là toàn không gian đích, hoặc một hàm hằng).
>    - *Đóng với hiệu chuẩn* ($C_1 \subseteq C_2$ thuộc $\mathcal{H}$): dùng $T(C_2 \setminus C_1) = T(C_2) \setminus T(C_1)$.
>      - Nếu $T(C)$ là một **tập**: chỉ cần $\sigma$-đại số đích đóng với phép hiệu.
>      - Nếu $T(C)$ là một **hàm số đo** (liên quan đến độ đo $\nu$): cần tính chất trừ $\nu(B_2 \setminus B_1) = \nu(B_2) - \nu(B_1)$, nên **bắt buộc $\nu$ hữu hạn** (tránh $\infty - \infty$); sau đó dùng hiệu của hai hàm đo được hữu hạn là đo được.
>    - *Đóng với giới hạn tăng* ($C_n \uparrow C$, $C_n \in \mathcal{H}$): dùng $T(C) = \bigcup_n T(C_n)$.
>      - Nếu $T(C)$ là một **tập**: dùng $\sigma$-đại số đích đóng với hợp đếm được.
>      - Nếu $T(C)$ liên quan đến **số đo**: dùng liên tục theo dãy tăng, $\nu(T(C)) = \sup_n \nu(T(C_n))$, rồi sup đếm được của các hàm đo được là đo được (Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn).
>    - *Vì sao dùng $\lambda$-hệ mà không kiểm trực tiếp $\sigma$-đại số:* $\mathcal{H}$ nói chung không hiển nhiên đóng với giao (số đo của giao không tính được từ số đo từng phần), nhưng đóng với hiệu chuẩn và dãy tăng, đúng yêu cầu của $\lambda$-hệ (xem Motivation: Sự tương thích Hệ $\pi$-$\lambda$ với Độ đo).
> 
> 4. **Bước 4: Kiểm tra trên họ sinh và kích hoạt Định lý Dynkin**
>    - Với mỗi $C \in \mathcal{C}$, kiểm tra trực tiếp $T(C)$ có tính chất $\mathcal{P}$; thường đơn giản vì phần tử họ sinh có dạng tường minh. Ví dụ $(A \times B)_x$ chỉ là $B$ (nếu $x \in A$) hoặc $\emptyset$ (nếu $x \notin A$), nên $\nu((A \times B)_x) = \nu(B)\mathbb{1}_A(x)$ là hàm đơn giản đo được.
>    - Vậy $\mathcal{C} \subseteq \mathcal{H}$. Theo Định lý $\pi$-$\lambda$ của Dynkin, $\sigma(\mathcal{C}) \subseteq \mathcal{H}$, tức $\mathcal{P}$ đúng với mọi $C \in \sigma(\mathcal{C})$.
> 
> 5. **Bước 5: Mở rộng từ tập sang hàm đo được (khi mệnh đề nói về hàm $f$ tùy ý)**
>    - Dùng Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được; **Tầng 1 (hàm chỉ thị $\mathbb{1}_C$) chính là kết quả của Bước 1–4**.
>    - Tầng 2 dùng tính tuyến tính hữu hạn. Tầng 3 dùng Bổ đề Xấp xỉ $s_n \nearrow f$ rồi chuyển qua giới hạn bằng Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn (với tính đo được) hoặc Bổ đề Hội tụ / Định lý hội tụ đơn điệu (với tích phân). Tầng 4 tách $f = f^+ - f^-$.
>    - Ví dụ: Tính Đo Được Của Ánh Xạ Lát Cắt (đối tượng là hàm $f_x$) và Định Lý Tonelli (đối tượng là tích phân của hàm không âm).
> 
> **Các điểm cần kiểm khi áp dụng cho một mệnh đề mới:**
> 
> - $T$ có bảo toàn hiệu chuẩn và hợp tăng không? Nếu không, phương pháp không dùng được.
> - Có dùng tính chất trừ của độ đo không? Nếu có, cần độ đo hữu hạn; nếu chỉ $\sigma$-hữu hạn, cắt bằng dãy tăng $E_k \uparrow E$ rồi lấy sup (xem Mở Rộng Cho Không Gian Đo $\sigma$-Hữu Hạn).
> - Bước 4 có đơn giản không? Nếu không, chọn $\pi$-hệ sinh nhỏ hơn hoặc dễ tính hơn, miễn là vẫn sinh đúng $\sigma$-đại số mục tiêu.
> - Mệnh đề về tập hay về hàm? Chỉ tầng đầu (tập) cần máy 3 bước, các tầng sau là cơ học.

> [!thm] Xây Dựng và Tính Duy Nhất Của Độ Đo Tích
> Cho hai không gian độ đo hữu hạn $(E, \mathcal{E}, \mu)$ và $(F, \mathcal{F}, \nu)$.
> 
> Tồn tại duy nhất một độ đo xác định trên $\mathcal{E} \otimes \mathcal{F}$, ký hiệu là $\mu \otimes \nu$ (gọi là **độ đo tích** của $\mu$ và $\nu$), thỏa mãn:
> $$(\mu \otimes \nu)(A \times B) = \mu(A) \cdot \nu(B), \quad \forall A \in \mathcal{E}, \, B \in \mathcal{F}.$$
> 
> Hơn nữa, với mọi tập $C \in \mathcal{E} \otimes \mathcal{F}$, giá trị $(\mu \otimes \nu)(C)$ được tính qua hai tích phân lặp:
> $$(\mu \otimes \nu)(C) = \int_E \nu(C_x) \, d\mu(x) = \int_F \mu(C^y) \, d\nu(y).$$

> [!prf]
> **Giai đoạn 1: $\Pi(C) := \int_E \nu(C_x) \, d\mu(x)$ là một độ đo trên $\mathcal{E} \otimes \mathcal{F}$**
> 1. *Xác định tốt:* Theo Tính Đo Được Của Hàm Diện Tích Lát Cắt, $x \mapsto \nu(C_x)$ là hàm đo được không âm, nên tích phân tồn tại; hơn nữa $\Pi(C) \le \nu(F)\mu(E) < \infty$ (tính chất (3) rồi (4) của Các tính chất của tích phân cho hàm đo được không âm).
> 2. *Tập rỗng:* $\emptyset_x = \emptyset$ nên $\Pi(\emptyset) = \int_E 0 \, d\mu = 0$.
> 3. *Tính $\sigma$-cộng tính:* Cho $\{C_n\}_{n \ge 1} \subset \mathcal{E} \otimes \mathcal{F}$ đôi một rời nhau, $C = \bigcup_n C_n$.Với mỗi $x$ cố định, vì các lát cắt $(C_n)_x$ đôi một rời nhau và hợp thành $C_x$, theo tính chất Phép hợp rời đếm được của Đại Số Hàm Chỉ Thị, ta có $\mathbb{1}_{C_x} = \sum_{n=1}^\infty \mathbb{1}_{(C_n)_x}$. Lấy tích phân theo độ đo $\nu$ qua Định lý hội tụ đơn điệu (hoặc trực tiếp từ tính $\sigma$-cộng tính của $\nu$):
>    $$\nu(C_x) = \sum_{n=1}^\infty \nu((C_n)_x).$$
>    Đặt $g_N(x) = \sum_{n=1}^N \nu((C_n)_x)$. Đây là dãy hàm đo được không âm tăng về $\nu(C_x)$. Theo Định lý hội tụ đơn điệu rồi Tính tuyến tính của tích phân hàm đo được không âm:
>    $$\Pi(C) = \int_E \lim_{N \to \infty} g_N \, d\mu = \lim_{N \to \infty} \int_E g_N \, d\mu = \lim_{N \to \infty} \sum_{n=1}^N \Pi(C_n) = \sum_{n=1}^\infty \Pi(C_n).$$
>    Vậy $\Pi$ là một độ đo.
> 
> **Giai đoạn 2: Giá trị trên hình chữ nhật**  
> Với $A \in \mathcal{E}$, $B \in \mathcal{F}$: $\nu((A \times B)_x) = \nu(B)\mathbb{1}_A(x)$. Theo tính chất (2) của Các tính chất cơ bản của tích phân hàm đơn:
> $$\Pi(A \times B) = \int_E \nu(B)\mathbb{1}_A \, d\mu = \mu(A) \, \nu(B).$$
> 
> **Giai đoạn 3: Tính đối xứng và tính duy nhất**  
> Đặt $\Pi'(C) = \int_F \mu(C^y) \, d\nu(y)$. Hoàn toàn đối xứng, $\Pi'$ cũng là một độ đo trên $\mathcal{E} \otimes \mathcal{F}$ với $\Pi'(A \times B) = \mu(A)\nu(B)$.
> 
> Hai độ đo $\Pi$ và $\Pi'$ trùng nhau trên $\pi$-hệ $\mathcal{E} \times \mathcal{F}$ (Họ hình chữ nhật là một $\pi$-hệ), sinh ra $\mathcal{E} \otimes \mathcal{F}$, và $\Pi(E \times F) = \Pi'(E \times F) = \mu(E)\nu(F) < \infty$. Theo Định Lý Về Tính Duy Nhất Của Độ Đo Mở Rộng Từ $\pi$-Hệ (trường hợp hữu hạn), $\Pi = \Pi'$ trên $\mathcal{E} \otimes \mathcal{F}$.
> 
> Nếu $\rho$ là một độ đo bất kỳ thỏa $\rho(A \times B) = \mu(A)\nu(B)$, thì $\rho$ cũng trùng với $\Pi$ trên $\mathcal{E} \times \mathcal{F}$ và $\rho(E \times F) = \mu(E)\nu(F) < \infty$, nên cũng theo định lý duy nhất đó, $\rho = \Pi$. Đặt $\mu \otimes \nu := \Pi = \Pi'$.

> [!obs] Mở Rộng Cho Không Gian Đo $\sigma$-Hữu Hạn
> Giả sử $(E, \mathcal{E}, \mu)$ và $(F, \mathcal{F}, \nu)$ là $\sigma$-hữu hạn (chẳng hạn $(\mathbb{R}^n, \mathcal{B}(\mathbb{R}^n), \lambda)$ với độ đo Lebesgue): có $E_k \uparrow E$, $F_k \uparrow F$ với $E_k \in \mathcal{E}$, $F_k \in \mathcal{F}$, $\mu(E_k) < \infty$, $\nu(F_k) < \infty$. Kết luận của định lý trên vẫn đúng (với quy ước $0 \cdot \infty = 0$):
> 
> 1. *Tính đo được của $x \mapsto \nu(C_x)$:* Đặt $\nu_k(B) = \nu(B \cap F_k)$, là độ đo hữu hạn trên $\mathcal{F}$. Phần (1) của Tính Đo Được Của Hàm Diện Tích Lát Cắt chỉ dùng $\nu$ hữu hạn, nên $x \mapsto \nu_k(C_x) = \nu(C_x \cap F_k)$ là $\mathcal{E}$-đo được. Vì $C_x \cap F_k \uparrow C_x$, tính liên tục của độ đo đối với dãy tăng cho $\nu(C_x) = \sup_k \nu(C_x \cap F_k)$, đo được theo Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn. Tương tự cho $y \mapsto \mu(C^y)$.
> 2. *Tồn tại:* Giai đoạn 1 và 2 của chứng minh trên không dùng tính hữu hạn (chỉ dùng Định lý hội tụ đơn điệu và tính tuyến tính của tích phân không âm), nên $\Pi(C) = \int_E \nu(C_x) \, d\mu(x)$ và $\Pi'(C) = \int_F \mu(C^y) \, d\nu(y)$ là các độ đo với $\Pi(A \times B) = \Pi'(A \times B) = \mu(A)\nu(B)$.
> 3. *Duy nhất và $\Pi = \Pi'$:* Dãy $G_k = E_k \times F_k$ thuộc $\pi$-hệ $\mathcal{E} \times \mathcal{F}$, $G_k \uparrow E \times F$ và $\Pi(G_k) = \Pi'(G_k) = \mu(E_k)\nu(F_k) < \infty$. Theo Định Lý Về Tính Duy Nhất Của Độ Đo Mở Rộng Từ $\pi$-Hệ (trường hợp $\sigma$-hữu hạn), $\Pi = \Pi'$ trên $\mathcal{E} \otimes \mathcal{F}$, và mọi độ đo thỏa $\rho(A \times B) = \mu(A)\nu(B)$ đều bằng $\Pi$.
> 
> Vậy trong trường hợp $\sigma$-hữu hạn:
> $$(\mu \otimes \nu)(C) = \int_E \nu(C_x) \, d\mu(x) = \int_F \mu(C^y) \, d\nu(y), \quad \forall C \in \mathcal{E} \otimes \mathcal{F}.$$

> [!thm] Định Lý Tonelli (Tích Phân Lặp Cho Hàm Đo Được Không Âm)
> Cho hai không gian đo $\sigma$-hữu hạn $(E, \mathcal{E}, \mu)$ và $(F, \mathcal{F}, \nu)$. Giả sử hàm số $f: E \times F \to [0, \infty]$ là $(\mathcal{E} \otimes \mathcal{F})$-đo được không âm.
> 
> Khi đó:
> 1. Với mỗi $x \in E$, hàm số $y \mapsto f(x, y)$ là $\mathcal{F}$-đo được không âm, và ánh xạ:
>    $$x \longmapsto \int_F f(x, y) \, d\nu(y)$$
>    là một hàm $\mathcal{E}$-đo được không âm trên $E$.
> 2. Với mỗi $y \in F$, hàm số $x \mapsto f(x, y)$ là $\mathcal{E}$-đo được không âm, và ánh xạ:
>    $$y \longmapsto \int_E f(x, y) \, d\mu(x)$$
>    là một hàm $\mathcal{F}$-đo được không âm trên $F$.
> 3. Tích phân của $f$ theo độ đo tích $\mu \otimes \nu$ bằng hai tích phân lặp:
>    $$\int_{E \times F} f(x, y) \, d(\mu \otimes \nu) = \int_E \left( \int_F f(x, y) \, d\nu(y) \right) d\mu(x) = \int_F \left( \int_E f(x, y) \, d\mu(x) \right) d\nu(y).$$

> [!prf]
> Phần "$y \mapsto f(x, y)$ đo được" suy ra từ Tính Đo Được Của Ánh Xạ Lát Cắt. Ta chứng minh phần còn lại của (1) và đẳng thức giữa tích phân kép với tích phân lặp theo thứ tự $d\nu$ rồi $d\mu$ bằng Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được (dừng ở Tầng 3 vì $f \ge 0$). Các khẳng định (2) và đẳng thức còn lại suy ra bằng cách đổi vai trò $E$ và $F$ (đối xứng, và nhờ $\Pi = \Pi'$ trong Mở Rộng Cho Không Gian Đo $\sigma$-Hữu Hạn).
> 
> **Tầng 1: Hàm chỉ thị**  
> Xét $f = \mathbb{1}_C$ với $C \in \mathcal{E} \otimes \mathcal{F}$. Do $C \in \mathcal{E} \otimes \mathcal{F}$, theo Tính đo được của hàm chỉ thị, $\mathbb{1}_C$ là một hàm $(\mathcal{E} \otimes \mathcal{F})$-đo được. Cố định $x$, lát cắt của nó là $\mathbb{1}_{C_x}$. Vì $C_x \in \mathcal{F}$, $\mathbb{1}_{C_x}$ là hàm $\mathcal{F}$-đo được đơn giản không âm. Áp dụng trực tiếp định nghĩa tích phân hàm chỉ thị:
> $$\int_F \mathbb{1}_C(x, y) \, d\nu(y) = \nu(C_x).$$
> Hàm $x \mapsto \nu(C_x)$ là $\mathcal{E}$-đo được không âm (Tính Đo Được Của Hàm Diện Tích Lát Cắt, hoặc Mở Rộng Cho Không Gian Đo $\sigma$-Hữu Hạn). Lấy tiếp tích phân theo $\mu$ và dùng định nghĩa độ đo tích:
> $$\int_E \left( \int_F \mathbb{1}_C \, d\nu \right) d\mu = \int_E \nu(C_x) \, d\mu(x) = (\mu \otimes \nu)(C) = \int_{E \times F} \mathbb{1}_C \, d(\mu \otimes \nu).$$
> 
> **Tầng 2: Hàm đơn giản không âm**  
> Giả sử $s = \sum_{i=1}^m c_i \mathbb{1}_{C_i}$ với $c_i \ge 0$, $C_i \in \mathcal{E} \otimes \mathcal{F}$. Theo Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ) trên $F$:
> $$\int_F s(x, y) \, d\nu(y) = \sum_{i=1}^m c_i \, \nu((C_i)_x).$$
> Đây là tổ hợp tuyến tính (hệ số không âm) của các hàm $\mathcal{E}$-đo được, nên $\mathcal{E}$-đo được (Tính Đo được của Hàm Hợp qua Ánh xạ Borel). Lấy tích phân theo $\mu$, dùng Tính tuyến tính của tích phân hàm đo được không âm, Tầng 1, rồi Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ) trên $E \times F$:
> $$\int_E \left( \int_F s \, d\nu \right) d\mu = \sum_{i=1}^m c_i \int_E \nu((C_i)_x) \, d\mu(x) = \sum_{i=1}^m c_i (\mu \otimes \nu)(C_i) = \int_{E \times F} s \, d(\mu \otimes \nu).$$
> 
> **Tầng 3: Hàm đo được không âm tùy ý ($f \ge 0$)**  
> Theo Bổ đề Xấp xỉ (với $A = E \times F$), tồn tại các hàm đơn giản không âm $s_n \nearrow f$ trên $E \times F$. Đặt
> $$I_n(x) = \int_F s_n(x, y) \, d\nu(y), \qquad I(x) = \int_F f(x, y) \, d\nu(y).$$
> - Với mỗi $x$ cố định, $(s_n)_x$ là dãy hàm đơn giản không âm tăng về $f_x$ trên $F$ (Tính Đo Được Của Ánh Xạ Lát Cắt), nên theo Bổ đề Hội tụ trên $(F, \mathcal{F}, \nu)$: $I_n(x) \nearrow I(x)$.
> - Theo Tầng 2, mỗi $I_n$ là $\mathcal{E}$-đo được không âm. Do đó $I = \sup_n I_n$ là $\mathcal{E}$-đo được không âm (Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn); đây là phần còn lại của (1).
> - $(I_n)$ là dãy hàm đo được không âm tăng về $I$, nên theo Định lý hội tụ đơn điệu trên $(E, \mathcal{E}, \mu)$:
>   $$\int_E I \, d\mu = \lim_{n \to \infty} \int_E I_n \, d\mu.$$
> - Theo Tầng 2, $\int_E I_n \, d\mu = \int_{E \times F} s_n \, d(\mu \otimes \nu)$, và theo Bổ đề Hội tụ trên $(E \times F, \mathcal{E} \otimes \mathcal{F}, \mu \otimes \nu)$:
>   $$\lim_{n \to \infty} \int_{E \times F} s_n \, d(\mu \otimes \nu) = \int_{E \times F} f \, d(\mu \otimes \nu).$$
> 
> Ghép các đẳng thức trên:
> $$\int_E \left( \int_F f(x, y) \, d\nu(y) \right) d\mu(x) = \int_E I \, d\mu = \int_{E \times F} f \, d(\mu \otimes \nu).$$

```text
F ▲
   │
B₃ │  ┌──────────────┬──────────────┬──────────────┐ ──► Lát cắt ngang B₃:
   │  │ A₁ × B₃      │ [A₂ × B₃]    │ [A₃ × B₃]    │     ∑_i c_{i,3} μ(A_i)
   │  ├──────────────┼──────────────┼──────────────┤
B₂ │  │ A₁ × B₂      │ [A₂ × B₂]    │  A₃ × B₂     │ ──► Lát cắt ngang B₂:
   │  ├──────────────┼──────────────┼──────────────┤     ∑_i c_{i,2} μ(A_i)
B₁ │  │ [A₁ × B₁]    │  A₂ × B₁     │  A₃ × B₁     │
   │  └──────────────┴──────────────┴──────────────┘
 0 └──┴──────────────┴──────────────┴──────────────┴──► E
      0      A₁             A₂             A₃
             │              │              │
             ▼              ▼              ▼
       Lát cắt dọc A₁ Lát cắt dọc A₂ Lát cắt dọc A₃
       ∑_j c_{1,j}ν(B_j)  ...            ...
```

# Tính độc lập

> [!def] Độc lập
> Cho không gian xác suất $(\Omega, \mathcal{A}, \mathbb{P})$.
> 
> 1. Họ các $\sigma$-đại số con $\{\mathcal{A}_i\}_{i \in I}$ của $\mathcal{A}$ được gọi là **độc lập** nếu với mọi tập chỉ số hữu hạn $J \subseteq I$ và mọi $A_i \in \mathcal{A}_i$ ($i \in J$):
>    $$\mathbb{P}\left(\bigcap_{i \in J} A_i\right) = \prod_{i \in J} \mathbb{P}(A_i)$$
> 2. Cho các biến ngẫu nhiên $X_i: (\Omega, \mathcal{A}) \to (E_i, \mathcal{E}_i)$, $i \in I$. Họ $\{X_i\}_{i \in I}$ được gọi là **độc lập** nếu họ các $\sigma$-đại số sinh $\{X_i^{-1}(\mathcal{E}_i)\}_{i \in I}$ độc lập.
> 
> Với hai biến $X, Y$, điều kiện (2) chính là: $\mathbb{P}(C \cap D) = \mathbb{P}(C)\,\mathbb{P}(D)$ với mọi $C \in \sigma(X)$, $D \in \sigma(Y)$ (trường hợp $J$ chỉ có một phần tử là hiển nhiên).

> [!prp] Các điều kiện tương đương của tính độc lập
> Cho $X: (\Omega, \mathcal{A}) \to (E, \mathcal{E})$ và $Y: (\Omega, \mathcal{A}) \to (F, \mathcal{F})$ là hai biến ngẫu nhiên đo được. Các điều kiện sau tương đương:
> 
> (a) $X, Y$ độc lập.
> 
> (b) $\mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\,\mathbb{P}(Y \in B)$ với mọi $A \in \mathcal{E}$, $B \in \mathcal{F}$.
> 
> (c) $\mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\,\mathbb{P}(Y \in B)$ với mọi $A \in \mathcal{C}$, $B \in \mathcal{D}$, trong đó $\mathcal{C} \subseteq \mathcal{E}$, $\mathcal{D} \subseteq \mathcal{F}$ là các họ đóng với phép giao hữu hạn ($\pi$-hệ) thỏa $\sigma(\mathcal{C}) = \mathcal{E}$, $\sigma(\mathcal{D}) = \mathcal{F}$.
> 
> (d) $f(X)$ và $g(Y)$ độc lập với mọi hàm đo được $f: (E, \mathcal{E}) \to (\mathbb{R}, \mathcal{B}(\mathbb{R}))$ và $g: (F, \mathcal{F}) \to (\mathbb{R}, \mathcal{B}(\mathbb{R}))$.
> 
> (e) $\mathbb{E}\{f(X)g(Y)\} = \mathbb{E}\{f(X)\}\,\mathbb{E}\{g(Y)\}$ với mọi hàm đo được $f, g$ như ở (d) mà cả hai cùng bị chặn, hoặc cả hai cùng không âm (với quy ước $0 \cdot \infty = 0$).
> 
> (f) Nếu $E, F$ là các không gian metric và $\mathcal{E}, \mathcal{F}$ là các $\sigma$-đại số Borel, thì các điều kiện trên còn tương đương với: đẳng thức ở (e) đúng với mọi hàm **liên tục bị chặn** $f: E \to \mathbb{R}$, $g: F \to \mathbb{R}$.

> [!prf]
> Ta chứng minh theo sơ đồ: (a)$\iff$(b), (b)$\iff$(c), (b)$\iff$(d), (b)$\iff$(e), và (e)$\implies$(f)$\implies$(c) khi $E, F$ là không gian metric.
> 
> **(a) $\iff$ (b).** Theo định nghĩa, $\sigma(X) = X^{-1}(\mathcal{E}) = \{\{X \in A\} : A \in \mathcal{E}\}$ và $\sigma(Y) = \{\{Y \in B\} : B \in \mathcal{F}\}$. Điều kiện độc lập của $\sigma(X), \sigma(Y)$ là $\mathbb{P}(\{X \in A\} \cap \{Y \in B\}) = \mathbb{P}(X \in A)\mathbb{P}(Y \in B)$ với mọi $A \in \mathcal{E}$, $B \in \mathcal{F}$, đó chính là (b).
> 
> **(b) $\implies$ (c).** Hiển nhiên vì $\mathcal{C} \subseteq \mathcal{E}$ và $\mathcal{D} \subseteq \mathcal{F}$.
> 
> **(c) $\implies$ (b).** Ta dùng Standard Machine 3 Bước Cho Chứng Minh Đại Số (Hệ $\pi$-$\lambda$ Dynkin) hai lần.
> 
> *Lượt 1 (mở rộng theo $A$).* Cố định $B \in \mathcal{D}$ và đặt
> $$\mathcal{H}_B = \big\{ A \in \mathcal{E} : \mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\,\mathbb{P}(Y \in B) \big\}.$$
> Ta kiểm tra $\mathcal{H}_B$ là $\lambda$-hệ:
> - *Chứa toàn không gian:* $\{X \in E\} = \Omega$ nên $\mathbb{P}(X \in E, Y \in B) = \mathbb{P}(Y \in B) = \mathbb{P}(X \in E)\mathbb{P}(Y \in B)$, suy ra $E \in \mathcal{H}_B$.
> - *Đóng với hiệu chuẩn:* Cho $A_1, A_2 \in \mathcal{H}_B$ với $A_1 \subseteq A_2$. Khi đó $\{X \in A_1, Y \in B\} \subseteq \{X \in A_2, Y \in B\}$ và hiệu của chúng là $\{X \in A_2 \setminus A_1, Y \in B\}$. Vì $\mathbb{P}$ hữu hạn, theo tính chất trừ của độ đo:
>   $$\mathbb{P}(X \in A_2 \setminus A_1, Y \in B) = \mathbb{P}(X \in A_2, Y \in B) - \mathbb{P}(X \in A_1, Y \in B) = \big[\mathbb{P}(X \in A_2) - \mathbb{P}(X \in A_1)\big]\mathbb{P}(Y \in B) = \mathbb{P}(X \in A_2 \setminus A_1)\mathbb{P}(Y \in B).$$
>   Suy ra $A_2 \setminus A_1 \in \mathcal{H}_B$.
> - *Đóng với giới hạn tăng:* Cho $A_n \in \mathcal{H}_B$, $A_n \uparrow A$. Khi đó $\{X \in A_n, Y \in B\} \uparrow \{X \in A, Y \in B\}$ và $\{X \in A_n\} \uparrow \{X \in A\}$. Theo tính liên tục trên của $\mathbb{P}$ (mục (v) của Tính tương đương của các điều kiện liên tục của độ đo xác suất):
>   $$\mathbb{P}(X \in A, Y \in B) = \lim_{n} \mathbb{P}(X \in A_n, Y \in B) = \lim_{n} \mathbb{P}(X \in A_n)\mathbb{P}(Y \in B) = \mathbb{P}(X \in A)\mathbb{P}(Y \in B).$$
>   Suy ra $A \in \mathcal{H}_B$.
> 
> Theo giả thiết (c), $\mathcal{C} \subseteq \mathcal{H}_B$. Vì $\mathcal{C}$ là $\pi$-hệ, theo Định lý $\pi$-$\lambda$ của Dynkin: $\mathcal{E} = \sigma(\mathcal{C}) \subseteq \mathcal{H}_B$. Vậy đẳng thức đúng với mọi $A \in \mathcal{E}$, $B \in \mathcal{D}$.
> 
> *Lượt 2 (mở rộng theo $B$).* Cố định $A \in \mathcal{E}$ và đặt $\mathcal{G}_A = \{B \in \mathcal{F} : \mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\mathbb{P}(Y \in B)\}$. Hoàn toàn tương tự Lượt 1 (đổi vai trò $X$ và $Y$), $\mathcal{G}_A$ là $\lambda$-hệ. Theo Lượt 1, $\mathcal{D} \subseteq \mathcal{G}_A$. Vì $\mathcal{D}$ là $\pi$-hệ, theo Định lý Dynkin: $\mathcal{F} = \sigma(\mathcal{D}) \subseteq \mathcal{G}_A$. Vậy (b) đúng.
> 
> **(b) $\implies$ (d).** Cho $f, g$ đo được. Theo Tính Đo được của Hàm Hợp qua Ánh xạ Borel, $f(X)$ và $g(Y)$ là các biến ngẫu nhiên thực. Lấy $C \in \sigma(f(X))$, $D \in \sigma(g(Y))$. Khi đó $C = \{f(X) \in B_1\} = \{X \in f^{-1}(B_1)\}$ và $D = \{Y \in g^{-1}(B_2)\}$ với $B_1, B_2 \in \mathcal{B}(\mathbb{R})$, trong đó $f^{-1}(B_1) \in \mathcal{E}$ và $g^{-1}(B_2) \in \mathcal{F}$. Áp dụng (b):
> $$\mathbb{P}(C \cap D) = \mathbb{P}(X \in f^{-1}(B_1), Y \in g^{-1}(B_2)) = \mathbb{P}(X \in f^{-1}(B_1))\mathbb{P}(Y \in g^{-1}(B_2)) = \mathbb{P}(C)\mathbb{P}(D).$$
> Vậy $f(X)$ và $g(Y)$ độc lập.
> 
> **(d) $\implies$ (b).** Với $A \in \mathcal{E}, B \in \mathcal{F}$, theo Tính Đo Được Của Hàm Chỉ Thị, $f = \mathbb{1}_A$ và $g = \mathbb{1}_B$ là các hàm đo được. Do đó $\{X \in A\} = \{f(X) = 1\} \in \sigma(f(X))$ và $\{Y \in B\} = \{g(Y) = 1\} \in \sigma(g(Y))$. Theo (d), hai biến ngẫu nhiên $f(X)$ và $g(Y)$ độc lập, suy ra:
> $$\mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\mathbb{P}(Y \in B).$$
> 
> **(e) $\implies$ (b).** Chọn $f = \mathbb{1}_A$, $g = \mathbb{1}_B$ (bị chặn, không âm). Vì $\mathbb{1}_A(X)\mathbb{1}_B(Y) = \mathbb{1}_{\{X \in A\} \cap \{Y \in B\}}$ nên
> $$\mathbb{P}(X \in A, Y \in B) = \mathbb{E}\{f(X)g(Y)\} = \mathbb{E}\{f(X)\}\mathbb{E}\{g(Y)\} = \mathbb{P}(X \in A)\mathbb{P}(Y \in B).$$
> 
> **(b) $\implies$ (e).** Ta dùng Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được. Lưu ý $f(X)g(Y)$ là biến ngẫu nhiên: $(X, Y)$ cho $f(X), g(Y)$ đo được, và tích là hàm liên tục của hai biến nên đo được Borel (Tính Đo được của Hàm Hợp qua Ánh xạ Borel).
> 
> - *Tầng 1 (hàm chỉ thị):* $f = \mathbb{1}_A$, $g = \mathbb{1}_B$. Chính là (b), như chứng minh (e)$\implies$(b) ở trên.
> - *Tầng 2 (hàm đơn giản không âm):* $f = \sum_{i=1}^m a_i \mathbb{1}_{A_i}$, $g = \sum_{j=1}^k b_j \mathbb{1}_{B_j}$ với $a_i, b_j \ge 0$, $A_i \in \mathcal{E}$, $B_j \in \mathcal{F}$. Khi đó $f(X)g(Y) = \sum_{i,j} a_i b_j \mathbb{1}_{\{X \in A_i\} \cap \{Y \in B_j\}}$. Theo Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ) và (b):
>   $$\mathbb{E}\{f(X)g(Y)\} = \sum_{i,j} a_i b_j \mathbb{P}(X \in A_i, Y \in B_j) = \sum_{i,j} a_i b_j \mathbb{P}(X \in A_i)\mathbb{P}(Y \in B_j) = \Big(\sum_i a_i \mathbb{P}(X \in A_i)\Big)\Big(\sum_j b_j \mathbb{P}(Y \in B_j)\Big),$$
>   và theo cùng Hệ quả, hai thừa số bên phải lần lượt là $\mathbb{E}f(X)$ và $\mathbb{E}g(Y)$.
> - *Tầng 3 (hàm đo được không âm):* Cho $f, g \ge 0$. Theo Bổ đề Xấp xỉ, tồn tại các hàm đơn giản không âm $s_n \nearrow f$ trên $E$ và $t_n \nearrow g$ trên $F$. Khi đó $s_n(X)t_n(Y) \nearrow f(X)g(Y)$ (tích của các dãy không âm tăng), $s_n(X) \nearrow f(X)$ và $t_n(Y) \nearrow g(Y)$. Theo Định lý hội tụ đơn điệu (Beppo Levi, MCT) áp dụng ba lần và kết quả Tầng 2:
>   $$\mathbb{E}\{f(X)g(Y)\} = \lim_n \mathbb{E}\{s_n(X)t_n(Y)\} = \lim_n \mathbb{E}\{s_n(X)\}\,\mathbb{E}\{t_n(Y)\} = \mathbb{E}\{f(X)\}\,\mathbb{E}\{g(Y)\}.$$
>   Bước cuối dùng: nếu $a_n \nearrow a$ và $b_n \nearrow b$ trong $[0, \infty]$ thì $a_n b_n \nearrow ab$ (với quy ước $0 \cdot \infty = 0$). Thật vậy, nếu $a, b < \infty$ thì đây là tính liên tục của phép nhân; nếu $a = \infty$ và $b > 0$ thì $b_n > 0$ từ một chỉ số nào đó và $a_n b_n \to \infty$; nếu $a = \infty$, $b = 0$ thì $b_n = 0$ với mọi $n$ nên $a_n b_n = 0 = ab$; trường hợp $b = \infty$ đối xứng.
> - *Tầng 4 (hàm bị chặn có dấu):* Cho $f, g$ bị chặn. Phân rã chính tắc $f = f^+ - f^-$, $g = g^+ - g^-$ với $f^\pm, g^\pm$ đo được, không âm và bị chặn. Khai triển
>   $$f(X)g(Y) = f^+(X)g^+(Y) - f^+(X)g^-(Y) - f^-(X)g^+(Y) + f^-(X)g^-(Y).$$
>   Mọi số hạng đều bị chặn nên khả tích. Áp dụng Tầng 3 cho từng số hạng và tính tuyến tính của tích phân hàm khả tích:
>   $$\mathbb{E}\{f(X)g(Y)\} = \big(\mathbb{E}f^+(X) - \mathbb{E}f^-(X)\big)\big(\mathbb{E}g^+(Y) - \mathbb{E}g^-(Y)\big) = \mathbb{E}\{f(X)\}\,\mathbb{E}\{g(Y)\}.$$
> 
> **(e) $\implies$ (f).** Khi $\mathcal{E}, \mathcal{F}$ là $\sigma$-đại số Borel, mọi hàm liên tục là đo được (Tính Đo được của Hàm Liên tục trên Không gian Metric), nên hàm liên tục bị chặn là trường hợp riêng của (e).
> 
> **(f) $\implies$ (c).** Giả sử đẳng thức ở (e) đúng với mọi $f, g$ liên tục bị chặn. Lấy $\mathcal{C}$ là họ các tập đóng của $E$ và $\mathcal{D}$ là họ các tập đóng của $F$. Giao hữu hạn của các tập đóng là tập đóng nên $\mathcal{C}, \mathcal{D}$ là $\pi$-hệ; vì $\sigma$-đại số sinh bởi các tập đóng chứa mọi tập mở (lấy phần bù) và ngược lại các tập đóng đều là tập Borel, nên $\sigma(\mathcal{C}) = \mathcal{E}$ và $\sigma(\mathcal{D}) = \mathcal{F}$. Ta cần kiểm tra (c) với $A \in \mathcal{C}$, $B \in \mathcal{D}$. Nếu $A = \emptyset$ hoặc $B = \emptyset$ thì cả hai vế bằng $0$; giả sử $A, B \neq \emptyset$.
> 
> Với mỗi $n \ge 1$, đặt
> $$f_n(x) = \max\{0,\, 1 - n\,d(x, A)\}, \qquad g_n(y) = \max\{0,\, 1 - n\,d(y, B)\}.$$
> Vì $x \mapsto d(x, A)$ là hàm 1-Lipschitz nên liên tục, suy ra $f_n$ liên tục và nhận giá trị trong $[0, 1]$ (bị chặn); tương tự cho $g_n$. Ta có $f_n \searrow \mathbb{1}_A$ khi $n \to \infty$: nếu $x \in A$ thì $d(x, A) = 0$ và $f_n(x) = 1$ với mọi $n$; nếu $x \notin A$ thì do $A$ đóng, $d(x, A) > 0$ và $f_n(x) = 0$ từ một chỉ số nào đó trở đi; dãy $f_n(x)$ không tăng theo $n$. Tương tự $g_n \searrow \mathbb{1}_B$. Do đó:
> $$f_n(X) \searrow \mathbb{1}_{\{X \in A\}}, \qquad g_n(Y) \searrow \mathbb{1}_{\{Y \in B\}}, \qquad f_n(X)g_n(Y) \searrow \mathbb{1}_{\{X \in A, Y \in B\}}.$$
> 
> Các dãy $1 - f_n(X)$, $1 - g_n(Y)$, $1 - f_n(X)g_n(Y)$ là các dãy hàm đo được không âm *tăng*. Theo Định lý hội tụ đơn điệu (MCT) và tính tuyến tính (các hàm bị chặn, $\mathbb{E}1 = 1$):
> $$\mathbb{E}\{f_n(X)\} \to \mathbb{P}(X \in A), \qquad \mathbb{E}\{g_n(Y)\} \to \mathbb{P}(Y \in B), \qquad \mathbb{E}\{f_n(X)g_n(Y)\} \to \mathbb{P}(X \in A, Y \in B).$$
> Theo giả thiết (f), $\mathbb{E}\{f_n(X)g_n(Y)\} = \mathbb{E}\{f_n(X)\}\mathbb{E}\{g_n(Y)\}$ với mọi $n$. Cho $n \to \infty$ ta được
> $$\mathbb{P}(X \in A, Y \in B) = \mathbb{P}(X \in A)\mathbb{P}(Y \in B), \quad \forall A \in \mathcal{C},\ B \in \mathcal{D},$$
> tức (c).
> 
> Tổng hợp các suy ra ở trên: (a)$\iff$(b)$\iff$(c)$\iff$(d), (b)$\iff$(e), và khi $E, F$ là không gian metric, (e)$\implies$(f)$\implies$(c)$\implies$(b)$\implies$(e). Vậy tất cả các điều kiện tương đương.

> [!thm] (Bổ đề Borel–Cantelli thứ hai)
> Cho $(\Omega, \mathcal{A}, \mathbb{P})$ là không gian xác suất và $(A_n)_{n \ge 1}$ là dãy các biến cố **độc lập** trong $\mathcal{A}$.
> Nếu chuỗi xác suất phân kỳ:
> $$\sum_{n=1}^\infty \mathbb{P}(A_n) = \infty$$
> thì hầu chắc chắn $A_n$ xảy ra vô hạn lần:
> $$\mathbb{P}\left(\limsup_{n \to \infty} A_n\right) = 1$$

> [!prf]
> Xét biến cố phần bù qua luật De Morgan:
> $$\left(\limsup_{n \to \infty} A_n\right)^c = \left(\bigcap_{n=1}^\infty \bigcup_{k=n}^\infty A_k\right)^c = \bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k^c$$
> Với mỗi chỉ số $n \ge 1$ cố định và $m > n$, vì $(A_k)$ độc lập nên họ các biến cố bù $(A_k^c)$ cũng độc lập. Áp dụng bất đẳng thức cơ bản $1 - x \le e^{-x}$ với mọi $x \ge 0$:
> $$\mathbb{P}\left(\bigcap_{k=n}^m A_k^c\right) = \prod_{k=n}^m \mathbb{P}(A_k^c) = \prod_{k=n}^m \big(1 - \mathbb{P}(A_k)\big) \le \prod_{k=n}^m \exp\big(-\mathbb{P}(A_k)\big) = \exp\left(-\sum_{k=n}^m \mathbb{P}(A_k)\right)$$
> Vì chuỗi phân kỳ $\sum_{k=n}^\infty \mathbb{P}(A_k) = \infty$, cho $m \to \infty$ ta được $\exp(-\sum_{k=n}^m \mathbb{P}(A_k)) \to 0$. Áp dụng tính liên tục của độ đo đối với dãy giảm theo $m$:
> $$\mathbb{P}\left(\bigcap_{k=n}^\infty A_k^c\right) = \lim_{m \to \infty} \mathbb{P}\left(\bigcap_{k=n}^m A_k^c\right) \le 0 \implies \mathbb{P}\left(\bigcap_{k=n}^\infty A_k^c\right) = 0$$
> Cuối cùng, theo tính $\sigma$-dưới cộng tính của $\mathbb{P}$:
> $$\mathbb{P}\left(\left(\limsup_{n \to \infty} A_n\right)^c\right) = \mathbb{P}\left(\bigcup_{n=1}^\infty \bigcap_{k=n}^\infty A_k^c\right) \le \sum_{n=1}^\infty \mathbb{P}\left(\bigcap_{k=n}^\infty A_k^c\right) = \sum_{n=1}^\infty 0 = 0$$
> Do đó $\mathbb{P}(\limsup_{n \to \infty} A_n) = 1 - 0 = 1$.