
# Nguồn Rời rạc Không nhớ và Đặc trưng Lượng tin Mẫu

> [!rem] (Bảng Chữ cái Nguồn, Bảng Chữ cái Nhị phân, Giá của Phân phối và Biến Chỉ thị)
> 1. **Bảng chữ cái nguồn (*source alphabet*):** Là một tập hợp khác rỗng hữu hạn $\mathcal{X}$ chứa các ký hiệu sơ cấp phát ra từ nguồn tin. Với mỗi số nguyên dương $n \ge 1$, **không gian chuỗi nguồn độ dài $n$** là tích Descartes $\mathcal{X}^n = \underbrace{\mathcal{X} \times \dots \times \mathcal{X}}_{n \text{ lần}}$, mỗi phần tử được ký hiệu gọn là $x^n = (x_1, \dots, x_n) \in \mathcal{X}^n$; tập tất cả các chuỗi nguồn độ dài hữu hạn là $\mathcal{X}^* = \bigcup_{n=1}^\infty \mathcal{X}^n$.
> 2. **Bảng chữ cái nhị phân (*binary alphabet*):** Là tập hợp hai ký hiệu bit $\{0, 1\}$ dùng để biểu diễn các chỉ số thông điệp dưới dạng chuỗi nhị phân.
> 3. **Giá của phân phối (*support*):** Cho biến ngẫu nhiên rời rạc $X$ trên bảng chữ cái nguồn $\mathcal{X}$ với hàm khối xác suất $P_X$, giá của $P_X$ là tập con gồm các ký hiệu có xác suất xuất hiện dương ngặt:
>    $$\operatorname{supp}(P_X) = \big\{ x \in \mathcal{X} : P_X(x) > 0 \big\}.$$
> 4. **Biến ngẫu nhiên chỉ thị (*indicator random variable*):** Với một biến cố $A$ bất kỳ trên không gian mẫu $\Omega$, biến chỉ thị $\mathbb{I}_A : \Omega \to \{0, 1\}$ nhận giá trị $\mathbb{I}_A(\omega) = 1$ nếu $\omega \in A$ và $\mathbb{I}_A(\omega) = 0$ nếu $\omega \notin A$, thỏa mãn $\mathbb{E}[\mathbb{I}_A] = \mathbb{P}(A)$.

> [!def] (Nguồn Rời rạc Không nhớ và Ký hiệu Hội tụ)
> 1. Một **nguồn rời rạc không nhớ** (*discrete memoryless source* - DMS) là một dãy các biến ngẫu nhiên độc lập và cùng phân phối $X_1, X_2, \dots$ nhận giá trị trên cùng bảng chữ cái hữu hạn $\mathcal{X}$ với hàm khối xác suất $P_X(x) = \mathbb{P}(X_i = x)$. Với mỗi độ dài khối $n \ge 1$, phân phối đồng thời của vector mẫu $X^n = (X_1, \dots, X_n) \in \mathcal{X}^n$ thỏa mãn:
>    $$P_{X^n}(x^n) = \prod_{i=1}^n P_X(x_i), \qquad \forall x^n = (x_1, \dots, x_n) \in \mathcal{X}^n.$$
> 2. Dãy biến ngẫu nhiên $(Z_n)_{n \ge 1}$ được gọi là **hội tụ theo xác suất** về biến ngẫu nhiên $Z$, ký hiệu $Z_n \xrightarrow{p} Z$, nếu:
>    $$\lim_{n \to \infty} \mathbb{P}\big(|Z_n - Z| \ge \epsilon\big) = 0, \qquad \forall \epsilon > 0.$$
> 3. Với dãy số thực $(a_n)_{n \ge 1}$, ký hiệu $a_n = o(1)$ biểu thị $\lim_{n \to \infty} a_n = 0$.

> [!lem] (Đặc trưng Moment và Tính Bị chặn của Lượng tin Tự thân Mẫu)
> Cho $X$ là biến ngẫu nhiên rời rạc trên bảng chữ cái hữu hạn $\mathcal{X}$ với hàm khối xác suất $P_X$. Ký hiệu $\mathcal{S} = \operatorname{supp}(P_X)$ và đặt $p_{\min} = \min_{x \in \mathcal{S}} P_X(x) > 0$. Xét biến ngẫu nhiên lượng tin tự thân $I(X) = \log_2 \frac{1}{P_X(X)}$ (xác định hầu chắc chắn trên $\mathcal{S}$). Khi đó:
> 1. $\mathbb{E}[I(X)] = H(X)$ (**Entropy Shannon của Biến Ngẫu nhiên Rời rạc**).
> 2. $0 \le I(X) \le M$ hầu chắc chắn, với hằng số hữu hạn $M = \log_2 \frac{1}{p_{\min}} \in [0, \infty)$.
> 3. Phương sai $\sigma_I^2 = \operatorname{Var}(I(X)) \le \frac{M^2}{4} < \infty$.

> [!prf]
> 1. Theo định nghĩa **Entropy Shannon của Biến Ngẫu nhiên Rời rạc**:
>    $$\mathbb{E}[I(X)] = \sum_{x \in \mathcal{S}} P_X(x) \log_2 \frac{1}{P_X(x)} = H(X).$$
> 2. Với mọi $x \in \mathcal{S}$, ta có $p_{\min} \le P_X(x) \le 1$. Vì hàm $p \mapsto \log_2 \frac{1}{p}$ nghịch biến ngặt trên $(0, 1]$, suy ra:
>    $$0 = \log_2 \frac{1}{1} \le \log_2 \frac{1}{P_X(x)} \le \log_2 \frac{1}{p_{\min}} = M.$$
>    Do $\mathbb{P}(X \in \mathcal{S}) = 1$, nên $0 \le I(X) \le M$ hầu chắc chắn.
> 3. Vì $I(X) \in [0, M]$ hầu chắc chắn, độ lệch khỏi trung điểm $\frac{M}{2}$ thỏa mãn $\big|I(X) - \frac{M}{2}\big| \le \frac{M}{2}$. Sử dụng tính chất cực tiểu của kỳ vọng đối với độ lệch bình phương trung bình:
>    $$\begin{aligned}
>    \sigma_I^2 = \operatorname{Var}(I(X)) &= \inf_{c \in \mathbb{R}} \mathbb{E}\big[(I(X) - c)^2\big] \\
>    &\le \mathbb{E}\left[\left(I(X) - \frac{M}{2}\right)^2\right] \le \frac{M^2}{4} < \infty.
>    \end{aligned}$$

> [!rem] (Độ Phân tán Thông tin và Vai trò của Giả thiết Bảng Chữ cái Hữu hạn)
> 1. **Độ phân tán thông tin (*Varentropy*):** Đại lượng $\sigma_I^2 = \operatorname{Var}(I(X)) = \sum_{x \in \mathcal{S}} P_X(x) \big(\log_2 \frac{1}{P_X(x)} - H(X)\big)^2$ đo lường mức độ dao động của lượng tin tự thân quanh giá trị trung bình $H(X)$. Khi $X$ tuân theo phân phối đều trên $\mathcal{S}$ hoặc là biến tất định, mọi kết cục có xác suất dương đều mang cùng một lượng tin nên $\sigma_I^2 = 0$.
> 2. **Cầu nối sang chặn tập trung hàm mũ:** Nếu bảng chữ cái $\mathcal{X}$ vô hạn đếm được, xác suất $P_X(x)$ có thể tiến về $0$ nhanh tùy ý, làm cho lượng tin tự thân $I(X) = \log_2 \frac{1}{P_X(X)}$ không bị chặn trên (thậm chí có thể có phương sai vô hạn). Giả thiết $|\mathcal{X}| < \infty$ bảo đảm $p_{\min} > 0$, nhờ đó $I(X)$ bị chặn trên đoạn $[0, M]$ và thỏa mãn điều kiện áp dụng trực tiếp **Bất đẳng thức Hoeffding**.

# Chặn Đuôi Đa thức qua Moment Bậc Thấp

> [!obs] (Hệ thống Bất đẳng thức Tập trung theo Giả thiết Moment)
> Khi định lượng xác suất độ lệch $|\hat{\mu}_n - \mu| \ge u$ của trung bình mẫu $\hat{\mu}_n = \frac{1}{n}\sum_{i=1}^n X_i$ khỏi kỳ vọng $\mu$, các bất đẳng thức tập trung được phân loại theo độ mạnh của giả thiết khả tích:
> * **Giả thiết moment bậc nhất ($\mathbb{E}|X| < \infty$):** **Bất đẳng thức Markov** cung cấp chặn trên tuyến tính theo $u^{-1}$.
> * **Giả thiết moment bậc hai ($\operatorname{Var}(X) = \sigma^2 < \infty$):** **Bất đẳng thức Chebyshev** cải thiện tốc độ suy giảm đuôi thành hàm lũy thừa $u^{-2}$.
> * **Giả thiết hàm sinh moment hữu hạn cục bộ ($|t| < 1/\alpha$):** **Chặn Chernoff**, phân lớp **biến ngẫu nhiên dưới-mũ** (*sub-exponential*, tiêu biểu là phân phối $\chi^2_n$) và **Bất đẳng thức Bernstein** kết hợp thông tin phương sai $\sigma^2$ với tốc độ suy giảm hàm mũ ở vùng lệch nhỏ và tuyến tính ở vùng lệch lớn.
> * **Giả thiết hàm sinh moment hữu hạn toàn cục ($t \in \mathbb{R}$):** Phân lớp **biến ngẫu nhiên dưới-Gauss** (*sub-Gaussian*) và **Bất đẳng thức Hoeffding** (cho biến ngẫu nhiên bị chặn) đạt tốc độ suy giảm hàm mũ chuẩn tắc $\exp(-c n u^2)$ trên toàn trục thực.

> [!thm] (Bất đẳng thức Markov)
> Cho $Y$ là biến ngẫu nhiên không âm ($Y \ge 0$ hầu chắc chắn) có kỳ vọng hữu hạn $\mathbb{E}[Y] < \infty$. Với mọi hằng số thực $t > 0$:
> $$\mathbb{P}(Y \ge t) \le \frac{\mathbb{E}[Y]}{t}.$$

> [!prf]
> Cố định $t > 0$ và xét biến ngẫu nhiên chỉ thị $\mathbb{I}_{\{Y \ge t\}} \in \{0, 1\}$ của biến cố $\{Y \ge t\}$. Tại mọi kết cục mẫu:
> * Nếu $Y < t$, thì $t\,\mathbb{I}_{\{Y \ge t\}} = 0 \le Y$ (do giả thiết $Y \ge 0$).
> * Nếu $Y \ge t$, thì $t\,\mathbb{I}_{\{Y \ge t\}} = t \le Y$.
>
> Suy ra bất đẳng thức điểm $t\,\mathbb{I}_{\{Y \ge t\}} \le Y$ đúng hầu chắc chắn. Lấy kỳ vọng hai vế bằng tính đơn điệu và tuyến tính của toán tử kỳ vọng:
> $$\begin{aligned}
> \mathbb{E}[Y] &\ge \mathbb{E}\big[t\,\mathbb{I}_{\{Y \ge t\}}\big] \\
> &= t\,\mathbb{E}\big[\mathbb{I}_{\{Y \ge t\}}\big] = t\,\mathbb{P}(Y \ge t).
> \end{aligned}$$
> Chia hai vế cho $t > 0$, ta thu được $\mathbb{P}(Y \ge t) \le \frac{\mathbb{E}[Y]}{t}$.

> [!thm] (Bất đẳng thức Chebyshev)
> Cho $Z$ là biến ngẫu nhiên có kỳ vọng $\mu = \mathbb{E}[Z]$ và phương sai hữu hạn $\sigma^2 = \operatorname{Var}(Z) \in (0, \infty)$. Với mọi hằng số thực $u > 0$ và $k > 0$:
> $$\begin{gathered}
> \mathbb{P}\big(|Z - \mu| \ge u\big) \le \frac{\sigma^2}{u^2}, \\
> \mathbb{P}\big(|Z - \mu| \ge k\sigma\big) \le \frac{1}{k^2}.
> \end{gathered}$$

> [!prf]
> Vì hàm $w \mapsto w^2$ đồng biến ngặt trên $[0, \infty)$, hai biến cố $\{|Z - \mu| \ge u\}$ và $\{(Z - \mu)^2 \ge u^2\}$ trùng nhau trên toàn không gian mẫu. Áp dụng **Bất đẳng thức Markov** cho biến ngẫu nhiên không âm $Y = (Z - \mu)^2 \ge 0$ có kỳ vọng $\mathbb{E}[Y] = \sigma^2$ tại ngưỡng $t = u^2 > 0$:
> $$\begin{aligned}
> \mathbb{P}\big(|Z - \mu| \ge u\big) &= \mathbb{P}\big((Z - \mu)^2 \ge u^2\big) \\
> &\le \frac{\mathbb{E}\big[(Z - \mu)^2\big]}{u^2} = \frac{\sigma^2}{u^2}.
> \end{aligned}$$
> Thay $u = k\sigma > 0$ vào bất đẳng thức trên, ta thu được $\mathbb{P}\big(|Z - \mu| \ge k\sigma\big) \le \frac{\sigma^2}{(k\sigma)^2} = \frac{1}{k^2}$.

> [!cor] (Chặn Đa thức cho Trung bình Mẫu và Luật Số lớn Yếu)
> Cho $X_1, \dots, X_n$ là các biến ngẫu nhiên độc lập có cùng kỳ vọng $\mu$ và cùng phương sai hữu hạn $\sigma^2$. Với trung bình mẫu $\hat{\mu}_n = \frac{1}{n}\sum_{i=1}^n X_i$ và mọi $u > 0$:
> $$\mathbb{P}\big(|\hat{\mu}_n - \mu| \ge u\big) \le \frac{\sigma^2}{n u^2}.$$
> Đặc biệt, với mọi $\delta \in (0, 1)$, xác suất để $|\hat{\mu}_n - \mu| \le \frac{\sigma}{\sqrt{n\delta}}$ đạt ít nhất $1 - \delta$, và $\hat{\mu}_n \xrightarrow{p} \mu$ khi $n \to \infty$ (**Luật Số lớn Yếu**).

> [!prf]
> Bằng tính tuyến tính của kỳ vọng và tính độc lập của $X_1, \dots, X_n$, kỳ vọng và phương sai của $\hat{\mu}_n$ là:
> $$\begin{aligned}
> \mathbb{E}[\hat{\mu}_n] &= \frac{1}{n}\sum_{i=1}^n \mathbb{E}[X_i] = \frac{1}{n}(n\mu) = \mu, \\
> \operatorname{Var}(\hat{\mu}_n) &= \frac{1}{n^2}\sum_{i=1}^n \operatorname{Var}(X_i) = \frac{1}{n^2}(n\sigma^2) = \frac{\sigma^2}{n}.
> \end{aligned}$$
> Áp dụng **Bất đẳng thức Chebyshev** cho biến $\hat{\mu}_n$ với phương sai $\frac{\sigma^2}{n}$:
> $$\mathbb{P}\big(|\hat{\mu}_n - \mu| \ge u\big) \le \frac{\operatorname{Var}(\hat{\mu}_n)}{u^2} = \frac{\sigma^2}{n u^2}.$$
> Đặt $\frac{\sigma^2}{n u^2} = \delta \iff u = \frac{\sigma}{\sqrt{n\delta}}$, chuyển sang biến cố đối ta có $\mathbb{P}\big(|\hat{\mu}_n - \mu| < \frac{\sigma}{\sqrt{n\delta}}\big) \ge 1 - \delta$. Cuối cùng, với mọi $u > 0$ cố định:
> $$\lim_{n \to \infty} \mathbb{P}\big(|\hat{\mu}_n - \mu| \ge u\big) \le \lim_{n \to \infty} \frac{\sigma^2}{n u^2} = 0,$$
> chứng tỏ $\hat{\mu}_n \xrightarrow{p} \mu$.

> [!rem] (Tổng quát hóa qua Moment Trung tâm Bậc $p$)
> Với mọi $p > 0$ sao cho $\mathbb{E}|Z - \mu|^p < \infty$, áp dụng **Bất đẳng thức Markov** cho biến không âm $|Z - \mu|^p$ tại ngưỡng $u^p > 0$ cho ta chặn đa thức bậc $p$:
> $$\begin{aligned}
> \mathbb{P}\big(|Z - \mu| \ge u\big) &= \mathbb{P}\big(|Z - \mu|^p \ge u^p\big) \\
> &\le \frac{\mathbb{E}\big[|Z - \mu|^p\big]}{u^p}, \qquad \forall u > 0.
> \end{aligned}$$
> Để đạt được tốc độ suy giảm nhanh hơn mọi lũy thừa $u^{-p}$, cần kiểm soát đồng thời tất cả các bậc moment thông qua hàm sinh moment.

# Phương pháp Chernoff và Phân lớp Dưới-Mũ (Sub-Exponential)

> [!def] (Hàm Sinh Moment và Hàm Sinh Cumulant)
> Cho biến ngẫu nhiên $X$. Trên miền các điểm $t \in \mathbb{R}$ sao cho $\mathbb{E}[e^{tX}] < \infty$:
> 1. **Hàm sinh moment** (*Moment Generating Function* - MGF) của $X$ được định nghĩa bởi:
>    $$M_X(t) = \mathbb{E}\big[e^{tX}\big].$$
> 2. **Hàm sinh cumulant** (*Cumulant Generating Function* - CGF) của $X$ được định nghĩa bởi:
>    $$K_X(t) = \ln M_X(t) = \ln \mathbb{E}\big[e^{tX}\big].$$

> [!thm] (Chặn Chernoff - Chernoff Bound)
> Cho $X$ là biến ngẫu nhiên có kỳ vọng $\mu = \mathbb{E}[X]$ và hàm sinh moment $M_X(t)$ hữu hạn trên đoạn $[-b, b]$ với $b > 0$. Với mọi ngưỡng lệch $u > 0$:
> $$\begin{aligned}
> \mathbb{P}\big(X - \mu \ge u\big) &\le \inf_{0 \le t \le b} e^{-tu}\,\mathbb{E}\big[e^{t(X - \mu)}\big] \\
> &= \inf_{0 \le t \le b} e^{-t(u + \mu)} M_X(t).
> \end{aligned}$$

> [!prf]
> Tại $t = 0$, vế phải bằng $e^0 \mathbb{E}[e^0] = 1 \ge \mathbb{P}(X - \mu \ge u)$. Với mọi $t \in (0, b]$ cố định, vì hàm mũ $w \mapsto e^{tw}$ đồng biến ngặt trên $\mathbb{R}$, biến cố $\{X - \mu \ge u\}$ trùng với biến cố $\{e^{t(X - \mu)} \ge e^{tu}\}$. Áp dụng **Bất đẳng thức Markov** cho biến ngẫu nhiên dương $Y = e^{t(X - \mu)} > 0$ tại ngưỡng $e^{tu} > 0$:
> $$\begin{aligned}
> \mathbb{P}\big(X - \mu \ge u\big) &= \mathbb{P}\Big(e^{t(X - \mu)} \ge e^{tu}\Big) \\
> &\le \frac{\mathbb{E}\big[e^{t(X - \mu)}\big]}{e^{tu}} \\
> &= e^{-tu}\,\mathbb{E}\big[e^{t(X - \mu)}\big] = e^{-t(u + \mu)} M_X(t).
> \end{aligned}$$
> Vì bất đẳng thức đúng với mọi $t \in [0, b]$ trong khi vế trái không phụ thuộc vào $t$, lấy infimum vế phải theo $t \in [0, b]$ ta thu được chặn trên cần chứng minh.

> [!def] (Biến Ngẫu nhiên Dưới-Mũ - Sub-Exponential)
> Một biến ngẫu nhiên $X$ có kỳ vọng $\mu = \mathbb{E}[X]$ được gọi là **dưới-mũ** với cặp tham số $(\nu, \alpha)$ ($\nu > 0, \alpha > 0$), ký hiệu $X \sim \mathrm{SubExp}(\nu, \alpha)$, nếu hàm sinh moment định tâm thỏa mãn:
> $$\mathbb{E}\Big[\exp\big(t(X - \mu)\big)\Big] \le \exp\left(\frac{\nu^2 t^2}{2}\right), \qquad \forall |t| < \frac{1}{\alpha}.$$

> [!thm] (Chặn Đuôi Hai Chế độ của Biến Dưới-Mũ)
> Cho $X \sim \mathrm{SubExp}(\nu, \alpha)$ với kỳ vọng $\mu$. Với mọi $u > 0$:
> $$\mathbb{P}\big(X - \mu \ge u\big) \le \begin{cases} \exp\left(-\dfrac{u^2}{2\nu^2}\right) & \text{nếu } 0 < u \le \dfrac{\nu^2}{\alpha}, \\[10pt] \exp\left(-\dfrac{u}{2\alpha}\right) & \text{nếu } u > \dfrac{\nu^2}{\alpha}. \end{cases}$$
> Kết hợp cả hai phía, ta có chặn đuôi đối xứng:
> $$\mathbb{P}\big(|X - \mu| \ge u\big) \le 2\exp\left(-\frac{1}{2}\min\left\{\frac{u^2}{\nu^2}, \, \frac{u}{\alpha}\right\}\right).$$

> [!prf]
> **Bước 1: Chứng minh chặn đuôi trên.**
> Áp dụng **Chặn Chernoff - Chernoff Bound** trên miền ràng buộc $0 \le t < \frac{1}{\alpha}$ kết hợp với bất đẳng thức định nghĩa của $X \sim \mathrm{SubExp}(\nu, \alpha)$:
> $$\begin{aligned}
> \mathbb{P}\big(X - \mu \ge u\big) &\le \inf_{0 \le t < 1/\alpha} e^{-tu}\,\mathbb{E}\Big[\exp\big(t(X - \mu)\big)\Big] \\
> &\le \inf_{0 \le t < 1/\alpha} \exp\left(-tu + \frac{\nu^2 t^2}{2}\right).
> \end{aligned}$$
> Khảo sát hàm số $h(t) = -tu + \frac{\nu^2 t^2}{2}$ trên $[0, 1/\alpha)$: đạo hàm $h'(t) = -u + \nu^2 t = 0 \iff t^* = \frac{u}{\nu^2} > 0$, và $h''(t) = \nu^2 > 0$.
> * *Chế độ lệch nhỏ ($0 < u \le \frac{\nu^2}{\alpha}$):* Khi đó $t^* = \frac{u}{\nu^2} \le \frac{1}{\alpha}$ thuộc bao đóng $[0, 1/\alpha]$. Lấy $t = t^*$ (hoặc giới hạn trái $t \uparrow 1/\alpha$ khi $u = \nu^2/\alpha$), giá trị cực tiểu của $h(t)$ là:
>   $$h(t^*) = -\frac{u^2}{\nu^2} + \frac{\nu^2}{2}\left(\frac{u}{\nu^2}\right)^2 = -\frac{u^2}{2\nu^2}.$$
> * *Chế độ lệch lớn ($u > \frac{\nu^2}{\alpha}$):* Khi đó $t^* > \frac{1}{\alpha}$, nên $h'(t) < 0$ trên toàn đoạn $[0, 1/\alpha)$ ($h$ nghịch biến ngặt). Lấy giới hạn khi $t \uparrow \frac{1}{\alpha}$ và sử dụng giả thiết $\frac{\nu^2}{\alpha} < u$:
>   $$\begin{aligned}
>   \lim_{t \uparrow 1/\alpha} h(t) &= -\frac{u}{\alpha} + \frac{\nu^2}{2\alpha^2} \\
>   &= -\frac{u}{\alpha} + \frac{1}{2\alpha}\left(\frac{\nu^2}{\alpha}\right) < -\frac{u}{\alpha} + \frac{u}{2\alpha} = -\frac{u}{2\alpha}.
>   \end{aligned}$$
>
> **Bước 2: Chứng minh chặn đuôi dưới và chặn hai phía.**
> Đặt $Z = -X$, ta có $\mathbb{E}[Z] = -\mu$ và với mọi $|t| < \frac{1}{\alpha}$ (kéo theo $|-t| < \frac{1}{\alpha}$):
> $$\mathbb{E}\Big[\exp\big(t(Z - (-\mu))\big)\Big] = \mathbb{E}\Big[\exp\big((-t)(X - \mu)\big)\Big] \le \exp\left(\frac{\nu^2 (-t)^2}{2}\right) = \exp\left(\frac{\nu^2 t^2}{2}\right).$$
> Vậy $Z \sim \mathrm{SubExp}(\nu, \alpha)$. Áp dụng kết quả Bước 1 cho biến $Z$:
> $$\mathbb{P}\big(X - \mu \le -u\big) = \mathbb{P}\big(Z - (-\mu) \ge u\big) \le \exp\left(-\frac{1}{2}\min\left\{\frac{u^2}{\nu^2}, \, \frac{u}{\alpha}\right\}\right).$$
> Cộng hai chặn một phía bằng tính cộng dưới của xác suất, ta thu được:
> $$\begin{aligned}
> \mathbb{P}\big(|X - \mu| \ge u\big) &= \mathbb{P}\big(X - \mu \ge u\big) + \mathbb{P}\big(X - \mu \le -u\big) \\
> &\le 2\exp\left(-\frac{1}{2}\min\left\{\frac{u^2}{\nu^2}, \, \frac{u}{\alpha}\right\}\right).
> \end{aligned}$$

> [!obs] (Cơ chế Chuyển Pha Đuôi của Phân lớp Dưới-Mũ)
> Khác với biến phân phối chuẩn (có đuôi suy giảm theo $\exp(-c u^2)$ trên toàn trục thực), một biến ngẫu nhiên thuộc lớp $\mathrm{SubExp}(\nu, \alpha)$ chỉ có hàm sinh moment hữu hạn trong dải $|t| < 1/\alpha$, dẫn đến sự chuyển pha tại ngưỡng tới hạn $u_c = \nu^2 / \alpha$:
> * **Vùng lệch nhỏ ($0 < u \le \nu^2/\alpha$):** Điểm tối ưu không ràng buộc $t^* = u/\nu^2$ nằm gọn trong miền hội tụ của MGF, giúp phân phối giữ nguyên hành vi tập trung kiểu Gauss $\exp\big(-\frac{u^2}{2\nu^2}\big)$ được chi phối bởi tham số phương sai $\nu^2$.
> * **Vùng lệch lớn ($u > \nu^2/\alpha$):** Tham số tối ưu bị chặn lại tại biên $1/\alpha$, khiến tốc độ suy giảm đuôi chậm lại thành hàm mũ bậc nhất $\exp\big(-\frac{u}{2\alpha}\big)$ tương tự phân phối Mũ (Exponential) hoặc Chi-bình phương.

> [!prp] (Tính Bảo toàn của Lớp Dưới-Mũ qua Tổng Độc lập)
> Cho $X_1, \dots, X_n$ là các biến ngẫu nhiên độc lập sao cho $X_i \sim \mathrm{SubExp}(\nu_i, \alpha_i)$ với kỳ vọng $\mu_i = \mathbb{E}[X_i]$. Khi đó tổng $S_n = \sum_{i=1}^n X_i$ thuộc lớp $\mathrm{SubExp}(\nu_*, \alpha_*)$ với:
> $$\nu_* = \sqrt{\sum_{i=1}^n \nu_i^2}, \qquad \alpha_* = \max_{1 \le i \le n} \alpha_i.$$

> [!prf]
> Với mọi $t \in \mathbb{R}$ thỏa $|t| < \frac{1}{\alpha_*} = \min_{1 \le i \le n} \frac{1}{\alpha_i}$, điều kiện $|t| < \frac{1}{\alpha_i}$ đúng đồng thời cho mọi $i = 1, \dots, n$. Sử dụng tính độc lập của $X_1, \dots, X_n$ và định nghĩa lớp dưới-mũ:
> $$\begin{aligned}
> \mathbb{E}\Big[\exp\big(t(S_n - \mathbb{E}[S_n])\big)\Big] &= \mathbb{E}\left[\prod_{i=1}^n \exp\big(t(X_i - \mu_i)\big)\right] \\
> &= \prod_{i=1}^n \mathbb{E}\Big[\exp\big(t(X_i - \mu_i)\big)\Big] \\
> &\le \prod_{i=1}^n \exp\left(\frac{\nu_i^2 t^2}{2}\right) \\
> &= \exp\left(\frac{t^2}{2}\sum_{i=1}^n \nu_i^2\right) = \exp\left(\frac{\nu_*^2 t^2}{2}\right).
> \end{aligned}$$

> [!prp] (Chặn Đuôi cho Phân phối Chi-bình phương $\chi^2_n$)
> Cho $Z_1, \dots, Z_n \overset{\text{i.i.d.}}{\sim} \mathcal{N}(0, 1)$ và đặt $Y = \sum_{k=1}^n Z_k^2 \sim \chi^2_n$ ($\mathbb{E}[Y] = n$). Với mọi độ lệch $t \in (0, 1)$:
> $$\mathbb{P}\left(\left|\frac{1}{n}\sum_{k=1}^n Z_k^2 - 1\right| \ge t\right) \le 2\exp\left(-\frac{n t^2}{8}\right).$$

> [!prf]
> Với $Z \sim \mathcal{N}(0, 1)$ và $s < \frac{1}{2}$, tính trực tiếp hàm sinh moment của $Z^2$:
> $$\begin{aligned}
> \mathbb{E}\big[e^{s Z^2}\big] &= \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}} \exp\left(sz^2 - \frac{z^2}{2}\right) dz \\
> &= \frac{1}{\sqrt{1 - 2s}} \int_{-\infty}^{\infty} \frac{\sqrt{1 - 2s}}{\sqrt{2\pi}} \exp\left(-\frac{(1 - 2s)z^2}{2}\right) dz = \frac{1}{\sqrt{1 - 2s}}.
> \end{aligned}$$
> Suy ra hàm sinh moment định tâm của $Z^2 - 1$ ($\mathbb{E}[Z^2] = 1$) là:
> $$\mathbb{E}\big[e^{s(Z^2 - 1)}\big] = \frac{e^{-s}}{\sqrt{1 - 2s}} = \exp\left(-s - \frac{1}{2}\ln(1 - 2s)\right).$$
> Với mọi $|s| \le \frac{1}{4}$, đặt $x = 2s \in [-1/2, 1/2]$ ta có $|x| \le \frac{1}{2} \implies 1 - |x| \ge \frac{1}{2}$. Sử dụng khai triển Taylor $\ln(1 - x) = -\sum_{m=1}^\infty \frac{x^m}{m}$:
> $$\begin{aligned}
> -s - \frac{1}{2}\ln(1 - 2s) &= -\frac{x}{2} + \frac{1}{2}\sum_{m=1}^\infty \frac{x^m}{m} \\
> &= \frac{1}{2}\sum_{m=2}^\infty \frac{x^m}{m} \le \frac{x^2}{4}\sum_{m=0}^\infty |x|^m = \frac{x^2}{4(1 - |x|)} \le \frac{4s^2}{4 \cdot (1/2)} = 2s^2 = \frac{4s^2}{2}.
> \end{aligned}$$
> Do đó mỗi $Z_k^2 \sim \mathrm{SubExp}(\nu = 2, \alpha = 4)$. Áp dụng **Tính Bảo toàn của Lớp Dưới-Mũ qua Tổng Độc lập**, tổng $Y = \sum_{k=1}^n Z_k^2$ thuộc lớp $\mathrm{SubExp}(2\sqrt{n}, 4)$. Với $t \in (0, 1)$, ngưỡng $u = nt$ thỏa mãn $0 < u < n = \frac{(2\sqrt{n})^2}{4}$ (nằm trong chế độ lệch nhỏ). Áp dụng **Chặn Đuôi Hai Chế độ của Biến Dưới-Mũ**:
> $$\mathbb{P}\left(\left|\frac{1}{n}\sum_{k=1}^n Z_k^2 - 1\right| \ge t\right) = \mathbb{P}\big(|Y - n| \ge nt\big) \le 2\exp\left(-\frac{(nt)^2}{2(4n)}\right) = 2\exp\left(-\frac{n t^2}{8}\right).$$

# Bất đẳng thức Bernstein

> [!thm] (Bất đẳng thức Bernstein cho Biến Ngẫu nhiên Bị chặn)
> Cho $X_1, \dots, X_n$ là các biến ngẫu nhiên độc lập có kỳ vọng $\mu_i = \mathbb{E}[X_i]$, phương sai $\sigma_i^2 = \operatorname{Var}(X_i)$ và thỏa mãn điều kiện bị chặn $|X_i - \mu_i| \le M$ hầu chắc chắn với mọi $i = 1, \dots, n$. Đặt $\bar{\sigma}^2 = \frac{1}{n}\sum_{i=1}^n \sigma_i^2$ và $\bar{\mu}_n = \frac{1}{n}\sum_{i=1}^n \mu_i$. Khi đó, với mọi $u > 0$:
> $$\mathbb{P}\left(\left|\frac{1}{n}\sum_{i=1}^n X_i - \bar{\mu}_n\right| \ge u\right) \le 2\exp\left(-\frac{n u^2}{2\bar{\sigma}^2 + \frac{2}{3}M u}\right).$$

> [!prf]
> **Bước 1: Chặn hàm sinh moment của từng biến định tâm.**
> Cố định $i$ và đặt $Y_i = X_i - \mu_i$, khi đó $\mathbb{E}[Y_i] = 0$, $\mathbb{E}[Y_i^2] = \sigma_i^2$ và $|Y_i| \le M$ hầu chắc chắn. Với mọi $k \ge 2$, ta có $\mathbb{E}[Y_i^k] \le \mathbb{E}[Y_i^2 |Y_i|^{k - 2}] \le \sigma_i^2 M^{k - 2}$. Khai triển chuỗi Taylor của $\mathbb{E}[e^{tY_i}]$ với $t \in (0, 3/M)$:
> $$\begin{aligned}
> \mathbb{E}\big[e^{tY_i}\big] &= 1 + t\mathbb{E}[Y_i] + \sum_{k=2}^\infty \frac{t^k \mathbb{E}[Y_i^k]}{k!} \\
> &\le 1 + \sum_{k=2}^\infty \frac{t^k \sigma_i^2 M^{k - 2}}{k!} \\
> &= 1 + \frac{t^2 \sigma_i^2}{2} \sum_{k=2}^\infty \frac{2 (tM)^{k - 2}}{k!}.
> \end{aligned}$$
> Vì $k! = 2 \cdot 3 \cdots k \ge 2 \cdot 3^{k - 2}$ với mọi $k \ge 2$ và $0 < \frac{tM}{3} < 1$, ta chặn chuỗi trên bằng tổng cấp số nhân:
> $$\sum_{k=2}^\infty \frac{2 (tM)^{k - 2}}{k!} \le \sum_{k=2}^\infty \left(\frac{tM}{3}\right)^{k - 2} = \frac{1}{1 - \frac{tM}{3}}.$$
> Sử dụng bất đẳng thức sơ cấp $1 + x \le e^x$ ($\forall x \in \mathbb{R}$), ta thu được:
> $$\mathbb{E}\big[e^{tY_i}\big] \le 1 + \frac{t^2 \sigma_i^2}{2\left(1 - \frac{tM}{3}\right)} \le \exp\left(\frac{t^2 \sigma_i^2}{2\left(1 - \frac{tM}{3}\right)}\right), \qquad \forall t \in (0, 3/M).$$
>
> **Bước 2: Tối ưu hóa theo Chặn Chernoff.**
> Đặt $S_n = \sum_{i=1}^n Y_i$. Bằng tính độc lập của $Y_1, \dots, Y_n$, hàm sinh moment của $S_n$ với $t \in (0, 3/M)$ thỏa mãn:
> $$\mathbb{E}\big[e^{t S_n}\big] = \prod_{i=1}^n \mathbb{E}\big[e^{tY_i}\big] \le \exp\left(\frac{t^2 \sum_{i=1}^n \sigma_i^2}{2\left(1 - \frac{tM}{3}\right)}\right) = \exp\left(\frac{n \bar{\sigma}^2 t^2}{2\left(1 - \frac{tM}{3}\right)}\right).$$
> Áp dụng **Chặn Chernoff - Chernoff Bound** cho biến $S_n$ tại ngưỡng $nu > 0$ trên khoảng $(0, 3/M)$:
> $$\begin{aligned}
> \mathbb{P}\left(\frac{1}{n}\sum_{i=1}^n Y_i \ge u\right) &= \mathbb{P}\big(S_n \ge nu\big) \\
> &\le \inf_{0 < t < 3/M} \exp\left(-t n u + \frac{n \bar{\sigma}^2 t^2}{2\left(1 - \frac{tM}{3}\right)}\right).
> \end{aligned}$$
> Chọn $t^* = \frac{u}{\bar{\sigma}^2 + \frac{1}{3}Mu}$. Vì $\bar{\sigma}^2 \ge 0$, $M > 0$ và $u > 0$, ta có $0 < t^* < \frac{u}{\frac{1}{3}Mu} = \frac{3}{M}$ và $1 - \frac{t^* M}{3} = \frac{\bar{\sigma}^2}{\bar{\sigma}^2 + \frac{1}{3}Mu}$. Thay $t = t^*$ vào biểu thức số mũ:
> $$\begin{aligned}
> -t^* n u + \frac{n \bar{\sigma}^2 (t^*)^2}{2\left(1 - \frac{t^* M}{3}\right)} &= -\frac{n u^2}{\bar{\sigma}^2 + \frac{1}{3}Mu} + \frac{n \bar{\sigma}^2 u^2}{2\left(\bar{\sigma}^2 + \frac{1}{3}Mu\right)^2} \cdot \frac{\bar{\sigma}^2 + \frac{1}{3}Mu}{\bar{\sigma}^2} \\
> &= -\frac{n u^2}{\bar{\sigma}^2 + \frac{1}{3}Mu} + \frac{n u^2}{2\left(\bar{\sigma}^2 + \frac{1}{3}Mu\right)} = -\frac{n u^2}{2\bar{\sigma}^2 + \frac{2}{3}Mu}.
> \end{aligned}$$
> Suy ra $\mathbb{P}\big(\frac{1}{n}\sum_{i=1}^n Y_i \ge u\big) \le \exp\left(-\frac{n u^2}{2\bar{\sigma}^2 + \frac{2}{3}Mu}\right)$.
>
> **Bước 3: Chặn đuôi dưới và kết luận.**
> Dãy biến $-Y_1, \dots, -Y_n$ cũng độc lập, có kỳ vọng $0$, phương sai $\sigma_i^2$ và bị chặn $|-Y_i| = |Y_i| \le M$. Áp dụng kết quả Bước 2 cho dãy $-Y_i$ cho ta $\mathbb{P}\big(\frac{1}{n}\sum_{i=1}^n Y_i \le -u\big) \le \exp\left(-\frac{n u^2}{2\bar{\sigma}^2 + \frac{2}{3}Mu}\right)$. Cộng hai chặn một phía bằng tính cộng dưới của xác suất, ta thu được bất đẳng thức hai phía.

# Phân lớp Dưới-Gauss (Sub-Gaussian) và Bất đẳng thức Hoeffding

> [!def] (Biến Ngẫu nhiên Dưới-Gauss - Sub-Gaussian)
> Một biến ngẫu nhiên $X$ có kỳ vọng $\mu = \mathbb{E}[X]$ được gọi là **$\sigma$-dưới-Gauss** (*$\sigma$-sub-Gaussian*) với tham số $\sigma > 0$, ký hiệu $X \sim \mathrm{SubG}(\sigma)$, nếu hàm sinh moment định tâm thỏa mãn:
> $$\mathbb{E}\Big[\exp\big(t(X - \mu)\big)\Big] \le \exp\left(\frac{\sigma^2 t^2}{2}\right), \qquad \forall t \in \mathbb{R}.$$

> [!thm] (Chặn Đuôi và Tính Bảo toàn qua Tổng Độc lập của Biến Dưới-Gauss)
> 1. **Chặn đuôi chuẩn tắc:** Nếu $X \sim \mathrm{SubG}(\sigma)$ với kỳ vọng $\mu$, thì với mọi $u > 0$:
>    $$\begin{gathered}
>    \mathbb{P}(X - \mu \ge u) \le \exp\left(-\frac{u^2}{2\sigma^2}\right), \\
>    \mathbb{P}\big(|X - \mu| \ge u\big) \le 2\exp\left(-\frac{u^2}{2\sigma^2}\right).
>    \end{gathered}$$
> 2. **Tổ hợp tuyến tính các biến độc lập:** Cho $X_1, \dots, X_n$ là các biến ngẫu nhiên độc lập (không nhất thiết cùng phân phối) sao cho $X_i \sim \mathrm{SubG}(\sigma_i)$ với kỳ vọng $\mu_i = \mathbb{E}[X_i]$. Khi đó trung bình mẫu $\hat{\mu}_n = \frac{1}{n}\sum_{i=1}^n X_i$ thuộc lớp $\mathrm{SubG}(\bar{\sigma})$ với $\bar{\sigma} = \frac{1}{n}\sqrt{\sum_{i=1}^n \sigma_i^2}$, và với mọi $u > 0$:
>    $$\mathbb{P}\left(\left|\frac{1}{n}\sum_{i=1}^n (X_i - \mu_i)\right| \ge u\right) \le 2\exp\left(-\frac{n^2 u^2}{2\sum_{i=1}^n \sigma_i^2}\right).$$

> [!prf]
> **1. Chứng minh chặn đuôi chuẩn tắc:**
> Áp dụng **Chặn Chernoff - Chernoff Bound** với $b = +\infty$ kết hợp với bất đẳng thức định nghĩa $\mathbb{E}[e^{t(X - \mu)}] \le \exp\left(\frac{\sigma^2 t^2}{2}\right)$ đúng với mọi $t \ge 0$:
> $$\begin{aligned}
> \mathbb{P}\big(X - \mu \ge u\big) &\le \inf_{t \ge 0} e^{-tu}\,\mathbb{E}\Big[\exp\big(t(X - \mu)\big)\Big] \\
> &\le \inf_{t \ge 0} \exp\left(-tu + \frac{\sigma^2 t^2}{2}\right).
> \end{aligned}$$
> Khảo sát hàm bậc hai $g(t) = -tu + \frac{\sigma^2 t^2}{2}$ trên $[0, \infty)$: đạo hàm $g'(t) = -u + \sigma^2 t = 0 \iff t^* = \frac{u}{\sigma^2} > 0$ và $g''(t) = \sigma^2 > 0$. Thay điểm cực tiểu $t^* = \frac{u}{\sigma^2}$ vào $g(t)$:
> $$g(t^*) = -\frac{u^2}{\sigma^2} + \frac{\sigma^2}{2}\left(\frac{u}{\sigma^2}\right)^2 = -\frac{u^2}{2\sigma^2} \implies \mathbb{P}\big(X - \mu \ge u\big) \le \exp\left(-\frac{u^2}{2\sigma^2}\right).$$
> Đối với đuôi dưới, đặt $Z = -X$ thì $\mathbb{E}[Z] = -\mu$ và với mọi $t \in \mathbb{R}$:
> $$\mathbb{E}\Big[\exp\big(t(Z - (-\mu))\big)\Big] = \mathbb{E}\Big[\exp\big((-t)(X - \mu)\big)\Big] \le \exp\left(\frac{\sigma^2 (-t)^2}{2}\right) = \exp\left(\frac{\sigma^2 t^2}{2}\right).$$
> Vậy $Z \sim \mathrm{SubG}(\sigma)$. Áp dụng bất đẳng thức đuôi trên vừa chứng minh cho biến $Z$:
> $$\mathbb{P}\big(X - \mu \le -u\big) = \mathbb{P}\big(Z - (-\mu) \ge u\big) \le \exp\left(-\frac{u^2}{2\sigma^2}\right).$$
> Cộng hai chặn một phía bằng tính cộng dưới của xác suất, ta thu được $\mathbb{P}\big(|X - \mu| \ge u\big) \le 2\exp\left(-\frac{u^2}{2\sigma^2}\right)$.
>
> **2. Chứng minh tính bảo toàn qua tổng độc lập:**
> Đặt $\bar{\mu} = \frac{1}{n}\sum_{i=1}^n \mu_i = \mathbb{E}[\hat{\mu}_n]$. Với mọi $t \in \mathbb{R}$, sử dụng tính độc lập của $X_1, \dots, X_n$ và giả thiết $X_i \sim \mathrm{SubG}(\sigma_i)$ tại điểm $\frac{t}{n} \in \mathbb{R}$:
> $$\begin{aligned}
> \mathbb{E}\Big[\exp\big(t(\hat{\mu}_n - \bar{\mu})\big)\Big] &= \mathbb{E}\left[\prod_{i=1}^n \exp\left(\frac{t}{n}(X_i - \mu_i)\right)\right] \\
> &= \prod_{i=1}^n \mathbb{E}\left[\exp\left(\frac{t}{n}(X_i - \mu_i)\right)\right] \\
> &\le \prod_{i=1}^n \exp\left(\frac{\sigma_i^2 (t/n)^2}{2}\right) \\
> &= \exp\left(\frac{t^2}{2} \cdot \frac{1}{n^2}\sum_{i=1}^n \sigma_i^2\right) = \exp\left(\frac{\bar{\sigma}^2 t^2}{2}\right).
> \end{aligned}$$
> Vậy $\hat{\mu}_n \sim \mathrm{SubG}(\bar{\sigma})$. Áp dụng chặn đuôi hai phía ở phần 1 cho biến $\hat{\mu}_n$ với tham số $\bar{\sigma}$:
> $$\mathbb{P}\left(\left|\frac{1}{n}\sum_{i=1}^n (X_i - \mu_i)\right| \ge u\right) = \mathbb{P}\big(|\hat{\mu}_n - \bar{\mu}| \ge u\big) \le 2\exp\left(-\frac{u^2}{2\bar{\sigma}^2}\right) = 2\exp\left(-\frac{n^2 u^2}{2\sum_{i=1}^n \sigma_i^2}\right).$$

> [!lem] (Bổ đề Hoeffding)
> Cho $X$ là biến ngẫu nhiên bị chặn hầu chắc chắn trên đoạn $[a, b]$ ($a \le X \le b$) với kỳ vọng $\mu = \mathbb{E}[X]$. Khi đó $X \sim \mathrm{SubG}\left(\frac{b - a}{2}\right)$, tức là:
> $$\mathbb{E}\Big[\exp\big(t(X - \mu)\big)\Big] \le \exp\left(\frac{t^2 (b - a)^2}{8}\right), \qquad \forall t \in \mathbb{R}.$$

> [!prf]
> Đặt $Y = X - \mu$, khi đó $\mathbb{E}[Y] = 0$ và $Y \in [\alpha, \beta]$ hầu chắc chắn với $\alpha = a - \mu \le 0 \le \beta = b - \mu$ và $\beta - \alpha = b - a$. Với $t = 0$, cả hai vế đều bằng $1$. Với $t \neq 0$, xét **Hàm Sinh Cumulant** của $Y$:
> $$K_Y(t) = \ln \mathbb{E}\big[e^{tY}\big].$$
>
> **Bước 1: Biểu diễn đạo hàm cấp hai $K_Y''(t)$ qua phương sai dưới phép nghiêng hàm mũ.**
> Vì $Y$ bị chặn nên mọi moment đều hữu hạn, cho phép lấy đạo hàm qua dấu kỳ vọng:
> $$\begin{aligned}
> K_Y'(t) &= \frac{\mathbb{E}[Y e^{tY}]}{\mathbb{E}[e^{tY}]}, \\
> K_Y''(t) &= \frac{\mathbb{E}[Y^2 e^{tY}]\mathbb{E}[e^{tY}] - \big(\mathbb{E}[Y e^{tY}]\big)^2}{\big(\mathbb{E}[e^{tY}]\big)^2} = \frac{\mathbb{E}[Y^2 e^{tY}]}{\mathbb{E}[e^{tY}]} - \left(\frac{\mathbb{E}[Y e^{tY}]}{\mathbb{E}[e^{tY}]}\right)^2.
> \end{aligned}$$
> Với mỗi phiếm hàm đo được bị chặn $g$, định nghĩa toán tử kỳ vọng nghiêng theo hàm mũ (*exponentially tilted expectation*) $\mathbb{E}_t[g(Y)] := \frac{\mathbb{E}[g(Y) e^{tY}]}{\mathbb{E}[e^{tY}]}$ (tương ứng với phân phối xác suất được nhân trọng số tỷ lệ với $e^{tY} > 0$, nên giữ nguyên giá $[\alpha, \beta]$ và các tính chất tuyến tính, đơn điệu của kỳ vọng). Khi đó $K_Y'(t) = \mathbb{E}_t[Y]$ và:
> $$K_Y''(t) = \mathbb{E}_t[Y^2] - \big(\mathbb{E}_t[Y]\big)^2 = \operatorname{Var}_t(Y).$$
>
> **Bước 2: Chặn trên $K_Y''(t)$ và khai triển Taylor.**
> Vì $Y \in [\alpha, \beta]$ hầu chắc chắn, độ lệch khỏi trung điểm $\frac{\alpha + \beta}{2}$ thỏa mãn $\big|Y - \frac{\alpha + \beta}{2}\big| \le \frac{\beta - \alpha}{2} = \frac{b - a}{2}$. Sử dụng tính chất cực tiểu của kỳ vọng đối với độ lệch bình phương trung bình dưới toán tử $\mathbb{E}_t$:
> $$\begin{aligned}
> K_Y''(t) = \operatorname{Var}_t(Y) &= \inf_{c \in \mathbb{R}} \mathbb{E}_t\big[(Y - c)^2\big] \\
> &\le \mathbb{E}_t\left[\left(Y - \frac{\alpha + \beta}{2}\right)^2\right] \le \frac{(b - a)^2}{4}, \qquad \forall t \in \mathbb{R}.
> \end{aligned}$$
> Khai triển Taylor bậc hai của $K_Y(t)$ quanh điểm $0$ với $K_Y(0) = \ln \mathbb{E}[1] = 0$ và $K_Y'(0) = \mathbb{E}[Y] = 0$: tồn tại $\xi$ nằm giữa $0$ và $t$ sao cho:
> $$K_Y(t) = K_Y(0) + K_Y'(0)t + \frac{1}{2}K_Y''(\xi)t^2 = \frac{1}{2}K_Y''(\xi)t^2 \le \frac{t^2(b - a)^2}{8}.$$
> Lấy hàm mũ hai vế, ta thu được $\mathbb{E}\big[e^{t(X - \mu)}\big] = e^{K_Y(t)} \le \exp\left(\frac{t^2(b - a)^2}{8}\right)$.

> [!rem] (Tính Tối ưu của Tham số $\frac{b - a}{2}$ trong Bổ đề Hoeffding)
> Hằng số $\frac{1}{8}$ trong số mũ $\frac{t^2(b - a)^2}{8}$ là **chặt tuyệt đối** và không thể cải thiện thêm trên toàn lớp các biến ngẫu nhiên nhận giá trị trong $[a, b]$. Cụ thể, xét biến ngẫu nhiên Rademacher dịch chuyển nhận hai giá trị biên $a$ và $b$ với xác suất bằng nhau $\frac{1}{2}$ (kỳ vọng $\mu = \frac{a + b}{2}$). Khi đó:
> $$\operatorname{Var}(X) = \left(\frac{b - a}{2}\right)^2 = \frac{(b - a)^2}{4},$$
> và khai triển Taylor bậc hai của hàm sinh cumulant quanh $t = 0$ cho ta $K_{X - \mu}(t) = \frac{1}{2}\operatorname{Var}(X)t^2 + \mathcal{O}(t^4) = \frac{t^2(b - a)^2}{8} + \mathcal{O}(t^4)$, khớp chính xác với chặn trên của **Bổ đề Hoeffding**.

> [!thm] (Bất đẳng thức Hoeffding)
> Cho $X_1, \dots, X_n$ là các biến ngẫu nhiên độc lập thỏa mãn $a_i \le X_i \le b_i$ hầu chắc chắn với mọi $i = 1, \dots, n$. Đặt $\bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$ và $\bar{\mu}_n = \frac{1}{n}\sum_{i=1}^n \mathbb{E}[X_i]$. Với mọi độ lệch $u > 0$:
> $$\mathbb{P}\big(|\bar{X}_n - \bar{\mu}_n| \ge u\big) \le 2\exp\left(-\frac{2 n^2 u^2}{\sum_{i=1}^n (b_i - a_i)^2}\right).$$
> Đặc biệt, khi $a_i = a$ và $b_i = b$ với mọi $i$:
> $$\mathbb{P}\big(|\bar{X}_n - \bar{\mu}_n| \ge u\big) \le 2\exp\left(-\frac{2 n u^2}{(b - a)^2}\right).$$

> [!prf]
> Áp dụng **Bổ đề Hoeffding** cho từng biến $X_i \in [a_i, b_i]$, ta có $X_i \sim \mathrm{SubG}(\sigma_i)$ với $\sigma_i = \frac{b_i - a_i}{2}$ cho mọi $i = 1, \dots, n$. Thay $\sigma_i = \frac{b_i - a_i}{2}$ vào **Chặn Đuôi và Tính Bảo toàn qua Tổng Độc lập của Biến Dưới-Gauss**:
> $$\begin{aligned}
> \mathbb{P}\big(|\bar{X}_n - \bar{\mu}_n| \ge u\big) &\le 2\exp\left(-\frac{n^2 u^2}{2\sum_{i=1}^n \left(\frac{b_i - a_i}{2}\right)^2}\right) \\
> &= 2\exp\left(-\frac{n^2 u^2}{\frac{1}{2}\sum_{i=1}^n (b_i - a_i)^2}\right) = 2\exp\left(-\frac{2 n^2 u^2}{\sum_{i=1}^n (b_i - a_i)^2}\right).
> \end{aligned}$$
> Khi $a_i = a$ và $b_i = b$ với mọi $i$, tổng ở mẫu số bằng $n(b - a)^2$, rút gọn thành $\mathbb{P}\big(|\bar{X}_n - \bar{\mu}_n| \ge u\big) \le 2\exp\left(-\frac{2 n u^2}{(b - a)^2}\right)$.

> [!obs] (Đối chiếu Tổng hợp các Bất đẳng thức Tập trung)
> Xét trung bình mẫu $\hat{\mu}_n = \frac{1}{n}\sum_{i=1}^n X_i$ của các biến độc lập cùng phân phối với kỳ vọng $\mu$, phương sai $\sigma^2$, và mức sai lầm $\delta \in (0, 1)$ (sao cho $\mathbb{P}(|\hat{\mu}_n - \mu| \ge u) \le \delta$):
> $$\begin{array}{c|c|c}
> \textbf{Bất đẳng thức} & \textbf{Giả thiết phân phối} & \textbf{Chặn xác suất } \mathbb{P}(|\hat{\mu}_n - \mu| \ge u) \\
> \hline
> \text{Chebyshev} & \operatorname{Var}(X_i) = \sigma^2 < \infty & \dfrac{\sigma^2}{n u^2} \\[10pt]
> \text{Sub-Exponential} & X_i \sim \mathrm{SubExp}(\nu, \alpha) & 2\exp\left(-\dfrac{n}{2}\min\left\{\dfrac{u^2}{\nu^2}, \dfrac{u}{\alpha}\right\}\right) \\[10pt]
> \text{Bernstein} & |X_i - \mu| \le M, \, \operatorname{Var}(X_i) = \sigma^2 & 2\exp\left(-\dfrac{n u^2}{2\sigma^2 + \frac{2}{3}M u}\right) \\[10pt]
> \text{Hoeffding} & a \le X_i \le b \text{ (bị chặn)} & 2\exp\left(-\dfrac{2n u^2}{(b - a)^2}\right)
> \end{array}$$
>
> Giải phương trình cân bằng chặn trên với $\delta \in (0, 1)$ (với Bernstein, giải phương trình bậc hai $n u^2 - \frac{2}{3}M\ln(2/\delta)u - 2\sigma^2\ln(2/\delta) = 0$ và dùng $\sqrt{x + y} \le \sqrt{x} + \sqrt{y}$), ta thu được bán kính khoảng tin cậy $u$ ở mức tin cậy $1 - \delta$:
> $$\begin{array}{c|c}
> \textbf{Bất đẳng thức} & \textbf{Bán kính } u \text{ ở mức } 1 - \delta \\
> \hline
> \text{Chebyshev} & \dfrac{\sigma}{\sqrt{n \delta}} \\[10pt]
> \text{Sub-Exponential} & \max\left\{\nu\sqrt{\dfrac{2\ln(2/\delta)}{n}}, \, \dfrac{2\alpha\ln(2/\delta)}{n}\right\} \\[10pt]
> \text{Bernstein} & \sigma\sqrt{\dfrac{2\ln(2/\delta)}{n}} + \dfrac{2M\ln(2/\delta)}{3n} \\[10pt]
> \text{Hoeffding} & (b - a)\sqrt{\dfrac{\ln(2/\delta)}{2n}}
> \end{array}$$
>
> **Nhận xét định lượng:**
> * **Chebyshev so với các chặn hàm mũ:** Khi $\delta \to 0$, bán kính khoảng tin cậy của Chebyshev tăng theo hàm lũy thừa $\delta^{-1/2}$, trong khi các chặn hàm mũ chỉ tăng theo hàm logarit $\sqrt{\ln(2/\delta)}$.
> * **Bernstein so với Hoeffding:** Trên đoạn $[a, b]$, ta luôn có $M \le b - a$ và $\sigma \le \frac{b - a}{2}$. Khi phân phối tập trung quanh kỳ vọng với phương sai thực tế $\sigma^2 \ll (b - a)^2$, số hạng chính $\sigma\sqrt{\frac{2\ln(2/\delta)}{n}}$ trong chặn Bernstein sắc bén hơn đáng kể so với cận xấu nhất $(b - a)\sqrt{\frac{\ln(2/\delta)}{2n}}$ của Hoeffding.

# Tính chất Phân chia Đều Tiệm cận (AEP) và Tập Điển hình

> [!def] (Tập Điển hình - Typical Set)
> Cho nguồn rời rạc không nhớ $X^n = (X_1, \dots, X_n)$ theo phân phối $P_X$ trên bảng chữ cái hữu hạn $\mathcal{X}$. Với hằng số $\epsilon > 0$ cố định, **tập điển hình** (*typical set*) $\mathcal{T}_n(\epsilon) \subseteq \mathcal{X}^n$ được định nghĩa bởi:
> $$\mathcal{T}_n(\epsilon) = \Big\{ x^n \in \mathcal{X}^n : 2^{-n(H(X) + \epsilon)} \le P_{X^n}(x^n) \le 2^{-n(H(X) - \epsilon)} \Big\}.$$

> [!thm] (Tính chất Phân chia Đều Tiệm cận - Asymptotic Equipartition Property)
> Cho nguồn rời rạc không nhớ $X^n = (X_1, \dots, X_n) \sim P_X^{\otimes n}$ trên $\mathcal{X}$ hữu hạn và đặt $M = \log_2 \frac{1}{p_{\min}}$ như trong **Đặc trưng Moment và Tính Bị chặn của Lượng tin Tự thân Mẫu**. Với mọi $\epsilon > 0$ cố định:
> 1. **Đặc trưng qua lượng tin trung bình mẫu:**
>    $$x^n \in \mathcal{T}_n(\epsilon) \iff \left| \frac{1}{n}\sum_{i=1}^n \log_2 \frac{1}{P_X(x_i)} - H(X) \right| \le \epsilon.$$
> 2. **Xác suất tập trung cao (Hội tụ theo xác suất):**
>    $$-\frac{1}{n}\log_2 P_{X^n}(X^n) \xrightarrow{p} H(X) \qquad \text{và} \qquad \lim_{n \to \infty} \mathbb{P}\big(X^n \in \mathcal{T}_n(\epsilon)\big) = 1.$$
>    Cụ thể hơn, ở cỡ mẫu $n$ hữu hạn, xác suất rơi ra ngoài tập điển hình bị chặn theo cả quy luật đa thức và hàm mũ:
>    $$\mathbb{P}\big(X^n \notin \mathcal{T}_n(\epsilon)\big) \le \min\left\{ \frac{\sigma_I^2}{n\epsilon^2}, \; 2\exp\left(-\frac{2n\epsilon^2}{M^2}\right) \right\} = o(1).$$
> 3. **Cận trên lực lượng của tập điển hình:**
>    $$|\mathcal{T}_n(\epsilon)| \le 2^{n(H(X) + \epsilon)}.$$
> 4. **Cận dưới lực lượng của tập điển hình:** Với mọi $n \ge 1$,
>    $$|\mathcal{T}_n(\epsilon)| \ge \Big(1 - \mathbb{P}\big(X^n \notin \mathcal{T}_n(\epsilon)\big)\Big) 2^{n(H(X) - \epsilon)} = \big(1 - o(1)\big) 2^{n(H(X) - \epsilon)}.$$

> [!prf]
> **1. Chứng minh đặc trưng lượng tin trung bình mẫu:**
> Với mọi $x^n \in \mathcal{X}^n$, xét bất đẳng thức kép $2^{-n(H(X) + \epsilon)} \le P_{X^n}(x^n) \le 2^{-n(H(X) - \epsilon)}$. Lưu ý rằng vế trái dương ngặt nên $P_{X^n}(x^n) > 0$. Lấy logarit cơ số $2$ cả ba vế (hàm đồng biến ngặt trên $(0, \infty)$):
> $$-n\big(H(X) + \epsilon\big) \le \log_2 P_{X^n}(x^n) \le -n\big(H(X) - \epsilon\big).$$
> Chia ba vế cho $-n < 0$ (đổi chiều bất đẳng thức) và thay $P_{X^n}(x^n) = \prod_{i=1}^n P_X(x_i)$:
> $$H(X) - \epsilon \le -\frac{1}{n}\log_2 \prod_{i=1}^n P_X(x_i) = \frac{1}{n}\sum_{i=1}^n \log_2 \frac{1}{P_X(x_i)} \le H(X) + \epsilon,$$
> tương đương với $\left|\frac{1}{n}\sum_{i=1}^n \log_2 \frac{1}{P_X(x_i)} - H(X)\right| \le \epsilon$.
>
> **2. Chứng minh xác suất tập trung cao:**
> Đặt $Y_i = \log_2 \frac{1}{P_X(X_i)}$ với $i = 1, \dots, n$. Do $X_1, \dots, X_n$ độc lập cùng phân phối $P_X$, các biến $Y_1, \dots, Y_n$ cũng độc lập cùng phân phối với kỳ vọng $\mathbb{E}[Y_i] = H(X)$, phương sai $\operatorname{Var}(Y_i) = \sigma_I^2$ và bị chặn $0 \le Y_i \le M$ hầu chắc chắn theo **Đặc trưng Moment và Tính Bị chặn của Lượng tin Tự thân Mẫu**. Từ tính chất 1:
> $$\mathbb{P}\big(X^n \notin \mathcal{T}_n(\epsilon)\big) = \mathbb{P}\left(\left|\frac{1}{n}\sum_{i=1}^n Y_i - H(X)\right| > \epsilon\right) \le \mathbb{P}\left(\left|\frac{1}{n}\sum_{i=1}^n Y_i - H(X)\right| \ge \epsilon\right).$$
> * Áp dụng **Bất đẳng thức Chebyshev** cho trung bình mẫu $\bar{Y}_n = \frac{1}{n}\sum_{i=1}^n Y_i$ có $\mathbb{E}[\bar{Y}_n] = H(X)$ và $\operatorname{Var}(\bar{Y}_n) = \frac{\sigma_I^2}{n}$:
>   $$\mathbb{P}\big(|\bar{Y}_n - H(X)| \ge \epsilon\big) \le \frac{\sigma_I^2}{n\epsilon^2}.$$
> * Áp dụng **Bất đẳng thức Hoeffding** cho dãy biến độc lập $Y_1, \dots, Y_n \in [0, M]$:
>   $$\mathbb{P}\big(|\bar{Y}_n - H(X)| \ge \epsilon\big) \le 2\exp\left(-\frac{2n\epsilon^2}{(M - 0)^2}\right) = 2\exp\left(-\frac{2n\epsilon^2}{M^2}\right).$$
>
> Lấy giá trị nhỏ hơn giữa hai chặn trên, khi $n \to \infty$ đại lượng này tiến về $0$ (là $o(1)$), do đó $\lim_{n \to \infty} \mathbb{P}(X^n \in \mathcal{T}_n(\epsilon)) = 1$.
>
> **3. Chứng minh cận trên lực lượng:**
> Với mọi $x^n \in \mathcal{T}_n(\epsilon)$, theo định nghĩa ta có $P_{X^n}(x^n) \ge 2^{-n(H(X) + \epsilon)}$. Lấy tổng xác suất trên $\mathcal{T}_n(\epsilon) \subseteq \mathcal{X}^n$:
> $$\begin{aligned}
> 1 \ge \mathbb{P}\big(X^n \in \mathcal{T}_n(\epsilon)\big) &= \sum_{x^n \in \mathcal{T}_n(\epsilon)} P_{X^n}(x^n) \\
> &\ge \sum_{x^n \in \mathcal{T}_n(\epsilon)} 2^{-n(H(X) + \epsilon)} = |\mathcal{T}_n(\epsilon)| \cdot 2^{-n(H(X) + \epsilon)}.
> \end{aligned}$$
> Nhân hai vế với $2^{n(H(X) + \epsilon)} > 0$, ta thu được $|\mathcal{T}_n(\epsilon)| \le 2^{n(H(X) + \epsilon)}$.
>
> **4. Chứng minh cận dưới lực lượng:**
> Với mọi $x^n \in \mathcal{T}_n(\epsilon)$, theo định nghĩa ta có $P_{X^n}(x^n) \le 2^{-n(H(X) - \epsilon)}$. Mặt khác, $\mathbb{P}(X^n \in \mathcal{T}_n(\epsilon)) = 1 - \mathbb{P}(X^n \notin \mathcal{T}_n(\epsilon)) = 1 - o(1)$. Lấy tổng trên $\mathcal{T}_n(\epsilon)$:
> $$\begin{aligned}
> 1 - \mathbb{P}\big(X^n \notin \mathcal{T}_n(\epsilon)\big) &= \sum_{x^n \in \mathcal{T}_n(\epsilon)} P_{X^n}(x^n) \\
> &\le \sum_{x^n \in \mathcal{T}_n(\epsilon)} 2^{-n(H(X) - \epsilon)} = |\mathcal{T}_n(\epsilon)| \cdot 2^{-n(H(X) - \epsilon)}.
> \end{aligned}$$
> Nhân hai vế với $2^{n(H(X) - \epsilon)} > 0$, ta thu được $|\mathcal{T}_n(\epsilon)| \ge \big(1 - \mathbb{P}(X^n \notin \mathcal{T}_n(\epsilon))\big) 2^{n(H(X) - \epsilon)} = (1 - o(1)) 2^{n(H(X) - \epsilon)}$.

> [!obs] (Cơ sở Hình thành Tập Điển hình và Tập Điển hình Một phía)
> 1. **Ý nghĩa phân chia đều:** Khi độ dài khối $n$ đủ lớn, toàn bộ khối lượng xác suất (gần bằng $1$) của không gian mẫu $\mathcal{X}^n$ (vốn có $|\mathcal{X}|^n = 2^{n \log_2 |\mathcal{X}|}$ phần tử) tập trung vào một tập con nhỏ $\mathcal{T}_n(\epsilon)$ chỉ gồm xấp xỉ $2^{n H(X)}$ chuỗi, và mọi chuỗi trong tập này đều có xác suất xuất hiện xấp xỉ bằng nhau và bằng $2^{-n H(X)}$.
> 2. **Tập điển hình một phía:** Để nén dữ liệu với số lượng chỉ số hữu hạn, nguyên lý tự nhiên là ưu tiên mã hóa các chuỗi có xác suất xuất hiện lớn nhất thỏa mãn $P_{X^n}(x^n) \ge 2^{-n(H(X) + \epsilon)}$, tạo thành **tập điển hình một phía**:
>    $$\mathcal{T}_n'(\epsilon) = \Big\{ x^n \in \mathcal{X}^n : P_{X^n}(x^n) \ge 2^{-n(H(X) + \epsilon)} \Big\}.$$
>    Vì $\mathcal{T}_n(\epsilon) \subseteq \mathcal{T}_n'(\epsilon)$, tập $\mathcal{T}_n'(\epsilon)$ vẫn giữ nguyên tính chất xác suất hội tụ về $1$ và cận trên lực lượng $|\mathcal{T}_n'(\epsilon)| \le 2^{n(H(X) + \epsilon)}$ (chứng minh hệt như phần 3 trên). Tuy nhiên, định nghĩa hai phía $\mathcal{T}_n(\epsilon)$ được sử dụng chuẩn mực hơn vì cung cấp thêm cận trên xác suất từng chuỗi và cận dưới lực lượng cần thiết cho các chứng minh mã hóa kênh.

> [!rem] (Phân biệt Chuỗi Điển hình và Chuỗi Có Xác suất Cao nhất)
> Một nhầm lẫn phổ biến là đồng nhất tập điển hình $\mathcal{T}_n(\epsilon)$ với tập các chuỗi có xác suất xuất hiện lớn nhất. Trên thực tế, hai khái niệm này tách biệt hoàn toàn khi phân phối nguồn không đều:
> * Xét nguồn nhị phân $\operatorname{Bernoulli}(p)$ với $p = 0.9$ và $n$ lớn. Chuỗi toàn số $1$ là $x_{\max}^n = (1, 1, \dots, 1)$ có xác suất lớn nhất là $P_{X^n}(x_{\max}^n) = 0.9^n = 2^{n \log_2 0.9}$.
> * Tuy nhiên, vì $\log_2 \frac{1}{0.9} \approx 0.152 < H_2(0.9) \approx 0.469$, với $\epsilon$ đủ nhỏ ta có $P_{X^n}(x_{\max}^n) > 2^{-n(H(X) - \epsilon)}$, nên $x_{\max}^n \notin \mathcal{T}_n(\epsilon)$.
> * **Nguyên nhân tổ hợp:** Dù từng chuỗi riêng lẻ gần $x_{\max}^n$ có xác suất cao hơn chuỗi điển hình, số lượng tổ hợp của chúng quá ít để tích lũy đủ khối lượng xác suất. Ngược lại, quanh mức tần suất xuất hiện kỳ vọng ($np$ số $1$ và $n(1-p)$ số $0$), xác suất mỗi chuỗi nhỏ hơn nhưng số lượng tổ hợp $\binom{n}{np} \approx 2^{n H_2(p)}$ bùng nổ đủ lớn để thâu tóm gần như toàn bộ khối lượng xác suất $1 - o(1)$.

# Định lý Mã hóa Nguồn Khối Cố định và Bất đẳng thức Fano

> [!obs] (Motivation: Từ Mã hóa Từng Ký tự sang Mã hóa Nguồn Khối)
> Khi nén dữ liệu từ một nguồn rời rạc $X \sim P_X$, cách tiếp cận trực tiếp nhất là ánh xạ từng ký tự đơn lẻ $x \in \mathcal{X}$ sang một từ mã nhị phân có độ dài biến thiên $l(x)$ sao cho giải mã được duy nhất (mã tiền tố). Tuy nhiên, mã hóa từng ký tự gặp hai rào cản cấu trúc:
> 1. **Khoản phạt làm tròn nguyên:** Độ dài từ mã $l(x)$ buộc phải là số nguyên, khiến độ dài trung bình $L = \sum_{x \in \mathcal{X}} P_X(x)l(x)$ luôn chịu một sai số dư so với ngưỡng lý tưởng $H(X)$ (có thể lên tới $1$ bit/ký tự, rất đáng kể đối với các nguồn có entropy thấp).
> 2. **Bùng nổ độ phức tạp khi gom khối biến thiên:** Nếu khắc phục bằng cách gom $n$ ký tự thành một siêu ký tự trên $\mathcal{X}^n$ để áp dụng mã tiền tố độ dài biến thiên, việc xây dựng và lưu trữ bảng mã đòi hỏi xử lý đồng thời $|\mathcal{X}|^n$ xác suất, tăng theo hàm mũ theo $n$.
>
> **Mã hóa nguồn khối độ dài cố định** giải quyết triệt để hai vấn đề này bằng cách ánh xạ toàn bộ khối $X^n \in \mathcal{X}^n$ sang một chỉ số nguyên cố định $m \in \{1, \dots, M\}$ (dùng đúng $\lceil \log_2 M \rceil$ bit) và chấp nhận một xác suất lỗi giải mã $P_e^{(n)}$ cực nhỏ trên tập các chuỗi hiếm gặp.

> [!def] (Bài toán Mã hóa Nguồn Khối Độ dài Cố định)
> Cho nguồn rời rạc không nhớ $X^n = (X_1, \dots, X_n) \sim P_X^{\otimes n}$ trên bảng chữ cái hữu hạn $\mathcal{X}$. Một **mã nguồn khối** $(n, M)$ (*fixed-length block source code*) bao gồm:
> 1. **Ánh xạ mã hóa (Encoder):** Một hàm $f_n : \mathcal{X}^n \to \{1, 2, \dots, M\}$ ánh xạ mỗi khối nguồn $X^n$ thành một chỉ số thông điệp $m = f_n(X^n)$ (biểu diễn bằng chuỗi nhị phân độ dài cố định $\lceil \log_2 M \rceil$ bits).
> 2. **Ánh xạ giải mã (Decoder):** Một hàm $g_n : \{1, 2, \dots, M\} \to \mathcal{X}^n$ khôi phục ước lượng $\hat{X}^n = g_n(f_n(X^n))$.
>
> **Tốc độ mã hóa** (*code rate*, đo bằng số bit trên mỗi ký tự nguồn) và **xác suất lỗi giải mã** (*block error probability*) lần lượt được định nghĩa bởi:
> $$R = \frac{1}{n}\log_2 M, \qquad P_e^{(n)} = \mathbb{P}\big(\hat{X}^n \neq X^n\big).$$

> [!rem] (Sự Đánh đổi Giữa Tốc độ Cố định và Xác suất Lỗi)
> Khi tốc độ mã hóa $R = \frac{1}{n}\log_2 M < \log_2 |\mathcal{X}|$, số lượng chỉ số đầu ra $M = 2^{nR}$ nhỏ hơn tổng số chuỗi đầu vào $|\mathcal{X}|^n$. Do đó, ánh xạ mã hóa không thể là đơn ánh và xác suất lỗi khối $P_e^{(n)} = \mathbb{P}(\hat{X}^n \neq X^n)$ chắc chắn dương với mọi $n$ hữu hạn. Bài toán trung tâm của lý thuyết mã hóa nguồn khối là xác định ngưỡng tốc độ $R$ nhỏ nhất sao cho $P_e^{(n)}$ có thể triệt tiêu về $0$ khi cho độ dài khối $n \to \infty$.

> [!thm] (Định lý Mã hóa Nguồn Khối Cố định - Chiều thuận)
> Xét nguồn rời rạc không nhớ $X^n \sim P_X^{\otimes n}$ trên bảng chữ cái hữu hạn $\mathcal{X}$ với entropy mỗi ký tự là $H(X)$ (**Entropy Shannon của Biến Ngẫu nhiên Rời rạc**). Với mọi tốc độ $R > H(X)$, tồn tại một dãy mã nguồn khối $(n, M_n)$ có tốc độ $\frac{1}{n}\log_2 M_n \le R$ sao cho xác suất lỗi giải mã suy giảm theo hàm mũ về $0$:
> $$P_e^{(n)} \le 2\exp\left(-\frac{n(R - H(X))^2}{2M^2}\right) \xrightarrow{n \to \infty} 0,$$
> trong đó $M = \log_2 \frac{1}{p_{\min}}$.

> [!prf]
> Giả sử $R > H(X)$. Đặt $\epsilon = \frac{R - H(X)}{2} > 0$, khi đó $H(X) + \epsilon = R - \epsilon < R$.
> Với mỗi độ dài khối $n \ge 1$, xét tập điển hình $\mathcal{T}_n(\epsilon)$. Theo tính chất 3 của **Tính chất Phân chia Đều Tiệm cận - Asymptotic Equipartition Property**, lực lượng của $\mathcal{T}_n(\epsilon)$ thỏa mãn:
> $$|\mathcal{T}_n(\epsilon)| \le 2^{n(H(X) + \epsilon)} = 2^{n(R - \epsilon)}.$$
> Chọn số lượng thông điệp $M_n = |\mathcal{T}_n(\epsilon)| + 1$. Với $n$ đủ lớn sao cho $2^{-n\epsilon} + 2^{-nR} \le 1$, ta có:
> $$M_n \le 2^{n(R - \epsilon)} + 1 \le 2^{nR} \implies \frac{1}{n}\log_2 M_n \le R.$$
> Thiết kế cặp mã hóa - giải mã $(f_n, g_n)$ như sau:
> * Liệt kê các phần tử của $\mathcal{T}_n(\epsilon)$ và gán cho mỗi $x^n \in \mathcal{T}_n(\epsilon)$ một chỉ số duy nhất $f_n(x^n) \in \{1, \dots, |\mathcal{T}_n(\epsilon)|\}$.
> * Gán mọi chuỗi không điển hình $x^n \notin \mathcal{T}_n(\epsilon)$ vào chỉ số báo lỗi $f_n(x^n) = M_n$.
> * Bộ giải mã $g_n(m)$ trả về đúng chuỗi $x^n \in \mathcal{T}_n(\epsilon)$ tương ứng nếu $m \le |\mathcal{T}_n(\epsilon)|$, và trả về một chuỗi cố định $x_0^n \in \mathcal{X}^n$ bất kỳ nếu $m = M_n$.
>
> Theo cấu trúc này, mọi chuỗi $x^n \in \mathcal{T}_n(\epsilon)$ đều được giải mã chính xác ($\hat{x}^n = x^n$), nên biến cố lỗi $\{\hat{X}^n \neq X^n\}$ chỉ có thể xảy ra khi $X^n \notin \mathcal{T}_n(\epsilon)$. Áp dụng tính chất 2 của **Tính chất Phân chia Đều Tiệm cận - Asymptotic Equipartition Property** với $\epsilon = \frac{R - H(X)}{2}$:
> $$\begin{aligned}
> P_e^{(n)} = \mathbb{P}\big(\hat{X}^n \neq X^n\big) &\le \mathbb{P}\big(X^n \notin \mathcal{T}_n(\epsilon)\big) \\
> &\le 2\exp\left(-\frac{2n\epsilon^2}{M^2}\right) = 2\exp\left(-\frac{n(R - H(X))^2}{2M^2}\right) \xrightarrow{n \to \infty} 0.
> \end{aligned}$$

> [!thm] (Bất đẳng thức Fano)
> Cho hai biến ngẫu nhiên rời rạc $U$ và $\hat{U}$ nhận giá trị trên cùng không gian hữu hạn $\mathcal{U}$ với $|\mathcal{U}| \ge 2$. Ký hiệu xác suất sai khác là $P_e = \mathbb{P}(\hat{U} \neq U)$ và $H_2(\cdot)$ là **Hàm Entropy Nhị phân**. Khi đó:
> $$H(U \mid \hat{U}) \le H_2(P_e) + P_e \log_2\big(|\mathcal{U}| - 1\big).$$

> [!prf]
> Định nghĩa biến ngẫu nhiên chỉ thị lỗi $E = \mathbb{I}_{\{\hat{U} \neq U\}} \in \{0, 1\}$, khi đó $\mathbb{P}(E = 1) = P_e$ và $\mathbb{P}(E = 0) = 1 - P_e$.
>
> **Bước 1: Phân rã $H(U \mid \hat{U})$ qua biến chỉ thị $E$.**
> Vì $E$ là hàm tất định của cặp $(U, \hat{U})$, khi biết $(U, \hat{U})$ thì $E$ hoàn toàn xác định nên $H(E \mid U, \hat{U}) = 0$. Áp dụng **Quy tắc Chuỗi cho Entropy** để khai triển $H(U, E \mid \hat{U})$ theo hai thứ tự khác nhau:
> $$\begin{aligned}
> H(U, E \mid \hat{U}) &= H(U \mid \hat{U}) + H(E \mid U, \hat{U}) = H(U \mid \hat{U}), \\
> H(U, E \mid \hat{U}) &= H(E \mid \hat{U}) + H(U \mid \hat{U}, E).
> \end{aligned}$$
> Cân bằng hai vế và áp dụng tính chất **Điều kiện hóa Không làm Tăng Entropy** ($H(E \mid \hat{U}) \le H(E)$):
> $$\begin{aligned}
> H(U \mid \hat{U}) &= H(E \mid \hat{U}) + H(U \mid \hat{U}, E) \\
> &\le H(E) + H(U \mid \hat{U}, E).
> \end{aligned}$$
>
> **Bước 2: Đánh giá từng số hạng.**
> * Vì $E \sim \operatorname{Bernoulli}(P_e)$, theo định nghĩa **Hàm Entropy Nhị phân**, ta có $H(E) = H_2(P_e)$.
> * Khai triển entropy có điều kiện $H(U \mid \hat{U}, E)$ theo hai giá trị của $E$:
>   $$H(U \mid \hat{U}, E) = \mathbb{P}(E = 0) H(U \mid \hat{U}, E = 0) + \mathbb{P}(E = 1) H(U \mid \hat{U}, E = 1).$$
> * Khi $E = 0$, ta có $U = \hat{U}$ nên khi biết $\hat{U}$ thì $U$ không còn độ bất định: $H(U \mid \hat{U}, E = 0) = 0$.
> * Khi $E = 1$, ta có $U \neq \hat{U}$, nghĩa là với mỗi giá trị cố định $\hat{U} = \hat{u}$, biến $U$ chỉ có thể nhận giá trị trong tập $\mathcal{U} \setminus \{\hat{u}\}$ có đúng $|\mathcal{U}| - 1$ phần tử. Áp dụng **Chặn trên của Entropy trên Không gian Hữu hạn** cho từng thớ $\hat{U} = \hat{u}$:
>   $$H(U \mid \hat{U} = \hat{u}, E = 1) \le \log_2\big(|\mathcal{U}| - 1\big), \qquad \forall \hat{u} \in \mathcal{U}.$$
>   Lấy kỳ vọng theo phân phối của $\hat{U}$ (biết $E = 1$), ta thu được $H(U \mid \hat{U}, E = 1) \le \log_2\big(|\mathcal{U}| - 1\big)$.
>
> Thay tất cả vào bất đẳng thức ở Bước 1:
> $$H(U \mid \hat{U}) \le H_2(P_e) + (1 - P_e)\cdot 0 + P_e \log_2\big(|\mathcal{U}| - 1\big) = H_2(P_e) + P_e \log_2\big(|\mathcal{U}| - 1\big).$$

> [!obs] (Trực giác Hai Giai đoạn của Bất đẳng thức Fano)
> Bất đẳng thức $H(U \mid \hat{U}) \le H_2(P_e) + P_e \log_2(|\mathcal{U}| - 1)$ lượng hóa nguyên lý: *nếu một ước lượng $\hat{U}$ có xác suất sai số $P_e$ nhỏ, thì độ bất định còn lại $H(U \mid \hat{U})$ của đại lượng gốc $U$ khi biết $\hat{U}$ cũng phải nhỏ*. Quá trình khôi phục hoàn toàn $U$ từ $\hat{U}$ được tách thành hai câu hỏi tuần tự:
> 1. **Xác định trạng thái đúng/sai ($E = \mathbb{I}_{\{\hat{U} \neq U\}}$):** Cần tối đa $H_2(P_e)$ bit để biết ước lượng $\hat{U}$ có khớp với $U$ hay không.
> 2. **Xác định giá trị thực khi có lỗi ($E = 1$):** Với xác suất $1 - P_e$ (khi $E = 0$), không cần thêm thông tin nào vì $U = \hat{U}$. Chỉ trong biến cố lỗi xảy ra với xác suất $P_e$, biến $U$ rơi vào một trong $|\mathcal{U}| - 1$ trạng thái còn lại khác $\hat{U}$, mang độ bất định tối đa $\log_2(|\mathcal{U}| - 1)$ bit (đạt được khi phân phối lỗi trải đều).

> [!thm] (Định lý Mã hóa Nguồn Khối Cố định - Chiều đảo)
> Xét nguồn rời rạc không nhớ $X^n \sim P_X^{\otimes n}$ trên bảng chữ cái hữu hạn $\mathcal{X}$ với entropy mỗi ký tự là $H(X)$. Với mọi tốc độ $R < H(X)$ và mọi dãy mã nguồn khối $(n, M_n)$ có $\frac{1}{n}\log_2 M_n \le R$, xác suất lỗi giải mã bị chặn dưới tách biệt khỏi $0$:
> $$\liminf_{n \to \infty} P_e^{(n)} \ge \frac{H(X) - R}{\log_2 |\mathcal{X}|} > 0.$$

> [!prf]
> Xét một mã nguồn khối $(n, M_n)$ bất kỳ có tốc độ $\frac{1}{n}\log_2 M_n \le R < H(X)$ và xác suất lỗi $P_e^{(n)} = \mathbb{P}(\hat{X}^n \neq X^n)$. (Nếu $|\mathcal{X}| = 1$ thì $H(X) = 0$, điều kiện $R < H(X)$ vô nghiệm; do đó xét $|\mathcal{X}| \ge 2$).
>
> **Bước 1: Áp dụng Bất đẳng thức Fano cho vector khối $(X^n, \hat{X}^n) \in \mathcal{X}^n \times \mathcal{X}^n$.**
> Với không gian $\mathcal{U} = \mathcal{X}^n$ có lực lượng $|\mathcal{X}^n| = |\mathcal{X}|^n$, áp dụng **Bất đẳng thức Fano**:
> $$H(X^n \mid \hat{X}^n) \le H_2\big(P_e^{(n)}\big) + P_e^{(n)} \log_2\big(|\mathcal{X}|^n - 1\big).$$
> Theo **Hình học của Hàm Entropy Nhị phân**, $H_2(P_e^{(n)}) \le 1$, và $\log_2(|\mathcal{X}|^n - 1) \le \log_2(|\mathcal{X}|^n) = n \log_2 |\mathcal{X}|$. Suy ra dạng làm yếu:
> $$H(X^n \mid \hat{X}^n) \le 1 + P_e^{(n)} n \log_2 |\mathcal{X}|.$$
>
> **Bước 2: Chặn hai phía thông tin tương hỗ $I(X^n; \hat{X}^n)$.**
> * *Chặn dưới:* Vì $X_1, \dots, X_n$ độc lập cùng phân phối $P_X$, theo trường hợp đạt dấu bằng của **Tính Bán cộng của Entropy Đồng thời**, ta có $H(X^n) = \sum_{i=1}^n H(X_i) = n H(X)$. Từ định nghĩa **Thông tin Tương hỗ**:
>   $$\begin{aligned}
>   I(X^n; \hat{X}^n) &= H(X^n) - H(X^n \mid \hat{X}^n) \\
>   &\ge n H(X) - 1 - P_e^{(n)} n \log_2 |\mathcal{X}|.
>   \end{aligned}$$
> * *Chặn trên:* Vì $\hat{X}^n = g_n(f_n(X^n))$ chỉ nhận tối đa $M_n \le 2^{nR}$ giá trị phân biệt trong $\mathcal{X}^n$, kết hợp **Chặn trên của Thông tin Tương hỗ** và **Chặn trên của Entropy trên Không gian Hữu hạn**:
>   $$I(X^n; \hat{X}^n) \le H(\hat{X}^n) \le \log_2 M_n \le nR.$$
>
> **Bước 3: Kết hợp hai chặn và lấy giới hạn.**
> Nối hai bất đẳng thức trên lại:
> $$n H(X) - 1 - P_e^{(n)} n \log_2 |\mathcal{X}| \le I(X^n; \hat{X}^n) \le nR.$$
> Chuyển vế và chia cả hai vế cho $n \log_2 |\mathcal{X}| > 0$:
> $$P_e^{(n)} \ge \frac{H(X) - R}{\log_2 |\mathcal{X}|} - \frac{1}{n \log_2 |\mathcal{X}|}.$$
> Lấy $\liminf_{n \to \infty}$ hai vế, số hạng $\frac{1}{n \log_2 |\mathcal{X}|} \to 0$, ta thu được:
> $$\liminf_{n \to \infty} P_e^{(n)} \ge \frac{H(X) - R}{\log_2 |\mathcal{X}|} > 0.$$
> Như vậy khi $R < H(X)$, xác suất lỗi giải mã không bao giờ có thể tiến về $0$ bất kể cách thiết kế bộ mã hóa và giải mã.

> [!obs] (Ngưỡng Chuyển Pha Shannon và Sự Đánh đổi trong Mã hóa Nguồn)
> Kết hợp chiều thuận và chiều đảo của **Định lý Mã hóa Nguồn Khối Cố định**, đại lượng **Entropy Shannon** $H(X)$ đóng vai trò là giới hạn vật lý (*fundamental compression limit*) chia không gian tốc độ mã hóa thành hai vùng đối lập khi $n \to \infty$:
> * **Vùng khả đạt ($R > H(X)$):** Chỉ cần cấp dư một lượng bit nhỏ tùy ý trên mỗi ký tự so với $H(X)$, xác suất lỗi khối $P_e^{(n)}$ suy giảm theo hàm mũ về $0$.
> * **Vùng bất khả thi ($R < H(X)$):** Việc nén dưới ngưỡng entropy làm số lượng chỉ số $M_n \le 2^{nR}$ nhỏ hơn đáng kể so với lực lượng $2^{n(H(X) - \epsilon)}$ của tập điển hình. Theo nguyên lý chuồng bồ câu xác suất, không gian mã không đủ sức chứa khối lượng xác suất của tập điển hình, buộc xác suất lỗi $P_e^{(n)}$ bị chặn dưới tách biệt khỏi $0$ bất kể độ phức tạp của thuật toán mã hóa.