
# Kiến thức Bổ trợ Xác suất

> [!lem] (Định lý Kỳ vọng Toàn phần - Luật Kỳ vọng Lặp)
> Cho hai biến ngẫu nhiên (hoặc vector ngẫu nhiên) $X$ và $Y$ xác định trên cùng một không gian xác suất, và $g(X)$ là một hàm đo được thỏa mãn $\mathbb{E}[|g(X)|] < \infty$. Khi đó:
> $$\mathbb{E}\big[\mathbb{E}[g(X) \mid Y]\big] = \mathbb{E}[g(X)].$$

> [!prf]
> Xét trường hợp liên tục với $f_{X,Y}(x, y)$ là mật độ đồng thời, $f_Y(y)$ là mật độ biên của $Y$, và $f_{X \mid Y}(x \mid y) = \frac{f_{X,Y}(x, y)}{f_Y(y)}$ trên giá của $Y$:
> $$\mathbb{E}[g(X) \mid Y = y] = \int_{\mathcal{X}} g(x) f_{X \mid Y}(x \mid y) dx = \int_{\mathcal{X}} g(x) \frac{f_{X,Y}(x, y)}{f_Y(y)} dx.$$
> Khi đó, $\mathbb{E}[g(X) \mid Y]$ là một biến ngẫu nhiên theo $Y$. Lấy kỳ vọng của biến ngẫu nhiên này theo phân phối biên $f_Y(y)$:
> $$\mathbb{E}\big[\mathbb{E}[g(X) \mid Y]\big] = \int_{\mathcal{Y}} \left( \int_{\mathcal{X}} g(x) \frac{f_{X,Y}(x, y)}{f_Y(y)} dx \right) f_Y(y) dy.$$
> Áp dụng Định lý Fubini để đổi thứ tự lấy tích phân:
> $$\mathbb{E}\big[\mathbb{E}[g(X) \mid Y]\big] = \int_{\mathcal{X}} g(x) \left( \int_{\mathcal{Y}} f_{X,Y}(x, y) dy \right) dx = \int_{\mathcal{X}} g(x) f_X(x) dx = \mathbb{E}[g(X)].$$
> Trường hợp biến ngẫu nhiên rời rạc được chứng minh hoàn toàn tương tự bằng cách thay dấu tích phân bằng dấu tổng.

> [!lem] (Định lý Phương sai Toàn phần - Law of Total Variance)
> Cho hai biến ngẫu nhiên $X$ và $Y$ thỏa mãn $\mathbb{E}[X^2] < \infty$. Phương sai của $X$ phân rã thành tổng của kỳ vọng phương sai có điều kiện và phương sai của kỳ vọng có điều kiện:
> $$\operatorname{Var}(X) = \mathbb{E}\big[\operatorname{Var}(X \mid Y)\big] + \operatorname{Var}\big(\mathbb{E}[X \mid Y]\big).$$

> [!prf]
> Theo định nghĩa phương sai có điều kiện:
> $$\operatorname{Var}(X \mid Y) = \mathbb{E}[X^2 \mid Y] - \big(\mathbb{E}[X \mid Y]\big)^2.$$
> Lấy kỳ vọng hai vế theo luật kỳ vọng toàn phần:
> $$\mathbb{E}\big[\operatorname{Var}(X \mid Y)\big] = \mathbb{E}\big[\mathbb{E}[X^2 \mid Y]\big] - \mathbb{E}\Big[\big(\mathbb{E}[X \mid Y]\big)^2\Big] = \mathbb{E}[X^2] - \mathbb{E}\Big[\big(\mathbb{E}[X \mid Y]\big)^2\Big].$$
> Mặt khác, xét biến ngẫu nhiên $Z = \mathbb{E}[X \mid Y]$. Theo định nghĩa phương sai của $Z$:
> $$\operatorname{Var}(Z) = \mathbb{E}[Z^2] - (\mathbb{E}[Z])^2 = \mathbb{E}\Big[\big(\mathbb{E}[X \mid Y]\big)^2\Big] - \big(\mathbb{E}[\mathbb{E}[X \mid Y]]\big)^2.$$
> Dùng luật kỳ vọng toàn phần $\mathbb{E}[\mathbb{E}[X \mid Y]] = \mathbb{E}[X]$:
> $$\operatorname{Var}\big(\mathbb{E}[X \mid Y]\big) = \mathbb{E}\Big[\big(\mathbb{E}[X \mid Y]\big)^2\Big] - (\mathbb{E}[X])^2.$$
> Cộng hai đẳng thức lại với nhau:
> $$\mathbb{E}\big[\operatorname{Var}(X \mid Y)\big] + \operatorname{Var}\big(\mathbb{E}[X \mid Y]\big) = \mathbb{E}[X^2] - (\mathbb{E}[X])^2 = \operatorname{Var}(X).$$

> [!lem] (Bất đẳng thức Cauchy–Schwarz cho Biến Ngẫu nhiên)
> Cho hai biến ngẫu nhiên $U$ và $V$ có kỳ vọng bậc hai hữu hạn ($\mathbb{E}[U^2] < \infty$, $\mathbb{E}[V^2] < \infty$). Khi đó:
> $$\big(\mathbb{E}[UV]\big)^2 \le \mathbb{E}[U^2] \mathbb{E}[V^2].$$
> Hệ quả trực tiếp cho Hiệp phương sai:
> $$\big[\operatorname{Cov}(U, V)\big]^2 \le \operatorname{Var}(U) \operatorname{Var}(V).$$
> Dấu đẳng thức xảy ra khi và chỉ khi tồn tại hai hằng số thực $a, b$ không đồng thời bằng 0 sao cho $a U + b V = 0$ hầu chắc chắn (đối với kỳ vọng), hoặc $U$ và $V$ có mối quan hệ tuyến tính hầu chắc chắn (đối với hiệp phương sai).

> [!prf]
> Nếu $\mathbb{E}[V^2] = 0$, biến ngẫu nhiên $V = 0$ hầu chắc chắn, kéo theo cả hai vế đều bằng 0 và bất đẳng thức hiển nhiên đúng.
> Giả sử $\mathbb{E}[V^2] > 0$. Với mọi số thực $t \in \mathbb{R}$, xét biến ngẫu nhiên $(U - tV)^2 \ge 0$. Lấy kỳ vọng:
> $$g(t) = \mathbb{E}\big[(U - tV)^2\big] = \mathbb{E}[U^2] - 2t \mathbb{E}[UV] + t^2 \mathbb{E}[V^2] \ge 0, \quad \forall t \in \mathbb{R}.$$
> Đây là tam thức bậc hai theo $t$ với hệ số bậc hai $\mathbb{E}[V^2] > 0$. Tam thức luôn không âm trên toàn trục số khi và chỉ khi biệt thức rút gọn $\Delta' \le 0$:
> $$\Delta' = \big(\mathbb{E}[UV]\big)^2 - \mathbb{E}[U^2] \mathbb{E}[V^2] \le 0 \implies \big(\mathbb{E}[UV]\big)^2 \le \mathbb{E}[U^2] \mathbb{E}[V^2].$$
> Dấu đẳng thức xảy ra khi và chỉ khi $\Delta' = 0$, tức tồn tại nghiệm thực duy nhất $t_0 = \frac{\mathbb{E}[UV]}{\mathbb{E}[V^2]}$ sao cho $\mathbb{E}[(U - t_0 V)^2] = 0 \iff U - t_0 V = 0$ h.c.c.
> 
> Với hệ quả hiệp phương sai, ta chỉ cần áp dụng bất đẳng thức trên cho hai biến ngẫu nhiên đã chuẩn hóa tâm sai số: $U_0 = U - \mathbb{E}[U]$ và $V_0 = V - \mathbb{E}[V]$.

> [!lem] (Tính chất Đưa Biến Đo Được ra Ngoài Dấu Kỳ vọng Có Điều kiện)
> Cho $X, Y$ là các biến ngẫu nhiên và $g(Y)$ là hàm đo được của $Y$. Giả sử $X$ và $g(Y)X$ khả tích. Khi đó:
> $$\mathbb{E}[g(Y)X \mid Y] = g(Y) \mathbb{E}[X \mid Y] \quad \text{hầu chắc chắn}.$$

> [!prf]
> Theo định nghĩa xác suất giải tích, kỳ vọng có điều kiện $\mathbb{E}[g(Y)X \mid Y]$ được tính bằng cách tích phân theo phân phối có điều kiện của $X$ khi biết $Y = y$.
> Khi cố định điều kiện $Y = y$, đại lượng $g(Y)$ trở thành hằng số thực $g(y)$:
> $$\mathbb{E}[g(Y)X \mid Y = y] = \int_{\mathcal{X}} g(y) x \, dP(x \mid Y = y) = g(y) \int_{\mathcal{X}} x \, dP(x \mid Y = y) = g(y) \mathbb{E}[X \mid Y = y].$$
> Thay giá trị cụ thể $y$ bằng biến ngẫu nhiên $Y$, ta thu được đẳng thức hầu chắc chắn: $\mathbb{E}[g(Y)X \mid Y] = g(Y)\mathbb{E}[X \mid Y]$.

> [!lem] (Bất đẳng thức Jensen cho Kỳ vọng Có Điều kiện)
> Cho biến ngẫu nhiên $X$ thỏa mãn $\mathbb{E}[|X|] < \infty$ và $Y$ là một biến ngẫu nhiên bất kỳ. Nếu $g: \mathbb{R} \to \mathbb{R}$ là một hàm lồi (convex function) và $\mathbb{E}[|g(X)|] < \infty$, thì:
> $$g\big(\mathbb{E}[X \mid Y]\big) \le \mathbb{E}[g(X) \mid Y] \quad \text{hầu chắc chắn}.$$
> Nếu $g$ là hàm lồi ngặt (strictly convex), dấu đẳng thức xảy ra khi và chỉ khi $X = \mathbb{E}[X \mid Y]$ hầu chắc chắn (tức $X$ là một hàm đo được theo $Y$).

> [!prf]
> Vì $g$ là hàm lồi trên $\mathbb{R}$, tại mỗi điểm $t_0 \in \mathbb{R}$, luôn tồn tại một tiếp tuyến (hoặc dưới vi phân) nằm dưới đồ thị của $g$:
> $$g(t) \ge g(t_0) + c(t_0)(t - t_0), \quad \forall t \in \mathbb{R},$$
> trong đó $c(t_0)$ là hệ số góc của tiếp tuyến tại $t_0$.
> 
> Đặt $t_0 = \mathbb{E}[X \mid Y]$ và $t = X$. Bất đẳng thức trở thành:
> $$g(X) \ge g\big(\mathbb{E}[X \mid Y]\big) + c\big(\mathbb{E}[X \mid Y]\big) \cdot \big(X - \mathbb{E}[X \mid Y]\big).$$
> Lấy kỳ vọng có điều kiện theo $Y$ ở cả hai vế. Do tính đơn điệu và tính tuyến tính của kỳ vọng có điều kiện, đồng thời các đại lượng hàm của $Y$ đóng vai trò là hằng số:
> $$\mathbb{E}[g(X) \mid Y] \ge g\big(\mathbb{E}[X \mid Y]\big) + c\big(\mathbb{E}[X \mid Y]\big) \cdot \mathbb{E}\big[X - \mathbb{E}[X \mid Y] \;\big|\; Y\big].$$
> Vì $\mathbb{E}\big[X - \mathbb{E}[X \mid Y] \;\big|\; Y\big] = \mathbb{E}[X \mid Y] - \mathbb{E}[X \mid Y] = 0$, số hạng thứ hai triệt tiêu hầu chắc chắn.
> Ta thu được:
> $$\mathbb{E}[g(X) \mid Y] \ge g\big(\mathbb{E}[X \mid Y]\big) \quad \text{hầu chắc chắn}.$$

> [!lem] (Tính Độc lập của các Hàm Đo Được)
> Cho hai biến ngẫu nhiên (hoặc vector ngẫu nhiên) $X$ và $Y$ độc lập ngẫu nhiên với nhau ($X \perp\!\!\!\perp Y$). Khi đó với mọi hàm đo được Borel $g$ và $h$:
> $$g(X) \perp\!\!\!\perp h(Y).$$
> Kéo theo hiệp phương sai giữa chúng triệt tiêu (nếu các biến khả tích bậc hai):
> $$\operatorname{Cov}\big(g(X), h(Y)\big) = 0.$$

> [!prf]
> Với mọi tập Borel $A, B \in \mathcal{B}(\mathbb{R})$, xét hai biến cố $\{g(X) \in A\}$ và $\{h(Y) \in B\}$. 
> Đặt các tập tiền ảnh tương ứng là $E_1 = g^{-1}(A) \in \mathcal{B}(\mathbb{R})$ và $E_2 = h^{-1}(B) \in \mathcal{B}(\mathbb{R})$.
> Do $X \perp\!\!\!\perp Y$, xác suất đồng thời phân rã thành tích xác suất biên:
> $$P\big(g(X) \in A, h(Y) \in B\big) = P(X \in E_1, Y \in E_2) = P(X \in E_1) P(Y \in E_2) = P\big(g(X) \in A\big) P\big(h(Y) \in B\big).$$
> Đẳng thức này nghiệm đúng với mọi tập Borel $A, B$, do đó $g(X)$ và $h(Y)$ độc lập ngẫu nhiên.
> Khi $g(X)$ và $h(Y)$ có kỳ vọng hữu hạn, tính độc lập suy ra $\mathbb{E}[g(X)h(Y)] = \mathbb{E}[g(X)]\mathbb{E}[h(Y)]$, kéo theo $\operatorname{Cov}(g(X), h(Y)) = 0$.

> [!lem] (Tiêu chuẩn Triệt tiêu Hầu chắc chắn của Biến ngẫu nhiên Không âm)
> Cho $Z$ là một biến ngẫu nhiên không âm ($Z \ge 0$ hầu chắc chắn). Khi đó:
> $$\mathbb{E}[Z] = 0 \iff Z = 0 \quad \text{hầu chắc chắn}.$$
> Hệ quả: Nếu biến ngẫu nhiên $W$ thỏa mãn $\operatorname{Var}(W) = 0$, thì $W = \mathbb{E}[W]$ hầu chắc chắn.

> [!prf]
> **Chiều ($\impliedby$):** Nếu $Z = 0$ h.c.c., hiển nhiên $\mathbb{E}[Z] = 0$.
> 
> **Chiều ($\implies$):** Với mỗi số nguyên dương $k \ge 1$, xét tập $A_k = \{Z \ge \frac{1}{k}\}$. 
> Do $Z \ge 0$, ta có đánh giá qua hàm chỉ thị: $Z \ge \frac{1}{k} \mathbb{I}_{A_k}$.
> Lấy kỳ vọng hai vế:
> $$\mathbb{E}[Z] \ge \frac{1}{k} \mathbb{E}[\mathbb{I}_{A_k}] = \frac{1}{k} P(A_k) \ge 0.$$
> Vì $\mathbb{E}[Z] = 0$, ta buộc phải có $P(A_k) = 0$ với mọi $k \ge 1$.
> Mặt khác, biến cố $\{Z > 0\}$ là hội đếm được của dãy tập tăng $A_k$:
> $$\{Z > 0\} = \bigcup_{k=1}^\infty \left\{ Z \ge \frac{1}{k} \right\} = \bigcup_{k=1}^\infty A_k.$$
> Áp dụng tính cộng liên tục của độ đo xác suất:
> $$P(Z > 0) = P\left( \bigcup_{k=1}^\infty A_k \right) \le \sum_{k=1}^\infty P(A_k) = 0.$$
> Do $Z \ge 0$ h.c.c. và $P(Z > 0) = 0$, suy ra $P(Z = 0) = 1$, tức $Z = 0$ hầu chắc chắn.
> 
> Đối với hệ quả: Đặt $Z = (W - \mathbb{E}[W])^2 \ge 0$. Ta có $\mathbb{E}[Z] = \operatorname{Var}(W) = 0$. Theo mệnh đề trên, $Z = 0$ h.c.c. $\iff (W - \mathbb{E}[W])^2 = 0$ h.c.c. $\iff W = \mathbb{E}[W]$ hầu chắc chắn.

# Cơ sở Lý thuyết Thông tin

> [!obs] (Motivation: Hệ Thước đo Thông tin và Mối liên hệ với Thống kê Suy diễn)
> Lý thuyết Thông tin cung cấp hệ công cụ giải tích để định lượng ba đại lượng cốt lõi của các bài toán thống kê:
> 
> 1. **Độ bất định nội tại (Uncertainty):** Đo lường mức độ biến động ngẫu nhiên của một phân phối thông qua phiếm hàm **Entropy** $H(P)$ (hoặc $h(P)$ trong trường hợp liên tục).
> 2. **Khoảng cách phân phối (Divergence):** Đo lường sai khác thông tin định hướng giữa hai phân phối $P$ và $Q$ thông qua **Phân kỳ Kullback–Leibler** $D_{\mathrm{KL}}(P \parallel Q)$. Đây là nền tảng giải tích cho:
>    * *Phương pháp MLE:* Tìm tham số mô hình tối ưu tương đương việc cực tiểu hóa phân kỳ KL từ mô hình lý thuyết $P_\theta$ đến phân phối thực nghiệm $\hat{P}_n$.
>    * *Lượng tin Fisher:* Ma trận Fisher chính là Hessian (đạo hàm cấp 2) của phân kỳ KL giữa hai phân phối lân cận $P_\theta$ và $P_{\theta+\Delta\theta}$.
> 3. **Mức độ phụ thuộc ngẫu nhiên & Bảo toàn dữ liệu (Mutual Information):** Đại lượng $I(X; Y) = D_{\mathrm{KL}}(P_{X,Y} \parallel P_X \otimes P_Y)$ định lượng toàn bộ tương quan (kể cả phi tuyến) giữa hai biến ngẫu nhiên. Trong bài toán rút gọn dữ liệu:
>    * *Tiêu chuẩn Thống kê Đủ:* Phép rút gọn mẫu $X \mapsto T(X)$ bảo toàn trọn vẹn thông tin về tham số $\theta$ khi và chỉ khi $I(\theta; T(X)) = I(\theta; X)$.
>    * *Khử nhiễu Rao–Blackwell:* Phép chiếu kỳ vọng có điều kiện $\mathbb{E}[W \mid T]$ lọc bỏ phần entropy nhiễu $H(W \mid T) > 0$ độc lập với $\theta$ để làm giảm phương sai ước lượng.

> [!def] (Entropy và Cross-Entropy)
> Xét biến ngẫu nhiên $X$ có phân phối $P$.
> 1. Nếu $X$ là biến ngẫu nhiên rời rạc với hàm khối xác suất $p(x)$, **Entropy Shannon** là:
>    $$H(P) = -\sum_{x \in \mathcal{X}} p(x) \ln p(x) = -\mathbb{E}_P[\ln p(X)].$$
>    Nếu $X$ là biến ngẫu nhiên liên tục với hàm mật độ $p(x)$, **Entropy vi phân** (*differential entropy*) là:
>    $$h(P) = -\int_{\mathcal{X}} p(x) \ln p(x) dx = -\mathbb{E}_P[\ln p(X)].$$
> 2. Cho $Q$ là một phân phối khác với hàm mật độ (hoặc pmf) $q(x)$. **Cross-Entropy** (Entropy chéo) giữa $P$ và $Q$ là:
>    $$H(P, Q) = -\mathbb{E}_P[\ln q(X)] = -\int_{\mathcal{X}} p(x) \ln q(x) dx.$$

> [!def] (Phân kỳ Kullback-Leibler)
> **Phân kỳ Kullback-Leibler** (*KL Divergence* hay *Relative Entropy*) từ phân phối $Q$ đến phân phối $P$ được định nghĩa là:
> $$D_{\mathrm{KL}}(P \parallel Q) = \mathbb{E}_P\left[ \ln \frac{p(X)}{q(X)} \right] = \int_{\mathcal{X}} p(x) \ln \frac{p(x)}{q(X)} dx.$$
> Bằng định nghĩa, ta có hệ thức phân rã:
> $$D_{\mathrm{KL}}(P \parallel Q) = H(P, Q) - h(P) \quad (\text{hoặc } H(P, Q) - H(P) \text{ trong trường hợp rời rạc}).$$

> [!lem] (Bất đẳng thức Gibbs)
> Với mọi cặp phân phối xác suất $P$ và $Q$, phân kỳ Kullback-Leibler luôn không âm:
> $$D_{\mathrm{KL}}(P \parallel Q) \ge 0.$$
> Dấu đẳng thức xảy ra khi và chỉ khi $P = Q$ hầu chắc chắn.

> [!prf]
> Khai triển phân kỳ KL theo định nghĩa kỳ vọng:
> $$D_{\mathrm{KL}}(P \parallel Q) = \mathbb{E}_P\left[ -\ln \frac{q(X)}{p(X)} \right].$$
> Vì hàm số $f(t) = -\ln(t)$ là một hàm lồi ngặt (strictly convex) trên khoảng $(0, \infty)$, áp dụng Bất đẳng thức Jensen:
> $$\mathbb{E}_P\left[ -\ln \frac{q(X)}{p(X)} \right] \ge -\ln \left( \mathbb{E}_P\left[ \frac{q(X)}{p(X)} \right] \right) = -\ln \left( \int_{\mathcal{X}} \frac{q(x)}{p(x)} p(x) dx \right) = -\ln \left( \int_{\mathcal{X}} q(x) dx \right) = -\ln(1) = 0.$$
> Dấu đẳng thức trong Bất đẳng thức Jensen đối với hàm lồi ngặt xảy ra khi và chỉ khi biến ngẫu nhiên bên trong là hằng số hầu chắc chắn theo độ đo $P$: $\frac{q(X)}{p(X)} = c$ h.c.c. 
> Lấy tích phân hai vế: $\int_{\mathcal{X}} q(x) dx = c \int_{\mathcal{X}} p(x) dx \implies 1 = c \cdot 1 \implies c = 1$. Kéo theo $p(X) = q(X)$ hầu chắc chắn.

> [!obs] (Tính Chất Khoảng cách Phi Đối xứng của Phân kỳ KL)
> Phân kỳ Kullback–Leibler thỏa mãn hai tiên đề của một hàm khoảng cách:
> 1. Tính không âm: $D_{\mathrm{KL}}(P \parallel Q) \ge 0$.
> 2. Phân biệt được: $D_{\mathrm{KL}}(P \parallel Q) = 0 \iff P = Q$ hầu chắc chắn.
> 
> Tuy nhiên, $D_{\mathrm{KL}}$ không phải là một metric toán học vì không có tính đối xứng ($D_{\mathrm{KL}}(P \parallel Q) \ne D_{\mathrm{KL}}(Q \parallel P)$) và không thỏa mãn bất đẳng thức tam giác. Nó đóng vai trò là một khoảng cách định hướng (directed divergence), đo lường mức độ bất cân xứng thông tin khi dùng phân phối $Q$ làm phép xấp xỉ cho phân phối cơ sở $P$.

> [!def] (Phân kỳ Kullback–Leibler Có Điều kiện)
> Cho hai phân phối đồng thời $P_{X,Y}$ và $Q_{X,Y}$. **Phân kỳ KL có điều kiện** của $Y$ khi biết $X$ (lấy kỳ vọng theo phân phối biên $P_X$) được định nghĩa là:
> $$D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X) = \mathbb{E}_{X \sim P_X}\big[ D_{\mathrm{KL}}(P_{Y \mid X = X} \parallel Q_{Y \mid X = X}) \big] = \sum_{x} P_X(x) \sum_{y} P_{Y \mid X}(y \mid x) \ln \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)}.$$
> Do tính không âm của phân kỳ KL trên từng thớ $x$ ($D_{\mathrm{KL}} \ge 0$), ta luôn có:
> $$D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X) \ge 0,$$
> dấu đẳng thức xảy ra khi và chỉ khi $P_{Y \mid X}(y \mid x) = Q_{Y \mid X}(y \mid x)$ với mọi cặp $(x, y)$ thỏa $P_X(x) > 0$.

> [!lem] (Quy tắc Chuỗi cho Phân kỳ Kullback–Leibler - Chain Rule for Relative Entropy)
> Cho hai phân phối đồng thời $P_{X,Y}$ và $Q_{X,Y}$ trên cùng không gian $\mathcal{X} \times \mathcal{Y}$. Phân kỳ KL đồng thời phân rã thành tổng của phân kỳ KL biên và phân kỳ KL có điều kiện:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X) + D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X).$$
> Hoán đổi vai trò hai biến, ta cũng có phân rã tương đương:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_Y \parallel Q_Y) + D_{\mathrm{KL}}(P_{X \mid Y} \parallel Q_{X \mid Y} \mid P_Y).$$

> [!prf]
> Khai triển định nghĩa phân kỳ KL của phân phối đồng thời:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = \sum_{x, y} P_{X,Y}(x, y) \ln \frac{P_{X,Y}(x, y)}{Q_{X,Y}(x, y)}.$$
> Tách phân phối đồng thời thành tích của phân phối biên và phân phối có điều kiện:
> $$P_{X,Y}(x, y) = P_X(x) P_{Y \mid X}(y \mid x), \qquad Q_{X,Y}(x, y) = Q_X(x) Q_{Y \mid X}(y \mid x).$$
> Tách số hạng logarit của tỷ số thành tổng:
> $$\ln \frac{P_{X,Y}(x, y)}{Q_{X,Y}(x, y)} = \ln \left( \frac{P_X(x)}{Q_X(x)} \cdot \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)} \right) = \ln \frac{P_X(x)}{Q_X(x)} + \ln \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)}.$$
> Thay vào biểu thức tổng:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = \sum_{x, y} P_{X,Y}(x, y) \ln \frac{P_X(x)}{Q_X(x)} + \sum_{x, y} P_{X,Y}(x, y) \ln \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)}.$$
> * **Đối với số hạng thứ nhất:** Lấy tổng theo $y$ trước, do $\sum_y P_{X,Y}(x, y) = P_X(x)$:
>    $$\sum_{x} \left( \sum_{y} P_{X,Y}(x, y) \right) \ln \frac{P_X(x)}{Q_X(x)} = \sum_{x} P_X(x) \ln \frac{P_X(x)}{Q_X(x)} = D_{\mathrm{KL}}(P_X \parallel Q_X).$$
> * **Đối với số hạng thứ hai:** Thay $P_{X,Y}(x, y) = P_X(x) P_{Y \mid X}(y \mid x)$:
>    $$\sum_{x} P_X(x) \sum_{y} P_{Y \mid X}(y \mid x) \ln \frac{P_{Y \mid X}(y \mid x)}{Q_{Y \mid X}(y \mid x)} = D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X).$$
> Cộng hai số hạng lại, ta thu được:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X) + D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X).$$
> Hoán vị đối xứng vai trò của $X$ và $Y$ suy ra đẳng thức theo phân phối biên $P_Y$.

> [!prp] (Tính Đơn điệu của Phân kỳ Kullback–Leibler - Monotonicity of Relative Entropy)
> Cho hai phân phối đồng thời $P_{X,Y}$ và $Q_{X,Y}$ xác định trên cùng không gian $\mathcal{X} \times \mathcal{Y}$. Phân kỳ KL của phân phối đồng thời luôn không nhỏ hơn phân kỳ KL của các phân phối biên tương ứng:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) \ge D_{\mathrm{KL}}(P_X \parallel Q_X),$$
> và tương tự:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) \ge D_{\mathrm{KL}}(P_Y \parallel Q_Y).$$
> Dấu đẳng thức $D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X)$ xảy ra khi và chỉ khi phân phối có điều kiện của hai mô hình trùng nhau hầu chắc chắn:
> $$P_{Y \mid X}(y \mid x) = Q_{Y \mid X}(y \mid x) \quad \text{với mọi } (x, y) \text{ thỏa } P_X(x) > 0.$$

> [!prf]
> Áp dụng trực tiếp **Quy tắc Chuỗi cho Phân kỳ Kullback–Leibler - Chain Rule for Relative Entropy**:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) = D_{\mathrm{KL}}(P_X \parallel Q_X) + D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X).$$
> Do tính không âm của Phân kỳ KL có điều kiện ($D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X) \ge 0$), ta suy ra ngay:
> $$D_{\mathrm{KL}}(P_{X,Y} \parallel Q_{X,Y}) \ge D_{\mathrm{KL}}(P_X \parallel Q_X).$$
> Dấu đẳng thức đạt được khi và chỉ khi số hạng có điều kiện triệt tiêu:
> $$D_{\mathrm{KL}}(P_{Y \mid X} \parallel Q_{Y \mid X} \mid P_X) = 0 \iff P_{Y \mid X}(y \mid x) = Q_{Y \mid X}(y \mid x) \text{ h.c.c.}$$

> [!def] (Thông tin Tương hỗ Shannon - Mutual Information)
> Cho hai biến ngẫu nhiên $X$ và $Y$ nhận giá trị lần lượt trong $\mathcal{X}$ và $\mathcal{Y}$, có phân phối xác suất đồng thời $P_{X,Y}$ với hàm mật độ (hoặc pmf) $p(x, y)$ và các phân phối biên tương ứng là $P_X, P_Y$ với mật độ $p(x), p(y)$.
> 
> **Thông tin tương hỗ** (*Mutual Information*) $I(X; Y)$ giữa $X$ và $Y$ được định nghĩa là Phân kỳ Kullback–Leibler giữa phân phối đồng thời và tích các phân phối biên:
> $$I(X; Y) = D_{\mathrm{KL}}\big(P_{X,Y} \parallel P_X \otimes P_Y\big) = \int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln \frac{p(x, y)}{p(x)p(y)} \, dx \, dy.$$
> 
> **Entropy có điều kiện** (*Conditional Entropy*) của $X$ khi biết $Y$ được định nghĩa là:
> $$H(X \mid Y) = -\int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln p(x \mid y) \, dx \, dy = -\mathbb{E}_{P_{X,Y}}[\ln p(X \mid Y)].$$

> [!prp] (Các Tính chất Cơ bản của Thông tin Tương hỗ)
> Cho hai biến ngẫu nhiên $X$ và $Y$ có các đại lượng Entropy hữu hạn. Khi đó:
> 
> 1. Tính đối xứng:
>    $$I(X; Y) = I(Y; X).$$
> 2. Hệ thức liên hệ qua Entropy và Entropy có điều kiện:
>    $$I(X; Y) = H(X) - H(X \mid Y) = H(Y) - H(Y \mid X).$$
> 3. Phân rã qua Entropy đồng thời:
>    $$I(X; Y) = H(X) + H(Y) - H(X, Y).$$
> 4. Tính không âm và Tiêu chuẩn Độc lập:
>    $$I(X; Y) \ge 0,$$
>    dấu đẳng thức xảy ra khi và chỉ khi $X$ và $Y$ độc lập ngẫu nhiên ($X \perp\!\!\!\perp Y$).

> [!prf]
> **1. Tính đối xứng:**
> Từ định nghĩa phân kỳ KL của phân phối đồng thời và tích phân phối biên:
> $$I(X; Y) = \int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln \frac{p(x, y)}{p(x)p(y)} \, dx \, dy.$$
> Phép nhân các hàm mật độ có tính giao hoán: $p(x)p(y) = p(y)p(x)$ và $p(x, y) = p(y, x)$. Áp dụng định lý Fubini để đổi thứ tự tích phân:
> $$I(X; Y) = \int_{\mathcal{Y}} \int_{\mathcal{X}} p(y, x) \ln \frac{p(y, x)}{p(y)p(x)} \, dy \, dx = I(Y; X).$$
> 
> **2. Hệ thức liên hệ qua Entropy và Entropy có điều kiện:**
> Biểu diễn phân phối đồng thời qua xác suất có điều kiện: $p(x, y) = p(x \mid y)p(y)$. Tách số hạng logarit:
> $$\ln \frac{p(x, y)}{p(x)p(y)} = \ln \frac{p(x \mid y)p(y)}{p(x)p(y)} = \ln \frac{p(x \mid y)}{p(x)} = \ln p(x \mid y) - \ln p(x).$$
> Thay vào biểu thức tích phân của $I(X; Y)$:
> $$I(X; Y) = \int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \big[ \ln p(x \mid y) - \ln p(x) \big] \, dx \, dy$$
> $$= \int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln p(x \mid y) \, dx \, dy - \int_{\mathcal{X}} \left( \int_{\mathcal{Y}} p(x, y) \, dy \right) \ln p(x) \, dx.$$
> Do $\int_{\mathcal{Y}} p(x, y) \, dy = p(x)$, số hạng thứ hai trở thành $-\int_{\mathcal{X}} p(x) \ln p(x) \, dx = H(X)$.
> Số hạng thứ nhất chính là $-H(X \mid Y)$. Do đó:
> $$I(X; Y) = H(X) - H(X \mid Y).$$
> Kết hợp với tính đối xứng: $I(X; Y) = I(Y; X) = H(Y) - H(Y \mid X)$.
> 
> **3. Phân rã qua Entropy đồng thời:**
> Khai triển hàm mật độ đồng thời theo tích xác suất: $\ln p(x, y) = \ln p(y) + \ln p(x \mid y)$.
> Entropy đồng thời $H(X, Y)$ được viết thành:
> $$H(X, Y) = -\int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln p(x, y) \, dx \, dy$$
> $$= -\int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln p(y) \, dx \, dy - \int_{\mathcal{X}} \int_{\mathcal{Y}} p(x, y) \ln p(x \mid y) \, dx \, dy$$
> $$= -\int_{\mathcal{Y}} p(y) \ln p(y) \, dy + H(X \mid Y) = H(Y) + H(X \mid Y).$$
> Suy ra $H(X \mid Y) = H(X, Y) - H(Y)$. Thay vào hệ thức mục 2:
> $$I(X; Y) = H(X) - \big(H(X, Y) - H(Y)\big) = H(X) + H(Y) - H(X, Y).$$
> 
> **4. Tính không âm và tiêu chuẩn độc lập:**
> Áp dụng trực tiếp **Bất đẳng thức Gibbs** cho hai phân phối $P_{X,Y}$ và $P_X \otimes P_Y$:
> $$I(X; Y) = D_{\mathrm{KL}}\big(P_{X,Y} \parallel P_X \otimes P_Y\big) \ge 0.$$
> Dấu đẳng thức xảy ra khi và chỉ khi $P_{X,Y} = P_X \otimes P_Y$ hầu chắc chắn, tức $p(x, y) = p(x)p(y)$ hầu khắp nơi. Đây chính là điều kiện cần và đủ để hai biến ngẫu nhiên $X$ và $Y$ độc lập ngẫu nhiên: $X \perp\!\!\!\perp Y$.

> [!lem] (Điều kiện hóa không làm tăng Entropy - Conditioning Reduces Entropy)
> Cho hai biến ngẫu nhiên $X$ và $Y$ có các đại lượng entropy hữu hạn. Khi đó:
> $$H(X \mid Y) \le H(X),$$
> dấu đẳng thức xảy ra khi và chỉ khi $X$ và $Y$ độc lập ngẫu nhiên ($X \perp\!\!\!\perp Y$).

> [!prf]
> Theo **Các Tính chất Cơ bản của Thông tin Tương hỗ**, ta có:
> $$I(X; Y) = H(X) - H(X \mid Y).$$
> Vì thông tin tương hỗ luôn không âm ($I(X; Y) \ge 0$), suy ra ngay:
> $$H(X) - H(X \mid Y) \ge 0 \iff H(X \mid Y) \le H(X).$$
> Dấu đẳng thức xảy ra khi và chỉ khi $I(X; Y) = 0 \iff X \perp\!\!\!\perp Y$.

> [!lem] (Tính Bán cộng của Entropy Đồng thời - Sub-additivity of Entropy)
> Cho $n$ biến ngẫu nhiên $X_1, \dots, X_n$. Entropy của phân phối đồng thời luôn bị chặn trên bởi tổng entropy của các biến thành phần:
> $$H(X_1, \dots, X_n) \le \sum_{i=1}^n H(X_i),$$
> dấu đẳng thức xảy ra khi và chỉ khi $X_1, \dots, X_n$ độc lập ngẫu nhiên toàn phần.

> [!prf]
> Áp dụng quy tắc chuỗi cho entropy đồng thời của $n$ biến ngẫu nhiên:
> $$H(X_1, \dots, X_n) = \sum_{i=1}^n H(X_i \mid X_1, \dots, X_{i-1}).$$
> Áp dụng **Điều kiện hóa không làm tăng Entropy**, trên mỗi số hạng ta có:
> $$H(X_i \mid X_1, \dots, X_{i-1}) \le H(X_i).$$
> Lấy tổng hai vế từ $i = 1$ đến $n$, ta thu được $H(X_1, \dots, X_n) \le \sum_{i=1}^n H(X_i)$.
> Đẳng thức xảy ra khi và chỉ khi $H(X_i \mid X_1, \dots, X_{i-1}) = H(X_i)$ với mọi $i$, tức các biến độc lập ngẫu nhiên đôi một và toàn phần.

> [!lem] (Entropy của Hàm Đo Được - Functions of Random Variables)
> Cho biến ngẫu nhiên $X$ và một hàm đo được tất định $g$. Khi đó:
> $$H(g(X)) \le H(X),$$
> dấu đẳng thức xảy ra khi và chỉ khi $g$ là một ánh xạ đơn ánh trên giá của $X$.

> [!prf]
> Xét cặp $(X, g(X))$. Do $g(X)$ là hàm tất định của $X$, khi biết $X$ thì $g(X)$ không còn bất kỳ độ bất định nào: $H(g(X) \mid X) = 0$.
> Áp dụng quy tắc chuỗi cho entropy đồng thời:
> $$H(X, g(X)) = H(X) + H(g(X) \mid X) = H(X) + 0 = H(X).$$
> Mặt khác, phân rã quy tắc chuỗi theo chiều ngược lại:
> $$H(X, g(X)) = H(g(X)) + H(X \mid g(X)).$$
> Do đó:
> $$H(X) = H(g(X)) + H(X \mid g(X)).$$
> Vì entropy có điều kiện luôn không âm ($H(X \mid g(X)) \ge 0$), ta suy ra ngay:
> $$H(g(X)) \le H(X).$$
> Dấu đẳng thức xảy ra khi và chỉ khi $H(X \mid g(X)) = 0$, tức khi biết giá trị $g(X)$ ta xác định được duy nhất giá trị của $X$ (ánh xạ đơn ánh).

# Hàm Hợp lý và Ước lượng Điểm

> [!def] (Hàm hợp lý - Likelihood function)
> Xét mẫu ngẫu nhiên $X = (X_1, \dots, X_n)$ tuân theo phân phối xác suất có hàm mật độ (pdf) hoặc hàm khối (pmf) đồng thời $f(x \mid \theta)$ với $\theta \in \Theta \subset \mathbb{R}^p$.
> 
> Khi mẫu quan sát $X = x$ đã được cố định, hàm số thực đối với biến tham số $\theta$:
> $$L(\theta \mid x) = f(x \mid \theta) = \prod_{i=1}^n f(x_i \mid \theta)$$
> được gọi là **hàm hợp lý** (*likelihood function*). 
> **Hàm log-hợp-lý** (*log-likelihood*) được định nghĩa là:
> $$\ell(\theta \mid x) = \ln L(\theta \mid x) = \sum_{i=1}^n \ln f(x_i \mid \theta).$$

> [!def] (Ước lượng điểm - Point estimator)
> Cho $\tau(\theta)$ là một hàm của tham số $\theta$ cần được ước lượng. Một **ước lượng điểm** (*point estimator*) của $\tau(\theta)$ là một thống kê $W(X_1, \dots, X_n)$, tức là một hàm đo được của mẫu ngẫu nhiên và không phụ thuộc vào tham số chưa biết.
> 
> Thuật ngữ phân biệt:
> * $W(X_1, \dots, X_n)$ là một biến ngẫu nhiên, được gọi là **ước lượng** (*estimator*).
> * $W(x_1, \dots, x_n)$ là một giá trị thực cụ thể tính toán từ dữ liệu mẫu quan sát, gọi là **giá trị ước lượng** (*estimate*).

# Phương pháp Moment và MLE

> [!def] (Phương pháp Moment - Method of Moments)
> Xét bài toán ước lượng vector tham số $\theta = (\theta_1, \dots, \theta_d) \in \Theta$. Với $k = 1, \dots, d$, ta định nghĩa:
> * **Moment mẫu**: $m_k = \frac{1}{n} \sum_{i=1}^n X_i^k$.
> * **Moment tổng thể**: $\mu'_k(\theta) = \mathbb{E}_\theta[X^k]$.
> 
> **Ước lượng moment** $\hat{\theta}_{\text{MM}}$ là nghiệm của hệ phương trình đồng nhất moment mẫu với moment tổng thể:
> $$m_k = \mu'_k(\theta), \quad \forall k = 1, \dots, d.$$

> [!thm] (Tính vững của Ước lượng Moment)
> Nếu ánh xạ moment tổng thể $\mu'(\theta) = (\mu'_1(\theta), \dots, \mu'_d(\theta))$ là đơn ánh và hàm ngược $g = (\mu')^{-1}$ liên tục tại $\mu'(\theta)$, thì ước lượng moment $\hat{\theta}_{\text{MM}}$ là một ước lượng vững (*consistent estimator*):
> $$\hat{\theta}_{\text{MM}} \xrightarrow{P} \theta \quad \text{khi } n \to \infty.$$

> [!prf]
> Vì $X_1, \dots, X_n$ độc lập cùng phân phối và $\mathbb{E}_\theta[|X|^d] < \infty$, theo Luật số lớn Yếu của Khinchin, từng moment mẫu hội tụ theo xác suất về moment tổng thể tương ứng:
> $$m_k = \frac{1}{n}\sum_{i=1}^n X_i^k \xrightarrow{P} \mathbb{E}_\theta[X^k] = \mu'_k(\theta), \quad \forall k = 1, \dots, d.$$
> Xét vector moment mẫu $m = (m_1, \dots, m_d)^\top$ và vector moment lý thuyết $\mu'(\theta) = (\mu'_1(\theta), \dots, \mu'_d(\theta))^\top$. Do từng thành phần tọa độ hội tụ theo xác suất:
> $$\forall \varepsilon > 0, \quad P\big(\|m - \mu'(\theta)\| \ge \varepsilon\big) \le \sum_{k=1}^d P\left(|m_k - \mu'_k(\theta)| \ge \frac{\varepsilon}{\sqrt{d}}\right) \to 0 \quad \text{khi } n \to \infty.$$
> Suy ra $m \xrightarrow{P} \mu'(\theta)$. 
> Theo Định lý Ánh xạ Liên tục (Continuous Mapping Theorem), do hàm ngược $g$ liên tục tại $\mu'(\theta)$:
> $$g(m) \xrightarrow{P} g(\mu'(\theta)).$$
> Theo định nghĩa hệ phương trình moment, $\hat{\theta}_{\text{MM}} = g(m)$. Mặt khác $g$ là ánh xạ ngược của $\mu'$ nên $g(\mu'(\theta)) = \theta$. 
> Do đó: $\hat{\theta}_{\text{MM}} \xrightarrow{P} \theta$.

> [!def] (Ước lượng Hợp lý Cực đại - MLE)
> **Ước lượng hợp lý cực đại** $\hat{\theta}_{\text{MLE}}$ là giá trị của tham số làm cực đại hóa hàm hợp lý trên không gian tham số $\Theta$:
> $$\hat{\theta}_{\text{MLE}} = \arg\max_{\theta \in \Theta} L(\theta \mid x) = \arg\max_{\theta \in \Theta} \ell(\theta \mid x).$$

> [!rem] (Bản chất Hình học của Phân kỳ KL và Entropy Chéo)
> Phân kỳ Kullback–Leibler $D_{\mathrm{KL}}(P \parallel Q) = H(P, Q) - h(P) \ge 0$ tuy không phải là một metric đối xứng ($D_{\mathrm{KL}}(P \parallel Q) \ne D_{\mathrm{KL}}(Q \parallel P)$), nhưng đóng vai trò là một **khoảng cách định hướng** (directed divergence) đo lường sự thặng dư thông tin. 
> 
> * Khi ta dùng mô hình giả thuyết $Q$ để xấp xỉ phân phối thực tế $P$, $H(P, Q)$ là lượng tin trung bình cần dùng, trong đó $h(P)$ là giới hạn nén tối ưu tuyệt đối.
> * Do đó, $D_{\mathrm{KL}}(P \parallel Q)$ đo lường chính xác lượng thông tin bị lãng phí (information penalty) do sử dụng sai mô hình. Việc tối thiểu hóa phân kỳ KL chính là nỗ lực triệt tiêu lượng tin lãng phí này về 0 để đạt tới chân lý $Q = P$.

> [!thm] (Bản chất Thông tin của MLE: Cực tiểu hóa Phân kỳ Kullback-Leibler)
> Gọi $\hat{P}_n$ là phân phối thực nghiệm của mẫu dữ liệu, gán xác suất $\frac{1}{n}$ tại mỗi điểm quan sát $x_i$. 
> Bài toán tìm MLE tương đương với việc tìm tham số $\theta$ để tối thiểu hóa khoảng cách thông tin Kullback-Leibler từ mô hình $P_\theta$ đến phân phối thực nghiệm $\hat{P}_n$:
> $$\hat{\theta}_{\text{MLE}} = \arg\min_{\theta \in \Theta} D_{\mathrm{KL}}(\hat{P}_n \parallel P_\theta).$$

> [!prf]
> Xét hàm log-hợp-lý chia cho cỡ mẫu $n$:
> $$\frac{1}{n} \ell(\theta \mid x) = \frac{1}{n} \sum_{i=1}^n \ln f(x_i \mid \theta).$$
> Định nghĩa hàm khối xác suất của phân phối thực nghiệm $\hat{P}_n$ là $\hat{p}_n(t) = \frac{1}{n}\sum_{i=1}^n \mathbb{I}_{\{x_i = t\}}$. Khi đó:
> $$\frac{1}{n} \ell(\theta \mid x) = \sum_{t} \hat{p}_n(t) \ln f(t \mid \theta) = \mathbb{E}_{\hat{P}_n}[\ln f(X \mid \theta)].$$
> Theo định nghĩa Cross-Entropy:
> $$H(\hat{P}_n, P_\theta) = -\mathbb{E}_{\hat{P}_n}[\ln f(X \mid \theta)] = -\frac{1}{n} \ell(\theta \mid x).$$
> Do đó, bài toán tối đa hóa log-hợp-lý tương đương:
> $$\max_{\theta \in \Theta} \ell(\theta \mid x) \iff \min_{\theta \in \Theta} H(\hat{P}_n, P_\theta).$$
> Mặt khác, phân kỳ Kullback-Leibler thỏa mãn:
> $$D_{\mathrm{KL}}(\hat{P}_n \parallel P_\theta) = H(\hat{P}_n, P_\theta) - H(\hat{P}_n).$$
> Vì Entropy thực nghiệm $H(\hat{P}_n) = -\sum_t \hat{p}_n(t) \ln \hat{p}_n(t)$ là một đại lượng thuần túy xác định từ mẫu, hoàn toàn độc lập với tham số $\theta$, ta có:
> $$\arg\min_{\theta \in \Theta} D_{\mathrm{KL}}(\hat{P}_n \parallel P_\theta) = \arg\min_{\theta \in \Theta} H(\hat{P}_n, P_\theta) = \arg\max_{\theta \in \Theta} \ell(\theta \mid x) = \hat{\theta}_{\text{MLE}}.$$

> [!obs] (Cầu nối giữa MLE và Phân kỳ KL qua Luật Số Lớn)
> Hệ thức $\hat{\theta}_{\text{MLE}} = \arg\min_{\theta \in \Theta} D_{\mathrm{KL}}(\hat{P}_n \parallel P_\theta)$ làm sáng tỏ mối liên hệ giữa hai góc nhìn:
> 
> * **Góc nhìn Thống kê Cổ điển:** Ước lượng hợp lý cực đại đi tìm giá trị tham số làm cực đại hóa xác suất đồng thời (hàm hợp lý) của mẫu dữ liệu đã quan sát.
> * **Góc nhìn Lý thuyết Thông tin:** Ước lượng hợp lý cực đại là việc tìm phân phối lý thuyết $P_\theta$ gần với phân phối thực nghiệm $\hat{P}_n$ nhất theo thước đo phân kỳ Kullback–Leibler. Dữ liệu thực nghiệm sinh ra phân phối mẫu $\hat{P}_n$. Do mô hình ta giả định là tập hợp các phân phối $\{P_\theta : \theta \in \Theta\}$, việc tìm MLE chính là chọn trong tập hợp mô hình đó một phân phối sao cho mức độ sai khác thông tin $D_{\mathrm{KL}}$ đối với dữ liệu thực tế là nhỏ nhất. Khi cỡ mẫu $n \to \infty$, theo Luật số lớn, phân phối thực nghiệm $\hat{P}_n$ hội tụ về phân phối thực $P_{\theta_0}$, dẫn đến việc ước lượng này tiệm cận về đúng tham số thực của tổng thể.

> [!thm] (MLE của Họ hàm mũ chính tắc)
> Trong họ hàm mũ chính tắc có hạng đầy đủ:
> $$f(x \mid \eta) = \exp\{\eta^\top T(x) - A(\eta)\} h(x),$$
> MLE $\hat{\eta}$ là nghiệm duy nhất của phương trình đồng nhất moment của thống kê đủ:
> $$\nabla A(\eta) = \bar{T} = \frac{1}{n}\sum_{i=1}^n T(X_i).$$

> [!prf]
> Hàm log-hợp-lý của mẫu quan sát $X_1, \dots, X_n$ i.i.d. là:
> $$\ell(\eta) = \sum_{i=1}^n \left[ \eta^\top T(x_i) - A(\eta) + \ln h(x_i) \right] = \eta^\top \left( \sum_{i=1}^n T(x_i) \right) - n A(\eta) + \sum_{i=1}^n \ln h(x_i).$$
> Lấy gradient theo vector tham số $\eta$:
> $$\nabla \ell(\eta) = \sum_{i=1}^n T(x_i) - n \nabla A(\eta).$$
> Lấy đạo hàm bậc hai (Ma trận Hessian):
> $$\nabla^2 \ell(\eta) = -n \nabla^2 A(\eta).$$
> Theo **Tính mô-men bằng cách lấy đạo hàm**, ta có $\nabla^2 A(\eta) = \operatorname{Cov}_\eta(T(X))$. 
> Do họ hàm mũ có hạng đầy đủ, theo **Tính chất Họ hàm mũ có hạng đầy đủ**, ma trận hiệp phương sai $\operatorname{Cov}_\eta(T(X))$ xác định dương ngặt tại mọi điểm $\eta \in \mathcal{N}^\circ$.
> Suy ra:
> $$\nabla^2 \ell(\eta) = -n \operatorname{Cov}_\eta(T(X)) \prec 0 \quad (\text{xác định âm ngặt}).$$
> Do đó $\ell(\eta)$ là hàm lõm ngặt trên tập lồi mở $\mathcal{N}^\circ$, điểm dừng là duy nhất và là điểm cực đại toàn cục:
> $$\nabla \ell(\eta) = 0 \iff \sum_{i=1}^n T(x_i) - n \nabla A(\eta) = 0 \iff \nabla A(\eta) = \frac{1}{n}\sum_{i=1}^n T(x_i) = \bar{T}.$$
> Vì $\nabla A(\eta) = \mathbb{E}_\eta[T(X)]$, nghiệm $\hat{\eta}$ làm kỳ vọng lý thuyết của thống kê đủ bằng đúng trung bình mẫu.

> [!thm] (Nguyên lý Entropy Cực đại - Maximum Entropy Principle)
> Khi chọn một phân phối xác suất thỏa mãn các ràng buộc kỳ vọng đã biết, phân phối cực đại hóa Entropy vi phân $h(P)$ luôn thuộc về **Họ hàm mũ** (*Exponential Family*):
> 
> Nếu biết trước kỳ vọng của các thống kê $T_k(X)$ là $\mathbb{E}[T_k(X)] = \alpha_k$ ($k=1, \dots, K$), thì hàm mật độ cực đại hóa $h(P) = -\int_{\mathcal{X}} p(x) \ln p(x) dx$ có dạng:
> $$p(x) = \exp\left\{ \sum_{k=1}^K \eta_k T_k(x) - A(\eta) \right\}.$$

> [!prf]
> Xét bài toán biến phân tìm hàm mật độ $p(x)$ tối đa hóa phiếm hàm Entropy vi phân:
> $$\max_{p} \left( -\int_{\mathcal{X}} p(x) \ln p(x) dx \right)$$
> dưới các điều kiện ràng buộc:
> 1. $\int_{\mathcal{X}} p(x) dx = 1$.
> 2. $\int_{\mathcal{X}} T_k(x) p(x) dx = \alpha_k$ với mọi $k = 1, \dots, K$.
> 
> Xây dựng phiếm hàm Lagrange:
> $$J[p] = -\int_{\mathcal{X}} p(x) \ln p(x) dx - \lambda_0 \left( \int_{\mathcal{X}} p(x) dx - 1 \right) - \sum_{k=1}^K \lambda_k \left( \int_{\mathcal{X}} T_k(x) p(x) dx - \alpha_k \right).$$
> Gom nhóm các số hạng dưới dấu tích phân:
> $$J[p] = \int_{\mathcal{X}} \left[ -p(x) \ln p(x) - \lambda_0 p(x) - \sum_{k=1}^K \lambda_k T_k(x) p(x) \right] dx + \lambda_0 + \sum_{k=1}^K \lambda_k \alpha_k.$$
> Lấy đạo hàm biến phân theo hàm mật độ $p(x)$ và đặt bằng 0 tại điểm dừng:
> $$\frac{\delta J}{\delta p(x)} = -\ln p(x) - 1 - \lambda_0 - \sum_{k=1}^K \lambda_k T_k(x) = 0.$$
> Giải phương trình cho hàm mật độ $p(x)$:
> $$p(x) = \exp\left\{ -(1 + \lambda_0) - \sum_{k=1}^K \lambda_k T_k(x) \right\}.$$
> Đặt các tham số tự nhiên $\eta_k = -\lambda_k$ và hàm log-chuẩn hóa $A(\eta) = 1 + \lambda_0 = \ln \int_{\mathcal{X}} \exp\left\{ \sum_{k=1}^K \eta_k T_k(x) \right\} dx$:
> $$p(x) = \exp\left\{ \sum_{k=1}^K \eta_k T_k(x) - A(\eta) \right\}.$$
> Đây chính là dạng chuẩn tắc của phân phối thuộc Họ hàm mũ.

> [!thm] (Đẳng thức Pytago cho Phân kỳ KL trên Họ Hàm Mũ)
> Xét họ hàm mũ chính tắc có hạng đầy đủ với mật độ (hoặc hàm khối xác suất):
> $$f(x \mid \eta) = \exp\big\{\eta^\top T(x) - A(\eta)\big\} h(x), \quad \eta \in \mathcal{N}^\circ.$$
> Cho mẫu quan sát $x = (x_1, \dots, x_n)$ có phân phối thực nghiệm $\hat{P}_n$ và trung bình mẫu của thống kê đủ $\bar{T} = \frac{1}{n}\sum_{i=1}^n T(x_i) = \mathbb{E}_{\hat{P}_n}[T(X)]$. 
> 
> Gọi $\hat{\eta}$ là nghiệm thỏa mãn đồng nhất kỳ vọng $\nabla A(\hat{\eta}) = \mathbb{E}_{P_{\hat{\eta}}}[T(X)] = \bar{T}$. Khi đó, với mọi phân phối $Q$ thỏa mãn $\mathbb{E}_Q[T(X)] = \bar{T}$ (có cùng giá với $P_\eta$) và mọi phân phối $P_\eta$ thuộc họ hàm mũ, phân kỳ Kullback–Leibler luôn thỏa mãn đồng nhất thức:
> $$D_{\mathrm{KL}}(Q \parallel P_\eta) = D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}) + D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta).$$

> [!prf]
> Giả sử $Q$ có mật độ (hoặc pmf) $q(x)$ thỏa mãn $\mathbb{E}_Q[T(X)] = \bar{T}$. Khai triển hiệu số giữa hai vế của đồng nhất thức:
> $$\begin{aligned}
> &D_{\mathrm{KL}}(Q \parallel P_\eta) - D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}) - D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta) \\
> &\qquad = \mathbb{E}_Q\left[\ln \frac{q(X)}{f(X \mid \eta)}\right] - \mathbb{E}_Q\left[\ln \frac{q(X)}{f(X \mid \hat{\eta})}\right] - \mathbb{E}_{P_{\hat{\eta}}}\left[\ln \frac{f(X \mid \hat{\eta})}{f(X \mid \eta)}\right] \\
> &\qquad = \mathbb{E}_Q\left[\ln \frac{f(X \mid \hat{\eta})}{f(X \mid \eta)}\right] - \mathbb{E}_{P_{\hat{\eta}}}\left[\ln \frac{f(X \mid \hat{\eta})}{f(X \mid \eta)}\right].
> \end{aligned}$$
> Thay biểu thức mật độ của họ hàm mũ $f(x \mid \eta) = \exp\{\eta^\top T(x) - A(\eta)\} h(x)$, nhân tử $h(x)$ triệt tiêu trong tỷ số:
> $$\ln \frac{f(x \mid \hat{\eta})}{f(x \mid \eta)} = (\hat{\eta} - \eta)^\top T(x) - \big(A(\hat{\eta}) - A(\eta)\big).$$
> Lấy kỳ vọng theo $Q$ và theo $P_{\hat{\eta}}$, hằng số $A(\hat{\eta}) - A(\eta)$ triệt tiêu:
> $$\begin{aligned}
> D_{\mathrm{KL}}(Q \parallel P_\eta) - D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}) - D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta)
> &= (\hat{\eta} - \eta)^\top \mathbb{E}_Q[T(X)] - (\hat{\eta} - \eta)^\top \mathbb{E}_{P_{\hat{\eta}}}[T(X)] \\
> &= (\hat{\eta} - \eta)^\top \Big(\mathbb{E}_Q[T(X)] - \mathbb{E}_{P_{\hat{\eta}}}[T(X)]\Big).
> \end{aligned}$$
> Theo giả thiết ràng buộc kỳ vọng, cả hai phân phối $Q$ và $P_{\hat{\eta}}$ đều đồng nhất kỳ vọng của thống kê đủ với trung bình mẫu:
> $$\mathbb{E}_Q[T(X)] = \bar{T} \quad \text{và} \quad \mathbb{E}_{P_{\hat{\eta}}}[T(X)] = \nabla A(\hat{\eta}) = \bar{T}.$$
> Do đó hiệu hai kỳ vọng bằng $0$, suy ra:
> $$D_{\mathrm{KL}}(Q \parallel P_\eta) = D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}) + D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta).$$

> [!obs] (Mối liên hệ Đối ngẫu giữa Nguyên lý Entropy Cực đại và MLE của Họ Hàm Mũ)
> Kết hợp **Đẳng thức Pytago cho Phân kỳ KL trên Họ Hàm Mũ** với **Bất đẳng thức Gibbs** ($D_{\mathrm{KL}} \ge 0$), ta thu được sự thống nhất hoàn toàn giữa bài toán MLE và bài toán cực đại hóa Entropy (MaxEnt):
> 
> 1. **Cực tiểu hóa phân kỳ KL theo đối số thứ hai (Bản chất của MLE):**
>    Chọn $Q = \hat{P}_n$ là phân phối thực nghiệm của mẫu (thỏa mãn $\mathbb{E}_{\hat{P}_n}[T(X)] = \bar{T}$). Với mọi tham số $\eta \in \mathcal{N}^\circ$:
>    $$D_{\mathrm{KL}}(\hat{P}_n \parallel P_\eta) = D_{\mathrm{KL}}(\hat{P}_n \parallel P_{\hat{\eta}}) + D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta) \ge D_{\mathrm{KL}}(\hat{P}_n \parallel P_{\hat{\eta}}).$$
>    Dấu đẳng thức xảy ra khi và chỉ khi $P_\eta = P_{\hat{\eta}}$. Như vậy, tìm $\hat{\eta}_{\text{MLE}}$ chính là tìm phân phối $P_\eta$ thuộc họ hàm mũ gần phân phối thực nghiệm $\hat{P}_n$ nhất theo chiều $D_{\mathrm{KL}}(\hat{P}_n \parallel P_\eta)$, với điều kiện đồng nhất kỳ vọng của thống kê đủ $\nabla A(\hat{\eta}) = \bar{T}$.
> 
> 2. **Cực tiểu hóa phân kỳ KL theo đối số thứ nhất (Bản chất của MaxEnt):**
>    Cố định một phân phối tham chiếu $P_\eta$ thuộc họ hàm mũ. Với mọi phân phối $Q$ thỏa mãn ràng buộc kỳ vọng $\mathbb{E}_Q[T(X)] = \bar{T}$:
>    $$D_{\mathrm{KL}}(Q \parallel P_\eta) = D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}) + D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta) \ge D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta).$$
>    Đặc biệt, xét trên không gian hữu hạn $\mathcal{X}$ khi $h(x) = 1$ và chọn tham số $\eta = 0$, phân phối tham chiếu $P_0$ trở thành phân phối đều $u(x) = \frac{1}{|\mathcal{X}|}$. Khi đó $D_{\mathrm{KL}}(Q \parallel P_0) = \ln |\mathcal{X}| - H(Q)$, nên việc cực tiểu hóa $D_{\mathrm{KL}}(Q \parallel P_0)$ tương đương với việc **cực đại hóa Entropy $H(Q)$** dưới ràng buộc khớp kỳ vọng $\mathbb{E}_Q[T(X)] = \bar{T}$, và nghiệm tối ưu duy nhất chính là phân phối $P_{\hat{\eta}}$ thu được từ MLE.

> [!thm] (Tính bất biến của MLE)
> Nếu $\hat{\theta}$ là MLE của $\theta$, thì với mọi hàm $g$ (không nhất thiết là đơn ánh), MLE của tham số biến đổi $\tau = g(\theta)$ chính là $\hat{\tau} = g(\hat{\theta})$.

> [!prf]
> Với mỗi $\tau \in g(\Theta)$, định nghĩa tập tiền ảnh của $\tau$ qua ánh xạ $g$ là:
> $$\Theta_\tau = \{\theta \in \Theta : g(\theta) = \tau\}.$$
> Ta định nghĩa **hàm hợp lý cảm sinh** (*induced likelihood function*) của $\tau$ trên tập giá trị $g(\Theta)$ bởi:
> $$L^*(\tau \mid x) = \sup_{\theta \in \Theta_\tau} L(\theta \mid x) = \sup_{\{\theta : g(\theta) = \tau\}} L(\theta \mid x).$$
> Ước lượng hợp lý cực đại của $\tau$ là giá trị làm cực đại hóa $L^*(\tau \mid x)$:
> $$\hat{\tau} = \arg\max_\tau L^*(\tau \mid x).$$
> Ta chứng minh $L^*(\tau \mid x)$ đạt cực đại tại $\tau^* = g(\hat{\theta})$.
> Với mọi giá trị $\tau \in g(\Theta)$, vì $\Theta_\tau \subseteq \Theta$, supremum trên tập con không vượt quá supremum trên toàn không gian:
> $$L^*(\tau \mid x) = \sup_{\theta \in \Theta_\tau} L(\theta \mid x) \le \sup_{\theta \in \Theta} L(\theta \mid x) = L(\hat{\theta} \mid x).$$
> Mặt khác, xét tại điểm $\tau^* = g(\hat{\theta})$, rõ ràng $\hat{\theta} \in \Theta_{\tau^*}$ vì $g(\hat{\theta}) = \tau^*$. Do đó:
> $$L^*(g(\hat{\theta}) \mid x) = \sup_{\theta \in \Theta_{g(\hat{\theta})}} L(\theta \mid x) \ge L(\hat{\theta} \mid x).$$
> Kết hợp hai bất đẳng thức trên:
> $$L^*(g(\hat{\theta}) \mid x) \ge L(\hat{\theta} \mid x) \ge L^*(\tau \mid x), \quad \forall \tau \in g(\Theta).$$
> Suy ra $L^*(g(\hat{\theta}) \mid x) = \sup_\tau L^*(\tau \mid x)$, tức là MLE của $\tau = g(\theta)$ chính là $\hat{\tau}_{\text{MLE}} = g(\hat{\theta})$.

# Ước lượng Bayes và Họ Liên hợp

> [!def] (Khung suy diễn Bayes)
> Trong thống kê Bayes, tham số $\theta$ được mô hình hóa như một biến ngẫu nhiên xác định trên không gian tham số $\Theta$:
> * **Phân phối tiên nghiệm** (*prior*): $\pi(\theta)$, phản ánh niềm tin về $\theta$ trước khi quan sát mẫu.
> * **Phân phối mẫu**: $f(x \mid \theta) = L(\theta \mid x)$.
> * **Phân phối hậu nghiệm** (*posterior*): $\pi(\theta \mid x)$, xác định theo công thức Bayes:
>    $$\pi(\theta \mid x) = \frac{f(x \mid \theta)\pi(\theta)}{\int_\Theta f(x \mid \theta')\pi(\theta') d\theta'} \propto L(\theta \mid x) \pi(\theta).$$

> [!thm] (Bảo toàn Nhận thức Bayes: Điều kiện hóa Dữ liệu làm Giảm Độ Bất định Tham số)
> Cho tham số $\theta \sim \pi(\theta)$ và mẫu dữ liệu quan sát $X$. Khi đó độ bất định hậu nghiệm trung bình luôn không vượt quá độ bất định tiên nghiệm:
> $$H(\theta \mid X) \le H(\theta),$$
> và lượng thông tin tham số thu nhận được từ dữ liệu chính là Thông tin Tương hỗ:
> $$I(\theta; X) = H(\theta) - H(\theta \mid X) \ge 0.$$
> Dấu đẳng thức xảy ra khi và chỉ khi $\theta$ và $X$ độc lập ngẫu nhiên ($\theta \perp\!\!\!\perp X$).

> [!prf]
> Vì $\theta$ là một biến ngẫu nhiên trong khung suy diễn Bayes, ta áp dụng trực tiếp **Điều kiện hóa không làm tăng Entropy** cho cặp biến ngẫu nhiên $(\theta, X)$:
> $$H(\theta \mid X) \le H(\theta).$$
> Chuyển vế và theo định nghĩa **Các Tính chất Cơ bản của Thông tin Tương hỗ**:
> $$I(\theta; X) = H(\theta) - H(\theta \mid X) \ge 0.$$
> Dấu đẳng thức đạt được khi và chỉ khi $I(\theta; X) = 0 \iff \theta \perp\!\!\!\perp X$.

> [!obs] (Ý nghĩa của Cập nhật Bayes qua góc nhìn Lý thuyết Thông tin)
> Định lý trên làm sáng tỏ cơ chế học từ dữ liệu của khung suy diễn Bayes:
> 
> 1. **Bảo toàn nhận thức:** Đại lượng $H(\theta)$ đo lường độ bất định tiên nghiệm, còn $H(\theta \mid X)$ là độ bất định còn lại sau khi quan sát dữ liệu. Hệ thức $H(\theta \mid X) \le H(\theta)$ khẳng định một nguyên lý nhận thức nền tảng: **việc thu thập thêm dữ liệu quan sát không bao giờ làm tăng độ bất định trung bình về tham số**.
> 2. **Lượng tin hữu ích:** Đại lượng $I(\theta; X) \ge 0$ định lượng chính xác lượng thông tin mà mẫu $X$ cung cấp về $\theta$. Dấu bằng $H(\theta \mid X) = H(\theta)$ chỉ xảy ra khi $\theta \perp\!\!\!\perp X$, nghĩa là dữ liệu thu thập hoàn toàn không liên quan đến tham số (mẫu quan sát không có giá trị).

> [!thm] (Ước lượng Bayes dưới tổn thất bình phương)
> Với hàm tổn thất bình phương $L(\theta, a) = (\theta - a)^2$, ước lượng Bayes $\hat{\theta}_B(x)$ cực tiểu hóa rủi ro hậu nghiệm $\mathbb{E}[(\theta - a)^2 \mid X = x]$ chính là kỳ vọng hậu nghiệm:
> $$\hat{\theta}_B(x) = \mathbb{E}[\theta \mid X = x] = \int_\Theta \theta \pi(\theta \mid x) d\theta.$$

> [!prf]
> Đặt $m(x) = \mathbb{E}[\theta \mid X = x] = \int_\Theta \theta \pi(\theta \mid x) d\theta$. 
> Với một giá trị ước lượng $a \in \mathbb{R}$ bất kỳ, ta thêm và bớt $m(x)$ vào bên trong biểu thức tổn thất:
> $$\theta - a = \big(\theta - m(x)\big) + \big(m(x) - a\big).$$
> Khai triển hằng đẳng thức:
> $$(\theta - a)^2 = \big(\theta - m(x)\big)^2 + 2\big(m(x) - a\big)\big(\theta - m(x)\big) + \big(m(x) - a\big)^2.$$
> Lấy kỳ vọng có điều kiện theo phân phối hậu nghiệm của $\theta$ cho trước $X = x$:
> $$\mathbb{E}\big[(\theta - a)^2 \mid X = x\big] = \mathbb{E}\big[(\theta - m(x))^2 \mid X = x\big] + 2\big(m(x) - a\big)\mathbb{E}\big[\theta - m(x) \mid X = x\big] + \big(m(x) - a\big)^2.$$
> Do $m(x) = \mathbb{E}[\theta \mid X = x]$:
> $$\mathbb{E}\big[\theta - m(x) \mid X = x\big] = \mathbb{E}[\theta \mid X = x] - m(x) = 0.$$
> Số hạng chéo triệt tiêu, ta thu được:
> $$\mathbb{E}\big[(\theta - a)^2 \mid X = x\big] = \operatorname{Var}(\theta \mid X = x) + \big(m(x) - a\big)^2 \ge \operatorname{Var}(\theta \mid X = x).$$
> Dấu đẳng thức xảy ra khi và chỉ khi $m(x) - a = 0 \iff a = m(x) = \mathbb{E}[\theta \mid X = x]$.

> [!def] (Họ tiên nghiệm liên hợp - Conjugate family)
> Cho $\mathcal{F} = \{f(\cdot \mid \theta) : \theta \in \Theta\}$ là họ các phân phối của mẫu quan sát. Một lớp $\Pi$ các phân phối tiên nghiệm được gọi là một **họ liên hợp** (*conjugate family*) đối với $\mathcal{F}$ nếu với mọi phân phối tiên nghiệm $\pi(\theta) \in \Pi$ và mọi mẫu quan sát $x$, phân phối hậu nghiệm $\pi(\theta \mid x)$ cũng thuộc về lớp $\Pi$.

> [!thm] (Họ liên hợp của Họ hàm mũ)
> Xét mẫu ngẫu nhiên i.i.d. $X_1, \dots, X_n$ có phân phối thuộc họ hàm mũ:
> $$f(x \mid \eta) = \exp\{\eta^\top T(x) - A(\eta)\} h(x).$$
> Lớp các phân phối tiên nghiệm có cấu trúc mật độ dạng:
> $$\pi(\eta \mid \tau_0, n_0) = C(\tau_0, n_0) \exp\big\{ \eta^\top \tau_0 - n_0 A(\eta) \big\}$$
> là một họ liên hợp đối với mô hình mẫu. Phân phối hậu nghiệm sau khi quan sát mẫu $x = (x_1, \dots, x_n)$ có cùng dạng cấu trúc với các tham số cập nhật:
> $$\tau_n = \tau_0 + \sum_{i=1}^n T(x_i), \qquad n_n = n_0 + n.$$

> [!prf]
> Hàm hợp lý của mẫu độc lập kích thước $n$ là:
> $$L(\eta \mid x) = \prod_{i=1}^n \left[ \exp\{\eta^\top T(x_i) - A(\eta)\} h(x_i) \right] = \exp\left\{ \eta^\top \left( \sum_{i=1}^n T(x_i) \right) - n A(\eta) \right\} \prod_{i=1}^n h(x_i).$$
> Nhân hàm hợp lý với hàm mật độ tiên nghiệm $\pi(\eta \mid \tau_0, n_0)$ theo công thức Bayes:
> $$\pi(\eta \mid x) \propto L(\eta \mid x) \pi(\eta \mid \tau_0, n_0).$$
> Giữ lại các nhân tử chứa tham số $\eta$:
> $$\pi(\eta \mid x) \propto \exp\left\{ \eta^\top \sum_{i=1}^n T(x_i) - n A(\eta) \right\} \cdot \exp\big\{ \eta^\top \tau_0 - n_0 A(\eta) \big\}.$$
> Gộp các số hạng trên lũy thừa:
> $$\pi(\eta \mid x) \propto \exp\left\{ \eta^\top \left( \tau_0 + \sum_{i=1}^n T(x_i) \right) - (n_0 + n) A(\eta) \right\}.$$
> Biểu thức trên đồng nhất với nhân của phân phối tiên nghiệm ban đầu với bộ tham số mới $\tau_n = \tau_0 + \sum_{i=1}^n T(x_i)$ và $n_n = n_0 + n$. Do đó $\Pi$ là họ liên hợp.

# Phương pháp Đánh giá Ước lượng

> [!def] (Độ chệch và Ước lượng không chệch)
> Cho $W$ là một ước lượng của đại lượng $\tau(\theta)$. **Độ chệch** (*bias*) của $W$ được định nghĩa bởi:
> $$\operatorname{Bias}_\theta(W) = \mathbb{E}_\theta[W] - \tau(\theta).$$
> Nếu $\operatorname{Bias}_\theta(W) = 0$ với mọi $\theta \in \Theta$, tức $\mathbb{E}_\theta[W] = \tau(\theta)$, thì $W$ được gọi là một **ước lượng không chệch** (*unbiased estimator*) của $\tau(\theta)$.

> [!def] (Sai số toàn phương trung bình - MSE)
> Sai số toàn phương trung bình (*Mean Squared Error*) của ước lượng $W$ cho $\tau(\theta)$ là:
> $$\text{MSE}_\theta(W) = \mathbb{E}_\theta\big[(W - \tau(\theta))^2\big].$$

> [!thm] (Định lý phân rã MSE)
> Sai số toàn phương trung bình phân rã thành tổng của phương sai và bình phương độ chệch:
> $$\text{MSE}_\theta(W) = \operatorname{Var}_\theta(W) + \big[\operatorname{Bias}_\theta(W)\big]^2.$$

> [!prf]
> Đặt $\mu_W = \mathbb{E}_\theta[W]$. Ta viết lại sai số $W - \tau(\theta) = (W - \mu_W) + (\mu_W - \tau(\theta))$.
> Bình phương hai vế và lấy kỳ vọng theo $P_\theta$:
> $$\mathbb{E}_\theta\big[(W - \tau(\theta))^2\big] = \mathbb{E}_\theta\big[(W - \mu_W)^2\big] + 2(\mu_W - \tau(\theta)) \mathbb{E}_\theta[W - \mu_W] + (\mu_W - \tau(\theta))^2.$$
> Do $\mathbb{E}_\theta[W - \mu_W] = \mathbb{E}_\theta[W] - \mu_W = 0$, số hạng chéo triệt tiêu.
> Số hạng đầu tiên là $\operatorname{Var}_\theta(W)$, số hạng cuối là $\big[\operatorname{Bias}_\theta(W)\big]^2$. Ta có điều phải chứng minh.

> [!def] (Ước lượng không chệch phương sai bé nhất đều - UMVUE)
> Một ước lượng $W^*(X)$ được gọi là **ước lượng không chệch phương sai bé nhất đều** (*Uniformly Minimum Variance Unbiased Estimator* - UMVUE) của $\tau(\theta)$ nếu:
> 1. $\mathbb{E}_\theta[W^*] = \tau(\theta)$ với mọi $\theta \in \Theta$ (tính không chệch).
> 2. $\operatorname{Var}_\theta(W^*) \le \operatorname{Var}_\theta(W)$ với mọi $\theta \in \Theta$, trong đó $W$ là một ước lượng không chệch bất kỳ khác của $\tau(\theta)$.

> [!thm] (Tính Duy Nhất Tổng Quát của UMVUE)
> Giả sử đại lượng $\tau(\theta)$ tồn tại một ước lượng không chệch phương sai bé nhất đều (UMVUE) $W^*(X)$. Khi đó $W^*(X)$ là duy nhất hầu chắc chắn: nếu $W_1$ và $W_2$ cùng là UMVUE của $\tau(\theta)$ thì $P_\theta(W_1 = W_2) = 1$ với mọi $\theta \in \Theta$.

> [!prf]
> Giả sử $W_1$ và $W_2$ đều là UMVUE của $\tau(\theta)$. Khi đó:
> $$\mathbb{E}_\theta[W_1] = \mathbb{E}_\theta[W_2] = \tau(\theta), \qquad \operatorname{Var}_\theta(W_1) = \operatorname{Var}_\theta(W_2) = \sigma^2_0(\theta), \quad \forall \theta \in \Theta.$$
> Xét ước lượng trung bình cộng $W_3 = \frac{1}{2}(W_1 + W_2)$. Do tính tuyến tính của kỳ vọng:
> $$\mathbb{E}_\theta[W_3] = \frac{1}{2}\mathbb{E}_\theta[W_1] + \frac{1}{2}\mathbb{E}_\theta[W_2] = \tau(\theta).$$
> Do đó $W_3$ cũng là một ước lượng không chệch của $\tau(\theta)$. Vì $W_1$ là UMVUE, phương sai của $W_3$ không thể nhỏ hơn $\sigma^2_0(\theta)$:
> $$\operatorname{Var}_\theta(W_3) \ge \sigma^2_0(\theta).$$
> Mặt khác, tính phương sai của $W_3$:
> $$\operatorname{Var}_\theta(W_3) = \frac{1}{4}\operatorname{Var}_\theta(W_1) + \frac{1}{4}\operatorname{Var}_\theta(W_2) + \frac{1}{2}\operatorname{Cov}_\theta(W_1, W_2) = \frac{1}{2}\sigma^2_0(\theta) + \frac{1}{2}\operatorname{Cov}_\theta(W_1, W_2).$$
> Áp dụng hệ quả hiệp phương sai của **Bất đẳng thức Cauchy–Schwarz cho Biến Ngẫu nhiên**:
> $$\operatorname{Cov}_\theta(W_1, W_2) \le \sqrt{\operatorname{Var}_\theta(W_1)\operatorname{Var}_\theta(W_2)} = \sigma^2_0(\theta).$$
> Suy ra:
> $$\operatorname{Var}_\theta(W_3) \le \frac{1}{2}\sigma^2_0(\theta) + \frac{1}{2}\sigma^2_0(\theta) = \sigma^2_0(\theta).$$
> Kết hợp hai đánh giá buộc $\operatorname{Var}_\theta(W_3) = \sigma^2_0(\theta)$, kéo theo dấu đẳng thức trong Cauchy–Schwarz phải đạt được:
> $$\operatorname{Cov}_\theta(W_1, W_2) = \sqrt{\operatorname{Var}_\theta(W_1)\operatorname{Var}_\theta(W_2)} = \sigma^2_0(\theta).$$
> Xét phương sai của hiệu số $W_1 - W_2$:
> $$\operatorname{Var}_\theta(W_1 - W_2) = \operatorname{Var}_\theta(W_1) + \operatorname{Var}_\theta(W_2) - 2\operatorname{Cov}_\theta(W_1, W_2) = \sigma^2_0(\theta) + \sigma^2_0(\theta) - 2\sigma^2_0(\theta) = 0.$$
> Theo hệ quả của **Tiêu chuẩn Triệt tiêu Hầu chắc chắn của Biến ngẫu nhiên Không âm**, một biến ngẫu nhiên có phương sai bằng 0 và kỳ vọng bằng $\mathbb{E}_\theta[W_1 - W_2] = 0$ khi và chỉ khi nó triệt tiêu hầu chắc chắn:
> $$P_\theta(W_1 = W_2) = 1, \quad \forall \theta \in \Theta.$$

# Định lý Rao-Blackwell và Phép chiếu Thông tin

> [!obs] (Bảo toàn Thông tin trong Quá trình Nén Dữ liệu)
> Xét bài toán rút gọn mẫu quan sát $X$ thành một thống kê $T = g(X)$:
> 
> 1. **Khía cạnh nén biểu diễn:** Theo **Entropy của Hàm Đo Được - Functions of Random Variables**, ta luôn có:
>    $$H(g(X)) \le H(X),$$
>    nghĩa là việc biến đổi dữ liệu qua một hàm tất định luôn làm giảm hoặc giữ nguyên độ bất định nội tại (nén dữ liệu không thể làm tăng entropy).
> 
> 2. **Bảo toàn thông tin tham số:** Dù bản thân biểu diễn bị nén lại ($H(g(X)) \le H(X)$), thống kê $T = g(X)$ được gọi là **thống kê đủ** khi và chỉ khi nó không làm thất thoát lượng thông tin tương hỗ về tham số $\theta$:
>    $$I(\theta; g(X)) = I(\theta; X) \iff I(\theta; X \mid g(X)) = 0.$$
>    Điều này khẳng định: Một phép nén dữ liệu tối ưu trong thống kê là phép nén triệt tiêu được entropy dư thừa của mẫu mà bảo toàn trọn vẹn thông tin liên quan đến tham số.

> [!def] (Xích Markov Ba Biến và Tính Độc lập Có Điều kiện)
> Ba biến ngẫu nhiên $X, Y, Z$ được gọi là lập thành một **xích Markov**, ký hiệu $X \to Y \to Z$, nếu phân phối của $Z$ khi biết $(X, Y)$ chỉ phụ thuộc vào $Y$:
> $$P(Z \mid X, Y) = P(Z \mid Y).$$
> Điều kiện này tương đương với việc $X$ và $Z$ độc lập ngẫu nhiên khi đã biết $Y$ ($X \perp\!\!\!\perp Z \mid Y$), hay lượng thông tin tương hỗ có điều kiện triệt tiêu:
> $$I(X; Z \mid Y) = 0.$$

> [!lem] (Quy tắc chuỗi của Thông tin Tương hỗ và Hàm tất định)
> Cho ba biến ngẫu nhiên $A, B, C$.  
> 1. **Quy tắc chuỗi (Chain Rule):** Thông tin tương hỗ của một biến với một cặp biến ngẫu nhiên thỏa mãn:
> $$I(A; B, C) = I(A; B) + I(A; C \mid B).$$
> 2. **Trường hợp hàm tất định:** Nếu $C = g(B)$ là một hàm đo được (tất định) của $B$, thì:
> $$I(A; g(B) \mid B) = 0,$$
> kéo theo lượng thông tin tương hỗ của $A$ với cặp $(B, g(B))$ hoàn toàn bằng với riêng $B$:  
> $$I(A; B, g(B)) = I(A; B).$$

> [!prf]
> **1. Quy tắc chuỗi:**
> Theo định nghĩa của thông tin tương hỗ qua Entropy:  
> $$I(A; B, C) = H(A) - H(A \mid B, C) = \big[ H(A) - H(A \mid B) \big] + \big[ H(A \mid B) - H(A \mid B, C) \big] = I(A; B) + I(A; C \mid B).$$
> 
> **2. Trường hợp hàm tất định:**
> Khai triển qua Entropy của biến $g(B)$:   
> $$I(A; g(B) \mid B) = H(g(B) \mid B) - H(g(B) \mid A, B).$$
> Theo **Entropy của Hàm Đo Được - Functions of Random Variables**, vì $g(B)$ là hàm tất định của $B$ nên độ bất định có điều kiện của nó triệt tiêu: $H(g(B) \mid B) = 0$. Kết hợp với tính không âm của thông tin tương hỗ có điều kiện ($I \ge 0$), ta suy ra ngay:  
> $$I(A; g(B) \mid B) = 0.$$
> Áp dụng quy tắc chuỗi ở mục 1:  
> $$I(A; B, g(B)) = I(A; B) + I(A; g(B) \mid B) = I(A; B) + 0 = I(A; B).$$


> [!thm] (Bất đẳng thức Xử lý Dữ liệu và Tiêu chuẩn Thông tin cho Thống kê Đủ)
> Xét xích Markov $\theta \to X \to T(X)$ hình thành từ tham số $\theta$, mẫu quan sát $X$ và thống kê $T(X)$.
> 
> 1. **Bất đẳng thức Xử lý Dữ liệu (DPI):** Do $T(X)$ chỉ phụ thuộc vào $\theta$ gián tiếp thông qua dữ liệu mẫu $X$, lượng thông tin tương hỗ Shannon thỏa mãn:
>    $$I(\theta; T(X)) \le I(\theta; X).$$
> 2. **Tiêu chuẩn Thông tin cho Thống kê Đủ:** Dấu đẳng thức $I(\theta; T(X)) = I(\theta; X)$ xảy ra khi và chỉ khi $T(X)$ là một **thống kê đủ** cho $\theta$. Nói cách khác, một thống kê là đủ khi và chỉ khi lượng thông tin mất mát (information loss) bằng 0:
>    $$I(\theta; X \mid T(X)) = 0.$$

> [!prf]
> 1. Khai triển $I(\theta; T)$ qua định nghĩa entropy và áp dụng tính chất **Điều kiện hóa không làm tăng Entropy**:
> $$I(\theta; T) = H(\theta) - H(\theta \mid T) \le H(\theta) - H(\theta \mid X, T).$$
> Do $T = g(X)$ là hàm đo được của mẫu, điều kiện hóa trên $(X, T)$ tương đương với điều kiện hóa trên riêng $X$, tức $H(\theta \mid X, T) = H(\theta \mid X)$. Do đó:  
> $$I(\theta; T) \le H(\theta) - H(\theta \mid X) = I(\theta; X).$$
> 2. Theo quy tắc chuỗi: $I(\theta; X, T) = I(\theta; T) + I(\theta; X \mid T)$. Mặt khác theo tính chất hàm tất định: $I(\theta; X, T) = I(\theta; X)$. Cân bằng hai vế:
> $$I(\theta; X) - I(\theta; T) = I(\theta; X \mid T).$$
> Do đó, $I(\theta; T) = I(\theta; X) \iff I(\theta; X \mid T) = 0 \iff X \perp\!\!\!\perp \theta \mid T$, đây chính là định nghĩa chuẩn tắc của **Thống kê đủ**.  

> [!thm] (Định lý Rao–Blackwell)
> Cho $W(X)$ là một ước lượng không chệch bất kỳ của $\tau(\theta)$ có phương sai hữu hạn, và $T(X)$ là một thống kê đủ cho $\theta$. Xét ước lượng cải biên qua kỳ vọng có điều kiện:
> $$\phi(T) = \mathbb{E}[W(X) \mid T(X)].$$
> Khi đó:
> 1. $\phi(T)$ là một thống kê hợp lệ (không chứa tham số $\theta$) và là một ước lượng không chệch của $\tau(\theta)$: $\mathbb{E}_\theta[\phi(T)] = \tau(\theta)$.
> 2. Phương sai của $\phi(T)$ thỏa mãn:
>    $$\operatorname{Var}_\theta(\phi(T)) = \operatorname{Var}_\theta(W(X)) - \mathbb{E}_\theta\big[\operatorname{Var}(W(X) \mid T(X))\big] \le \operatorname{Var}_\theta(W(X)), \quad \forall \theta \in \Theta.$$
>    Dấu đẳng thức xảy ra khi và chỉ khi $W(X) = \phi(T)$ hầu chắc chắn $P_\theta$.

> [!prf]
> 1. Do $T(X)$ là thống kê đủ, theo định nghĩa, phân phối có điều kiện của mẫu khi biết $T(X)$ độc lập với $\theta$, nên $\phi(T)$ là một hàm đo được thuần túy của dữ liệu. Theo **Định lý Kỳ vọng Toàn phần - Luật Kỳ vọng Lặp**:
>    $$\mathbb{E}_\theta[\phi(T)] = \mathbb{E}_\theta\big[\mathbb{E}[W(X) \mid T(X)]\big] = \mathbb{E}_\theta[W(X)] = \tau(\theta).$$
> 2. Theo **Định lý Phương sai Toàn phần - Law of Total Variance**:
>    $$\operatorname{Var}_\theta(W(X)) = \operatorname{Var}_\theta\big(\mathbb{E}[W(X) \mid T(X)]\big) + \mathbb{E}_\theta\big[\operatorname{Var}(W(X) \mid T(X))\big] = \operatorname{Var}_\theta(\phi(T)) + \mathbb{E}_\theta\big[\operatorname{Var}(W(X) \mid T(X))\big].$$
>    Vì phương sai có điều kiện không âm ($\operatorname{Var}(W \mid T) \ge 0$), số hạng thứ hai luôn không âm, suy ra $\operatorname{Var}_\theta(\phi(T)) \le \operatorname{Var}_\theta(W(X))$. 
>    Dấu bằng xảy ra khi và chỉ khi $\mathbb{E}_\theta[\operatorname{Var}(W \mid T)] = 0$. Theo **Tiêu chuẩn Triệt tiêu Hầu chắc chắn của Biến ngẫu nhiên Không âm**, điều này tương đương với $\operatorname{Var}(W \mid T) = 0$ h.c.c., tức $W(X) = \phi(T)$ hầu chắc chắn.

> [!obs] (Cơ chế Khử Nhiễu Thông tin của Phép chiếu Rao–Blackwell)
> Định lý Rao–Blackwell thể hiện sự kết hợp chặt chẽ giữa bảo toàn tín hiệu tham số và triệt tiêu dao động ngẫu nhiên:
> 
> 1. **Bảo toàn tín hiệu tham số ($I(\theta; T) = I(\theta; X)$):**
>    Vì $T(X)$ là thống kê đủ, theo tiêu chuẩn thông tin, lượng tin mất mát triệt tiêu: $I(\theta; X \mid T) = 0$. Mọi thông tin về $\theta$ mà mẫu $X$ sở hữu đều được lưu giữ đầy đủ trong $T(X)$.
> 
> 2. **Bản chất của phần dư ngẫu nhiên ($W \perp\!\!\!\perp \theta \mid T$):**
>    Vì $W = g(X)$ là hàm của mẫu, ta có xích Markov $\theta \to T(X) \to W(X)$. Do đó:
>    $$I(\theta; W \mid T) = 0.$$
>    Đẳng thức này khẳng định: Khi giá trị $T(X) = t$ đã được biết, mọi dao động ngẫu nhiên còn lại của ước lượng thô $W(X)$ quanh thớ $T = t$ hoàn toàn không mang bất kỳ thông tin nào về tham số $\theta$ (thuần túy là nhiễu ngẫu nhiên độc lập với $\theta$).
> 
> 3. **Cơ chế giảm phương sai:**
>    Dao động ngẫu nhiên độc lập này đóng góp một lượng phương sai dương $\mathbb{E}_\theta[\operatorname{Var}(W \mid T)] \ge 0$. Phép lấy kỳ vọng có điều kiện $\phi(T) = \mathbb{E}[W \mid T]$ thay thế các giá trị phân tán trên từng thớ $T = t$ bằng trọng tâm kỳ vọng của chúng, qua đó loại bỏ triệt để phần phương sai nhiễu này mà không làm suy giảm tín hiệu tham số.

# Thống kê Đầy đủ và Định lý Lehmann–Scheffé

> [!thm] (Điều kiện Cần và Đủ cho UMVUE qua Hiệp phương sai)
> Giả sử $\mathbb{E}_\theta[W(X)] = \tau(\theta)$ với mọi $\theta \in \Theta$ và $\operatorname{Var}_\theta(W) < \infty$. Khi đó, $W$ là UMVUE (ước lượng không chệch tốt nhất) của $\tau(\theta)$ khi và chỉ khi $W$ không tương quan với mọi ước lượng không chệch của 0:
> $$\operatorname{Cov}_\theta(W, U) = 0, \quad \forall \theta \in \Theta$$
> với mọi thống kê $U(X)$ thỏa mãn $\mathbb{E}_\theta[U(X)] = 0$ và $\operatorname{Var}_\theta(U) < \infty$.

> [!prf]
> **Chiều ($\implies$):**
> Giả sử $W$ là UMVUE của $\tau(\theta)$. Gọi $U$ là một ước lượng không chệch bất kỳ của 0 ($\mathbb{E}_\theta[U] = 0$). 
> Với mỗi số thực $c \in \mathbb{R}$, xét ước lượng kết hợp $W_c = W + cU$. 
> Do tính tuyến tính của kỳ vọng:
> $$\mathbb{E}_\theta[W_c] = \mathbb{E}_\theta[W] + c\mathbb{E}_\theta[U] = \tau(\theta) + c \cdot 0 = \tau(\theta).$$
> Vậy $W_c$ cũng là một ước lượng không chệch của $\tau(\theta)$. Khai triển phương sai của $W_c$:
> $$\operatorname{Var}_\theta(W_c) = \operatorname{Var}_\theta(W + cU) = \operatorname{Var}_\theta(W) + 2c\operatorname{Cov}_\theta(W, U) + c^2\operatorname{Var}_\theta(U).$$
> Vì $W$ là UMVUE nên phương sai của nó là nhỏ nhất trong lớp các ước lượng không chệch:
> $$\operatorname{Var}_\theta(W) \le \operatorname{Var}_\theta(W_c), \quad \forall c \in \mathbb{R}.$$
> Trừ $\operatorname{Var}_\theta(W)$ ở cả hai vế:
> $$g(c) = c^2\operatorname{Var}_\theta(U) + 2c\operatorname{Cov}_\theta(W, U) \ge 0, \quad \forall c \in \mathbb{R}.$$
> Tam thức bậc hai $g(c)$ đạt giá trị nhỏ nhất tại $c = 0$. Điều kiện cần để hàm khả vi $g(c)$ đạt cực tiểu tại $c = 0$ là đạo hàm triệt tiêu:
> $$g'(0) = 2\operatorname{Cov}_\theta(W, U) = 0 \iff \operatorname{Cov}_\theta(W, U) = 0, \quad \forall \theta \in \Theta.$$
> 
> **Chiều ($\impliedby$):**
> Giả sử $\operatorname{Cov}_\theta(W, U) = 0$ với mọi ước lượng không chệch $U$ của 0.
> Gọi $W^*$ là một ước lượng không chệch bất kỳ khác của $\tau(\theta)$ ($\mathbb{E}_\theta[W^*] = \tau(\theta)$). 
> Đặt $U_0 = W - W^*$. Ta có:
> $$\mathbb{E}_\theta[U_0] = \mathbb{E}_\theta[W] - \mathbb{E}_\theta[W^*] = \tau(\theta) - \tau(\theta) = 0.$$
> Vậy $U_0$ là một ước lượng không chệch của 0. Áp dụng giả thiết, $\operatorname{Cov}_\theta(W, U_0) = 0$.
> Phân tích phương sai của $W^*$:
> $$\operatorname{Var}_\theta(W^*) = \operatorname{Var}_\theta(W - U_0) = \operatorname{Var}_\theta(W) + \operatorname{Var}_\theta(U_0) - 2\operatorname{Cov}_\theta(W, U_0).$$
> Vì $\operatorname{Cov}_\theta(W, U_0) = 0$, ta thu được:
> $$\operatorname{Var}_\theta(W^*) = \operatorname{Var}_\theta(W) + \operatorname{Var}_\theta(U_0).$$
> Vì phương sai $\operatorname{Var}_\theta(U_0) \ge 0$, ta suy ra ngay:
> $$\operatorname{Var}_\theta(W^*) \ge \operatorname{Var}_\theta(W).$$
> Bất đẳng thức đúng với mọi ước lượng không chệch $W^*$. Do đó, $W$ chính là UMVUE của $\tau(\theta)$.

> [!thm] (Định lý Lehmann–Scheffé: Tính Tối ưu Tuyệt đối của Ước lượng Chiếu)
> Cho $T(X)$ là một **thống kê đủ và đầy đủ** cho tham số $\theta$. Nếu tồn tại một hàm đo được $\phi(T)$ thỏa mãn tính không chệch:
> $$\mathbb{E}_\theta[\phi(T)] = \tau(\theta), \quad \forall \theta \in \Theta,$$
> thì $\phi(T)$ là **UMVUE duy nhất** của $\tau(\theta)$.

> [!prf]
> Để chứng minh $\phi(T)$ là UMVUE, theo **Điều kiện Cần và Đủ cho UMVUE qua Hiệp phương sai**, ta cần chứng minh $\phi(T)$ không tương quan với mọi ước lượng không chệch của 0.
> 
> Gọi $U(X)$ là một ước lượng không chệch bất kỳ của 0, tức là $\mathbb{E}_\theta[U(X)] = 0$ với mọi $\theta \in \Theta$.
> 
> Xét kỳ vọng có điều kiện $h(T) := \mathbb{E}[U(X) \mid T(X)]$. 
> * Do $T(X)$ là một **thống kê đủ**, phân phối có điều kiện của mẫu khi biết $T(X)$ hoàn toàn không phụ thuộc vào tham số $\theta$. Do đó, $h(T)$ là một thống kê hợp lệ (hàm thuần túy của dữ liệu, không chứa $\theta$).
> * Áp dụng **Định lý Kỳ vọng Toàn phần - Luật Kỳ vọng Lặp**:
>    $$\mathbb{E}_\theta[h(T)] = \mathbb{E}_\theta\big[\mathbb{E}[U(X) \mid T(X)]\big] = \mathbb{E}_\theta[U(X)] = 0, \quad \forall \theta \in \Theta.$$
> * Do $T(X)$ là một **thống kê đầy đủ**, điều kiện kỳ vọng triệt tiêu $\mathbb{E}_\theta[h(T)] = 0$ với mọi $\theta \in \Theta$ bắt buộc hàm $h(T)$ phải triệt tiêu hầu chắc chắn:
>    $$h(T) = 0 \text{ h.c.c.} \iff \mathbb{E}[U(X) \mid T(X)] = 0 \quad \text{hầu chắc chắn } P_\theta.$$
> 
> Bây giờ ta tính hiệp phương sai giữa $\phi(T)$ và $U(X)$. Vì $\mathbb{E}_\theta[U(X)] = 0$, ta có $\operatorname{Cov}_\theta(\phi(T), U(X)) = \mathbb{E}_\theta[\phi(T)U(X)]$.
> Áp dụng định lý kỳ vọng toàn phần bằng cách điều kiện hóa trên $T(X)$:
> $$\mathbb{E}_\theta[\phi(T)U(X)] = \mathbb{E}_\theta\Big[\mathbb{E}\big[\phi(T)U(X) \mid T(X)\big]\Big].$$
> Theo **Tính chất Đưa Biến Đo Được ra Ngoài Dấu Kỳ vọng Có Điều kiện**:
> $$\mathbb{E}_\theta\Big[\mathbb{E}\big[\phi(T)U(X) \mid T(X)\big]\Big] = \mathbb{E}_\theta\Big[\phi(T) \mathbb{E}\big[U(X) \mid T(X)\big]\Big].$$
> Thay $\mathbb{E}[U(X) \mid T(X)] = 0$ hầu chắc chắn vào:
> $$\operatorname{Cov}_\theta(\phi(T), U(X)) = \mathbb{E}_\theta\big[\phi(T) \cdot 0\big] = 0, \quad \forall \theta \in \Theta.$$
> 
> Vì $\phi(T)$ không tương quan với mọi ước lượng không chệch của 0, áp dụng chiều đảo của **Điều kiện Cần và Đủ cho UMVUE qua Hiệp phương sai**, $\phi(T)$ là UMVUE của $\tau(\theta)$.
> 
> **Tính duy nhất:**
> Tính duy nhất của $\phi(T)$ được đảm bảo bởi **Tính Duy Nhất Tổng Quát của UMVUE**. Ngoài ra, có thể suy dẫn trực tiếp từ tính đầy đủ: nếu $\phi_1(T)$ và $\phi_2(T)$ là hai hàm đo được của $T(X)$ cùng là UMVUE của $\tau(\theta)$, thì $\mathbb{E}_\theta[\phi_1(T) - \phi_2(T)] = \tau(\theta) - \tau(\theta) = 0$. Theo định nghĩa tính đầy đủ, $\phi_1(T) - \phi_2(T) = 0 \iff \phi_1(T) = \phi_2(T)$ hầu chắc chắn $P_\theta$.

> [!prp] (Tính Duy nhất của Điểm chiếu Thông tin và Tham số trên Họ Hàm Mũ)
> Xét họ hàm mũ chính tắc có hạng đầy đủ với mật độ (hoặc hàm khối xác suất):
> $$f(x \mid \eta) = \exp\big\{\eta^\top T(x) - A(\eta)\big\} h(x), \quad \eta \in \mathcal{N}^\circ.$$
> Cho $Q$ là một phân phối bất kỳ thỏa mãn ràng buộc kỳ vọng $\mathbb{E}_Q[T(X)] = \bar{T}$ (có cùng giá với $P_\eta$). Giả sử tồn tại tham số $\hat{\eta} \in \mathcal{N}^\circ$ thỏa mãn $\nabla A(\hat{\eta}) = \bar{T}$. Khi đó:
> 1. **Duy nhất về mặt phân phối:** $P_{\hat{\eta}}$ là phân phối duy nhất trong họ hàm mũ cực tiểu hóa $D_{\mathrm{KL}}(Q \parallel P_\eta)$.
> 2. **Duy nhất về mặt tham số và UMVUE:** Tham số tự nhiên $\hat{\eta}$ là duy nhất tuyệt đối, đồng thời với mẫu i.i.d. $X_1, \dots, X_n$, trung bình mẫu $\bar{T} = \frac{1}{n}\sum_{i=1}^n T(X_i)$ là **UMVUE duy nhất** của kỳ vọng $\nabla A(\eta)$.

> [!prf]
> **1. Chứng minh tính duy nhất của phân phối $P_{\hat{\eta}}$:**
> Theo **Đẳng thức Pytago cho Phân kỳ KL trên Họ Hàm Mũ**, với mọi tham số $\eta \in \mathcal{N}^\circ$, ta có:
> $$D_{\mathrm{KL}}(Q \parallel P_\eta) = D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}) + D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta).$$
> Theo **Bất đẳng thức Gibbs**, $D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_\eta) \ge 0$, suy ra $D_{\mathrm{KL}}(Q \parallel P_\eta) \ge D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}})$ với mọi $\eta \in \mathcal{N}^\circ$.
> 
> Giả sử tồn tại một tham số $\tilde{\eta} \in \mathcal{N}^\circ$ khác sao cho phân phối $P_{\tilde{\eta}}$ cũng đạt giá trị cực tiểu này, tức là:
> $$D_{\mathrm{KL}}(Q \parallel P_{\tilde{\eta}}) = D_{\mathrm{KL}}(Q \parallel P_{\hat{\eta}}).$$
> Thay $\eta = \tilde{\eta}$ vào Đẳng thức Pytago và rút gọn hai vế, ta thu được:
> $$D_{\mathrm{KL}}(P_{\hat{\eta}} \parallel P_{\tilde{\eta}}) = 0.$$
> Áp dụng điều kiện dấu bằng của **Bất đẳng thức Gibbs**, phân kỳ KL bằng $0$ khi và chỉ khi hai phân phối trùng nhau hầu chắc chắn:
> $$P_{\tilde{\eta}} = P_{\hat{\eta}}.$$
> Như vậy, phân phối tối ưu $P_{\hat{\eta}}$ là duy nhất.
> 
> **2. Chứng minh tính duy nhất của tham số $\hat{\eta}$ và UMVUE:**
> Do $P_{\tilde{\eta}} = P_{\hat{\eta}}$, hàm mật độ (hoặc pmf) của chúng trùng nhau hầu khắp nơi trên giá chung $\mathcal{X}$:
> $$\exp\big\{\tilde{\eta}^\top T(x) - A(\tilde{\eta})\big\} h(x) = \exp\big\{\hat{\eta}^\top T(x) - A(\hat{\eta})\big\} h(x).$$
> Chia hai vế cho $h(x) > 0$ và lấy logarit tự nhiên, ta thu được đẳng thức tuyến tính hầu chắc chắn:
> $$(\tilde{\eta} - \hat{\eta})^\top T(x) - \big(A(\tilde{\eta}) - A(\hat{\eta})\big) = 0.$$
> Vì họ hàm mũ chính tắc có hạng đầy đủ, theo **Tính Đầy đủ của Họ Hàm Mũ Chính Quy**, thống kê $T(X)$ là **thống kê đủ và đầy đủ** (không tồn tại tổ hợp tuyến tính phi tầm thường nào của $T(X)$ bằng hằng số hầu chắc chắn). Do đó, hệ số của $T(x)$ buộc phải triệt tiêu:
> $$\tilde{\eta} - \hat{\eta} = 0 \iff \tilde{\eta} = \hat{\eta}.$$
> 
> Mặt khác, với mẫu i.i.d. $X_1, \dots, X_n$, thống kê tổng $T_n = \sum_{i=1}^n T(X_i)$ là thống kê đủ và đầy đủ cho $\eta$, kéo theo $\bar{T} = \frac{1}{n}T_n$ cũng là thống kê đủ và đầy đủ. Vì $\mathbb{E}_\eta[\bar{T}] = \nabla A(\eta)$ với mọi $\eta \in \mathcal{N}^\circ$, áp dụng **Định lý Lehmann–Scheffé** khẳng định $\bar{T}$ là **UMVUE duy nhất hầu chắc chắn** của kỳ vọng $\nabla A(\eta)$.

# Phân rã Trực giao Thông tin qua Thống kê Phụ

> [!thm] (Sự Phân rã Thông tin giữa Thống kê Đủ Đầy đủ và Thống kê Phụ)
> Cho mô hình thống kê $\{P_\theta : \theta \in \Theta\}$ và mẫu ngẫu nhiên $X$.
> 1. Cho $S(X)$ là một **thống kê phụ** (*ancillary statistic*), tức thống kê có phân phối xác suất hoàn toàn không phụ thuộc vào $\theta$. Lượng thông tin tương hỗ Shannon giữa tham số $\theta$ và thống kê phụ triệt tiêu:
>    $$I(\theta; S(X)) = 0.$$
> 2. Theo **Định lý Basu**, nếu $T(X)$ là một **thống kê đủ và đầy đủ** cho $\theta$, thì $T(X)$ độc lập ngẫu nhiên với mọi thống kê phụ $S(X)$ dưới mọi $\theta$:
>    $$T(X) \perp\!\!\!\perp S(X), \quad \forall \theta \in \Theta.$$
> 3. Tính độc lập này kéo theo sự triệt tiêu của thông tin tương hỗ giữa hai thống kê:
>    $$I(T(X); S(X)) = 0.$$
> 4. Lượng thông tin tương hỗ có điều kiện giữa tham số $\theta$ và thống kê phụ khi biết thống kê đủ cũng triệt tiêu đồng nhất:
>    $$I(\theta; S(X) \mid T(X)) = 0.$$
> Khi đó, thông tin của mẫu $X$ được phân chia thành hai thành phần độc lập:
> * Thống kê đủ $T(X)$ mang toàn bộ lượng tin của mẫu về tham số $\theta$: $I(\theta; T(X)) = I(\theta; X)$.
> * Thống kê phụ $S(X)$ không mang bất kỳ thông tin nào về tham số $\theta$: $I(\theta; S(X)) = 0$.

> [!prf]
> **1. Chứng minh $I(\theta; S(X)) = 0$:**
> Khai triển thông tin tương hỗ Shannon giữa $\theta$ và $S(X)$:
> $$I(\theta; S(X)) = H(S(X)) - H(S(X) \mid \theta).$$
> Vì $S(X)$ là một thống kê phụ, theo định nghĩa, phân phối xác suất của $S(X)$ không phụ thuộc vào tham số $\theta$. Do đó, entropy có điều kiện của $S(X)$ khi biết $\theta$ đồng nhất với entropy biên của nó: $H(S(X) \mid \theta) = H(S(X))$. Suy ra:
> $$I(\theta; S(X)) = H(S(X)) - H(S(X)) = 0.$$
> 
> **2. Mối quan hệ độc lập ngẫu nhiên:**
> Vì $T(X)$ là thống kê đủ và đầy đủ, theo **Định lý Basu**, $T(X)$ độc lập ngẫu nhiên với mọi thống kê phụ $S(X)$:
> $$T(X) \perp\!\!\!\perp S(X), \quad \forall \theta \in \Theta.$$
> 
> **3. Chứng minh $I(T(X); S(X)) = 0$:**
> Do $T(X) \perp\!\!\!\perp S(X)$, theo mục 4 của **Các Tính chất Cơ bản của Thông tin Tương hỗ**, ta có ngay $I(T(X); S(X)) = 0$.
> 
> **4. Chứng minh $I(\theta; S(X) \mid T(X)) = 0$:**
> Khai triển thông tin tương hỗ có điều kiện:  
> $$I(\theta; S \mid T) = H(S \mid T) - H(S \mid \theta, T).$$
> * Do $T \perp\!\!\!\perp S$ dưới mọi $\theta$ (theo Định lý Basu), điều kiện hóa theo $T$ không làm thay đổi phân phối của $S$, nên $H(S \mid T) = H(S)$.
> * Mặt khác, vì $T$ là thống kê đủ cho $\theta$, phân phối có điều kiện của mẫu $X$ khi biết $T$ hoàn toàn không phụ thuộc vào $\theta$. Do $S = g(X)$ là hàm đo được của mẫu, phân phối có điều kiện của $S$ khi biết $(\theta, T)$ cũng chỉ phụ thuộc vào $T$, suy ra: 
> $$H(S \mid \theta, T) = H(S \mid T) = H(S).$$
> 
> Trừ hai số hạng, ta thu được:   
> $$I(\theta; S \mid T) = H(S) - H(S) = 0.$$


> [!obs] (Bản chất Phân rã Thông tin: Tách Tín hiệu Tham số và Dao động Nhiễu)
> Xét dưới góc nhìn lý thuyết thông tin, mẫu quan sát $X$ chứa tổng lượng thông tin về tham số là $I(\theta; X)$. Khi phân tích mẫu qua cặp thống kê $(T(X), S(X))$ gồm thống kê đủ đầy đủ $T$ và thống kê phụ $S$:
> 
> 1. **Phân rã chuỗi không tổn hao thông tin:**
>    Áp dụng **Quy tắc chuỗi của Thông tin Tương hỗ và Hàm tất định** cho cặp $(T, S)$:
>    $$I(\theta; T, S) = I(\theta; T) + I(\theta; S \mid T).$$
>    Do $I(\theta; S \mid T) = 0$ (theo kết quả mục 4), ta có ngay:
>    $$I(\theta; T, S) = I(\theta; T) = I(\theta; X).$$
> 
> 2. **Ý nghĩa cấu trúc hai luồng dữ liệu độc lập:**
>    * **Luồng tín hiệu tham số $T(X)$:** Bảo toàn $100\%$ lượng thông tin hữu ích về tham số $\theta$ mà mẫu cung cấp ($I(\theta; T) = I(\theta; X)$).
>    * **Luồng dao động ngẫu nhiên $S(X)$:** Mang $0\%$ thông tin về $\theta$ ($I(\theta; S) = 0$). Phân phối của $S(X)$ hoàn toàn bất biến theo $\theta$, đại diện cho phần bậc tự do ngẫu nhiên thuần túy của dữ liệu.
> 
> 3. **Tính trực giao thông tin và tính tối ưu của UMVUE:**
>    Đẳng thức $I(T; S) = 0$ xác nhận rằng hai luồng dữ liệu này không chia sẻ bất kỳ lượng tin chung nào. Do đó:
>    * Mọi ước lượng phụ thuộc vào $S(X)$ chỉ làm tăng thêm phương sai dao động do thành phần nhiễu độc lập sinh ra.
>    * Việc xây dựng ước lượng tối ưu UMVUE đạt phương sai bé nhất đều đòi hỏi loại bỏ triệt để $S(X)$ và chỉ xây dựng thuần túy trên hàm của thống kê đủ đầy đủ $T(X)$.


# Hàm điểm, Lượng tin Fisher và Giới hạn Thông tin

> [!obs] (Motivation: Giới hạn Thông tin Vi phân)
> Các mục trước đã thiết lập phương pháp tìm ước lượng tối ưu dựa trên **cấu trúc không gian mẫu**. Phép chiếu Rao–Blackwell loại bỏ thành phần phương sai có điều kiện không cần thiết; Định lý Lehmann–Scheffé xác lập tính tối ưu và duy nhất của UMVUE thông qua thống kê đủ và đầy đủ; Định lý Basu chỉ ra tính độc lập giữa thống kê đủ đầy đủ và thống kê phụ.
>
> Tuy nhiên, việc xác định UMVUE chưa tự động cung cấp một **biểu thức định lượng cho giới hạn phương sai** mà mọi ước lượng không chệch phải tuân theo. Đặc biệt, không phải UMVUE nào cũng đạt được chặn dưới Cramér–Rao.
>
> Mục này tiếp cận bài toán thông qua **giải tích vi phân trên không gian tham số**. Khi phân phối của dữ liệu thay đổi theo tham số $\theta$, đạo hàm của log-hợp-lý mô tả độ nhạy cục bộ của mô hình. Từ đó, **Hàm điểm** và **Lượng tin Fisher** được xây dựng để đo lường lượng thông tin cục bộ mà dữ liệu mang lại về tham số chưa biết.
>
> Hai cách tiếp cận có quan hệ bổ sung:
> - **Rút gọn dữ liệu:** xác định những thống kê nào bảo toàn thông tin về tham số.
> - **Lượng tin Fisher:** định lượng độ nhạy cục bộ của phân phối đối với sự thay đổi của tham số.
>
> Sự kết hợp này dẫn đến **Bất đẳng thức Cramér–Rao (CRLB)** và các điều kiện nhận diện ước lượng đạt chặn dưới.

> [!rem] (Phân biệt Ký hiệu: Thông tin Tương hỗ Shannon và Lượng tin Fisher)
> Trong tài liệu, ký hiệu $I$ được sử dụng cho hai khái niệm khác nhau. Cần phân biệt thông qua **đối số**, **bản chất toán học** và **phạm vi áp dụng**.
>
> **1. Thông tin Tương hỗ Shannon (Mutual Information).**
>
> Với hai biến ngẫu nhiên $U,V$ có phân phối đồng thời, thông tin tương hỗ được định nghĩa bởi:
> $$I(U;V)=D_{\mathrm{KL}}(P_{U,V}\parallel P_U\otimes P_V).$$
>
> Đây là một đại lượng vô hướng không âm, đo lường mức độ phụ thuộc thống kê giữa hai biến ngẫu nhiên. Đặc biệt:
> $$I(U;V)=0\iff U\perp\!\!\!\perp V.$$
>
> **Liên hệ với các mục trước:**
> - Theo **Định lý Basu**, nếu $T(X)$ là thống kê đủ và đầy đủ, còn $A(X)$ là thống kê phụ, thì $T(X)$ và $A(X)$ độc lập. Khi thông tin tương hỗ được xác định, kết luận này tương đương với $I(T(X);A(X))=0$.
> - Trong mô hình Bayesian có phân phối tiên nghiệm cho tham số ngẫu nhiên $\Theta$, tính đủ của $T(X)$ kéo theo $I(\Theta;T(X))=I(\Theta;X)$, với điều kiện các đại lượng được xác định. Chiều ngược lại cần được hiểu theo phân phối tiên nghiệm đang xét; tính đủ theo nghĩa cổ điển đòi hỏi điều kiện bảo toàn thích hợp trên toàn họ phân phối.
>
> **Lưu ý:** Trong thống kê tần suất, $\theta$ là tham số cố định chưa biết, không phải biến ngẫu nhiên. Vì vậy, không được tự động sử dụng $I(\theta;X)$ như thông tin tương hỗ Shannon khi chưa xây dựng mô hình xác suất cho tham số.
>
> **2. Lượng tin Fisher (Fisher Information).**
>
> Với mô hình chính quy có tham số $\theta\in\Theta\subseteq\mathbb R^d$, đặt:
> $$s_\theta(X)=\nabla_\theta\ln f(X\mid\theta).$$
>
> Ma trận lượng tin Fisher của một quan sát là:
> $$I(\theta)=\mathbb E_\theta[s_\theta(X)s_\theta(X)^\top].$$
>
> Đây là ma trận **nửa xác định dương**, và là ma trận xác định dương khi có thêm điều kiện không suy biến thích hợp.
>
> Lượng tin Fisher đo lường độ cong cục bộ của phân kỳ Kullback–Leibler khi tham số thay đổi. Đối với tham số vô hướng, $I(\theta)$ là một số thực không âm.
>
> **Quy ước:** Các kết quả CRLB trong mục này chủ yếu xét **tham số vô hướng**. Dạng vector được sử dụng riêng khi trình bày mối liên hệ với hình học thông tin và bất đẳng thức xử lý dữ liệu.

> [!def] (Điều kiện chính quy - Regularity Conditions)
> Xét họ phân phối $\{P_\theta:\theta\in\Theta\}$ có mật độ hoặc hàm khối xác suất $f(x\mid\theta)$ đối với một độ đo chi phối cố định, với $\theta$ là tham số vô hướng.
>
> Các điều kiện chính quy được sử dụng trong mục này gồm:
>
> - **(R0) Miền tham số và giá chung:** $\Theta$ là một khoảng mở trong $\mathbb R$. Giá $\mathcal X=\operatorname{supp}(f)$ không phụ thuộc $\theta$, và $f(x\mid\theta)>0$ trên giá chung. Hàm $f(x\mid\theta)$ khả vi hai lần theo $\theta$ tại những nơi cần áp dụng đạo hàm bậc hai.
>
> - **(R1) Hoán đổi đạo hàm cấp một:** Cho phép đưa đạo hàm cấp một theo $\theta$ vào dấu tích phân chuẩn hóa:
>   $$\frac{d}{d\theta}\int_{\mathcal X}f(x\mid\theta)\,dx=\int_{\mathcal X}\frac{\partial f(x\mid\theta)}{\partial\theta}\,dx.$$
>
> - **(R2) Hoán đổi đạo hàm cấp hai:** Cho phép đưa đạo hàm cấp hai theo $\theta$ vào dấu tích phân chuẩn hóa:
>   $$\frac{d^2}{d\theta^2}\int_{\mathcal X}f(x\mid\theta)\,dx=\int_{\mathcal X}\frac{\partial^2 f(x\mid\theta)}{\partial\theta^2}\,dx.$$
>
> **Lưu ý về phạm vi:** (R1)–(R2) áp dụng cho tích phân chuẩn hóa. Khi đạo hàm một kỳ vọng có trọng số như $\mathbb E_\theta[T(X)]$, cần giả sử riêng phép hoán đổi đạo hàm và tích phân tương ứng là hợp lệ. Các biểu thức phương sai và lượng tin Fisher cũng đòi hỏi những điều kiện khả tích thích hợp.
>
> Với biến ngẫu nhiên rời rạc, các dấu tích phân được thay bằng dấu tổng.

> [!def] (Hàm điểm và Lượng tin Fisher)
> Xét mẫu ngẫu nhiên $\mathbf X=(X_1,\ldots,X_n)$ có mật độ đồng thời $f_n(\mathbf x\mid\theta)$.
>
> **1. Hàm điểm (Score Function).**
>
> Hàm điểm của toàn bộ mẫu là đạo hàm của log-hợp-lý theo tham số:
> $$S_\theta(\mathbf X)=\frac{\partial}{\partial\theta}\ln f_n(\mathbf X\mid\theta).$$
>
> Đối với một quan sát đơn lẻ $X_i$, ký hiệu:
> $$s_\theta(X_i)=\frac{\partial}{\partial\theta}\ln f(X_i\mid\theta).$$
>
> **2. Lượng tin Fisher (Fisher Information).**
>
> Khi hàm điểm có phương sai hữu hạn, lượng tin Fisher của toàn bộ mẫu được định nghĩa bởi:
> $$I_n(\theta)=\operatorname{Var}_\theta(S_\theta(\mathbf X)).$$
>
> Lượng tin của một quan sát đơn lẻ được ký hiệu:
> $$I(\theta)=\operatorname{Var}_\theta(s_\theta(X_1)).$$
>
> Dưới các điều kiện chính quy, kỳ vọng của hàm điểm bằng $0$. Vì vậy:
> $$I_n(\theta)=\mathbb E_\theta[S_\theta(\mathbf X)^2].$$
>
> **Quy ước ký hiệu:** $S_\theta$ và $I_n$ luôn chỉ **toàn bộ mẫu**; $s_\theta$ và $I$ chỉ **một quan sát**. Nếu đang xét một vector dữ liệu tổng quát không nhất thiết i.i.d., chỉ số $n$ biểu thị kích thước mẫu chứ không hàm ý tính cộng dồn.

> [!lem] (Kỳ vọng của hàm điểm)
> Xét mô hình thống kê thỏa mãn (R0)–(R1), với hàm điểm $S_\theta(\mathbf X)$ khả tích.
>
> **1. Kỳ vọng của hàm điểm.**
>
> $$\mathbb E_\theta[S_\theta(\mathbf X)]=0,\qquad\forall\theta\in\Theta.$$
>
> **2. Đồng nhất thức đạo hàm kỳ vọng (Score Identity).**
>
> Cho $T(\mathbf X)$ là thống kê không phụ thuộc vào tham số, có kỳ vọng hữu hạn:
> $$m(\theta)=\mathbb E_\theta[T(\mathbf X)].$$
>
> Giả sử $T(\mathbf X)S_\theta(\mathbf X)$ khả tích và phép đổi đạo hàm với tích phân trong kỳ vọng của $T$ là hợp lệ. Khi đó:
> $$m'(\theta)=\mathbb E_\theta[T(\mathbf X)S_\theta(\mathbf X)]=\operatorname{Cov}_\theta(T(\mathbf X),S_\theta(\mathbf X)).$$
>
> Đồng nhất thức này là công cụ cơ bản để liên hệ **đạo hàm của kỳ vọng**, **hàm điểm** và **lượng tin Fisher**.

> [!prf]
> **1. Chứng minh kỳ vọng của hàm điểm bằng $0$.**
>
> Theo điều kiện chuẩn hóa:
> $$\int_{\mathcal X}f_n(\mathbf x\mid\theta)\,d\mathbf x=1.$$
>
> Lấy đạo hàm theo $\theta$ và áp dụng (R1):
> $$\int_{\mathcal X}\frac{\partial f_n(\mathbf x\mid\theta)}{\partial\theta}\,d\mathbf x=0.$$
>
> Trên giá chung, do $f_n>0$:
> $$\frac{\partial f_n}{\partial\theta}=f_n\frac{\partial}{\partial\theta}\ln f_n=f_nS_\theta.$$
>
> Vì vậy:
> $$\mathbb E_\theta[S_\theta(\mathbf X)]=\int_{\mathcal X}S_\theta(\mathbf x)f_n(\mathbf x\mid\theta)\,d\mathbf x=0.$$
>
> **2. Chứng minh đồng nhất thức đạo hàm kỳ vọng.**
>
> Theo định nghĩa:
> $$m(\theta)=\int_{\mathcal X}T(\mathbf x)f_n(\mathbf x\mid\theta)\,d\mathbf x.$$
>
> Lấy đạo hàm và sử dụng giả thiết hoán đổi:
> $$\begin{aligned}
> m'(\theta)
> &=\int_{\mathcal X}T(\mathbf x)\frac{\partial f_n(\mathbf x\mid\theta)}{\partial\theta}\,d\mathbf x\\
> &=\int_{\mathcal X}T(\mathbf x)S_\theta(\mathbf x)f_n(\mathbf x\mid\theta)\,d\mathbf x\\
> &=\mathbb E_\theta[T(\mathbf X)S_\theta(\mathbf X)].
> \end{aligned}$$
>
> Mặt khác, vì $\mathbb E_\theta[S_\theta]=0$:
> $$\begin{aligned}
> \operatorname{Cov}_\theta(T,S_\theta)
> &=\mathbb E_\theta[TS_\theta]-\mathbb E_\theta[T]\mathbb E_\theta[S_\theta]\\
> &=\mathbb E_\theta[TS_\theta]\\
> &=m'(\theta).
> \end{aligned}$$
>
> Điều phải chứng minh.

> [!prp] (Các Tính chất Cơ bản của Lượng tin Fisher)
> Giả sử mô hình thỏa mãn các điều kiện chính quy và các hàm điểm có mô-men bậc hai hữu hạn.
>
> **1. Tính không âm và biểu thức mô-men bậc hai.**
>
> $$I_n(\theta)=\operatorname{Var}_\theta(S_\theta)=\mathbb E_\theta[S_\theta^2]\ge0.$$
>
> **2. Tính cộng dồn đối với mẫu i.i.d.**
>
> Nếu $X_1,\ldots,X_n$ độc lập cùng phân phối thì:
> $$S_\theta(\mathbf X)=\sum_{i=1}^n s_\theta(X_i),$$
> và:
> $$I_n(\theta)=nI(\theta).$$
>
> Tổng quát hơn, với các quan sát độc lập nhưng không nhất thiết cùng phân phối, lượng tin Fisher bằng tổng lượng tin của từng quan sát, miễn các điều kiện chính quy tương ứng được thỏa mãn.

> [!prf]
> **1. Tính không âm và biểu thức mô-men bậc hai.**
>
> Theo định nghĩa phương sai:
> $$\operatorname{Var}_\theta(S_\theta)=\mathbb E_\theta[S_\theta^2]-\big(\mathbb E_\theta[S_\theta]\big)^2.$$
>
> Áp dụng **Kỳ vọng của hàm điểm**, số hạng thứ hai bằng $0$. Do đó:
> $$I_n(\theta)=\mathbb E_\theta[S_\theta^2]\ge0.$$
>
> **2. Tính cộng dồn.**
>
> Do mẫu i.i.d.:
> $$f_n(\mathbf x\mid\theta)=\prod_{i=1}^n f(x_i\mid\theta).$$
>
> Lấy logarit rồi đạo hàm:
> $$\begin{aligned}
> S_\theta(\mathbf X)
> &=\frac{\partial}{\partial\theta}\sum_{i=1}^n\ln f(X_i\mid\theta)\\
> &=\sum_{i=1}^n s_\theta(X_i).
> \end{aligned}$$
>
> Theo **Tính Độc lập của các Hàm Đo Được**, các biến $s_\theta(X_i)$ độc lập với nhau. Vì vậy, các hiệp phương sai chéo triệt tiêu:
> $$\begin{aligned}
> I_n(\theta)
> &=\operatorname{Var}_\theta\left(\sum_{i=1}^n s_\theta(X_i)\right)\\
> &=\sum_{i=1}^n\operatorname{Var}_\theta(s_\theta(X_i))\\
> &=nI(\theta).
> \end{aligned}$$
>
> Điều phải chứng minh.

> [!lem] (Dạng đạo hàm bậc hai của Lượng tin Fisher)
> Dưới các điều kiện chính quy (R0)–(R2) và các giả thiết khả tích cần thiết, lượng tin Fisher của mẫu còn được biểu diễn dưới dạng:
> $$I_n(\theta)=-\mathbb E_\theta\left[\frac{\partial^2}{\partial\theta^2}\ln f_n(\mathbf X\mid\theta)\right].$$
>
> Đây là **đồng nhất thức Fisher (Fisher Information Identity)**, cho phép tính lượng tin thông qua kỳ vọng âm của đạo hàm bậc hai log-hợp-lý.

> [!prf]
> Tính đạo hàm bậc hai của log-hợp-lý:
> $$\frac{\partial^2}{\partial\theta^2}\ln f_n=\frac{1}{f_n}\frac{\partial^2f_n}{\partial\theta^2}-\left(\frac{\partial}{\partial\theta}\ln f_n\right)^2.$$
>
> Lấy kỳ vọng:
> $$\begin{aligned}
> \mathbb E_\theta\left[\frac{\partial^2}{\partial\theta^2}\ln f_n\right]
> &=\int_{\mathcal X}\frac{\partial^2f_n}{\partial\theta^2}\,d\mathbf x-\mathbb E_\theta[S_\theta^2].
> \end{aligned}$$
>
> Theo (R2):
> $$\int_{\mathcal X}\frac{\partial^2f_n}{\partial\theta^2}\,d\mathbf x=\frac{d^2}{d\theta^2}(1)=0.$$
>
> Áp dụng **Các Tính chất Cơ bản của Lượng tin Fisher**:
> $$\mathbb E_\theta\left[\frac{\partial^2}{\partial\theta^2}\ln f_n\right]=-I_n(\theta).$$
>
> Điều phải chứng minh.

> [!rem] (Ý nghĩa Thông tin của Hàm điểm và Lượng tin Fisher)
> **1. Độ nhạy của phân phối đối với tham số.**
>
> Hàm điểm:
> $$S_\theta(\mathbf x)=\frac{\partial_\theta f_n(\mathbf x\mid\theta)}{f_n(\mathbf x\mid\theta)}$$
> đo lường tốc độ biến thiên tương đối của mật độ tại dữ liệu quan sát $\mathbf x$ khi tham số thay đổi.
>
> Hàm điểm dương cho biết log-hợp-lý tăng theo $\theta$ tại điểm đang xét; hàm điểm âm cho biết log-hợp-lý giảm.
>
> **2. Lượng tin là thước đo độ nhạy trung bình.**
>
> Lượng tin Fisher đo lường mức dao động bình phương trung bình của hàm điểm. Khi $I_n(\theta)$ lớn, các phân phối lân cận thường dễ phân biệt hơn theo thước đo vi phân cục bộ.
>
> Tuy nhiên, giá trị Fisher phụ thuộc vào cách tham số hóa. Vì vậy, không nên so sánh trực tiếp lượng tin Fisher của hai mô hình sử dụng những thang tham số khác nhau nếu chưa quy đổi thích hợp.
>
> **3. Tính cộng thông tin.**
>
> Đối với các quan sát độc lập chính quy, thông tin được cộng dồn. Với mẫu i.i.d., lượng tin tăng tuyến tính theo $n$:
> $$I_n(\theta)=nI(\theta).$$
>
> Đây là cơ sở khiến chặn dưới Cramér–Rao cho một hàm tham số cố định thường giảm theo bậc $1/n$, khi lượng tin của mỗi quan sát hữu hạn và dương.

> [!thm] (Lượng tin Fisher là Độ cong Cục bộ của Phân kỳ KL)
> Xét họ phân phối chính quy $\{P_\theta:\theta\in\Theta\subseteq\mathbb R^d\}$ có ma trận lượng tin Fisher $I(\theta)$.
>
> Giả sử phân kỳ Kullback–Leibler khả vi hai lần theo đối số tham số thứ hai tại $\theta$, đồng thời các phép đạo hàm và lấy kỳ vọng liên quan là hợp lệ.
>
> Khi $\Delta\theta\to0$:
> $$D_{\mathrm{KL}}(P_\theta\parallel P_{\theta+\Delta\theta})=\frac12\Delta\theta^\top I(\theta)\Delta\theta+o(\|\Delta\theta\|^2).$$
>
> Tương đương, lượng tin Fisher là Hessian của phân kỳ KL theo tham số thứ hai, tại điểm hai phân phối trùng nhau:
> $$I(\theta)=\left.\nabla_\phi^2D_{\mathrm{KL}}(P_\theta\parallel P_\phi)\right|_{\phi=\theta}.$$
>
> Nếu có thêm điều kiện trơn bậc ba và phần dư Taylor được kiểm soát thích hợp, có thể thay $o(\|\Delta\theta\|^2)$ bằng $\mathcal O(\|\Delta\theta\|^3)$.

> [!prf]
> Theo định nghĩa:
> $$D_{\mathrm{KL}}(P_\theta\parallel P_{\theta+\Delta\theta})=\mathbb E_\theta[\ln f(X\mid\theta)-\ln f(X\mid\theta+\Delta\theta)].$$
>
> Khai triển Taylor bậc hai theo tham số:
> $$\begin{aligned}
> \ln f(X\mid\theta+\Delta\theta)
> &=\ln f(X\mid\theta)\\
> &\quad+\Delta\theta^\top\nabla_\theta\ln f(X\mid\theta)\\
> &\quad+\frac12\Delta\theta^\top\nabla_\theta^2\ln f(X\mid\theta)\Delta\theta\\
> &\quad+r(X,\Delta\theta).
> \end{aligned}$$
>
> Giả thiết chính quy bảo đảm phần dư sau khi lấy kỳ vọng là $o(\|\Delta\theta\|^2)$.
>
> Thay vào định nghĩa KL:
> $$\begin{aligned}
> D_{\mathrm{KL}}
> &=-\Delta\theta^\top\mathbb E_\theta[\nabla_\theta\ln f]\\
> &\quad-\frac12\Delta\theta^\top\mathbb E_\theta[\nabla_\theta^2\ln f]\Delta\theta\\
> &\quad+o(\|\Delta\theta\|^2).
> \end{aligned}$$
>
> Theo dạng vector của **Kỳ vọng của hàm điểm**:
> $$\mathbb E_\theta[\nabla_\theta\ln f]=0.$$
>
> Theo dạng ma trận của **Dạng đạo hàm bậc hai của Lượng tin Fisher**:
> $$-\mathbb E_\theta[\nabla_\theta^2\ln f]=I(\theta).$$
>
> Suy ra:
> $$D_{\mathrm{KL}}(P_\theta\parallel P_{\theta+\Delta\theta})=\frac12\Delta\theta^\top I(\theta)\Delta\theta+o(\|\Delta\theta\|^2).$$
>
> Điều phải chứng minh.

> [!lem] (Bất đẳng thức Xử lý Dữ liệu cho Phân kỳ Kullback–Leibler)
> Cho hai phân phối $P_X,Q_X$ trên cùng không gian đo được và một kênh chuyển tiếp $V(dy\mid x)$ được áp dụng giống nhau cho cả hai phân phối.
>
> Gọi $P_Y,Q_Y$ là các phân phối đầu ra tương ứng. Khi đó:
> $$D_{\mathrm{KL}}(P_Y\parallel Q_Y)\le D_{\mathrm{KL}}(P_X\parallel Q_X).$$
>
> Đặc biệt, kết quả áp dụng cho mọi phép biến đổi đo được $Y=T(X)$.
>
> **Ý nghĩa:** Một phép xử lý dữ liệu không phụ thuộc vào phân phối đầu vào không thể làm tăng khả năng phân biệt hai phân phối theo phân kỳ KL.

> [!prf]
> Xét hai phân phối đồng thời được tạo bởi cùng kênh:
> $$P_{X,Y}(dx,dy)=P_X(dx)V(dy\mid x),$$
> $$Q_{X,Y}(dx,dy)=Q_X(dx)V(dy\mid x).$$
>
> **1. Bảo toàn phân kỳ khi thêm kênh chung.**
>
> Theo **Quy tắc Chuỗi cho Phân kỳ Kullback–Leibler - Chain Rule for Relative Entropy**:
> $$\begin{aligned}
> D_{\mathrm{KL}}(P_{X,Y}\parallel Q_{X,Y})
> &=D_{\mathrm{KL}}(P_X\parallel Q_X)\\
> &\quad+D_{\mathrm{KL}}(P_{Y\mid X}\parallel Q_{Y\mid X}\mid P_X).
> \end{aligned}$$
>
> Vì hai kênh có điều kiện đều bằng $V$, số hạng thứ hai bằng $0$:
> $$D_{\mathrm{KL}}(P_{X,Y}\parallel Q_{X,Y})=D_{\mathrm{KL}}(P_X\parallel Q_X).$$
>
> **2. Lấy phân phối biên.**
>
> Theo **Tính Đơn điệu của Phân kỳ Kullback–Leibler - Monotonicity of Relative Entropy**:
> $$D_{\mathrm{KL}}(P_Y\parallel Q_Y)\le D_{\mathrm{KL}}(P_{X,Y}\parallel Q_{X,Y}).$$
>
> Kết hợp:
> $$D_{\mathrm{KL}}(P_Y\parallel Q_Y)\le D_{\mathrm{KL}}(P_X\parallel Q_X).$$
>
> Điều phải chứng minh.

> [!thm] (Bất đẳng thức Xử lý Dữ liệu cho Lượng tin Fisher - Fisher Information DPI)
> Xét mô hình thống kê chính quy có dữ liệu $X\sim P_\theta$. Cho $Y$ được tạo từ $X$ thông qua một kênh chuyển tiếp không phụ thuộc tham số, tức là xích Markov $\theta\to X\to Y$.
>
> Giả sử các hàm điểm tồn tại, có mô-men bậc hai hữu hạn và phép lấy đạo hàm của phân phối biên là hợp lệ.
>
> **1. Bất đẳng thức xử lý dữ liệu.**
>
> Với tham số vô hướng:
> $$I_Y(\theta)\le I_X(\theta).$$
>
> Với tham số vector, bất đẳng thức tương ứng theo thứ tự Loewner:
> $$I_Y(\theta)\preceq I_X(\theta).$$
>
> **2. Đồng nhất thức lượng tin bị mất.**
>
> Với tham số vô hướng:
> $$I_X(\theta)-I_Y(\theta)=\mathbb E_\theta[\operatorname{Var}_\theta(S_X(\theta)\mid Y)].$$
>
> Trong đó $S_X(\theta)$ và $S_Y(\theta)$ lần lượt là hàm điểm của dữ liệu trước và sau phép xử lý.
>
> **3. Điều kiện dấu bằng.**
>
> Dấu bằng tại một giá trị $\theta$ xảy ra khi và chỉ khi:
> $$S_X(\theta)=\mathbb E_\theta[S_X(\theta)\mid Y]\quad P_\theta\text{-hầu chắc chắn}.$$
>
> Tức là hàm điểm của dữ liệu gốc có thể được xác định từ $Y$, tại tham số đang xét.
>
> Đặc biệt, nếu $Y=T(X)$ là **thống kê đủ** cho toàn bộ họ $\{P_\theta\}$ thì lượng tin Fisher được bảo toàn tại mọi $\theta$ thỏa mãn các giả thiết chính quy.
>
> **Lưu ý:** Bảo toàn Fisher tại một điểm tham số không tự động tương đương với tính đủ trên toàn bộ họ phân phối.

> [!prf]
> **1. Đồng nhất thức hàm điểm có điều kiện.**
>
> Gọi $p_\theta(x)$ và $q_\theta(y)$ lần lượt là mật độ của $X$ và $Y$.
>
> Với kênh rời rạc $V(y\mid x)$:
> $$q_\theta(y)=\sum_xp_\theta(x)V(y\mid x).$$
>
> Lấy đạo hàm theo $\theta$:
> $$\begin{aligned}
> \partial_\theta q_\theta(y)
> &=\sum_x(\partial_\theta p_\theta(x))V(y\mid x)\\
> &=\sum_xp_\theta(x)S_X(x;\theta)V(y\mid x).
> \end{aligned}$$
>
> Chia cho $q_\theta(y)>0$:
> $$\begin{aligned}
> S_Y(y;\theta)
> &=\partial_\theta\ln q_\theta(y)\\
> &=\sum_xS_X(x;\theta)P_\theta(X=x\mid Y=y)\\
> &=\mathbb E_\theta[S_X(\theta)\mid Y=y].
> \end{aligned}$$
>
> Trường hợp liên tục hoặc kênh tổng quát được thiết lập tương tự bằng tích phân và kỳ vọng có điều kiện.
>
> Vì vậy:
> $$S_Y(\theta)=\mathbb E_\theta[S_X(\theta)\mid Y].$$
>
> **2. Áp dụng Định lý Phương sai Toàn phần - Law of Total Variance.**
>
> Theo **Kỳ vọng của hàm điểm**, cả hai hàm điểm đều có kỳ vọng bằng $0$.
>
> Áp dụng **Định lý Phương sai Toàn phần - Law of Total Variance** cho $S_X(\theta)$ khi biết $Y$:
> $$\begin{aligned}
> I_X(\theta)
> &=\operatorname{Var}_\theta(S_X(\theta))\\
> &=\operatorname{Var}_\theta(\mathbb E_\theta[S_X(\theta)\mid Y])\\
> &\quad+\mathbb E_\theta[\operatorname{Var}_\theta(S_X(\theta)\mid Y)]\\
> &=I_Y(\theta)+\mathbb E_\theta[\operatorname{Var}_\theta(S_X(\theta)\mid Y)].
> \end{aligned}$$
>
> Do phương sai có điều kiện không âm:
> $$I_Y(\theta)\le I_X(\theta).$$
>
> **3. Điều kiện dấu bằng.**
>
> Dấu bằng xảy ra khi và chỉ khi:
> $$\operatorname{Var}_\theta(S_X(\theta)\mid Y)=0\quad P_\theta\text{-hầu chắc chắn}.$$
>
> Điều này tương đương:
> $$S_X(\theta)=\mathbb E_\theta[S_X(\theta)\mid Y]\quad P_\theta\text{-hầu chắc chắn}.$$
>
> Nếu $Y=T(X)$ là thống kê đủ, theo **Định nghĩa Thống kê đủ (Sufficient Statistic)**, phân phối có điều kiện của $X$ khi biết $Y$ không phụ thuộc $\theta$.
>
> Trong điều kiện chính quy, hàm hợp lý của $X$ và $Y$ chỉ khác nhau bởi một thừa số không phụ thuộc tham số. Vì vậy:
> $$S_X(\theta)=S_Y(\theta)\quad P_\theta\text{-hầu chắc chắn},$$
> suy ra:
> $$I_X(\theta)=I_Y(\theta).$$
>
> Với tham số vector, áp dụng lập luận tương tự cho ma trận hiệp phương sai có điều kiện:
> $$I_X(\theta)-I_Y(\theta)=\mathbb E_\theta[\operatorname{Cov}_\theta(s_X(\theta)\mid Y)]\succeq0.$$
>
> Điều phải chứng minh.

> [!rem] (Liên hệ giữa Thống kê Đủ, Phân kỳ KL và Lượng tin Fisher)
> Các kết quả trên tạo thành một hệ thống liên hệ với nội dung **Thống kê Đủ**:
> **1. Phép biến đổi dữ liệu tổng quát.**
>
> Khi thay dữ liệu gốc $X$ bằng thống kê $T(X)$:
> $$D_{\mathrm{KL}}(P_\theta^T\parallel P_\phi^T)\le D_{\mathrm{KL}}(P_\theta^X\parallel P_\phi^X),$$
> và dưới điều kiện chính quy:
> $$I_T(\theta)\le I_X(\theta).$$
>
> **2. Khi thống kê là đủ.**
>
> Theo **Định nghĩa Thống kê đủ (Sufficient Statistic)**, phân phối có điều kiện của dữ liệu gốc khi biết thống kê đủ không phụ thuộc tham số.
>
> Vì vậy, thống kê đủ bảo toàn phân kỳ KL giữa các phân phối trong họ (khi các phân kỳ được xác định), đồng thời bảo toàn lượng tin Fisher dưới điều kiện chính quy.
>
> **3. Phân biệt các cấp độ bảo toàn thông tin.**
>
> - **Bảo toàn KL:** so sánh hai phân phối có thể cách nhau hữu hạn trong không gian tham số.
> - **Bảo toàn Fisher:** so sánh sự thay đổi vi phân cục bộ của phân phối.
> - **Tính đủ:** tính chất của thống kê đối với toàn bộ họ phân phối, không chỉ tại một điểm tham số.
>
> Do đó, thống kê đủ là một công cụ rút gọn dữ liệu mạnh hơn việc chỉ kiểm tra dấu bằng Fisher tại một điểm.

# Bất đẳng thức Cramér–Rao và Điều kiện Đạt Chặn dưới

> [!obs] (Motivation: Từ Lượng tin Fisher đến Phương sai Ước lượng)
> Lượng tin Fisher mô tả độ nhạy cục bộ của phân phối dữ liệu đối với tham số. Câu hỏi tiếp theo là liệu đại lượng này có thể giới hạn độ chính xác của một ước lượng hay không.
>
> Với ước lượng $W(\mathbf X)$ có kỳ vọng $\tau(\theta)$, **Kỳ vọng của hàm điểm** cho phép biểu diễn đạo hàm $\tau'(\theta)$ thông qua hiệp phương sai giữa $W$ và hàm điểm.
>
> Áp dụng **Bất đẳng thức Cauchy–Schwarz cho Biến Ngẫu nhiên**, ta thu được **Bất đẳng thức Cramér–Rao (CRLB)**.
>
> Khác với Rao–Blackwell và Lehmann–Scheffé, CRLB không trực tiếp xây dựng một ước lượng tối ưu. Thay vào đó, nó đưa ra một **chặn dưới định lượng** và điều kiện để một ước lượng đạt đúng chặn dưới ấy.

> [!thm] (Bất đẳng thức Cramer-Rao - CRLB)
> Xét mẫu $\mathbf X$ thỏa mãn các điều kiện chính quy (R0)–(R1), với:
> $$0<I_n(\theta)<\infty.$$
>
> Cho $W(\mathbf X)$ là một thống kê có phương sai hữu hạn và kỳ vọng:
> $$\mathbb E_\theta[W(\mathbf X)]=\tau(\theta).$$
>
> Giả sử $\tau$ khả vi và phép đổi đạo hàm với tích phân trong kỳ vọng của $W$ là hợp lệ.
>
> Khi đó:
> $$\operatorname{Var}_\theta(W(\mathbf X))\ge\frac{[\tau'(\theta)]^2}{I_n(\theta)}.$$
>
> Đặc biệt, nếu $W$ là ước lượng không chệch của $\theta$, tức $\tau(\theta)=\theta$, thì:
> $$\operatorname{Var}_\theta(W)\ge\frac1{I_n(\theta)}.$$

> [!prf]
> **Bước 1: Biểu diễn đạo hàm kỳ vọng bằng hiệp phương sai.**
>
> Áp dụng **Kỳ vọng của hàm điểm** với $T(\mathbf X)=W(\mathbf X)$:
> $$\operatorname{Cov}_\theta(W,S_\theta)=\frac{d}{d\theta}\mathbb E_\theta[W]=\tau'(\theta).$$
>
> **Bước 2: Áp dụng Bất đẳng thức Cauchy–Schwarz.**
>
> Theo **Bất đẳng thức Cauchy–Schwarz cho Biến Ngẫu nhiên**:
> $$[\operatorname{Cov}_\theta(W,S_\theta)]^2\le\operatorname{Var}_\theta(W)\operatorname{Var}_\theta(S_\theta).$$
>
> Theo định nghĩa lượng tin Fisher:
> $$\operatorname{Var}_\theta(S_\theta)=I_n(\theta).$$
>
> Do đó:
> $$[\tau'(\theta)]^2\le\operatorname{Var}_\theta(W)I_n(\theta).$$
>
> Vì $I_n(\theta)>0$:
> $$\operatorname{Var}_\theta(W)\ge\frac{[\tau'(\theta)]^2}{I_n(\theta)}.$$
>
> Điều phải chứng minh.
> 
> **Trường hợp đặc biệt: Ước lượng không chệch của $\theta$.**
>
> Nếu $W(\mathbf X)$ là ước lượng không chệch của chính tham số $\theta$, thì:
> $$\tau(\theta)=\mathbb E_\theta[W(\mathbf X)]=\theta.$$
>
> Do đó:
> $$\tau'(\theta)=1.$$
>
> Thay vào bất đẳng thức Cramér–Rao vừa chứng minh:
> $$\operatorname{Var}_\theta(W)\ge\frac{[\tau'(\theta)]^2}{I_n(\theta)}=\frac{1}{I_n(\theta)}.$$
>
> Vậy trường hợp ước lượng không chệch của $\theta$ là một trường hợp riêng của bất đẳng thức tổng quát.


> [!cor] (Hệ quả về Lượng tin Fisher và Chặn dưới Cramér–Rao cho Mẫu i.i.d.)
> Xét mẫu i.i.d. thỏa mãn các điều kiện chính quy, với $0<I(\theta)<\infty$.
>
> **1. Tính cộng dồn của lượng tin.**
>
> Theo **Các Tính chất Cơ bản của Lượng tin Fisher**:
> $$I_n(\theta)=nI(\theta).$$
>
> **2. Chặn dưới cho phương sai.**
>
> Với ước lượng không chệch $W_n$ của một hàm tham số cố định $\tau(\theta)$:
> $$\operatorname{Var}_\theta(W_n)\ge\frac{[\tau'(\theta)]^2}{nI(\theta)}.$$
>
> Nếu $\tau'(\theta)\ne0$, chặn dưới là một đại lượng dương có bậc $1/n$ khi $n\to\infty$.
>
> **3. Chặn dưới cho độ lệch chuẩn.**
>
> Lấy căn bậc hai hai vế:
> $$\operatorname{SD}_\theta(W_n)\ge\frac{|\tau'(\theta)|}{\sqrt{nI(\theta)}}.$$
>
> **4. Ý nghĩa tiệm cận.**
>
> Khi $n$ tăng, chặn dưới phương sai giảm theo bậc $1/n$, còn chặn dưới độ lệch chuẩn giảm theo bậc $1/\sqrt n$.
>
> Tuy nhiên, đây là **tốc độ suy giảm của chặn dưới**, không tự động là tốc độ suy giảm của phương sai thực tế của mọi ước lượng. Để kết luận một ước lượng có phương sai đạt bậc $1/n$, cần thêm thông tin về chính ước lượng đó.
>
> Nếu tồn tại ước lượng đạt CRLB, phương sai của ước lượng ấy bằng đúng chặn dưới tương ứng.

> [!thm] (Bất đẳng thức Cramer–Rao cho Ước lượng Có Chệch)
> Xét mô hình thỏa mãn các giả thiết của **Bất đẳng thức Cramer-Rao - CRLB**.
>
> Cho $W(\mathbf X)$ là ước lượng của $\theta$ có độ chệch:
> $$b(\theta)=\operatorname{Bias}_\theta(W)=\mathbb E_\theta[W]-\theta.$$
>
> Giả sử $b(\theta)$ khả vi và các điều kiện đạo hàm kỳ vọng được thỏa mãn.
>
> Khi đó:
> $$\operatorname{Var}_\theta(W)\ge\frac{[1+b'(\theta)]^2}{I_n(\theta)}.$$
>
> Đồng thời, sai số toàn phương trung bình thỏa mãn:
> $$\operatorname{MSE}_\theta(W)\ge\frac{[1+b'(\theta)]^2}{I_n(\theta)}+[b(\theta)]^2.$$

> [!prf]
> Đặt:
> $$\tau(\theta)=\mathbb E_\theta[W]=\theta+b(\theta).$$
>
> Lấy đạo hàm:
> $$\tau'(\theta)=1+b'(\theta).$$
>
> Áp dụng **Bất đẳng thức Cramer-Rao - CRLB**:
> $$\operatorname{Var}_\theta(W)\ge\frac{[\tau'(\theta)]^2}{I_n(\theta)}=\frac{[1+b'(\theta)]^2}{I_n(\theta)}.$$
>
> Theo **Định lý phân rã MSE**:
> $$\operatorname{MSE}_\theta(W)=\operatorname{Var}_\theta(W)+[b(\theta)]^2.$$
>
> Thay chặn dưới phương sai vào:
> $$\operatorname{MSE}_\theta(W)\ge\frac{[1+b'(\theta)]^2}{I_n(\theta)}+[b(\theta)]^2.$$
>
> Điều phải chứng minh.

> [!thm] (Điều kiện đạt dấu đẳng thức trong CRLB)
> Dưới các giả thiết của **Bất đẳng thức Cramer-Rao - CRLB**, với $0<I_n(\theta)<\infty$, cho $W(\mathbf X)$ là ước lượng không chệch của $\tau(\theta)$.
>
> Khi đó, $W$ đạt chặn dưới Cramér–Rao tại $\theta$ khi và chỉ khi tồn tại một hệ số thực $c(\theta)$ sao cho:
> $$W(\mathbf X)-\tau(\theta)=c(\theta)S_\theta(\mathbf X)\quad P_\theta\text{-hầu chắc chắn}.$$
>
> Hệ số này được xác định duy nhất bởi:
> $$c(\theta)=\frac{\tau'(\theta)}{I_n(\theta)}.$$
>
> Đặc biệt, nếu $\tau'(\theta)\ne0$, có thể viết tương đương:
> $$S_\theta(\mathbf X)=a(\theta)[W(\mathbf X)-\tau(\theta)],$$
> với:
> $$a(\theta)=\frac{I_n(\theta)}{\tau'(\theta)}\ne0.$$
>
> **Trường hợp $\tau'(\theta)=0$:** CRLB tại $\theta$ bằng $0$. Dấu bằng chỉ xảy ra khi $W$ có phương sai bằng $0$ tại $\theta$; không thể sử dụng dạng đảo với hệ số $a(\theta)=I_n(\theta)/\tau'(\theta)$.

> [!prf]
> Đặt:
> $$U=W(\mathbf X)-\tau(\theta),\qquad V=S_\theta(\mathbf X).$$
>
> Theo tính không chệch và **Kỳ vọng của hàm điểm**:
> $$\mathbb E_\theta[U]=\mathbb E_\theta[V]=0.$$
>
> Đồng thời:
> $$\operatorname{Cov}_\theta(U,V)=\tau'(\theta),$$
> $$\operatorname{Var}_\theta(U)=\operatorname{Var}_\theta(W),\qquad\operatorname{Var}_\theta(V)=I_n(\theta).$$
>
> CRLB chính là hệ quả của:
> $$[\operatorname{Cov}_\theta(U,V)]^2\le\operatorname{Var}_\theta(U)\operatorname{Var}_\theta(V).$$
>
> Theo điều kiện dấu bằng trong **Bất đẳng thức Cauchy–Schwarz cho Biến Ngẫu nhiên**, do $\operatorname{Var}_\theta(V)=I_n(\theta)>0$, dấu bằng xảy ra khi và chỉ khi:
> $$U=c(\theta)V\quad P_\theta\text{-hầu chắc chắn}.$$
>
> Nhân hai vế với $V$ rồi lấy kỳ vọng:
> $$\operatorname{Cov}_\theta(U,V)=c(\theta)\operatorname{Var}_\theta(V).$$
>
> Do đó:
> $$\tau'(\theta)=c(\theta)I_n(\theta),$$
> suy ra:
> $$c(\theta)=\frac{\tau'(\theta)}{I_n(\theta)}.$$
>
> Khi $\tau'(\theta)\ne0$, hệ số $c(\theta)$ khác $0$, nên có thể đảo lại:
> $$V=\frac1{c(\theta)}U=\frac{I_n(\theta)}{\tau'(\theta)}U.$$
>
> Điều phải chứng minh.

> [!cor] (Dạng Tường minh của Điều kiện Đạt Chặn dưới Cramér–Rao)
> Dưới các giả thiết của **Bất đẳng thức Cramer-Rao - CRLB**, với $0<I_n(\theta)<\infty$, cho $W(\mathbf X)$ là ước lượng không chệch của $\tau(\theta)$, có phương sai hữu hạn.
>
> Khi đó, $W$ đạt CRLB tại $\theta$ khi và chỉ khi:
> $$W(\mathbf X)-\tau(\theta)=\frac{\tau'(\theta)}{I_n(\theta)}S_\theta(\mathbf X)\quad P_\theta\text{-hầu chắc chắn}.$$
>
> Đây là dạng thuận tiện để **xây dựng và kiểm tra trực tiếp một ước lượng đạt CRLB**.

> [!prf]
> **Chiều ($\implies$).**
>
> Theo **Điều kiện đạt dấu đẳng thức trong CRLB**, nếu $W$ đạt CRLB thì:
> $$W-\tau(\theta)=c(\theta)S_\theta,$$
> trong đó:
> $$c(\theta)=\frac{\tau'(\theta)}{I_n(\theta)}.$$
>
> Thay hệ số vào, ta thu được dạng tường minh.
>
> **Chiều ($\impliedby$).**
>
> Giả sử:
> $$W-\tau(\theta)=\frac{\tau'(\theta)}{I_n(\theta)}S_\theta.$$
>
> Lấy phương sai:
> $$\begin{aligned}
> \operatorname{Var}_\theta(W)
> &=\left(\frac{\tau'(\theta)}{I_n(\theta)}\right)^2\operatorname{Var}_\theta(S_\theta)\\
> &=\frac{[\tau'(\theta)]^2}{I_n(\theta)}.
> \end{aligned}$$
>
> Phương sai bằng đúng chặn dưới trong **Bất đẳng thức Cramer-Rao - CRLB**. Do đó $W$ đạt CRLB.
>
> Điều phải chứng minh.

> [!cor] (Nhận diện Ước lượng Đạt CRLB từ Hàm điểm Tuyến tính)
> Xét mô hình thống kê một tham số $\theta\in\Theta$, trong đó $\Theta$ là một khoảng mở liên thông. Giả sử mô hình thỏa mãn các điều kiện chính quy của **Bất đẳng thức Cramer-Rao - CRLB**, với $0<I_n(\theta)<\infty$, và các phân phối có cùng giá với mật độ dương trên giá chung.
>
> Giả sử tồn tại thống kê $T(\mathbf X)$ có phương sai hữu hạn, không suy biến, và hàm $a(\theta)\ne0$ sao cho:
> $$S_\theta(\mathbf X)=a(\theta)[T(\mathbf X)-m(\theta)],$$
> trong đó:
> $$m(\theta)=\mathbb E_\theta[T(\mathbf X)].$$
>
> Giả sử đồng nhất thức đạo hàm kỳ vọng áp dụng được cho $T$.
>
> Khi đó:
>
> **1. Các đồng nhất thức mô-men và lượng tin Fisher.**
>
> $$m'(\theta)=a(\theta)\operatorname{Var}_\theta(T),$$
> $$I_n(\theta)=a(\theta)m'(\theta)=a(\theta)^2\operatorname{Var}_\theta(T).$$
>
> Do đó:
> $$\operatorname{Var}_\theta(T)=\frac{m'(\theta)}{a(\theta)}=\frac{I_n(\theta)}{a(\theta)^2}.$$
>
> **2. Ước lượng đạt CRLB.**
>
> $T(\mathbf X)$ là ước lượng không chệch đạt CRLB cho $m(\theta)$.
>
> **3. Nhận diện toàn bộ các hàm tham số có ước lượng đạt CRLB.**
>
> Toàn bộ các hàm khả vi $g(\theta)$ có ước lượng không chệch, phương sai hữu hạn và đạt CRLB với mọi $\theta\in\Theta$ có dạng:
> $$g(\theta)=c_0+c_1m(\theta),\qquad c_0,c_1\in\mathbb R.$$
>
> Ước lượng tương ứng là:
> $$W(\mathbf X)=c_0+c_1T(\mathbf X).$$
>
> **Lưu ý:** $c_0,c_1$ là các hằng số thực không phụ thuộc tham số. Trường hợp $c_1=0$ tương ứng với ước lượng hằng số có phương sai bằng $0$.

> [!prf]
> **Bước 1: Thiết lập các đồng nhất thức mô-men và Fisher.**
>
> Theo **Kỳ vọng của hàm điểm**:
> $$m'(\theta)=\operatorname{Cov}_\theta(T,S_\theta).$$
>
> Thay dạng hàm điểm tuyến tính:
> $$\begin{aligned}
> m'(\theta)
> &=\operatorname{Cov}_\theta(T,a(\theta)[T-m(\theta)])\\
> &=a(\theta)\operatorname{Var}_\theta(T).
> \end{aligned}$$
>
> Mặt khác, theo **Các Tính chất Cơ bản của Lượng tin Fisher**:
> $$\begin{aligned}
> I_n(\theta)
> &=\mathbb E_\theta[S_\theta^2]\\
> &=a(\theta)^2\mathbb E_\theta[(T-m(\theta))^2]\\
> &=a(\theta)^2\operatorname{Var}_\theta(T).
> \end{aligned}$$
>
> Kết hợp hai hệ thức:
> $$I_n(\theta)=a(\theta)m'(\theta).$$
>
> Vì $a(\theta)\ne0$ và $\operatorname{Var}_\theta(T)>0$, ta có $m'(\theta)\ne0$.
>
> **Bước 2: Chứng minh $T$ đạt CRLB cho $m(\theta)$.**
>
> Từ kết quả bước 1:
> $$\frac{m'(\theta)}{I_n(\theta)}=\frac1{a(\theta)}.$$
>
> Vì:
> $$S_\theta=a(\theta)[T-m(\theta)],$$
> nên:
> $$T-m(\theta)=\frac{m'(\theta)}{I_n(\theta)}S_\theta.$$
>
> Theo **Dạng Tường minh của Điều kiện Đạt Chặn dưới Cramér–Rao**, $T$ đạt CRLB cho $m(\theta)$.
>
> **Bước 3: Xác định điều kiện cần đối với mọi hàm $g(\theta)$.**
>
> Giả sử $W(\mathbf X)$ là một ước lượng không chệch đạt CRLB cho $g(\theta)$ với mọi $\theta\in\Theta$.
>
> Theo **Dạng Tường minh của Điều kiện Đạt Chặn dưới Cramér–Rao**:
> $$W=g(\theta)+\frac{g'(\theta)}{I_n(\theta)}S_\theta.$$
>
> Thay dạng hàm điểm và sử dụng $I_n(\theta)=a(\theta)m'(\theta)$:
> $$W=g(\theta)+\frac{g'(\theta)}{m'(\theta)}[T-m(\theta)].$$
>
> Viết lại:
> $$W=\frac{g'(\theta)}{m'(\theta)}T+\left[g(\theta)-\frac{g'(\theta)}{m'(\theta)}m(\theta)\right].\tag{1}$$
>
> Xét hai giá trị tham số bất kỳ $\theta_1,\theta_2\in\Theta$.
>
> Vì $W$ là cùng một thống kê không phụ thuộc tham số, biểu thức (1) phải biểu diễn cùng một hàm của dữ liệu trên giá chung.
>
> Trừ hai biểu thức tương ứng với $\theta_1$ và $\theta_2$, ta được một quan hệ dạng:
> $$\alpha T+\beta=0\quad\text{hầu chắc chắn},$$
> trong đó $\alpha,\beta$ là các hằng số phụ thuộc vào cặp tham số đang xét.
>
> Do $T$ không suy biến và các phân phối có cùng giá với mật độ dương, quan hệ này chỉ có thể xảy ra khi:
> $$\alpha=\beta=0.$$
>
> Đặc biệt, hệ số của $T$ không được thay đổi theo $\theta$:
> $$\frac{g'(\theta)}{m'(\theta)}=c_1.$$
>
> Suy ra:
> $$g'(\theta)=c_1m'(\theta).$$
>
> Vì $\Theta$ là khoảng liên thông, lấy nguyên hàm:
> $$g(\theta)=c_0+c_1m(\theta).$$
>
> Thay trở lại (1):
> $$\begin{aligned}
> W
> &=c_0+c_1m(\theta)+c_1[T-m(\theta)]\\
> &=c_0+c_1T.
> \end{aligned}$$
>
> **Bước 4: Chứng minh điều kiện đủ.**
>
> Với mọi $c_0,c_1\in\mathbb R$, đặt:
> $$g(\theta)=c_0+c_1m(\theta),\qquad W=c_0+c_1T.$$
>
> Khi đó:
> $$\mathbb E_\theta[W]=c_0+c_1\mathbb E_\theta[T]=g(\theta),$$
> nên $W$ không chệch cho $g$.
>
> Đồng thời:
> $$\begin{aligned}
> W-g(\theta)
> &=c_1[T-m(\theta)]\\
> &=\frac{c_1m'(\theta)}{I_n(\theta)}S_\theta\\
> &=\frac{g'(\theta)}{I_n(\theta)}S_\theta.
> \end{aligned}$$
>
> Theo **Dạng Tường minh của Điều kiện Đạt Chặn dưới Cramér–Rao**, $W$ đạt CRLB với mọi $\theta\in\Theta$.
>
> Vậy họ hàm và các ước lượng nêu trên là cần và đủ.

> [!rem] (Ứng dụng của Hàm điểm Tuyến tính)
> Khi nhận diện được:
> $$S_\theta(\mathbf X)=a(\theta)[T(\mathbf X)-m(\theta)],$$
> ta có thể đồng thời thực hiện ba nhiệm vụ.
>
> **1. Tính mô-men mà không cần tìm phân phối của $T$.**
>
> $$\mathbb E_\theta[T]=m(\theta),\qquad\operatorname{Var}_\theta(T)=\frac{m'(\theta)}{a(\theta)}.$$
>
> **2. Tính Fisher mà không cần tính trực tiếp kỳ vọng của bình phương score hoặc đạo hàm bậc hai log-hợp-lý.**
>
> $$I_n(\theta)=a(\theta)m'(\theta).$$
>
> **3. Nhận diện các hàm tham số có ước lượng đạt CRLB.**
>
> $$g(\theta)=c_0+c_1m(\theta),\qquad W=c_0+c_1T.$$
>
> Do $\operatorname{Var}_\theta(T)>0$, ta có:
> $$a(\theta)m'(\theta)>0.$$
>
> Vì vậy, $a(\theta)$ và $m'(\theta)$ luôn cùng dấu.

> [!obs] (Hệ quả đối với Họ Hàm Mũ đạt chặn dưới Cramer-Rao)
> Xét **họ hàm mũ chính tắc một tham số**:
> $$f(x\mid\eta)=\exp\{\eta T(x)-A(\eta)\}h(x),$$
> trong đó $\eta$ thuộc phần trong của không gian tham số tự nhiên. Với mẫu i.i.d. $X_1,\ldots,X_n$, đặt:
> $$T_n=\sum_{i=1}^nT(X_i),\qquad \bar T=\frac1n\sum_{i=1}^nT(X_i).$$
>
> **1. Liên hệ với điều kiện đạt chặn dưới Cramér–Rao.**
>
> Theo **Tính mô-men bằng cách lấy đạo hàm**, ta có:
> $$\mathbb E_\eta[\bar T]=A'(\eta),\qquad \operatorname{Var}_\eta(\bar T)=\frac{A''(\eta)}n.$$
>
> Hàm điểm của toàn bộ mẫu là:
> $$\begin{aligned}
> S_\eta(\mathbf X)
> &=\frac{\partial}{\partial\eta}\ln f(\mathbf X\mid\eta)\\
> &=\sum_{i=1}^nT(X_i)-nA'(\eta)\\
> &=n[\bar T-A'(\eta)].
> \end{aligned}$$
>
> Khi $0<A''(\eta)<\infty$, biểu thức này có đúng dạng hàm điểm tuyến tính:
> $$S_\eta(\mathbf X)=a(\eta)[\bar T-m(\eta)],$$
> với $a(\eta)=n$ và $m(\eta)=A'(\eta)$.
>
> Do đó, theo **Nhận diện Ước lượng Đạt CRLB từ Hàm điểm Tuyến tính**, $\bar T$ là **ước lượng không chệch đạt chặn dưới Cramér–Rao** của $A'(\eta)$.
>
> Thật vậy, theo **Lượng tin Fisher từ Hàm điểm Tuyến tính**:
> $$I_n(\eta)=nA''(\eta),$$
> nên:
> $$\operatorname{Var}_\eta(\bar T)=\frac{A''(\eta)}n=\frac{[A''(\eta)]^2}{I_n(\eta)}.$$
>
> **2. Liên hệ với thống kê đủ, đầy đủ và UMVUE.**
>
> Theo **Định lý Phân tích Nhân tử Neyman–Fisher**, thống kê tổng $T_n$ là **thống kê đủ** cho $\eta$.
>
> Nếu họ hàm mũ đồng thời thỏa mãn các giả thiết của **Tính Đầy đủ của Họ Hàm Mũ Chính Quy**, thì $T_n$ còn là **thống kê đầy đủ**.
>
> Vì $\bar T=T_n/n$ là một phép biến đổi một-một của $T_n$ khi $n$ cố định, $\bar T$ cũng là thống kê đủ và đầy đủ.
>
> Kết hợp với $\mathbb E_\eta[\bar T]=A'(\eta)$, theo **Định lý Lehmann–Scheffé**, $\bar T$ là **UMVUE duy nhất hầu chắc chắn** của $A'(\eta)$.
>
> Như vậy, dưới các giả thiết tương ứng, $\bar T$ đồng thời thỏa mãn hai tiêu chuẩn tối ưu:
> - **Đạt CRLB:** Phương sai bằng chặn dưới Cramér–Rao.
> - **Là UMVUE:** Có phương sai nhỏ nhất trong toàn bộ lớp ước lượng không chệch của $A'(\eta)$.
>
> **3. Tổng hợp các tính chất của $\bar{T}$ trên Họ Hàm Mũ Chính Tắc.**
>
> Các kết quả đã thiết lập xuyên suốt tài liệu cho thấy thống kê trung bình mẫu $\bar{T}$ đóng vai trò trung tâm trong suy diễn trên họ hàm mũ chính tắc một tham số:
> - **Từ MLE, Nguyên lý Entropy Cực đại và Đẳng thức Pytago:** Theo **MLE của Họ hàm mũ chính tắc** và **Đẳng thức Pytago cho Phân kỳ KL trên Họ Hàm Mũ**, cực tiểu hóa phân kỳ $D_{\mathrm{KL}}(\hat{P}_n \parallel P_\eta)$ (tương đương cực đại hóa Entropy dưới ràng buộc kỳ vọng) dẫn đến điều kiện đồng nhất kỳ vọng $A'(\hat{\eta}) = \bar{T}$.
> - **Từ Định lý Lehmann–Scheffé:** Khi họ hàm mũ có hạng đầy đủ, tính đủ và đầy đủ của $\bar{T}$ bảo đảm $\bar{T}$ là **UMVUE duy nhất hầu chắc chắn** của kỳ vọng $A'(\eta)$.
> - **Từ Bất đẳng thức Cramér–Rao:** Do hàm điểm của họ hàm mũ có dạng tuyến tính $S_\eta(\mathbf{X}) = n[\bar{T} - A'(\eta)]$, theo **Nhận diện Ước lượng Đạt CRLB từ Hàm điểm Tuyến tính**, phương sai của $\bar{T}$ đạt đúng chặn dưới $\frac{[A''(\eta)]^2}{I_n(\eta)}$.
>
> **4. Phân biệt phạm vi áp dụng.**
>
> **Tính đủ và đầy đủ không tự động kéo theo việc đạt CRLB.** Định lý Lehmann–Scheffé bảo đảm tính tối ưu trong lớp ước lượng không chệch, nhưng không khẳng định phương sai nhất thiết bằng chặn dưới Cramér–Rao.
>
> Ngược lại, nếu một ước lượng không chệch đạt CRLB với mọi giá trị tham số, thì ước lượng đó là UMVUE, vì không ước lượng không chệch nào khác có thể có phương sai nhỏ hơn chặn dưới này.
>
> Kết luận đạt CRLB nêu trên áp dụng trực tiếp cho **họ hàm mũ chính tắc một tham số** với các điều kiện chính quy và lượng tin Fisher dương, hữu hạn. Đối với **họ hàm mũ nhiều tham số**, cần sử dụng dạng ma trận của lượng tin Fisher và CRLB; không được tự động suy rộng kết quả vô hướng cho từng thành phần khi chưa xét cấu trúc hiệp phương sai.
