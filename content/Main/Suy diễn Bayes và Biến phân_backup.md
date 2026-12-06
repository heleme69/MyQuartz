
# Suy diễn Bayes Chính xác và Nguyên lý Tối ưu Thông tin

> [!obs] (Motivation: Từ Ước lượng Điểm đến Phân phối Hậu nghiệm và Bài toán Tích phân)
> Trong các phương pháp suy diễn cổ điển như **Ước lượng Hợp lý Cực đại - MLE**, tham số mô hình được xem là một đại lượng tất định chưa biết và kết quả đầu ra chỉ là một ước lượng điểm duy nhất $\hat{\theta}_{\text{MLE}}$. Cách tiếp cận này bỏ qua **độ bất định** (uncertainty) của tham số khi cỡ mẫu hữu hạn hoặc khi dữ liệu nhiễu.
>
> Ngược lại, **Khung suy diễn Bayes** mô hình hóa các đại lượng ẩn $Z$ (có thể là tham số mô hình hoặc biến tiềm ẩn sinh dữ liệu) như các biến ngẫu nhiên, cập nhật niềm tin tiên nghiệm $\pi(z)$ thành phân phối hậu nghiệm $p(z \mid x)$ sau khi quan sát dữ liệu $x$:
> $$p(z \mid x) = \frac{p(x \mid z)\pi(z)}{p(x)} = \frac{p(x, z)}{\int_{\mathcal{Z}} p(x, z') \, dz'}.$$
>
> Tuy nhiên, bài toán trung tâm của suy diễn Bayes nằm ở mẫu số $p(x) = \int_{\mathcal{Z}} p(x, z') \, dz'$ (**bằng chứng biên** - *model evidence*):
> 1. **Không tồn tại dạng đóng:** Khi tiên nghiệm $\pi(z)$ và hàm hợp lý $p(x \mid z)$ không lập thành một cặp liên hợp, tích phân chuẩn hóa $p(x)$ thường không biểu diễn được qua các hàm sơ cấp.
> 2. **Lời nguyền số chiều:** Khi $z = (z_1, \dots, z_d) \in \mathbb{R}^d$ có số chiều lớn ($d \gg 1$), việc tính tích phân số trị trên lưới đa chiều có độ phức tạp tăng theo hàm mũ theo $d$, khiến việc tính chính xác $p(z \mid x)$ trở nên bất khả thi về mặt tính toán.

> [!exm] (Mô hình Tuổi thọ Bóng đèn)
> Xét bài toán ước lượng tuổi thọ thực tế $Z$ của một bóng đèn khi phép đo thực nghiệm $X$ chịu tác động của nhiễu cộng chuẩn. Mô hình phân tầng (hierarchical model) được xác định bởi:
> $$\begin{aligned}
> Z &\sim \text{Exp}(\lambda), \qquad \lambda > 0, \\
> X \mid Z = z &\sim \mathcal{N}(z, \sigma^2), \qquad \sigma^2 \in (0, \infty).
> \end{aligned}$$
>
> **1. Hàm mật độ đồng thời:**
> Với quan sát thực nghiệm $x \in \mathbb{R}$, mật độ đồng thời của $(X, Z)$ là:
> $$p_{X,Z}(x, z) = p_{X \mid Z}(x \mid z)\pi_Z(z) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left\{ -\frac{(x - z)^2}{2\sigma^2} \right\} \lambda \exp(-\lambda z) \mathbb{I}_{[0, \infty)}(z).$$
>
> **2. Xác định nhân phân phối hậu nghiệm:**
> Áp dụng công thức Bayes $p_{Z \mid x}(z) \propto p_{X,Z}(x, z)$ và giữ lại các thừa số phụ thuộc vào $z$:
> $$\begin{aligned}
> p_{Z \mid x}(z) &\propto \exp\left\{ -\frac{(x - z)^2}{2\sigma^2} - \lambda z \right\} \mathbb{I}_{[0, \infty)}(z) \\
> &= \exp\left\{ -\frac{1}{2\sigma^2}\Big[ x^2 - 2(x - \sigma^2\lambda)z + z^2 \Big] \right\} \mathbb{I}_{[0, \infty)}(z) \\
> &\propto \exp\left\{ -\frac{1}{2\sigma^2}\Big[ z - (x - \sigma^2\lambda) \Big]^2 \right\} \mathbb{I}_{[0, \infty)}(z).
> \end{aligned}$$
>
> **3. Rào cản tính toán:**
> Biểu thức trên là nhân của một **phân phối chuẩn cụt** (*truncated normal distribution*) trên miền $[0, \infty)$ với tham số vị trí $\mu_0 = x - \sigma^2\lambda$ và tham số tỉ lệ $\sigma^2$. Hằng số chuẩn hóa bằng chứng biên $p_X(x)$ phụ thuộc vào hàm phân phối tích lũy chuẩn tắc $\Phi(\cdot)$:
> $$p_X(x) = \lambda \exp\left\{ -\lambda x + \frac{\sigma^2\lambda^2}{2} \right\} \Phi\left( \frac{x - \sigma^2\lambda}{\sigma} \right),$$
> không biểu diễn được qua các hàm sơ cấp và không thể mở rộng giải tích khi bài toán có nhiều biến tiềm ẩn tương tác lẫn nhau.

> [!rem] (Hai Hướng Tiếp cận Xấp xỉ: MCMC và Biến phân)
> Khi phân phối hậu nghiệm $p(z \mid x)$ không tính được dạng đóng, có hai trường phái xấp xỉ chủ đạo:
> 1. **Phương pháp Xích Markov Monte Carlo (MCMC):** Xây dựng một xích Markov ergodic có phân phối dừng trùng với $p(z \mid x)$ (như Metropolis–Hastings, Gibbs Sampling). Phương pháp này không chệch tiệm cận khi số bước lấy mẫu tiến ra vô cùng, nhưng tốc độ hội tụ chậm và khó chẩn đoán điểm dừng trên tập dữ liệu lớn.
> 2. **Suy diễn Biến phân (Variational Inference - VI):** Chuyển bài toán tính tích phân $p(x) = \int p(x, z)\,dz$ thành bài toán **tối ưu hóa xác định** trên một họ phân phối đơn giản $\mathcal{Q}$. Suy diễn biến phân chấp nhận một phần độ chệch do giới hạn họ xấp xỉ $\mathcal{Q}$ để đổi lấy tốc độ hội tụ nhanh và khả năng mở rộng quy mô lớn.

> [!def] (Phân phối Hậu nghiệm và Bằng chứng Biên)
> Xét mô hình xác suất đồng thời $p(x, z) = p(x \mid z)\pi(z)$ trên không gian tích $\mathcal{X} \times \mathcal{Z}$ bị chi phối bởi độ đo $\sigma$-hữu hạn, trong đó $X \in \mathcal{X}$ là dữ liệu quan sát và $Z \in \mathcal{Z}$ là vector biến tiềm ẩn hoặc tham số mô hình. Mở rộng từ **Khung suy diễn Bayes**:
> 1. **Bằng chứng biên (Marginal Likelihood / Evidence):** Mật độ biên của dữ liệu quan sát thu được bằng cách lấy tích phân toàn bộ không gian biến ẩn:
>    $$p(x) = \int_{\mathcal{Z}} p(x \mid z)\pi(z) \, dz.$$
> 2. **Phân phối hậu nghiệm (Posterior Distribution):** Khi $0 < p(x) < \infty$, phân phối có điều kiện của $Z$ khi biết $X = x$ là:
>    $$p(z \mid x) = \frac{p(x \mid z)\pi(z)}{p(x)}.$$
> 3. **Phân phối dự báo hậu nghiệm (Posterior Predictive Distribution):** Phân phối của quan sát mới $X_{\text{new}}$ độc lập có điều kiện với $X$ khi biết $Z$ được xác định bằng cách lấy trung bình theo phân phối hậu nghiệm:
>    $$p(x_{\text{new}} \mid x) = \int_{\mathcal{Z}} p(x_{\text{new}} \mid z) p(z \mid x) \, dz.$$

> [!thm] (Đặc trưng Biến phân của Quy tắc Bayes)
> Ký hiệu $\mathcal{P}(\mathcal{Z})$ là tập hợp tất cả các phân phối xác suất $q(z)$ trên $\mathcal{Z}$ có giá nằm trong giá của phân phối hậu nghiệm $p(z \mid x)$. Xét phiếm hàm năng lượng tự do biến phân (*variational free energy*) $\mathcal{F} : \mathcal{P}(\mathcal{Z}) \to \mathbb{R} \cup \{+\infty\}$ định nghĩa bởi:
> $$\mathcal{F}[q] = D_{\mathrm{KL}}\big(q(Z) \parallel \pi(Z)\big) - \mathbb{E}_q\big[\ln p(x \mid Z)\big] = -\mathbb{E}_q\big[\ln p(x, Z)\big] - h(q),$$
> trong đó $h(q) = -\mathbb{E}_q[\ln q(Z)]$ là Entropy vi phân (hoặc Entropy Shannon trong trường hợp rời rạc) được định nghĩa trong **Entropy và Cross-Entropy**.
>
> Khi đó, phân phối hậu nghiệm chính xác $p(z \mid x)$ là **nghiệm cực tiểu toàn cục duy nhất** (hầu chắc chắn) của bài toán tối ưu vô hạn chiều trên $\mathcal{P}(\mathcal{Z})$:
> $$p(z \mid x) = \arg\min_{q \in \mathcal{P}(\mathcal{Z})} \mathcal{F}[q],$$
> và giá trị cực tiểu của phiếm hàm bằng đúng log-bằng chứng biên âm:
> $$\min_{q \in \mathcal{P}(\mathcal{Z})} \mathcal{F}[q] = \mathcal{F}\big[p(\cdot \mid x)\big] = -\ln p(x).$$

> [!prf]
> Lấy một phân phối $q \in \mathcal{P}(\mathcal{Z})$ bất kỳ có $\mathcal{F}[q] < \infty$. Khai triển định nghĩa phiếm hàm $\mathcal{F}[q]$ bằng định nghĩa **Phân kỳ Kullback-Leibler**:
> $$\begin{aligned}
> \mathcal{F}[q] &= \int_{\mathcal{Z}} q(z) \ln \frac{q(z)}{\pi(z)} \, dz - \int_{\mathcal{Z}} q(z) \ln p(x \mid z) \, dz \\
> &= \int_{\mathcal{Z}} q(z) \ln \frac{q(z)}{p(x \mid z)\pi(z)} \, dz.
> \end{aligned}$$
>
> Theo công thức Bayes, ta có đồng nhất thức $p(x \mid z)\pi(z) = p(z \mid x)p(x)$. Thay vào mẫu số bên trong biểu thức logarit:
> $$\begin{aligned}
> \mathcal{F}[q] &= \int_{\mathcal{Z}} q(z) \ln \frac{q(z)}{p(z \mid x)p(x)} \, dz \\
> &= \int_{\mathcal{Z}} q(z) \ln \frac{q(z)}{p(z \mid x)} \, dz - \ln p(x) \int_{\mathcal{Z}} q(z) \, dz.
> \end{aligned}$$
>
> Do $q(z)$ là một phân phối xác suất hợp lệ nên $\int_{\mathcal{Z}} q(z) \, dz = 1$. Nhận diện tích phân đầu tiên chính là phân kỳ KL từ $p(Z \mid x)$ đến $q(Z)$, ta thu được:
> $$\mathcal{F}[q] = D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) - \ln p(x).$$
>
> Vì $-\ln p(x)$ là hằng số không phụ thuộc vào $q$, việc cực tiểu hóa $\mathcal{F}[q]$ trên $\mathcal{P}(\mathcal{Z})$ tương đương với cực tiểu hóa $D_{\mathrm{KL}}(q(Z) \parallel p(Z \mid x))$. Áp dụng **Bất đẳng thức Gibbs**, ta luôn có:
> $$D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) \ge 0,$$
> kéo theo $\mathcal{F}[q] \ge -\ln p(x)$ với mọi $q \in \mathcal{P}(\mathcal{Z})$. Dấu đẳng thức xảy ra khi và chỉ khi $q(z) = p(z \mid x)$ hầu chắc chắn.

> [!obs] (Quy tắc Bayes như Phép chiếu Thông tin Không Ràng buộc)
> Định lý trên cho thấy cập nhật Bayes thực chất là một bài toán tối ưu hóa biến phân không ràng buộc trên toàn bộ không gian các phân phối $\mathcal{P}(\mathcal{Z})$:
> 1. **Hai thành phần cạnh tranh trong $\mathcal{F}[q]$:** Đại lượng $-\mathbb{E}_q[\ln p(x \mid Z)]$ đo lường mức độ sai lệch giữa mô hình và dữ liệu quan sát, trong khi $D_{\mathrm{KL}}(q \parallel \pi)$ phạt sự dịch chuyển thông tin so với tiên nghiệm $\pi(z)$. Nghiệm tối ưu $p(z \mid x)$ cân bằng hai lực đối kháng này, qua đó làm giảm độ bất định trung bình về biến ẩn ($H(Z \mid X) \le H(Z)$ theo **Bảo toàn Nhận thức Bayes: Điều kiện hóa Dữ liệu làm Giảm Độ Bất định Tham số**).
> 2. **Cầu nối trực tiếp sang Suy diễn Biến phân:** Khi không gian $\mathcal{P}(\mathcal{Z})$ quá rộng khiến bài toán vô hạn chiều không giải được dạng đóng, suy diễn biến phân thu hẹp miền tìm kiếm từ toàn thể $\mathcal{P}(\mathcal{Z})$ xuống một họ con có cấu trúc $\mathcal{Q} \subset \mathcal{P}(\mathcal{Z})$.

> [!prp] (Cập nhật Bayes trên Họ Tiên nghiệm Liên hợp)
> Xét mẫu ngẫu nhiên i.i.d. $X = (X_1, \dots, X_n)$ tuân theo **Họ hàm mũ/lũy thừa - exponential families** ở **Dạng chính tắc của Họ Phân phối mũ - Canonical form** với tham số tự nhiên $\eta \in \mathcal{N}$:
> $$f(x_i \mid \eta) = \exp\big\{ \eta^\top T(x_i) - A(\eta) \big\} h(x_i),$$
> và phân phối tiên nghiệm thuộc **Họ tiên nghiệm liên hợp - Conjugate family** được xác định trong **Họ liên hợp của Họ hàm mũ**:
> $$\pi(\eta \mid \tau_0, n_0) = \exp\big\{ \eta^\top \tau_0 - n_0 A(\eta) - B(\tau_0, n_0) \big\},$$
> trong đó $B(\tau_0, n_0) = \ln \int_{\mathcal{N}} \exp\{\eta^\top \tau_0 - n_0 A(\eta)\} \, d\eta$ là hàm log-chuẩn hóa của tiên nghiệm. Khi đó:
> 1. Theo **Định lý Tách Neyman–Fisher**, phân phối hậu nghiệm $\pi(\eta \mid x)$ chỉ phụ thuộc vào dữ liệu thông qua thống kê đủ $T_n(x) = \sum_{i=1}^n T(x_i)$ và giữ nguyên cấu trúc tiên nghiệm với tham số cập nhật $\tau_n = \tau_0 + T_n(x)$, $n_n = n_0 + n$.
> 2. Bằng chứng biên $p(x)$ có biểu thức dạng đóng tường minh:
>    $$p(x) = \left( \prod_{i=1}^n h(x_i) \right) \exp\big\{ B(\tau_n, n_n) - B(\tau_0, n_0) \big\}.$$

> [!prf]
> **1. Khai triển nhân đồng thời:**
> Từ tính chất của mẫu i.i.d., hàm mật độ đồng thời của $(X, \eta)$ là:
> $$\begin{aligned}
> p(x, \eta) &= \left( \prod_{i=1}^n f(x_i \mid \eta) \right) \pi(\eta \mid \tau_0, n_0) \\
> &= \left( \prod_{i=1}^n h(x_i) \right) \exp\left\{ \eta^\top \sum_{i=1}^n T(x_i) - n A(\eta) \right\} \exp\big\{ \eta^\top \tau_0 - n_0 A(\eta) - B(\tau_0, n_0) \big\} \\
> &= \left( \prod_{i=1}^n h(x_i) \right) \exp\big\{ -B(\tau_0, n_0) \big\} \exp\big\{ \eta^\top \tau_n - n_n A(\eta) \big\},
> \end{aligned}$$
> với $\tau_n = \tau_0 + \sum_{i=1}^n T(x_i)$ và $n_n = n_0 + n$.
>
> **2. Tính tích phân bằng chứng biên:**
> Lấy tích phân hai vế theo $\eta \in \mathcal{N}$ và sử dụng định nghĩa hàm log-chuẩn hóa $B(\tau_n, n_n)$:
> $$\begin{aligned}
> p(x) &= \int_{\mathcal{N}} p(x, \eta) \, d\eta \\
> &= \left( \prod_{i=1}^n h(x_i) \right) \exp\big\{ -B(\tau_0, n_0) \big\} \int_{\mathcal{N}} \exp\big\{ \eta^\top \tau_n - n_n A(\eta) \big\} \, d\eta \\
> &= \left( \prod_{i=1}^n h(x_i) \right) \exp\big\{ -B(\tau_0, n_0) \big\} \exp\big\{ B(\tau_n, n_n) \big\} \\
> &= \left( \prod_{i=1}^n h(x_i) \right) \exp\big\{ B(\tau_n, n_n) - B(\tau_0, n_0) \big\}.
> \end{aligned}$$
> Chia $p(x, \eta)$ cho $p(x)$ cho ta chính xác mật độ hậu nghiệm $\pi(\eta \mid x) = \exp\{\eta^\top \tau_n - n_n A(\eta) - B(\tau_n, n_n)\}$.

> [!obs] (Rào cản Phi liên hợp và Tính Bất khả giải của Hậu nghiệm)
> Mặc dù **Cập nhật Bayes trên Họ Tiên nghiệm Liên hợp** cho phép tính trực tiếp hậu nghiệm và bằng chứng biên nhờ thống kê đủ hữu hạn chiều, các mô hình phân tầng thực tế thường phá vỡ tính liên hợp theo hai cơ chế:
> 1. **Lệch cấu trúc họ hàm mũ:** Các tầng xác suất thuộc hai họ hàm mũ có vector thống kê đủ không tương thích đại số (như biến ẩn $Z \sim \text{Exp}(\lambda)$ mang thống kê $T_1(z) = z$ trên giá $[0, \infty)$ kết hợp với quan sát $X \mid Z = z \sim \mathcal{N}(z, \sigma^2)$ mang nhân bậc hai $z^2$). Tích của hai mật độ không còn thu gọn về dạng chuẩn tắc của một họ hàm mũ nào đã biết.
> 2. **Ràng buộc phụ thuộc giữa các biến ẩn cục bộ:** Trong các mô hình hỗn hợp (GMM), phân tích chủ đề (LDA) hoặc mạng nơ-ron Bayes, mỗi quan sát $x_i$ gắn với một biến tiềm ẩn $z_i$. Khi lấy tích phân biên qua $z_1, \dots, z_n$, các biến này trở nên phụ thuộc chéo với nhau trong phân phối hậu nghiệm $p(z_1, \dots, z_n \mid x)$, làm mất hoàn toàn tính chất tách biến giải tích.

# Suy diễn Biến phân và Tối ưu hóa ELBO

> [!def] (Họ Biến phân và Suy diễn Biến phân)
> Cho mô hình xác suất đồng thời $p(x, z)$ với phân phối hậu nghiệm mục tiêu $p(z \mid x)$ không có dạng đóng. Chọn một lớp các phân phối xác suất khả tính $\mathcal{Q} \subset \mathcal{P}(\mathcal{Z})$, gọi là **họ phân phối biến phân** (*variational family*).
>
> **Suy diễn biến phân** (*Variational Inference* - VI) là phương pháp xấp xỉ phân phối hậu nghiệm $p(z \mid x)$ bằng phân phối $q^*(z) \in \mathcal{Q}$ cực tiểu hóa khoảng cách thông tin định hướng **Phân kỳ Kullback-Leibler** từ $p(Z \mid x)$ đến $q(Z)$:
> $$q^*(z) = \arg\min_{q \in \mathcal{Q}} D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big).$$
>
> Khi họ $\mathcal{Q} = \{q_\phi(z) : \phi \in \Phi\}$ được tham số hóa bởi vector **tham số biến phân** (*variational parameters*) $\phi \in \Phi$, bài toán quy về tối ưu hóa hữu hạn chiều:
> $$\phi^* = \arg\min_{\phi \in \Phi} D_{\mathrm{KL}}\big(q_\phi(Z) \parallel p(Z \mid x)\big).$$

> [!def] (Cận dưới Bằng chứng Biên - ELBO)
> Đối với phân phối đồng thời $p(x, z)$ và phân phối biến phân $q(z) \in \mathcal{Q}$ bất kỳ, **cận dưới bằng chứng biên** (*Evidence Lower Bound* - $\operatorname{ELBO}$) được định nghĩa bởi phiếm hàm:
> $$\operatorname{ELBO}(q) = \mathbb{E}_q\big[\ln p(x, Z) - \ln q(Z)\big] = \int_{\mathcal{Z}} q(z) \ln \frac{p(x, z)}{q(z)} \, dz.$$
>
> Bằng cách khai triển $p(x, z) = p(x \mid z)\pi(z)$ và sử dụng **Entropy và Cross-Entropy**, $\operatorname{ELBO}(q)$ có hai dạng biểu diễn tương đương:
> 1. **Dạng Năng lượng – Entropy:**
>    $$\operatorname{ELBO}(q) = \mathbb{E}_q\big[\ln p(x, Z)\big] + h(q).$$
> 2. **Dạng Hợp lý Kỳ vọng – Điều chuẩn Tiên nghiệm:**
>    $$\operatorname{ELBO}(q) = \mathbb{E}_q\big[\ln p(x \mid Z)\big] - D_{\mathrm{KL}}\big(q(Z) \parallel \pi(Z)\big).$$

> [!thm] (Phân rã Log-Bằng chứng và Cận dưới ELBO)
> Với mọi dữ liệu quan sát $x$ thỏa mãn $0 < p(x) < \infty$ và mọi phân phối $q \in \mathcal{Q}$ có giá nằm trong giá của $p(z \mid x)$:
> 1. **Đẳng thức phân rã cơ bản:**
>    $$\ln p(x) = \operatorname{ELBO}(q) + D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big).$$
> 2. **Tính chất cận dưới:** $\operatorname{ELBO}(q)$ luôn là một cận dưới chặt của log-bằng chứng biên:
>    $$\operatorname{ELBO}(q) \le \ln p(x), \quad \forall q \in \mathcal{Q}.$$
>    Dấu đẳng thức xảy ra khi và chỉ khi $q(z) = p(z \mid x)$ hầu chắc chắn.
> 3. **Tính tương đương tối ưu:** Bài toán cực tiểu hóa phân kỳ KL đến hậu nghiệm tương đương với bài toán cực đại hóa $\operatorname{ELBO}(q)$:
>    $$\arg\min_{q \in \mathcal{Q}} D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) = \arg\max_{q \in \mathcal{Q}} \operatorname{ELBO}(q).$$

> [!prf]
> **1. Chứng minh đẳng thức phân rã:**
> Xuất phát từ định nghĩa của **Phân kỳ Kullback-Leibler** giữa $q(Z)$ và phân phối hậu nghiệm $p(Z \mid x)$:
> $$D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) = \int_{\mathcal{Z}} q(z) \ln \frac{q(z)}{p(z \mid x)} \, dz.$$
> Áp dụng công thức Bayes $p(z \mid x) = \frac{p(x, z)}{p(x)}$ vào mẫu số:
> $$\begin{aligned}
> D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) &= \int_{\mathcal{Z}} q(z) \ln \frac{q(z) p(x)}{p(x, z)} \, dz \\
> &= \int_{\mathcal{Z}} q(z) \ln \frac{q(z)}{p(x, z)} \, dz + \int_{\mathcal{Z}} q(z) \ln p(x) \, dz.
> \end{aligned}$$
> Vì $\ln p(x)$ không phụ thuộc vào biến lấy tích phân $z$ và $\int_{\mathcal{Z}} q(z) \, dz = 1$, số hạng thứ hai rút gọn thành $\ln p(x)$. Số hạng thứ nhất bằng $-\operatorname{ELBO}(q)$ theo định nghĩa. Do đó:
> $$D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) = -\operatorname{ELBO}(q) + \ln p(x) \iff \ln p(x) = \operatorname{ELBO}(q) + D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big).$$
>
> **2. Chứng minh tính chất cận dưới:**
> Áp dụng **Bất đẳng thức Gibbs**, phân kỳ KL luôn thỏa mãn $D_{\mathrm{KL}}(q(Z) \parallel p(Z \mid x)) \ge 0$, suy ra:
> $$\ln p(x) - \operatorname{ELBO}(q) \ge 0 \iff \operatorname{ELBO}(q) \le \ln p(x).$$
> Theo điều kiện dấu bằng của **Bất đẳng thức Gibbs**, $\operatorname{ELBO}(q) = \ln p(x)$ khi và chỉ khi $D_{\mathrm{KL}}(q(Z) \parallel p(Z \mid x)) = 0 \iff q(z) = p(z \mid x)$ hầu chắc chắn.
>
> **3. Chứng minh tính tương đương tối ưu:**
> Từ đẳng thức phân rã, ta có $D_{\mathrm{KL}}(q(Z) \parallel p(Z \mid x)) = \ln p(x) - \operatorname{ELBO}(q)$. Vì hằng số $\ln p(x)$ độc lập với $q$, bài toán tìm $q \in \mathcal{Q}$ làm cực tiểu vế trái đồng nhất với bài toán làm cực đại $\operatorname{ELBO}(q)$.

> [!obs] (Cơ chế Cân bằng Thông tin trong ELBO)
> Đối chiếu với **Đặc trưng Biến phân của Quy tắc Bayes**, ta có $\operatorname{ELBO}(q) = -\mathcal{F}[q]$ chính là số đối của phiếm hàm năng lượng tự do biến phân thu hẹp trên họ $\mathcal{Q}$. Hai dạng khai triển của ELBO làm sáng tỏ cơ chế điều tiết thông tin:
> 1. **Góc nhìn Vật lý Thống kê ($\mathbb{E}_q[\ln p(x, Z)] + h(q)$):** Số hạng đầu tiên kéo phân phối $q(z)$ tập trung khối lượng xác suất vào cấu hình cực đại hóa mật độ đồng thời (ước lượng MAP). Nếu thiếu số hạng thứ hai, $q(z)$ sẽ suy biến thành hàm Dirac delta tại điểm cực đại (bỏ qua hoàn toàn độ bất định). **Entropy vi phân $h(q)$** đóng vai trò lực đẩy giãn nở, chống lại sự sụp đổ về một điểm duy nhất.
> 2. **Góc nhìn Nguyên lý Độ dài Mô tả Tối thiểu ($\mathbb{E}_q[\ln p(x \mid Z)] - D_{\mathrm{KL}}(q \parallel \pi)$):** Cực đại hóa ELBO tương đương tối thiểu hóa tổng độ dài mã hóa (tính bằng nat) để truyền tải dữ liệu qua hai giai đoạn: mã hóa tham số ẩn bằng $D_{\mathrm{KL}}(q \parallel \pi)$ nat và mã hóa phần dư dữ liệu bằng $-\mathbb{E}_q[\ln p(x \mid Z)]$ nat.

> [!def] (Họ Biến phân Trường Trung bình)
> Giả sử vector biến ẩn phân rã thành $m$ khối tọa độ $Z = (Z_1, Z_2, \dots, Z_m)$. **Họ biến phân trường trung bình** (*Mean-Field Variational Family*) $\mathcal{Q}_{\text{MF}}$ là tập hợp tất cả các phân phối xác suất nhân tử hóa hoàn toàn theo từng khối biến ẩn:
> $$\mathcal{Q}_{\text{MF}} = \left\{ q(z) = \prod_{j=1}^m q_j(z_j) : q_j \text{ là hàm mật độ (hoặc pmf) hợp lệ trên } \mathcal{Z}_j \right\}.$$
>
> Trong họ $\mathcal{Q}_{\text{MF}}$, các khối biến ẩn $Z_1, \dots, Z_m$ được giả định độc lập ngẫu nhiên với nhau dưới phân phối xấp xỉ $q$, nhưng hình dạng hàm mật độ $q_j(z_j)$ của từng thành phần được để tự do (phi tham số) và xác định thông qua tối ưu hóa ELBO.

> [!thm] (Cập nhật Tọa độ CAVI)
> Xét bài toán cực đại hóa $\operatorname{ELBO}(q)$ trên họ trường trung bình $\mathcal{Q}_{\text{MF}}$. Cố định toàn bộ các nhân tử biến phân $q_{-j}(z_{-j}) = \prod_{i \ne j} q_i(z_i)$ ứng với các chỉ số $i \ne j$. Khi đó, nhân tử biến phân thứ $j$ làm cực đại hóa $\operatorname{ELBO}(q_1, \dots, q_m)$ được xác định duy nhất (hầu chắc chắn) bởi:
> $$q_j^*(z_j) = \frac{1}{\mathcal{Z}_j} \exp\Big\{ \mathbb{E}_{q_{-j}}\big[\ln p(x, Z)\big] \Big\} \propto \exp\Big\{ \mathbb{E}_{q_{-j}}\big[\ln p(x, Z_j, Z_{-j})\big] \Big\},$$
> trong đó kỳ vọng $\mathbb{E}_{q_{-j}}[\cdot]$ được lấy theo phân phối đồng thời $q_{-j}(z_{-j})$ của các biến còn lại, và hằng số chuẩn hóa là $\mathcal{Z}_j = \int_{\mathcal{Z}_j} \exp\big\{ \mathbb{E}_{q_{-j}}[\ln p(x, z_j, Z_{-j})] \big\} \, dz_j$.

> [!prf]
> Khai triển $\operatorname{ELBO}(q)$ trên họ trường trung bình $q(z) = \prod_{i=1}^m q_i(z_i)$ và tách riêng các số hạng phụ thuộc vào thành phần thứ $j$:
> $$\begin{aligned}
> \operatorname{ELBO}(q) &= \int_{\mathcal{Z}} \left( \prod_{i=1}^m q_i(z_i) \right) \left[ \ln p(x, z) - \sum_{i=1}^m \ln q_i(z_i) \right] dz_1 \cdots dz_m \\
> &= \int_{\mathcal{Z}_j} q_j(z_j) \left( \int_{\mathcal{Z}_{-j}} \left( \prod_{i \ne j} q_i(z_i) \right) \ln p(x, z_j, z_{-j}) \, dz_{-j} \right) dz_j \\
> &\quad - \int_{\mathcal{Z}_j} q_j(z_j) \ln q_j(z_j) \, dz_j - \sum_{i \ne j} \int_{\mathcal{Z}_i} q_i(z_i) \ln q_i(z_i) \, dz_i.
> \end{aligned}$$
>
> Nhận diện tích phân bên trong ngoặc tròn chính là $\mathbb{E}_{q_{-j}}[\ln p(x, z_j, Z_{-j})]$ và gom toàn bộ các số hạng không chứa $q_j$ vào hằng số $C$:
> $$\operatorname{ELBO}(q) = \int_{\mathcal{Z}_j} q_j(z_j) \mathbb{E}_{q_{-j}}\big[\ln p(x, z_j, Z_{-j})\big] \, dz_j - \int_{\mathcal{Z}_j} q_j(z_j) \ln q_j(z_j) \, dz_j + C.$$
>
> Định nghĩa phân phối chuẩn hóa $\tilde{p}_j(z_j) = \frac{1}{\mathcal{Z}_j} \exp\big\{ \mathbb{E}_{q_{-j}}[\ln p(x, z_j, Z_{-j})] \big\}$, suy ra:
> $$\mathbb{E}_{q_{-j}}\big[\ln p(x, z_j, Z_{-j})\big] = \ln \tilde{p}_j(z_j) + \ln \mathcal{Z}_j.$$
>
> Thay đẳng thức này vào biểu thức của $\operatorname{ELBO}(q)$:
> $$\begin{aligned}
> \operatorname{ELBO}(q) &= \int_{\mathcal{Z}_j} q_j(z_j) \ln \tilde{p}_j(z_j) \, dz_j + \ln \mathcal{Z}_j \int_{\mathcal{Z}_j} q_j(z_j) \, dz_j - \int_{\mathcal{Z}_j} q_j(z_j) \ln q_j(z_j) \, dz_j + C \\
> &= -\int_{\mathcal{Z}_j} q_j(z_j) \ln \frac{q_j(z_j)}{\tilde{p}_j(z_j)} \, dz_j + (\ln \mathcal{Z}_j + C) \\
> &= -D_{\mathrm{KL}}\big(q_j(Z_j) \parallel \tilde{p}_j(Z_j)\big) + (\ln \mathcal{Z}_j + C).
> \end{aligned}$$
>
> Vì $(\ln \mathcal{Z}_j + C)$ không phụ thuộc vào $q_j$, cực đại hóa $\operatorname{ELBO}(q)$ theo $q_j$ tương đương với cực tiểu hóa $D_{\mathrm{KL}}(q_j(Z_j) \parallel \tilde{p}_j(Z_j))$. Áp dụng **Bất đẳng thức Gibbs**, phân kỳ KL đạt giá trị nhỏ nhất bằng $0$ khi và chỉ khi $q_j^*(z_j) = \tilde{p}_j(z_j)$ hầu chắc chắn.

> [!cor] (CAVI trên Mô hình Liên hợp Điều kiện)
> Xét mô hình phân tầng trong đó phân phối có điều kiện đầy đủ (*complete conditional*) của khối biến ẩn $Z_j$ khi biết dữ liệu $x$ và các biến ẩn còn lại $Z_{-j}$ thuộc một **Họ hàm mũ/lũy thừa - exponential families** ở **Dạng chính tắc của Họ Phân phối mũ - Canonical form**:
> $$p(z_j \mid z_{-j}, x) = \exp\Big\{ \eta_j(z_{-j}, x)^\top T_j(z_j) - A_j\big(\eta_j(z_{-j}, x)\big) \Big\} h_j(z_j).$$
>
> Khi đó, nghiệm cập nhật tọa độ $q_j^*(z_j)$ của thuật toán CAVI tự động thuộc về **cùng họ hàm mũ chính tắc** đó với tham số tự nhiên biến phân tối ưu bằng kỳ vọng của tham số tự nhiên điều kiện:
> $$q_j^*(z_j) = \exp\Big\{ \phi_j^{*\top} T_j(z_j) - A_j(\phi_j^*) \Big\} h_j(z_j), \qquad \text{với} \quad \phi_j^* = \mathbb{E}_{q_{-j}}\big[\eta_j(Z_{-j}, x)\big].$$

> [!prf]
> Phân tách mật độ đồng thời $p(x, z_j, z_{-j}) = p(z_j \mid z_{-j}, x) p(x, z_{-j})$. Lấy logarit tự nhiên hai vế:
> $$\ln p(x, z_j, z_{-j}) = \eta_j(z_{-j}, x)^\top T_j(z_j) - A_j\big(\eta_j(z_{-j}, x)\big) + \ln h_j(z_j) + \ln p(x, z_{-j}).$$
>
> Áp dụng **Cập nhật Tọa độ CAVI**, ta lấy kỳ vọng theo phân phối $q_{-j}(z_{-j})$ trong khi giữ cố định $z_j$:
> $$\begin{aligned}
> \ln q_j^*(z_j) &= \mathbb{E}_{q_{-j}}\big[\ln p(x, z_j, Z_{-j})\big] + \text{const} \\
> &= \mathbb{E}_{q_{-j}}\big[\eta_j(Z_{-j}, x)\big]^\top T_j(z_j) + \ln h_j(z_j) + \text{const}',
> \end{aligned}$$
> trong đó các đại lượng $-\mathbb{E}_{q_{-j}}[A_j(\eta_j(Z_{-j}, x))]$ và $\mathbb{E}_{q_{-j}}[\ln p(x, Z_{-j})]$ không chứa $z_j$ nên được gộp vào hằng số chuẩn hóa $\text{const}'$.
>
> Đặt $\phi_j^* = \mathbb{E}_{q_{-j}}[\eta_j(Z_{-j}, x)]$ và lấy lũy thừa hai vế:
> $$q_j^*(z_j) \propto h_j(z_j) \exp\big\{ \phi_j^{*\top} T_j(z_j) \big\}.$$
>
> Theo **Bản chất của Hàm Log-Partition A(θ) và Điều kiện Chuẩn hóa**, hằng số log-chuẩn hóa duy nhất của nhân hàm mũ trên là $A_j(\phi_j^*)$, do đó $q_j^*(z_j)$ có đúng dạng mật độ chính tắc đã nêu.

> [!prp] (Tính Chất Tìm Đỉnh và Đánh giá Thấp Phương sai)
> Do **Tính Chất Khoảng cách Phi Đối xứng của Phân kỳ KL**, việc sử dụng phân kỳ KL ngược $D_{\mathrm{KL}}(q \parallel p(\cdot \mid x))$ thay cho phân kỳ KL thuận $D_{\mathrm{KL}}(p(\cdot \mid x) \parallel q)$ tạo ra hai hệ quả cấu trúc đặc trưng:
> 1. **Tính chất ép không (Zero-forcing / Mode-seeking):** Nếu tồn tại tập đo được $A \subset \mathcal{Z}$ có độ đo dương sao cho $p(z \mid x) = 0$ trên $A$ trong khi $q(z) > 0$ trên $A$, thì $D_{\mathrm{KL}}(q \parallel p(\cdot \mid x)) = +\infty$. Do đó, mọi phân phối biến phân $q^*$ có phân kỳ hữu hạn bắt buộc phải thỏa mãn $q^*(z) = 0$ hầu khắp nơi trên miền $\{z : p(z \mid x) = 0\}$.
> 2. **Đánh giá thấp phương sai hậu nghiệm (Variance Underestimation):** Xét phân phối hậu nghiệm thực có dạng hỗn hợp đa đỉnh $p(z \mid x) = \sum_{k=1}^K \pi_k p_k(z)$ với các kỳ vọng thành phần phân biệt $\mu_k = \mathbb{E}_{p_k}[Z]$ và phương sai thành phần $\sigma_k^2 = \operatorname{Var}_{p_k}(Z)$. Nếu phân phối biến phân đơn đỉnh $q^*(z)$ khóa chặt vào một đỉnh trội $p_{k^*}(z)$ (tức $\operatorname{Var}_{q^*}(Z) \approx \sigma_{k^*}^2$) để tránh vùng thung lũng mật độ thấp giữa các đỉnh, thì khi $\sigma_{k^*}^2 \le \sum_{k=1}^K \pi_k \sigma_k^2$, phương sai biến phân luôn nhỏ hơn nghiêm ngặt phương sai hậu nghiệm thực:
>    $$\operatorname{Var}_{q^*}(Z) < \operatorname{Var}_p(Z).$$

> [!prf]
> **1. Chứng minh tính chất ép không:**
> Phân tách tích phân phân kỳ KL thành hai miền $A = \{z : p(z \mid x) = 0\}$ và $A^c = \{z : p(z \mid x) > 0\}$:
> $$D_{\mathrm{KL}}\big(q(Z) \parallel p(Z \mid x)\big) = \int_A q(z) \ln \frac{q(z)}{p(z \mid x)} \, dz + \int_{A^c} q(z) \ln \frac{q(z)}{p(z \mid x)} \, dz.$$
> Tại mọi điểm $z \in A$ mà $q(z) > 0$, tỷ số $\frac{q(z)}{p(z \mid x)} = +\infty$, khiến tích phân trên miền $A$ phân kỳ ra $+\infty$. Vì vậy, điều kiện cần để $D_{\mathrm{KL}}(q \parallel p(\cdot \mid x)) < \infty$ là $\operatorname{supp}(q) \subseteq \operatorname{supp}(p(\cdot \mid x))$, tức là $q$ bị ép bằng $0$ ở mọi nơi hậu nghiệm thực bằng $0$.
>
> **2. Chứng minh hiện tượng đánh giá thấp phương sai:**
> Giới thiệu biến chỉ thị ẩn $C \in \{1, \dots, K\}$ với phân phối $\mathbb{P}(C = k) = \pi_k$ sao cho $Z \mid C = k \sim p_k(z)$. Áp dụng **Định lý Phương sai Toàn phần - Law of Total Variance** cho biến ngẫu nhiên $Z$ dưới phân phối hậu nghiệm thực $p(z \mid x)$:
> $$\operatorname{Var}_p(Z) = \mathbb{E}_C\big[\operatorname{Var}_p(Z \mid C)\big] + \operatorname{Var}_C\big(\mathbb{E}_p[Z \mid C]\big).$$
>
> Khai triển từng thành phần:
> * Kỳ vọng phương sai có điều kiện: $\mathbb{E}_C[\operatorname{Var}_p(Z \mid C)] = \sum_{k=1}^K \pi_k \sigma_k^2$.
> * Phương sai của kỳ vọng có điều kiện: $\operatorname{Var}_C(\mathbb{E}_p[Z \mid C]) = \sum_{k=1}^K \pi_k (\mu_k - \bar{\mu})^2$, với $\bar{\mu} = \sum_{k=1}^K \pi_k \mu_k$.
>
> Do các đỉnh $\mu_k$ phân biệt (với $\pi_k > 0$), thành phần phương sai giữa các cụm thỏa mãn $\operatorname{Var}_C(\mathbb{E}_p[Z \mid C]) > 0$. Kết hợp với giả thiết $\operatorname{Var}_{q^*}(Z) \approx \sigma_{k^*}^2 \le \sum_{k=1}^K \pi_k \sigma_k^2$, ta thu được:
> $$\operatorname{Var}_{q^*}(Z) \le \mathbb{E}_C\big[\operatorname{Var}_p(Z \mid C)\big] < \mathbb{E}_C\big[\operatorname{Var}_p(Z \mid C)\big] + \operatorname{Var}_C\big(\mathbb{E}_p[Z \mid C]\big) = \operatorname{Var}_p(Z).$$

# Áp dụng Minh họa và Đối chiếu Trực tiếp

> [!exm] (Xấp xỉ Chuẩn cho Mô hình Tuổi thọ Bóng đèn)
> Quay lại bài toán trong **Mô hình Tuổi thọ Bóng đèn** với $Z \sim \text{Exp}(\lambda)$ và $X \mid Z = z \sim \mathcal{N}(z, \sigma^2)$. Do phân phối hậu nghiệm thực có dạng chuẩn cụt khó tính toán, ta chọn họ phân phối biến phân tham số hóa là họ phân phối chuẩn:
> $$q_\phi(z) = \mathcal{N}(z; \mu, s^2) = \frac{1}{\sqrt{2\pi s^2}} \exp\left\{ -\frac{(z - \mu)^2}{2s^2} \right\}, \qquad \phi = (\mu, s^2) \in \mathbb{R} \times (0, \infty).$$
>
> **Bước 1: Biểu diễn hàm ELBO theo tham số biến phân $(\mu, s^2)$**
> Áp dụng **Phân rã Log-Bằng chứng và Cận dưới ELBO**, ta tính $\operatorname{ELBO}(\mu, s^2) = \mathbb{E}_{q_\phi}[\ln p_{X,Z}(x, Z) - \ln q_\phi(Z)]$ trên miền $z > 0$ (ký hiệu $\stackrel{c}{=}$ là đẳng thức sai khác một hằng số cộng độc lập với $(\mu, s^2)$):
> $$\begin{aligned}
> \operatorname{ELBO}(\mu, s^2) &= \mathbb{E}_{q_\phi}\Big[ \ln \mathcal{N}(x; Z, \sigma^2) + \ln \text{Exp}(Z; \lambda) - \ln \mathcal{N}(Z; \mu, s^2) \Big] \\
> &\stackrel{c}{=} \mathbb{E}_{q_\phi}\left[ -\frac{(x - Z)^2}{2\sigma^2} - \lambda Z + \frac{1}{2}\ln s^2 + \frac{(Z - \mu)^2}{2s^2} \right] \\
> &\stackrel{c}{=} \mathbb{E}_{q_\phi}\left[ -\frac{Z^2}{2\sigma^2} + \left(\frac{x}{\sigma^2} - \lambda\right)Z + \frac{1}{2}\ln s^2 + \frac{(Z - \mu)^2}{2s^2} \right].
> \end{aligned}$$
>
> Sử dụng các đặc trưng mô-men của phân phối chuẩn $Z \sim \mathcal{N}(\mu, s^2)$ (tính từ **Tính mô-men bằng cách lấy đạo hàm**):
> $$\mathbb{E}_{q_\phi}[Z] = \mu, \qquad \mathbb{E}_{q_\phi}\big[(Z - \mu)^2\big] = \operatorname{Var}_{q_\phi}(Z) = s^2, \qquad \mathbb{E}_{q_\phi}[Z^2] = s^2 + \mu^2.$$
>
> Thay vào biểu thức ELBO và gộp hằng số $\mathbb{E}_{q_\phi}\left[\frac{(Z-\mu)^2}{2s^2}\right] = \frac{1}{2}$ vào hằng số cộng:
> $$\operatorname{ELBO}(\mu, s^2) \stackrel{c}{=} -\frac{s^2 + \mu^2}{2\sigma^2} + \left(\frac{x}{\sigma^2} - \lambda\right)\mu + \frac{1}{2}\ln s^2.$$
>
> **Bước 2: Giải điều kiện cực trị bậc nhất và kiểm tra tính lõm ngặt**
> Lấy đạo hàm riêng của $\operatorname{ELBO}(\mu, s^2)$ theo $\mu$ và $s^2$:
> $$\begin{aligned}
> \frac{\partial}{\partial \mu} \operatorname{ELBO}(\mu, s^2) &= -\frac{\mu}{\sigma^2} + \left(\frac{x}{\sigma^2} - \lambda\right), \\
> \frac{\partial}{\partial s^2} \operatorname{ELBO}(\mu, s^2) &= -\frac{1}{2\sigma^2} + \frac{1}{2s^2}.
> \end{aligned}$$
>
> Giải hệ phương trình gradient bằng $0$, ta thu được điểm dừng duy nhất:
> $$\mu^\star = x - \sigma^2\lambda, \qquad (s^\star)^2 = \sigma^2.$$
>
> Xét ma trận Hessian của $\operatorname{ELBO}(\mu, s^2)$ theo biến $(\mu, s^2)$:
> $$\nabla^2 \operatorname{ELBO}(\mu, s^2) = \begin{pmatrix} -\dfrac{1}{\sigma^2} & 0 \\ 0 & -\dfrac{1}{2s^4} \end{pmatrix} \prec 0, \quad \forall (\mu, s^2) \in \mathbb{R} \times (0, \infty).$$
>
> Do ma trận Hessian xác định âm ngặt trên toàn miền tham số lồi, $\operatorname{ELBO}(\mu, s^2)$ là hàm lõm ngặt và đạt cực đại toàn cục duy nhất tại $(\mu^\star, (s^\star)^2)$. Phân phối biến phân tối ưu là:
> $$q^*(z) = \mathcal{N}\big(z; \, x - \sigma^2\lambda, \, \sigma^2\big).$$

> [!rem] (Lệch Miền Giá trị - Support Mismatch)
> Kết quả của ví dụ trên bộc lộ một đặc điểm giải tích quan trọng liên quan đến **Tiêu chuẩn về Giá** và **Tính Chất Tìm Đỉnh và Đánh giá Thấp Phương sai**:
> 1. **Hiện tượng phân kỳ tích phân trên $(-\infty, 0)$:** Phân phối hậu nghiệm thực $p_{Z \mid x}(z)$ chỉ có giá trên $[0, \infty)$ do nhân tử $\mathbb{I}_{[0, \infty)}(z)$ của tiên nghiệm mũ, trong khi phân phối biến phân chuẩn $\mathcal{N}(z; \mu, s^2)$ nhận giá trị dương trên toàn trục thực $\mathbb{R}$. Tại miền $z < 0$, ta có $\ln p_{X,Z}(x, z) = -\infty$, khiến phân kỳ $D_{\mathrm{KL}}(q_\phi \parallel p_{Z \mid x})$ theo đúng định nghĩa giải tích bằng $+\infty$.
> 2. **Bản chất của phép xấp xỉ trên:** Việc bỏ qua số hạng $\ln \mathbb{I}_{[0, \infty)}(z)$ thực chất là xấp xỉ hậu nghiệm chuẩn cụt bằng phân phối chuẩn không cụt có cùng đỉnh và độ cong. Phép xấp xỉ này rất chính xác khi đỉnh $\mu^\star = x - \sigma^2\lambda \gg \sigma$ (khối lượng xác suất tràn sang miền âm $\Phi(-\mu^\star/\sigma) \approx 0$), nhưng sẽ gây sai số đáng kể khi $x$ nhỏ hoặc $\sigma^2\lambda$ lớn (khi phần đuôi âm của $q^*(z)$ chiếm tỷ trọng lớn).
> 3. **Hướng khắc phục chuẩn tắc trong thực hành:** Để đảm bảo $\operatorname{supp}(q_\phi) \subseteq \operatorname{supp}(p_{Z \mid x})$, ta có hai phương pháp: (a) chọn trực tiếp họ biến phân có giá trên $[0, \infty)$ như phân phối Gamma hoặc phân phối Log-Normal; hoặc (b) thực hiện phép biến đổi khả nghịch $Z = \exp(\zeta)$ (kỹ thuật ADVI) để đưa biến ẩn về không gian không ràng buộc $\zeta \in \mathbb{R}$ trước khi áp dụng họ biến phân chuẩn $q_\phi(\zeta) = \mathcal{N}(\zeta; \mu, s^2)$.

> [!obs] (Bảng Đối chiếu: Suy diễn Cổ điển, Bayes và Biến phân)
> $$\begin{array}{c|ccc}
> \textbf{Tiêu chí} & \textbf{Cổ điển (MLE / EM)} & \textbf{Bayes Chính xác} & \textbf{Biến phân (VI)} \\
> \hline
> \text{Bản chất} & \text{Tham số cố định} & \text{Biến ngẫu nhiên} & \text{Biến ngẫu nhiên} \\
> \text{tham số} & \theta \in \Theta & Z \sim \pi(z) & \text{xấp xỉ } q(z) \in \mathcal{Q} \\
> \hline
> \text{Bài toán} & \text{Tối ưu điểm:} & \text{Tích phân biên:} & \text{Tối ưu hàm mật độ:} \\
> \text{cốt lõi} & \max_{\theta} \ln p(x \mid \theta) & p(x) = \int p(x, z) \, dz & \max_{q \in \mathcal{Q}} \operatorname{ELBO}(q) \\
> \hline
> \text{Thước đo} & \min_{\theta} D_{\mathrm{KL}}(\hat{P}_n \parallel P_\theta) & \min_{q \in \mathcal{P}(\mathcal{Z})} D_{\mathrm{KL}}(q \parallel p(\cdot \mid x)) & \min_{q \in \mathcal{Q}} D_{\mathrm{KL}}(q \parallel p(\cdot \mid x)) \\
> \text{phân kỳ KL} & \ge 0 & = 0 & \ge 0 \\
> \hline
> \text{Đánh giá} & \text{Không trực tiếp} & \text{Chính xác qua} & \text{Xấp xỉ qua } q^*(z) \\
> \text{độ bất định} & \text{(dùng tiệm cận Fisher)} & \text{toàn bộ } p(z \mid x) & \text{(thường giảm phương sai)} \\
> \hline
> \text{Tính giải tích} & \text{Nhanh, hội tụ về} & \text{Chậm / Bất khả thi khi} & \text{Nhanh, mở rộng tốt} \\
> \text{và quy mô} & \text{cực đại cục bộ} & \text{phi liên hợp, nhiều chiều} & \text{qua CAVI, gradient}
> \end{array}$$

# Lựa chọn Mô hình Bayes và Cận dưới Biến phân

> [!def] (Bằng chứng Biên Mô hình và Yếu tố Bayes)
> Xét bài toán so sánh hai mô hình xác suất cạnh tranh $\mathcal{M}_0$ và $\mathcal{M}_1$ trên cùng dữ liệu quan sát $x \in \mathcal{X}$, với không gian tham số tương ứng $\Theta_0$ và $\Theta_1$.
> 1. **Bằng chứng biên của mô hình $\mathcal{M}_k$ ($k \in \{0, 1\}$):** Là xác suất biên của dữ liệu khi lấy trung bình toàn bộ tham số theo phân phối tiên nghiệm $\pi(\theta_k \mid \mathcal{M}_k)$:
>    $$p(x \mid \mathcal{M}_k) = \int_{\Theta_k} p(x \mid \theta_k, \mathcal{M}_k) \pi(\theta_k \mid \mathcal{M}_k) \, d\theta_k.$$
> 2. **Yếu tố Bayes (Bayes Factor):** Là tỷ số giữa hai bằng chứng biên của mô hình $\mathcal{M}_1$ và mô hình $\mathcal{M}_0$:
>    $$B_{10}(x) = \frac{p(x \mid \mathcal{M}_1)}{p(x \mid \mathcal{M}_0)}.$$

> [!prp] (Nguyên lý Tiết kiệm Tham số và Xấp xỉ Biến phân cho Yếu tố Bayes)
> Đối với hai mô hình $\mathcal{M}_0$ và $\mathcal{M}_1$ có phân phối biến phân tối ưu tương ứng $q_0^* \in \mathcal{Q}_0$ và $q_1^* \in \mathcal{Q}_1$:
> 1. **Cơ chế phạt độ phức tạp tự nhiên:** Tại phân phối biến phân tối ưu $q_k^*$, log-bằng chứng biên của mô hình $\mathcal{M}_k$ phân rã thành:
>   $$\begin{aligned}
>  \ln p(x \mid \mathcal{M}_k) &= \mathbb{E}_{q_k^*}\big[\ln p(x \mid \theta_k, \mathcal{M}_k)\big] - D_{\mathrm{KL}}\big(q_k^*  (\theta_k) \parallel \pi(\theta_k \mid \mathcal{M}_k)\big) \\
>   &\quad + D_{\mathrm{KL}}\big(q_k^*(\theta_k) \parallel p(\theta_k \mid x, \mathcal{M}_k)\big).
>  \end{aligned}
>  $$
>    Trong đó số hạng $-D_{\mathrm{KL}}(q_k^* \parallel \pi(\cdot \mid \mathcal{M}_k)) \le 0$ phạt trực tiếp lượng thông tin cần thiết để cập nhật từ tiên nghiệm sang hậu nghiệm (mô hình càng nhiều tham số tự do thì lượng phạt này càng lớn).
> 2. **Xấp xỉ biến phân của log-Yếu tố Bayes:** Hiệu hai giá trị ELBO cực đại cung cấp ước lượng biến phân cho log-Yếu tố Bayes với sai số bằng hiệu hai khoảng cách xấp xỉ:
>    $$\ln B_{10}(x) = \big[\operatorname{ELBO}_1(q_1^*) - \operatorname{ELBO}_0(q_0^*)\big] + \Big[ D_{\mathrm{KL}}\big(q_1^* \parallel p(\cdot \mid x, \mathcal{M}_1)\big) - D_{\mathrm{KL}}\big(q_0^* \parallel p(\cdot \mid x, \mathcal{M}_0)\big) \Big].$$

> [!prf]
> **1. Chứng minh phân rã log-bằng chứng:**
> Áp dụng **Phân rã Log-Bằng chứng và Cận dưới ELBO** cho mô hình $\mathcal{M}_k$ tại điểm tối ưu $q_k^*$:
> $$\ln p(x \mid \mathcal{M}_k) = \operatorname{ELBO}_k(q_k^*) + D_{\mathrm{KL}}\big(q_k^*(\theta_k) \parallel p(\theta_k \mid x, \mathcal{M}_k)\big).$$
> Thay biểu thức khai triển dạng hai của **Cận dưới Bằng chứng Biên - ELBO** vào $\operatorname{ELBO}_k(q_k^*)$:
> $$\operatorname{ELBO}_k(q_k^*) = \mathbb{E}_{q_k^*}\big[\ln p(x \mid \theta_k, \mathcal{M}_k)\big] - D_{\mathrm{KL}}\big(q_k^*(\theta_k) \parallel \pi(\theta_k \mid \mathcal{M}_k)\big).$$
> Cộng hai biểu thức thu được đẳng thức phân rã đầy đủ. Theo **Bất đẳng thức Gibbs**, $D_{\mathrm{KL}}(q_k^* \parallel \pi(\cdot \mid \mathcal{M}_k)) \ge 0$, do đó số hạng này luôn đóng vai trò là đại lượng điều chuẩn âm tự nhiên đối với độ phức tạp tham số.
>
> **2. Chứng minh hiệu log-Yếu tố Bayes:**
> Lấy logarit tự nhiên của Yếu tố Bayes $B_{10}(x) = \frac{p(x \mid \mathcal{M}_1)}{p(x \mid \mathcal{M}_0)}$ và thay đẳng thức phân rã cho từng chỉ số $k \in \{0, 1\}$:
> $$\begin{aligned}
> \ln B_{10}(x) &= \ln p(x \mid \mathcal{M}_1) - \ln p(x \mid \mathcal{M}_0) \\
> &= \Big[ \operatorname{ELBO}_1(q_1^*) + D_{\mathrm{KL}}\big(q_1^* \parallel p(\cdot \mid x, \mathcal{M}_1)\big) \Big] - \Big[ \operatorname{ELBO}_0(q_0^*) + D_{\mathrm{KL}}\big(q_0^* \parallel p(\cdot \mid x, \mathcal{M}_0)\big) \Big] \\
> &= \big[\operatorname{ELBO}_1(q_1^*) - \operatorname{ELBO}_0(q_0^*)\big] + \Big[ D_{\mathrm{KL}}\big(q_1^* \parallel p(\cdot \mid x, \mathcal{M}_1)\big) - D_{\mathrm{KL}}\big(q_0^* \parallel p(\cdot \mid x, \mathcal{M}_0)\big) \Big].
> \end{aligned}$$

> [!obs] (Đối chiếu LRT Cổ điển và Lựa chọn Mô hình Biến phân)
> Kết quả trên hoàn thiện bức tranh đối ngẫu với bài toán kiểm định giả thuyết cổ điển:
> 1. **So sánh với Kiểm định Tỷ lệ Hợp lý (LRT):** Trong **Thống kê Kiểm định Tỷ lệ Hợp lý - Likelihood Ratio Test**, thống kê $\lambda(x) = \frac{\sup_{\theta \in \Theta_0} L(\theta \mid x)}{\sup_{\theta \in \Theta} L(\theta \mid x)}$ chỉ đánh giá hàm hợp lý tại **một điểm cực đại** duy nhất (và theo **Bản chất Thông tin của LRT**, thống kê log-tỷ-số-hợp-lý trung bình hội tụ về hiệu khoảng cách thông tin $D_{\mathrm{KL}}(Q \parallel P_0) - D_{\mathrm{KL}}(Q \parallel P_1)$). Khi $\Theta_0 \subset \Theta_1$ lồng nhau, $\sup_{\Theta_1} L(\theta \mid x)$ luôn lớn hơn hoặc bằng $\sup_{\Theta_0} L(\theta \mid x)$ nên LRT bắt buộc phải đặt thêm ngưỡng tới hạn $c$ dựa trên phân phối mẫu để tránh chọn mô hình phức tạp hơn.
> 2. **Tích phân trên toàn không gian tham số:** Ngược lại, Yếu tố Bayes $B_{10}(x)$ lấy tích phân (trung bình có trọng số theo tiên nghiệm) trên toàn bộ không gian tham số thay vì lấy supremum. Mô hình quá phức tạp sẽ phân tán khối lượng xác suất tiên nghiệm lên quá nhiều cấu hình không khớp dữ liệu, làm giảm $p(x \mid \mathcal{M}_1)$ (**nguyên lý tiết kiệm tham số**, hay **Occam's razor**, tự động phạt các mô hình dư thừa tham số). Khi bằng chứng biên không tính được giải tích, hiệu $\operatorname{ELBO}_1(q_1^*) - \operatorname{ELBO}_0(q_0^*)$ đóng vai trò là tiêu chí lựa chọn mô hình khả tính trong thực hành, với điều kiện mức độ chính xác của hai phép xấp xỉ biến phân là tương đương nhau.