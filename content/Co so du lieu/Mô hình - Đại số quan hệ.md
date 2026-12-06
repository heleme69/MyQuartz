
# Mô hình dữ liệu quan hệ

Ở mức trừu tượng logic (tách biệt hoàn toàn với cấu trúc lưu trữ ở mức vật lý và tầng hiển thị view ở mức ngoài), một cơ sở dữ liệu được mô hình hóa bằng các đối tượng toán học rời rạc. Gọi $dom$ (**miền giá trị**) là một tập hợp vô hạn các giá trị khả dĩ có thể xuất hiện trong cơ sở dữ liệu, và cố định một tập hợp vô hạn đếm được $\mathcal{A}$ các **tên thuộc tính**. Để tập trung vào cấu trúc đại số cốt lõi, ta bỏ qua sự phân biệt kiểu dữ liệu giữa các cột và giả thiết mọi thuộc tính đều nhận giá trị trong cùng một miền $dom$.

> [!def] Lược đồ quan hệ và thể hiện cơ sở dữ liệu
> * Một **lược đồ quan hệ** (relation schema) $R[U]$ gồm một tên quan hệ $R$ và một tập hợp hữu hạn $U \subset \mathcal{A}$ các thuộc tính. Lực lượng $|U|$ được gọi là **bậc** (arity) của lược đồ $R[U]$.
> * Một **bảng** (table) hay **thể hiện quan hệ** (relation instance) ứng với lược đồ $R[U]$ là một tập hợp hữu hạn các ánh xạ từ $U$ vào $dom$, tức là một phần tử thuộc tập các tập con hữu hạn $\mathcal{P}_{\text{fin}}(dom^U)$.
> * Một **thể hiện cơ sở dữ liệu** (database instance) $I$ là một tập hợp hữu hạn các bảng ứng với một họ hữu hạn các lược đồ quan hệ. Bảng ứng với lược đồ $R[U]$ trong thể hiện $I$ được ký hiệu là $R^I$.

> [!obs] Cấu trúc ánh xạ của bộ giá trị và góc nhìn định danh
> Trong **Lược đồ quan hệ và thể hiện cơ sở dữ liệu**, mỗi hàng (bộ giá trị) của bảng $R^I$ là một phần tử $f \in dom^U$, gán cho mỗi thuộc tính $a \in U$ một giá trị $f(a) \in dom$. Khi $U = \emptyset$, không gian hàm $dom^\emptyset$ gồm đúng một phần tử duy nhất là ánh xạ rỗng $\emptyset \to dom$, do đó chỉ có hai bảng khả dĩ trên lược đồ rỗng là bảng rỗng $\emptyset$ và bảng đơn vị $\{\emptyset\}$. Vì $R^I$ là một tập hợp nên thứ tự giữa các hàng và số lần lặp lại của cùng một hàng không tồn tại trong mô hình. Cách tiếp cận dùng ánh xạ trên tập thuộc tính $U$ được gọi là **góc nhìn định danh** (named perspective).

> [!def] Quan hệ và cấu trúc quan hệ vô danh
> Giả sử các thuộc tính trong tập hữu hạn $U$ với $|U| = n$ được trang bị một thứ tự tuyến tính cố định.
> * Một **bảng** ứng với lược đồ $R[U]$ là một tập con hữu hạn của tích Descartes $dom^n$, tức là một quan hệ $n$-ngôi hữu hạn trên $dom$.
> * Một **thể hiện cơ sở dữ liệu** $I$ là một tập hợp hữu hạn các quan hệ hữu hạn trên $dom$, còn được gọi là một **cấu trúc quan hệ** (relational structure).

Cách tiếp cận trong **Quan hệ và cấu trúc quan hệ vô danh** được gọi là **góc nhìn vô danh** (unnamed perspective) vì các vị trí trong mỗi bộ giá trị được xác định bằng chỉ số nguyên từ $1$ đến $n$ thay vì tên thuộc tính.

> [!prp] Đẳng cấu giữa góc nhìn định danh và góc nhìn vô danh
> Cho $U \subset \mathcal{A}$ là một tập thuộc tính hữu hạn với $|U| = n$. Mỗi cách cố định thứ tự tuyến tính trên $U$ tương ứng với một song ánh $\iota: \{1, \dots, n\} \to U$ và cảm sinh một song ánh **pullback**
> $$\iota^*: dom^U \to dom^n, \qquad \iota^*(f) = \big(f(\iota(1)), \dots, f(\iota(n))\big).$$
> Ánh xạ $\Phi_\iota: \mathcal{P}_{\text{fin}}(dom^U) \to \mathcal{P}_{\text{fin}}(dom^n)$ xác định bởi $\Phi_\iota(R^I) = \{ \iota^*(f) \mid f \in R^I \}$ là một đẳng cấu giữa hai cấu trúc tập hợp có thứ tự bao hàm, bảo toàn lực lượng hữu hạn và toàn bộ các phép toán hợp, giao, hiệu.

> [!prf]
> Vì $\iota: \{1, \dots, n\} \to U$ là song ánh nên tồn tại ánh xạ ngược $\iota^{-1}: U \to \{1, \dots, n\}$. Với mỗi bộ giá trị $t = (t_1, \dots, t_n) \in dom^n$, ánh xạ $f_t: U \to dom$ xác định bởi $f_t(a) = t_{\iota^{-1}(a)}$ với mọi $a \in U$ thỏa mãn
> $$\iota^*(f_t) = \big(f_t(\iota(1)), \dots, f_t(\iota(n))\big) = (t_1, \dots, t_n) = t.$$
> Hơn nữa, nếu $\iota^*(f) = \iota^*(f')$ thì $f(\iota(k)) = f'(\iota(k))$ với mọi $1 \le k \le n$; do $\iota$ toàn ánh nên $f(a) = f'(a)$ với mọi $a \in U$, tức là $f = f'$. Vậy $\iota^*$ là một song ánh giữa $dom^U$ và $dom^n$.
>
> Song ánh $\iota^*$ cảm sinh một song ánh trên toàn bộ tập lũy thừa $\mathcal{P}(dom^U) \to \mathcal{P}(dom^n)$ cho bởi $X \mapsto \iota^*(X) = \{ \iota^*(f) \mid f \in X \}$, với ánh xạ ngược là $Y \mapsto (\iota^*)^{-1}(Y)$. Vì song ánh bảo toàn lực lượng nên $X$ hữu hạn khi và chỉ khi $\iota^*(X)$ hữu hạn; do đó thu hẹp $\Phi_\iota$ lên $\mathcal{P}_{\text{fin}}(dom^U)$ là một song ánh lên $\mathcal{P}_{\text{fin}}(dom^n)$. Cuối cùng, với mọi $R^I, S^I \in \mathcal{P}_{\text{fin}}(dom^U)$, tính song ánh của $\iota^*$ đảm bảo
> $$\Phi_\iota(R^I \cup S^I) = \Phi_\iota(R^I) \cup \Phi_\iota(S^I), \qquad \Phi_\iota(R^I \cap S^I) = \Phi_\iota(R^I) \cap \Phi_\iota(S^I), \qquad \Phi_\iota(R^I \setminus S^I) = \Phi_\iota(R^I) \setminus \Phi_\iota(S^I),$$
> chứng tỏ hai mô hình trong **Lược đồ quan hệ và thể hiện cơ sở dữ liệu** và **Quan hệ và cấu trúc quan hệ vô danh** là đẳng cấu.

> [!def] Phép minh họa hữu hạn trong logic vị từ bậc nhất
> Xét một từ vựng của logic vị từ bậc nhất chỉ gồm các ký hiệu vị từ với bậc cố định và không chứa ký hiệu hàm. Một **phép minh họa** (interpretation) $\mathcal{I}$ là một cặp $(\Delta^{\mathcal{I}}, \cdot^{\mathcal{I}})$, trong đó $\Delta^{\mathcal{I}}$ là miền minh họa khác rỗng và $\cdot^{\mathcal{I}}$ gán cho mỗi ký hiệu vị từ $n$-ngôi $p$ một quan hệ $n$-ngôi $p^{\mathcal{I}} \subseteq (\Delta^{\mathcal{I}})^n$.
>
> Khi chọn $\Delta^{\mathcal{I}} = dom$, đồng nhất mỗi tên quan hệ $R$ bậc $n$ với một ký hiệu vị từ $n$-ngôi, và áp đặt điều kiện $p^{\mathcal{I}}$ là tập hữu hạn với mọi vị từ $p$, thì mỗi **phép minh họa hữu hạn của logic vị từ bậc nhất** trùng khớp hoàn toàn với một thể hiện cơ sở dữ liệu trong **Quan hệ và cấu trúc quan hệ vô danh**.

> [!def] Cơ sở dữ liệu dưới dạng tập sự kiện nguyên tử
> Một **sự kiện** (fact) hay **nguyên tử nền** (ground atom) là một biểu thức dạng $p(t_1, \dots, t_n)$, trong đó $p$ là một ký hiệu vị từ $n$-ngôi và $t_1, \dots, t_n \in dom$ là các ký hiệu hằng. Một thể hiện cơ sở dữ liệu có thể được biểu diễn dưới dạng một tập hợp hữu hạn các sự kiện $\mathcal{F}$. Dưới góc nhìn lý thuyết mô hình, phép minh họa hữu hạn $\mathcal{I}_{\mathcal{F}}$ xác định bởi
> $$p^{\mathcal{I}_{\mathcal{F}}} = \{ (t_1, \dots, t_n) \in dom^n \mid p(t_1, \dots, t_n) \in \mathcal{F} \}$$
> chính là **mô hình Herbrand cực tiểu** (least Herbrand model) của tập mệnh đề đơn vị $\mathcal{F}$ trong **Phép minh họa hữu hạn trong logic vị từ bậc nhất**.

> [!def] Đồ thị có hướng có nhãn và siêu đồ thị hữu hạn
> Một **siêu đồ thị** (hypergraph) là một bộ ba $(V, E, \rho)$, trong đó:
> * $V$ là tập hợp các đỉnh;
> * $E$ là tập hợp các nhãn siêu cạnh;
> * $\rho$ ánh xạ mỗi nhãn $e \in E$ tới một quan hệ $n$-ngôi $\rho(e) \subseteq V^n$ (với $n$ là bậc của nhãn $e$).
>
> Mỗi thể hiện cơ sở dữ liệu là một siêu đồ thị hữu hạn (theo nghĩa $\rho(e)$ hữu hạn với mọi $e \in E$ và $E$ hữu hạn) với tập đỉnh $V = dom$ và $E$ là tập các tên quan hệ. Trong trường hợp đặc biệt mọi lược đồ đều có bậc $2$, mỗi siêu cạnh là một cặp có thứ tự $(u, v) \in dom^2$, do đó thể hiện cơ sở dữ liệu trở thành một **đồ thị có hướng có nhãn cạnh** (edge-labeled directed graph).

> [!rem] Tính tương đương giữa các biểu diễn của mô hình quan hệ
> Năm cấu trúc toán học đã nêu: họ các bảng trên không gian hàm $dom^U$, cấu trúc quan hệ vô danh trên $dom^n$, phép minh họa hữu hạn của logic vị từ bậc nhất, tập hữu hạn các nguyên tử nền, và siêu đồ thị hữu hạn, là các cách biểu diễn tương đương của cùng một thể hiện dữ liệu. Giả thiết **tính hữu hạn** của tập dữ liệu là điều kiện ràng buộc chung cho toàn bộ các biểu diễn này.

# Đại số quan hệ

> [!rem] Cấu trúc đại số đa kiểu của đại số quan hệ
> Xét dưới góc nhìn đại số trừu tượng, **đại số quan hệ** (relational algebra) là một **đại số đa kiểu** (many-sorted algebra) hay **đại số bộ phận** (partial algebra). Tập nền được phân hoạch thành các lớp $\mathcal{P}_{\text{fin}}(dom^U)$ được đánh chỉ số bởi các tập thuộc tính hữu hạn $U \subset \mathcal{A}$ (mỗi tập $U$ đóng vai trò một kiểu). Các phép toán là các ánh xạ một ngôi hoặc hai ngôi nhận đầu vào là các bảng hữu hạn và trả về một bảng hữu hạn mỗi khi điều kiện tương thích về lược đồ được thỏa mãn. Nhờ tính đóng trên họ các tập $\mathcal{P}_{\text{fin}}(dom^U)$, các phép toán có thể được hợp thành tùy ý để xây dựng các truy vấn (query) phức tạp.

> [!def] Phép chọn
> Cho bảng $R^I \in \mathcal{P}_{\text{fin}}(dom^U)$ ứng với lược đồ $R[U]$ và một thuộc tính $n \in U$. **Phép chọn** (selection) ký hiệu là $\sigma_{n=m}$ là một toán tử một ngôi trên $\mathcal{P}_{\text{fin}}(dom^U)$ được định nghĩa trong hai trường hợp:
> * Nếu $m \in dom$ là một hằng giá trị:
>   $$\sigma_{n=m}(R^I) = \{ f \in R^I \mid f(n) = m \}.$$
> * Nếu $m \in U$ là một tên thuộc tính thuộc $U$:
>   $$\sigma_{n=m}(R^I) = \{ f \in R^I \mid f(n) = f(m) \}.$$
>
> Phép chọn chỉ xác định khi các tên thuộc tính xuất hiện trong điều kiện đều thuộc $U$, và kết quả luôn là một bảng con của $R^I$ trên cùng lược đồ $R[U]$.

> [!prp] Cấu trúc nửa dàn của họ các phép chọn
> Cố định một tập thuộc tính hữu hạn $U$. Ký hiệu $P, Q$ là các điều kiện chọn hợp lệ trên $U$. Với mọi bảng $R^I \in \mathcal{P}_{\text{fin}}(dom^U)$, các phép chọn thỏa mãn:
> 1. Tính lũy đẳng: $\sigma_P(\sigma_P(R^I)) = \sigma_P(R^I)$.
> 2. Tính giao hoán: $\sigma_P(\sigma_Q(R^I)) = \sigma_Q(\sigma_P(R^I))$.
>
> Do đó, dưới phép hợp thành ánh xạ, tập các toán tử chọn trên $\mathcal{P}_{\text{fin}}(dom^U)$ sinh ra một vị nhóm giao hoán lũy đẳng (tức là một nửa dàn).

> [!prf]
> Gọi $\varphi_P: dom^U \to \{\text{đúng}, \text{sai}\}$ là vị từ đặc trưng ứng với điều kiện $P$ (chẳng hạn $\varphi_{n=m}(f)$ đúng khi $f(n) = m$ hoặc $f(n) = f(m)$). Theo **Phép chọn**, ta có $\sigma_P(R^I) = \{ f \in R^I \mid \varphi_P(f) \}$.
> 1. Áp dụng phép chọn hai lần liên tiếp cho điều kiện $P$:
>    $$\sigma_P(\sigma_P(R^I)) = \{ f \in \sigma_P(R^I) \mid \varphi_P(f) \} = \{ f \in R^I \mid \varphi_P(f) \text{ và } \varphi_P(f) \} = \{ f \in R^I \mid \varphi_P(f) \} = \sigma_P(R^I).$$
> 2. Áp dụng lần lượt hai điều kiện $P$ và $Q$:
>    $$\sigma_P(\sigma_Q(R^I)) = \{ f \in R^I \mid \varphi_Q(f) \text{ và } \varphi_P(f) \} = \{ f \in R^I \mid \varphi_P(f) \text{ và } \varphi_Q(f) \} = \sigma_Q(\sigma_P(R^I)),$$
>    nhờ tính giao hoán của phép hội logic. Vì mọi phần tử sinh đều giao hoán và lũy đẳng, vị nhóm các tự đồng cấu sinh bởi chúng trên $\mathcal{P}_{\text{fin}}(dom^U)$ là giao hoán và lũy đẳng.

> [!def] Phép chiếu
> Cho bảng $R^I \in \mathcal{P}_{\text{fin}}(dom^U)$ ứng với lược đồ $R[U]$ và một tập con thuộc tính $X = \{a_1, \dots, a_k\} \subseteq U$. **Phép chiếu** (projection) ký hiệu là $\pi_{a_1, \dots, a_k}$ (hay $\pi_X$) là ánh xạ $\mathcal{P}_{\text{fin}}(dom^U) \to \mathcal{P}_{\text{fin}}(dom^X)$ xác định bởi
> $$\pi_X(R^I) = \{ f|_X \mid f \in R^I \},$$
> trong đó $f|_X: X \to dom$ là ánh xạ thu hẹp (restriction) của $f$ lên miền $X$, tức là $f|_X(a) = f(a)$ với mọi $a \in X$. Khi $X = \emptyset$ và $R^I \ne \emptyset$, $\pi_\emptyset(R^I) = \{\emptyset\}$; còn $\pi_\emptyset(\emptyset) = \emptyset$.

> [!prp] Tính hợp thành và tính phân phối của phép chiếu
> Cho $R^I, S^I \in \mathcal{P}_{\text{fin}}(dom^U)$ và các tập thuộc tính $Y \subseteq X \subseteq U$. Khi đó:
> 1. Hợp thành các phép chiếu lồng nhau: $\pi_Y(\pi_X(R^I)) = \pi_Y(R^I)$.
> 2. Phân phối qua phép hợp: $\pi_X(R^I \cup S^I) = \pi_X(R^I) \cup \pi_X(S^I)$.
> 3. Quan hệ bao hàm với phép giao: $\pi_X(R^I \cap S^I) \subseteq \pi_X(R^I) \cap \pi_X(S^I)$ (đẳng thức nói chung không xảy ra).

> [!prf]
> 1. Với mọi ánh xạ $f: U \to dom$ và $Y \subseteq X \subseteq U$, thu hẹp của $f|_X$ lên $Y$ thỏa mãn $(f|_X)|_Y(a) = f|_X(a) = f(a) = f|_Y(a)$ với mọi $a \in Y$, nên $(f|_X)|_Y = f|_Y$. Theo **Phép chiếu**, ta có
>    $$\pi_Y(\pi_X(R^I)) = \{ (f|_X)|_Y \mid f \in R^I \} = \{ f|_Y \mid f \in R^I \} = \pi_Y(R^I).$$
> 2. Với mọi ánh xạ $g \in dom^X$, $g \in \pi_X(R^I \cup S^I)$ khi và chỉ khi tồn tại $f \in R^I \cup S^I$ sao cho $f|_X = g$. Điều này tương đương với việc tồn tại $f \in R^I$ thỏa mãn $f|_X = g$ hoặc tồn tại $f \in S^I$ thỏa mãn $f|_X = g$, tức là $g \in \pi_X(R^I) \cup \pi_X(S^I)$.
> 3. Nếu $g \in \pi_X(R^I \cap S^I)$ thì tồn tại $f \in R^I \cap S^I$ sao cho $f|_X = g$. Vì $f \in R^I$ nên $g \in \pi_X(R^I)$, và vì $f \in S^I$ nên $g \in \pi_X(S^I)$, suy ra $g \in \pi_X(R^I) \cap \pi_X(S^I)$. Chiều ngược lại không đúng vì khi $X \subsetneq U$ và $dom$ có ít nhất hai phần tử $c_1 \ne c_2$, tồn tại hai ánh xạ $f_1, f_2 \in dom^U$ trùng nhau trên $X$ nhưng khác nhau tại một thuộc tính $b \in U \setminus X$ ($f_1(b) = c_1, f_2(b) = c_2$). Khi đó với $R^I = \{f_1\}$ và $S^I = \{f_2\}$, ta có $\pi_X(R^I \cap S^I) = \pi_X(\emptyset) = \emptyset$, trong khi $\pi_X(R^I) \cap \pi_X(S^I) = \{f_1|_X\} \ne \emptyset$.

> [!def] Phép kết nối tự nhiên
> Cho hai bảng $R^I \in \mathcal{P}_{\text{fin}}(dom^U)$ ứng với lược đồ $R[U]$ và $S^I \in \mathcal{P}_{\text{fin}}(dom^V)$ ứng với lược đồ $S[V]$. **Phép kết nối tự nhiên** (natural join) là toán tử hai ngôi $\bowtie: \mathcal{P}_{\text{fin}}(dom^U) \times \mathcal{P}_{\text{fin}}(dom^V) \to \mathcal{P}_{\text{fin}}(dom^{U \cup V})$ xác định bởi
> $$R^I \bowtie S^I = \{ f: U \cup V \to dom \mid f|_U \in R^I \text{ và } f|_V \in S^I \}.$$

> [!obs] Bản chất tích thớ của phép kết nối tự nhiên
> Đặt $W = U \cap V$. Hai phép chiếu $\pi_W: R^I \to dom^W$ và $\pi_W: S^I \to dom^W$ chiếu hai bảng $R^I$ và $S^I$ xuống cùng tập cơ sở $dom^W$. Theo nguyên lý dán ánh xạ trên phủ hữu hạn $\{U, V\}$ của $U \cup V$, một cặp ánh xạ $(f_1, f_2) \in R^I \times S^I$ xác định một ánh xạ duy nhất $f: U \cup V \to dom$ sao cho $f|_U = f_1$ và $f|_V = f_2$ khi và chỉ khi chúng trùng nhau trên phần giao: $f_1|_W = f_2|_W$. Do đó, phép kết nối tự nhiên trong **Phép kết nối tự nhiên** đẳng cấu chính tắc với **tích thớ** (fiber product / pullback) trong phạm trù các tập hợp hữu hạn:
> $$R^I \bowtie S^I \cong R^I \times_{dom^{U \cap V}} S^I = \{ (f_1, f_2) \in R^I \times S^I \mid f_1|_{U \cap V} = f_2|_{U \cap V} \}.$$
> Đặc biệt, $|R^I \bowtie S^I| \le |R^I| \cdot |S^I|$, nên tập kết quả luôn hữu hạn. Hai trường hợp biên minh họa trực tiếp cấu trúc này:
> * Khi $U \cap V = \emptyset$, không gian $dom^\emptyset$ là tập một phần tử nên điều kiện trên phần giao tự động thỏa mãn; khi đó $R^I \bowtie S^I$ đẳng cấu với **tích Descartes** $R^I \times S^I$.
> * Khi $U = V$, điều kiện $f_1|_U = f_2|_U$ buộc $f_1 = f_2$ nên $R^I \bowtie S^I$ trùng với **phép giao** $R^I \cap S^I$.

> [!prp] Tính giao hoán và tính kết hợp của phép kết nối tự nhiên
> Với mọi bảng $R^I \in \mathcal{P}_{\text{fin}}(dom^U)$, $S^I \in \mathcal{P}_{\text{fin}}(dom^V)$ và $T^I \in \mathcal{P}_{\text{fin}}(dom^W)$, phép kết nối tự nhiên thỏa mãn:
> 1. Tính giao hoán: $R^I \bowtie S^I = S^I \bowtie R^I$.
> 2. Tính kết hợp: $(R^I \bowtie S^I) \bowtie T^I = R^I \bowtie (S^I \bowtie T^I)$.

> [!prf]
> 1. Theo **Phép kết nối tự nhiên**, miền xác định của mọi ánh xạ thuộc $R^I \bowtie S^I$ là $U \cup V = V \cup U$, và điều kiện hội $f|_U \in R^I \text{ và } f|_V \in S^I$ có tính đối xứng, suy ra $R^I \bowtie S^I = S^I \bowtie R^I$.
> 2. Xét một ánh xạ bất kỳ $f: (U \cup V) \cup W \to dom$. Theo định nghĩa, $f \in (R^I \bowtie S^I) \bowtie T^I$ khi và chỉ khi $f|_{U \cup V} \in R^I \bowtie S^I$ và $f|_W \in T^I$. Mặt khác, $f|_{U \cup V} \in R^I \bowtie S^I$ tương đương với $(f|_{U \cup V})|_U \in R^I$ và $(f|_{U \cup V})|_V \in S^I$. Nhờ tính bắc cầu của phép thu hẹp ánh xạ, ta có $(f|_{U \cup V})|_U = f|_U$ và $(f|_{U \cup V})|_V = f|_V$. Do đó:
>    $$f \in (R^I \bowtie S^I) \bowtie T^I \iff f|_U \in R^I,\ f|_V \in S^I,\text{ và } f|_W \in T^I.$$
>    Lập luận hoàn toàn tương tự cho $R^I \bowtie (S^I \bowtie T^I)$ với miền xác định $U \cup (V \cup W) = (U \cup V) \cup W$ dẫn đến cùng một điều kiện tương đương.

> [!def] Phép đổi tên
> Cho bảng $R^I \in \mathcal{P}_{\text{fin}}(dom^U)$ ứng với lược đồ $R[U]$, trong đó $U = \{a_1, \dots, a_n\}$ gồm $n$ thuộc tính phân biệt, và $V = \{b_1, \dots, b_n\} \subset \mathcal{A}$ là một tập gồm $n$ thuộc tính phân biệt. **Phép đổi tên** (renaming) ký hiệu là $\delta_{a_1, \dots, a_n \to b_1, \dots, b_n}$ là ánh xạ $\mathcal{P}_{\text{fin}}(dom^U) \to \mathcal{P}_{\text{fin}}(dom^V)$ xác định bởi
> $$\delta_{a_1, \dots, a_n \to b_1, \dots, b_n}(R^I) = \{ f \circ g \mid f \in R^I \},$$
> trong đó $g: V \to U$ là song ánh xác định bởi $g(b_i) = a_i$ với mọi $1 \le i \le n$, và $(f \circ g)(b_i) = f(g(b_i)) = f(a_i)$.

> [!obs] Tính phản biến của phép đổi tên
> Dưới góc nhìn đại số, song ánh gán nhãn $g: V \to U$ cảm sinh một song ánh **pullback** $g^*: dom^U \to dom^V$ cho bởi $g^*(f) = f \circ g$. Khi đó, phép đổi tên trong **Phép đổi tên** chính là ánh xạ ảnh $\delta_g(R^I) = g^*(R^I)$. Nếu tiếp tục đổi tên từ $V$ sang $W$ thông qua một song ánh $h: W \to V$, tính kết hợp của phép hợp thành ánh xạ $(f \circ g) \circ h = f \circ (g \circ h)$ dẫn đến quy tắc phản biến (contravariant)
> $$\delta_h\big(\delta_g(R^I)\big) = \delta_{g \circ h}(R^I),$$
> đồng thời $\delta_{\mathrm{id}_U}(R^I) = R^I$. Đặc biệt, khi $V = U$, các song ánh $g: U \to U$ lập thành nhóm đối xứng $\mathfrak{S}_U$, và phép đổi tên định nghĩa một tác động nhóm của $\mathfrak{S}_U$ lên $\mathcal{P}_{\text{fin}}(dom^U)$ thông qua $g \cdot R^I = \delta_{g^{-1}}(R^I)$.

> [!def] Các phép toán tập hợp trên cùng lược đồ
> Cho hai bảng $R^I, S^I \in \mathcal{P}_{\text{fin}}(dom^U)$ có cùng tập thuộc tính $U$. **Phép hợp** (union), **phép giao** (intersection) và **phép hiệu** (difference) là các toán tử hai ngôi trên $\mathcal{P}_{\text{fin}}(dom^U)$ được định nghĩa như các phép toán tập hợp thông thường:
> * $R^I \cup S^I = \{ f \in dom^U \mid f \in R^I \text{ hoặc } f \in S^I \}$;
> * $R^I \cap S^I = \{ f \in dom^U \mid f \in R^I \text{ và } f \in S^I \}$;
> * $R^I \setminus S^I = \{ f \in dom^U \mid f \in R^I \text{ và } f \notin S^I \}$.
>
> Các phép toán này chỉ xác định khi hai bảng đầu vào có cùng tập thuộc tính $U$ (điều kiện khả hợp). Với mỗi tập thuộc tính $U$, bộ $(\mathcal{P}_{\text{fin}}(dom^U), \cup, \cap, \setminus, \emptyset)$ lập thành một **đại số Boolean suy rộng** (generalized Boolean algebra), hay tương đương là một **vành Boolean** (không có đơn vị nhân vì $dom^U$ vô hạn nên không thuộc $\mathcal{P}_{\text{fin}}(dom^U)$) với phép cộng là hiệu đối xứng $R^I \triangle S^I = (R^I \setminus S^I) \cup (S^I \setminus R^I)$ và phép nhân là phép giao $R^I \cap S^I$.

> [!prp] Tính dẫn xuất của phép giao
> Trong hệ các phép toán của đại số quan hệ, phép giao là phép toán dẫn xuất vì với mọi cặp bảng $R^I, S^I \in \mathcal{P}_{\text{fin}}(dom^U)$, ta luôn có đồng nhất thức
> $$R^I \cap S^I = R^I \setminus (R^I \setminus S^I).$$

> [!prf]
> Lấy bất kỳ phần tử $f \in dom^U$. Theo **Các phép toán tập hợp trên cùng lược đồ**, $f \in R^I \setminus (R^I \setminus S^I)$ khi và chỉ khi $f \in R^I$ và $f \notin (R^I \setminus S^I)$. Điều kiện $f \notin (R^I \setminus S^I)$ tương đương với phủ định của mệnh đề $(f \in R^I \text{ và } f \notin S^I)$, tức là $f \notin R^I$ hoặc $f \in S^I$. Kết hợp với giả thiết $f \in R^I$, điều này tương đương với $f \in R^I$ và $f \in S^I$, hay $f \in R^I \cap S^I$.

> [!def] Hằng bảng và truy vấn khả đạt hữu hạn bước
> Một **hằng bảng** (table constant) là một bảng hữu hạn $C \in \mathcal{P}_{\text{fin}}(dom^U)$ được chỉ định tường minh bằng cách liệt kê hữu hạn các ánh xạ phần tử; ví dụ bảng một hàng một cột $R_0 = \{ \{From \mapsto c\} \}$ với hằng $c \in dom$. Việc bổ sung hằng bảng không làm tăng sức mạnh biểu diễn tổng quát của đại số quan hệ trên các thể hiện khác rỗng, vì mỗi hằng bảng $C \in \mathcal{P}_{\text{fin}}(dom^U)$ đều có thể xây dựng được từ bất kỳ bảng khác rỗng nào thông qua các phép chiếu, tích Descartes, đổi tên, chọn hằng và hợp.
>
> Giả sử $E^I$ là một bảng biểu diễn tập các cung có hướng của một đồ thị trên lược đồ $E[\{From, To\}]$. Tập các đỉnh khả đạt từ đỉnh hằng $c \in dom$ sau đúng $i$ bước được xác định đệ quy bằng các phép toán đại số quan hệ như sau:
> $$R_0 = \{ \{From \mapsto c\} \}, \qquad R_{i+1} = \delta_{To \to From}\big(\pi_{To}(E^I \bowtie R_i)\big) \quad (i \ge 0).$$
> Khi đó, tập các đỉnh khả đạt từ $c$ sau tối đa $k$ bước được biểu diễn bởi truy vấn đại số quan hệ hữu hạn
> $$\text{Reach}_{\le k} = \bigcup_{i=0}^{k} R_i.$$

> [!rem] Hạn chế biểu diễn đối với bao đóng bắc cầu
> Với mỗi số nguyên không âm cố định $k \ge 0$, công thức $\text{Reach}_{\le k}$ trong **Hằng bảng và truy vấn khả đạt hữu hạn bước** là một biểu thức hợp lệ của đại số quan hệ. Tuy nhiên, mỗi biểu thức đại số quan hệ là một cây cú pháp hữu hạn có độ sâu và kích thước cố định, hoàn toàn độc lập với thể hiện cơ sở dữ liệu đầu vào $I$. Trên lớp tất cả các đồ thị hữu hạn (nơi đường kính của đồ thị có thể lớn tùy ý), không tồn tại một hằng số $k$ chung nào đủ lớn để $\text{Reach}_{\le k}$ bao quát hết mọi đường đi có độ dài bất kỳ. Do đó, đại số quan hệ thuần túy không thể biểu diễn phép tính **bao đóng bắc cầu** (transitive closure).