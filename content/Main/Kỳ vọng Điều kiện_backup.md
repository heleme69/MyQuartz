
# Kỳ vọng Điều kiện sơ cấp trên Biến cố

> [!def] (Xác suất có điều kiện và Kỳ vọng Điều kiện theo biến cố)
> Cho không gian xác suất $(\Omega, \mathcal{A}, \mathbb{P})$ và biến cố $A \in \mathcal{A}$ thỏa mãn $\mathbb{P}(A) > 0$. **Xác suất có điều kiện** theo $A$ là ánh xạ $\mathbb{P}_A: \mathcal{A} \to [0, 1]$ định nghĩa bởi
> $$
> \mathbb{P}_A(B) = \mathbb{P}(B \mid A) = \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(A)}, \quad \forall B \in \mathcal{A}.
> $$
> **Kỳ vọng có điều kiện** của biến ngẫu nhiên $X \in L^1(\Omega, \mathcal{A}, \mathbb{P}_A)$ theo biến cố $A$ là tích phân của $X$ theo độ đo $\mathbb{P}_A$:
> $$
> \mathbb{E}_A[X] = \mathbb{E}[X \mid A] := \int_\Omega X \, d\mathbb{P}_A.
> $$

> [!prp] ($\mathbb{P}_A$ là độ đo xác suất)
> Với $A \in \mathcal{A}$ và $\mathbb{P}(A) > 0$, ánh xạ $\mathbb{P}_A$ là một độ đo xác suất trên $(\Omega, \mathcal{A})$.

> [!prf]
> - *Tập rỗng:* $\mathbb{P}_A(\emptyset) = \mathbb{P}(A \cap \emptyset)/\mathbb{P}(A) = 0$.
> - *Chuẩn hóa:* $\mathbb{P}_A(\Omega) = \mathbb{P}(A)/\mathbb{P}(A) = 1$.
> - *$\sigma$-cộng tính:* Cho $\{B_n\}_{n \ge 1} \subseteq \mathcal{A}$ đôi một rời nhau. Các tập $A \cap B_n$ cũng đôi một rời nhau và $A \cap \bigsqcup_n B_n = \bigsqcup_n (A \cap B_n)$. Theo tính $\sigma$-cộng tính của $\mathbb{P}$:
>   $$
>   \mathbb{P}_A\left(\bigsqcup_{n=1}^\infty B_n\right) = \frac{1}{\mathbb{P}(A)} \sum_{n=1}^\infty \mathbb{P}(A \cap B_n) = \sum_{n=1}^\infty \mathbb{P}_A(B_n).
>   $$

> [!lem] (Tích phân theo Độ đo Xác suất Điều kiện)
> Cho $A \in \mathcal{A}$ với $\mathbb{P}(A) > 0$. Khi đó:
> 1. Nếu $X \ge 0$ đo được thì $\displaystyle\int_\Omega X \, d\mathbb{P}_A = \frac{\mathbb{E}[X \mathbb{1}_A]}{\mathbb{P}(A)} \in [0, \infty]$.
> 2. $X \in L^1(\Omega, \mathcal{A}, \mathbb{P}_A) \iff X\mathbb{1}_A \in L^1(\Omega, \mathcal{A}, \mathbb{P})$. Đặc biệt $L^1(\mathbb{P}) \subseteq L^1(\mathbb{P}_A)$. Trong trường hợp đó
> $$
> \mathbb{E}[X \mid A] = \frac{\mathbb{E}[X \mathbb{1}_A]}{\mathbb{P}(A)}.
> $$

> [!prf]
> Ta dùng **Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được**.
> 
> **Tầng 1 (Hàm chỉ thị):** Với $X = \mathbb{1}_B$, $B \in \mathcal{A}$: $\int_\Omega \mathbb{1}_B \, d\mathbb{P}_A = \mathbb{P}_A(B) = \dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(A)} = \dfrac{\mathbb{E}[\mathbb{1}_B \mathbb{1}_A]}{\mathbb{P}(A)}$.
> 
> **Tầng 2 (Hàm đơn giản không âm):** Với $X = \sum_{j=1}^n \alpha_j \mathbb{1}_{B_j}$, $\alpha_j \ge 0$, theo **Hệ quả (Tích phân trên biểu diễn tổng hàm chỉ thị bất kỳ)** và Tầng 1:
> $$
> \int_\Omega X \, d\mathbb{P}_A = \sum_{j=1}^n \alpha_j \mathbb{P}_A(B_j) = \frac{1}{\mathbb{P}(A)} \sum_{j=1}^n \alpha_j \mathbb{E}[\mathbb{1}_{B_j}\mathbb{1}_A] = \frac{\mathbb{E}[X \mathbb{1}_A]}{\mathbb{P}(A)}.
> $$
> 
> **Tầng 3 (Hàm không âm):** Theo **Bổ đề Xấp xỉ** tồn tại hàm đơn giản không âm $s_n \nearrow X$. Khi đó $s_n \mathbb{1}_A \nearrow X \mathbb{1}_A$. Áp dụng **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** trên $\mathbb{P}_A$ (vế trái) và trên $\mathbb{P}$ (vế phải), kết hợp Tầng 2:
> $$
> \int_\Omega X \, d\mathbb{P}_A = \lim_{n \to \infty} \int_\Omega s_n \, d\mathbb{P}_A = \lim_{n \to \infty} \frac{\mathbb{E}[s_n \mathbb{1}_A]}{\mathbb{P}(A)} = \frac{\mathbb{E}[X \mathbb{1}_A]}{\mathbb{P}(A)}.
> $$
> 
> **Tầng 4 (Hàm khả tích):** Áp dụng Tầng 3 cho $|X|$: $\int_\Omega |X| \, d\mathbb{P}_A = \mathbb{E}[|X| \mathbb{1}_A]/\mathbb{P}(A)$, nên $X \in L^1(\mathbb{P}_A) \iff |X|\mathbb{1}_A \in L^1(\mathbb{P})$; khi $X \in L^1(\mathbb{P})$, vế phải $\le \mathbb{E}|X|/\mathbb{P}(A) < \infty$ nên $L^1(\mathbb{P}) \subseteq L^1(\mathbb{P}_A)$. Áp dụng Tầng 3 cho $X^\pm$ rồi lấy hiệu (hai vế đều hữu hạn):
> $$
> \int_\Omega X \, d\mathbb{P}_A = \frac{\mathbb{E}[X^+ \mathbb{1}_A] - \mathbb{E}[X^- \mathbb{1}_A]}{\mathbb{P}(A)} = \frac{\mathbb{E}[X \mathbb{1}_A]}{\mathbb{P}(A)}.
> $$

> [!prp] (Diễn giải hình học: Kỳ vọng Điều kiện theo biến cố là phép chiếu trực giao)
> Cho $A \in \mathcal{A}$ với $\mathbb{P}(A) > 0$ và $X \in L^2(\Omega, \mathcal{A}, \mathbb{P})$. Đặt $c = \mathbb{E}[X \mid A] = \dfrac{\mathbb{E}[X\mathbb{1}_A]}{\mathbb{P}(A)}$.
> 
> **(a) Phép chiếu lên hằng số trong $L^2(\mathbb{P}_A)$.** Trên không gian Hilbert $L^2(\Omega, \mathcal{A}, \mathbb{P}_A)$ (tích trong $\langle U, V \rangle_A = \mathbb{E}_A[UV]$), hình chiếu trực giao của $X$ lên không gian con một chiều các hằng số $\mathbb{R}\mathbb{1}$ là $c\,\mathbb{1}$. Khi đó với mọi $a \in \mathbb{R}$:
> $$
> \mathbb{E}_A\big[(X - a)^2\big] = \mathbb{E}_A\big[(X - c)^2\big] + (c - a)^2,
> $$
> nên $c$ là hằng số xấp xỉ $X$ tốt nhất theo trung bình bình phương dưới $\mathbb{P}_A$.
> 
> **(b) Phép chiếu lên $\mathbb{1}_A$ trong $L^2(\mathbb{P})$.** Hình chiếu trực giao của $X$ lên không gian con một chiều $\mathbb{R}\mathbb{1}_A \subset L^2(\Omega, \mathcal{A}, \mathbb{P})$ là
> $$
> P_{\mathbb{R}\mathbb{1}_A}X = \frac{\langle X, \mathbb{1}_A \rangle}{\langle \mathbb{1}_A, \mathbb{1}_A \rangle}\mathbb{1}_A = \frac{\mathbb{E}[X\mathbb{1}_A]}{\mathbb{P}(A)}\mathbb{1}_A = \mathbb{E}[X \mid A]\,\mathbb{1}_A.
> $$

> [!prf]
> **(a)** Theo Lemma trên (áp dụng cho $X^2$), $X \in L^2(\mathbb{P}_A) \iff X\mathbb{1}_A \in L^2(\mathbb{P})$, và $\langle X, \mathbb{1} \rangle_A = \mathbb{E}_A[X] = c$, $\|\mathbb{1}\|_A^2 = \mathbb{P}_A(\Omega) = 1$. Vậy $P_{\mathbb{R}\mathbb{1}}X = \langle X, \mathbb{1} \rangle_A\mathbb{1} = c\mathbb{1}$. Do $\mathbb{E}_A[X - c] = 0$:
> $$
> \mathbb{E}_A[(X - a)^2] = \mathbb{E}_A[(X - c)^2] + 2(c - a)\,\mathbb{E}_A[X - c] + (c - a)^2 = \mathbb{E}_A[(X - c)^2] + (c - a)^2.
> $$
> 
> **(b)** Không gian con $\mathbb{R}\mathbb{1}_A$ hữu hạn chiều nên đóng. Áp dụng **Hệ quả: Hình chiếu Vuông góc lên Không gian con Đóng** (giải tích hàm) với vectơ đơn vị $e = \mathbb{1}_A/\sqrt{\mathbb{P}(A)}$: $PX = \langle X, e \rangle e = \dfrac{\mathbb{E}[X\mathbb{1}_A]}{\mathbb{P}(A)}\mathbb{1}_A$. Kiểm tra trực giao: $\mathbb{E}[(X - c\mathbb{1}_A)\mathbb{1}_A] = \mathbb{E}[X\mathbb{1}_A] - c\,\mathbb{P}(A) = 0$.

> [!rem] (Phương sai có điều kiện và giới hạn của (b))
> Từ (a), giá trị cực tiểu của $a \mapsto \mathbb{E}_A[(X - a)^2]$ là **phương sai có điều kiện** $\mathrm{Var}(X \mid A) := \mathbb{E}_A[(X - c)^2] = \mathbb{E}[X^2 \mid A] - \mathbb{E}[X \mid A]^2$. Đây là bản sơ cấp của $\mathbb{E}[(X - \mathbb{E}[X \mid \mathcal{G}])^2 \mid \mathcal{G}]$ và của hệ thức phương sai toàn phần ở mục $L^2$.
> 
> Phép chiếu (b) chỉ "nhìn thấy" $X$ trên $A$. Phép chiếu lên toàn bộ thông tin $\sigma(A) = \{\emptyset, A, A^c, \Omega\}$ cần cả $A^c$: $\mathbb{E}[X \mid A]\mathbb{1}_A + \mathbb{E}[X \mid A^c]\mathbb{1}_{A^c}$ (khi $0 < \mathbb{P}(A) < 1$). Đó là phép chiếu lên không gian con hai chiều $\mathrm{span}\{\mathbb{1}_A, \mathbb{1}_{A^c}\}$ (hai vectơ này trực giao).

> [!obs] (Motivation: Xây dựng kỳ vọng điều kiện cho $\sigma$-đại số tổng quát)
> Ở trường hợp sơ cấp, $\mathbb{E}[X \mid A]$ chỉ là một số thực (hình chiếu lên không gian con một chiều $\mathrm{span}\{\mathbb{1}_A\}$), và trên một phân hoạch hữu hạn $\{A_i\}_{i=1}^n$, kỳ vọng điều kiện là hàm đơn giản $\sum_{i=1}^n \frac{\mathbb{E}[X\mathbb{1}_{A_i}]}{\mathbb{P}(A_i)}\mathbb{1}_{A_i}$.
>
> Khi chuyển sang một **$\sigma$-đại số $\mathcal{G}$ tổng quát** (chẳng hạn $\mathcal{G} = \sigma(Y)$ với $Y$ là biến ngẫu nhiên liên tục), không gian $L^2(\mathcal{G})$ trở thành **vô hạn chiều**: nó không còn được sinh hữu hạn bởi các nguyên tử rời rạc nữa, mà là bao đóng (theo chuẩn $L^2$) của không gian các hàm đơn giản $\mathcal{G}$-đo được: 
> $$L^2(\mathcal{G}) = \overline{\mathrm{span}}\big\{\mathbb{1}_G : G \in \mathcal{G}\big\}.$$ 
> Lúc này, các thớ $\{Y = y\}$ đều có xác suất bằng $0$ khiến công thức chia tọa độ sơ cấp rơi vào dạng vô định $0/0$. Tuy nhiên, bản chất hình học vẫn được bảo toàn: $\mathbb{E}[X \mid \mathcal{G}]$ vẫn là phép chiếu trực giao của $X$ lên không gian con đóng $L^2(\mathcal{G})$. 
>
> Thay vì sử dụng Định lý Radon–Nikodym, ta lấy chính cấu trúc hình học này làm khởi đầu và mở rộng dần ra toàn bộ không gian khả tích:
> $$L^2 \text{ (Hilbert, phép chiếu trực giao)} \xrightarrow{\text{Cắt ngọn đơn điệu } (X \wedge n)} L^+ \xrightarrow{\text{Phân rã chính tắc } (X^+ - X^-)} L^1$$
> * **Chặng 1 ($L^2$):** Sử dụng **Phép chiếu trực giao lên $L^2(\mathcal{G})$** để xác định duy nhất hình chiếu $\hat{X} \in L^2(\mathcal{G})$.
> * **Chặng 2 ($L^+$):** Áp dụng kỹ thuật **cắt ngọn đơn điệu** ($X_n = X \wedge n$) và chuyển giới hạn qua **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** để mở rộng cho mọi biến ngẫu nhiên không âm $X \in L^+(\mathcal{A})$.
> * **Chặng 3 ($L^1$):** Sử dụng **phân rã chính tắc** ($X = X^+ - X^-$) để hoàn thiện định nghĩa trên toàn bộ $L^1(\mathcal{A})$, đưa ra hai tiên đề trong **Định lý Tồn tại và Duy nhất Kolmogorov trên $L^1$**.

# Nền tảng Không gian Hilbert $L^2$ và Phép chiếu Trực giao

> [!rem] (Quy ước)
> Trong các mục sau, $\mathcal{G} \subseteq \mathcal{A}$ luôn là một $\sigma$-đại số con. Các biến ngẫu nhiên bằng nhau hầu chắc chắn được đồng nhất; mọi đẳng thức hoặc bất đẳng thức giữa các kỳ vọng điều kiện hiểu theo nghĩa $\mathbb{P}$-a.s. Ký hiệu $L^p(\mathcal{G}) := L^p(\Omega, \mathcal{G}, \mathbb{P})$ và $L^+(\mathcal{G})$ là họ các hàm $\mathcal{G}$-đo được nhận giá trị trong $[0, \infty]$.
> 
> Các kết quả của giải tích hàm được dẫn (không chứng minh lại) là: **Bất đẳng thức Cauchy–Schwarz**, **Đẳng thức Hình bình hành**, **Hệ quả: Hình chiếu Vuông góc lên Không gian con Đóng**, **Phân tích Trực giao Không gian Hilbert** và **Định lý Biểu diễn Riesz**. Tính đầy đủ của $L^2$ được chứng minh ngay dưới đây (Riesz–Fischer).

> [!prp] ($L^2$ là không gian tích trong)
> Cho không gian xác suất $(\Omega, \mathcal{G}, \mathbb{P})$ và $L^2(\mathcal{G}) = \{U \text{ đo được}: \mathbb{E}[U^2] < \infty\}/\sim$ ($\sim$ là bằng nhau hầu chắc chắn). Với $U, V \in L^2(\mathcal{G})$:
> 1. $UV \in L^1$ và $\langle U, V \rangle := \mathbb{E}[UV]$ là một tích trong (thực) trên $L^2(\mathcal{G})$.
> 2. Chuẩn cảm sinh $\|U\|_2 = \sqrt{\mathbb{E}[U^2]}$ thỏa $\|U + V\|_2 \le \|U\|_2 + \|V\|_2$ và $\|U\|_1 \le \|U\|_2$.

> [!prf]
> **(1)** Từ $2|UV| \le U^2 + V^2$, theo tính đơn điệu và **Tính tuyến tính của tích phân hàm đo được không âm**, $\mathbb{E}|UV| \le \frac{1}{2}(\mathbb{E}U^2 + \mathbb{E}V^2) < \infty$. Tính song tuyến tính và đối xứng suy ra từ tuyến tính của tích phân; $\langle U, U \rangle = 0 \iff U = 0$ a.s. theo **Các tính chất của tích phân cho hàm đo được không âm** (mục 6). Vậy các tiên đề tích trong thỏa mãn trên các lớp tương đương.
> 
> **(2)** Theo **Bất đẳng thức Cauchy–Schwarz**: $\|U + V\|_2^2 = \|U\|_2^2 + 2\langle U, V \rangle + \|V\|_2^2 \le (\|U\|_2 + \|V\|_2)^2$. Với $V = 1$: $\mathbb{E}|U| = \langle |U|, 1 \rangle \le \|U\|_2$.

> [!thm] (Riesz–Fischer cho $L^2$)
> Không gian $L^2(\Omega, \mathcal{G}, \mathbb{P})$ trang bị tích trong $\langle f, g \rangle = \mathbb{E}[fg]$ và chuẩn cảm sinh $\|f\|_2 = \sqrt{\mathbb{E}[f^2]}$ là một không gian Hilbert: mọi dãy Cauchy theo chuẩn $\|\cdot\|_2$ đều hội tụ về một phần tử thuộc $L^2(\Omega, \mathcal{G}, \mathbb{P})$.

> [!prf]
> Cho $(f_n)_{n \ge 1}$ là một dãy Cauchy bất kỳ trong $L^2(\Omega, \mathcal{G}, \mathbb{P})$. Ta chứng minh $(f_n)$ hội tụ trong $L^2(\mathcal{G})$ theo 4 bước:
> 
> **Bước 1: Trích dãy con hội tụ nhanh theo cấp số nhân**
> Theo định nghĩa dãy Cauchy, với mỗi $k \in \mathbb{N}^*$, ứng với $\varepsilon_k = 2^{-k} > 0$, tồn tại chỉ số $N_k$ sao cho $\|f_m - f_n\|_2 < 2^{-k}$ với mọi $m, n \ge N_k$.
> Bằng quy nạp, ta chọn được dãy chỉ số con tăng nghiêm ngặt $n_1 < n_2 < \dots < n_k < \dots$ (đặt $n_1 = N_1$ và $n_{k+1} = \max(N_{k+1}, n_k + 1)$) sao cho:
> $$\|f_{n_{k+1}} - f_{n_k}\|_2 < 2^{-k}, \quad \forall k \ge 1.$$
> Đặt $g_k := |f_{n_{k+1}} - f_{n_k}| \in L^2(\mathcal{G})$. Khi đó $\sum_{k=1}^\infty \|g_k\|_2 < \sum_{k=1}^\infty 2^{-k} = 1$.
> 
> **Bước 2: Chứng minh chuỗi hội tụ tuyệt đối hầu chắc chắn và dựng giới hạn điểm $f$**
> Xét dãy tổng riêng $G_K := \sum_{k=1}^K g_k$ và giới hạn $G := \sum_{k=1}^\infty g_k = \lim_{K \to \infty} G_K$.
> Áp dụng bất đẳng thức tam giác Minkowski trên $L^2$ cho tổng hữu hạn $K$ số hạng:
> $$\|G_K\|_2 = \left\|\sum_{k=1}^K g_k\right\|_2 \le \sum_{k=1}^K \|g_k\|_2 < 1 \implies \mathbb{E}[G_K^2] = \|G_K\|_2^2 < 1.$$
> Vì $0 \le G_1^2 \le G_2^2 \le \dots \nearrow G^2$, áp dụng **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** kết hợp **Tính Bảo Toàn Bất Đẳng Thức qua Giới Hạn**:
> $$\mathbb{E}[G^2] = \lim_{K \to \infty} \mathbb{E}[G_K^2] \le 1 < \infty.$$
> Do đó $G^2 \in L^1(\mathcal{G})$. Theo **Hàm khả tích hữu hạn hầu khắp nơi**, ta có $G^2 < \infty$ hầu chắc chắn, kéo theo:
> $$G = \sum_{k=1}^\infty |f_{n_{k+1}} - f_{n_k}| < \infty \quad (\mathbb{P}\text{-a.s.}).$$
> Đặt biến cố tốt $\Omega_0 := \{G < \infty\}$. Vì $G$ là $\mathcal{G}$-đo được (**Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn**), ta có $\Omega_0 \in \mathcal{G}$ và $\mathbb{P}(\Omega_0) = 1$.
> Tại mọi điểm $\omega \in \Omega_0$, chuỗi số thực $\sum_{k=1}^\infty (f_{n_{k+1}}(\omega) - f_{n_k}(\omega))$ hội tụ tuyệt đối. Áp dụng **Tiêu Chuẩn Hội Tụ Cauchy trên Trục Số Thực** (chuỗi hội tụ tuyệt đối trên không gian đầy đủ $\mathbb{R}$ thì hội tụ), tổng riêng viễn vọng:
> $$f_{n_m}(\omega) = f_{n_1}(\omega) + \sum_{k=1}^{m-1} \big(f_{n_{k+1}}(\omega) - f_{n_k}(\omega)\big)$$
> hội tụ về một số thực hữu hạn khi $m \to \infty$. Ta định nghĩa ứng viên giới hạn $f: \Omega \to \mathbb{R}$ bởi:
> $$f(\omega) := \begin{cases} \lim_{m \to \infty} f_{n_m}(\omega) = f_{n_1}(\omega) + \sum_{k=1}^\infty \big(f_{n_{k+1}}(\omega) - f_{n_k}(\omega)\big) & \text{nếu } \omega \in \Omega_0, \\ 0 & \text{nếu } \omega \in \Omega_0^c. \end{cases}$$
> Theo **Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn**, $f$ là biến ngẫu nhiên $\mathcal{G}$-đo được, và ${} f_{n_m} \xrightarrow{\text{a.s.}} f {}$ khi $m \to \infty$.
> 
> **Bước 3: Chứng minh $f \in L^2(\mathcal{G})$ và dãy con $f_{n_m} \to f$ trong $L^2$**
> * *Kiểm tra $f \in L^2(\mathcal{G})$:* Trên $\Omega_0$ (tức hầu chắc chắn), ta có biểu diễn chuỗi:
>   $$f = f_{n_1} + \sum_{k=1}^\infty (f_{n_{k+1}} - f_{n_k}).$$
>   Sử dụng bất đẳng thức tam giác vô hạn cho chuẩn $L^2$ (được bảo đảm khi qua giới hạn bằng **Bổ đề Fatou** trên các tổng riêng hữu hạn):
>   $$\|f\|_2 \le \|f_{n_1}\|_2 + \sum_{k=1}^\infty \|f_{n_{k+1}} - f_{n_k}\|_2 < \|f_{n_1}\|_2 + \sum_{k=1}^\infty \frac{1}{2^k} = \|f_{n_1}\|_2 + 1 < \infty.$$
>   Vì $f$ đo được đối với $\mathcal{G}$ và $\|f\|_2 < \infty$, suy ra $f \in L^2(\mathcal{G})$.
> * *Chứng minh $\|f - f_{n_m}\|_2 \to 0$ khi $m \to \infty$:* Với mỗi $m \ge 1$ cố định, xét phần dư của chuỗi trên $\Omega_0$ (hầu chắc chắn):
>   $$f - f_{n_m} = \sum_{k=m}^\infty (f_{n_{k+1}} - f_{n_k}).$$
>   Tiếp tục áp dụng bất đẳng thức tam giác đếm được cho chuẩn $L^2$:
>   $$\|f - f_{n_m}\|_2 \le \sum_{k=m}^\infty \|f_{n_{k+1}} - f_{n_k}\|_2 < \sum_{k=m}^\infty \frac{1}{2^k} = \frac{1}{2^{m-1}}.$$
>   Cho $m \to \infty$, vế phải $\frac{1}{2^{m-1}} \to 0$, suy ra $\lim_{m \to \infty} \|f - f_{n_m}\|_2 = 0$, tức dãy con $(f_{n_m})$ hội tụ về $f$ trong không gian $L^2(\mathcal{G})$.
> 
> **Bước 4: Kết luận cho toàn bộ dãy $(f_n)$**
> Ta có $(f_n)$ là một dãy Cauchy trong không gian định chuẩn $L^2(\mathcal{G})$, đồng thời chứa một dãy con $(f_{n_m})$ hội tụ về $f \in L^2(\mathcal{G})$ theo chuẩn $\|\cdot\|_2$.
> Áp dụng **Sự Hội Tụ của Dãy Cauchy khi có Dãy Con Hội Tụ** (mở rộng tự nhiên cho không gian định chuẩn $L^2(\mathcal{G})$ với khoảng cách $d(u, v) = \|u - v\|_2$), ta kết luận toàn bộ dãy $(f_n)$ hội tụ về $f$ trong $L^2(\mathcal{G})$:
> $$\lim_{n \to \infty} \|f_n - f\|_2 = 0.$$
> Vậy $L^2(\Omega, \mathcal{G}, \mathbb{P})$ là không gian đầy đủ, do đó là một không gian Hilbert.

> [!cor] ($L^2(\mathcal{G})$ là không gian con đóng của $L^2(\mathcal{A})$)
> Cho $\mathcal{G} \subseteq \mathcal{A}$ là một $\sigma$-đại số con. Phép nhúng tự nhiên $\iota: L^2(\Omega, \mathcal{G}, \mathbb{P}|_{\mathcal{G}}) \hookrightarrow L^2(\Omega, \mathcal{A}, \mathbb{P})$ là một ánh xạ tuyến tính đẳng cự và ảnh của nó là một không gian con đóng của $L^2(\Omega, \mathcal{A}, \mathbb{P})$.

> [!prf]
> 1. **Tính đẳng cự và không gian con tuyến tính:** Mọi phần tử $U \in L^2(\Omega, \mathcal{G}, \mathbb{P}|_{\mathcal{G}})$ đều là hàm $\mathcal{G}$-đo được nên hiển nhiên $\mathcal{A}$-đo được (do $\mathcal{G} \subseteq \mathcal{A}$), đồng thời chuẩn cảm sinh trùng nhau: $\|U\|_{L^2(\mathcal{G})} = \sqrt{\mathbb{E}[U^2]} = \|U\|_{L^2(\mathcal{A})}$. Do đó phép nhúng bảo toàn chuẩn (đẳng cự) và cấu trúc tuyến tính.
> 
> 2. **Tính đóng (theo Đặc Trưng Dãy Số của Điểm Dính và Tập Đóng):**
>    Giả sử $(Z_n)_{n \ge 1}$ là một dãy trong $L^2(\mathcal{G})$ hội tụ về $Z \in L^2(\mathcal{A})$ theo chuẩn $\|\cdot\|_2$: $\lim_{n \to \infty} \|Z_n - Z\|_{L^2(\mathcal{A})} = 0$.
>    * Vì $(Z_n)$ hội tụ trong $L^2(\mathcal{A})$ nên nó là dãy Cauchy trong $L^2(\mathcal{A})$ (tương tự **Tiêu Chuẩn Hội Tụ Cauchy trên Trục Số Thực**).
>    * Nhờ tính đẳng cự $\|Z_n - Z_m\|_{L^2(\mathcal{G})} = \|Z_n - Z_m\|_{L^2(\mathcal{A})} \to 0$, dãy $(Z_n)$ cũng là dãy Cauchy trong $L^2(\mathcal{G})$.
>    * Áp dụng **Riesz–Fischer cho $L^2$** trên không gian $(\Omega, \mathcal{G}, \mathbb{P}|_{\mathcal{G}})$, không gian $L^2(\mathcal{G})$ là đầy đủ (tương tự **Sự Tương Đương Giữa Tập Đóng và Tính Đầy Đủ trong $\mathbb{R}$**: không gian con đầy đủ thì đóng). Tồn tại $\tilde{Z} \in L^2(\mathcal{G})$ sao cho $\lim_{n \to \infty} \|Z_n - \tilde{Z}\|_{L^2(\mathcal{G})} = 0$, kéo theo $\lim_{n \to \infty} \|Z_n - \tilde{Z}\|_{L^2(\mathcal{A})} = 0$.
>    * Theo bất đẳng thức tam giác trên $L^2(\mathcal{A})$:
>      $$0 \le \|Z - \tilde{Z}\|_{L^2(\mathcal{A})} \le \|Z - Z_n\|_{L^2(\mathcal{A})} + \|Z_n - \tilde{Z}\|_{L^2(\mathcal{A})} \xrightarrow{n \to \infty} 0 \implies \|Z - \tilde{Z}\|_{L^2(\mathcal{A})} = 0.$$
>    * Vì $\|\cdot\|_2$ là chuẩn thực sự trên không gian thương $L^2$ (tính không suy biến), ta suy ra $Z = \tilde{Z}$ hầu chắc chắn ($\mathbb{P}$-a.s.), tức $Z \in L^2(\mathcal{G})$.

> [!prp] (Tính trù mật của hàm đơn giản trong $L^2(\mathcal{G})$)
> Không gian các hàm đơn giản $\mathcal{G}$-đo được $\mathcal{S}(\mathcal{G}) := \mathrm{span}\{\mathbb{1}_G : G \in \mathcal{G}\}$ trù mật trong $L^2(\Omega, \mathcal{G}, \mathbb{P})$ theo chuẩn $\|\cdot\|_2$, nghĩa là:
> $$L^2(\Omega, \mathcal{G}, \mathbb{P}) = \overline{\mathrm{span}}\big\{\mathbb{1}_G : G \in \mathcal{G}\big\}.$$

> [!prf]
> Hiển nhiên $\mathcal{S}(\mathcal{G}) \subseteq L^2(\mathcal{G})$ vì mọi hàm đơn giản đều bị chặn và $\mathcal{G}$-đo được, nên $\overline{\mathcal{S}(\mathcal{G})} \subseteq L^2(\mathcal{G})$ (do $L^2(\mathcal{G})$ đóng).
> Ngược lại, lấy tùy ý $Z \in L^2(\mathcal{G})$. Phân rã chính tắc $Z = Z^+ - Z^-$ với $Z^\pm \ge 0$ thuộc $L^2(\mathcal{G})$. Theo **Bổ đề Xấp xỉ**, tồn tại hai dãy hàm đơn giản không âm $\mathcal{G}$-đo được $s_n^+ \nearrow Z^+$ và $s_n^- \nearrow Z^-$. Đặt $s_n := s_n^+ - s_n^- \in \mathcal{S}(\mathcal{G})$.
> Khi đó $s_n \to Z$ tại mọi điểm và $|Z - s_n|^2 \le (|Z^+| + |Z^-|)^2 = Z^2 \in L^1(\mathbb{P})$. Áp dụng **Định lý hội tụ bị trội (DCT)**:
> $$\|Z - s_n\|_2^2 = \mathbb{E}\big[(Z - s_n)^2\big] \xrightarrow{n \to \infty} 0.$$
> Vậy mọi $Z \in L^2(\mathcal{G})$ đều là giới hạn trong $L^2$ của một dãy thuộc $\mathcal{S}(\mathcal{G})$, suy ra $L^2(\mathcal{G}) = \overline{\mathcal{S}(\mathcal{G})}$.

> [!obs] Phương Pháp Phân Tầng Tập Mức & Chặt Cụt (Level-Set Stratification & Truncation)
> Để chứng minh một mệnh đề $P$, ta cắt đối tượng thành các tầng đếm được trên đó mọi đại lượng bị chặn, chứng minh $P$ trên từng tầng, rồi hợp nhất các tầng về toàn bộ.
> 
> **Bước 1 (Phân tầng).** Chọn họ đếm được $(A_n)$ hoặc $(X_n)$ theo một trong hai cách chặt cụt.
> 
> **1. Chặt cụt Miền xác định** (kỹ thuật chứng minh $\mu$-a.e. / $\mathbb{P}$-a.s.). Viết đối tượng cần xét thành hợp hoặc giao đếm được của các tập $A_n$ mà trên mỗi $A_n$ hàm bị khống chế cách xa điểm kỳ dị:
> - *Tránh điểm $0$ (chặn dưới):* $\{Z > 0\} = \bigcup_{n=1}^\infty \left\{Z \ge \frac{1}{n}\right\}$, $\{D < 0\} = \bigcup_{n=1}^\infty \left\{D \le -\frac{1}{n}\right\}$.
> - *Tránh điểm $\infty$ (chặn trên):* $\{f = \infty\} = \bigcap_{n=1}^\infty \{f \ge n\}$, $\{\xi_1 < \xi_2\} = \bigcup_{k=1}^\infty \big(\{\xi_1 \le k\} \cap \{\xi_1 < \xi_2\}\big)$, $\{|\xi| \le n\} \nearrow \Omega$ a.s. khi $\xi$ hữu hạn a.s.
> 
> **2. Chặt cụt Miền giá trị** (Truncation Operators). Thay chính biến bằng dãy bị chặn:
> - *Cắt ngọn đơn điệu (cho hàm không âm $X \in L^+$):* $X_n := X \wedge n = \min(X, n)$, $0 \le X_n \le n$ (nên $X_n \in L^\infty \subseteq L^2$) và $X_n \nearrow X$. Nếu mệnh đề chứa tích $XZ$ thì cắt đồng thời $Z_n = Z \wedge n$, khi đó $X_nZ_n \nearrow XZ$ (quy ước $0 \cdot \infty = 0$).
> - *Cắt lớp đối xứng (cho hàm có dấu $X \in L^1$ hoặc $L^2$):* $X_n := X \mathbb{1}_{\{|X| \le n\}}$ (hoặc $(X \wedge n) \vee (-n)$), $|X_n| \le n$ và $|X_n| \le |X|$.
> 
> **Bước 2 (Xử lý từng tầng).** Chứng minh $P$ trên mỗi tầng, chỉ dùng công cụ của $L^\infty$ hoặc $L^2$.
> 
> **Bước 3 (Hợp nhất).**
> - *Chặt cụt Miền xác định:* gọi $F$ là tập vi phạm $P$. Nếu $\mathbb{P}(F \cap A_n) = 0$ với mọi $n$ và $\mathbb{P}\big((\bigcup_n A_n)^c\big) = 0$, thì $F \subseteq \bigcup_n (F \cap A_n) \cup (\bigcup_n A_n)^c$ là hợp đếm được các tập có độ đo không; theo **Tính chất cơ bản của các tập có độ đo không** (mục 1, 2), $\mathbb{P}(F) = 0$.
> - *Chặt cụt Miền giá trị:* cho $n \to \infty$ ở hai vế bằng **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** (dãy cắt đơn điệu) hoặc **Định lý hội tụ bị trội (DCT)** (có hàm trội khả tích).

> [!thm] (Phép chiếu trực giao lên $L^2(\mathcal{G})$)
> Cho $X \in L^2(\Omega, \mathcal{A}, \mathbb{P})$. Khi đó tồn tại $\hat{X} \in L^2(\mathcal{G})$, **duy nhất theo nghĩa $\mathbb{P}$-a.s.**, sao cho
> $$
> \mathbb{E}\big[(X - \hat{X})Z\big] = 0 \iff \mathbb{E}[XZ] = \mathbb{E}[\hat{X}Z], \quad \forall Z \in L^2(\mathcal{G}).
> $$
> Hơn nữa $\hat{X}$ là phần tử gần $X$ nhất trong $L^2(\mathcal{G})$: $\|X - \hat{X}\|_2 = \min_{Z \in L^2(\mathcal{G})}\|X - Z\|_2$.

> [!prf]
> Theo **Riesz–Fischer cho $L^2$** và Hệ quả ($L^2(\mathcal{G})$ là không gian con đóng của $L^2(\mathcal{A})$), $\mathcal{H} = L^2(\mathcal{G})$ là không gian con đóng của không gian Hilbert $L^2(\mathcal{A})$. Áp dụng **Hệ quả: Hình chiếu Vuông góc lên Không gian con Đóng**: tồn tại duy nhất $\hat{X} = P_{\mathcal{H}}X \in \mathcal{H}$ với $\|X - \hat{X}\|_2 = d(X, \mathcal{H})$, đặc trưng bởi $(X - \hat{X}) \perp \mathcal{H}$, tức $\mathbb{E}[(X - \hat{X})Z] = 0$ với mọi $Z \in \mathcal{H}$.
> 
> *Duy nhất của nghiệm trực giao:* nếu $\hat{X}' \in \mathcal{H}$ cũng thỏa thì $D = \hat{X} - \hat{X}' \in \mathcal{H}$ và $\mathbb{E}[DZ] = 0$ với mọi $Z \in \mathcal{H}$; chọn $Z = D$ được $\mathbb{E}[D^2] = 0$, suy ra $D = 0$ a.s.

> [!rem] (Chứng minh trực tiếp bằng đẳng thức hình bình hành)
> Đặt $d = \inf_{Z \in \mathcal{H}}\|X - Z\|_2$ và chọn $Z_n \in \mathcal{H}$ với $\|X - Z_n\|_2 \to d$. Theo đẳng thức hình bình hành, $\|Z_m - Z_n\|_2^2 = 2\|X - Z_n\|_2^2 + 2\|X - Z_m\|_2^2 - 4\|X - \tfrac{Z_n + Z_m}{2}\|_2^2 \le 2\|X - Z_n\|_2^2 + 2\|X - Z_m\|_2^2 - 4d^2 \to 0$. Vậy $(Z_n)$ Cauchy và hội tụ về $\hat{X} \in \mathcal{H}$ (Riesz–Fischer). Tính trực giao suy từ $\|X - \hat{X} - tZ\|_2^2 \ge d^2$ với mọi $t \in \mathbb{R}$, $Z \in \mathcal{H}$: khai triển cho $2t\,\mathbb{E}[(X - \hat{X})Z] \le t^2\|Z\|_2^2$, rồi cho $t \to 0^\pm$.

> [!def] (Kỳ vọng điều kiện trên $L^2$)
> Với $X \in L^2(\Omega, \mathcal{A}, \mathbb{P})$, **kỳ vọng điều kiện** của $X$ đối với $\mathcal{G}$, ký hiệu $\mathbb{E}[X \mid \mathcal{G}]$, là phần tử $\hat{X} \in L^2(\mathcal{G})$ xác định bởi Định lý Phép chiếu trực giao.

> [!prp] (Pythagoras, Bình phương tối thiểu và Tính co)
> Cho $X \in L^2(\mathcal{A})$, $\hat{X} = \mathbb{E}[X \mid \mathcal{G}]$. Khi đó:
> 1. Với mọi $Z \in L^2(\mathcal{G})$: $\|X - Z\|_2^2 = \|X - \hat{X}\|_2^2 + \|\hat{X} - Z\|_2^2$. Do đó $\hat{X}$ là nghiệm **duy nhất** của bài toán $\min_{Z \in L^2(\mathcal{G})}\|X - Z\|_2$.
> 2. $\mathbb{E}[X^2] = \mathbb{E}[\hat{X}^2] + \mathbb{E}[(X - \hat{X})^2]$, suy ra $\|\hat{X}\|_2 \le \|X\|_2$ (tính co).
> 3. Với mọi $G \in \mathcal{G}$: $\mathbb{E}[\hat{X}\mathbb{1}_G] = \mathbb{E}[X\mathbb{1}_G]$; đặc biệt $\mathbb{E}[\hat{X}] = \mathbb{E}[X]$.

> [!prf]
> **(1)** Phân tích $X - Z = (X - \hat{X}) + (\hat{X} - Z)$ với $\hat{X} - Z \in L^2(\mathcal{G})$. Theo tính trực giao, $\mathbb{E}[(X - \hat{X})(\hat{X} - Z)] = 0$, nên (đây là đẳng thức Pythagore của **Phân tích Trực giao Không gian Hilbert**)
> $$
> \|X - Z\|_2^2 = \|X - \hat{X}\|_2^2 + \|\hat{X} - Z\|_2^2.
> $$
> Dấu $=$ với $\|X - \hat{X}\|_2^2$ xảy ra khi và chỉ khi $\|\hat{X} - Z\|_2 = 0$, tức $Z = \hat{X}$ a.s.
> 
> **(2)** Chọn $Z = 0$ trong (1).
> 
> **(3)** Vì $\mathbb{1}_G \in L^2(\mathcal{G})$, chọn $Z = \mathbb{1}_G$ trong tính trực giao. Với $G = \Omega$ ta được $\mathbb{E}[\hat{X}] = \mathbb{E}[X]$.

> [!rem] (Kết nối hình học với Tiên đề Kolmogorov)
> Nhờ tính chất $L^2(\mathcal{G}) = \overline{\mathrm{span}}\{\mathbb{1}_G : G \in \mathcal{G}\}$, điều kiện trực giao $\mathbb{E}[(X - \hat{X})Z] = 0$ với mọi $Z \in L^2(\mathcal{G})$ tương đương với việc $X - \hat{X}$ trực giao với mọi vectơ sinh $\mathbb{1}_G$ ($G \in \mathcal{G}$):
> $$\mathbb{E}\big[(X - \hat{X})\mathbb{1}_G\big] = 0 \iff \mathbb{E}[\hat{X}\mathbb{1}_G] = \mathbb{E}[X\mathbb{1}_G], \quad \forall G \in \mathcal{G}.$$
> *(Thật vậy, nếu trực giao với mọi $\mathbb{1}_G$ thì bằng tuyến tính nó trực giao với mọi tổ hợp hữu hạn $s \in \mathrm{span}\{\mathbb{1}_G\}$, và do tính liên tục của tích trong $\langle X - \hat{X}, \cdot \rangle$, nó trực giao với toàn bộ bao đóng $L^2(\mathcal{G})$).*
>
> Như vậy, **Tiên đề bình quân cục bộ (K2)** của Kolmogorov ở mục sau thực chất chính là phát biểu đại số của điều kiện trực giao trên hệ sinh của không gian Hilbert $L^2(\mathcal{G})$.

> [!rem] (Hệ thức phương sai)
> Từ (3) và $\hat{X} - \mathbb{E}[X] \in L^2(\mathcal{G})$, ta có $\mathbb{E}[(X - \hat{X})(\hat{X} - \mathbb{E}X)] = 0$. Khai triển $X - \mathbb{E}X = (X - \hat{X}) + (\hat{X} - \mathbb{E}X)$:
> $$
> \mathrm{Var}(X) = \mathbb{E}\big[(X - \hat{X})^2\big] + \mathrm{Var}\big(\mathbb{E}[X \mid \mathcal{G}]\big).
> $$
> Đây là luật phương sai toàn phần: số hạng đầu chính là $\mathbb{E}[\mathrm{Var}(X \mid \mathcal{G})]$. Với $\mathcal{G} = \sigma(A)$, nó là bản tổng quát của $\mathrm{Var}(X \mid A)$ ở mục đầu.

> [!obs] (Góc nhìn đối ngẫu: Kỳ vọng điều kiện là vectơ Riesz)
> Cho $X \in L^2(\mathcal{A})$. Ánh xạ $\Phi(Z) = \mathbb{E}[XZ]$ là phiếm hàm tuyến tính trên $L^2(\mathcal{G})$ và $|\Phi(Z)| \le \|X\|_2\|Z\|_2$ (**Bất đẳng thức Cauchy–Schwarz**), nên $\Phi \in L^2(\mathcal{G})^*$. Vì $L^2(\mathcal{G})$ là Hilbert, theo **Định lý Biểu diễn Riesz** tồn tại duy nhất $U \in L^2(\mathcal{G})$ với
> $$\mathbb{E}[XZ] = \langle Z, U \rangle = \mathbb{E}[UZ] \quad \forall Z \in L^2(\mathcal{G}),$$
> tức $U = \mathbb{E}[X \mid \mathcal{G}]$ và $\|U\|_2 = \|\Phi\| \le \|X\|_2$. Vậy kỳ vọng điều kiện là **vectơ Riesz** của phiếm hàm $Z \mapsto \mathbb{E}[XZ]$ hạn chế lên $L^2(\mathcal{G})$. Trong chứng minh von Neumann của định lý Radon–Nikodym, Riesz đóng vai trò đúng như ở đây; ta chỉ dùng nó trên $L^2$ rồi mở rộng.

> [!prp] (Các tính chất đại số cơ bản trên $L^2$)
> Toán tử $\mathbb{E}[\cdot \mid \mathcal{G}]: L^2(\mathcal{A}) \to L^2(\mathcal{G})$ thỏa mãn:
> 1. **Tuyến tính:** $\mathbb{E}[aU + bV \mid \mathcal{G}] = a\mathbb{E}[U \mid \mathcal{G}] + b\mathbb{E}[V \mid \mathcal{G}]$.
> 2. **Bảo toàn dấu và đơn điệu:** $X \ge 0$ a.s. $\implies \mathbb{E}[X \mid \mathcal{G}] \ge 0$ a.s.; do đó $U \le V \implies \mathbb{E}[U \mid \mathcal{G}] \le \mathbb{E}[V \mid \mathcal{G}]$.
> 3. **Điểm bất động:** Nếu $X \in L^2(\mathcal{G})$ thì $\mathbb{E}[X \mid \mathcal{G}] = X$.
> 4. **Rút biến bị chặn:** Nếu $W \in L^\infty(\mathcal{G})$ thì $\mathbb{E}[WX \mid \mathcal{G}] = W\,\mathbb{E}[X \mid \mathcal{G}]$.

> [!prf]
> **(1)** Đặt $\hat{U}, \hat{V}$ là các phép chiếu. Vì $a\hat{U} + b\hat{V} \in L^2(\mathcal{G})$ và với mọi $Z \in L^2(\mathcal{G})$:
> $$
> \mathbb{E}[(aU + bV)Z] = a\mathbb{E}[\hat{U}Z] + b\mathbb{E}[\hat{V}Z] = \mathbb{E}[(a\hat{U} + b\hat{V})Z],
> $$
> tính duy nhất của phép chiếu cho điều cần chứng minh.
> 
> **(2)** Đặt $\hat{X} = \mathbb{E}[X \mid \mathcal{G}] \in L^2 \subseteq L^1$. Với mọi $A \in \mathcal{G}$, theo Pythagoras (3): $\mathbb{E}[\hat{X}\mathbb{1}_A] = \mathbb{E}[X\mathbb{1}_A] \ge 0$. Ta chứng minh $\mathbb{P}(\hat{X} < 0) = 0$ bằng kỹ thuật Chặt cụt Miền xác định:
> 
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** $A_n = \{\hat{X} \le -\frac{1}{n}\} \in \mathcal{G}$, $\{\hat{X} < 0\} = \bigcup_{n \ge 1} A_n$.
> 
> **Bước 2 (Xử lý từng tầng).** Trên $A_n$ ta có $\hat{X}\mathbb{1}_{A_n} \le -\frac{1}{n}\mathbb{1}_{A_n}$, lấy kỳ vọng:
> $$0 \le \mathbb{E}[\hat{X}\mathbb{1}_{A_n}] \le -\frac{1}{n}\mathbb{P}(A_n) \le 0 \implies \mathbb{P}(A_n) = 0.$$
> 
> **Bước 3 (Hợp nhất).** Theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), $\mathbb{P}(\hat{X} < 0) = \mathbb{P}\big(\bigcup_n A_n\big) = 0$.
> 
> Phần đơn điệu suy ra từ tuyến tính áp dụng cho $V - U \ge 0$.
> 
> **(3)** $X \in L^2(\mathcal{G})$ nên $X$ là ứng viên của phép chiếu: $\mathbb{E}[(X - X)Z] = 0$ với mọi $Z$. Theo tính duy nhất, $\mathbb{E}[X \mid \mathcal{G}] = X$.
> 
> **(4)** Với $W \in L^\infty(\mathcal{G})$, $WX \in L^2(\mathcal{A})$ và $W\hat{X} \in L^2(\mathcal{G})$. Với mọi $Z \in L^2(\mathcal{G})$ ta có $WZ \in L^2(\mathcal{G})$, nên
> $$
> \mathbb{E}[(WX - W\hat{X})Z] = \mathbb{E}[(X - \hat{X})(WZ)] = 0.
> $$
> Theo tính duy nhất, $\mathbb{E}[WX \mid \mathcal{G}] = W\hat{X}$.

> [!rem] (Không gian thương $L^2$)
> Tương tự **Không gian thương $L^1$**, không gian Hilbert $L^2(\Omega, \mathcal{G}, \mathbb{P}) = \mathcal{L}^2(\Omega, \mathcal{G}, \mathbb{P}) / \sim$ là tập hợp các lớp tương đương của những biến ngẫu nhiên $\mathcal{G}$-đo được bình phương khả tích bằng nhau hầu chắc chắn ($U \sim V \iff \mathbb{P}(U = V) = 1$).
> 
> Do phép chiếu trực giao chỉ xác định $\hat{X}_n = \mathbb{E}[X_n \mid \mathcal{G}]$ như một *lớp tương đương* trong $L^2(\mathcal{G})$, khi chuyển sang định nghĩa kỳ vọng điều kiện cho $X \in L^+(\mathcal{A})$ qua giới hạn điểm $\sup_{n \ge 1} \tilde{X}_n(\omega)$, ta bắt buộc phải chọn ra một hàm đại diện cụ thể $\tilde{X}_n \in \mathcal{L}^2(\mathcal{G})$ trong từng lớp tương đương sao cho tính đơn điệu $0 \le \tilde{X}_1(\omega) \le \tilde{X}_2(\omega) \le \dots$ nghiệm đúng tại mọi $\omega \in \Omega$ (chứ không chỉ hầu chắc chắn). Bản thân $\mathbb{E}[X \mid \mathcal{G}]$ thu được sau đó cũng được hiểu là duy nhất sai khác một tập có xác suất bằng $0$.

# Mở rộng sang Biến ngẫu nhiên Không âm ($L^+$)

> [!def] (Kỳ vọng điều kiện cho biến ngẫu nhiên không âm)
> Cho $X \in L^+(\mathcal{A})$ (đo được, nhận giá trị trong $[0, \infty]$, không yêu cầu khả tích). Áp dụng kỹ thuật Cắt ngọn đơn điệu, với mỗi $n \ge 1$ đặt $X_n = X \wedge n = \min(X, n)$. Do $0 \le X_n \le n$ nên $X_n \in L^\infty(\mathcal{A}) \subseteq L^2(\mathcal{A})$; gọi $\hat{X}_n = \mathbb{E}[X_n \mid \mathcal{G}] \in L^2(\mathcal{G})$ (xác định qua phép chiếu trên $L^2$). Vì $0 \le X_n \le X_{n+1}$, theo tính bảo toàn dấu và đơn điệu trên $L^2$, ta có $0 \le \hat{X}_n \le \hat{X}_{n+1}$ hầu chắc chắn với từng $n \ge 1$.
> 
> *Chuẩn hóa đại diện hội tụ từng điểm:* Để chuyển tính đơn điệu từ *hầu chắc chắn* thành *tại mọi điểm* ($\forall \omega \in \Omega$), xét họ đếm được các biến cố ngoại lệ $N_n := \{\hat{X}_n < 0\} \cup \{\hat{X}_n > \hat{X}_{n+1}\} \in \mathcal{G}$ (có $\mathbb{P}(N_n) = 0$). Đặt $N := \bigcup_{n=1}^\infty N_n \in \mathcal{G}$; theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), ta có $\mathbb{P}(N) = 0$.
> Thay mỗi $\hat{X}_n$ bởi phiên bản hiệu chỉnh $\tilde{X}_n := \hat{X}_n\mathbb{1}_{N^c}$. Nhờ **Tính bất biến hầu khắp nơi** của tích phân, $\tilde{X}_n = \hat{X}_n$ a.s. (nên vẫn là phép chiếu trực giao trên $L^2(\mathcal{G})$), đồng thời thỏa mãn chuỗi bất đẳng thức đơn điệu tại **mọi** $\omega \in \Omega$:
> $$
> 0 \le \tilde{X}_1(\omega) \le \tilde{X}_2(\omega) \le \dots \le \tilde{X}_n(\omega) \le \tilde{X}_{n+1}(\omega), \quad \forall \omega \in \Omega.
> $$
> Khi đó, giới hạn điểm của dãy $(\tilde{X}_n)$ luôn tồn tại trong $[0, \infty]$ tại mọi điểm mẫu, và ta định nghĩa **kỳ vọng điều kiện** của $X \in L^+(\mathcal{A})$ đối với $\mathcal{G}$ là:
> $$
> \mathbb{E}[X \mid \mathcal{G}] := \sup_{n \ge 1}\tilde{X}_n = \lim_{n \to \infty}\tilde{X}_n \in [0, \infty].
> $$
> Theo **Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn**, $\mathbb{E}[X \mid \mathcal{G}]$ là một biến ngẫu nhiên mở rộng $\mathcal{G}$-đo được (thuộc $L^+(\mathcal{G})$), và cách xây dựng này cho phép kích hoạt trực tiếp **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** mà không vướng ngoại lệ tập độ đo không.

> [!prp] (Đặc trưng tích phân trên $L^+$)
> Cho $X \in L^+(\mathcal{A})$ và đặt $\xi := \mathbb{E}[X \mid \mathcal{G}] \in L^+(\mathcal{G})$ xác định như trên. Khi đó với mọi biến ngẫu nhiên mở rộng không âm $\mathcal{G}$-đo được $Z \in L^+(\mathcal{G})$, ta có:
> $$\mathbb{E}[\xi Z] = \mathbb{E}[XZ] \in [0, \infty].$$

> [!prf]
> **Bước 1 (Phân tầng, cắt ngọn đơn điệu).** Đặt $X_n := X \wedge n \in L^\infty(\mathcal{A}) \subseteq L^2(\mathcal{A})$ và $Z_n := Z \wedge n \in L^\infty(\mathcal{G}) \subseteq L^2(\mathcal{G})$. Các dãy $X_n \nearrow X$, $Z_n \nearrow Z$ không âm tăng nên tích $X_n Z_n \nearrow XZ$ tại mọi điểm (theo quy ước $0 \cdot \infty = 0$: đã kiểm tra ở Tầng 3 của chứng minh (b) $\implies$ (e) trong **Các điều kiện tương đương của tính độc lập**). Tương tự, theo cách chuẩn hóa đại diện từng điểm ở định nghĩa trên, $0 \le \tilde{X}_n \nearrow \xi$ tại mọi $\omega \in \Omega$, nên $\tilde{X}_n Z_n \nearrow \xi Z$ tại mọi điểm.
> 
> **Bước 2 (Xử lý từng tầng).** Với mỗi $n \ge 1$, cả hai tích $X_n Z_n$ và $\tilde{X}_n Z_n$ đều khả tích (do $0 \le X_n Z_n \le n^2$ và $\tilde{X}_n \in L^2(\mathcal{G})$, $Z_n \in L^\infty(\mathcal{G})$). Vì $\tilde{X}_n = \hat{X}_n$ hầu chắc chắn, áp dụng **Tính bất biến hầu khắp nơi** của tích phân kết hợp với tính trực giao của phép chiếu $\hat{X}_n = \mathbb{E}[X_n \mid \mathcal{G}]$ trên $L^2(\mathcal{G})$ (với biến thử $Z_n \in L^2(\mathcal{G})$):
> $$\mathbb{E}[\tilde{X}_n Z_n] = \mathbb{E}[\hat{X}_n Z_n] = \mathbb{E}[X_n Z_n].$$
> 
> **Bước 3 (Hợp nhất).** Cho $n \to \infty$, áp dụng **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** cho hai dãy hàm đo được không âm tăng dần $\tilde{X}_n Z_n \nearrow \xi Z$ và $X_n Z_n \nearrow XZ$:
> $$\mathbb{E}[\xi Z] = \lim_{n \to \infty} \mathbb{E}[\tilde{X}_n Z_n] = \lim_{n \to \infty} \mathbb{E}[X_n Z_n] = \mathbb{E}[XZ].$$

> [!prp] (Tính duy nhất trên $L^+$)
> Nếu $\xi_1, \xi_2 \in L^+(\mathcal{G})$ thỏa mãn $\mathbb{E}[\xi_1\mathbb{1}_B] = \mathbb{E}[\xi_2\mathbb{1}_B]$ với mọi $B \in \mathcal{G}$ thì $\xi_1 = \xi_2$ hầu chắc chắn.

> [!prf]
> Ta chứng minh $\mathbb{P}(\xi_1 < \xi_2) = 0$ bằng kỹ thuật Chặt cụt Miền xác định; đổi vai $\xi_1 \leftrightarrow \xi_2$ cho chiều ngược lại, kết luận $\xi_1 = \xi_2$ hầu chắc chắn.
> 
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** Tránh điểm $\infty$ (đảm bảo tích phân hữu hạn nhằm thực hiện phép trừ), với mỗi $k \ge 1$ đặt
> $$B_k = \{\xi_1 \le k\} \cap \{\xi_1 < \xi_2\} \in \mathcal{G}.$$
> Nếu $\xi_1(\omega) < \xi_2(\omega)$ thì bắt buộc $\xi_1(\omega) < \infty$, nên $\{\xi_1 < \xi_2\} = \bigcup_{k=1}^\infty B_k$.
> 
> **Bước 2 (Xử lý từng tầng).** Trên $B_k$ ta có $\xi_1 \le k$, nên $\mathbb{E}[\xi_2\mathbb{1}_{B_k}] = \mathbb{E}[\xi_1\mathbb{1}_{B_k}] \le k < \infty$. Do cả hai tích phân đều hữu hạn, ta chuyển vế và dùng **Tính tuyến tính của tích phân hàm khả tích**
> $$\mathbb{E}\big[(\xi_2 - \xi_1)\mathbb{1}_{B_k}\big] = \mathbb{E}[\xi_2\mathbb{1}_{B_k}] - \mathbb{E}[\xi_1\mathbb{1}_{B_k}] = 0.$$
> Vì hàm không âm $(\xi_2 - \xi_1)\mathbb{1}_{B_k}$ có tích phân bằng $0$ nên bằng $0$ hầu chắc chắn (**Các tính chất của tích phân cho hàm đo được không âm**, mục 6); mặt khác $\xi_2 - \xi_1 > 0$ trên $B_k$, suy ra $\mathbb{P}(B_k) = 0$ với mọi $k \ge 1$.
> 
> **Bước 3 (Hợp nhất).** Theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), $\mathbb{P}(\xi_1 < \xi_2) = \mathbb{P}\big(\bigcup_k B_k\big) = 0$.

> [!cor] (Đặc trưng $\mathbb{E}[X \mid \mathcal{G}]$ trên $L^+$ và tính đơn điệu)
> Cho $X \in L^+(\mathcal{A})$ và $\xi \in L^+(\mathcal{G})$. Các mệnh đề sau tương đương:
> 1. $\xi = \mathbb{E}[X \mid \mathcal{G}]$ a.s.
> 2. $\mathbb{E}[\xi\mathbb{1}_B] = \mathbb{E}[X\mathbb{1}_B]$ với mọi $B \in \mathcal{G}$.
> 3. $\mathbb{E}[\xi Z] = \mathbb{E}[XZ]$ với mọi $Z \in L^+(\mathcal{G})$.
> 
> Hơn nữa, nếu $0 \le X \le X'$ thì $\mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[X' \mid \mathcal{G}]$ a.s.

> [!prf]
> **Phần 1: Chứng minh vòng tương đương $(1) \implies (3) \implies (2) \implies (1)$**
> 
> - **$(1) \implies (3)$:** Giả sử $\xi = \mathbb{E}[X \mid \mathcal{G}]$ hầu chắc chắn. Với mọi biến thử $Z \in L^+(\mathcal{G})$, ta có $\xi Z = \mathbb{E}[X \mid \mathcal{G}]Z$ hầu chắc chắn (theo quy ước $0 \cdot \infty = 0$). Áp dụng **Tính bất biến hầu khắp nơi** của tích phân kết hợp với **Đặc trưng tích phân trên $L^+$**:
>   $$\mathbb{E}[\xi Z] = \mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}]Z\big] = \mathbb{E}[XZ].$$
> 
> - **$(3) \implies (2)$:** Với mỗi biến cố $B \in \mathcal{G}$, hàm chỉ thị $Z := \mathbb{1}_B$ là $\mathcal{G}$-đo được không âm nên thuộc $L^+(\mathcal{G})$. Thay vào (3) ta thu được ngay $\mathbb{E}[\xi\mathbb{1}_B] = \mathbb{E}[X\mathbb{1}_B]$.
> 
> - **$(2) \implies (1)$:** Đặt $\hat{\xi} := \mathbb{E}[X \mid \mathcal{G}] \in L^+(\mathcal{G})$. Áp dụng chiều $(1) \implies (2)$ đã chứng minh ở trên cho chính $\hat{\xi}$, với mọi $B \in \mathcal{G}$ ta có $\mathbb{E}[\hat{\xi}\mathbb{1}_B] = \mathbb{E}[X\mathbb{1}_B]$. Kết hợp với giả thiết (2):
>   $$\mathbb{E}[\xi\mathbb{1}_B] = \mathbb{E}[X\mathbb{1}_B] = \mathbb{E}[\hat{\xi}\mathbb{1}_B], \quad \forall B \in \mathcal{G}.$$
>   Vì cả $\xi$ và $\hat{\xi}$ đều thuộc $L^+(\mathcal{G})$, áp dụng **Tính duy nhất trên $L^+$**, ta kết luận $\xi = \hat{\xi} = \mathbb{E}[X \mid \mathcal{G}]$ hầu chắc chắn.
> 
> **Phần 2: Chứng minh tính đơn điệu ($0 \le X \le X' \implies \mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[X' \mid \mathcal{G}]$ a.s.)**
> 
> Đặt $\xi := \mathbb{E}[X \mid \mathcal{G}] \in L^+(\mathcal{G})$ và $\xi' := \mathbb{E}[X' \mid \mathcal{G}] \in L^+(\mathcal{G})$. Với mọi $G \in \mathcal{G}$, do $0 \le X\mathbb{1}_G \le X'\mathbb{1}_G$, áp dụng Đặc trưng (2) và tính đơn điệu của tích phân hàm đo được không âm:
> $$\mathbb{E}[\xi\mathbb{1}_G] = \mathbb{E}[X\mathbb{1}_G] \le \mathbb{E}[X'\mathbb{1}_G] = \mathbb{E}[\xi'\mathbb{1}_G].$$
> Ta chứng minh $\mathbb{P}(\xi > \xi') = 0$ bằng kỹ thuật Chặt cụt Miền xác định:
> 
> - **Bước 1 (Phân tầng, chặt cụt miền xác định):** Tránh điểm $\infty$ (để bảo đảm tích phân hữu hạn khi chuyển vế), với mỗi $k \ge 1$ xét tập mức:
>   $$B_k := \{\xi' \le k\} \cap \{\xi > \xi'\} \in \mathcal{G}.$$
>   Tại mọi điểm $\omega$ thỏa $\xi(\omega) > \xi'(\omega)$, bắt buộc $\xi'(\omega) < \infty$ (vì $\xi(\omega) \le \infty$), nên tồn tại $k \ge 1$ để $\xi'(\omega) \le k$. Do đó $\{\xi > \xi'\} = \bigcup_{k=1}^\infty B_k$.
> 
> - **Bước 2 (Xử lý từng tầng):** Trên $B_k$ ta có $0 \le \xi' \le k$, nên $\mathbb{E}[\xi\mathbb{1}_{B_k}] \le \mathbb{E}[\xi'\mathbb{1}_{B_k}] \le k < \infty$. Vì cả hai tích phân đều hữu hạn và $\xi > \xi'$ trên $B_k$, ta chuyển vế và dùng **Tính tuyến tính của tích phân hàm khả tích**:
>   $$0 \le \mathbb{E}\big[(\xi - \xi')\mathbb{1}_{B_k}\big] = \mathbb{E}[\xi\mathbb{1}_{B_k}] - \mathbb{E}[\xi'\mathbb{1}_{B_k}] \le 0 \implies \mathbb{E}\big[(\xi - \xi')\mathbb{1}_{B_k}\big] = 0.$$
>   Theo **Các tính chất của tích phân cho hàm đo được không âm** (mục 6), hàm không âm $(\xi - \xi')\mathbb{1}_{B_k}$ bằng $0$ hầu chắc chắn; mà $\xi - \xi' > 0$ tại mọi điểm thuộc $B_k$, suy ra $\mathbb{P}(B_k) = 0$ với mọi $k \ge 1$.
> 
> - **Bước 3 (Hợp nhất):** Theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), hợp đếm được của các tập xác suất $0$ cũng có xác suất $0$:
>   $$\mathbb{P}(\xi > \xi') = \mathbb{P}\left(\bigcup_{k=1}^\infty B_k\right) = 0,$$
>   tức $\mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[X' \mid \mathcal{G}]$ hầu chắc chắn.

> [!prp] (Nhất quán với định nghĩa trên $L^2$)
> Nếu $X \in L^2(\mathcal{A})$, $X \ge 0$, thì định nghĩa trên $L^+$ và định nghĩa trên $L^2$ của $\mathbb{E}[X \mid \mathcal{G}]$ trùng nhau hầu chắc chắn.

> [!prf]
> Gọi $\hat{X} \in L^2(\mathcal{G})$ là phép chiếu trực giao của $X$ lên $L^2(\mathcal{G})$ theo **Kỳ vọng điều kiện trên $L^2$**. Ta kiểm tra rằng một đại diện không âm của $\hat{X}$ thỏa mãn điều kiện đặc trưng trên $L^+$:
> 
> Vì $X \ge 0$, theo tính bảo toàn dấu trong **Các tính chất đại số cơ bản trên $L^2$** (mục 2), ta có $\hat{X} \ge 0$ hầu chắc chắn. Đặt biến cố ngoại lệ $N := \{\hat{X} < 0\}$; do $\hat{X}$ là $\mathcal{G}$-đo được nên $N \in \mathcal{G}$ và $\mathbb{P}(N) = 0$. 
> Hiệu chỉnh đại diện bởi $\tilde{X} := \hat{X}\mathbb{1}_{N^c}$. Khi đó $\tilde{X} \ge 0$ tại mọi điểm và là $\mathcal{G}$-đo được (theo **Tính Đo Được Của Hàm Chỉ Thị** và tích hai hàm đo được), tức $\tilde{X} \in L^+(\mathcal{G})$, đồng thời $\tilde{X} = \hat{X}$ hầu chắc chắn.
> 
> Với mọi $B \in \mathcal{G}$, do $\tilde{X}\mathbb{1}_B = \hat{X}\mathbb{1}_B$ hầu chắc chắn, áp dụng **Tính bất biến hầu khắp nơi** của tích phân kết hợp với **Pythagoras, Bình phương tối thiểu và Tính co** (mục 3):
> $$\mathbb{E}[\tilde{X}\mathbb{1}_B] = \mathbb{E}[\hat{X}\mathbb{1}_B] = \mathbb{E}[X\mathbb{1}_B].$$
> 
> Vì $\tilde{X} \in L^+(\mathcal{G})$ thỏa điều kiện (2) của **Đặc trưng $\mathbb{E}[X \mid \mathcal{G}]$ trên $L^+$**, chiều $(2) \implies (1)$ cho ta $\tilde{X} = \mathbb{E}[X \mid \mathcal{G}]_{L^+}$ hầu chắc chắn. Do $\hat{X} = \tilde{X}$ hầu chắc chắn, định nghĩa trên $L^2$ và định nghĩa trên $L^+$ của $\mathbb{E}[X \mid \mathcal{G}]$ trùng nhau hầu chắc chắn.

> [!rem] (Một hướng đi khác: Xấp xỉ trù mật trực tiếp từ $L^2$ sang $L^1$)
> Về mặt giải tích, ta cũng có thể mở rộng trực tiếp toán tử kỳ vọng điều kiện từ $L^2(\mathcal{A})$ sang $L^1(\mathcal{A})$ mà không cần đi qua $L^+$, bằng kỹ thuật Cắt lớp đối xứng kết hợp với tính đầy đủ của không gian $L^1(\mathcal{G})$:
> * Với $X \in L^1(\mathcal{A})$, đặt $X_n := X\mathbb{1}_{\{|X| \le n\}} \in L^\infty(\mathcal{A}) \subseteq L^2(\mathcal{A})$ (hội tụ về $X$ trong chuẩn $\|\cdot\|_1$ theo **Định lý hội tụ bị trội (DCT)**) và xét dãy hình chiếu $\hat{X}_n := \mathbb{E}[X_n \mid \mathcal{G}] \in L^2(\mathcal{G})$.
> * Chứng minh trước **tính co $L^1$** trên $L^2(\mathcal{A})$ thông qua biến thử dấu $Z = \operatorname{sgn}(\hat{Y}) \in L^\infty(\mathcal{G}) \subseteq L^2(\mathcal{G})$:
>   $$\|\hat{Y}\|_1 = \mathbb{E}\big[\hat{Y}\operatorname{sgn}(\hat{Y})\big] = \mathbb{E}\big[Y\operatorname{sgn}(\hat{Y})\big] \le \mathbb{E}|Y| = \|Y\|_1, \quad \forall Y \in L^2(\mathcal{A}).$$
> * Khi đó $\|\hat{X}_n - \hat{X}_m\|_1 \le \|X_n - X_m\|_1 \to 0$, nên $(\hat{X}_n)$ là dãy Cauchy trong không gian đầy đủ $L^1(\mathcal{G})$ và hội tụ theo chuẩn $\|\cdot\|_1$ về giới hạn duy nhất $\mathbb{E}[X \mid \mathcal{G}] \in L^1(\mathcal{G})$.
> 
>  Ở đây ta không chọn lối đi trên mà đi qua bước đệm $L^+$ (không cần chứng minh trước tính đầy đủ Riesz–Fischer cho $L^1$), tận dụng trực tiếp **Định lý hội tụ đơn điệu (Beppo Levi, MCT)** cho dãy cắt ngọn tăng, và bao phủ luôn cả các biến ngẫu nhiên không âm có kỳ vọng vô hạn ($X \in L^+ \setminus L^1$).

# Hoàn thiện trên $L^1$ và Hệ Tiên đề Kolmogorov

> [!def] (Kỳ vọng điều kiện trên $L^1$)
> Cho $X \in L^1(\Omega, \mathcal{A}, \mathbb{P})$ và phân rã chính tắc $X = X^+ - X^-$ với $X^\pm \in L^+(\mathcal{A})$. Đặt $\xi^\pm = \mathbb{E}[X^\pm \mid \mathcal{G}] \in L^+(\mathcal{G})$. Theo Đặc trưng tích phân trên $L^+$ với $Z = 1$: $\mathbb{E}[\xi^\pm] = \mathbb{E}[X^\pm] < \infty$, nên $\xi^\pm < \infty$ a.s. Tập $N = \{\xi^+ = \infty\} \cup \{\xi^- = \infty\} \in \mathcal{G}$ có xác suất $0$. Ta định nghĩa
> $$
> \mathbb{E}[X \mid \mathcal{G}] := (\xi^+ - \xi^-)\mathbb{1}_{N^c}.
> $$

> [!thm] (Định lý Tồn tại và Duy nhất Kolmogorov trên $L^1$)
> Cho $X \in L^1(\Omega, \mathcal{A}, \mathbb{P})$ và $\hat{X} = \mathbb{E}[X \mid \mathcal{G}]$ như trên. Khi đó $\hat{X} \in L^1(\mathcal{G})$ với $\mathbb{E}|\hat{X}| \le \mathbb{E}|X|$, và $\hat{X}$ thỏa hai **tiên đề Kolmogorov**:
> 1. **(K1) Tính đo được:** $\hat{X}$ là $\mathcal{G}$-đo được.
> 2. **(K2) Bình quân cục bộ:** $\displaystyle\int_G \hat{X} \, d\mathbb{P} = \int_G X \, d\mathbb{P}$ với mọi $G \in \mathcal{G}$ (tương đương $\mathbb{E}[\hat{X}\mathbb{1}_G] = \mathbb{E}[X\mathbb{1}_G]$).
> 
> Hơn nữa, nếu $\tilde{X} \in L^1(\mathcal{G})$ cũng thỏa (K1)–(K2) thì $\tilde{X} = \hat{X}$ hầu chắc chắn.

> [!prf]
> **Tồn tại:** Theo **Kỳ vọng điều kiện trên $L^1$**, với phân rã chính tắc $X = X^+ - X^-$, ta đặt $\xi^\pm := \mathbb{E}[X^\pm \mid \mathcal{G}] \in L^+(\mathcal{G})$, tập ngoại lệ $N := \{\xi^+ = \infty\} \cup \{\xi^- = \infty\} \in \mathcal{G}$ (có $\mathbb{P}(N) = 0$) và xây dựng ứng viên $\hat{X} := (\xi^+ - \xi^-)\mathbb{1}_{N^c}$.
> - **Kiểm tra (K1):** Vì $\xi^\pm$ là $\mathcal{G}$-đo được và $N \in \mathcal{G}$, hiệu $\xi^+ - \xi^-$ xác định thực trên $N^c$, nên $\hat{X} = (\xi^+ - \xi^-)\mathbb{1}_{N^c}$ là biến ngẫu nhiên thực $\mathcal{G}$-đo được (theo **Tính Đo Được Của Hàm Chỉ Thị** và **Tính Đo được của Hàm Hợp qua Ánh xạ Borel**).
>   Ta có $|\hat{X}| = |\xi^+ - \xi^-|\mathbb{1}_{N^c} \le \xi^+ + \xi^-$. Áp dụng tính đơn điệu, **Tính tuyến tính của tích phân hàm đo được không âm** và **Đặc trưng $\mathbb{E}[X \mid \mathcal{G}]$ trên $L^+$** (mục (3), chọn biến thử hằng $Z = 1 \in L^+(\mathcal{G})$):
>   $$\mathbb{E}|\hat{X}| \le \mathbb{E}[\xi^+] + \mathbb{E}[\xi^-] = \mathbb{E}[X^+] + \mathbb{E}[X^-] = \mathbb{E}|X| < \infty,$$
>   suy ra $\hat{X} \in L^1(\mathcal{G})$.
> - **Kiểm tra (K2):** Với mọi $G \in \mathcal{G}$, do $\mathbb{P}(N) = 0$ nên $\hat{X}\mathbb{1}_G = (\xi^+ - \xi^-)\mathbb{1}_G$ hầu chắc chắn. Theo **Đặc trưng $\mathbb{E}[X \mid \mathcal{G}]$ trên $L^+$** (mục (2)), $\mathbb{E}[\xi^\pm\mathbb{1}_G] = \mathbb{E}[X^\pm\mathbb{1}_G] \le \mathbb{E}[X^\pm] < \infty$. Nhờ **Tính bất biến hầu khắp nơi** và **Tính tuyến tính của tích phân hàm khả tích** (các tích phân đều hữu hạn):
>   $$\mathbb{E}[\hat{X}\mathbb{1}_G] = \mathbb{E}\big[(\xi^+ - \xi^-)\mathbb{1}_G\big] = \mathbb{E}[\xi^+\mathbb{1}_G] - \mathbb{E}[\xi^-\mathbb{1}_G] = \mathbb{E}[X^+\mathbb{1}_G] - \mathbb{E}[X^-\mathbb{1}_G] = \mathbb{E}[X\mathbb{1}_G].$$
> 
> **Duy nhất:** Giả sử $\tilde{X} \in L^1(\mathcal{G})$ cũng thỏa (K1)–(K2). Đặt $D := \tilde{X} - \hat{X} \in L^1(\mathcal{G})$ (là $\mathcal{G}$-đo được theo (K1) và tuyến tính). Với mọi $G \in \mathcal{G}$, $\mathbb{E}[D\mathbb{1}_G] = \mathbb{E}[\tilde{X}\mathbb{1}_G] - \mathbb{E}[\hat{X}\mathbb{1}_G] = \mathbb{E}[X\mathbb{1}_G] - \mathbb{E}[X\mathbb{1}_G] = 0$. Ta chứng minh $\mathbb{P}(D > 0) = 0$ và $\mathbb{P}(D < 0) = 0$ bằng kỹ thuật Chặt cụt Miền xác định:
> 
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** Tránh điểm $0$ (chặn dưới), với mỗi $n \ge 1$ đặt các tập mức đo được:
> $$A_n := \left\{D \ge \frac{1}{n}\right\} \in \mathcal{G}, \qquad B_n := \left\{D \le -\frac{1}{n}\right\} \in \mathcal{G},$$
> sao cho $\{D > 0\} = \bigcup_{n=1}^\infty A_n$ và $\{D < 0\} = \bigcup_{n=1}^\infty B_n$.
> 
> **Bước 2 (Xử lý từng tầng).** Trên $A_n$ ta có $D\mathbb{1}_{A_n} \ge \frac{1}{n}\mathbb{1}_{A_n} \ge 0$; trên $B_n$ ta có $D\mathbb{1}_{B_n} \le -\frac{1}{n}\mathbb{1}_{B_n} \le 0$. Áp dụng tính bảo toàn thứ tự của tích phân hàm khả tích với $G = A_n$ và $G = B_n$:
> $$0 = \mathbb{E}[D\mathbb{1}_{A_n}] \ge \frac{1}{n}\mathbb{P}(A_n) \ge 0 \implies \mathbb{P}(A_n) = 0,$$
> $$0 = \mathbb{E}[D\mathbb{1}_{B_n}] \le -\frac{1}{n}\mathbb{P}(B_n) \le 0 \implies \mathbb{P}(B_n) = 0.$$
> 
> **Bước 3 (Hợp nhất).** Theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), hợp đếm được của các tập có xác suất $0$ cũng có xác suất $0$:
> $$\mathbb{P}(D > 0) = \mathbb{P}\left(\bigcup_{n=1}^\infty A_n\right) = 0, \qquad \mathbb{P}(D < 0) = \mathbb{P}\left(\bigcup_{n=1}^\infty B_n\right) = 0.$$
> Vậy $\mathbb{P}(D \ne 0) = 0$, tức $\tilde{X} = \hat{X}$ hầu chắc chắn.

> [!cor] (Nhất quán của các định nghĩa)
> Định nghĩa Kolmogorov trên $L^1$ trùng với:
> 1. Định nghĩa trên $L^2$ khi $X \in L^2$;
> 2. Định nghĩa trên $L^+$ khi $X \ge 0$ và $X \in L^1$;
> 3. Kỳ vọng Điều kiện theo biến cố ở mục đầu: với $\mathcal{G} = \sigma(A) = \{\emptyset, A, A^c, \Omega\}$ và $0 < \mathbb{P}(A) < 1$,
> $$\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X \mid A]\mathbb{1}_A + \mathbb{E}[X \mid A^c]\mathbb{1}_{A^c}.$$

> [!prf]
> Trong cả ba trường hợp, ta đều dùng tính duy nhất của **Định lý Tồn tại và Duy nhất Kolmogorov trên $L^1$** (hoặc đối chiếu trực tiếp công thức xây dựng trên $L^1$):
> 
> **(1)** Phép chiếu trực giao $\hat{X}_{L^2}$ thuộc $L^2(\mathcal{G}) \subseteq L^1(\mathcal{G})$ (theo **($L^2$ là không gian tích trong)**, mục 2), nên hiển nhiên thỏa **(K1)**; đồng thời thỏa **(K2)** theo **Pythagoras, Bình phương tối thiểu và Tính co** (mục 3). Theo tính duy nhất Kolmogorov, $\hat{X}_{L^2} = \mathbb{E}[X \mid \mathcal{G}]$ hầu chắc chắn.
> 
> **(2)** Khi $X \ge 0$, phân rã chính tắc cho $X^+ = X$ và $X^- = 0$, nên $\xi^- = \mathbb{E}[0 \mid \mathcal{G}] = 0$ a.s. và $\xi^+ = \mathbb{E}[X \mid \mathcal{G}]_{L^+} < \infty$ a.s. (do $\mathbb{E}[\xi^+] = \mathbb{E}[X] < \infty$). Khi đó $\mathbb{P}(N) = 0$ và công thức định nghĩa trên $L^1$ thu gọn thành $(\xi^+ - 0)\mathbb{1}_{N^c} = \xi^+$ hầu chắc chắn.
> 
> **(3)** Đặt $R := \mathbb{E}[X \mid A]\mathbb{1}_A + \mathbb{E}[X \mid A^c]\mathbb{1}_{A^c}$. Là hàm đơn giản trên phân hoạch $\{A, A^c\} \subset \mathcal{G}$, $R$ là $\mathcal{G}$-đo được (**K1**) và thuộc $L^1(\mathcal{G})$ (do $X \in L^1(\mathbb{P}) \subseteq L^1(\mathbb{P}_A) \cap L^1(\mathbb{P}_{A^c})$ theo **Tích phân theo Độ đo Xác suất Điều kiện**). Kiểm tra **(K2)** trên từng phần tử của $\mathcal{G} = \{\emptyset, A, A^c, \Omega\}$:
> - Với $G = A$: $\mathbb{E}[R\mathbb{1}_A] = \mathbb{E}[X \mid A]\mathbb{P}(A) = \mathbb{E}[X\mathbb{1}_A]$ (theo **Tích phân theo Độ đo Xác suất Điều kiện**, mục 2); tương tự cho $G = A^c$.
> - Với $G = \emptyset$: cả hai vế bằng $0$; với $G = \Omega$: cộng hai đẳng thức trên.
> 
> Theo tính duy nhất Kolmogorov, $R = \mathbb{E}[X \mid \mathcal{G}]$ hầu chắc chắn.

> [!rem] (Diễn giải Hệ Tiên đề Kolmogorov)
> **1. Ràng buộc miền thông tin (K1).** $\sigma$-đại số con $\mathcal{G}$ đại diện cho hệ thống quan sát được. Điều kiện $\xi^{-1}(B) \in \mathcal{G}$ với mọi $B \in \mathcal{B}(\mathbb{R})$ nói rằng $\xi$ không phân biệt được hai điểm mẫu mà mọi biến cố của $\mathcal{G}$ không phân biệt được; $\xi$ là một "ước lượng của $X$ chỉ dựa trên $\mathcal{G}$".
> 
> **2. Bảo toàn bình quân (K2).** Với $A$ có $\mathbb{P}(A) > 0$: $\mathbb{E}[X \mid A]\mathbb{P}(A) = \mathbb{E}[X\mathbb{1}_A]$, tức $\int_A \mathbb{E}[X \mid A] \, d\mathbb{P} = \int_A X \, d\mathbb{P}$. Tiên đề (K2) nâng đẳng thức này lên mọi $G \in \mathcal{G}$ và **bỏ phép chia cho $\mathbb{P}(G)$**, nên triệt tiêu dạng vô định $0/0$ khi $\mathbb{P}(G) = 0$. Sai số dự báo $e = X - \xi$ có kỳ vọng $0$ trên mọi tập $G \in \mathcal{G}$. Trên $L^2$, (K2) chính là điều kiện trực giao $(X - \hat{X}) \perp \mathbb{1}_G$ với mọi $G \in \mathcal{G}$; định nghĩa Kolmogorov chỉ lấy các vectơ thử $\mathbb{1}_G$ và mở rộng lên $L^1$.
> 
> **3. Tồn tại và cụ thể hóa.** Ở đây sự tồn tại được xây từ phép chiếu trực giao ($L^2$), cắt ngọn ($L^+$) và phân rã chính tắc ($L^1$) mà không cần định lý Radon–Nikodym. Cấu trúc hình học của mục đầu được bảo toàn: $\mathbb{E}[X \mid A]$ là trường hợp $\mathcal{G} = \sigma(A)$. Khi $\mathcal{G} = \sigma(\mathbf{Y})$, định lý biểu diễn Doob–Dynkin (mục sau) đưa $\mathbb{E}[X \mid \sigma(\mathbf{Y})](\omega)$ thành hàm Borel $g(\mathbf{Y}(\omega))$ tính được trên không gian trạng thái.

# Các Tính chất Cơ bản của Kỳ vọng Điều kiện

> [!thm] (Các Tính chất Cốt lõi của Kỳ vọng Điều kiện)
> Cho $\mathcal{G} \subseteq \mathcal{A}$ là $\sigma$-đại số con. Toán tử $\mathbb{E}[\cdot \mid \mathcal{G}]: L^1(\mathcal{A}) \to L^1(\mathcal{G})$ thỏa mãn (mọi đẳng thức, bất đẳng thức đều theo nghĩa a.s.):
> 1. **Tuyến tính:** $\mathbb{E}[aX + bY \mid \mathcal{G}] = a\mathbb{E}[X \mid \mathcal{G}] + b\mathbb{E}[Y \mid \mathcal{G}]$.
> 2. **Đơn điệu:** $X \le Y \implies \mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[Y \mid \mathcal{G}]$.
> 3. **Bất đẳng thức tam giác có điều kiện, Luật kỳ vọng toàn phần và Tính co $L^1$:** $|\mathbb{E}[X \mid \mathcal{G}]| \le \mathbb{E}[|X| \mid \mathcal{G}]$, $\mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}]\big] = \mathbb{E}[X]$ và $\mathbb{E}|\mathbb{E}[X \mid \mathcal{G}]| \le \mathbb{E}|X|$.
> 4. **Biến đã biết:** Nếu $X$ là $\mathcal{G}$-đo được thì $\mathbb{E}[X \mid \mathcal{G}] = X$.
> 5. **Tính chất Tháp:** Nếu $\mathcal{H} \subseteq \mathcal{G} \subseteq \mathcal{A}$ thì $\mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}] \mid \mathcal{H}\big] = \mathbb{E}[X \mid \mathcal{H}]$.
> 6. **Rút biến đã biết (Product Rule):** Nếu $W$ là $\mathcal{G}$-đo được nhận giá trị thực và $XW \in L^1(\mathcal{A})$ thì $\mathbb{E}[XW \mid \mathcal{G}] = W\,\mathbb{E}[X \mid \mathcal{G}]$.

> [!prf]
> Mọi chứng minh (trừ (6)) dựa trên **tính duy nhất trong Định lý Kolmogorov**: để chỉ ra $U = \mathbb{E}[X \mid \mathcal{G}]$, ta kiểm $U \in L^1(\mathcal{G})$ và (K2).
> 
> **(1)** $U = a\mathbb{E}[X \mid \mathcal{G}] + b\mathbb{E}[Y \mid \mathcal{G}] \in L^1(\mathcal{G})$. Với $G \in \mathcal{G}$, theo tuyến tính của tích phân:
> $$
> \mathbb{E}[U\mathbb{1}_G] = a\mathbb{E}[X\mathbb{1}_G] + b\mathbb{E}[Y\mathbb{1}_G] = \mathbb{E}[(aX + bY)\mathbb{1}_G].
> $$
> 
> **(2) Tính đơn điệu:** Đặt $D = \mathbb{E}[Y \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[Y - X \mid \mathcal{G}] \in L^1(\mathcal{G})$ (theo tính tuyến tính ở mục (1)). Với mọi $A \in \mathcal{G}$, vì $Y - X \ge 0$ a.s., tiên đề **(K2)** cho ta $\mathbb{E}[D\mathbb{1}_A] = \mathbb{E}[(Y - X)\mathbb{1}_A] \ge 0$. Ta chứng minh $\mathbb{P}(D < 0) = 0$ bằng kỹ thuật Chặt cụt Miền xác định:
> 
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** $A_n = \{D \le -\frac{1}{n}\} \in \mathcal{G}$, $\{D < 0\} = \bigcup_{n \ge 1} A_n$.
> 
> **Bước 2 (Xử lý từng tầng).** $D\mathbb{1}_{A_n} \le -\frac{1}{n}\mathbb{1}_{A_n}$, lấy kỳ vọng:
> $$0 \le \mathbb{E}[D\mathbb{1}_{A_n}] \le -\frac{1}{n}\mathbb{P}(A_n) \le 0 \implies \mathbb{P}(A_n) = 0.$$
> 
> **Bước 3 (Hợp nhất).** Theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), $\mathbb{P}(D < 0) = \mathbb{P}\big(\bigcup_n A_n\big) = 0$, tức $\mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[Y \mid \mathcal{G}]$ hầu chắc chắn.
> 
> **(3)** Từ $-|X| \le X \le |X|$, theo (2) và (1): $-\mathbb{E}[|X| \mid \mathcal{G}] \le \mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[|X| \mid \mathcal{G}]$. Luật kỳ vọng toàn phần là (K2) với $G = \Omega$. Cuối cùng $\mathbb{E}|\mathbb{E}[X \mid \mathcal{G}]| \le \mathbb{E}\big[\mathbb{E}[|X| \mid \mathcal{G}]\big] = \mathbb{E}|X|$.
> 
> **(4)** $X \in L^1(\mathcal{G})$ thỏa (K1) và (K2) một cách tầm thường.
> 
> **(5)** Đặt $V = \mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}] \mid \mathcal{H}\big] \in L^1(\mathcal{H})$. Với $H \in \mathcal{H} \subseteq \mathcal{G}$, áp dụng (K2) lần lượt cho $\mathcal{H}$ rồi $\mathcal{G}$:
> $$
> \mathbb{E}[V\mathbb{1}_H] = \mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}]\mathbb{1}_H\big] = \mathbb{E}[X\mathbb{1}_H].
> $$
> 
> **(6)** *Bước 1 ($X \in L^+$, $W \ge 0$):* Đặt $\xi = W\,\mathbb{E}[X \mid \mathcal{G}] \in L^+(\mathcal{G})$ (quy ước $0\cdot\infty = 0$). Với mọi $Z \in L^+(\mathcal{G})$, do $WZ \in L^+(\mathcal{G})$, Đặc trưng tích phân trên $L^+$ cho
> $$
> \mathbb{E}[\xi Z] = \mathbb{E}\big[\mathbb{E}[X \mid \mathcal{G}](WZ)\big] = \mathbb{E}[X(WZ)] = \mathbb{E}[(XW)Z].
> $$
> Theo **Đặc trưng $\mathbb{E}[X \mid \mathcal{G}]$ trên $L^+$** (3) $\implies$ (1), $\xi = \mathbb{E}[XW \mid \mathcal{G}]$ a.s.
> 
> *Bước 2 (Tổng quát):* Phân rã $X = X^+ - X^-$, $W = W^+ - W^-$. Mỗi tích $X^\pm W^\pm \le |XW|$ nên khả tích, và $XW = X^+W^+ - X^+W^- - X^-W^+ + X^-W^-$. Theo Bước 1, $\mathbb{E}[X^\pm W^\pm \mid \mathcal{G}] = W^\pm\mathbb{E}[X^\pm \mid \mathcal{G}]$ (các vế hữu hạn a.s.). Theo tuyến tính (1):
> $$
> \mathbb{E}[XW \mid \mathcal{G}] = (W^+ - W^-)\big(\mathbb{E}[X^+ \mid \mathcal{G}] - \mathbb{E}[X^- \mid \mathcal{G}]\big) = W\,\mathbb{E}[X \mid \mathcal{G}].
> $$

> [!cor] (Hai dạng của Tính chất Tháp và Hằng số)
> Cho $\mathcal{H}\subseteq\mathcal{G}\subseteq\mathcal{A}$ và $X\in L^1$. Khi đó:
> 1. Nếu $X=c$ a.s. thì $\mathbb{E}[X\mid\mathcal{G}]=c$ a.s.
> 2. $\mathbb{E}\big[\mathbb{E}[X\mid\mathcal{H}]\mid\mathcal{G}\big]=\mathbb{E}[X\mid\mathcal{H}]=\mathbb{E}\big[\mathbb{E}[X\mid\mathcal{G}]\mid\mathcal{H}\big]$ ("$\sigma$-đại số nhỏ hơn luôn thắng").

> [!prf]
> **(1)** Hằng số $c$ là $\mathcal{G}$-đo được và $\mathbb{E}[c\,\mathbb{1}_G]=\mathbb{E}[X\mathbb{1}_G]$ với mọi $G\in\mathcal{G}$ vì $X=c$ a.s.; theo tính duy nhất Kolmogorov, $\mathbb{E}[X\mid\mathcal{G}]=c$.
> 
> **(2)** Đẳng thức bên phải là tính chất Tháp. Với đẳng thức bên trái: $U=\mathbb{E}[X\mid\mathcal{H}]$ là $\mathcal{H}$-đo được, mà $\mathcal{H}\subseteq\mathcal{G}$ nên $U$ cũng là $\mathcal{G}$-đo được. Do đó $\mathbb{E}[U\mid\mathcal{G}]=U$ (tính chất "biến đã biết").

> [!thm] (Đặc trưng Kỳ vọng Điều kiện qua Biến thử)
> Cho $X \in L^1(\mathcal{A})$ và $U$ là biến ngẫu nhiên $\mathcal{G}$-đo được.
> 1. ($L^1$–$L^\infty$) $U = \mathbb{E}[X \mid \mathcal{G}]$ a.s. $\iff$ $U \in L^1(\mathcal{G})$ và $\mathbb{E}[UZ] = \mathbb{E}[XZ]$ với mọi $Z \in L^\infty(\mathcal{G})$.
> 2. ($L^2$, Phép chiếu trực giao) Nếu $X \in L^2(\mathcal{A})$ thì $U = \mathbb{E}[X \mid \mathcal{G}]$ a.s. $\iff$ $U \in L^2(\mathcal{G})$ và $\mathbb{E}[(X - U)Z] = 0$ với mọi $Z \in L^2(\mathcal{G})$. Khi đó $\mathbb{E}[X \mid \mathcal{G}]$ là hình chiếu trực giao của $X$ lên $L^2(\mathcal{G})$ và
> $$\|X - \mathbb{E}[X \mid \mathcal{G}]\|_{L^2} = \min_{Z \in L^2(\mathcal{G})}\|X - Z\|_{L^2}.$$
> 3. ($L^+$) Nếu $X \ge 0$ (không cần khả tích) và $U \ge 0$ thì $U = \mathbb{E}[X \mid \mathcal{G}]$ $\iff$ $\mathbb{E}[UZ] = \mathbb{E}[XZ]$ với mọi $Z \in L^+(\mathcal{G})$.

> [!prf]
> **(1)** $(\implies)$ Với $Z \in L^\infty(\mathcal{G})$, $XZ \in L^1$. Theo Luật kỳ vọng toàn phần và Rút biến đã biết:
> $$
> \mathbb{E}[XZ] = \mathbb{E}\big[\mathbb{E}[XZ \mid \mathcal{G}]\big] = \mathbb{E}\big[Z\,\mathbb{E}[X \mid \mathcal{G}]\big] = \mathbb{E}[UZ].
> $$
> $(\impliedby)$ Chọn $Z = \mathbb{1}_G$, $G \in \mathcal{G}$: được (K2); kết hợp $U \in L^1(\mathcal{G})$ và tính duy nhất.
> 
> **(2)** Theo **Corollary (Nhất quán của các định nghĩa)**, với $X \in L^2$ thì $\mathbb{E}[X \mid \mathcal{G}]$ (định nghĩa $L^1$) trùng phép chiếu $L^2$; phần còn lại là định nghĩa và Pythagoras (1). Chiều ngược: nếu $U \in L^2(\mathcal{G})$ trực giao thì $U$ là phép chiếu theo tính duy nhất.
> 
> **(3)** Là Corollary (Đặc trưng trên $L^+$), (1) $\iff$ (3).

> [!prp] (Kỳ vọng điều kiện khi biến ngẫu nhiên độc lập với $\sigma$-đại số)
> Cho $X \in L^1(\mathcal{A})$ và $\sigma$-đại số con $\mathcal{G} \subseteq \mathcal{A}$. Nếu $\sigma(X)$ và $\mathcal{G}$ độc lập thì
> $$
> \mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X] \quad (\mathbb{P}\text{-a.s.}).
> $$
> Đặc biệt, nếu $X \in L^1(\mathcal{A})$ và $Y$ là biến ngẫu nhiên độc lập với $X$, thì $\mathbb{E}[X \mid Y] = \mathbb{E}[X]$ hầu chắc chắn.

> [!prf]
> **Cách 1 (Kiểm tra trực tiếp tiên đề (K2)):** 
> Hằng số $c := \mathbb{E}[X] \in \mathbb{R}$ là biến ngẫu nhiên $\mathcal{G}$-đo được và thuộc $L^1(\mathcal{G})$. Với mọi biến cố $G \in \mathcal{G}$, vì $\sigma(X)$ và $\mathcal{G}$ độc lập nên hai biến ngẫu nhiên $X \in L^1(\mathcal{A})$ và $\mathbb{1}_G \in L^\infty(\mathcal{A})$ độc lập. Áp dụng tính chất tích của kỳ vọng hai biến ngẫu nhiên độc lập khả tích:
> $$
> \mathbb{E}[X\mathbb{1}_G] = \mathbb{E}[X]\,\mathbb{P}(G) = \mathbb{E}\big[\mathbb{E}[X]\mathbb{1}_G\big], \quad \forall G \in \mathcal{G}.
> $$
> Theo tính duy nhất trong **Định lý Tồn tại và Duy nhất Kolmogorov trên $L^1$**, ta suy ra $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$ hầu chắc chắn.
> 
> **Cách 2 (Dùng biến thử $L^\infty(\mathcal{G})$):** 
> Với mọi biến thử bị chặn $Z \in L^\infty(\mathcal{G})$, vì $Z$ đo được đối với $\mathcal{G}$ nên $X$ và $Z$ độc lập. Do $X \in L^1$ và $Z \in L^\infty$ nên tích $XZ \in L^1$ và $\mathbb{E}[XZ] = \mathbb{E}[X]\mathbb{E}[Z] = \mathbb{E}\big[(\mathbb{E}[X])Z\big]$. Áp dụng **Định lý (Đặc trưng Kỳ vọng Điều kiện qua Biến thử)** (mục 1, $L^1$–$L^\infty$) cho ứng viên hằng số $U = \mathbb{E}[X]$, ta thu được $\mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}[X]$ hầu chắc chắn.

> [!rem] (Chiều ngược lại và khái niệm Độc lập trung bình)
> Chiều ngược lại của mệnh đề trên không đúng: điều kiện $\mathbb{E}[X \mid Y] = \mathbb{E}[X]$ a.s. (tương đương $\mathbb{E}[XZ] = \mathbb{E}[X]\mathbb{E}[Z]$ với mọi $Z \in L^\infty(\sigma(Y))$, gọi là *độc lập trung bình*) yếu hơn tính độc lập hoàn toàn giữa $X$ và $Y$.
> * *Phản ví dụ:* Cho $Y \sim \mathcal{N}(0, 1)$ và $\varepsilon$ độc lập với $Y$ thỏa $\mathbb{P}(\varepsilon = 1) = \mathbb{P}(\varepsilon = -1) = \frac{1}{2}$. Đặt $X = \varepsilon Y$. Khi đó $\mathbb{E}[X] = 0$ và theo **Rút biến đã biết**, $\mathbb{E}[X \mid Y] = Y\,\mathbb{E}[\varepsilon \mid Y] = Y\,\mathbb{E}[\varepsilon] = 0 = \mathbb{E}[X]$ a.s., nhưng $|X| = |Y|$ nên $X$ và $Y$ phụ thuộc hoàn toàn.
> 
> Để đạt được điều kiện dấu tương đương với tính độc lập, ta cần đẳng thức trên đúng đồng thời cho mọi hàm thử Borel bị chặn $f(X)$ (xem mục cấu trúc hàm bên dưới).

# Cấu trúc Không gian Hàm: Pullback, Biểu diễn Doob–Dynkin và Hàm Hồi quy

> [!lem] (Đặc trưng hóa $\sigma$-đại số sinh qua phép Kéo về)
> Cho vectơ ngẫu nhiên $\mathbf{Y} = (Y_1, \dots, Y_k): \Omega \to \mathbb{R}^k$. Khi đó
> $$
> \sigma(Y_1, \dots, Y_k) = \mathbf{Y}^*\big(\mathcal{B}(\mathbb{R}^k)\big) = \big\{\mathbf{Y}^{-1}(B) : B \in \mathcal{B}(\mathbb{R}^k)\big\}.
> $$

> [!prf]
> Đặt $\mathcal{M} = \mathbf{Y}^*(\mathcal{B}(\mathbb{R}^k))$; theo **Tính chất của Họ Kéo về**, $\mathcal{M}$ là $\sigma$-đại số.
> - ($\mathcal{M} \subseteq \sigma(Y_1, \dots, Y_k)$) Mỗi $Y_j$ là $\sigma(Y_1, \dots, Y_k)$-đo được nên $\mathbf{Y}$ đo được đối với $\sigma$-đại số này theo **Tính Đo được của Hàm Hợp qua Ánh xạ Borel** (chứng minh $\sigma(\mathcal{C}) = \mathcal{B}(\mathbb{R}^k)$ với $\mathcal{C}$ là họ ô hữu tỉ, rồi áp dụng **Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh**). Do đó $\mathbf{Y}^{-1}(B) \in \sigma(Y_1, \dots, Y_k)$ với mọi $B \in \mathcal{B}(\mathbb{R}^k)$.
> - ($\sigma(Y_1, \dots, Y_k) \subseteq \mathcal{M}$) Với $I \in \mathcal{B}(\mathbb{R})$, $Y_j^{-1}(I) = \mathbf{Y}^{-1}(\mathbb{R} \times \dots \times I \times \dots \times \mathbb{R}) \in \mathcal{M}$. Vậy mọi $Y_j$ là $\mathcal{M}$-đo được; theo tính tối tiểu của $\sigma(Y_1, \dots, Y_k)$ ta có bao hàm.

> [!thm] (Định lý Biểu diễn Doob–Dynkin)
> Cho $Y: \Omega \to \mathbb{R}$ và $\mathbf{X}: \Omega \to \mathbb{R}^d$ là các ánh xạ đo được. Khi đó $Y$ là $\sigma(\mathbf{X})$-đo được khi và chỉ khi tồn tại hàm đo được Borel $f: \mathbb{R}^d \to \mathbb{R}$ sao cho
> $$
> Y = f(\mathbf{X}).
> $$

![[doob-dykin-representation.webp]]

> [!prf]
> **Chiều $(\impliedby)$:** Với $B \in \mathcal{B}(\mathbb{R})$: $Y^{-1}(B) = \mathbf{X}^{-1}(f^{-1}(B))$ với $f^{-1}(B) \in \mathcal{B}(\mathbb{R}^d)$, nên thuộc $\mathbf{X}^*(\mathcal{B}(\mathbb{R}^d)) = \sigma(\mathbf{X})$.
> 
> **Chiều $(\implies)$** (theo 3 bước, cấu trúc Standard Machine):
> - **Tầng 1 (Hàm chỉ thị):** $Y = \mathbb{1}_A$ với $A \in \sigma(\mathbf{X})$. Theo Lemma Kéo về, $A = \mathbf{X}^{-1}(B)$ với $B \in \mathcal{B}(\mathbb{R}^d)$. Khi đó $\mathbb{1}_A = \mathbb{1}_B \circ \mathbf{X}$; chọn $f = \mathbb{1}_B$.
> - **Tầng 2 (Hàm đơn giản):** $Y = \sum_{j=1}^n \alpha_j\mathbb{1}_{A_j}$ với $A_j = \mathbf{X}^{-1}(B_j)$. Chọn $f = \sum_j \alpha_j\mathbb{1}_{B_j}$, khi đó $Y = f \circ \mathbf{X}$.
> - **Tầng 3 (Hàm đo được):** Theo **Bổ đề Xấp xỉ** áp dụng cho $Y^\pm$ tồn tại các hàm đơn giản $\sigma(\mathbf{X})$-đo được $Y_n \to Y$ tại mọi điểm. Theo Bước 2, $Y_n = f_n(\mathbf{X})$ với $f_n$ Borel. Hàm $\limsup_n f_n$ là Borel nhận giá trị trong $[-\infty, \infty]$ (**Tính Đóng Của Hàm Đo Được Dưới Các Phép Toán Giới Hạn**); tập $L = \{\mathbf{x}: \limsup_n f_n(\mathbf{x}) \in \mathbb{R}\}$ là Borel. Đặt
>   $$
>   f(\mathbf{x}) = \begin{cases}\limsup_n f_n(\mathbf{x}) & \mathbf{x} \in L,\\ 0 & \mathbf{x} \notin L.\end{cases}
>   $$
>   Hàm $f$ là Borel hữu hạn. Với mỗi $\omega$: $f_n(\mathbf{X}(\omega)) = Y_n(\omega) \to Y(\omega) \in \mathbb{R}$ nên $\limsup_n f_n(\mathbf{X}(\omega)) = Y(\omega)$ hữu hạn, tức $\mathbf{X}(\omega) \in L$ và $f(\mathbf{X}(\omega)) = Y(\omega)$.
>   (Việc đặt $f = 0$ ngoài $L$ là cần thiết vì $\limsup_n f_n$ có thể bằng $\pm\infty$ ngoài miền giá trị $\mathbf{X}(\Omega)$.)

> [!def] (Kỳ vọng điều kiện theo vectơ ngẫu nhiên)
> Cho $X \in L^1(\mathcal{A})$ và $\mathbf{Y}: \Omega \to \mathbb{R}^k$. Đặt $\mathbb{E}[X \mid \mathbf{Y}] \equiv \mathbb{E}[X \mid \sigma(\mathbf{Y})]$.

> [!thm] (Hàm Hồi quy - Doob–Dynkin cho Kỳ vọng Điều kiện)
> Cho $X \in L^1(\mathcal{A})$ và $\mathbf{Y}: \Omega \to \mathbb{R}^k$. Khi đó:
> 1. Tồn tại hàm Borel $g: \mathbb{R}^k \to \mathbb{R}$ sao cho $\mathbb{E}[X \mid \mathbf{Y}] = g(\mathbf{Y})$ a.s. Ta viết $g(\mathbf{y}) =: \mathbb{E}[X \mid \mathbf{Y} = \mathbf{y}]$ (**hàm hồi quy**).
> 2. $g \in L^1(\mathbb{R}^k, \mathcal{B}(\mathbb{R}^k), \mathbb{P}^{\mathbf{Y}})$ và $g$ được xác định duy nhất $\mathbb{P}^{\mathbf{Y}}$-a.e. bởi phương trình
> $$
> \int_B g(\mathbf{y}) \, d\mathbb{P}^{\mathbf{Y}}(\mathbf{y}) = \int_{\{\mathbf{Y} \in B\}} X \, d\mathbb{P} = \mathbb{E}\big[X\mathbb{1}_{\{\mathbf{Y} \in B\}}\big], \quad \forall B \in \mathcal{B}(\mathbb{R}^k).
> $$
> 3. (**Hàm thử Borel**) Cho $g$ Borel với $g(\mathbf{Y}) \in L^1$. Khi đó $g(\mathbf{Y}) = \mathbb{E}[X \mid \mathbf{Y}]$ a.s. $\iff$ $\mathbb{E}[Xh(\mathbf{Y})] = \mathbb{E}[g(\mathbf{Y})h(\mathbf{Y})]$ với mọi hàm Borel bị chặn $h: \mathbb{R}^k \to \mathbb{R}$ $\iff$ phương trình trong (2) đúng với mọi $B$.

> [!prf]
> **(1)** Theo (K1), $\mathbb{E}[X \mid \mathbf{Y}]$ là $\sigma(\mathbf{Y})$-đo được; theo Doob–Dynkin, nó bằng $g(\mathbf{Y})$ với $g$ Borel.
> 
> **(2)** Theo **Quy tắc kỳ vọng (LOTUS)** (phần (a)): $g(\mathbf{Y}) \in L^1(\mathbb{P}) \iff g \in L^1(\mathbb{P}^{\mathbf{Y}})$. Với $B$ Borel, $G = \{\mathbf{Y} \in B\} \in \sigma(\mathbf{Y})$; theo (K2) và LOTUS cho hàm $g\mathbb{1}_B$:
> $$
> \mathbb{E}[X\mathbb{1}_G] = \mathbb{E}[g(\mathbf{Y})\mathbb{1}_B(\mathbf{Y})] = \int_B g \, d\mathbb{P}^{\mathbf{Y}}.
> $$
> *Duy nhất:* nếu $g, \tilde{g}$ cùng thỏa thì $g(\mathbf{Y}) = \tilde{g}(\mathbf{Y})$ a.s. (tính duy nhất Kolmogorov), nên $\mathbb{P}^{\mathbf{Y}}(\{g \ne \tilde{g}\}) = \mathbb{P}(\mathbf{Y} \in \{g \ne \tilde{g}\}) = 0$.
> 
> **(3)** Hàm $h(\mathbf{Y})$ là biến thử bị chặn, $\sigma(\mathbf{Y})$-đo được; ngược lại mọi biến thử bị chặn $\sigma(\mathbf{Y})$-đo được có dạng $h(\mathbf{Y})$ (Doob–Dynkin). Vì vậy mệnh đề đầu tương đương với Định lý (Đặc trưng qua Biến thử), phần (1). Chọn $h = \mathbb{1}_B$ ta thu được phương trình ở (2) (qua LOTUS) và ngược lại, vì mọi $G \in \sigma(\mathbf{Y})$ có dạng $\{\mathbf{Y} \in B\}$ (Lemma Kéo về), đó chính là (K2).

> [!prp] (Đặc trưng Tính Độc lập qua Kỳ vọng Điều kiện và Hàm Borel bị chặn)
> Cho vectơ ngẫu nhiên $\mathbf{X}: \Omega \to \mathbb{R}^d$ và $\sigma$-đại số con $\mathcal{G} \subseteq \mathcal{A}$. Các $\sigma$-đại số $\sigma(\mathbf{X})$ và $\mathcal{G}$ độc lập khi và chỉ khi với mọi hàm Borel bị chặn $f: \mathbb{R}^d \to \mathbb{R}$:
> $$
> \mathbb{E}[f(\mathbf{X}) \mid \mathcal{G}] = \mathbb{E}[f(\mathbf{X})] \quad (\mathbb{P}\text{-a.s.}).
> $$
> Đặc biệt, hai vectơ ngẫu nhiên $\mathbf{X}$ và $\mathbf{Y}$ độc lập khi và chỉ khi $\mathbb{E}[f(\mathbf{X}) \mid \mathbf{Y}] = \mathbb{E}[f(\mathbf{X})]$ a.s. với mọi hàm Borel bị chặn $f$.

> [!prf]
> **Chiều $(\implies)$:** Giả sử $\sigma(\mathbf{X})$ và $\mathcal{G}$ độc lập. Với mọi hàm Borel bị chặn $f: \mathbb{R}^d \to \mathbb{R}$, biến ngẫu nhiên $f(\mathbf{X})$ đo được đối với $\sigma(\mathbf{X})$ (theo **Bổ đề Đặc trưng hóa $\sigma$-đại số sinh qua phép Kéo về**) và bị chặn nên thuộc $L^1(\mathcal{A})$. Vì $\sigma(f(\mathbf{X})) \subseteq \sigma(\mathbf{X})$ độc lập với $\mathcal{G}$, áp dụng trực tiếp **Kỳ vọng điều kiện khi biến ngẫu nhiên độc lập với $\sigma$-đại số**, ta được $\mathbb{E}[f(\mathbf{X}) \mid \mathcal{G}] = \mathbb{E}[f(\mathbf{X})]$ hầu chắc chắn.
> 
> **Chiều $(\impliedby)$:** Lấy tùy ý một biến cố $A \in \sigma(\mathbf{X})$ và một biến cố $G \in \mathcal{G}$. Theo **Bổ đề Đặc trưng hóa $\sigma$-đại số sinh qua phép Kéo về**, tồn tại tập Borel $B \in \mathcal{B}(\mathbb{R}^d)$ sao cho $A = \mathbf{X}^{-1}(B) = \{\mathbf{X} \in B\}$.
> Xét hàm Borel bị chặn $f := \mathbb{1}_B: \mathbb{R}^d \to \{0, 1\}$, khi đó $f(\mathbf{X}) = \mathbb{1}_A$. Áp dụng tiên đề bình quân cục bộ **(K2)** cho $G \in \mathcal{G}$ và giả thiết $\mathbb{E}[\mathbb{1}_B(\mathbf{X}) \mid \mathcal{G}] = \mathbb{E}[\mathbb{1}_B(\mathbf{X})] = \mathbb{P}(A)$ a.s.:
> $$
> \mathbb{P}(A \cap G) = \mathbb{E}\big[\mathbb{1}_A \mathbb{1}_G\big] = \mathbb{E}\Big[\mathbb{E}[\mathbb{1}_B(\mathbf{X}) \mid \mathcal{G}]\mathbb{1}_G\Big] = \mathbb{E}\big[\mathbb{P}(A)\mathbb{1}_G\big] = \mathbb{P}(A)\mathbb{P}(G).
> $$
> Vì đẳng thức đúng với mọi $A \in \sigma(\mathbf{X})$ và $G \in \mathcal{G}$, hai $\sigma$-đại số $\sigma(\mathbf{X})$ và $\mathcal{G}$ độc lập.

# Các tính chất Chuyển qua Giới hạn của Kỳ vọng Điều kiện

> [!thm] (Định lý Hội tụ Đơn điệu Có Điều kiện - Conditional MCT)
> Nếu $(X_n)_{n \ge 1}$ là dãy các biến ngẫu nhiên không âm thỏa $0 \le X_1 \le X_2 \le \dots \uparrow X$ hầu chắc chắn (với $X \in L^+(\mathcal{A})$, không yêu cầu khả tích), thì
> $$
> \lim_{n \to \infty}\mathbb{E}[X_n \mid \mathcal{G}] = \mathbb{E}[X \mid \mathcal{G}] \quad (\mathbb{P}\text{-a.s.}).
> $$

> [!prf]
> **Bước 1:** Theo tính đơn điệu trên $L^+$, $\mathbb{E}[X_n \mid \mathcal{G}] \le \mathbb{E}[X_{n+1} \mid \mathcal{G}]$ a.s. Do đó (sau khi sửa trên tập null thuộc $\mathcal{G}$) $Z := \sup_n \mathbb{E}[X_n \mid \mathcal{G}] = \lim_n \mathbb{E}[X_n \mid \mathcal{G}]$ là hàm $\mathcal{G}$-đo được nhận giá trị trong $[0, \infty]$.
> 
> **Bước 2:** Với $B \in \mathcal{G}$, dãy $\mathbb{E}[X_n \mid \mathcal{G}]\mathbb{1}_B \nearrow Z\mathbb{1}_B$. Theo MCT và Đặc trưng tích phân trên $L^+$ (với $Z = \mathbb{1}_B$):
> $$
> \mathbb{E}[Z\mathbb{1}_B] = \lim_n \mathbb{E}\big[\mathbb{E}[X_n \mid \mathcal{G}]\mathbb{1}_B\big] = \lim_n \mathbb{E}[X_n\mathbb{1}_B] = \mathbb{E}[X\mathbb{1}_B],
> $$
> bước cuối cũng là MCT ($X_n\mathbb{1}_B \nearrow X\mathbb{1}_B$).
> 
> **Bước 3:** Theo Corollary (Đặc trưng trên $L^+$) (2) $\implies$ (1), $Z = \mathbb{E}[X \mid \mathcal{G}]$ a.s.

> [!thm] (Bổ đề Fatou Có Điều kiện)
> Nếu $(X_n)_{n \ge 1}$ là dãy các biến ngẫu nhiên không âm, thì
> $$
> \mathbb{E}\Big[\liminf_{n \to \infty}X_n \,\Big|\, \mathcal{G}\Big] \le \liminf_{n \to \infty}\mathbb{E}[X_n \mid \mathcal{G}] \quad (\mathbb{P}\text{-a.s.}).
> $$

> [!prf]
> **Bước 1:** Đặt $Y_k = \inf_{n \ge k}X_n \ge 0$. Dãy $(Y_k)$ tăng và $Y_k \nearrow \liminf_n X_n$.
> 
> **Bước 2:** Với mọi $n \ge k$ ta có $Y_k \le X_n$. Theo tính đơn điệu trên $L^+$: $\mathbb{E}[Y_k \mid \mathcal{G}] \le \mathbb{E}[X_n \mid \mathcal{G}]$ a.s. với mọi $n \ge k$. Lấy infimum trên họ đếm được $n \ge k$ (hợp đếm được các tập null vẫn null):
> $$
> \mathbb{E}[Y_k \mid \mathcal{G}] \le \inf_{n \ge k}\mathbb{E}[X_n \mid \mathcal{G}] \quad \text{a.s.}
> $$
> **Bước 3:** Cho $k \to \infty$, vế trái hội tụ về $\mathbb{E}[\liminf_n X_n \mid \mathcal{G}]$ theo Conditional MCT, vế phải tăng về $\liminf_n\mathbb{E}[X_n \mid \mathcal{G}]$.

> [!thm] (Định lý Hội tụ Trội Có Điều kiện - Conditional DCT)
> Cho $X_n \xrightarrow{\text{a.s.}} X$ và tồn tại $Y \in L^1(\mathcal{A})$ với $|X_n| \le Y$ a.s. với mọi $n$. Khi đó
> 1. $\mathbb{E}[X_n \mid \mathcal{G}] \to \mathbb{E}[X \mid \mathcal{G}]$ trong $L^1$;
> 2. $\mathbb{E}[X_n \mid \mathcal{G}] \to \mathbb{E}[X \mid \mathcal{G}]$ hầu chắc chắn.

> [!prf]
> Từ $|X_n| \le Y$ và $X_n \to X$ a.s. ta có $|X| \le Y$, nên $X_n, X \in L^1$.
> 
> **(1) Hội tụ $L^1$:** Theo tuyến tính, bất đẳng thức tam giác có điều kiện và Luật kỳ vọng toàn phần:
> $$
> \mathbb{E}\big|\mathbb{E}[X_n \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}]\big| \le \mathbb{E}\big[\mathbb{E}[|X_n - X| \mid \mathcal{G}]\big] = \mathbb{E}|X_n - X| \to 0,
> $$
> với giới hạn theo **Định lý hội tụ bị trội (DCT)** (trội $2Y$).
> 
> **(2) Hội tụ a.s. – chặn dưới:** Dãy $Y + X_n \ge 0$. Theo Conditional Fatou và tuyến tính (mọi số hạng khả tích):
> $$
> \mathbb{E}[Y \mid \mathcal{G}] + \mathbb{E}[X \mid \mathcal{G}] = \mathbb{E}\Big[\liminf_n(Y + X_n) \,\Big|\, \mathcal{G}\Big] \le \mathbb{E}[Y \mid \mathcal{G}] + \liminf_n\mathbb{E}[X_n \mid \mathcal{G}].
> $$
> Vì $\mathbb{E}[Y \mid \mathcal{G}] < \infty$ a.s., ta triệt tiêu: $\mathbb{E}[X \mid \mathcal{G}] \le \liminf_n\mathbb{E}[X_n \mid \mathcal{G}]$.
> 
> **(3) Chặn trên:** Dãy $Y - X_n \ge 0$ và $\liminf_n(Y - X_n) = Y - X$. Conditional Fatou cho
> $$
> \mathbb{E}[Y \mid \mathcal{G}] - \mathbb{E}[X \mid \mathcal{G}] \le \mathbb{E}[Y \mid \mathcal{G}] - \limsup_n\mathbb{E}[X_n \mid \mathcal{G}],
> $$
> tức $\limsup_n\mathbb{E}[X_n \mid \mathcal{G}] \le \mathbb{E}[X \mid \mathcal{G}]$.
> 
> **(4) Kẹp:** $\mathbb{E}[X \mid \mathcal{G}] \le \liminf \le \limsup \le \mathbb{E}[X \mid \mathcal{G}]$ a.s., suy ra giới hạn tồn tại và bằng $\mathbb{E}[X \mid \mathcal{G}]$.

# Khả tích Đều và Định lý Vitali

> [!def] (Họ Khả tích Đều - Uniform Integrability)
> Họ $\{X_\alpha, \alpha \in A\}$ các biến ngẫu nhiên trên $(\Omega, \mathcal{A}, \mathbb{P})$ được gọi là **khả tích đều (UI)** nếu
> $$
> \lim_{M \to \infty}\sup_{\alpha \in A}\mathbb{E}\Big[|X_\alpha|\mathbb{1}_{\{|X_\alpha| \ge M\}}\Big] = 0.
> $$
> Khả tích đều kiểm soát phần đuôi vô cực, ngăn khối lượng xác suất "thoát ra vô tận", và cho phép nâng hội tụ a.s. (hoặc theo xác suất) thành hội tụ $L^1$.

> [!obs] (Phản ví dụ: Sự Thoát Khối lượng ra Vô cùng)
> Xét $\mathbb{P}(X_n = 0) = 1 - \frac{1}{n}$, $\mathbb{P}(X_n = n) = \frac{1}{n}$. Khi đó $X_n \to 0$ theo xác suất, $\mathbb{E}[X_n] = 1$ với mọi $n$, nên dãy bị chặn trong $L^1$. Tuy nhiên với $M > 0$ cố định và $n \ge M$:
> $$
> \mathbb{E}\Big[|X_n|\mathbb{1}_{\{|X_n| \ge M\}}\Big] = n \cdot \mathbb{P}(X_n = n) = 1,
> $$
> nên giới hạn của supremum bằng $1 \ne 0$: dãy **không** khả tích đều, và $\mathbb{E}[X_n] = 1 \not\to 0$.

> [!prp] (Điều kiện đủ: Bị chặn Moment Bậc hai)
> Nếu $\sup_n\mathbb{E}[|X_n|^2] \le K < \infty$ thì $\{X_n\}$ khả tích đều.

> [!prf]
> Trên $\{|X_n| \ge M\}$ ta có $1 \le |X_n|/M$. Do đó
> $$
> \mathbb{E}\Big[|X_n|\mathbb{1}_{\{|X_n| \ge M\}}\Big] \le \mathbb{E}\Big[\frac{|X_n|^2}{M}\mathbb{1}_{\{|X_n| \ge M\}}\Big] \le \frac{K}{M} \xrightarrow{M \to \infty} 0,
> $$
> đồng đều theo $n$.

> [!lem] (Hội tụ theo xác suất suy ra dãy con hội tụ a.s.)
> Nếu $X_n \xrightarrow{\mathbb{P}} X$ thì tồn tại dãy con $X_{n_k} \xrightarrow{\text{a.s.}} X$.

> [!prf]
> Chọn $n_1 < n_2 < \dots$ sao cho $\mathbb{P}(A_k) < 2^{-k}$ với $A_k = \{|X_{n_k} - X| > 2^{-k}\}$. Vì $\sum_k\mathbb{P}(A_k) < \infty$, theo **Bổ đề Borel–Cantelli thứ nhất**, $\mathbb{P}(\limsup A_k) = 0$. Ngoài tập đó, $|X_{n_k} - X| \le 2^{-k}$ với mọi $k$ đủ lớn, tức $X_{n_k} \to X$. Đây cũng là nội dung **Định lý Riesz: Trích dãy con hội tụ hầu khắp nơi**.

> [!thm] (Hội tụ Hầu chắc chắn kết hợp Khả tích Đều suy ra Hội tụ $L^1$)
> Nếu $\{X_n\}_{n \ge 1}$ khả tích đều và $X_n \xrightarrow{\text{a.s.}} X$ thì $X \in L^1$ và $\mathbb{E}|X_n - X| \to 0$; hệ quả là $\mathbb{E}[X_n] \to \mathbb{E}[X]$.

> [!prf]
> **Bước 1 ($X \in L^1$):** Chọn $M_0$ với $\sup_n\mathbb{E}[|X_n|\mathbb{1}_{\{|X_n| \ge M_0\}}] \le 1$. Khi đó $\mathbb{E}|X_n| \le M_0 + 1$ với mọi $n$. Theo **Bổ đề Fatou**, $\mathbb{E}|X| \le \liminf_n\mathbb{E}|X_n| \le M_0 + 1$.
> 
> **Bước 2 (Bất đẳng thức đại số):** Với mọi $x, y \in \mathbb{R}$, $M > 0$:
> $$
> |x - y| \le |x - y|\mathbb{1}_{\{|x - y| \le 2M\}} + 2|x|\mathbb{1}_{\{|x| \ge M\}} + 2|y|\mathbb{1}_{\{|y| \ge M\}}.
> $$
> Thật vậy, nếu $|x - y| > 2M$ thì $\max(|x|, |y|) > M$; chẳng hạn nếu $|x| \ge |y|$ thì $|x| \ge M$ và $|x - y| \le 2|x|$, tương tự với $|y| \ge |x|$.
> 
> **Bước 3:** Cố định $\varepsilon > 0$. Vì $X \in L^1$, $\mathbb{E}[|X|\mathbb{1}_{\{|X| \ge M\}}] \to 0$ khi $M \to \infty$ (DCT, trội $|X|$). Chọn $M$ đủ lớn để $\sup_n\mathbb{E}[|X_n|\mathbb{1}_{\{|X_n| \ge M\}}] \le \varepsilon$ và $\mathbb{E}[|X|\mathbb{1}_{\{|X| \ge M\}}] \le \varepsilon$. Thay $x = X_n$, $y = X$ và lấy kỳ vọng:
> $$
> \mathbb{E}|X_n - X| \le \mathbb{E}\Big[|X_n - X|\mathbb{1}_{\{|X_n - X| \le 2M\}}\Big] + 4\varepsilon.
> $$
> Số hạng đầu bị chặn bởi $2M$ và $\to 0$ a.s., nên $\to 0$ theo DCT. Do đó $\limsup_n\mathbb{E}|X_n - X| \le 4\varepsilon$ với $\varepsilon$ tùy ý. Cuối cùng $|\mathbb{E}X_n - \mathbb{E}X| \le \mathbb{E}|X_n - X|$.

> [!thm] (Định lý Vitali)
> Nếu $\{X_n\}$ khả tích đều và $X_n \xrightarrow{\mathbb{P}} X$ thì $X \in L^1$ và $\mathbb{E}|X_n - X| \to 0$.

> [!prf]
> Theo Lemma dãy con, mọi dãy con của $(X_n)$ có dãy con con hội tụ a.s. về $X$; dãy con con này vẫn khả tích đều nên (Định lý ngay trên) $X \in L^1$ và $\mathbb{E}|X_{n_{k_\ell}} - X| \to 0$.
> 
> Giả sử toàn dãy không hội tụ: tồn tại $\varepsilon_0 > 0$ và dãy con $(m_j)$ với $\mathbb{E}|X_{m_j} - X| \ge \varepsilon_0$ với mọi $j$. Nhưng $(X_{m_j}) \xrightarrow{\mathbb{P}} X$ nên có dãy con con hội tụ $L^1$ về $X$, mâu thuẫn.

# Bất đẳng thức Jensen và Họ Kỳ vọng Điều kiện luôn Khả tích Đều

> [!thm] (Bất đẳng thức Jensen Có điều kiện)
> Cho $X \in L^1(\mathcal{A})$ và $\varphi: \mathbb{R} \to \mathbb{R}$ là hàm lồi sao cho $\varphi(X) \in L^1(\mathcal{A})$. Khi đó:
> $$
> \varphi\big(\mathbb{E}[X \mid \mathcal{G}]\big) \le \mathbb{E}\big[\varphi(X) \mid \mathcal{G}\big] \quad (\mathbb{P}\text{-a.s.}).
> $$

> [!prf]
> Hàm lồi hữu hạn $\varphi: \mathbb{R} \to \mathbb{R}$ luôn có đạo hàm phải $\varphi'_+(t) \in \mathbb{R}$ hữu hạn tại mọi điểm $t \in \mathbb{R}$ và thỏa mãn bất đẳng thức tuyến tính hỗ trợ (subgradient):
> $$
> \varphi(x) \ge \varphi(t) + \varphi'_+(t)(x - t), \quad \forall x, t \in \mathbb{R}.
> $$
> Chọn đại diện hữu hạn cho $Y := \mathbb{E}[X \mid \mathcal{G}] \in L^1(\mathcal{G})$ và thay $x = X(\omega)$, $t = Y(\omega)$, ta thu được tại mọi điểm mẫu:
> $$
> \varphi(X) \ge \varphi(Y) + \varphi'_+(Y)(X - Y).
> $$
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** Với mỗi $n \in \mathbb{N}^*$ đặt $A_n := \{|Y| \le n\} \in \mathcal{G}$; $A_n \nearrow$ và $\mathbb{P}\big(\bigcup_n A_n\big) = 1$ vì $Y$ hữu hạn hầu chắc chắn. Vì $\varphi$ liên tục và $\varphi'_+$ đơn điệu không giảm, trên $[-n, n]$ cả hai bị chặn:
> $$
> \sup_{|t| \le n} |\varphi(t)| \le M_n < \infty, \qquad \sup_{|t| \le n} |\varphi'_+(t)| \le \max\big(|\varphi'_+(-n)|, |\varphi'_+(n)|\big) =: K_n < \infty.
> $$
> Do đó $\varphi(Y)\mathbb{1}_{A_n}$ và $\varphi'_+(Y)\mathbb{1}_{A_n}$ thuộc $L^\infty(\mathcal{G})$.
> 
> **Bước 2 (Xử lý từng tầng).** Nhân hai vế của bất đẳng thức hỗ trợ với $\mathbb{1}_{A_n}$:
> $$
> \varphi(X)\mathbb{1}_{A_n} \ge \varphi(Y)\mathbb{1}_{A_n} + \big(\varphi'_+(Y)\mathbb{1}_{A_n}\big)(X - Y).
> $$
> Vế trái thuộc $L^1(\mathcal{A})$, số hạng đầu vế phải thuộc $L^\infty(\mathcal{G})$, số hạng thứ hai là tích của biến bị chặn với $X - Y \in L^1(\mathcal{A})$ nên thuộc $L^1(\mathcal{A})$. Lấy kỳ vọng điều kiện theo $\mathcal{G}$, áp dụng tính đơn điệu, tuyến tính và **Rút biến đã biết**:
> $$
> \mathbb{E}[\varphi(X) \mid \mathcal{G}]\mathbb{1}_{A_n} \ge \varphi(Y)\mathbb{1}_{A_n} + \big(\varphi'_+(Y)\mathbb{1}_{A_n}\big)\big(\mathbb{E}[X \mid \mathcal{G}] - Y\big) = \varphi(Y)\mathbb{1}_{A_n} \quad (\mathbb{P}\text{-a.s.}),
> $$
> bởi vì $\mathbb{E}[X \mid \mathcal{G}] = Y$ hầu chắc chắn.
> 
> **Bước 3 (Hợp nhất).** Đặt $F = \{\mathbb{E}[\varphi(X) \mid \mathcal{G}] < \varphi(Y)\}$. Bước 2 cho $\mathbb{P}(F \cap A_n) = 0$ với mọi $n$. Vì $F \subseteq \bigcup_n (F \cap A_n) \cup \big(\bigcup_n A_n\big)^c$ là hợp đếm được các tập có độ đo không, theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), $\mathbb{P}(F) = 0$. Vậy
> $$
> \varphi\big(\mathbb{E}[X \mid \mathcal{G}]\big) \le \mathbb{E}\big[\varphi(X) \mid \mathcal{G}\big] \quad (\mathbb{P}\text{-a.s.}).
> $$

> [!cor] (Bất đẳng thức bình phương có điều kiện)
> Nếu $X \in L^2(\mathcal{A})$ thì $\big(\mathbb{E}[X \mid \mathcal{G}]\big)^2 \le \mathbb{E}[X^2 \mid \mathcal{G}]$ hầu chắc chắn.

> [!prf]
> **Cách 1 (Từ Jensen có điều kiện):** Hàm $\varphi(x) = x^2$ lồi trên $\mathbb{R}$ và $X \in L^2(\mathcal{A}) \subseteq L^1(\mathcal{A})$ nên $\varphi(X) = X^2 \in L^1(\mathcal{A})$. Áp dụng trực tiếp **Bất đẳng thức Jensen Có điều kiện** cho $\varphi(x) = x^2$.
> 
> **Cách 2 (Trực tiếp bằng Phương pháp Phân Tầng):** Đặt $\hat{X} := \mathbb{E}[X \mid \mathcal{G}] \in L^1(\mathcal{G})$.
> 
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** $A_n := \{|\hat{X}| \le n\} \in \mathcal{G}$, $\mathbb{P}\big(\bigcup_n A_n\big) = 1$, và $\hat{X}_n := \hat{X}\mathbb{1}_{A_n} \in L^\infty(\mathcal{G})$.
> 
> **Bước 2 (Xử lý từng tầng).** Xét $(X - \hat{X}_n)^2 \ge 0$, khai triển và lấy kỳ vọng điều kiện với tính chất **Rút biến đã biết**:
> $$
> 0 \le \mathbb{E}\big[(X - \hat{X}_n)^2 \mid \mathcal{G}\big] = \mathbb{E}[X^2 \mid \mathcal{G}] - 2\hat{X}_n\mathbb{E}[X \mid \mathcal{G}] + \hat{X}_n^2 = \mathbb{E}[X^2 \mid \mathcal{G}] - \hat{X}^2\mathbb{1}_{A_n} \quad (\mathbb{P}\text{-a.s.}).
> $$
> 
> **Bước 3 (Hợp nhất).** Đặt $F = \{\hat{X}^2 > \mathbb{E}[X^2 \mid \mathcal{G}]\}$. Bước 2 cho $\mathbb{P}(F \cap A_n) = 0$ với mọi $n$. Vì $F \subseteq \bigcup_n (F \cap A_n) \cup \big(\bigcup_n A_n\big)^c$ là hợp đếm được các tập có độ đo không, theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), $\mathbb{P}(F) = 0$, tức $\hat{X}^2 \le \mathbb{E}[X^2 \mid \mathcal{G}]$ hầu chắc chắn.

> [!thm] (Bất đẳng thức Cauchy–Schwarz có điều kiện)
> Cho $X, Y \in L^2(\mathcal{A})$. Khi đó:
> $$\big(\mathbb{E}[XY \mid \mathcal{G}]\big)^2 \le \mathbb{E}[X^2 \mid \mathcal{G}] \; \mathbb{E}[Y^2 \mid \mathcal{G}] \quad (\mathbb{P}\text{-a.s.}).$$

> [!prf]
> Theo bất đẳng thức Cauchy–Schwarz cổ điển trên $L^2(\mathcal{A})$, ta có $XY \in L^1(\mathcal{A})$, nên ba kỳ vọng điều kiện sau đều tồn tại hữu hạn và thuộc $L^1(\mathcal{G})$:
> $$a := \mathbb{E}[X^2 \mid \mathcal{G}], \qquad b := \mathbb{E}[XY \mid \mathcal{G}], \qquad c := \mathbb{E}[Y^2 \mid \mathcal{G}].$$
> Theo tính bảo toàn dấu của kỳ vọng điều kiện trên $L^1$, ta có $a \ge 0$ và $c \ge 0$ hầu chắc chắn.
> 
> **Bước 1 (Phân tầng, chặt cụt miền xác định).** $A_n := \{a \le n,\; |b| \le n,\; c \le n\} \in \mathcal{G}$, $\mathbb{P}\big(\bigcup_n A_n\big) = 1$. Đặt $\tilde{a}_n := a\mathbb{1}_{A_n}$, $\tilde{b}_n := b\mathbb{1}_{A_n}$, $\tilde{c}_n := c\mathbb{1}_{A_n} \in L^\infty(\mathcal{G})$.
> 
> **Bước 2 (Xử lý từng tầng).** Xét $W_n := (\tilde{c}_n X - \tilde{b}_n Y)^2 = \tilde{c}_n^2 X^2 - 2\tilde{b}_n\tilde{c}_n XY + \tilde{b}_n^2 Y^2 \ge 0$; mọi số hạng thuộc $L^1(\mathcal{A})$. Áp dụng tính tuyến tính, tính đơn điệu và tính chất **Rút biến đã biết**:
> $$
> 0 \le \mathbb{E}[W_n \mid \mathcal{G}] = \tilde{c}_n^2 a - 2\tilde{b}_n\tilde{c}_n b + \tilde{b}_n^2 c = c(ac - b^2)\mathbb{1}_{A_n} \quad (\mathbb{P}\text{-a.s.}).
> $$
> 
> **Bước 3 (Hợp nhất).** Đặt $F = \{c(ac - b^2) < 0\}$. Bước 2 cho $\mathbb{P}(F \cap A_n) = 0$ với mọi $n$. Vì $F \subseteq \bigcup_n (F \cap A_n) \cup \big(\bigcup_n A_n\big)^c$ là hợp đếm được các tập có độ đo không, theo **Tính chất cơ bản của các tập có độ đo không** (mục 2), $\mathbb{P}(F) = 0$, tức $c(ac - b^2) \ge 0$ hầu chắc chắn.
> 
> **Bước 4 (Xử lý trường hợp suy biến $c = 0$).**
> * *Trên biến cố $\{c > 0\}$:* Chia hai vế cho $c > 0$, ta được $b^2 \le ac$.
> * *Trên biến cố $C_0 := \{c = 0\} \in \mathcal{G}$:* tiên đề **(K2)** cho $\mathbb{E}[Y^2 \mathbb{1}_{C_0}] = \mathbb{E}[c \mathbb{1}_{C_0}] = 0$, suy ra $Y\mathbb{1}_{C_0} = 0$ hầu chắc chắn. Do đó $b\mathbb{1}_{C_0} = \mathbb{E}[X(Y\mathbb{1}_{C_0}) \mid \mathcal{G}] = 0$, kéo theo $b^2 = 0 = ac$ trên $C_0$.
> 
> Kết hợp hai trường hợp, $b^2 \le ac$ hầu chắc chắn.

> [!obs] (Tính co và Tính bất biến không gian $L^p$ của Kỳ vọng Điều kiện)
> Về mặt giải tích hàm, toán tử kỳ vọng điều kiện $\mathbb{E}[\cdot \mid \mathcal{G}]$ là một **toán tử tuyến tính co (contraction)** với chuẩn toán tử bằng $1$ trên mọi không gian $L^p$ ($1 \le p < \infty$): nó ánh xạ $L^p(\mathcal{A})$ vào không gian con đóng $L^p(\mathcal{G})$ và luôn làm giảm (hoặc giữ nguyên) chuẩn, phản ánh nguyên lý *"lấy trung bình theo thông tin $\mathcal{G}$ làm triệt tiêu bớt dao động"*.
>
> Sự nhất quán trong các kết quả xây dựng được thể hiện:
>
> 1. **Tính co trên $L^2$ từ Góc nhìn Hình học:**
>    Ở bước khởi đầu, $\hat{X} = \mathbb{E}[X \mid \mathcal{G}]$ được định nghĩa là phép chiếu trực giao xuống $L^2(\mathcal{G})$. Từ đẳng thức Pythagore của **Pythagoras, Bình phương tối thiểu và Tính co**:
>    $$\mathbb{E}[X^2] = \mathbb{E}[\hat{X}^2] + \mathbb{E}\big[(X - \hat{X})^2\big] \implies \|\mathbb{E}[X \mid \mathcal{G}]\|_2 \le \|X\|_2.$$
>    Phần dư trực giao $X - \hat{X}$ hấp thụ toàn bộ phần phương sai không giải thích được bởi $\mathcal{G}$.
>
> 2. **Tính co trên $L^1$ từ Góc nhìn Giải tích:**
>    Khi mở rộng lên toàn bộ $L^1(\mathcal{A})$ qua hệ tiên đề Kolmogorov, **Các Tính chất Cốt lõi của Kỳ vọng Điều kiện** (mục 3) kết hợp bất đẳng thức tam giác có điều kiện $|\mathbb{E}[X \mid \mathcal{G}]| \le \mathbb{E}[|X| \mid \mathcal{G}]$ với **Luật kỳ vọng toàn phần** cho ta tính bất biến $L^1(\mathcal{A}) \to L^1(\mathcal{G})$ và tính co:
>    $$\|\mathbb{E}[X \mid \mathcal{G}]\|_1 = \mathbb{E}\big|\mathbb{E}[X \mid \mathcal{G}]\big| \le \mathbb{E}\big[\mathbb{E}[|X| \mid \mathcal{G}]\big] = \mathbb{E}|X| = \|X\|_1.$$
>
> 3. **Mở rộng tổng quát lên $L^p$ ($1 \le p < \infty$):**
>    Từ định nghĩa tổng quát trên $L^1$, ta có thể chứng minh ngược lại tính bất biến và tính co trên $L^2$ (cũng như mọi $L^p$ với $1 \le p < \infty$) mà không cần quay lại hình học Hilbert. Cụ thể:
>    * Với $p = 2$: Lấy kỳ vọng toàn phần hai vế của **Bất đẳng thức bình phương có điều kiện** ($\hat{X}^2 \le \mathbb{E}[X^2 \mid \mathcal{G}]$) cho ta $\mathbb{E}[\hat{X}^2] \le \mathbb{E}[X^2] < \infty$, tái khẳng định trực tiếp rằng $X \in L^2(\mathcal{A}) \implies \mathbb{E}[X \mid \mathcal{G}] \in L^2(\mathcal{G})$ và $\|\mathbb{E}[X \mid \mathcal{G}]\|_2 \le \|X\|_2$.
>    * Với $p \ge 1$ bất kỳ: Nếu $X \in L^p(\mathcal{A})$, áp dụng **Bất đẳng thức Jensen Có điều kiện** cho hàm lồi $\varphi(t) = |t|^p$ ta được $\big|\mathbb{E}[X \mid \mathcal{G}]\big|^p \le \mathbb{E}\big[|X|^p \mid \mathcal{G}\big]$ a.s. Lấy kỳ vọng toàn phần hai vế thu được:
>      $$\mathbb{E}\Big[\big|\mathbb{E}[X \mid \mathcal{G}]\big|^p\Big] \le \mathbb{E}\big[|X|^p\big] < \infty \implies \|\mathbb{E}[X \mid \mathcal{G}]\|_p \le \|X\|_p.$$

> [!thm] (Họ Kỳ vọng Điều kiện luôn Khả tích Đều)
> Cố định $X \in L^1(\mathcal{A})$. Họ
> $$
> \mathcal{C} = \big\{\mathbb{E}[X \mid \mathcal{G}] : \mathcal{G} \text{ là $\sigma$-đại số con của } \mathcal{A}\big\}
> $$
> là họ khả tích đều.

> [!prf]
> Với $\mathcal{G} \subseteq \mathcal{A}$ tùy ý, đặt $Y = \mathbb{E}[X \mid \mathcal{G}] \in L^1(\mathcal{G})$ và $A_M = \{|Y| \ge M\} \in \mathcal{G}$.
> 
> **Áp dụng Bất đẳng thức Jensen và Tiên đề (K2):** vì hàm trị tuyệt đối lồi, $|Y| \le \mathbb{E}[|X| \mid \mathcal{G}]$ a.s. Nhân hai vế với $\mathbb{1}_{A_M}$ ($A_M \in \mathcal{G}$) và dùng **(K2)**:
> $$
> \mathbb{E}\big[|Y|\mathbb{1}_{A_M}\big] \le \mathbb{E}\big[\mathbb{E}[|X| \mid \mathcal{G}]\mathbb{1}_{A_M}\big] = \mathbb{E}\big[|X|\mathbb{1}_{A_M}\big].
> $$
> **Khống chế xác suất tập mức qua Bất đẳng thức Markov:** với tính co $L^1$, ta thu được chặn trên **độc lập với $\mathcal{G}$**:
> $$
> \mathbb{P}(A_M) \le \frac{\mathbb{E}|Y|}{M} \le \frac{\mathbb{E}|X|}{M}.
> $$
> Cố định $\varepsilon > 0$.
> 
> **Bước 1 (Phân tầng, cắt lớp đối xứng).** Tách $|X| = |X|\mathbb{1}_{\{|X| < K\}} + |X|\mathbb{1}_{\{|X| \ge K\}}$ theo ngưỡng $K > 0$. Vì $|X|\mathbb{1}_{\{|X| \ge K\}} \xrightarrow{\text{a.s.}} 0$ khi $K \to \infty$ và bị trội bởi $|X| \in L^1(\mathbb{P})$, theo **Định lý hội tụ bị trội (DCT)** $\lim_{K \to \infty} \mathbb{E}\big[|X|\mathbb{1}_{\{|X| \ge K\}}\big] = 0$. Chọn $K > 0$ đủ lớn sao cho $\mathbb{E}\big[|X|\mathbb{1}_{\{|X| \ge K\}}\big] < \frac{\varepsilon}{2}$ và đặt $\delta = \frac{\varepsilon}{2K}$.
> 
> **Bước 2 (Xử lý từng tầng).** Với mọi $A \in \mathcal{A}$ có $\mathbb{P}(A) < \delta$, phần bị cắt bị chặn bởi $K$:
> $$
> \mathbb{E}\big[|X|\mathbb{1}_A\big] \le \mathbb{E}\big[|X|\mathbb{1}_{\{|X| \ge K\}}\big] + K\,\mathbb{P}(A) < \frac{\varepsilon}{2} + K \cdot \frac{\varepsilon}{2K} = \varepsilon.
> $$
> 
> **Bước 3 (Hợp nhất đồng đều theo $\mathcal{G}$).** Chọn $M_0 > 0$ sao cho $\frac{\mathbb{E}|X|}{M_0} < \delta$. Với mọi $M \ge M_0$ và **mọi** $\mathcal{G}$, $\mathbb{P}(A_M) \le \frac{\mathbb{E}|X|}{M} < \delta$, nên Bước 2 cho $A = A_M$ kết hợp với bước dùng (K2) ở trên:
> $$
> \mathbb{E}\big[|\mathbb{E}[X \mid \mathcal{G}]|\mathbb{1}_{\{|\mathbb{E}[X \mid \mathcal{G}]| \ge M\}}\big] = \mathbb{E}\big[|Y|\mathbb{1}_{A_M}\big] \le \mathbb{E}\big[|X|\mathbb{1}_{A_M}\big] < \varepsilon, \quad \forall M \ge M_0.
> $$
> Vì $M_0$ chỉ phụ thuộc $X$ và $\varepsilon$, lấy supremum theo mọi $\sigma$-đại số con $\mathcal{G}$ vẫn $\le \varepsilon$ với mọi $M \ge M_0$. Do $\varepsilon > 0$ tùy ý, giới hạn khi $M \to \infty$ bằng $0$, khẳng định họ là khả tích đều.

# Tích phân từng phần, Bổ đề Thay thế và Mật độ Điều kiện

> [!cor] (Định lý Fubini cho Độ đo Tích)
> Cho các không gian đo $\sigma$-hữu hạn $(E, \mathcal{E}, \mu)$, $(F, \mathcal{F}, \nu)$ và $f \in L^1(E \times F, \mathcal{E} \otimes \mathcal{F}, \mu \otimes \nu)$. Khi đó với $\mu$-hầu hết $x$ thì $f(x, \cdot) \in L^1(\nu)$, hàm $x \mapsto \int_F f(x, y) \, d\nu(y)$ (đặt bằng $0$ tại tập null còn lại) là $\mathcal{E}$-đo được và khả tích, và
> $$
> \int_{E \times F}f \, d(\mu \otimes \nu) = \int_E\left(\int_F f(x, y) \, d\nu(y)\right)d\mu(x),
> $$
> cùng đẳng thức với thứ tự tích phân ngược lại.

> [!prf]
> Áp dụng **Định Lý Tonelli** cho $f^\pm \ge 0$: $x \mapsto I^\pm(x) := \int_F f^\pm(x, y) \, d\nu(y)$ là $\mathcal{E}$-đo được và $\int_E I^\pm \, d\mu = \int_{E \times F}f^\pm \, d(\mu \otimes \nu) < \infty$. Do đó $I^\pm(x) < \infty$ với $\mu$-hầu hết $x$ (**Tính chất cơ bản của các tập có độ đo không**), tức $f(x, \cdot) \in L^1(\nu)$ và $\int_F f(x, y) \, d\nu(y) = I^+(x) - I^-(x)$. Lấy tích phân theo $\mu$ và trừ:
> $$
> \int_E(I^+ - I^-) \, d\mu = \int_{E \times F}f^+ \, d(\mu \otimes \nu) - \int_{E \times F}f^- \, d(\mu \otimes \nu) = \int_{E \times F}f \, d(\mu \otimes \nu).
> $$
> Thứ tự ngược lại hoàn toàn tương tự.

> [!prp] (Tích phân Từng phần trên Không gian Tích)
> Cho không gian xác suất tích $(\Omega_1 \times \Omega_2, \mathcal{A}_1 \otimes \mathcal{A}_2, \mathbb{P}_1 \otimes \mathbb{P}_2)$ và $\mathcal{G} = \{A \times \Omega_2 : A \in \mathcal{A}_1\}$ (chỉ chứa thông tin tọa độ thứ nhất; $\mathcal{G}$ là $\sigma$-đại số vì là kéo về của $\mathcal{A}_1$ qua phép chiếu $\pi_1$, theo **Tính chất của Họ Kéo về**). Với $X \in L^1$:
> $$
> \mathbb{E}[X \mid \mathcal{G}](\omega_1, \omega_2) = \int_{\Omega_2}X(\omega_1, \omega_2') \, d\mathbb{P}_2(\omega_2') \quad (\text{a.s.}).
> $$

> [!prf]
> Đặt $Z(\omega_1, \omega_2) = \int_{\Omega_2}X(\omega_1, \omega_2') \, d\mathbb{P}_2(\omega_2')$ (bằng $0$ tại tập null mà tích phân không hữu hạn). Theo Fubini, $Z$ chỉ phụ thuộc $\omega_1$, là $\mathcal{A}_1$-đo được và $Z \in L^1$; do đó $Z$ là $\mathcal{G}$-đo được (K1). Với $G = A \times \Omega_2$, áp dụng Fubini:
> $$
> \int_GZ \, d\mathbb{P} = \int_AZ(\omega_1) \, d\mathbb{P}_1(\omega_1) = \int_A\Big(\int_{\Omega_2}X(\omega_1, \omega_2') \, d\mathbb{P}_2\Big)d\mathbb{P}_1 = \int_{A \times \Omega_2}X \, d(\mathbb{P}_1 \otimes \mathbb{P}_2).
> $$
> Đó là (K2); theo tính duy nhất Kolmogorov, $Z = \mathbb{E}[X \mid \mathcal{G}]$ a.s.

> [!rem] (Ý nghĩa hình học)
> Với $X \in L^2$, phép tích phân tiêu biến $\omega_2$ chính là phép chiếu trực giao lên không gian con các hàm chỉ phụ thuộc $\omega_1$: nó thay $X(\omega_1, \cdot)$ bằng trung bình theo $\omega_2$.

> [!lem] (Luật của cặp độc lập là Độ đo Tích)
> Nếu $T: (\Omega, \mathcal{A}) \to (E, \mathcal{E})$ và $Y: (\Omega, \mathcal{A}) \to (F, \mathcal{F})$ độc lập thì $(T, Y)$ là $\mathcal{A}/\mathcal{E} \otimes \mathcal{F}$-đo được và $\mathbb{P}^{(T, Y)} = \mathbb{P}^T \otimes \mathbb{P}^Y$.

> [!prf]
> Tạo ảnh của hình chữ nhật $A \times B$ qua $(T, Y)$ là $\{T \in A\} \cap \{Y \in B\} \in \mathcal{A}$, và $\mathcal{E} \times \mathcal{F}$ sinh $\mathcal{E} \otimes \mathcal{F}$, nên $(T, Y)$ đo được theo **Tiêu chuẩn Kiểm tra Tính Đo được qua họ sinh**. Hai độ đo xác suất $\mathbb{P}^{(T, Y)}$ và $\mathbb{P}^T \otimes \mathbb{P}^Y$ trùng nhau trên $\pi$-hệ các hình chữ nhật (**Họ hình chữ nhật là một $\pi$-hệ**):
> $$
> \mathbb{P}^{(T, Y)}(A \times B) = \mathbb{P}(T \in A)\mathbb{P}(Y \in B) = (\mathbb{P}^T \otimes \mathbb{P}^Y)(A \times B),
> $$
> nên theo **Định Lý Về Tính Duy Nhất Của Độ Đo Mở Rộng Từ $\pi$-Hệ** (trường hợp hữu hạn) chúng bằng nhau.

> [!thm] (Bổ đề Thay thế / Công thức Cắt lớp cho Biến Độc lập - Independent Slicing)
> Cho $X: (\Omega, \mathcal{A}) \to (E, \mathcal{E})$ là $\mathcal{G}$-đo được ("đã biết") và $Y: (\Omega, \mathcal{A}) \to (F, \mathcal{F})$ độc lập với $\mathcal{G}$ (tức $\sigma(Y)$ và $\mathcal{G}$ độc lập). Với mọi $f$ là $\mathcal{E} \otimes \mathcal{F}$-đo được thỏa $f(X, Y) \in L^1$ (hoặc $f \ge 0$):
> $$
> \mathbb{E}[f(X, Y) \mid \mathcal{G}] = g(X) \quad (\mathbb{P}\text{-a.s.}), \qquad g(x) := \int_Ff(x, y) \, d\mathbb{P}^Y(y) = \mathbb{E}[f(x, Y)].
> $$

> [!prf]
> **Bước 1 ($g$ Borel và $g(X)$ khả tích):** Vì $\sigma(X) \subseteq \mathcal{G}$ nên $X \perp Y$. Theo Lemma, $\mathbb{P}^{(X, Y)} = \mathbb{P}^X \otimes \mathbb{P}^Y$. Theo **Quy tắc kỳ vọng (LOTUS)**, $f \in L^1(\mathbb{P}^X \otimes \mathbb{P}^Y)$; theo Fubini, $g$ (đặt $0$ tại tập null) là $\mathcal{E}$-đo được và $\int_E|g| \, d\mathbb{P}^X \le \mathbb{E}|f(X, Y)|$. Do đó $g(X) \in L^1(\mathcal{G})$ (K1).
> 
> **Bước 2 (Kiểm tra (K2)):** Cố định $G \in \mathcal{G}$ và đặt $T = (X, \mathbb{1}_G): \Omega \to E \times \{0, 1\}$. Cặp $T$ là $\mathcal{G}$-đo được, nên $T \perp Y$ và $\mathbb{P}^{(T, Y)} = \mathbb{P}^T \otimes \mathbb{P}^Y$. Với $H((x, u), y) = u\,f(x, y)$ ta có $f(X, Y)\mathbb{1}_G = H(T, Y) \in L^1$. Theo LOTUS rồi Fubini:
> $$
> \mathbb{E}[f(X, Y)\mathbb{1}_G] = \int\Big(\int_F u\,f(x, y) \, d\mathbb{P}^Y(y)\Big)d\mathbb{P}^T(x, u) = \int u\,g(x) \, d\mathbb{P}^T(x, u) = \mathbb{E}[g(X)\mathbb{1}_G].
> $$
> **Bước 3:** Theo tính duy nhất Kolmogorov (hoặc Tính duy nhất trên $L^+$ khi $f \ge 0$, dùng Tonelli thay Fubini), $\mathbb{E}[f(X, Y) \mid \mathcal{G}] = g(X)$ a.s.

> [!rem] (Ý nghĩa của Bổ đề Thay thế)
> Khi điều kiện hóa theo $\mathcal{G}$, ta xem $X$ là tham số cố định $x$, lấy kỳ vọng theo phân phối của biến độc lập $Y$, rồi thay $X$ trở lại. Trường hợp $\mathcal{G} = \sigma(X)$ cho $\mathbb{E}[f(X, Y) \mid X = x] = \mathbb{E}[f(x, Y)]$. Với $\mathcal{G} = \mathcal{F}_{n-1}$ tổng quát, đây là công cụ chuẩn để tính xác suất chuyển của quá trình tổng độc lập (xem Ứng dụng bên dưới).

> [!def] (Hàm Mật độ Xác suất Có điều kiện)
> Cho $(X, Y): \Omega \to \mathbb{R} \times \mathbb{R}^d$ có mật độ đồng thời $\rho_{XY}$ theo độ đo Lebesgue $\lambda$ (tức $\mathbb{P}((X, Y) \in C) = \int_C\rho_{XY} \, d\lambda$ với mọi $C$ Borel). Theo Tonelli, **mật độ lề** $\rho_X(x) = \int_{\mathbb{R}^d}\rho_{XY}(x, y) \, dy$ là Borel; $\mathbb{P}^X$ có mật độ $\rho_X$. **Mật độ có điều kiện** của $Y$ khi biết $X = x$:
> $$
> \rho_{Y \mid X}(y \mid x) = \mathbb{1}_{\{0 < \rho_X(x) < \infty\}}\frac{\rho_{XY}(x, y)}{\rho_X(x)}.
> $$

> [!thm] (Biểu diễn Tích phân của Kỳ vọng Điều kiện qua Mật độ Điều kiện)
> Với $f$ Borel trên $\mathbb{R} \times \mathbb{R}^d$ thỏa $f(X, Y) \in L^1$ (hoặc $f \ge 0$), ta có $\mathbb{E}[f(X, Y) \mid X] = g(X)$ a.s. với
> $$
> g(x) = \int_{\mathbb{R}^d}f(x, y)\rho_{Y \mid X}(y \mid x) \, dy
> $$
> (đặt $g(x) = 0$ khi $\rho_X(x) \notin (0, \infty)$ hoặc tích phân không hữu hạn).

> [!prf]
> Đặt $S = \{0 < \rho_X < \infty\}$. Vì $\rho_X \in L^1(\mathbb{R})$ nên $\lambda(\{\rho_X = \infty\}) = 0$, suy ra $\mathbb{P}(X \in S^c) = \int_{S^c}\rho_X \, dx = 0$.
> 
> **Bước 1:** Theo LOTUS, $\iint|f|\rho_{XY} \, dy \, dx = \mathbb{E}|f(X, Y)| < \infty$. Theo Fubini, $m(x) := \int_{\mathbb{R}^d}f(x, y)\rho_{XY}(x, y) \, dy$ là Borel, hữu hạn $\lambda$-a.e. và $m \in L^1(\mathbb{R})$. Trên $S$ ta có $g(x)\rho_X(x) = m(x)$, nên $\int|g|\rho_X \, dx \le \int|m| \, dx < \infty$, tức $g(X) \in L^1$ và $g(X)$ là $\sigma(X)$-đo được.
> 
> **Bước 2:** Với $B \in \mathcal{B}(\mathbb{R})$:
> $$
> \mathbb{E}[g(X)\mathbb{1}_B(X)] = \int_Bg\rho_X \, dx = \int_{B \cap S}m \, dx.
> $$
> **Bước 3 (Phần kỳ dị không đóng góp):** Nếu $\rho_X(x) = 0$ thì hàm không âm $\rho_{XY}(x, \cdot)$ có tích phân $0$ nên bằng $0$ $\lambda^d$-a.e., suy ra $m(x) = 0$. Còn $\lambda(\{\rho_X = \infty\}) = 0$. Do đó $\int_{B \cap S^c}m \, dx = 0$ và, theo Fubini và LOTUS,
> $$
> \mathbb{E}[g(X)\mathbb{1}_B(X)] = \int_Bm \, dx = \iint f(x, y)\mathbb{1}_B(x)\rho_{XY}(x, y) \, dy \, dx = \mathbb{E}[f(X, Y)\mathbb{1}_B(X)].
> $$
> **Bước 4:** Theo Định lý Hồi quy (3) (chọn $h = \mathbb{1}_B$), $g(X) = \mathbb{E}[f(X, Y) \mid X]$ a.s. Trường hợp $f \ge 0$ dùng Tonelli và Corollary (Đặc trưng trên $L^+$).

> [!rem] (Diễn giải Mật độ Điều kiện từ Góc nhìn Phân tích Độ đo và Dạng $0/0$)
> **1. Phân tích độ đo (disintegration).** Trên $\mathbb{R} \times \mathbb{R}^d$:
> $$
> d\mathbb{P}_{XY}(x, y) = \rho_{XY}(x, y) \, dx \, dy = \underbrace{\left(\frac{\rho_{XY}(x, y)}{\rho_X(x)}dy\right)}_{d\mathbb{P}_{Y \mid X = x}(y)}\underbrace{\rho_X(x) \, dx}_{d\mathbb{P}_X(x)}.
> $$
> Công thức $g(x) = \int f(x, y) \, d\mathbb{P}_{Y \mid X = x}(y)$ chính là phép **tích phân tiêu biến $y$ trên từng thớ $\{X = x\}$**, cụ thể hóa trên không gian trạng thái của mệnh đề Tích phân Từng phần.
> 
> **2. Giới hạn của công thức sơ cấp.** Khi $X$ liên tục, $\mathbb{P}(X = x) = 0$ với mọi $x$, nên biểu thức $\mathbb{E}[Y\mathbb{1}_{\{X = x\}}]/\mathbb{P}(X = x)$ có dạng $0/0$. Lý thuyết độ đo thay phép chia xác suất sự kiện bằng **tỷ số mật độ** $\rho_{XY}/\rho_X$. Nhân tử $\mathbb{1}_{\{0 < \rho_X < \infty\}}$ xử lý mẫu số $0$ hoặc $\infty$; vùng kỳ dị có $\mathbb{P}_X$-độ đo $0$ nên không ảnh hưởng tính duy nhất a.s.

# Ứng dụng: Tích chập và Tính chất Markov

> [!thm] (Phân phối của tổng hai biến ngẫu nhiên độc lập - Tích chập)
> Cho $X, Y$ độc lập với hàm phân phối tích lũy $F_X, F_Y$. Khi đó với mọi $t \in \mathbb{R}$:
> $$
> F_{X+Y}(t) = \int_{\mathbb{R}}F_X(t - y) \, dF_Y(y) = \int_{\mathbb{R}}F_X(t - y) \, d\mathbb{P}^Y(y).
> $$

> [!prf]
> Áp dụng Luật kỳ vọng toàn phần với $\mathcal{G} = \sigma(Y)$:
> $$
> F_{X+Y}(t) = \mathbb{E}\big[\mathbb{1}_{\{X + Y \le t\}}\big] = \mathbb{E}\Big[\mathbb{E}\big[\mathbb{1}_{\{X + Y \le t\}} \mid \sigma(Y)\big]\Big].
> $$
> Áp dụng **Bổ đề Thay thế** với biến "đã biết" là $Y$, biến độc lập $X$ và $f(y, x) = \mathbb{1}_{\{x + y \le t\}}$ (Borel vì $\{x + y \le t\}$ đóng trong $\mathbb{R}^2$): cố định $Y = y$ và lấy kỳ vọng theo $X$:
> $$
> g(y) = \mathbb{P}(X \le t - y) = F_X(t - y).
> $$
> Do đó $\mathbb{E}[\mathbb{1}_{\{X + Y \le t\}} \mid \sigma(Y)] = F_X(t - Y)$ a.s. và theo LOTUS:
> $$
> F_{X+Y}(t) = \mathbb{E}[F_X(t - Y)] = \int_{\mathbb{R}}F_X(t - y) \, d\mathbb{P}^Y(y).
> $$

> [!prp] (Tính chất Markov của Bước đi Ngẫu nhiên)
> Cho $X_1, X_2, \dots$ độc lập, $S_n = X_1 + \dots + X_n$ và $\mathcal{F}_{n-1} = \sigma(X_1, \dots, X_{n-1})$. Với mọi $B \in \mathcal{B}(\mathbb{R})$:
> 1. $\mathbb{P}(X_1 + X_2 \in B \mid X_1) = \mathbb{P}^{X_2}(B - X_1)$ a.s.
> 2. $\mathbb{P}(S_n \in B \mid S_1, \dots, S_{n-1}) = \mathbb{P}(S_n \in B \mid S_{n-1}) = \mathbb{P}^{X_n}(B - S_{n-1})$ a.s.

> [!prf]
> **(1)** Áp dụng Bổ đề Thay thế với $\mathcal{G} = \sigma(X_1)$, biến đã biết $X_1$, biến độc lập $X_2$ và $f(x_1, x_2) = \mathbb{1}_B(x_1 + x_2)$: $g(x_1) = \mathbb{P}(x_1 + X_2 \in B) = \mathbb{P}^{X_2}(B - x_1)$.
> 
> **(2)** *Bước 1 (Đồng nhất hệ thông tin):* Từ $S_k = \sum_{i \le k}X_i$ và $X_k = S_k - S_{k-1}$ (với $S_0 = 0$) suy ra $\sigma(S_1, \dots, S_{n-1}) = \mathcal{F}_{n-1}$.
> 
> *Bước 2 ($X_n \perp \mathcal{F}_{n-1}$):* Đặt $\mathbf{X} = (X_1, \dots, X_{n-1})$ và dùng điều kiện (c) $\implies$ (b) của **Các điều kiện tương đương của tính độc lập** với $\pi$-hệ các hình hộp $\prod_{i<n}A_i$ (sinh $\mathcal{B}(\mathbb{R}^{n-1})$, theo **Tính Đo được của Hàm Hợp qua Ánh xạ Borel**): từ tính độc lập của họ $\{X_i\}$,
> $$
> \mathbb{P}\Big(\mathbf{X} \in \prod_{i<n}A_i, X_n \in B\Big) = \prod_{i<n}\mathbb{P}(X_i \in A_i)\cdot\mathbb{P}(X_n \in B) = \mathbb{P}\Big(\mathbf{X} \in \prod_{i<n}A_i\Big)\mathbb{P}(X_n \in B).
> $$
> Vậy $\mathbf{X}$ và $X_n$ độc lập, tức $\sigma(X_n) \perp \sigma(\mathbf{X}) = \mathcal{F}_{n-1}$ (Lemma Kéo về).
> 
> *Bước 3 (Thay thế):* $S_{n-1}$ là $\mathcal{F}_{n-1}$-đo được còn $X_n \perp \mathcal{F}_{n-1}$. Bổ đề Thay thế với $f(s, x) = \mathbb{1}_B(s + x)$ cho
> $$
> \mathbb{P}(S_n \in B \mid \mathcal{F}_{n-1}) = g(S_{n-1}), \qquad g(s) = \mathbb{P}^{X_n}(B - s).
> $$
> *Bước 4 (Thu gọn điều kiện bằng Luật Tháp):* Vì $g(S_{n-1})$ là $\sigma(S_{n-1})$-đo được và $\sigma(S_{n-1}) \subseteq \mathcal{F}_{n-1}$, theo Luật Tháp và tính chất "biến đã biết":
> $$
> \mathbb{P}(S_n \in B \mid S_{n-1}) = \mathbb{E}\big[\mathbb{E}[\mathbb{1}_{\{S_n \in B\}} \mid \mathcal{F}_{n-1}] \,\big|\, \sigma(S_{n-1})\big] = \mathbb{E}\big[g(S_{n-1}) \mid \sigma(S_{n-1})\big] = g(S_{n-1}).
> $$
> Vậy $\mathbb{P}(S_n \in B \mid \mathcal{F}_{n-1}) = \mathbb{P}(S_n \in B \mid S_{n-1})$: quá trình $(S_n)$ có tính chất Markov.

> [!prp] (Tính chất liên hợp của hàm kéo về và phân phối điều kiện)
> Cho biến ngẫu nhiên $X: (\Omega, \mathcal{A}, \mathbb{P}) \to (E, \mathcal{E})$ (với $(E, \mathcal{E})$ là không gian Borel chuẩn, chẳng hạn $(\mathbb{R}^d, \mathcal{B}(\mathbb{R}^d))$), $\sigma$-đại số con $\mathcal{G} \subseteq \mathcal{A}$, và hàm đo được $h: E \to \mathbb{R}$ thỏa mãn $h \ge 0$ hoặc $h(X) \in \mathcal{L}^1(\Omega, \mathcal{A}, \mathbb{P})$. 
> 
> Gọi $\mathbb{P}^{X \mid \mathcal{G}}(\omega, \cdot)$ là phân phối điều kiện chính quy (nhân chuyển tiếp Markov) của $X$ cho bởi $\mathcal{G}$. Khi đó, phép toán kéo về $X^*$ và phép lấy phân phối điều kiện $\mathbb{P}^{X \mid \mathcal{G}}$ thỏa mãn tính liên hợp qua kỳ vọng điều kiện:
> $$\big\langle X^*h, \mathbb{P}(\cdot \mid \mathcal{G}) \big\rangle_{\Omega} = \big\langle h, \mathbb{P}^{X \mid \mathcal{G}} \big\rangle_{E} \quad (\mathbb{P}\text{-a.s.})$$
> hay viết tường minh dưới dạng tích phân:
> $$\mathbb{E}\big[(X^*h) \mid \mathcal{G}\big](\omega) = \int_E h(x) \, \mathbb{P}^{X \mid \mathcal{G}}(\omega, dx) \quad (\mathbb{P}\text{-a.s.}).$$

> [!prf]
> Ta chứng minh đẳng thức bằng **Standard Machine 4 Bước Cho Mở Rộng Hàm Đo Được** trên không gian $(E, \mathcal{E})$:
> 
> **Tầng 1 (Hàm chỉ thị $h = \mathbb{1}_B$, $B \in \mathcal{E}$):** Ta có $(X^*\mathbb{1}_B)(\omega) = \mathbb{1}_B(X(\omega)) = \mathbb{1}_{\{X \in B\}}(\omega)$. Theo định nghĩa của phân phối điều kiện chính quy $\mathbb{P}^{X \mid \mathcal{G}}(\omega, B) = \mathbb{P}(X \in B \mid \mathcal{G})(\omega)$ a.s., hai vế trùng nhau:
> $$\mathbb{E}\big[(X^*\mathbb{1}_B) \mid \mathcal{G}\big](\omega) = \mathbb{E}\big[\mathbb{1}_{\{X \in B\}} \mid \mathcal{G}\big](\omega) = \mathbb{P}^{X \mid \mathcal{G}}(\omega, B) = \int_E \mathbb{1}_B(x) \, \mathbb{P}^{X \mid \mathcal{G}}(\omega, dx) \quad (\mathbb{P}\text{-a.s.}).$$
> 
> **Tầng 2 (Hàm đơn giản không âm $s = \sum_{i=1}^n c_i \mathbb{1}_{B_i}$, $c_i \ge 0$):** Áp dụng tính tuyến tính của kỳ vọng điều kiện ở vế trái và tính tuyến tính của tích phân theo độ đo $\mathbb{P}^{X \mid \mathcal{G}}(\omega, \cdot)$ ở vế phải (gom hữu hạn tập ngoại lệ null):
> $$\mathbb{E}\big[(X^*s) \mid \mathcal{G}\big](\omega) = \sum_{i=1}^n c_i\,\mathbb{E}\big[(X^*\mathbb{1}_{B_i}) \mid \mathcal{G}\big](\omega) = \sum_{i=1}^n c_i\,\mathbb{P}^{X \mid \mathcal{G}}(\omega, B_i) = \int_E s(x) \, \mathbb{P}^{X \mid \mathcal{G}}(\omega, dx) \quad (\mathbb{P}\text{-a.s.}).$$
> 
> **Tầng 3 (Hàm đo được không âm $h \ge 0$):** Chọn dãy hàm đơn giản không âm $s_n \nearrow h$ trên $E$ theo **Bổ đề Xấp xỉ**. Khi đó $X^*s_n \nearrow X^*h$ trên $\Omega$. Áp dụng **Định lý Hội tụ Đơn điệu Có Điều kiện (Conditional MCT)** cho vế trái và **Định lý hội tụ đơn điệu (MCT)** cho tích phân theo $\mathbb{P}^{X \mid \mathcal{G}}(\omega, \cdot)$ ở vế phải, kết hợp kết quả Tầng 2 (gom đếm được tập ngoại lệ null):
>   $$\mathbb{E}\big[(X^*h) \mid \mathcal{G}\big](\omega) = \lim_{n \to \infty} \mathbb{E}\big[(X^*s_n) \mid \mathcal{G}\big](\omega) = \lim_{n \to \infty} \int_E s_n(x) \, \mathbb{P}^{X \mid \mathcal{G}}(\omega, dx) = \int_E h(x) \, \mathbb{P}^{X \mid \mathcal{G}}(\omega, dx) \quad (\mathbb{P}\text{-a.s.}).$$
> 
> **Tầng 4 (Hàm khả tích $h(X) \in \mathcal{L}^1$):** Tách $h = h^+ - h^-$, áp dụng Tầng 3 cho $h^\pm \ge 0$ rồi lấy hiệu nhờ tính tuyến tính của kỳ vọng điều kiện và tích phân Lebesgue (cả hai vế đều hữu hạn a.s. do $\mathbb{E}[|h(X)| \mid \mathcal{G}] < \infty$ a.s.).
> 
> **Trường hợp đặc biệt (Mật độ điều kiện):** Khi $\mathcal{G} = \sigma(\mathbf{Y})$ và phân phối điều kiện $\mathbb{P}^{X \mid \mathbf{Y}=\mathbf{y}}$ có hàm mật độ $f_{X \mid \mathbf{Y}}(x \mid \mathbf{y})$ đối với độ đo Lebesgue $dx$, đẳng thức liên hợp trở thành công thức tính kỳ vọng điều kiện kinh điển:
> $$\mathbb{E}\big[h(X) \mid \mathbf{Y}\big] = \int_E h(x) f_{X \mid \mathbf{Y}}(x \mid \mathbf{Y}) \, dx \quad (\mathbb{P}\text{-a.s.}).$$

# Tổng kết Cấu trúc Xây dựng

**Bảng so sánh Toán tử $\mathbb{E}[\cdot \mid \mathcal{G}]$ với Tích phân Lebesgue:**


$$
\begin{array}{|l|l|l|}  
\hline  
\textbf{Giai đoạn} & \textbf{Tích phân Lebesgue } \int f \, d\mu & \textbf{Kỳ vọng điều kiện } \mathbb{E}[X \mid \mathcal{G}] \\  
\hline  
\text{Nền tảng} & \begin{array}{@{}l@{}} \text{Hàm đơn giản:} \\ \int \mathbf{1}_A \, d\mu = \mu(A) \end{array} & \begin{array}{@{}l@{}} \text{Phép chiếu trực giao lên } L^2(\mathcal{G}) = \overline{\mathrm{span}}\{\mathbb{1}_G : G \in \mathcal{G}\} \\ \text{(từ biến cố } \sigma(A) \text{ đến } \sigma\text{-đại số tổng quát);} \\ \text{cũng là vectơ Riesz} \end{array} \\  
\hline  
\text{Tính đầy đủ} & \text{Riesz–Fischer cho } L^1 & \begin{array}{@{}l@{}} \text{Riesz–Fischer cho } L^2 \\ \text{(để bảo đảm tồn tại phép chiếu)} \end{array} \\  
\hline  
\text{Mở rộng } \ge 0 & \begin{array}{@{}l@{}} 0 \le \varphi_n \nearrow f \\ \implies \lim_n\int\varphi_n \, d\mu \end{array} & \begin{array}{@{}l@{}} 0 \le X \wedge n \nearrow X \\ \implies \sup_n\mathbb{E}[X \wedge n \mid \mathcal{G}] \end{array} \\  
\hline  
\text{Hàm khả tích} & \begin{array}{@{}l@{}} f = f^+ - f^-, \\ \int|f| \, d\mu < \infty \end{array} & \begin{array}{@{}l@{}} X = X^+ - X^-, \\ \mathbb{E}|X| < \infty \end{array} \\  
\hline  
\begin{array}{@{}l@{}} \text{Đặc trưng} \\ \text{\& Tính co} \end{array} & \begin{array}{@{}l@{}} \int f \, d\mu \text{ độc lập phân hoạch;} \\ \left|\int f \, d\mu\right| \le \int |f| \, d\mu \end{array} & \begin{array}{@{}l@{}} \text{(K1) + (K2), duy nhất qua Chặt cụt miền xác định;} \\ \text{Phép co trên } L^2, L^1 \text{ và } L^p \text{ (qua Jensen)} \end{array} \\  
\hline  
\text{Chuyển giới hạn} & \text{MCT, Fatou, DCT} & \text{Conditional MCT, Fatou, DCT} \\  
\hline  
\end{array}  
$$

