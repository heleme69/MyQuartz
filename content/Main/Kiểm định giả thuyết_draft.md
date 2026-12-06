
# Bài toán Kiểm định Giả thuyết và Hàm Độ mạnh

> [!def] (Bài toán Kiểm định Giả thuyết)
> Xét mẫu ngẫu nhiên $X = (X_1, \dots, X_n)$ tuân theo phân phối xác suất thuộc họ $\{P_\theta : \theta \in \Theta\}$. Một **giả thuyết thống kê** (*statistical hypothesis*) là một mệnh đề phát biểu về phân phối hoặc tham số $\theta$ của tổng thể.
>
> Không gian tham số $\Theta$ được phân hoạch thành hai tập con rời nhau $\Theta = \Theta_0 \sqcup \Theta_0^c$ ($\Theta_0 \cap \Theta_0^c = \emptyset$), xác định hai mệnh đề đối lập:
> * **Giả thuyết không** (*Null hypothesis*): $H_0 : \theta \in \Theta_0$.
> * **Đối thuyết** (*Alternative hypothesis*): $H_1 : \theta \in \Theta_0^c$.
>
> **Phân loại theo cấu trúc không gian tham số:**
> 1. **Giả thuyết đơn** (*Simple hypothesis*): Tập tham số tương ứng chỉ chứa duy nhất một phần tử, xác định hoàn toàn một phân phối duy nhất. Ví dụ: $H_0 : \theta = \theta_0$ so với $H_1 : \theta = \theta_1$.
> 2. **Giả thuyết phức** (*Composite hypothesis*): Tập tham số tương ứng chứa nhiều hơn một phần tử:
>    * *Giả thuyết một phía (One-sided hypothesis)*: $H_0 : \theta \le \theta_0$ so với $H_1 : \theta > \theta_0$, hoặc $H_0 : \theta \ge \theta_0$ so với $H_1 : \theta < \theta_0$.
>    * *Giả thuyết hai phía (Two-sided hypothesis)*: $H_0 : \theta = \theta_0$ so với $H_1 : \theta \ne \theta_0$.

> [!def] (Quy tắc Kiểm định, Miền Bác bỏ và Hàm Kiểm định Ngẫu nhiên hóa)
> Một **thủ tục kiểm định giả thuyết** là một quy tắc ánh xạ mỗi điểm mẫu quan sát $x \in \mathcal{X}$ sang quyết định chấp nhận $H_0$ hoặc bác bỏ $H_0$ (chấp nhận $H_1$):
>
> 1. **Kiểm định tất định (Non-randomized test):** Phân hoạch không gian mẫu $\mathcal{X}$ thành hai miền rời nhau $\mathcal{X} = R \sqcup R^c$:
>    * **Miền bác bỏ** (*Rejection region* hay *Critical region*) $R$: Tập các điểm mẫu dẫn đến quyết định bác bỏ $H_0$. Thông thường $R$ được xác định qua một **thống kê kiểm định** (*test statistic*) $W(X)$ và ngưỡng tới hạn $c$, chẳng hạn $R = \{x \in \mathcal{X} : W(x) > c\}$ hoặc $R = \{x \in \mathcal{X} : W(x) \le c\}$.
>    * **Miền chấp nhận** (*Acceptance region*) $R^c$: Tập các điểm mẫu tại đó $H_0$ được chấp nhận.
> 2. **Hàm kiểm định tổng quát (Randomized test function):** Một hàm đo được $\phi : \mathcal{X} \to [0, 1]$, trong đó $\phi(x)$ biểu thị xác suất có điều kiện bác bỏ $H_0$ khi quan sát được mẫu $X = x$:
>    $$\phi(x) = \mathbb{P}(\text{Bác bỏ } H_0 \mid X = x) \in [0, 1].$$
>    Kiểm định tất định với miền bác bỏ $R$ là trường hợp riêng khi $\phi(x) = \mathbb{I}_R(x) \in \{0, 1\}$.

> [!rem] (Vai trò của Hàm Kiểm định Ngẫu nhiên hóa)
> Trong các bài toán với phân phối liên tục, xác suất tại biên ngưỡng bằng $0$ nên kiểm định tất định $\phi(x) = \mathbb{I}_R(x)$ là đủ. Tuy nhiên, khi dữ liệu tuân theo phân phối rời rạc (như Bernoulli, Nhị thức, Poisson), hàm phân phối tích lũy có bước nhảy khiến ta không thể tìm được ngưỡng tất định đạt chính xác xác suất sai lầm cho trước. Việc mở rộng sang lớp hàm kiểm định $\phi : \mathcal{X} \to [0, 1]$ lồi hóa không gian các thủ tục kiểm định, cho phép ngẫu nhiên hóa với xác suất $\lambda \in (0, 1)$ tại điểm biên để đạt được bất kỳ mức sai lầm mong muốn nào.

> [!def] (Sai lầm Loại I, Sai lầm Loại II và Hàm Độ mạnh)
> Khi thực hiện một quy tắc kiểm định $\phi(X)$ (hoặc miền bác bỏ $R$), có hai loại sai lầm có thể xảy ra tùy thuộc vào trạng thái thực của tham số $\theta$:
> $$\begin{array}{c|cc}
> \textbf{Trạng thái thực} \setminus \textbf{Quyết định} & \textbf{Chấp nhận } H_0 & \textbf{Bác bỏ } H_0 \\
> \hline
> H_0 \text{ đúng } (\theta \in \Theta_0) & \text{Quyết định đúng} & \text{Sai lầm loại I (Type I error)} \\
> H_1 \text{ đúng } (\theta \in \Theta_0^c) & \text{Sai lầm loại II (Type II error)} & \text{Quyết định đúng}
> \end{array}$$
>
> **Hàm độ mạnh** (*Power function*) của kiểm định $\phi$ là hàm số xác định trên toàn không gian tham số $\Theta$, đo lường xác suất bác bỏ $H_0$ tại mỗi giá trị $\theta$:
> $$\beta(\theta) = \mathbb{E}_\theta[\phi(X)] = \mathbb{P}_\theta(\text{Bác bỏ } H_0) \quad \big(= \mathbb{P}_\theta(X \in R) \text{ đối với kiểm định tất định}\big).$$
>
> Từ hàm độ mạnh $\beta(\theta)$, hai xác suất sai lầm được đặc trưng thống nhất trên hai miền tham số:
> * Với $\theta \in \Theta_0$: $\beta(\theta)$ là **xác suất mắc sai lầm loại I** tại $\theta$.
> * Với $\theta \in \Theta_0^c$: $\beta(\theta)$ là **độ mạnh** (*power*) của kiểm định tại $\theta$, và $1 - \beta(\theta)$ là **xác suất mắc sai lầm loại II** tại $\theta$.

> [!obs] (Sự Đánh đổi giữa Hai Loại Sai lầm)
> Một kiểm định lý tưởng sẽ thỏa mãn $\beta(\theta) = 0$ với mọi $\theta \in \Theta_0$ (không bao giờ bác bỏ nhầm $H_0$) và $\beta(\theta) = 1$ với mọi $\theta \in \Theta_0^c$ (luôn phát hiện được $H_1$). Tuy nhiên, với cỡ mẫu hữu hạn $n$, hai sai lầm này luôn tồn tại sự đánh đổi ngược chiều: thu hẹp miền bác bỏ $R$ làm giảm xác suất sai lầm loại I trên $\Theta_0$, nhưng đồng thời làm giảm độ mạnh $\beta(\theta)$ trên $\Theta_0^c$ (tức làm tăng xác suất sai lầm loại II).

> [!def] (Cỡ và Mức của Kiểm định)
> Để kiểm soát sự đánh đổi giữa hai loại sai lầm, phương pháp tiếp cận cổ điển cố định một ngưỡng chặn trên cho xác suất sai lầm loại I. Cho trước hằng số $\alpha \in (0, 1)$:
> 1. Một kiểm định có hàm độ mạnh $\beta(\theta)$ được gọi là **kiểm định có cỡ $\alpha$** (*size $\alpha$ test*) nếu:
>    $$\sup_{\theta \in \Theta_0} \beta(\theta) = \alpha.$$
> 2. Một kiểm định có hàm độ mạnh $\beta(\theta)$ được gọi là **kiểm định có mức (bậc) $\alpha$** (*level $\alpha$ test*) nếu:
>    $$\sup_{\theta \in \Theta_0} \beta(\theta) \le \alpha.$$
>
> Mọi kiểm định có cỡ $\alpha$ đều là kiểm định có mức $\alpha$. Nguyên tắc thiết kế kiểm định tối ưu là: trong lớp tất cả các kiểm định có mức $\alpha$, tìm kiểm định có độ mạnh $\beta(\theta)$ lớn nhất (tức xác suất sai lầm loại II nhỏ nhất) với mọi $\theta \in \Theta_0^c$.

> [!exm] (Tính Hàm độ mạnh, Cỡ và Mức cho Phân phối Nhị thức)
> Xét mẫu ngẫu nhiên $X_1, \dots, X_5 \overset{\text{i.i.d.}}{\sim} \text{Bernoulli}(\theta)$ với $\theta \in (0, 1)$. Ta kiểm định giả thuyết một phía:
> $$H_0 : \theta \le 0.5 \qquad \text{so với} \qquad H_1 : \theta > 0.5.$$
> Đặt thống kê tổng $T(X) = \sum_{i=1}^5 X_i \sim \text{Binomial}(5, \theta)$.
>
> **Trường hợp 1:** Xét kiểm định với miền bác bỏ $R_1 = \{x : \sum_{i=1}^5 x_i = 5\}$.
> * **Hàm độ mạnh:**
>   $$\beta_1(\theta) = \mathbb{P}_\theta(T = 5) = \theta^5, \quad \theta \in (0, 1).$$
> * **Cỡ của kiểm định:** Vì $\beta_1(\theta) = \theta^5$ là hàm đồng biến ngặt theo $\theta$, supremum trên miền $\Theta_0 = (0, 0.5]$ đạt tại biên $\theta = 0.5$:
>   $$\sup_{\theta \in \Theta_0} \beta_1(\theta) = \sup_{\theta \le 0.5} \theta^5 = (0.5)^5 = 0.03125.$$
>   Vậy kiểm định này có **cỡ** $0.03125$. Nó là kiểm định có **mức** $0.05$ hoặc $0.1$, nhưng **không phải** là kiểm định có mức $0.01$.
> * **Xác suất sai lầm loại II tại $\theta = 2/3 \in \Theta_0^c$:**
>   $$1 - \beta_1(2/3) = 1 - \left(\frac{2}{3}\right)^5 = 1 - \frac{32}{243} = \frac{211}{243} \approx 0.8683.$$
>
> **Trường hợp 2:** Mở rộng miền bác bỏ thành $R_2 = \{x : \sum_{i=1}^5 x_i \ge 3\}$.
> * **Hàm độ mạnh:**
>   $$\beta_2(\theta) = \mathbb{P}_\theta(T \ge 3) = \binom{5}{3}\theta^3(1-\theta)^2 + \binom{5}{4}\theta^4(1-\theta) + \theta^5 = 10\theta^3 - 15\theta^4 + 6\theta^5.$$
> * **Cỡ của kiểm định:** Đạo hàm $\beta'_2(\theta) = 30\theta^2(1-\theta)^2 > 0$ trên $(0, 1)$, nên $\beta_2(\theta)$ đồng biến ngặt:
>   $$\sup_{\theta \le 0.5} \beta_2(\theta) = \beta_2(0.5) = 10(0.5)^3 - 15(0.5)^4 + 6(0.5)^5 = 0.5.$$
>   Cỡ của kiểm định tăng lên $0.5$, kéo theo sai lầm loại II tại $\theta = 2/3$ giảm mạnh xuống còn:
>   $$1 - \beta_2(2/3) = 1 - \left[ 10\left(\frac{2}{3}\right)^3\left(\frac{1}{3}\right)^2 + 5\left(\frac{2}{3}\right)^4\left(\frac{1}{3}\right) + \left(\frac{2}{3}\right)^5 \right] = 1 - \frac{192}{243} = \frac{51}{243} \approx 0.2099.$$

# Cơ sở Lý thuyết Thông tin trong Kiểm định Giả thuyết

> [!obs] (Motivation: Kiểm định Giả thuyết qua Hệ Thước đo Thông tin)
> Trong bài toán **Ước lượng Tham số**, các thước đo thông tin định lượng giới hạn độ chính xác của ước lượng điểm thông qua độ cong cục bộ của phân kỳ Kullback–Leibler (Lượng tin Fisher) và bảo toàn thông tin qua thống kê đủ. Trong bài toán **Kiểm định Giả thuyết**, thay vì khảo sát biến thiên vi phân lân cận một điểm tham số, ta cần phân biệt hai phân phối (hoặc hai họ phân phối) tách biệt nhau:
>
> 1. **Rút gọn không gian kiểm định qua Thông tin Tương hỗ:** Theo **Bất đẳng thức Xử lý Dữ liệu và Tiêu chuẩn Thông tin cho Thống kê Đủ**, thống kê đủ $T(X)$ bảo toàn trọn vẹn thông tin về tham số ($I(\theta; T) = I(\theta; X)$), cho phép chiếu mọi quy tắc kiểm định về hàm của $T(X)$ mà không làm suy giảm độ mạnh.
> 2. **Giới hạn khả năng phân biệt qua Phân kỳ Kullback–Leibler:** Mọi thủ tục kiểm định $\phi(X)$ đều là một kênh xử lý dữ liệu nén mẫu $X$ thành quyết định nhị phân $Z \in \{0, 1\}$. Theo **Bất đẳng thức Xử lý Dữ liệu cho Phân kỳ Kullback–Leibler**, khoảng cách thông tin $D_{\mathrm{KL}}(P_0 \parallel P_1)$ giữa hai giả thuyết thiết lập chặn dưới tuyệt đối cho sự đánh đổi giữa sai lầm loại I và sai lầm loại II.

> [!thm] (Nguyên lý Rao–Blackwell trong Kiểm định Giả thuyết)
> Cho $T(X)$ là một **thống kê đủ** cho tham số $\theta \in \Theta$, và $\phi(X) \in [0, 1]$ là một hàm kiểm định bất kỳ dựa trên toàn bộ mẫu $X$. Xét hàm kiểm định cải biên qua kỳ vọng có điều kiện:
> $$\phi^*(T) = \mathbb{E}[\phi(X) \mid T(X)].$$
> Khi đó:
> 1. $\phi^*(T)$ là một hàm kiểm định hợp lệ (không phụ thuộc vào tham số $\theta$ và nhận giá trị trong $[0, 1]$).
> 2. $\phi^*(T)$ và $\phi(X)$ có **cùng hàm độ mạnh** trên toàn không gian tham số:
>    $$\beta_{\phi^*}(\theta) = \beta_\phi(\theta), \quad \forall \theta \in \Theta.$$
>    Đặc biệt, hai kiểm định có cùng cỡ, cùng mức và cùng xác suất sai lầm loại II tại mọi $\theta$.

> [!prf]
> **1. Tính hợp lệ của $\phi^*(T)$:**
> Vì $T(X)$ là một thống kê đủ cho $\theta$, theo **Đặc trưng hóa Thống kê Đủ qua Kỳ vọng Có Điều kiện**, kỳ vọng có điều kiện $\mathbb{E}[\phi(X) \mid T(X)]$ hoàn toàn không phụ thuộc vào tham số $\theta$, nên $\phi^*(T)$ là một thống kê hợp lệ. Hơn nữa, vì $0 \le \phi(X) \le 1$, theo tính đơn điệu của kỳ vọng có điều kiện, $0 \le \mathbb{E}[\phi(X) \mid T(X)] \le 1$, tức $\phi^*(T) \in [0, 1]$.
>
> **2. Đồng nhất hàm độ mạnh:**
> Với mọi $\theta \in \Theta$, áp dụng **Định lý Kỳ vọng Toàn phần - Luật Kỳ vọng Lặp**:
> $$\beta_{\phi^*}(\theta) = \mathbb{E}_\theta[\phi^*(T)] = \mathbb{E}_\theta\big[\mathbb{E}[\phi(X) \mid T(X)]\big] = \mathbb{E}_\theta[\phi(X)] = \beta_\phi(\theta).$$
> Do hàm độ mạnh trùng nhau tại mọi $\theta \in \Theta$, mọi đặc trưng về sai lầm loại I ($\theta \in \Theta_0$) và sai lầm loại II ($\theta \in \Theta_0^c$) của $\phi^*(T)$ đều đồng nhất với $\phi(X)$.

> [!obs] (Cơ chế Khử Nhiễu trong Kiểm định)
> Tương tự **Định lý Rao–Blackwell** trong ước lượng điểm, xét xích Markov $\theta \to X \to T(X) \to Z$, trong đó $Z \in \{0, 1\}$ là quyết định kiểm định sinh bởi $\phi(X)$:
> * Vì $T(X)$ là thống kê đủ, lượng thông tin mất mát về tham số triệt tiêu ($I(\theta; X \mid T) = 0$). Mọi dao động ngẫu nhiên còn lại của mẫu $X$ trên từng tập mức $T(X) = t$ hoàn toàn độc lập với $\theta$.
> * Phép chiếu $\phi^*(T) = \mathbb{E}[\phi(X) \mid T]$ lấy trung bình xác suất bác bỏ trên từng thớ $T = t$, qua đó loại bỏ sự phụ thuộc vào nhiễu ngẫu nhiên ngoài thống kê đủ mà vẫn giữ nguyên vẹn hàm độ mạnh $\beta(\theta)$. Lưu ý rằng nếu $\phi(X)$ là kiểm định tất định, phép chiếu $\phi^*(T)$ nói chung sẽ trở thành một **kiểm định ngẫu nhiên hóa**.

> [!def] (Vùng Khả đạt và Đường Biên Tối ưu của Kiểm định Nhị phân)
> Xét bài toán kiểm định hai giả thuyết đơn $H_0 : X \sim P_0$ so với $H_1 : X \sim P_1$. Với mỗi hàm kiểm định $\phi : \mathcal{X} \to [0, 1]$, ký hiệu xác suất sai lầm loại I là $\alpha(\phi) = \mathbb{E}_{P_0}[\phi(X)]$ và xác suất sai lầm loại II là $\beta(\phi) = 1 - \mathbb{E}_{P_1}[\phi(X)]$.
>
> **Vùng khả đạt** $\mathcal{R}(P_0, P_1)$ là tập hợp tất cả các cặp xác suất sai lầm có thể đạt được bởi mọi quy tắc kiểm định:
> $$\mathcal{R}(P_0, P_1) = \Big\{ \big(\alpha(\phi), \beta(\phi)\big) : \phi : \mathcal{X} \to [0, 1] \text{ đo được} \Big\} \subset [0, 1]^2.$$
> Với mỗi mức sai lầm loại I cho trước $\alpha \in [0, 1]$, xác suất sai lầm loại II nhỏ nhất có thể đạt được là hàm biên dưới:
> $$\beta_\alpha(P_0, P_1) = \inf_{\phi : \, \alpha(\phi) \le \alpha} \beta(\phi).$$

> [!prp] (Tính chất Cơ bản của Vùng Khả đạt trong Thiết kế Kiểm định)
> Vùng khả đạt $\mathcal{R}(P_0, P_1)$ thỏa mãn ba tính chất trực tiếp chi phối việc xây dựng kiểm định:
> 1. **Tính lồi (Cơ sở của ngẫu nhiên hóa):** $\mathcal{R}(P_0, P_1)$ là một tập lồi trong $[0, 1]^2$. Nếu tồn tại hai kiểm định $\phi_1, \phi_2$ đạt các cặp sai lầm $(\alpha_1, \beta_1)$ và $(\alpha_2, \beta_2)$, thì với mọi $\lambda \in [0, 1]$, kiểm định ngẫu nhiên hóa $\phi_\lambda = \lambda \phi_1 + (1 - \lambda)\phi_2$ đạt điểm $\big(\lambda \alpha_1 + (1 - \lambda)\alpha_2, \, \lambda \beta_1 + (1 - \lambda)\beta_2\big) \in \mathcal{R}(P_0, P_1)$.
> 2. **Đường chéo nghịch (Ngưỡng chuẩn của kiểm định không chệch):** Mọi điểm thuộc đoạn thẳng $\{(\alpha, 1 - \alpha) : \alpha \in [0, 1]\}$ đều thuộc $\mathcal{R}(P_0, P_1)$, đạt được bởi quy tắc ngẫu nhiên hóa không phụ thuộc dữ liệu $\phi(x) \equiv \alpha$.
> 3. **Tính đơn điệu và tính lồi của hàm biên dưới:** Hàm $\alpha \mapsto \beta_\alpha(P_0, P_1)$ là hàm lồi và không tăng trên $[0, 1]$, phản ánh sự đánh đổi tất yếu: nới lỏng mức sai lầm loại I cho phép giảm cực tiểu sai lầm loại II.

> [!prf]
> **1. Chứng minh tính lồi:**
> Lấy hai điểm bất kỳ $(\alpha_1, \beta_1), (\alpha_2, \beta_2) \in \mathcal{R}(P_0, P_1)$ tương ứng với hai hàm kiểm định $\phi_1$ và $\phi_2$. Với mọi trọng số $\lambda \in [0, 1]$, hàm $\phi_\lambda(x) = \lambda \phi_1(x) + (1 - \lambda)\phi_2(x)$ nhận giá trị trong $[0, 1]$ nên là một hàm kiểm định hợp lệ. Do tính tuyến tính của kỳ vọng:
> $$\alpha(\phi_\lambda) = \mathbb{E}_{P_0}[\phi_\lambda(X)] = \lambda \alpha(\phi_1) + (1 - \lambda)\alpha(\phi_2) = \lambda \alpha_1 + (1 - \lambda)\alpha_2,$$
> $$\beta(\phi_\lambda) = 1 - \mathbb{E}_{P_1}[\phi_\lambda(X)] = \lambda \big(1 - \mathbb{E}_{P_1}[\phi_1(X)]\big) + (1 - \lambda)\big(1 - \mathbb{E}_{P_1}[\phi_2(X)]\big) = \lambda \beta_1 + (1 - \lambda)\beta_2.$$
> Suy ra tổ hợp lồi của hai điểm cũng thuộc $\mathcal{R}(P_0, P_1)$.
>
> **2. Chứng minh chứa đường chéo nghịch:**
> Với mọi $\alpha \in [0, 1]$, xét hàm kiểm định hằng $\phi(x) \equiv \alpha$. Khi đó $\alpha(\phi) = \mathbb{E}_{P_0}[\alpha] = \alpha$ và $\beta(\phi) = 1 - \mathbb{E}_{P_1}[\alpha] = 1 - \alpha$, do đó $(\alpha, 1 - \alpha) \in \mathcal{R}(P_0, P_1)$.
>
> **3. Chứng minh tính đơn điệu và tính lồi của $\beta_\alpha(P_0, P_1)$:**
> * *Tính không tăng:* Nếu $0 \le \alpha_1 < \alpha_2 \le 1$, tập hợp các kiểm định thỏa $\alpha(\phi) \le \alpha_1$ là tập con của tập các kiểm định thỏa $\alpha(\phi) \le \alpha_2$. Lấy infimum trên tập lớn hơn cho giá trị nhỏ hơn hoặc bằng, nên $\beta_{\alpha_2}(P_0, P_1) \le \beta_{\alpha_1}(P_0, P_1)$.
> * *Tính lồi:* Với mọi $\alpha_1, \alpha_2 \in [0, 1]$, mọi $\lambda \in [0, 1]$ và mọi cặp kiểm định $\phi_1, \phi_2$ thỏa $\alpha(\phi_1) \le \alpha_1$, $\alpha(\phi_2) \le \alpha_2$, kiểm định tổ hợp $\phi_\lambda = \lambda \phi_1 + (1-\lambda)\phi_2$ thỏa $\alpha(\phi_\lambda) \le \lambda \alpha_1 + (1-\lambda)\alpha_2$. Theo định nghĩa infimum:
>   $$\beta_{\lambda \alpha_1 + (1 - \lambda)\alpha_2}(P_0, P_1) \le \beta(\phi_\lambda) = \lambda \beta(\phi_1) + (1 - \lambda)\beta(\phi_2).$$
>   Lấy infimum vế phải lần lượt theo $\phi_1$ và $\phi_2$, ta thu được $\beta_{\lambda \alpha_1 + (1 - \lambda)\alpha_2}(P_0, P_1) \le \lambda \beta_{\alpha_1}(P_0, P_1) + (1 - \lambda)\beta_{\alpha_2}(P_0, P_1)$.

> [!thm] (Chặn dưới Thông tin của Vùng Khả đạt qua Phân kỳ KL)
> Xét bài toán kiểm định nhị phân $H_0 : X \sim P_0$ so với $H_1 : X \sim P_1$. Ký hiệu phân kỳ Kullback–Leibler nhị phân giữa hai phân phối $\text{Bernoulli}(p)$ và $\text{Bernoulli}(q)$ là:
> $$d(p \parallel q) = p \ln \frac{p}{q} + (1 - p) \ln \frac{1 - p}{1 - q}.$$
> Với mọi điểm khả đạt $(\alpha, \beta) \in \mathcal{R}(P_0, P_1)$, ta luôn có các bất đẳng thức chặn dưới thông tin:
> $$d(\alpha \parallel 1 - \beta) \le D_{\mathrm{KL}}(P_0 \parallel P_1), \qquad d(1 - \beta \parallel \alpha) \le D_{\mathrm{KL}}(P_1 \parallel P_0).$$

> [!prf]
> Cố định một hàm kiểm định $\phi : \mathcal{X} \to [0, 1]$ đạt điểm $(\alpha, \beta)$, tức $\alpha = \mathbb{E}_{P_0}[\phi(X)]$ và $1 - \beta = \mathbb{E}_{P_1}[\phi(X)]$. Hàm kiểm định $\phi$ xác định một kênh chuyển tiếp ngẫu nhiên $V(z \mid x)$ từ không gian mẫu $\mathcal{X}$ sang biến quyết định $Z \in \{0, 1\}$ với $V(1 \mid x) = \phi(x)$ và $V(0 \mid x) = 1 - \phi(x)$.
>
> * Dưới giả thuyết $H_0$ ($X \sim P_0$), phân phối biên của quyết định $Z$ là $P_0^Z = \text{Bernoulli}(\alpha)$.
> * Dưới giả thuyết $H_1$ ($X \sim P_1$), phân phối biên của quyết định $Z$ là $P_1^Z = \text{Bernoulli}(1 - \beta)$.
>
> Áp dụng trực tiếp **Bất đẳng thức Xử lý Dữ liệu cho Phân kỳ Kullback–Leibler** cho kênh chuyển tiếp chung $V(z \mid x)$:
> $$D_{\mathrm{KL}}(P_0^Z \parallel P_1^Z) \le D_{\mathrm{KL}}(P_0 \parallel P_1).$$
> Khai triển vế trái theo định nghĩa phân kỳ KL của hai biến Bernoulli:
> $$D_{\mathrm{KL}}(P_0^Z \parallel P_1^Z) = \alpha \ln \frac{\alpha}{1 - \beta} + (1 - \alpha) \ln \frac{1 - \alpha}{\beta} = d(\alpha \parallel 1 - \beta).$$
> Ta thu được $d(\alpha \parallel 1 - \beta) \le D_{\mathrm{KL}}(P_0 \parallel P_1)$. Hoán đổi vai trò của $P_0$ và $P_1$, ta thu được bất đẳng thức thứ hai $d(1 - \beta \parallel \alpha) \le D_{\mathrm{KL}}(P_1 \parallel P_0)$.

> [!obs] (Ý nghĩa Thông tin và Kết nối với Thiết kế Kiểm định)
> Kết hợp các tính chất hình học của $\mathcal{R}(P_0, P_1)$ và chặn dưới thông tin $d(\alpha \parallel 1 - \beta) \le D_{\mathrm{KL}}(P_0 \parallel P_1)$ mang lại ba hệ quả nền tảng:
> 1. **Giới hạn vật lý của độ phân biệt:** Nếu hai phân phối $P_0$ và $P_1$ trùng nhau ($D_{\mathrm{KL}}(P_0 \parallel P_1) = 0$), theo **Bất đẳng thức Gibbs**, $d(\alpha \parallel 1 - \beta) = 0 \implies \alpha + \beta = 1$, tức vùng khả đạt suy biến thành đúng đường chéo nghịch (không quy tắc nào tốt hơn tung đồng xu ngẫu nhiên). Để đồng thời làm cho sai lầm loại I ($\alpha \to 0$) và sai lầm loại II ($\beta \to 0$) cùng nhỏ, phân kỳ $d(\alpha \parallel 1 - \beta) \approx \ln \frac{1}{\beta}$ phải tăng lớn, đòi hỏi khoảng cách thông tin $D_{\mathrm{KL}}(P_0^{\otimes n} \parallel P_1^{\otimes n}) = n D_{\mathrm{KL}}(P_0 \parallel P_1)$ phải đủ lớn.
> 2. **Lấp đầy khoảng trống cỡ kiểm định rời rạc:** Trong ví dụ phân phối Nhị thức $\text{Binomial}(5, p)$, kiểm định bác bỏ khi $T = 5$ có cỡ $0.03125$, còn bác bỏ khi $T \ge 4$ có cỡ $0.1875$. Nhờ **tính lồi** của $\mathcal{R}(P_0, P_1)$, để đạt chính xác cỡ $\alpha = 0.05$, ta bác bỏ khi $T = 5$ và ngẫu nhiên hóa với xác suất $\lambda$ tại $T = 4$ sao cho $0.03125 + \lambda \binom{5}{4}(0.5)^5 = 0.05 \implies \lambda = 0.12$.
> 3. **Tiêu chuẩn kiểm định không chệch:** Để kiểm định có ý nghĩa thực tế, độ mạnh dưới $H_1$ phải không nhỏ hơn xác suất sai lầm loại I dưới $H_0$, tức $1 - \beta(\phi) \ge \alpha(\phi) \iff \beta(\phi) \le 1 - \alpha(\phi)$ (nằm dưới hoặc trên đường chéo nghịch).

# Kiểm định Tỷ lệ Hợp lý Tổng quát (LRT)

> [!def] (Thống kê Kiểm định Tỷ lệ Hợp lý - Likelihood Ratio Test)
> Xét mẫu ngẫu nhiên $X = (X_1, \dots, X_n)$ có hàm hợp lý $L(\theta \mid x) = f_n(x \mid \theta)$ với $\theta \in \Theta$, và bài toán kiểm định tổng quát:
> $$H_0 : \theta \in \Theta_0 \qquad \text{so với} \qquad H_1 : \theta \in \Theta_0^c.$$
> **Thống kê kiểm định tỷ lệ hợp lý** (*likelihood ratio test statistic* - LRT) được định nghĩa bởi:
> $$\lambda(x) = \frac{\sup_{\theta \in \Theta_0} L(\theta \mid x)}{\sup_{\theta \in \Theta} L(\theta \mid x)} = \frac{L(\hat{\theta}_0 \mid x)}{L(\hat{\theta} \mid x)},$$
> trong đó $\hat{\theta} = \arg\max_{\theta \in \Theta} L(\theta \mid x)$ là ước lượng hợp lý cực đại (MLE) trên toàn không gian tham số $\Theta$, và $\hat{\theta}_0 = \arg\max_{\theta \in \Theta_0} L(\theta \mid x)$ là MLE bị ràng buộc trên miền giả thuyết $\Theta_0$.
>
> Một **kiểm định tỷ lệ hợp lý (LRT)** là một kiểm định có miền bác bỏ dạng:
> $$R = \{x \in \mathcal{X} : \lambda(x) \le c\}, \quad \text{với } 0 \le c \le 1.$$

> [!rem] (Bản chất của Thống kê $\lambda(x)$ và Vai trò của Ngưỡng $c$)
> 1. **Miền giá trị:** Vì $\Theta_0 \subseteq \Theta$ và $L(\theta \mid x) \ge 0$, ta luôn có $0 \le \sup_{\theta \in \Theta_0} L(\theta \mid x) \le \sup_{\theta \in \Theta} L(\theta \mid x)$, do đó $\lambda(x) \in [0, 1]$ với mọi mẫu $x$.
> 2. **Trực giác suy diễn:** Thống kê $\lambda(x)$ đo lường tỷ lệ mức độ hợp lý tối đa của dữ liệu dưới ràng buộc giả thuyết $H_0$ so với mức độ hợp lý tối đa không ràng buộc trên toàn mô hình $\Theta$:
>    * Nếu $\lambda(x)$ gần $1$, giá trị tham số giải thích dữ liệu tốt nhất đã nằm trong (hoặc rất gần) $\Theta_0$, nên dữ liệu ủng hộ $H_0$.
>    * Nếu $\lambda(x)$ gần $0$, dữ liệu tương thích kém với mọi mô hình trong $\Theta_0$ so với các tham số ngoài $\Theta_0$, tạo bằng chứng mạnh mẽ để bác bỏ $H_0$.
> 3. **Xác định ngưỡng $c$:** Hằng số $c \in [0, 1]$ điều khiển sự đánh đổi giữa hai sai lầm ($c$ càng nhỏ thì sai lầm loại I càng nhỏ, $c$ càng lớn thì độ mạnh càng tăng). Để thu được kiểm định có cỡ $\alpha$, ta chọn $c$ sao cho:
>    $$\sup_{\theta \in \Theta_0} \mathbb{P}_\theta\big(\lambda(X) \le c\big) = \sup_{\theta \in \Theta_0} \beta(\theta) = \alpha.$$

> [!thm] (Bản chất Thông tin của LRT)
> Xét hai mô hình giả thuyết $P_0$ và $P_1$ trên cùng giá chung $\mathcal{X}$. Giả sử dữ liệu quan sát $X_1, \dots, X_n$ được sinh độc lập cùng phân phối từ một phân phối thực $Q$ bất kỳ (có thể trùng hoặc không trùng với $P_0, P_1$), thỏa mãn $\mathbb{E}_Q\big[\big|\ln \frac{p_1(X)}{p_0(X)}\big|\big] < \infty$. Xét thống kê log-tỷ-số-hợp-lý trung bình:
> $$\bar{\Lambda}_n(X) = \frac{1}{n} \sum_{i=1}^n \ln \frac{p_1(X_i)}{p_0(X_i)}.$$
> Khi cỡ mẫu $n \to \infty$, thống kê $\bar{\Lambda}_n(X)$ hội tụ hầu chắc chắn về hiệu của hai phân kỳ Kullback–Leibler:
> $$\bar{\Lambda}_n(X) \xrightarrow{\text{a.s.}} D_{\mathrm{KL}}(Q \parallel P_0) - D_{\mathrm{KL}}(Q \parallel P_1).$$

> [!prf]
> Đặt $L_i = \ln \frac{p_1(X_i)}{p_0(X_i)}$ với $i = 1, \dots, n$. Do $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} Q$, các biến ngẫu nhiên $L_1, \dots, L_n$ cũng độc lập cùng phân phối và khả tích theo $Q$. Áp dụng Luật số lớn Mạnh của Kolmogorov:
> $$\bar{\Lambda}_n(X) = \frac{1}{n}\sum_{i=1}^n L_i \xrightarrow{\text{a.s.}} \mathbb{E}_Q[L_1] = \mathbb{E}_Q\left[\ln \frac{p_1(X)}{p_0(X)}\right].$$
> Nhân và chia mật độ thực $q(X)$ vào bên trong biểu thức logarit (trên giá của $Q$ nơi $q(X) > 0$):
> $$\mathbb{E}_Q\left[\ln \frac{p_1(X)}{p_0(X)}\right] = \mathbb{E}_Q\left[\ln \left( \frac{q(X)}{p_0(X)} \cdot \frac{p_1(X)}{q(X)} \right)\right] = \mathbb{E}_Q\left[\ln \frac{q(X)}{p_0(X)}\right] - \mathbb{E}_Q\left[\ln \frac{q(X)}{p_1(X)}\right].$$
> Theo định nghĩa **Phân kỳ Kullback-Leibler**, hai số hạng vế phải lần lượt là $D_{\mathrm{KL}}(Q \parallel P_0)$ và $D_{\mathrm{KL}}(Q \parallel P_1)$. Suy ra:
> $$\bar{\Lambda}_n(X) \xrightarrow{\text{a.s.}} D_{\mathrm{KL}}(Q \parallel P_0) - D_{\mathrm{KL}}(Q \parallel P_1).$$

> [!obs] (Tính Đối ngẫu giữa MLE và LRT qua Phân kỳ Kullback–Leibler)
> Định lý trên hoàn thiện bức tranh đối ngẫu giữa bài toán ước lượng điểm và bài toán kiểm định giả thuyết:
> * **Trong ước lượng điểm:** Theo **Bản chất Thông tin của MLE: Cực tiểu hóa Phân kỳ Kullback-Leibler**, $\hat{\theta}_{\text{MLE}} = \arg\min_{\theta \in \Theta} D_{\mathrm{KL}}(\hat{P}_n \parallel P_\theta)$ là phép chiếu tìm phân phối $P_\theta$ gần phân phối thực nghiệm $\hat{P}_n$ nhất theo thước đo $D_{\mathrm{KL}}$.
> * **Trong kiểm định giả thuyết:** Với quy tắc so sánh log-tỷ-số-hợp-lý với ngưỡng $0$ ($\bar{\Lambda}_n(X) > 0 \iff \text{bác bỏ } H_0$), khi $n$ đủ lớn, điều kiện bác bỏ $H_0$ tiệm cận thành:
>   $$D_{\mathrm{KL}}(Q \parallel P_0) > D_{\mathrm{KL}}(Q \parallel P_1) \iff D_{\mathrm{KL}}(Q \parallel P_1) < D_{\mathrm{KL}}(Q \parallel P_0).$$
>   Như vậy, ngay cả khi cả hai mô hình $P_0$ và $P_1$ đều không khớp hoàn toàn với thực tế $Q$ (*model misspecification*), LRT vẫn vận hành nhất quán như một phép chiếu thông tin: chọn mô hình ($P_0$ hoặc $P_1$) **gần phân phối thực tế $Q$ nhất** theo khoảng cách định hướng Kullback–Leibler.

> [!thm] (Chặn Mũ Sai lầm của LRT qua Phân kỳ Kullback–Leibler)
> Xét bài toán kiểm định nhị phân $H_0 : X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} P_0$ so với $H_1 : X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} P_1$ với thống kê log-tỷ-số-hợp-lý trung bình $\bar{\Lambda}_n(X) = \frac{1}{n} \sum_{i=1}^n \ln \frac{p_1(X_i)}{p_0(X_i)}$.
> 1. **Chặn mũ tổng quát (Bất đẳng thức Chernoff):** Với mọi ngưỡng thực $\tau \in \mathbb{R}$, xác suất sai lầm loại I và sai lầm loại II của kiểm định bác bỏ $H_0$ khi $\bar{\Lambda}_n(X) > \tau$ thỏa mãn:
>    $$\mathbb{P}_{P_0}\big(\bar{\Lambda}_n(X) > \tau\big) \le e^{-n\tau}, \qquad \mathbb{P}_{P_1}\big(\bar{\Lambda}_n(X) \le \tau\big) \le e^{n\tau}.$$
> 2. **Trường hợp biến dưới-Gauss (Sub-Gaussian LLR):** Giả sử biến ngẫu nhiên $L_i = \ln \frac{p_1(X_i)}{p_0(X_i)}$ thỏa mãn điều kiện đuôi dưới-Gauss $\mathbb{P}(|L_i - \mathbb{E}[L_i]| \ge t) \le a e^{-b t^2 / 2}$ với hằng số $a, b > 0$ dưới cả $P_0$ và $P_1$. Khi đó, với quy tắc kiểm định đối xứng $\bar{\Lambda}_n(X) > 0$, cả hai xác suất sai lầm đều suy giảm theo hàm mũ theo bình phương phân kỳ KL (với $c = \frac{b}{16a}$):
>    $$\mathbb{P}_{P_0}\big(\bar{\Lambda}_n(X) > 0\big) \le \exp\Big\{ -c \, n \, \big[D_{\mathrm{KL}}(P_0 \parallel P_1)\big]^2 \Big\},$$
>    $$\mathbb{P}_{P_1}\big(\bar{\Lambda}_n(X) \le 0\big) \le \exp\Big\{ -c \, n \, \big[D_{\mathrm{KL}}(P_1 \parallel P_0)\big]^2 \Big\}.$$

> [!prf]
> **1. Chứng minh chặn mũ tổng quát:**
> Áp dụng bất đẳng thức Markov cho biến ngẫu nhiên không âm $\exp\big\{n \bar{\Lambda}_n(X)\big\} = \prod_{i=1}^n \frac{p_1(X_i)}{p_0(X_i)}$ dưới phân phối $P_0$:
> $$\mathbb{P}_{P_0}\big(\bar{\Lambda}_n(X) > \tau\big) = \mathbb{P}_{P_0}\Big( e^{n \bar{\Lambda}_n(X)} > e^{n\tau} \Big) \le e^{-n\tau} \mathbb{E}_{P_0}\left[ \prod_{i=1}^n \frac{p_1(X_i)}{p_0(X_i)} \right].$$
> Do các $X_i$ độc lập cùng phân phối $P_0$:
> $$\mathbb{E}_{P_0}\left[ \prod_{i=1}^n \frac{p_1(X_i)}{p_0(X_i)} \right] = \prod_{i=1}^n \mathbb{E}_{P_0}\left[ \frac{p_1(X_i)}{p_0(X_i)} \right] = \prod_{i=1}^n \int_{\mathcal{X}} \frac{p_1(x)}{p_0(x)} p_0(x) \, dx = \prod_{i=1}^n (1) = 1.$$
> Suy ra $\mathbb{P}_{P_0}(\bar{\Lambda}_n(X) > \tau) \le e^{-n\tau}$. Chứng minh tương tự dưới $P_1$ cho biến $\exp\{-n \bar{\Lambda}_n(X)\} = \prod_{i=1}^n \frac{p_0(X_i)}{p_1(X_i)}$ cho ta $\mathbb{P}_{P_1}(\bar{\Lambda}_n(X) \le \tau) \le e^{n\tau}$.
>
> **2. Chứng minh trường hợp dưới-Gauss:**
> Dưới giả thiết $H_0$ ($X_i \sim P_0$), kỳ vọng của $\bar{\Lambda}_n(X)$ là:
> $$\mathbb{E}_{P_0}[\bar{\Lambda}_n(X)] = \mathbb{E}_{P_0}\left[\ln \frac{p_1(X)}{p_0(X)}\right] = -\mathbb{E}_{P_0}\left[\ln \frac{p_0(X)}{p_1(X)}\right] = -D_{\mathrm{KL}}(P_0 \parallel P_1).$$
> Viết lại biến cố sai lầm loại I dưới dạng độ lệch khỏi kỳ vọng:
> $$\mathbb{P}_{P_0}\big(\bar{\Lambda}_n(X) > 0\big) = \mathbb{P}_{P_0}\Big( \bar{\Lambda}_n(X) - \mathbb{E}_{P_0}[\bar{\Lambda}_n(X)] > D_{\mathrm{KL}}(P_0 \parallel P_1) \Big).$$
> Áp dụng bất đẳng thức tập trung đuôi dưới-Gauss cho trung bình mẫu $\bar{\Lambda}_n(X) = \frac{1}{n}\sum_{i=1}^n L_i$ với độ lệch $\varepsilon = D_{\mathrm{KL}}(P_0 \parallel P_1) > 0$:
> $$\mathbb{P}_{P_0}\big(\bar{\Lambda}_n(X) > 0\big) \le \exp\Big\{ -c \, n \, \big[D_{\mathrm{KL}}(P_0 \parallel P_1)\big]^2 \Big\}.$$
> Hoàn toàn tương tự dưới $H_1$ ($X_i \sim P_1$), ta có $\mathbb{E}_{P_1}[\bar{\Lambda}_n(X)] = D_{\mathrm{KL}}(P_1 \parallel P_0)$, suy ra:
> $$\mathbb{P}_{P_1}\big(\bar{\Lambda}_n(X) \le 0\big) = \mathbb{P}_{P_1}\Big( \mathbb{E}_{P_1}[\bar{\Lambda}_n(X)] - \bar{\Lambda}_n(X) \ge D_{\mathrm{KL}}(P_1 \parallel P_0) \Big) \le \exp\Big\{ -c \, n \, \big[D_{\mathrm{KL}}(P_1 \parallel P_0)\big]^2 \Big\}.$$

> [!exm] (LRT cho Kỳ vọng Phân phối Chuẩn với Phương sai Đã biết)
> Xét mẫu ngẫu nhiên $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} \mathcal{N}(\mu, \sigma^2)$ với $\sigma^2 > 0$ đã biết và $\mu \in \Theta = \mathbb{R}$. Tìm kiểm định tỷ lệ hợp lý cỡ $\alpha$ và hàm độ mạnh cho bài toán:
> $$H_0 : \mu \le \mu_0 \qquad \text{so với} \qquad H_1 : \mu > \mu_0.$$
>
> **Bước 1: Tìm MLE không ràng buộc và MLE ràng buộc**
> Hàm hợp lý của mẫu quan sát $x = (x_1, \dots, x_n)$ là:
> $$L(\mu \mid x) = (2\pi\sigma^2)^{-n/2} \exp\left\{ -\frac{1}{2\sigma^2} \sum_{i=1}^n (x_i - \mu)^2 \right\} = (2\pi\sigma^2)^{-n/2} \exp\left\{ -\frac{1}{2\sigma^2} \sum_{i=1}^n (x_i - \bar{x})^2 - \frac{n(\bar{x} - \mu)^2}{2\sigma^2} \right\}.$$
> * Trên toàn không gian $\Theta = \mathbb{R}$, hàm $L(\mu \mid x)$ đạt cực đại toàn cục tại trung bình mẫu: $\hat{\mu} = \bar{x}$.
> * Trên miền giả thuyết $\Theta_0 = (-\infty, \mu_0]$, do $L(\mu \mid x)$ là hàm đơn đỉnh (tăng ngặt khi $\mu < \bar{x}$ và giảm ngặt khi $\mu > \bar{x}$), cực đại có điều kiện đạt tại:
>   $$\hat{\mu}_0 = \begin{cases} \bar{x} & \text{nếu } \bar{x} \le \mu_0, \\ \mu_0 & \text{nếu } \bar{x} > \mu_0. \end{cases}$$
>
> **Bước 2: Tính thống kê LRT và xác định miền bác bỏ**
> Thay $\hat{\mu}$ và $\hat{\mu}_0$ vào công thức thống kê LRT:
> $$\lambda(x) = \frac{L(\hat{\mu}_0 \mid x)}{L(\hat{\mu} \mid x)} = \begin{cases} 1 & \text{nếu } \bar{x} \le \mu_0, \\ \exp\left\{ -\dfrac{n(\bar{x} - \mu_0)^2}{2\sigma^2} \right\} & \text{nếu } \bar{x} > \mu_0. \end{cases}$$
> Với $0 < c < 1$, bất phương trình $\lambda(x) \le c$ chỉ có thể xảy ra khi $\bar{x} > \mu_0$, và tương đương với:
> $$\exp\left\{ -\frac{n(\bar{x} - \mu_0)^2}{2\sigma^2} \right\} \le c \iff \frac{n(\bar{x} - \mu_0)^2}{2\sigma^2} \ge -\ln c \iff \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \ge \sqrt{-2\ln c} =: k.$$
> Vậy miền bác bỏ của LRT có dạng $R = \left\{x : \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \ge k\right\}$.
>
> **Bước 3: Tìm hàm độ mạnh và xác định ngưỡng $k$ để đạt cỡ $\alpha$**
> Ký hiệu $\Phi(\cdot)$ là hàm phân phối tích lũy của phân phối chuẩn tắc $\mathcal{N}(0, 1)$. Với mọi $\mu \in \mathbb{R}$, chuẩn hóa biến ngẫu nhiên $\bar{X} \sim \mathcal{N}(\mu, \sigma^2/n)$:
> $$\beta(\mu) = \mathbb{P}_\mu\left( \frac{\bar{X} - \mu_0}{\sigma / \sqrt{n}} \ge k \right) = \mathbb{P}_\mu\left( \frac{\bar{X} - \mu}{\sigma / \sqrt{n}} \ge k + \frac{\mu_0 - \mu}{\sigma / \sqrt{n}} \right) = 1 - \Phi\left( k + \frac{\mu_0 - \mu}{\sigma / \sqrt{n}} \right).$$
> Vì $\Phi(\cdot)$ tăng ngặt nên $\beta(\mu)$ là hàm đồng biến ngặt theo $\mu$. Do đó, supremum trên $\Theta_0 = (-\infty, \mu_0]$ đạt tại $\mu = \mu_0$:
> $$\sup_{\mu \le \mu_0} \beta(\mu) = \beta(\mu_0) = 1 - \Phi(k) = \alpha \implies k = z_\alpha = \Phi^{-1}(1 - \alpha).$$
> Kết luận: Miền bác bỏ của LRT cỡ $\alpha$ là $R = \left\{x : \dfrac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \ge z_\alpha\right\}$.

> [!exm] (LRT cho Tham số Phân phối Bernoulli)
> Tung một đồng xu $n = 5$ lần độc lập với xác suất xuất hiện mặt ngửa là $p \in (0, 1)$, gọi $X_1, \dots, X_5 \overset{\text{i.i.d.}}{\sim} \text{Bernoulli}(p)$. Xét bài toán kiểm định:
> $$H_0 : p \le 0.5 \qquad \text{so với} \qquad H_1 : p > 0.5.$$
> Đặt $y = \sum_{i=1}^5 x_i$. Hàm hợp lý là $L(p \mid x) = p^y (1 - p)^{5 - y}$, đạt cực đại không ràng buộc tại $\hat{p} = \frac{y}{5}$.
> * Trên $\Theta_0 = (0, 0.5]$, do $\ln L(p \mid x)$ lõm ngặt theo $p$, cực đại ràng buộc là $\hat{p}_0 = \min\left\{\frac{y}{5}, 0.5\right\}$.
> * Thống kê tỷ lệ hợp lý là:
>   $$\lambda(x) = \begin{cases} 1 & \text{nếu } y \le 2.5 \text{ (tức } y \in \{0, 1, 2\}\text{)}, \\ \dfrac{(0.5)^5}{(y/5)^y (1 - y/5)^{5 - y}} & \text{nếu } y > 2.5 \text{ (tức } y \in \{3, 4, 5\}\text{)}. \end{cases}$$
>   Xét hàm $g(y) = (y/5)^y (1 - y/5)^{5-y}$ với $y \in \{3, 4, 5\}$:
>   * Tại $y = 3$: $g(3) = (0.6)^3(0.4)^2 = 0.03456 \implies \lambda = \frac{0.03125}{0.03456} \approx 0.9042$.
>   * Tại $y = 4$: $g(4) = (0.8)^4(0.2)^1 = 0.08192 \implies \lambda = \frac{0.03125}{0.08192} \approx 0.3815$.
>   * Tại $y = 5$: $g(5) = 1^5 \cdot 0^0 = 1 \implies \lambda = 0.03125$.
>
>   Do $\lambda(x)$ giảm ngặt theo $y = \sum_{i=1}^5 x_i$ trên $\{3, 4, 5\}$, điều kiện $\lambda(x) \le c$ (với $c < 1$) tương đương với miền bác bỏ dạng $\left\{x : \sum_{i=1}^5 x_i \ge K\right\}$.
> * Để kiểm định có mức $\alpha = 0.05$: vì $T = \sum_{i=1}^5 X_i \sim \text{Binomial}(5, p)$, xác suất sai lầm loại I lớn nhất đạt tại $p = 0.5$:
>   * Với $K = 4$: $\mathbb{P}_{0.5}(T \ge 4) = \binom{5}{4}(0.5)^5 + (0.5)^5 = \frac{6}{32} = 0.1875 > 0.05$ (loại).
>   * Với $K = 5$: $\mathbb{P}_{0.5}(T \ge 5) = (0.5)^5 = \frac{1}{32} = 0.03125 \le 0.05$ (thỏa).
>
>   Vậy số nguyên $K$ bé nhất để thu được kiểm định tất định có mức $0.05$ là $K = 5$.

> [!exm] (LRT cho Tham số Dịch chuyển của Phân phối Mũ)
> Xét mẫu ngẫu nhiên $X_1, \dots, X_n \overset{\text{i.i.d.}}{\sim} f(x \mid \theta) = e^{-(x - \theta)} \mathbb{I}_{[\theta, \infty)}(x)$ với $\theta \in \mathbb{R}$. Tìm kiểm định tỷ lệ hợp lý cỡ $\alpha = 0.05$ cho bài toán:
> $$H_0 : \theta \le 0 \qquad \text{so với} \qquad H_1 : \theta > 0.$$
>
> **(a) Xác định dạng miền bác bỏ của LRT:**
> Hàm hợp lý của mẫu $x = (x_1, \dots, x_n)$ là:
> $$L(\theta \mid x) = \prod_{i=1}^n e^{-(x_i - \theta)} \mathbb{I}_{[\theta, \infty)}(x_i) = \exp\left\{ n\theta - \sum_{i=1}^n x_i \right\} \mathbb{I}_{(-\infty, x_{(1)}]}(\theta),$$
> trong đó $x_{(1)} = \min_{1 \le i \le n} x_i$. Vì $e^{n\theta}$ đồng biến ngặt theo $\theta$, hàm hợp lý đạt cực đại tại biên phải lớn nhất của miền chỉ thị:
> * Trên $\Theta = \mathbb{R}$: $\hat{\theta} = x_{(1)}$.
> * Trên $\Theta_0 = (-\infty, 0]$: $\hat{\theta}_0 = \min\{x_{(1)}, 0\}$.
>
> Suy ra thống kê tỷ lệ hợp lý là:
> $$\lambda(x) = \frac{L(\hat{\theta}_0 \mid x)}{L(\hat{\theta} \mid x)} = \begin{cases} 1 & \text{nếu } x_{(1)} \le 0, \\ \exp\{-n x_{(1)}\} & \text{nếu } x_{(1)} > 0. \end{cases}$$
> Với $0 < c < 1$, bất phương trình $\lambda(x) \le c$ tương đương với $x_{(1)} > 0$ và $e^{-n x_{(1)}} \le c \iff x_{(1)} \ge -\frac{\ln c}{n} =: C > 0$. Vậy miền bác bỏ có dạng $R = \{x : x_{(1)} \ge C\}$.
>
> **(b) Xác định hàm độ mạnh:**
> Với mọi $\theta \in \mathbb{R}$ và $C > 0$:
> * Nếu $\theta \ge C$: vì mỗi $X_i \ge \theta \ge C$ hầu chắc chắn, nên $\mathbb{P}_\theta(X_{(1)} \ge C) = 1$.
> * Nếu $\theta < C$:
>   $$\beta(\theta) = \mathbb{P}_\theta(X_{(1)} \ge C) = \prod_{i=1}^n \mathbb{P}_\theta(X_i \ge C) = \left( \int_C^\infty e^{-(x - \theta)} \, dx \right)^n = e^{-n(C - \theta)}.$$
> Tóm lại:
> $$\beta(\theta) = \begin{cases} e^{-n(C - \theta)} & \text{nếu } \theta < C, \\ 1 & \text{nếu } \theta \ge C. \end{cases}$$
>
> **(c) Tìm hằng số $C$ để kiểm định có cỡ $\alpha = 0.05$:**
> Vì $\beta(\theta)$ không giảm theo $\theta$ và $C > 0$, supremum trên $\Theta_0 = (-\infty, 0]$ đạt tại $\theta = 0$:
> $$\sup_{\theta \le 0} \beta(\theta) = \beta(0) = e^{-nC} = 0.05 \implies C = -\frac{\ln(0.05)}{n} = \frac{\ln 20}{n}.$$

# Tính Bất biến của LRT qua Thống kê Đủ

> [!thm] (Tính Bất biến của Kiểm định Tỷ lệ Hợp lý qua Thống kê Đủ)
> Xét mẫu ngẫu nhiên $X$ có hàm mật độ (hoặc hàm khối xác suất) đồng thời $f_n(x \mid \theta)$ với $\theta \in \Theta$, và bài toán kiểm định $H_0 : \theta \in \Theta_0$ so với $H_1 : \theta \in \Theta_0^c$.
>
> Giả sử $T(X)$ là một **thống kê đủ** cho tham số $\theta$, có hàm mật độ (hoặc hàm khối xác suất) cảm sinh là $g(t \mid \theta)$. Ký hiệu $\lambda(x)$ là thống kê LRT tính trực tiếp trên mẫu $X$, và $\lambda^*(t)$ là thống kê LRT tính trên phân phối của thống kê $T$:
> $$\lambda(x) = \frac{\sup_{\theta \in \Theta_0} f_n(x \mid \theta)}{\sup_{\theta \in \Theta} f_n(x \mid \theta)}, \qquad \lambda^*(t) = \frac{\sup_{\theta \in \Theta_0} g(t \mid \theta)}{\sup_{\theta \in \Theta} g(t \mid \theta)}.$$
> Khi đó, hai thống kê kiểm định hoàn toàn trùng nhau tại mọi điểm mẫu $x$ có $h(x) > 0$:
> $$\lambda^*\big(T(x)\big) = \lambda(x).$$

> [!prf]
> Vì $T(X)$ là một thống kê đủ cho $\theta$, áp dụng **Định lý Tách Neyman–Fisher**, tồn tại hai hàm không âm $\psi_\theta$ và $h$ sao cho với mọi $x \in \mathcal{X}$ và mọi $\theta \in \Theta$:
> $$f_n(x \mid \theta) = \psi_\theta\big(T(x)\big) \cdot h(x),$$
> trong đó $h(x)$ không phụ thuộc vào $\theta$.
>
> Mặt khác, theo phần chứng minh chiều thuận của **Định lý Tách Neyman–Fisher** (trong trường hợp rời rạc, và tương tự bằng tích phân trên thớ $A_t = \{y : T(y) = t\}$ trong trường hợp liên tục), hàm khối xác suất (hoặc mật độ) của thống kê $T$ tại điểm $t = T(x)$ có dạng:
> $$g\big(T(x) \mid \theta\big) = \psi_\theta\big(T(x)\big) \cdot H\big(T(x)\big),$$
> trong đó $H(t) = \sum_{y \in A_t} h(y) > 0$ (hoặc $\int_{A_t} h(y) \, d\nu(y)$) là đại lượng chỉ phụ thuộc vào $t = T(x)$ và hoàn toàn độc lập với $\theta$.
>
> Thay hai biểu diễn trên vào định nghĩa của $\lambda(x)$ và $\lambda^*(T(x))$:
> $$\lambda(x) = \frac{\sup_{\theta \in \Theta_0} \big[\psi_\theta(T(x)) h(x)\big]}{\sup_{\theta \in \Theta} \big[\psi_\theta(T(x)) h(x)\big]} = \frac{h(x) \sup_{\theta \in \Theta_0} \psi_\theta(T(x))}{h(x) \sup_{\theta \in \Theta} \psi_\theta(T(x))} = \frac{\sup_{\theta \in \Theta_0} \psi_\theta(T(x))}{\sup_{\theta \in \Theta} \psi_\theta(T(x))},$$
> vì $h(x) > 0$ độc lập với $\theta$ nên được đưa ra ngoài dấu supremum và triệt tiêu. Tương tự, đối với thống kê $T$:
> $$\lambda^*\big(T(x)\big) = \frac{\sup_{\theta \in \Theta_0} \big[\psi_\theta(T(x)) H(T(x))\big]}{\sup_{\theta \in \Theta} \big[\psi_\theta(T(x)) H(T(x))\big]} = \frac{H(T(x)) \sup_{\theta \in \Theta_0} \psi_\theta(T(x))}{H(T(x)) \sup_{\theta \in \Theta} \psi_\theta(T(x))} = \frac{\sup_{\theta \in \Theta_0} \psi_\theta(T(x))}{\sup_{\theta \in \Theta} \psi_\theta(T(x))}.$$
> Cân bằng hai đẳng thức, ta thu được $\lambda^*(T(x)) = \lambda(x)$.

> [!obs] (Hệ quả Thực hành và Sự Nhất quán với Nguyên tắc Hợp lý)
> Định lý trên khẳng định rằng thủ tục LRT tự động tuân thủ **Nguyên tắc đủ** và **Nguyên tắc hợp lý**:
> 1. **Giản lược tính toán:** Thay vì cực đại hóa hàm hợp lý $n$ chiều phức tạp $f_n(x \mid \theta)$, ta có thể rút gọn dữ liệu về thống kê đủ $T(X)$ trước (thường có số chiều nhỏ và phân phối chuẩn tắc đã biết như $\mathcal{N}$, $\chi^2$, $\text{Binomial}$, $\text{Gamma}$), sau đó thiết lập LRT trực tiếp trên mật độ $g(t \mid \theta)$ của $T$.
> 2. **Tối ưu hóa không mất thông tin:** Kết hợp với **Nguyên lý Rao–Blackwell trong Kiểm định Giả thuyết**, LRT xây dựng từ thống kê đủ $T(X)$ cho ra đúng miền bác bỏ, đúng hàm độ mạnh và đúng cỡ kiểm định như LRT xây dựng từ toàn bộ mẫu gốc $X$.