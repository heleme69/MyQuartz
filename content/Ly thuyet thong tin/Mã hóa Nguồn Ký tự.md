
# Mã hóa Nguồn theo Từng Ký tự và Điều kiện Giải mã Duy nhất

> [!obs] (Bài toán Nén Dữ liệu Không Mất mát theo Từng Ký tự)
> Xét một nguồn tin rời rạc phát ra các ký hiệu trên bảng chữ cái hữu hạn $\mathcal{X}$ theo hàm khối xác suất $P_X$. Mục tiêu của **mã hóa nguồn không mất mát** (*lossless source coding*) là ánh xạ mỗi ký hiệu $x \in \mathcal{X}$ thành một từ mã nhị phân hữu hạn $C(x)$ sao cho:
> 1. Từ chuỗi bit thu được khi ghép nối liên tiếp nhiều từ mã, bên nhận có thể khôi phục chính xác hoàn toàn dãy ký hiệu gốc mà không xảy ra nhập nhằng.
> 2. Độ dài trung bình của từ mã là nhỏ nhất có thể, bằng cách gán từ mã ngắn cho các ký hiệu có xác suất xuất hiện cao và từ mã dài cho các ký hiệu hiếm gặp.

> [!def] (Bảng Chữ cái Nguồn, Bảng Chữ cái Nhị phân và Mã Ký tự)
> 1. **Bảng chữ cái nguồn (*source alphabet*):** Là một tập hợp khác rỗng hữu hạn $\mathcal{X}$ chứa các ký hiệu sơ cấp phát ra từ nguồn tin. Với mỗi số nguyên dương $n \ge 1$, **không gian chuỗi nguồn độ dài $n$** là tích Descartes $\mathcal{X}^n = \underbrace{\mathcal{X} \times \dots \times \mathcal{X}}_{n \text{ lần}}$, mỗi phần tử được ký hiệu gọn là $x^n = (x_1, \dots, x_n) \in \mathcal{X}^n$; tập tất cả các chuỗi nguồn độ dài hữu hạn là $\mathcal{X}^* = \bigcup_{n=1}^\infty \mathcal{X}^n$.
> 2. **Bảng chữ cái nhị phân (*binary alphabet*):** Là tập hợp hai ký hiệu bit $\mathcal{D} = \{0, 1\}$. Tập hợp tất cả các chuỗi nhị phân độ dài hữu hạn (bao gồm cả chuỗi rỗng $\varepsilon$ có độ dài $0$) được ký hiệu là $\{0, 1\}^* = \bigcup_{k=0}^\infty \{0, 1\}^k$.
> 3. **Mã ký tự nhị phân (*binary symbol-wise source code*):** Là một ánh xạ $C : \mathcal{X} \to \{0, 1\}^* \setminus \{\varepsilon\}$. Với mỗi $x \in \mathcal{X}$, chuỗi $C(x)$ được gọi là **từ mã** (*codeword*) của $x$, và độ dài bit của $C(x)$ được ký hiệu là $l(x) \in \mathbb{Z}^+$.
> 4. **Mở rộng của mã trên chuỗi nguồn:** Với mỗi chuỗi $x^n = (x_1, \dots, x_n) \in \mathcal{X}^n$ ($n \ge 1$), ánh xạ mở rộng $C^* : \mathcal{X}^* \to \{0, 1\}^*$ được định nghĩa bằng phép ghép chuỗi (*concatenation*):
>    $$C^*(x_1, \dots, x_n) = C(x_1)C(x_2)\cdots C(x_n).$$
> 5. **Độ dài trung bình (*expected codeword length*):** Với biến ngẫu nhiên $X \sim P_X$ trên $\mathcal{X}$, độ dài trung bình của mã $C$ được xác định bởi:
>    $$L(C) = \mathbb{E}\big[l(X)\big] = \sum_{x \in \mathcal{X}} P_X(x)\,l(x).$$

> [!obs] (Motivation: Vấn đề Phân tách Ranh giới Khi Ghép Chuỗi Từ mã)
> Nếu chỉ mã hóa một ký tự đơn lẻ, điều kiện duy nhất để khôi phục lại ký tự gốc là gán cho mỗi ký hiệu $x \in \mathcal{X}$ một chuỗi bit khác nhau. Tuy nhiên, trong truyền tin thực tế, các từ mã được gửi liên tiếp thành một dòng bit duy nhất mà không có ký tự phân cách. Khi độ dài các từ mã khác nhau, một chuỗi bit ghép nối có thể bị phân tách theo nhiều cách khác nhau (chẳng hạn nếu $C(a) = 0, C(b) = 1, C(c) = 01$ thì chuỗi $01$ vừa có thể tương ứng với $ab$, vừa có thể tương ứng với $c$). Do đó, lý thuyết mã hóa đòi hỏi các điều kiện chặt chẽ hơn tính đơn ánh từng ký tự để bảo đảm khả năng tách từ không nhập nhằng trên mọi dãy ký hiệu độ dài bất kỳ.

> [!def] (Phân cấp Các Điều kiện Giải mã)
> Cho mã ký tự $C : \mathcal{X} \to \{0, 1\}^* \setminus \{\varepsilon\}$:
> 1. **Mã không suy biến (*nonsingular code*):** $C$ là đơn ánh trên $\mathcal{X}$, tức là với mọi $x, x' \in \mathcal{X}$:
>    $$x \neq x' \implies C(x) \neq C(x').$$
> 2. **Mã giải mã duy nhất (*uniquely decodable code* - UD):** Ánh xạ mở rộng $C^*$ là đơn ánh trên tập tất cả các chuỗi hữu hạn $\mathcal{X}^* = \bigcup_{n=1}^\infty \mathcal{X}^n$, tức là với mọi cặp chuỗi $(x_1, \dots, x_n)$ và $(x'_1, \dots, x'_m)$ bất kỳ:
>    $$(x_1, \dots, x_n) \neq (x'_1, \dots, x'_m) \implies C(x_1)\cdots C(x_n) \neq C(x'_1)\cdots C(x'_m).$$
> 3. **Mã tiền tố (*prefix-free code* hoặc *instantaneous code*):** Không có từ mã nào là tiền tố (*prefix*) thực sự của một từ mã khác, tức là với mọi $x \neq x'$, không tồn tại chuỗi $w \in \{0, 1\}^*$ sao cho $C(x') = C(x)w$.

> [!prp] (Quan hệ Bao hàm giữa Các Lớp Mã)
> Gọi $\mathcal{C}_{\mathrm{PF}}$, $\mathcal{C}_{\mathrm{UD}}$ và $\mathcal{C}_{\mathrm{NS}}$ lần lượt là tập hợp tất cả các mã tiền tố, mã giải mã duy nhất và mã không suy biến trên bảng chữ cái $\mathcal{X}$ có $|\mathcal{X}| \ge 2$. Khi đó ta có chuỗi bao hàm ngặt:
> $$\mathcal{C}_{\mathrm{PF}} \subsetneq \mathcal{C}_{\mathrm{UD}} \subsetneq \mathcal{C}_{\mathrm{NS}}.$$

> [!prf]
> **Bước 1: Chứng minh $\mathcal{C}_{\mathrm{PF}} \subseteq \mathcal{C}_{\mathrm{UD}}$ và bao hàm là ngặt.**
> Giả sử $C \in \mathcal{C}_{\mathrm{PF}}$ nhưng $C \notin \mathcal{C}_{\mathrm{UD}}$. Khi đó tồn tại hai dãy ký tự phân biệt $(x_1, \dots, x_n) \neq (x'_1, \dots, x'_m)$ có cùng chuỗi mã hóa:
> $$C(x_1)C(x_2)\cdots C(x_n) = C(x'_1)C(x'_2)\cdots C(x'_m).$$
> Gọi $k \ge 1$ là chỉ số đầu tiên mà $x_k \neq x'_k$. Lược bỏ phần tiền tố chung $C(x_1)\cdots C(x_{k-1})$ ở hai vế, ta thu được:
> $$C(x_k)C(x_{k+1})\cdots C(x_n) = C(x'_k)C(x'_{k+1})\cdots C(x'_m).$$
> Vì hai chuỗi nhị phân này bằng nhau nên một trong hai từ mã $C(x_k)$ hoặc $C(x'_k)$ buộc phải là tiền tố của từ mã còn lại (với $x_k \neq x'_k$), mâu thuẫn với giả thiết $C \in \mathcal{C}_{\mathrm{PF}}$. Vậy $\mathcal{C}_{\mathrm{PF}} \subseteq \mathcal{C}_{\mathrm{UD}}$.
>
> Để thấy bao hàm là ngặt, xét $\mathcal{X} = \{a, b\}$ với $C(a) = 0$ và $C(b) = 01$. Rõ ràng $C(a)$ là tiền tố của $C(b)$ nên $C \notin \mathcal{C}_{\mathrm{PF}}$, nhưng khi đọc chuỗi bit từ trái sang phải, mỗi bit $1$ đánh dấu kết thúc từ mã $01$ còn các bit $0$ đứng trước nó đều là từ mã $0$, nên $C \in \mathcal{C}_{\mathrm{UD}}$.
>
> **Bước 2: Chứng minh $\mathcal{C}_{\mathrm{UD}} \subsetneq \mathcal{C}_{\mathrm{NS}}$.**
> Mọi mã giải mã duy nhất đều đơn ánh trên các chuỗi độ dài $n = 1$, nên hiển nhiên không suy biến ($\mathcal{C}_{\mathrm{UD}} \subseteq \mathcal{C}_{\mathrm{NS}}$). Ngược lại, xét $\mathcal{X} = \{a, b, c\}$ với $C(a) = 0$, $C(b) = 1$, $C(c) = 01$. Các từ mã đôi một khác nhau nên $C \in \mathcal{C}_{\mathrm{NS}}$, nhưng $C^*(a, b) = 01 = C^*(c)$, suy ra $C \notin \mathcal{C}_{\mathrm{UD}}$.

> [!rem] (Ưu thế Giải mã Tức thời của Mã Tiền tố và Mở rộng $D$-phân)
> 1. **Giải mã tức thời vs. độ trễ giải mã:** Dù lớp mã giải mã duy nhất rộng hơn lớp mã tiền tố, việc giải mã một mã giải mã duy nhất tổng quát có thể đòi hỏi đọc trước chuỗi bit đến tận cuối bản tin mới phân tách được ranh giới từ mã (ví dụ với $C(a) = 0, C(b) = 01$, chuỗi $0111\dots$ khác hoàn toàn chuỗi $0111\dots 0$). Ngược lại, mã tiền tố cho phép **giải mã tức thời** (*instantaneous decoding*): ngay khi bộ đệm bit khớp với một từ mã $C(x)$, bộ giải mã xuất ngay ký hiệu $x$ và đặt lại bộ đệm về rỗng mà không cần chờ các bit tiếp theo.
> 2. **Mở rộng sang bảng chữ cái mã $D$-phân:** Toàn bộ lý thuyết trong bài này được trình bày cho mã nhị phân ($D = 2$), nhưng hoàn toàn mở rộng trực tiếp sang mã $D$-phân trên bảng chữ cái mã $\{0, 1, \dots, D - 1\}$ ($D \ge 2$) bằng cách thay thế cơ số $2$ bởi $D$ trong mọi biểu thức logarit và lũy thừa.

# Bất đẳng thức Kraft–McMillan và Cận dưới Entropy

> [!obs] (Ngân sách Tổ hợp của Độ dài Từ mã trên Cây Nhị phân)
> Để cực tiểu hóa độ dài trung bình $L(C) = \sum_{x \in \mathcal{X}} P_X(x)l(x)$, ta luôn muốn chọn các độ dài $l(x)$ càng nhỏ càng tốt. Tuy nhiên, số lượng chuỗi nhị phân ngắn bị giới hạn chặt chẽ: chỉ có $2$ chuỗi độ dài $1$, $4$ chuỗi độ dài $2$, và $2^l$ chuỗi độ dài $l$. Quan trọng hơn, dưới điều kiện mã tiền tố, việc chọn một từ mã ngắn độ dài $l$ sẽ khóa toàn bộ nhánh hậu duệ bắt đầu bằng tiền tố đó trên cây nhị phân, làm giảm số lượng từ mã khả dụng ở các độ dài lớn hơn. Vì vậy, bộ độ dài $\{l(x)\}_{x \in \mathcal{X}}$ phải tuân theo một ràng buộc bảo toàn ngân sách tổ hợp.

> [!thm] (Bất đẳng thức Kraft cho Mã Tiền tố)
> Cho bảng chữ cái hữu hạn $\mathcal{X}$ với $|\mathcal{X}| = m$.
> 1. **Điều kiện cần:** Nếu tồn tại một mã tiền tố $C : \mathcal{X} \to \{0, 1\}^* \setminus \{\varepsilon\}$ có độ dài các từ mã là $l_1, \dots, l_m \in \mathbb{Z}^+$, thì:
>    $$\sum_{i=1}^m 2^{-l_i} \le 1.$$
> 2. **Điều kiện đủ:** Ngược lại, với mọi bộ số nguyên dương $(l_1, \dots, l_m)$ thỏa mãn $\sum_{i=1}^m 2^{-l_i} \le 1$, luôn tồn tại một mã tiền tố $C$ trên $\mathcal{X}$ nhận đúng các độ dài $l_1, \dots, l_m$.

> [!prf]
> **1. Chứng minh điều kiện cần:**
> Đặt $l_{\max} = \max_{1 \le i \le m} l_i$. Xét cây nhị phân đầy đủ độ sâu $l_{\max}$, trong đó gốc cây ở mức $0$ và mỗi đỉnh mức $k < l_{\max}$ có hai nhánh con gắn nhãn $0$ và $1$. Tổng số lá ở mức $l_{\max}$ là $2^{l_{\max}}$.
>
> Mỗi từ mã $c_i = C(x_i)$ độ dài $l_i$ tương ứng duy nhất với một đỉnh $v_i$ ở mức $l_i$ trên cây. Số lá ở mức $l_{\max}$ là hậu duệ của đỉnh $v_i$ bằng đúng $2^{l_{\max} - l_i}$. Gọi $\mathcal{L}(v_i)$ là tập các lá hậu duệ của $v_i$. Vì $C$ là mã tiền tố nên không có đỉnh $v_i$ nào là tổ tiên của đỉnh $v_j$ ($i \neq j$), kéo theo các tập lá $\mathcal{L}(v_1), \dots, \mathcal{L}(v_m)$ đôi một rời nhau. Do tổng số lá của toàn cây là $2^{l_{\max}}$:
> $$\sum_{i=1}^m |\mathcal{L}(v_i)| = \sum_{i=1}^m 2^{l_{\max} - l_i} \le 2^{l_{\max}}.$$
> Chia hai vế cho $2^{l_{\max}} > 0$, ta thu được $\sum_{i=1}^m 2^{-l_i} \le 1$.
>
> **2. Chứng minh điều kiện đủ (kiến thiết trực tiếp):**
> Không mất tính tổng quát, sắp xếp lại chỉ số sao cho $1 \le l_1 \le l_2 \le \dots \le l_m$. Ta xây dựng các từ mã $c_1, \dots, c_m$ bằng cách gán cho mỗi $c_i$ biểu diễn nhị phân $l_i$ bit đầu tiên của số thực:
> $$r_i = \sum_{j=1}^{i-1} 2^{-l_j} \in [0, 1), \qquad i = 1, \dots, m$$
> (với quy ước $r_1 = 0$).
> * **Tính xác định của biểu diễn $l_i$ bit:** Vì $l_1 \le \dots \le l_{i-1} \le l_i$, mỗi số hạng $2^{-l_j}$ ($j < i$) đều là bội nguyên của $2^{-l_i}$ (do $2^{l_i} \cdot 2^{-l_j} = 2^{l_i - l_j} \in \mathbb{Z}^+$). Hơn nữa, $r_i \le \sum_{j=1}^{m} 2^{-l_j} - 2^{-l_m} < 1$, nên $r_i$ có biểu diễn nhị phân hữu hạn chính xác gồm $l_i$ bit sau dấu phẩy:
>   $$r_i = \sum_{k=1}^{l_i} b_{i, k} 2^{-k}, \qquad b_{i, k} \in \{0, 1\}.$$
>   Đặt $c_i = b_{i, 1}b_{i, 2}\cdots b_{i, l_i}$ có độ dài đúng bằng $l_i$.
> * **Kiểm tra tính chất tiền tố:** Với mọi cặp chỉ số $1 \le j < i \le m$, ta có:
>   $$r_i - r_j = \sum_{s=j}^{i-1} 2^{-l_s} \ge 2^{-l_j}.$$
>   Mặt khác, theo cách xây dựng, hai chuỗi nhị phân $c_j$ (dài $l_j$) và $c_i$ (dài $l_i \ge l_j$) có cùng $l_j$ bit đầu tiên khi và chỉ khi $0 \le r_i - r_j < 2^{-l_j}$. Bất đẳng thức $r_i - r_j \ge 2^{-l_j}$ chứng tỏ $c_j$ và $c_i$ khác nhau tại ít nhất một vị trí trong $l_j$ bit đầu tiên, nên $c_j$ không thể là tiền tố của $c_i$.

> [!thm] (Bất đẳng thức McMillan cho Mã Giải mã Duy nhất)
> Độ dài các từ mã $l_1, \dots, l_m \in \mathbb{Z}^+$ của mọi **mã giải mã duy nhất** $C : \mathcal{X} \to \{0, 1\}^* \setminus \{\varepsilon\}$ đều phải thỏa mãn bất đẳng thức Kraft:
> $$\sum_{i=1}^m 2^{-l_i} \le 1.$$

> [!prf]
> Cố định một số nguyên dương $k \ge 1$ tùy ý và xét lũy thừa bậc $k$ của tổng $Z = \sum_{x \in \mathcal{X}} 2^{-l(x)}$:
> $$\begin{aligned}
> \left(\sum_{x \in \mathcal{X}} 2^{-l(x)}\right)^k &= \sum_{x_1 \in \mathcal{X}} \cdots \sum_{x_k \in \mathcal{X}} 2^{-\big(l(x_1) + \dots + l(x_k)\big)} \\
> &= \sum_{x^k \in \mathcal{X}^k} 2^{-l(x^k)},
> \end{aligned}$$
> trong đó $l(x^k) = \sum_{j=1}^k l(x_j)$ là tổng độ dài bit của chuỗi mã hóa $C^*(x^k) = C(x_1)\cdots C(x_k)$.
>
> Đặt $l_{\max} = \max_{x \in \mathcal{X}} l(x)$, khi đó $1 \le l(x^k) \le k l_{\max}$ với mọi $x^k \in \mathcal{X}^k$. Nhóm các chuỗi $x^k \in \mathcal{X}^k$ theo tổng độ dài $s = l(x^k)$ và gọi $N_k(s) = \big|\{x^k \in \mathcal{X}^k : l(x^k) = s\}\big|$:
> $$\sum_{x^k \in \mathcal{X}^k} 2^{-l(x^k)} = \sum_{s=1}^{k l_{\max}} N_k(s)\,2^{-s}.$$
> Vì $C$ là **mã giải mã duy nhất**, ánh xạ mở rộng $C^*$ phải ánh xạ các chuỗi $x^k \in \mathcal{X}^k$ khác nhau thành các chuỗi nhị phân phân biệt. Với mỗi độ dài $s$, chỉ có tổng cộng $2^s$ chuỗi nhị phân độ dài $s$, do đó số chuỗi nguồn $x^k$ có $l(x^k) = s$ không thể vượt quá $2^s$:
> $$N_k(s) \le 2^s, \qquad \forall s \in \{1, \dots, k l_{\max}\}.$$
> Thay vào tổng trên, ta thu được:
> $$\left(\sum_{x \in \mathcal{X}} 2^{-l(x)}\right)^k \le \sum_{s=1}^{k l_{\max}} 2^s \cdot 2^{-s} = k l_{\max}.$$
> Lấy căn bậc $k$ hai vế:
> $$\sum_{x \in \mathcal{X}} 2^{-l(x)} \le \big(k l_{\max}\big)^{1/k}, \qquad \forall k \ge 1.$$
> Cho $k \to \infty$, vì $\lim_{k \to \infty} (k l_{\max})^{1/k} = 1$, ta kết luận $\sum_{x \in \mathcal{X}} 2^{-l(x)} \le 1$.

> [!rem] (Sự Tương đương về Bộ Độ dài giữa Mã Giải mã Duy nhất và Mã Tiền tố)
> Kết hợp **Bất đẳng thức Kraft cho Mã Tiền tố** và **Bất đẳng thức McMillan cho Mã Giải mã Duy nhất**, tập hợp các bộ độ dài từ mã khả thi của lớp mã giải mã duy nhất trùng khít hoàn toàn với tập hợp các bộ độ dài khả thi của lớp mã tiền tố. Do đó, việc thu hẹp phạm vi tìm kiếm vào lớp mã tiền tố không làm mất tính tổng quát về mặt tối ưu độ dài trung bình $L(C)$, trong khi vẫn bảo toàn đặc tính giải mã tức thời.

> [!thm] (Cận dưới Entropy cho Mã Giải mã Duy nhất)
> Cho biến ngẫu nhiên rời rạc $X \sim P_X$ trên bảng chữ cái hữu hạn $\mathcal{X}$ với entropy $H(X)$ (**Entropy Shannon của Biến Ngẫu nhiên Rời rạc**). Với mọi mã giải mã duy nhất $C : \mathcal{X} \to \{0, 1\}^* \setminus \{\varepsilon\}$, độ dài trung bình $L(C)$ luôn thỏa mãn:
> $$L(C) \ge H(X).$$
> Dấu đẳng thức $L(C) = H(X)$ xảy ra khi và chỉ khi tồn tại bộ số nguyên dương $\{l(x)\}_{x \in \mathcal{X}}$ sao cho:
> $$P_X(x) = 2^{-l(x)}, \qquad \forall x \in \mathcal{X}$$
> (tức $P_X$ là một phân phối nhị phân chuẩn - *dyadic distribution*).

> [!prf]
> Đặt $Z = \sum_{x \in \mathcal{X}} 2^{-l(x)} > 0$. Theo **Bất đẳng thức McMillan cho Mã Giải mã Duy nhất**, ta có $Z \le 1$, kéo theo $\log_2 \frac{1}{Z} \ge 0$.
> Định nghĩa một phân phối xác suất phụ trợ $Q_X$ trên $\mathcal{X}$ bởi:
> $$Q_X(x) = \frac{2^{-l(x)}}{Z} > 0, \qquad \forall x \in \mathcal{X}.$$
> Hiển nhiên $Q_X(x) > 0$ và $\sum_{x \in \mathcal{X}} Q_X(x) = 1$, đồng thời $2^{-l(x)} = Z\,Q_X(x) \iff l(x) = \log_2 \frac{1}{Q_X(x)} + \log_2 \frac{1}{Z}$.
>
> Khai triển hiệu số $L(C) - H(X)$ bằng định nghĩa **Phân kỳ Kullback–Leibler**:
> $$\begin{aligned}
> L(C) - H(X) &= \sum_{x \in \mathcal{X}} P_X(x)\,l(x) - \sum_{x \in \mathcal{X}} P_X(x)\log_2 \frac{1}{P_X(x)} \\
> &= \sum_{x \in \mathcal{X}} P_X(x)\left(\log_2 \frac{1}{Q_X(x)} + \log_2 \frac{1}{Z}\right) - \sum_{x \in \mathcal{X}} P_X(x)\log_2 \frac{1}{P_X(x)} \\
> &= \log_2 \frac{1}{Z} + \sum_{x \in \mathcal{X}} P_X(x)\log_2 \frac{P_X(x)}{Q_X(x)} \\
> &= \log_2 \frac{1}{Z} + D_{\mathrm{KL}}(P_X \parallel Q_X).
> \end{aligned}$$
> Theo **Bất đẳng thức Gibbs về Tính Không âm của Phân kỳ KL**, ta có $D_{\mathrm{KL}}(P_X \parallel Q_X) \ge 0$. Kết hợp với $\log_2 \frac{1}{Z} \ge 0$, suy ra:
> $$L(C) - H(X) \ge 0 \iff L(C) \ge H(X).$$
> Dấu đẳng thức xảy ra khi và chỉ khi cả hai số hạng không âm cùng triệt tiêu:
> $$\begin{cases} \log_2 \dfrac{1}{Z} = 0 \iff Z = 1, \\[8pt] D_{\mathrm{KL}}(P_X \parallel Q_X) = 0 \iff P_X(x) = Q_X(x) \quad (\forall x \in \mathcal{X}), \end{cases}$$
> tương đương với $P_X(x) = 2^{-l(x)}$ với mọi $x \in \mathcal{X}$.

> [!obs] (Vai trò của Entropy và Độ dài Từ mã Lý tưởng)
> Định lý trên xác lập **Entropy Shannon** $H(X)$ là **cận dưới cơ bản** (*fundamental lower bound*) cho độ dài trung bình của mọi mã nén không mất mát theo từng ký tự. Đại lượng thực:
> $$l^*(x) = \log_2 \frac{1}{P_X(x)}$$
> được gọi là **độ dài từ mã lý tưởng** (*ideal codeword length*) của ký hiệu $x$. Khi $l^*(x)$ không nguyên, việc buộc phải chọn độ dài nguyên $l(x) \in \mathbb{Z}^+$ tạo ra hai nguồn tổn thất định lượng chính xác qua đồng nhất thức $L(C) - H(X) = \log_2 \frac{1}{Z} + D_{\mathrm{KL}}(P_X \parallel Q_X)$:
> * $\log_2 \frac{1}{Z}$ đo lường sự lãng phí không gian trên cây mã nhị phân khi chưa dùng hết ngân sách Kraft ($Z < 1$).
> * $D_{\mathrm{KL}}(P_X \parallel Q_X)$ đo lường sự sai lệch giữa phân phối nguồn thực tế $P_X$ và phân phối ngầm định $Q_X$ sinh ra từ bộ độ dài mã $\{l(x)\}$.

# Mã Shannon–Fano và Tổn thất Do Sai lệch Phân phối

> [!def] (Mã Shannon–Fano)
> Cho biến ngẫu nhiên rời rạc $X \sim P_X$ trên bảng chữ cái hữu hạn $\mathcal{X}$ với $\operatorname{supp}(P_X) = \mathcal{X}$. **Mã Shannon–Fano** (*Shannon–Fano code*) $C_{\mathrm{SF}}$ là mã tiền tố được kiến thiết theo **Bất đẳng thức Kraft cho Mã Tiền tố** (phần điều kiện đủ) với độ dài các từ mã chọn bằng cách làm tròn lên độ dài lý tưởng:
> $$l_{\mathrm{SF}}(x) = \left\lceil \log_2 \frac{1}{P_X(x)} \right\rceil, \qquad \forall x \in \mathcal{X},$$
> trong đó $\lceil \alpha \rceil = \min\{k \in \mathbb{Z} : k \ge \alpha\}$ là hàm trần (*ceiling function*).

> [!thm] (Tính Tồn tại và Cận Hai phía của Mã Shannon–Fano)
> Với mọi biến ngẫu nhiên rời rạc $X \sim P_X$ trên $\mathcal{X}$ ($\operatorname{supp}(P_X) = \mathcal{X}$), mã tiền tố Shannon–Fano $C_{\mathrm{SF}}$ luôn tồn tại và độ dài trung bình của nó thỏa mãn:
> $$H(X) \le L(C_{\mathrm{SF}}) < H(X) + 1.$$

> [!prf]
> **1. Kiểm tra điều kiện tồn tại Kraft:**
> Sử dụng tính chất $\lceil \alpha \rceil \ge \alpha$ với mọi $\alpha \in \mathbb{R}$, ta có $2^{-\lceil \alpha \rceil} \le 2^{-\alpha}$. Do đó:
> $$\sum_{x \in \mathcal{X}} 2^{-l_{\mathrm{SF}}(x)} = \sum_{x \in \mathcal{X}} 2^{-\left\lceil \log_2 \frac{1}{P_X(x)} \right\rceil} \le \sum_{x \in \mathcal{X}} 2^{-\log_2 \frac{1}{P_X(x)}} = \sum_{x \in \mathcal{X}} P_X(x) = 1.$$
> Theo **Bất đẳng thức Kraft cho Mã Tiền tố** (điều kiện đủ), tồn tại mã tiền tố $C_{\mathrm{SF}}$ nhận đúng bộ độ dài $\{l_{\mathrm{SF}}(x)\}_{x \in \mathcal{X}}$.
>
> **2. Chứng minh chặn hai phía của $L(C_{\mathrm{SF}})$:**
> Cận dưới $L(C_{\mathrm{SF}}) \ge H(X)$ suy ra trực tiếp từ **Cận dưới Entropy cho Mã Giải mã Duy nhất**.
> Đối với cận trên, áp dụng bất đẳng thức $\lceil \alpha \rceil < \alpha + 1$ ($\forall \alpha \in \mathbb{R}$) và $\sum_{x \in \mathcal{X}} P_X(x) = 1$:
> $$\begin{aligned}
> L(C_{\mathrm{SF}}) &= \sum_{x \in \mathcal{X}} P_X(x)\left\lceil \log_2 \frac{1}{P_X(x)} \right\rceil \\
> &< \sum_{x \in \mathcal{X}} P_X(x)\left(\log_2 \frac{1}{P_X(x)} + 1\right) \\
> &= \sum_{x \in \mathcal{X}} P_X(x)\log_2 \frac{1}{P_X(x)} + \sum_{x \in \mathcal{X}} P_X(x) = H(X) + 1.
> \end{aligned}$$

> [!rem] (Tác động của Khoản dư $1$ Bit đối với Nguồn Entropy Thấp)
> Chặn trên $L(C_{\mathrm{SF}}) < H(X) + 1$ bảo đảm mã Shannon–Fano chỉ dư tối đa $1$ bit trên mỗi ký tự so với giới hạn lý thuyết. Tuy nhiên, nếu nguồn có entropy rất thấp (chẳng hạn $H(X) = 0.2$ bit/ký tự), khoản phạt làm tròn lên tới gần $1$ bit sẽ làm tỷ lệ nén thực tế kém đi nhiều lần so với lượng tin trung bình của nguồn.

> [!thm] (Tổn thất Độ dài Mã trong Trường hợp Sai lệch Phân phối)
> Giả sử nguồn dữ liệu thực tế tuân theo phân phối $P_X$ trên $\mathcal{X}$, nhưng người thiết kế mã không biết $P_X$ mà xây dựng mã Shannon–Fano dựa trên một phân phối giả định $Q_X$ (với $Q_X(x) > 0, \forall x \in \mathcal{X}$), tức chọn độ dài:
> $$l_Q(x) = \left\lceil \log_2 \frac{1}{Q_X(x)} \right\rceil, \qquad \forall x \in \mathcal{X}.$$
> Khi đó độ dài trung bình thực tế $L_P(C_Q) = \mathbb{E}_{X \sim P_X}[l_Q(X)]$ thỏa mãn:
> $$H(X) + D_{\mathrm{KL}}(P_X \parallel Q_X) \le L_P(C_Q) < H(X) + D_{\mathrm{KL}}(P_X \parallel Q_X) + 1.$$

> [!prf]
> Trước hết, tổng Kraft $\sum_{x \in \mathcal{X}} 2^{-l_Q(x)} \le \sum_{x \in \mathcal{X}} Q_X(x) = 1$, nên mã tiền tố $C_Q$ tồn tại. Sử dụng kẹp bất đẳng thức của hàm trần $\alpha \le \lceil \alpha \rceil < \alpha + 1$ với $\alpha = \log_2 \frac{1}{Q_X(x)}$ và lấy kỳ vọng theo phân phối thực $P_X$:
> $$\mathbb{E}_{X \sim P_X}\left[\log_2 \frac{1}{Q_X(X)}\right] \le L_P(C_Q) < \mathbb{E}_{X \sim P_X}\left[\log_2 \frac{1}{Q_X(X)}\right] + 1.$$
> Tách kỳ vọng bên trong bằng cách nhân và chia cho $P_X(x)$ trên $\operatorname{supp}(P_X)$:
> $$\begin{aligned}
> \mathbb{E}_{X \sim P_X}\left[\log_2 \frac{1}{Q_X(X)}\right] &= \sum_{x \in \operatorname{supp}(P_X)} P_X(x)\log_2 \frac{P_X(x)}{Q_X(x)\,P_X(x)} \\
> &= \sum_{x \in \operatorname{supp}(P_X)} P_X(x)\log_2 \frac{1}{P_X(x)} + \sum_{x \in \operatorname{supp}(P_X)} P_X(x)\log_2 \frac{P_X(x)}{Q_X(x)} \\
> &= H(X) + D_{\mathrm{KL}}(P_X \parallel Q_X).
> \end{aligned}$$
> Thay biểu thức này vào kẹp bất đẳng thức trên ta thu được điều phải chứng minh.

> [!rem] (Diễn giải Tác nghiệp của Phân kỳ Kullback–Leibler)
> Kết quả trên cung cấp một diễn giải tác nghiệp trực tiếp cho **Phân kỳ Kullback–Leibler**: đại lượng $D_{\mathrm{KL}}(P_X \parallel Q_X)$ chính là **số bit dư trung bình tối thiểu trên mỗi ký tự** mà ta phải trả giá khi thiết kế bộ mã nén dựa theo mô hình giả định $Q_X$ thay vì phân phối thực $P_X$ của dữ liệu.

# Mã Huffman Tối ưu và Mở rộng Nén theo Khối Ký tự

> [!obs] (Hạn chế của Làm tròn Độc lập trong Mã Shannon–Fano)
> Cách xây dựng mã Shannon–Fano bằng cách làm tròn lên độc lập từng ký tự $l_{\mathrm{SF}}(x) = \lceil \log_2 \frac{1}{P_X(x)} \rceil$ không tận dụng cấu trúc toàn cục của phân phối $P_X$. Chẳng hạn, với nguồn nhị phân $\mathcal{X} = \{a, b\}$ có $P_X(a) = 0.99$ và $P_X(b) = 0.01$, mã Shannon–Fano gán $l_{\mathrm{SF}}(a) = \lceil 0.0145 \rceil = 1$ và $l_{\mathrm{SF}}(b) = \lceil 6.6439 \rceil = 7$, dẫn đến $L(C_{\mathrm{SF}}) = 1.06$ bit và làm lãng phí quỹ Kraft ở mức $2^{-1} + 2^{-7} < 1$, trong khi phép gán $C(a) = 0, C(b) = 1$ đạt $L(C) = 1$ bit và lấp đầy quỹ Kraft $2^{-1} + 2^{-1} = 1$. Do đó, cần một thuật toán kiến thiết mã tiền tố đạt giá trị nhỏ nhất tuyệt đối của $L(C)$ cho phân phối $P_X$ bất kỳ.

> [!lem] (Tính chất Cấu trúc của Mã Tiền tố Tối ưu)
> Cho bảng chữ cái $\mathcal{X} = \{x_1, \dots, x_m\}$ ($m \ge 2$) với xác suất được sắp xếp giảm dần:
> $$p_1 \ge p_2 \ge \dots \ge p_{m-1} \ge p_m > 0.$$
> Tồn tại một mã tiền tố tối ưu $C^*$ (tức $L(C^*) \le L(C)$ với mọi mã tiền tố $C$ trên $\mathcal{X}$) thỏa mãn đồng thời ba tính chất:
> 1. **Tính đơn điệu nghịch theo xác suất:** Nếu $p_i > p_j$ thì $l^*(x_i) \le l^*(x_j)$.
> 2. **Hai ký hiệu xác suất nhỏ nhất có độ dài lớn nhất bằng nhau:** $l^*(x_{m-1}) = l^*(x_m) = \max_{1 \le i \le m} l^*(x_i)$.
> 3. **Tính anh em (*sibling property*):** Hai từ mã $C^*(x_{m-1})$ và $C^*(x_m)$ có cùng độ dài $l_{\max}$ và chỉ khác nhau ở bit cuối cùng (tức có dạng $w0$ và $w1$ với cùng tiền tố $w \in \{0, 1\}^{l_{\max}-1}$).

> [!prf]
> Vì bộ độ dài từ mã có thể giới hạn trong phạm vi hữu hạn $l_i \le m - 1$ (bằng cách rút gọn mọi nhánh thừa trên cây nhị phân), tập hợp các cây mã tiền tố rút gọn là hữu hạn nên luôn tồn tại ít nhất một mã tiền tố tối ưu $C$.
>
> **1. Chứng minh tính đơn điệu nghịch:**
> Giả sử tồn tại $i < j$ sao cho $p_i > p_j$ nhưng $l(x_i) > l(x_j)$. Xây dựng mã tiền tố mới $\tilde{C}$ bằng cách hoán đổi hai từ mã $C(x_i)$ và $C(x_j)$ (giữ nguyên các từ mã khác). Khi đó:
> $$\begin{aligned}
> L(\tilde{C}) - L(C) &= \big(p_i l(x_j) + p_j l(x_i)\big) - \big(p_i l(x_i) + p_j l(x_j)\big) \\
> &= (p_i - p_j)\big(l(x_j) - l(x_i)\big) < 0,
> \end{aligned}$$
> mâu thuẫn với tính tối ưu của $C$. Vậy $p_i > p_j \implies l(x_i) \le l(x_j)$. Trường hợp $p_i = p_j$ mà $l(x_i) > l(x_j)$, phép hoán đổi giữ nguyên $L(C)$ nên ta luôn sắp xếp được sao cho $l(x_1) \le l(x_2) \le \dots \le l(x_m) = l_{\max}$.
>
> **2 & 3. Chứng minh hai từ mã dài nhất là anh em và thuộc về $x_{m-1}, x_m$:**
> Xét một từ mã $C(x_a)$ có độ dài lớn nhất $l_{\max} = l(x_m)$, viết dưới dạng $C(x_a) = w b$ với $w \in \{0, 1\}^{l_{\max}-1}$ và $b \in \{0, 1\}$. Xét đỉnh anh em của nó là chuỗi $w \bar{b}$ (với $\bar{b} = 1 - b$):
> * Đỉnh $w \bar{b}$ không thể có hậu duệ thực sự nào trong cây mã vì điều đó trái với tính cực đại của $l_{\max}$.
> * Đỉnh $w \bar{b}$ bắt buộc phải là một từ mã $C(x_c)$ nào đó trong bộ mã; nếu không, ta có thể xóa bit cuối $b$ của $C(x_a)$ để thay bằng tiền tố $w$ ngắn hơn mà vẫn giữ nguyên tính chất tiền tố, làm giảm ngặt $L(C)$ (do $p_a > 0$), mâu thuẫn với tính tối ưu.
>
> Vậy tại độ sâu $l_{\max}$ luôn tồn tại một cặp từ mã anh em $C(x_a) = w0$ và $C(x_c) = w1$ có cùng độ dài $l_{\max}$. Vì $l(x_{m-1}) \le l(x_m) = l_{\max}$ và $l(x_a) = l(x_c) = l_{\max}$ là độ dài lớn nhất, ta phải có $l(x_{m-1}) = l(x_m) = l_{\max}$. Hoán đổi hai cặp từ mã $\{C(x_a), C(x_c)\}$ với $\{C(x_{m-1}), C(x_m)\}$ (vốn có cùng độ dài $l_{\max}$) không làm thay đổi độ dài trung bình $L(C)$ và tạo ra mã tiền tố tối ưu $C^*$ thỏa mãn cả ba tính chất.

> [!def] (Thuật toán Mã hóa Huffman)
> Cho bảng chữ cái $\mathcal{X} = \{x_1, \dots, x_m\}$ ($m \ge 2$) với phân phối $P_X = (p_1, \dots, p_m)$. **Mã Huffman** $C_{\mathrm{Huff}}$ được kiến thiết đệ quy theo số ký hiệu $m$:
> * **Trường hợp cơ sở ($m = 2$):** Gán $C_{\mathrm{Huff}}(x_1) = 0$ và $C_{\mathrm{Huff}}(x_2) = 1$.
> * **Bước đệ quy ($m > 2$):** Sắp xếp lại các ký hiệu sao cho $p_1 \ge p_2 \ge \dots \ge p_{m-1} \ge p_m$. Gộp hai ký hiệu có xác suất nhỏ nhất $x_{m-1}, x_m$ thành một siêu ký hiệu mới $x^*$ có xác suất $p^* = p_{m-1} + p_m$, tạo thành bảng chữ cái rút gọn $\mathcal{X}' = \{x_1, \dots, x_{m-2}, x^*\}$ gồm $m - 1$ phần tử. Xây dựng mã Huffman $C'_{\mathrm{Huff}}$ trên $\mathcal{X}'$, sau đó mở rộng thành $C_{\mathrm{Huff}}$ trên $\mathcal{X}$ bằng cách đặt:
>   $$\begin{gathered}
>   C_{\mathrm{Huff}}(x_i) = C'_{\mathrm{Huff}}(x_i) \quad (1 \le i \le m - 2), \\
>   C_{\mathrm{Huff}}(x_{m-1}) = C'_{\mathrm{Huff}}(x^*)0, \qquad C_{\mathrm{Huff}}(x_m) = C'_{\mathrm{Huff}}(x^*)1.
>   \end{gathered}$$

> [!thm] (Tính Tối ưu của Mã Huffman)
> Cho biến ngẫu nhiên rời rạc $X \sim P_X$ trên bảng chữ cái hữu hạn $\mathcal{X}$. Không có bất kỳ mã giải mã duy nhất $C$ nào có thể đạt độ dài trung bình nhỏ hơn mã Huffman:
> $$L(C_{\mathrm{Huff}}) \le L(C), \qquad \forall C \in \mathcal{C}_{\mathrm{UD}}.$$
> Đặc biệt, độ dài trung bình của mã Huffman luôn thỏa mãn:
> $$H(X) \le L(C_{\mathrm{Huff}}) \le L(C_{\mathrm{SF}}) < H(X) + 1.$$

> [!prf]
> Theo **Bất đẳng thức McMillan cho Mã Giải mã Duy nhất** và **Bất đẳng thức Kraft cho Mã Tiền tố**, mọi mã giải mã duy nhất đều có một mã tiền tố tương ứng với cùng bộ độ dài từ mã (và do đó có cùng độ dài trung bình $L$). Vì vậy, chỉ cần chứng minh $C_{\mathrm{Huff}}$ tối ưu trong lớp các mã tiền tố $\mathcal{C}_{\mathrm{PF}}$ bằng quy nạp theo kích thước bảng chữ cái $m = |\mathcal{X}| \ge 2$.
>
> * **Cơ sở quy nạp ($m = 2$):** Mọi mã tiền tố trên $2$ ký hiệu đều có độ dài mỗi từ mã ít nhất là $1$ bit, nên $L(C) \ge p_1 \cdot 1 + p_2 \cdot 1 = 1 = L(C_{\mathrm{Huff}})$.
> * **Giả thiết quy nạp:** Giả sử mã Huffman đạt độ dài trung bình nhỏ nhất trên mọi phân phối xác suất có kích thước $m - 1$ ($m \ge 3$).
> * **Bước quy nạp ($m$):** Sắp xếp $p_1 \ge \dots \ge p_{m-1} \ge p_m$. Gọi $\mathcal{C}^*_{\mathrm{PF}}$ là lớp các mã tiền tố trên $\mathcal{X}$ mà hai từ mã $C(x_{m-1}) = w0$ và $C(x_m) = w1$ là anh em cùng độ dài. Theo **Tính chất Cấu trúc của Mã Tiền tố Tối ưu**, giá trị cực tiểu của $L(C)$ trên toàn bộ $\mathcal{C}_{\mathrm{PF}}$ bằng giá trị cực tiểu trên $\mathcal{C}^*_{\mathrm{PF}}$.
>
> Mỗi mã $C \in \mathcal{C}^*_{\mathrm{PF}}$ tương ứng $1-1$ với một mã tiền tố $C'$ trên bảng chữ cái rút gọn $\mathcal{X}' = \{x_1, \dots, x_{m-2}, x^*\}$ (với xác suất $p^* = p_{m-1} + p_m$) bằng cách thay cặp anh em $\{w0, w1\}$ bởi từ mã cha $C'(x^*) = w$ có độ dài $l'(x^*) = l(x_{m-1}) - 1 = l(x_m) - 1$. Liên hệ giữa độ dài trung bình của $C$ và $C'$ là:
> $$\begin{aligned}
> L(C) &= \sum_{i=1}^{m-2} p_i l(x_i) + p_{m-1}\big(l'(x^*) + 1\big) + p_m\big(l'(x^*) + 1\big) \\
> &= \sum_{i=1}^{m-2} p_i l'(x_i) + (p_{m-1} + p_m)l'(x^*) + (p_{m-1} + p_m) \\
> &= L(C') + p_{m-1} + p_m.
> \end{aligned}$$
> Vì số hạng $p_{m-1} + p_m$ không phụ thuộc vào cách chọn mã, bài toán cực tiểu hóa $L(C)$ trên $\mathcal{C}^*_{\mathrm{PF}}$ tương đương hoàn toàn với bài toán cực tiểu hóa $L(C')$ trên $\mathcal{X}'$. Theo giả thiết quy nạp, $L(C')$ đạt cực tiểu khi $C' = C'_{\mathrm{Huff}}$, kéo theo $L(C)$ đạt cực tiểu khi $C = C_{\mathrm{Huff}}$.
>
> Cuối cùng, vì $C_{\mathrm{SF}} \in \mathcal{C}_{\mathrm{PF}}$ nên $H(X) \le L(C_{\mathrm{Huff}}) \le L(C_{\mathrm{SF}}) < H(X) + 1$ theo **Tính Tồn tại và Cận Hai phía của Mã Shannon–Fano**.

> [!rem] (Tính Không Duy nhất của Cây Mã Huffman)
> Bộ từ mã Huffman không nhất thiết duy nhất vì tại mỗi bước gộp, việc gán nhãn $0$ và $1$ cho hai nhánh con có thể hoán đổi cho nhau, hoặc khi xảy ra trường hợp bằng nhau về xác suất ($p^* = p_i$), thứ tự chọn cặp gộp có thể khác nhau. Dù tất cả các mã Huffman đều đạt cùng một độ dài trung bình nhỏ nhất $L(C_{\mathrm{Huff}})$, việc ưu tiên gộp các đỉnh có độ sâu thấp hơn khi trùng xác suất giúp giảm phương sai độ dài từ mã $\operatorname{Var}(l(X))$, làm ổn định lưu lượng bit đầu ra.

> [!prp] (Giảm Khoản phạt Làm tròn bằng Mã hóa Khối Biến thiên)
> Cho nguồn rời rạc không nhớ $X_1, \dots, X_N \overset{\text{i.i.d.}}{\sim} P_X$ trên bảng chữ cái hữu hạn $\mathcal{X}$. Nếu gom $N$ ký tự liên tiếp thành một siêu ký tự $X^N = (X_1, \dots, X_N) \in \mathcal{X}^N$ và áp dụng mã Huffman (hoặc Shannon–Fano) trên phân phối đồng thời $P_{X^N}$, thì độ dài trung bình trên mỗi ký tự nguồn $\frac{1}{N} L(C_N)$ thỏa mãn:
> $$H(X) \le \frac{1}{N} L(C_N) < H(X) + \frac{1}{N}.$$

> [!prf]
> Áp dụng **Tính Tối ưu của Mã Huffman** cho biến ngẫu nhiên khối $X^N \in \mathcal{X}^N$:
> $$H(X_1, \dots, X_N) \le L(C_N) < H(X_1, \dots, X_N) + 1.$$
> Vì $X_1, \dots, X_N$ độc lập và cùng phân phối $P_X$, theo trường hợp đạt dấu bằng của **Tính Bán cộng của Entropy Đồng thời**, ta có $H(X_1, \dots, X_N) = \sum_{i=1}^N H(X_i) = N\,H(X)$. Thay vào bất đẳng thức trên và chia cả ba vế cho $N > 0$:
> $$H(X) \le \frac{1}{N} L(C_N) < H(X) + \frac{1}{N}.$$

> [!obs] (Rào cản Độ phức tạp và Động cơ Chuyển sang Mã hóa Nguồn Khối Độ dài Cố định)
> Mặc dù việc mã hóa tiền tố theo khối $N$ ký tự đưa tốc độ nén trung bình $\frac{1}{N}L(C_N)$ hội tụ về cận dưới cơ bản $H(X)$ với sai số $\mathcal{O}(1/N)$ mà vẫn bảo đảm giải mã không lỗi tuyệt đối, phương pháp này bộc lộ hai hạn chế thực tế khi $N$ lớn:
> 1. **Bùng nổ độ phức tạp không gian và thời gian:** Kích thước bảng chữ cái mở rộng $|\mathcal{X}|^N$ tăng theo hàm mũ theo $N$, khiến việc ước lượng phân phối đồng thời $P_{X^N}$ và xây dựng cây Huffman (đòi hỏi sắp xếp $|\mathcal{X}|^N$ xác suất) trở nên bất khả thi về mặt tính toán.
> 2. **Dao động tốc độ đầu ra:** Độ dài từ mã đầu ra biến thiên liên tục giữa các khối, gây khó khăn cho các hệ thống lưu trữ và truyền dẫn đồng bộ có băng thông cố định.
>
> Hai rào cản này dẫn trực tiếp đến mô hình **mã hóa nguồn khối độ dài cố định**, trong đó mọi khối độ dài $n$ được ánh xạ vào một tập chỉ số hữu hạn cố định $\{1, \dots, M\}$ (dùng đúng $R = \frac{1}{n}\log_2 M$ bit/ký tự) và đánh đổi một xác suất lỗi khối $P_e^{(n)}$ hội tụ về $0$ trên các chuỗi không điển hình.