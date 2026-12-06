> [!thm] (Xích Markov nhúng rời rạc và phân rã cấu trúc bước chuyển)
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất trên $E$ với ma trận chuyển $P = (p_{ij})_{i, j \in E}$. Định nghĩa dãy các **thời điểm nhảy thực sự** (*jump times*) $(\sigma_k)_{k \ge 0}$ quy nạp bởi:
> 
> $$
> \sigma_0 := 0, \qquad \sigma_{k+1} := \inf\{n > \sigma_k : X_n \ne X_{\sigma_k}\}
> $$
> 
> (quy ước $\sigma_{k+1} = \infty$ nếu $\sigma_k = \infty$ hoặc $X_{\sigma_k}$ là trạng thái hấp thụ), và gọi khoảng thời gian lưu thứ $k$ là $\Delta_k := \sigma_k - \sigma_{k-1}$ ($k \ge 1$). Khi đó:
> 
> 1. **Xích Markov nhúng (*embedded jump chain*):** Nếu xích không có trạng thái hấp thụ ($p_{ii} < 1$ với mọi $i \in E$), thì $\sigma_k < \infty$ hầu chắc chắn với mọi $k \ge 0$, và quá trình chỉ ghi nhận các trạng thái phân biệt sau mỗi bước nhảy $\widetilde{X}_k := X_{\sigma_k}$ ($k \ge 0$) là một **xích Markov thuần nhất** trên $E$ với ma trận chuyển $\widetilde{P} = (\tilde{p}_{ij})_{i, j \in E}$ xác định bởi:
> 
> $$
> \tilde{p}_{ij} = \begin{cases} \dfrac{p_{ij}}{1 - p_{ii}}, & \text{nếu } j \ne i, \\[8pt] 0, & \text{nếu } j = i. \end{cases}
> $$
> 
> 2. **Độc lập có điều kiện của các thời gian lưu:** Khi biết toàn bộ quỹ đạo của xích nhúng $(\widetilde{X}_0 = i_0, \widetilde{X}_1 = i_1, \dots, \widetilde{X}_k = i_k)$, các thời gian lưu $\Delta_1, \Delta_2, \dots, \Delta_k$ là các biến ngẫu nhiên **độc lập có điều kiện** và $\Delta_r \sim \text{Geom}(1 - p_{i_{r-1} i_{r-1}})$ với mọi $r = 1, \dots, k$.
> 3. **Cầu nối sang Xích Markov thời gian liên tục (CTMC):** Một bước chuyển của DTMC là sự gộp chung của hai cơ chế độc lập: đồng hồ thời gian lưu $\text{Geom}(1 - p_{ii})$ (kỳ vọng $\frac{1}{1 - p_{ii}}$) và bước nhảy chọn hướng $\widetilde{P} = (\tilde{p}_{ij})$ không tự lặp ($\tilde{p}_{ii} = 0$). Khi chuyển sang thời gian liên tục, cơ chế thứ nhất được thay bằng đồng hồ phân phối Mũ $\text{Exp}(\nu_i)$ (kỳ vọng $\frac{1}{\nu_i}$), còn cơ chế thứ hai giữ nguyên dưới dạng xích Markov nhúng $\widetilde{P} = (p_{ij})$ với $p_{ii} = 0$.

> [!prf]
> **1 và 2.** Bằng quy nạp theo $k \ge 0$, vì mỗi $\sigma_k$ là thời điểm chạm đầu tiên vào tập $E \setminus \{X_{\sigma_k}\}$ sau thời điểm dừng $\sigma_k$, nên $\sigma_k$ là một thời điểm dừng với mọi $k \ge 0$. Khi $p_{ii} < 1$ ($\forall i \in E$), theo Mệnh đề **Phân phối Hình học và tính không nhớ của thời gian lưu lại trạng thái**, tại mỗi trạng thái $i$, thời gian lưu hữu hạn hầu chắc chắn nên $\sigma_k < \infty$ hầu chắc chắn với mọi $k \ge 0$.
> 
> Cố định $k \ge 1$, dãy trạng thái $i_0, i_1, \dots, i_k \in E$ ($i_r \ne i_{r-1}$) và các số nguyên dương $n_1, \dots, n_k \ge 1$. Áp dụng liên tiếp **Tính chất Markov mạnh** tại các thời điểm dừng $\sigma_{k-1}, \dots, \sigma_1, \sigma_0$ kết hợp với Mệnh đề **Phân phối chuyển có điều kiện khi thoát và tính độc lập với thời gian lưu**:
> 
> $$
> \begin{aligned}
> &\mathbb{P}_{i_0}\big(\Delta_1 = n_1, \widetilde{X}_1 = i_1, \dots, \Delta_k = n_k, \widetilde{X}_k = i_k\big) \\
> &\quad = \mathbb{P}_{i_0}\big(\Delta_1 = n_1, \widetilde{X}_1 = i_1, \dots, \Delta_{k-1} = n_{k-1}, \widetilde{X}_{k-1} = i_{k-1}\big) \cdot \mathbb{P}_{i_{k-1}}\big(\tau_{i_{k-1}} = n_k, X_{\tau_{i_{k-1}}} = i_k\big) \\
> &\quad = \prod_{r=1}^k \Big(p_{i_{r-1} i_{r-1}}^{n_r - 1}(1 - p_{i_{r-1} i_{r-1}})\Big) \prod_{r=1}^k \tilde{p}_{i_{r-1} i_r}.
> \end{aligned}
> $$
> 
> Lấy tổng hai vế theo tất cả các giá trị $n_1, \dots, n_k \ge 1$, mỗi tổng hình học $\sum_{n_r = 1}^\infty p_{i_{r-1} i_{r-1}}^{n_r - 1}(1 - p_{i_{r-1} i_{r-1}}) = 1$, nên ta thu được phân phối đồng thời của xích nhúng:
> 
> $$
> \mathbb{P}_{i_0}\big(\widetilde{X}_1 = i_1, \dots, \widetilde{X}_k = i_k\big) = \tilde{p}_{i_0 i_1} \tilde{p}_{i_1 i_2} \cdots \tilde{p}_{i_{k-1} i_k}.
> $$
> 
> Theo đặc trưng phân phối đồng thời của xích Markov, $(\widetilde{X}_k)_{k \ge 0}$ là xích Markov thuần nhất với ma trận chuyển $\widetilde{P} = (\tilde{p}_{ij})$. Chia đẳng thức xác suất đồng thời ban đầu cho $\mathbb{P}_{i_0}(\widetilde{X}_1 = i_1, \dots, \widetilde{X}_k = i_k)$ (khi tích các $\tilde{p}_{i_{r-1} i_r} > 0$) cho ngay:
> 
> $$
> \mathbb{P}_{i_0}\big(\Delta_1 = n_1, \dots, \Delta_k = n_k \;\big|\; \widetilde{X}_1 = i_1, \dots, \widetilde{X}_k = i_k\big) = \prod_{r=1}^k p_{i_{r-1} i_{r-1}}^{n_r - 1}(1 - p_{i_{r-1} i_{r-1}}),
> $$
> 
> khẳng định tính độc lập có điều kiện và phân phối Hình học của các thời gian lưu $\Delta_r$.
> 
> **3.** Suy ra trực tiếp từ sự phân tích tách rời ở mục 1 và mục 2: tích chéo $q_{ij} = \nu_i \tilde{p}_{ij}$ trong CTMC chính là bản sao thời gian liên tục của tích $(1 - p_{ii})\tilde{p}_{ij} = p_{ij}$ trong DTMC.
  

# I. Nền tảng lý thuyết từ Quá trình Poisson và Xích Markov liên tục

> [!def] (Thống kê thứ tự - Order Statistics)
> Cho $X_1, X_2, \dots, X_n$ là $n$ biến ngẫu nhiên nhận giá trị thực. Các biến ngẫu nhiên thu được bằng cách sắp xếp lại mẫu $(X_1, \dots, X_n)$ theo thứ tự tăng dần:
> 
> $$
> X_{(1)} \le X_{(2)} \le \dots \le X_{(n)}
> $$
> 
> được gọi là các **Thống kê thứ tự** của mẫu. Trong đó, $X_{(k)}$ là giá trị nhỏ thứ $k$ trong mẫu ban đầu.

> [!lem] (Thể tích simplex)
> Với $m \ge 0$ và $s > 0$, tập $\Delta_m(s) = \{0 < s_1 < s_2 < \dots < s_m < s\}$ có thể tích $V_m(s) = \dfrac{s^m}{m!}$ (quy ước $V_0 \equiv 1$).

> [!lem] (Mật độ của thống kê thứ tự của biến đều)
> Cho $U_1, \dots, U_n$ độc lập cùng phân phối $U(0, t)$. Vector $(U_{(1)}, \dots, U_{(n)})$ có mật độ $\dfrac{n!}{t^n}$ trên $\Delta_t = \{0 < s_1 < \dots < s_n < t\}$.

> [!prp] (Phân phối có điều kiện của các thời điểm sự kiện khi biết $N(t) = n$)
> Cho $t > 0$, $n \ge 1$. Với quá trình Poisson tốc độ $\lambda$, khi biết $N(t) = n$, vector $(S_1, \dots, S_n)$ có mật độ:
> 
> $$
> f(s_1, \dots, s_n \mid N(t) = n) = \frac{n!}{t^n}, \qquad 0 < s_1 < \dots < s_n < t,
> $$
> 
> tức có cùng phân phối với thống kê thứ tự của $n$ biến độc lập $U(0, t)$. Với $n = 1$: $T_1 \mid N(t) = 1 \sim U(0, t)$.

> [!prp] (Tính không nhớ và đặc trưng của phân phối mũ)
> 1. Nếu $T \sim \text{Exp}(\lambda)$ thì với mọi $s, t \ge 0$, $T$ thỏa mãn **tính không nhớ**:
> 
> $$
> \mathbb{P}(T > s + t \mid T > s) = \mathbb{P}(T > t) = e^{-\lambda t}.
> $$
> 
> 2. Ngược lại, nếu biến ngẫu nhiên $T$ nhận giá trị trong $(0, \infty]$ có hàm xác suất đuôi $H(t) = \mathbb{P}(T > t)$ thỏa $H(s + t) = H(s)H(t)$ với mọi $s, t \ge 0$ và $0 < H(1) < 1$, thì $T \sim \text{Exp}(\lambda)$ với $\lambda = -\ln H(1) > 0$.

> [!prp] (Tính không nhớ và đặc trưng của phân phối hình học)
> 1. Nếu $G \sim \text{Geom}(p)$ ($p \in (0, 1)$, $q = 1 - p$) thì với mọi $m, j \in \mathbb{N}$:
> 
> $$
> \mathbb{P}(G > m + j \mid G > m) = \mathbb{P}(G > j) = q^j.
> $$
> 
> 2. Ngược lại, nếu $G$ nhận giá trị trong $\{1, 2, \dots\}$, hàm đuôi $H(m) = \mathbb{P}(G > m)$ thỏa $H(m + j) = H(m)H(j)$ với mọi $m, j \in \mathbb{N}$ và $0 < H(1) < 1$, thì $G \sim \text{Geom}(p)$ với $p = 1 - H(1)$.

> [!lem] (Cực tiểu và cạnh tranh của các biến phân phối mũ)
> Cho $T_1, T_2, \dots, T_n$ là $n$ biến ngẫu nhiên độc lập với $T_r \sim \text{Exp}(\lambda_r)$ ($\lambda_r > 0$, $r = 1, \dots, n$). Đặt $M = \min_{1 \le r \le n} T_r$ và $\Lambda = \sum_{r=1}^n \lambda_r$. Khi đó:
> 
> 1. $M \sim \text{Exp}(\Lambda)$;
> 2. Với mỗi chỉ số $k \in \{1, \dots, n\}$, xác suất biến $T_k$ đạt giá trị nhỏ nhất (xảy ra trước các biến còn lại) là:
> 
> $$
> \mathbb{P}(T_k = M) = \mathbb{P}(T_k < T_r \ \forall r \ne k) = \frac{\lambda_k}{\Lambda}.
> $$

> [!lem] (Cực tiểu của các biến hình học)
> Cho $U \sim \text{Geom}(p_1)$ và $V \sim \text{Geom}(p_2)$ độc lập, $q_i = 1 - p_i$. Khi đó $\min(U, V) \sim \text{Geom}(p_1 + p_2 - p_1 p_2)$ và:
> 
> $$
> \mathbb{P}(U < V) = \frac{p_1 q_2}{1 - q_1 q_2}.
> $$

> [!prp] (Hai quá trình Poisson độc lập: $n$ sự kiện của quá trình này trước $m$ sự kiện của quá trình kia)
> Cho $N_1, N_2$ là hai quá trình Poisson độc lập với tốc độ $\lambda_1, \lambda_2$; gọi $S_n^{(1)}$ là thời điểm sự kiện thứ $n$ của $N_1$ và $S_m^{(2)}$ là thời điểm sự kiện thứ $m$ của $N_2$. Với $p = \dfrac{\lambda_1}{\lambda_1 + \lambda_2}$, $q = 1 - p$:
> 
> $$
> \mathbb{P}\big(S_n^{(1)} < S_m^{(2)}\big) = \sum_{k=n}^{n+m-1}\binom{k-1}{n-1}p^n q^{k-n} = \sum_{j=n}^{n+m-1}\binom{n+m-1}{j}p^j q^{n+m-1-j}.
> $$

> [!lem] (Hàm đuôi của tổng các biến phân phối mũ khác tham số - Phân phối Hypoexponential)
> Cho $X_i, X_{i+1}, \dots, X_j$ ($i \le j$) là các biến ngẫu nhiên độc lập với $X_k \sim \text{Exp}(\lambda_k)$, trong đó các tham số $\lambda_i, \dots, \lambda_j > 0$ đôi một phân biệt. Khi đó, với mọi $t \ge 0$:
> 
> $$
> \mathbb{P}\Big(\sum_{k=i}^j X_k > t\Big) = \sum_{k=i}^j e^{-\lambda_k t} \prod_{\substack{r=i \\ r \ne k}}^j \frac{\lambda_r}{\lambda_r - \lambda_k}.
> $$

> [!def] (Định nghĩa kiến tạo của Xích Markov thời gian liên tục)
> Một xích Markov thời gian liên tục (CTMC) thuần nhất (không có trạng thái tức thời và không bùng nổ) trên không gian đếm được $E$ được xác định duy nhất bởi:
> 
> 1. **Họ tốc độ rời trạng thái** $\{\nu_i\}_{i \in E}$ ($\nu_i \in [0, \infty)$): mỗi lần đi vào trạng thái $i$, thời gian lưu lại $T_i \sim \text{Exp}(\nu_i)$ độc lập với quá khứ (với $\nu_i = 0$ thì $i$ là trạng thái hấp thụ, $T_i = \infty$).
> 2. **Ma trận xác suất chuyển của xích nhúng** $\widetilde{P} = (p_{ij})_{i, j \in E}$: khi hết thời gian lưu tại $i$ ($\nu_i > 0$), quá trình nhảy sang $j \ne i$ với xác suất $p_{ij}$ ($p_{ii} = 0$, $\sum_{j \ne i} p_{ij} = 1$).
> 
> Ma trận cường độ chuyển $Q = (q_{ij})_{i, j \in E}$ xác định bởi $q_{ij} = \nu_i p_{ij}$ ($i \ne j$) và $q_{ii} = -\nu_i = -\sum_{j \ne i} q_{ij}$, thỏa mãn phương trình tiến hóa $P(t) = e^{tQ}$ và hệ phương trình vi phân Kolmogorov $P'(t) = P(t)Q = QP(t)$.

> [!obs] (Nguyên lý phân tách cuộc đua và thời gian chờ còn lại)
> Mọi bài toán hẹn gặp giữa các thực thể có thời điểm xuất hiện ngẫu nhiên $X_1, \dots, X_n$ và ngưỡng kiên nhẫn chờ $w_1, \dots, w_n$ đều quy về hai bài toán thành phần:
> 
> 1. **Xác định thứ tự đến (Cạnh tranh):** Phân hoạch không gian mẫu theo người đến trước (hoặc thống kê thứ tự $X_{(1)} < \dots < X_{(n)}$).
> 2. **Đánh giá phần dư (Residual life):** Điều kiện hóa theo thời điểm đến của người đầu tiên, tính xác suất những người còn lại đến trong cửa sổ thời gian cho phép.
> 
> Khi các thời gian đến tuân theo phân phối không nhớ (Mũ hoặc Hình học), phần dư độc lập hoàn toàn với thời điểm người đầu tiên đến, cho phép nhân trực tiếp xác suất thắng cuộc đua với xác suất phần dư. Khi không có tính không nhớ (Đều, Gamma, tổng quát), ta phải tích phân theo phân phối đồng thời hoặc mở rộng không gian trạng thái thành nhiều pha Markov.

# II. Mô hình chuẩn và phân loại các biến thể Bài toán Cuộc hẹn

> [!def] (Bài toán Cuộc hẹn tổng quát - Rendezvous Problem)
> Cho $n \ge 2$ thực thể hẹn gặp nhau tại một địa điểm. Thực thể thứ $i$ ($i = 1, \dots, n$) đến tại thời điểm ngẫu nhiên $X_i \ge 0$ (các biến $X_i$ độc lập) và sẵn sàng chờ trong khoảng thời gian $W_i \ge 0$ (có thể là hằng số $w_i$ hoặc biến ngẫu nhiên độc lập).
> 
> Hai thực thể $i$ và $j$ gặp nhau khi và chỉ khi khoảng giao thời gian có mặt của cả hai khác rỗng:
> 
> $$
> [X_i,\, X_i + W_i] \cap [X_j,\, X_j + W_j] \ne \emptyset \iff \begin{cases} X_j - X_i \le W_i & \text{nếu } X_i \le X_j, \\ X_i - X_j \le W_j & \text{nếu } X_j < X_i. \end{cases}
> $$
> 
> Khi tất cả có cùng ngưỡng chờ cố định $W_i \equiv w$, biến cố $n$ thực thể cùng có mặt đồng thời tại một thời điểm tương đương với điều kiện biên độ mẫu (sample range) không vượt quá $w$:
> 
> $$
> X_{(n)} - X_{(1)} \le w.
> $$

# III. Phương pháp giải chi tiết cho từng biến thể

## III.1. Biến thể 1: Thời gian đến phân bố đều $U(0, T)$ (Cổ điển và $n$ người)

> [!prp] (Công thức xác suất gặp nhau của $n$ thực thể phân bố đều)
> Giả sử $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} U(0, T)$ với $T > 0$, và mỗi thực thể chờ trong khoảng thời gian cố định $w \in (0, T)$. Xác suất để cả $n$ thực thể cùng gặp nhau là:
> 
> $$
> \mathbb{P}\big(X_{(n)} - X_{(1)} \le w\big) = n\left(\frac{w}{T}\right)^{n-1} - (n - 1)\left(\frac{w}{T}\right)^n.
> $$
> 
> Đặc biệt, với $n = 2$: $\mathbb{P}(|X_1 - X_2| \le w) = \dfrac{2w}{T} - \left(\dfrac{w}{T}\right)^2 = 1 - \left(1 - \dfrac{w}{T}\right)^2$.

* **Bước 1: Đưa về thống kê thứ tự trên đơn thức.**
  Sắp xếp $X_1, \dots, X_n$ thành $X_{(1)} < \dots < X_{(n)}$. Theo **Mật độ của thống kê thứ tự của biến đều**, vector $(X_{(1)}, \dots, X_{(n)})$ có mật độ hằng $\frac{n!}{T^n}$ trên đơn thức $\Delta_T = \{0 < s_1 < \dots < s_n < T\}$.
* **Bước 2: Cố định thời điểm người đến đầu tiên $X_{(1)} = s_1$.**
  Biến cố $\{X_{(n)} - X_{(1)} \le w\}$ tương đương với việc $n - 1$ điểm còn lại $s_2 < \dots < s_n$ nằm trọn trong khoảng $(s_1, \min(s_1 + w, T))$. Đặt $L(s_1) = \min(s_1 + w, T) - s_1 = \min(w, T - s_1)$. Theo **Thể tích simplex**, thể tích miền tích phân theo $(s_2, \dots, s_n)$ khi cố định $s_1$ là:
  
  $$
  V_{n-1}\big(L(s_1)\big) = \frac{\big(\min(w, T - s_1)\big)^{n-1}}{(n - 1)!}.
  $$
* **Bước 3: Tích phân theo $s_1$ trên $[0, T]$.**
  Chia $[0, T]$ thành hai đoạn $[0, T - w]$ (nơi $L(s_1) = w$) và $[T - w, T]$ (nơi $L(s_1) = T - s_1$):
  
  $$
  \begin{aligned}
  \mathbb{P}\big(X_{(n)} - X_{(1)} \le w\big) &= \int_0^{T-w} \frac{n!}{T^n}\cdot\frac{w^{n-1}}{(n-1)!}\,ds_1 + \int_{T-w}^T \frac{n!}{T^n}\cdot\frac{(T - s_1)^{n-1}}{(n-1)!}\,ds_1 \\
  &= \frac{n}{T^n}\left[(T - w)w^{n-1} + \frac{w^n}{n}\right] = n\left(\frac{w}{T}\right)^{n-1} - (n - 1)\left(\frac{w}{T}\right)^n.
  \end{aligned}
  $$
* **Bước 4: Xử lý trường hợp ngưỡng chờ bất đối xứng $w_1 \ne w_2$ (với $n = 2$).**
  Khi $n = 2$, người 1 chờ $w_1$ và người 2 chờ $w_2$ ($0 < w_1, w_2 < T$), biến cố gặp nhau là $\{X_1 < X_2 \le X_1 + w_1\} \sqcup \{X_2 < X_1 \le X_2 + w_2\}$. Tích phân trên hai phần của $\Delta_T$ cho:
  
  $$
  \mathbb{P}(\text{gặp nhau}) = \frac{1}{2}\left[1 - \left(1 - \frac{w_1}{T}\right)^2\right] + \frac{1}{2}\left[1 - \left(1 - \frac{w_2}{T}\right)^2\right] = 1 - \frac{(T - w_1)^2 + (T - w_2)^2}{2T^2}.
  $$

## III.2. Biến thể 2: Thời gian đến phân phối Mũ (Khai thác tính không nhớ và Cạnh tranh)

> [!prp] (Công thức xác suất gặp nhau dưới phân phối Mũ bất đối xứng)
> Giả sử thời gian đến của hai người độc lập $X_1 \sim \text{Exp}(\lambda_1)$, $X_2 \sim \text{Exp}(\lambda_2)$, và người $i$ sẵn sàng chờ trong khoảng thời gian cố định $w_i > 0$ ($i = 1, 2$). Khi đó xác suất hai người gặp nhau là:
> 
> $$
> \mathbb{P}(\text{gặp nhau}) = \frac{\lambda_1}{\lambda_1 + \lambda_2}\big(1 - e^{-\lambda_2 w_1}\big) + \frac{\lambda_2}{\lambda_1 + \lambda_2}\big(1 - e^{-\lambda_1 w_2}\big).
> $$

* **Bước 1: Phân hoạch theo người thắng cuộc đua.**
  Theo **Cực tiểu và cạnh tranh của các biến phân phối mũ**, hai biến cố $\{X_1 < X_2\}$ và $\{X_2 < X_1\}$ lập thành hệ đầy đủ (bỏ qua biến cố đồng thời xác suất $0$) với xác suất:
  
  $$
  \mathbb{P}(X_1 < X_2) = \frac{\lambda_1}{\lambda_1 + \lambda_2}, \qquad \mathbb{P}(X_2 < X_1) = \frac{\lambda_2}{\lambda_1 + \lambda_2}.
  $$
* **Bước 2: Áp dụng tính không nhớ cho thời gian chờ còn lại.**
  Trên biến cố $\{X_1 < X_2\}$, thời gian chờ còn lại $W' = X_2 - X_1$ tuân theo $\text{Exp}(\lambda_2)$ và độc lập với $X_1$ (theo **Tính không nhớ và đặc trưng của phân phối mũ**). Do đó:
  
  $$
  \mathbb{P}(X_2 - X_1 \le w_1 \mid X_1 < X_2) = \mathbb{P}(W' \le w_1) = 1 - e^{-\lambda_2 w_1}.
  $$
  
  Hoàn toàn đối xứng trên $\{X_2 < X_1\}$, ta có $\mathbb{P}(X_1 - X_2 \le w_2 \mid X_2 < X_1) = 1 - e^{-\lambda_1 w_2}$.
* **Bước 3: Áp dụng công thức xác suất toàn phần và mở rộng cho $n$ người.**
  * Với $n = 2$: nhân xác suất thắng cuộc đua với xác suất phần dư ở Bước 1 và Bước 2 rồi cộng lại.
  * Với $n$ người ($X_i \sim \text{Exp}(\lambda_i)$, cùng ngưỡng chờ $w$): phân hoạch theo người đến đầu tiên $k \in \{1, \dots, n\}$. Người $k$ đến trước với xác suất $\frac{\lambda_k}{\Lambda}$ ($\Lambda = \sum_{r=1}^n \lambda_r$). Nhờ tính không nhớ, $n - 1$ người còn lại có thời gian chờ còn lại độc lập $W_r' \sim \text{Exp}(\lambda_r)$ ($r \ne k$). Xác suất tất cả $n - 1$ người đều đến trong vòng $w$ đơn vị thời gian là $\prod_{r \ne k}(1 - e^{-\lambda_r w})$, suy ra:
  
  $$
  \mathbb{P}\big(X_{(n)} - X_{(1)} \le w\big) = \sum_{k=1}^n \frac{\lambda_k}{\Lambda} \prod_{\substack{r=1 \\ r \ne k}}^n \big(1 - e^{-\lambda_r w}\big).
  $$

## III.3. Biến thể 3: Thời gian chờ ngẫu nhiên và Mô hình hóa bằng CTMC

> [!prp] (Mô hình CTMC cho cuộc hẹn có thời gian kiên nhẫn ngẫu nhiên)
> Giả sử thời gian đến của hai người độc lập $X_1 \sim \text{Exp}(\lambda_1)$, $X_2 \sim \text{Exp}(\lambda_2)$, và thời gian kiên nhẫn tối đa của người đến trước cũng là biến ngẫu nhiên độc lập: $W_1 \sim \text{Exp}(\mu_1)$ nếu người 1 đến trước, $W_2 \sim \text{Exp}(\mu_2)$ nếu người 2 đến trước. Hệ thống được mô hình hóa thành một CTMC trên không gian trạng thái $E = \{0, 1, 2, \text{Meet}, \text{Miss}\}$ với:
> 
> 1. Xác suất hai người gặp nhau (hấp thụ tại $\text{Meet}$) là:
> 
> $$
> \mathbb{P}_0(\text{Meet}) = \frac{\lambda_1}{\lambda_1 + \lambda_2}\cdot\frac{\lambda_2}{\lambda_2 + \mu_1} + \frac{\lambda_2}{\lambda_1 + \lambda_2}\cdot\frac{\lambda_1}{\lambda_1 + \mu_2}.
> $$
> 
> 2. Kỳ vọng thời gian từ gốc $0$ đến khi kết thúc cuộc hẹn (gặp nhau hoặc lỡ hẹn) là:
> 
> $$
> \mathbb{E}_0[\tau] = \frac{1}{\lambda_1 + \lambda_2} + \frac{\lambda_1}{\lambda_1 + \lambda_2}\cdot\frac{1}{\lambda_2 + \mu_1} + \frac{\lambda_2}{\lambda_1 + \lambda_2}\cdot\frac{1}{\lambda_1 + \mu_2}.
> $$

* **Bước 1: Thiết lập không gian trạng thái và ma trận sinh $Q$.**
  Định nghĩa các trạng thái: $0$ (chưa ai đến), $1$ (người 1 đang đợi), $2$ (người 2 đang đợi), $\text{Meet}$ (gặp nhau — hấp thụ), $\text{Miss}$ (lỡ hẹn — hấp thụ). Theo **Định nghĩa kiến tạo của Xích Markov thời gian liên tục**, ma trận cường độ chuyển $Q$ trên thứ tự $(0, 1, 2, \text{Meet}, \text{Miss})$ là:
  
  $$
  Q = \begin{pmatrix}
  -(\lambda_1 + \lambda_2) & \lambda_1 & \lambda_2 & 0 & 0 \\
  0 & -(\lambda_2 + \mu_1) & 0 & \lambda_2 & \mu_1 \\
  0 & 0 & -(\lambda_1 + \mu_2) & \lambda_1 & \mu_2 \\
  0 & 0 & 0 & 0 & 0 \\
  0 & 0 & 0 & 0 & 0
  \end{pmatrix}.
  $$
* **Bước 2: Giải các cuộc đua nối tiếp trên xích nhúng $\widetilde{P}$.**
  Áp dụng **Cực tiểu và cạnh tranh của các biến phân phối mũ**:
  * Tại trạng thái $0$: cuộc đua giữa $X_1$ và $X_2$ cho tốc độ rời $\nu_0 = \lambda_1 + \lambda_2$, xác suất nhảy $p_{01} = \frac{\lambda_1}{\lambda_1 + \lambda_2}$ và $p_{02} = \frac{\lambda_2}{\lambda_1 + \lambda_2}$.
  * Tại trạng thái $1$: cuộc đua giữa thời gian người 2 đến ($\text{Exp}(\lambda_2)$) và thời gian người 1 bỏ về ($\text{Exp}(\mu_1)$) cho tốc độ rời $\nu_1 = \lambda_2 + \mu_1$, xác suất nhảy $p_{1, \text{Meet}} = \frac{\lambda_2}{\lambda_2 + \mu_1}$ và $p_{1, \text{Miss}} = \frac{\mu_1}{\lambda_2 + \mu_1}$.
  * Tại trạng thái $2$: đối xứng với trạng thái $1$, $\nu_2 = \lambda_1 + \mu_2$, $p_{2, \text{Meet}} = \frac{\lambda_1}{\lambda_1 + \mu_2}$.
* **Bước 3: Tính xác suất hấp thụ và thời gian dừng trung bình.**
  * Xác suất hấp thụ tại $\text{Meet}$ từ $0$ là $h_0 = p_{01} p_{1, \text{Meet}} + p_{02} p_{2, \text{Meet}}$.
  * Kỳ vọng thời gian hấp thụ $\mathbb{E}_0[\tau]$ bằng tổng kỳ vọng thời gian lưu tại $0$ ($\mathbb{E}[T_0] = \frac{1}{\nu_0}$) cộng với kỳ vọng có điều kiện thời gian lưu tại trạng thái kế tiếp ($p_{01}\frac{1}{\nu_1} + p_{02}\frac{1}{\nu_2}$).

## III.4. Biến thể 4: Thời gian đến gồm nhiều chặng (Gamma và Hypoexponential)

> [!prp] (Cuộc đua nhiều chặng và phân phối Hypoexponential)
> 1. **Hai người di chuyển qua $n$ và $m$ chặng cùng tốc độ $\lambda$:** Thời điểm đến là $X_1 \sim \text{Gamma}(n, \lambda)$ và $X_2 \sim \text{Gamma}(m, \lambda)$ độc lập. Nếu người đến trước chờ vô hạn (tính xác suất ai đến trước), xác suất người 1 đến trước người 2 là:
> 
> $$
> \mathbb{P}(X_1 < X_2) = \sum_{j=n}^{n+m-1} \binom{n+m-1}{j}\left(\frac{1}{2}\right)^{n+m-1}.
> $$
> 
> 2. **Di chuyển qua các chặng khác tốc độ $\lambda_1, \dots, \lambda_k$ đôi một phân biệt:** Thời điểm đến của người 1 là $X_1 = \sum_{r=1}^k Z_r$ ($Z_r \sim \text{Exp}(\lambda_r)$ độc lập) và người 2 đến theo $X_2 \sim \text{Exp}(\mu)$ độc lập, chờ trong $w$ đơn vị thời gian. Xác suất gặp nhau tính qua tích phân hàm đuôi Hypoexponential:
> 
> $$
> \mathbb{P}(|X_1 - X_2| \le w) = \int_0^\infty \big[\mathbb{P}(X_2 > t - w) - \mathbb{P}(X_2 > t + w)\big] f_{X_1}(t)\,dt,
> $$
> 
> với quy ước $\mathbb{P}(X_2 > u) = 1$ khi $u < 0$.

* **Bước 1: Đưa phân phối Gamma về bài toán đếm Poisson.**
  Biểu diễn $X_1 = S_n^{(1)}$ và $X_2 = S_m^{(2)}$ là thời điểm sự kiện thứ $n$ và thứ $m$ của hai quá trình Poisson độc lập có tốc độ $\lambda_1, \lambda_2$. Áp dụng trực tiếp mệnh đề **Hai quá trình Poisson độc lập: $n$ sự kiện của quá trình này trước $m$ sự kiện của quá trình kia** với $p = \frac{\lambda_1}{\lambda_1 + \lambda_2}$ (khi $\lambda_1 = \lambda_2 = \lambda$ thì $p = q = \frac{1}{2}$).
* **Bước 2: Xử lý ngưỡng chờ hữu hạn $w$ bằng phương pháp pha CTMC.**
  Khi $X_1 \sim \text{Gamma}(n, \lambda_1)$, $X_2 \sim \text{Gamma}(m, \lambda_2)$ và có ngưỡng chờ hữu hạn $w$, không còn tính không nhớ trực tiếp của $X_1, X_2$. Ta phân rã thành CTMC trên không gian pha $(i, j) \in \{0, \dots, n\} \times \{0, \dots, m\}$ biểu thị số chặng mỗi người đã hoàn thành:
  * Khi quá trình chạm biên $\{n\} \times \{j\}$ ($j < m$): người 1 đã đến nơi trong khi người 2 còn $m - j$ chặng. Thời gian còn lại của người 2 tuân theo $\text{Gamma}(m - j, \lambda_2)$.
  * Người 1 gặp được người 2 trong thời gian chờ $w_1$ khi và chỉ khi tổng $m - j$ chặng còn lại của người 2 không vượt quá $w_1$, tức sự kiện thứ $m - j$ của quá trình Poisson tốc độ $\lambda_2$ xảy ra trước $w_1$:
  
  $$
  \mathbb{P}\big(\text{Gamma}(m - j, \lambda_2) \le w_1\big) = 1 - \sum_{r=0}^{m-j-1} e^{-\lambda_2 w_1}\frac{(\lambda_2 w_1)^r}{r!}.
  $$

## III.5. Biến thể 5: Thời gian đến rời rạc (Lưới thời gian và Phân phối Hình học)

> [!prp] (Xác suất gặp nhau trên lưới thời gian rời rạc)
> Giả sử thời gian chia thành các bước nguyên $k \in \{1, 2, \dots\}$. Hai người độc lập xuất hiện tại các bước $G_1 \sim \text{Geom}(p_1)$ và $G_2 \sim \text{Geom}(p_2)$ ($q_i = 1 - p_i$). Người đến trước chờ tối đa $w_i \in \mathbb{N}$ bước thời gian (nếu hai người đến cùng một bước $G_1 = G_2$, họ luôn gặp nhau). Xác suất hai người gặp nhau là:
> 
> $$
> \mathbb{P}(\text{gặp nhau}) = \frac{p_1 p_2}{1 - q_1 q_2} + \frac{p_1 q_2}{1 - q_1 q_2}\big(1 - q_2^{w_1}\big) + \frac{p_2 q_1}{1 - q_1 q_2}\big(1 - q_1^{w_2}\big).
> $$

* **Bước 1: Phân hoạch thành 3 biến cố rời nhau trên $\mathbb{N}^+ \times \mathbb{N}^+$.**
  Khác với trường hợp liên tục, trong mô hình rời rạc xác suất hai người đến đồng thời là dương:
  
  $$
  \mathbb{P}(G_1 = G_2) = \sum_{k=1}^\infty q_1^{k-1} p_1 \cdot q_2^{k-1} p_2 = \frac{p_1 p_2}{1 - q_1 q_2}.
  $$
* **Bước 2: Áp dụng bổ đề cực tiểu và tính không nhớ của phân phối Hình học.**
  Theo **Cực tiểu của các biến hình học**, $\mathbb{P}(G_1 < G_2) = \frac{p_1 q_2}{1 - q_1 q_2}$ và $\mathbb{P}(G_2 < G_1) = \frac{p_2 q_1}{1 - q_1 q_2}$. Trên biến cố $\{G_1 < G_2\}$, nhờ **Tính không nhớ và đặc trưng của phân phối hình học**, độ trễ $G_2 - G_1$ tuân theo $\text{Geom}(p_2)$ và độc lập với $G_1$, nên:
  
  $$
  \mathbb{P}(G_2 - G_1 \le w_1 \mid G_1 < G_2) = 1 - \mathbb{P}(G_2 - G_1 > w_1) = 1 - q_2^{w_1}.
  $$
* **Bước 3: Xấp xỉ liên tục khi chia mịn lưới.**
  Đặt $p_1 = \frac{\lambda_1}{n}$, $p_2 = \frac{\lambda_2}{n}$ và ngưỡng chờ $w_i^{(n)} = \lfloor n w_i \rfloor$. Khi $n \to \infty$, số hạng đồng thời $\frac{p_1 p_2}{1 - q_1 q_2} \to 0$, $\frac{p_1 q_2}{1 - q_1 q_2} \to \frac{\lambda_1}{\lambda_1 + \lambda_2}$, và $q_2^{\lfloor n w_1 \rfloor} \to e^{-\lambda_2 w_1}$, hội tụ chính xác về công thức của Biến thể 2.

# IV. Ví dụ tổng hợp và Phân loại các dạng câu hỏi trọng tâm

> [!exm] (Ví dụ tổng hợp: Bài toán cuộc hẹn đa chế độ)
> Hai nhân viên $A$ và $B$ hẹn gặp tại sảnh tòa nhà trong khung giờ từ $0$ đến $T = 60$ phút. Xét bài toán qua 4 kịch bản mô hình hóa:
> 
> 1. **Kịch bản A (Phân bố đều cổ điển):** $X_A, X_B \overset{\text{i.i.d.}}{\sim} U(0, 60)$, mỗi người chỉ đợi $w = 15$ phút.
>    Áp dụng công thức ở mục III.1 với $n = 2$, $\frac{w}{T} = \frac{15}{60} = \frac{1}{4}$:
>    
>    $$
>    \mathbb{P}(|X_A - X_B| \le 15) = 2\left(\frac{1}{4}\right) - \left(\frac{1}{4}\right)^2 = \frac{7}{16} = 0.4375.
>    $$
> 
> 2. **Kịch bản B (Mở rộng 3 người phân bố đều):** Thêm nhân viên $C$ độc lập $X_C \sim U(0, 60)$, cùng quy tắc đợi $w = 15$ phút.
>    Áp dụng công thức ở mục III.1 với $n = 3$, $\frac{w}{T} = \frac{1}{4}$:
>    
>    $$
>    \mathbb{P}\big(X_{(3)} - X_{(1)} \le 15\big) = 3\left(\frac{1}{4}\right)^2 - 2\left(\frac{1}{4}\right)^3 = \frac{3}{16} - \frac{2}{64} = \frac{5}{32} \approx 0.15625.
>    $$
> 
> 3. **Kịch bản C (Thời gian đến phân phối Mũ):** Thời gian đến trễ của $A$ và $B$ tuân theo $\text{Exp}(\lambda_A)$ và $\text{Exp}(\lambda_B)$ với trung bình lần lượt là $20$ phút ($\lambda_A = \frac{1}{20}$) và $30$ phút ($\lambda_B = \frac{1}{30}$); $A$ đợi tối đa $15$ phút, $B$ đợi tối đa $10$ phút.
>    Áp dụng công thức ở mục III.2:
>    
>    $$
>    \mathbb{P}(\text{gặp nhau}) = \frac{1/20}{1/20 + 1/30}\big(1 - e^{-15/30}\big) + \frac{1/30}{1/20 + 1/30}\big(1 - e^{-10/20}\big) = \frac{3}{5}(1 - e^{-0.5}) + \frac{2}{5}(1 - e^{-0.5}) = 1 - e^{-0.5} \approx 0.3935.
>    $$
> 
> 4. **Kịch bản D (Thời gian chờ ngẫu nhiên - CTMC):** Giữ tốc độ đến $\lambda_A = \frac{1}{20}$, $\lambda_B = \frac{1}{30}$, nhưng thời gian kiên nhẫn của $A$ và $B$ lần lượt tuân theo $\text{Exp}(\mu_A)$ với trung bình $15$ phút ($\mu_A = \frac{1}{15}$) và $\text{Exp}(\mu_B)$ với trung bình $10$ phút ($\mu_B = \frac{1}{10}$).
>    Áp dụng công thức mục III.3:
>    
>    $$
>    \mathbb{P}_0(\text{Meet}) = \frac{3}{5}\cdot\frac{1/30}{1/30 + 1/15} + \frac{2}{5}\cdot\frac{1/20}{1/20 + 1/10} = \frac{3}{5}\cdot\frac{1}{3} + \frac{2}{5}\cdot\frac{1}{3} = \frac{1}{3} \approx 0.3333.
>    $$
>    
>    Kỳ vọng thời gian từ lúc bắt đầu đến khi kết thúc cuộc hẹn (gặp hoặc lỡ) là:
>    
>    $$
>    \mathbb{E}_0[\tau] = \frac{1}{1/20 + 1/30} + \frac{3}{5}\cdot\frac{1}{1/30 + 1/15} + \frac{2}{5}\cdot\frac{1}{1/20 + 1/10} = 12 + \frac{3}{5}(10) + \frac{2}{5}\left(\frac{20}{3}\right) = 20.67 \text{ phút}.
>    $$

> [!obs] (Bảng tổng kết các dạng câu hỏi và phương pháp giải tương ứng)
> $$
> \begin{array}{|l|l|l|}
> \hline
> \textbf{Dạng câu hỏi} & \textbf{Công cụ lý thuyết áp dụng} & \textbf{Công thức / Kỹ thuật giải cốt lõi} \\
> \hline
> \begin{array}{@{}l@{}}\textbf{1. Xác suất gặp nhau}\\\text{(2 người hoặc } n \text{ người)}\end{array} & \begin{array}{@{}l@{}}\text{Thống kê thứ tự biến đều (Mục I)}\\ \text{hoặc Cạnh tranh Mũ (Mục I)}\end{array} & \begin{array}{@{}l@{}}\text{Đều: } \mathbb{P}(X_{(n)} - X_{(1)} \le w) \text{ trên } \Delta_T.\\ \text{Mũ: } \sum \mathbb{P}(\text{đến trước}) \cdot \mathbb{P}(\text{phần dư} \le w).\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\textbf{2. Xác suất một người}\\\textbf{phải chờ quá } c \text{ phút}\end{array} & \begin{array}{@{}l@{}}\text{Tính không nhớ (Mục I) hoặc}\\ \text{Mật độ thống kê thứ tự (Mục I)}\end{array} & \begin{array}{@{}l@{}}\text{Tính } \mathbb{P}(X_{(2)} - X_{(1)} > c \text{ và } X_{(1)} = X_i)\\ \text{qua tích phân trên } \Delta_T \text{ hoặc đuôi } e^{-\lambda_j c}.\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\textbf{3. Thời gian chờ trung bình}\\\textbf{của người đến trước}\end{array} & \begin{array}{@{}l@{}}\text{Kỳ vọng hàm của } (X_{(1)}, X_{(2)})\\ \text{hoặc Cạnh tranh Mũ}\end{array} & \begin{array}{@{}l@{}}W_{\text{wait}} = \min\big(|X_1 - X_2|,\, W_{\text{người đến trước}}\big);\\ \text{với Mũ: } \mathbb{E}[W_{\text{wait}} \mid X_1 < X_2] = \frac{1 - e^{-(\lambda_2 + \mu_1)w_1}}{\lambda_2 + \mu_1}.\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\textbf{4. Thời điểm gặp nhau}\\\textbf{trung bình } \mathbb{E}[X_{(2)} \mid \text{Meet}]\end{array} & \begin{array}{@{}l@{}}\text{Kỳ vọng có điều kiện và}\\ \text{Kỳ vọng hấp thụ CTMC (Mục I)}\end{array} & \begin{array}{@{}l@{}}\text{Tính } \dfrac{\mathbb{E}[X_{(2)} \cdot \mathbb{1}_{\text{Meet}}]}{\mathbb{P}(\text{Meet})} \text{ hoặc giải hệ}\\ \text{phương trình tuyến tính } Q \text{ trên các pha.}\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\textbf{5. Tìm ngưỡng chờ tối ưu } w^*\\\text{(cân bằng chi phí chờ \& lỡ)}\end{array} & \begin{array}{@{}l@{}}\text{Tỷ lệ rủi ro (Hazard rate) và}\\ \text{Điều kiện cực trị bậc nhất}\end{array} & \begin{array}{@{}l@{}}\text{Tối tiểu hóa } c_{\text{wait}}\mathbb{E}[W_{\text{wait}}] + c_{\text{miss}}\mathbb{P}(\text{Miss})\\ \text{bằng cách đạo hàm theo } w \text{ và cho bằng } 0.\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\textbf{6. Nhiều chặng di chuyển}\\\text{(Gamma / Hypoexponential)}\end{array} & \begin{array}{@{}l@{}}\text{Đua } n \text{ vs } m \text{ sự kiện Poisson}\\ \text{và Đuôi Hypoexponential (Mục I)}\end{array} & \begin{array}{@{}l@{}}\text{Chuyển sang bài toán đếm Poisson hoặc}\\ \text{phân rã không gian pha CTMC } (i, j).\end{array} \\
> \hline
> \end{array}
> $$