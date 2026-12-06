
# Biểu diễn ảnh số, toán tử rời rạc và không gian đặc trưng cục bộ

> [!def] Ảnh mức xám rời rạc và miền lân cận không gian
> Một ảnh mức xám hai chiều kích thước $M \times N$ được mô hình hóa dưới dạng một hàm rời rạc $I : \Omega \to \{0, 1, \dots, L-1\}$ trên lưới tọa độ $\Omega = \{0, 1, \dots, M-1\} \times \{0, 1, \dots, N-1\}$, trong đó $I(r, c)$ là cường độ mức xám tại hàng $r$, cột $c$ và $L = 2^B$ là số mức lượng tử hóa (với ảnh $8$-bit chuẩn, $L = 256$).
>
> Trong trích xuất đặc trưng không gian cục bộ, mỗi điểm ảnh tâm $(r_c, c_c) \in \Omega$ có mức xám $g_c = I(r_c, c_c)$ được khảo sát cùng một tập hợp các điểm lân cận trong cửa sổ địa phương nhằm nắm bắt cấu trúc vi mô (cạnh, góc, đốm sáng, độ nhám bề mặt) trước khi tổng hợp thành vector đặc trưng toàn cục hoặc phân vùng.

> [!def] Nội suy song tuyến tính (Bilinear Interpolation)
> Khi tọa độ lấy mẫu $(r_p, c_p) \in [0, M-1] \times [0, N-1]$ không rơi vào nút lưới nguyên, đặt $r_0 = \lfloor r_p \rfloor$, $c_0 = \lfloor c_p \rfloor$, $r_1 = \min(r_0 + 1, M - 1)$, $c_1 = \min(c_0 + 1, N - 1)$, cùng các phần dư tọa độ $\alpha = r_p - r_0 \in [0, 1)$ và $\beta = c_p - c_0 \in [0, 1)$. Giá trị mức xám nội suy $I(r_p, c_p)$ được xác định bởi tổ hợp tuyến tính theo hai trục từ bốn điểm nút lưới bao quanh:
>
> $$
> I(r_p, c_p) = (1 - \alpha)(1 - \beta) I(r_0, c_0) + (1 - \alpha)\beta I(r_0, c_1) + \alpha(1 - \beta) I(r_1, c_0) + \alpha\beta I(r_1, c_1).
> $$

> [!prp] Tính lồi và tính bảo toàn cận của nội suy song tuyến tính
> Tại mọi điểm $(r_p, c_p) \in [0, M-1] \times [0, N-1]$, giá trị nội suy song tuyến tính $I(r_p, c_p)$ là một tổ hợp lồi của bốn điểm nút lưới lân cận, do đó luôn thỏa mãn
>
> $$
> \min_{i, j \in \{0, 1\}} I(r_i, c_j) \le I(r_p, c_p) \le \max_{i, j \in \{0, 1\}} I(r_i, c_j).
> $$
>
> Đặc biệt, nếu ảnh có cường độ không đổi $I(r_i, c_j) = g_0$ trên ô lưới cục bộ thì $I(r_p, c_p) = g_0$.

> [!prf]
> Ký hiệu bốn trọng số $w_{00} = (1 - \alpha)(1 - \beta)$, $w_{01} = (1 - \alpha)\beta$, $w_{10} = \alpha(1 - \beta)$ và $w_{11} = \alpha\beta$. Vì $\alpha, \beta \in [0, 1)$ nên $w_{ij} \ge 0$ với mọi $i, j \in \{0, 1\}$. Cộng bốn trọng số lại ta thu được
>
> $$
> \sum_{i=0}^1 \sum_{j=0}^1 w_{ij} = (1 - \alpha)(1 - \beta + \beta) + \alpha(1 - \beta + \beta) = (1 - \alpha) + \alpha = 1.
> $$
>
> Do đó $I(r_p, c_p) = \sum_{i,j} w_{ij} I(r_i, c_j)$ là một tổ hợp lồi. Đặt $m = \min_{i,j} I(r_i, c_j)$ và $M_{\max} = \max_{i,j} I(r_i, c_j)$, vì $w_{ij} \ge 0$ nên
>
> $$
> m = m \sum_{i,j} w_{ij} \le \sum_{i,j} w_{ij} I(r_i, c_j) \le M_{\max} \sum_{i,j} w_{ij} = M_{\max}.
> $$
>
> Khi $I(r_i, c_j) = g_0$ với mọi $i, j \in \{0, 1\}$, hai cận trùng nhau ($m = M_{\max} = g_0$) kéo theo $I(r_p, c_p) = g_0$.

> [!obs] Ba trục tiếp cận trích xuất đặc trưng không gian cục bộ
> Các bộ mô tả đặc trưng thủ công (handcrafted descriptors) kinh điển trên lưới ảnh 2D tiếp cận cấu trúc cục bộ theo ba cơ chế toán học bổ trợ lẫn nhau:
> - **Mã hóa dấu chênh lệch cường độ (LBP):** Lượng tử hóa nhị phân quan hệ thứ tự giữa điểm ảnh tâm và các lân cận tròn xung quanh, từ đó đạt tính bất biến cao trước biến đổi chiếu sáng đơn điệu.
> - **Phân bố hướng đạo hàm bậc nhất (HOG):** Đo lường biên độ và góc của vector gradient rời rạc, tập trung nắm bắt hình dạng và đường biên vĩ mô của đối tượng.
> - **Thống kê đồng xuất hiện bậc hai (GLCM):** Xây dựng phân phối xác suất đồng thời của các cặp mức xám theo khoảng cách và hướng dịch chuyển, đặc trưng cho kết cấu bề mặt lặp lại.

# Mẫu nhị phân cục bộ (LBP)

> [!def] Toán tử LBP cơ bản và đa tỉ lệ ($\text{LBP}_{P,R}$)
> Cho điểm ảnh tâm $(r_c, c_c)$ có mức xám $g_c = I(r_c, c_c)$, bán kính thực $R > 0$ và số điểm lấy mẫu $P \in \mathbb{Z}^+$. Các điểm lân cận $p \in \{0, 1, \dots, P-1\}$ phân bố đều trên đường tròn tâm $(r_c, c_c)$ bán kính $R$ tại các tọa độ:
>
> $$
> (r_p, c_p) = \big(r_c - R\sin(2\pi p / P), \, c_c + R\cos(2\pi p / P)\big).
> $$
>
> Mức xám $g_p = I(r_p, c_p)$ được lấy trực tiếp nếu $(r_p, c_p) \in \Omega$ hoặc tính qua nội suy song tuyến tính nếu tọa độ không nguyên. Toán tử mẫu nhị phân cục bộ $\text{LBP}_{P,R}$ được định nghĩa bởi
>
> $$
> \text{LBP}_{P,R}(r_c, c_c) = \sum_{p=0}^{P-1} s(g_p - g_c) \, 2^p, \qquad \text{với} \quad s(z) = \begin{cases} 1, & z \ge 0, \\ 0, & z < 0. \end{cases}
> $$
>
> Với lân cận vuông $3 \times 3$ ($P = 8, R = 1$) đánh số ngược chiều kim đồng hồ bắt đầu từ vị trí bên phải ($p = 0$), quy ước chỉ số $p$ và trọng số $2^p$ được biểu diễn bởi
>
> $$
> \text{Chỉ số } p: \quad \begin{array}{|c|c|c|} \hline 3 & 2 & 1 \\ \hline 4 & \text{tâm} & 0 \\ \hline 5 & 6 & 7 \\ \hline \end{array} \qquad \qquad \text{Trọng số } 2^p: \quad \begin{array}{|c|c|c|} \hline 8 & 4 & 2 \\ \hline 16 & \text{tâm} & 1 \\ \hline 32 & 64 & 128 \\ \hline \end{array}
> $$
>
> Khi đó $\text{LBP}_{8,1}$ nhận $2^8 = 256$ giá trị nguyên trong đoạn $[0, 255]$.

> [!prp] Tính bất biến của LBP dưới phép biến đổi mức xám đơn điệu tăng
> Cho $f : \mathbb{R} \to \mathbb{R}$ là một hàm tăng ngặt trên miền giá trị mức xám ($u < v \implies f(u) < f(v)$). Nếu biến đổi ảnh $I$ thành $I'(r, c) = f(I(r, c))$, thì tại mọi điểm ảnh bên trong mà các điểm lấy mẫu $p = 0, \dots, P-1$ đều nằm trên nút lưới nguyên, mã $\text{LBP}_{P,R}$ hoàn toàn bất biến:
>
> $$
> \text{LBP}_{P,R}^{(I')}(r_c, c_c) = \text{LBP}_{P,R}^{(I)}(r_c, c_c).
> $$

> [!prf]
> Tại điểm ảnh tâm $(r_c, c_c)$ và mỗi điểm lân cận thứ $p$ có tọa độ lưới nguyên, mức xám sau biến đổi là $g'_c = f(g_c)$ và $g'_p = f(g_p)$. Xét hai trường hợp của hiệu $g_p - g_c$:
> - Nếu $g_p - g_c \ge 0$, tức $g_p \ge g_c$, tính đơn điệu tăng của $f$ suy ra $f(g_p) \ge f(g_c) \iff g'_p - g'_c \ge 0$, do đó $s(g'_p - g'_c) = 1 = s(g_p - g_c)$.
> - Nếu $g_p - g_c < 0$, tức $g_p < g_c$, tính tăng ngặt của $f$ suy ra $f(g_p) < f(g_c) \iff g'_p - g'_c < 0$, do đó $s(g'_p - g'_c) = 0 = s(g_p - g_c)$.
>
> Vì mọi bit $b'_p = s(g'_p - g'_c)$ trùng khít với $b_p = s(g_p - g_c)$ với mọi $p = 0, \dots, P-1$, tổng trọng số $\sum_{p=0}^{P-1} b'_p 2^p$ giữ nguyên giá trị.

> [!def] Độ đo tương phản cục bộ ($C_{P,R}$) và phân rã dấu – biên độ
> Mọi chênh lệch mức xám $d_p = g_p - g_c$ phân rã thành hai thành phần độc lập là dấu hiệu $b_p = s(d_p) \in \{0, 1\}$ và độ lớn $m_p = |d_p| \ge 0$. Do toán tử $\text{LBP}_{P,R}$ chỉ mã hóa phần dấu $b_p$, đại lượng tương phản cục bộ $C_{P,R}$ được định nghĩa để bổ sung thông tin biên độ:
>
> $$
> C_{P,R}(r_c, c_c) = \frac{1}{|S_+|} \sum_{p \in S_+} g_p - \frac{1}{|S_-|} \sum_{p \in S_-} g_p,
> $$
>
> trong đó $S_+ = \{p \in \{0, \dots, P-1\} : g_p \ge g_c\}$ và $S_- = \{p \in \{0, \dots, P-1\} : g_p < g_c\}$ (quy ước $C_{P,R} = 0$ nếu $S_- = \emptyset$).

> [!prp] Tính đồng biến tuyến tính của độ tương phản cục bộ
> Xét phép biến đổi affine cường độ sáng $I'(r, c) = \alpha I(r, c) + \beta$ với $\alpha > 0$ và $\beta \in \mathbb{R}$. Khi đó với mọi điểm ảnh bên trong:
> 1. $\text{LBP}_{P,R}^{(I')}(r_c, c_c) = \text{LBP}_{P,R}^{(I)}(r_c, c_c)$.
> 2. $C_{P,R}^{(I')}(r_c, c_c) = \alpha \, C_{P,R}^{(I)}(r_c, c_c)$.

> [!prf]
> 1. Hàm $f(u) = \alpha u + \beta$ với $\alpha > 0$ là hàm tăng ngặt trên $\mathbb{R}$, đồng thời tính tuyến tính của nội suy song tuyến tính bảo toàn $I'(r_p, c_p) = \alpha I(r_p, c_p) + \beta$ ngay cả khi $(r_p, c_p)$ không nguyên. Do đó $g'_p - g'_c = \alpha(g_p - g_c)$ có cùng dấu với $g_p - g_c$ với mọi $p$, kéo theo mã LBP bất biến và hai tập chỉ số $S'_+ = S_+$, $S'_- = S_-$ không đổi.
> 2. Khi $S_- = \emptyset$, cả hai vế đều bằng $0$. Khi $S_- \ne \emptyset$ (và $S_+ \ne \emptyset$), thay $g'_p = \alpha g_p + \beta$ vào định nghĩa của $C_{P,R}^{(I')}$ cho
>
> $$
> \begin{aligned}
> C_{P,R}^{(I')}(r_c, c_c) &= \frac{1}{|S_+|} \sum_{p \in S_+} (\alpha g_p + \beta) - \frac{1}{|S_-|} \sum_{p \in S_-} (\alpha g_p + \beta) \\
> &= \left(\frac{\alpha}{|S_+|} \sum_{p \in S_+} g_p + \beta\right) - \left(\frac{\alpha}{|S_-|} \sum_{p \in S_-} g_p + \beta\right) \\
> &= \alpha \left(\frac{1}{|S_+|} \sum_{p \in S_+} g_p - \frac{1}{|S_-|} \sum_{p \in S_-} g_p\right) = \alpha \, C_{P,R}^{(I)}(r_c, c_c).
> \end{aligned}
> $$

> [!def] Độ đo tính đồng nhất, Uniform LBP ($\text{LBP}_{P,R}^{u2}$) và bất biến xoay ($\text{LBP}_{P,R}^{ri}, \text{LBP}_{P,R}^{riu2}$)
> Ký hiệu chuỗi nhị phân vòng tròn của điểm ảnh tâm là $b = (b_0, b_1, \dots, b_{P-1}) \in \{0, 1\}^P$ với $b_p = s(g_p - g_c)$.
> 1. **Độ đo tính đồng nhất (Uniformity measure):** Hàm $U(\text{LBP}_{P,R})$ đếm tổng số lần chuyển bit ($0 \leftrightarrow 1$) khi duyệt khép kín một chu trình quanh tâm:
>
> $$
> U(\text{LBP}_{P,R}) = |b_{P-1} - b_0| + \sum_{p=1}^{P-1} |b_p - b_{p-1}|.
> $$
>
> 2. **Biến thể Uniform LBP ($\text{LBP}_{P,R}^{u2}$):** Các mẫu thỏa mãn $U(\text{LBP}_{P,R}) \le 2$ được gọi là mẫu đồng nhất (uniform patterns — đại diện cho các cấu trúc hình học cơ bản như vùng phẳng, cạnh thẳng, góc, đầu mút) và mỗi mẫu nhận một nhãn riêng biệt; toàn bộ các mẫu không đồng nhất ($U > 2$) được gộp chung vào một nhãn duy nhất.
> 3. **Toán tử dịch vòng bit và biến thể bất biến xoay ($\text{LBP}_{P,R}^{ri}$ và $\text{LBP}_{P,R}^{riu2}$):** Gọi $\operatorname{ROR}(x, i)$ ($0 \le i < P$) là phép dịch vòng phải $i$ bit trên biểu diễn nhị phân $P$-bit của số nguyên $x = \sum_{p=0}^{P-1} b_p 2^p$, tức $\operatorname{ROR}\big(\sum_{p=0}^{P-1} b_p 2^p, i\big) = \sum_{p=0}^{P-1} b_{(p + i) \bmod P} 2^p$. Biến thể bất biến xoay được định nghĩa bởi
>
> $$
> \text{LBP}_{P,R}^{ri} = \min_{0 \le i < P} \operatorname{ROR}(\text{LBP}_{P,R}, i).
> $$
>
> Khi kết hợp đồng thời hai tiêu chuẩn, biến thể $\text{LBP}_{P,R}^{riu2}$ gán nhãn bằng tổng số bit $1$ nếu $U(\text{LBP}_{P,R}) \le 2$, và gán nhãn bằng $P + 1$ nếu $U(\text{LBP}_{P,R}) > 2$:
>
> $$
> \text{LBP}_{P,R}^{riu2} = \begin{cases} \sum_{p=0}^{P-1} b_p, & U(\text{LBP}_{P,R}) \le 2, \\ P + 1, & U(\text{LBP}_{P,R}) > 2. \end{cases}
> $$

> [!thm] Lực lượng không gian nhãn của các biến thể Uniform LBP
> Với $P \ge 2$ điểm lấy mẫu trên đường tròn:
> 1. Giá trị của $U(\text{LBP}_{P,R})$ luôn là một số nguyên chẵn thuộc $\{0, 2, 4, \dots, 2\lfloor P/2 \rfloor\}$.
> 2. Số lượng mẫu nhị phân $P$-bit thỏa mãn $U \le 2$ đúng bằng $P(P - 1) + 2$, do đó biến thể $\text{LBP}_{P,R}^{u2}$ tạo ra không gian đặc trưng gồm $P(P - 1) + 3$ nhãn (khi $P = 8$, số chiều giảm từ $256$ xuống $59$).
> 3. Biến thể $\text{LBP}_{P,R}^{riu2}$ tạo ra không gian đặc trưng gồm $P + 2$ nhãn (khi $P = 8$, số chiều giảm xuống $10$).

> [!prf]
> 1. Với hai số nhị phân $u, v \in \{0, 1\}$, ta có đồng nhất thức $|u - v| = (u - v)^2 = u + v - 2uv \equiv u + v \pmod 2$. Lấy tổng theo mô-đun $2$ trên toàn bộ chu trình khép kín (với quy ước $b_P = b_0$):
>
> $$
> U(\text{LBP}_{P,R}) = \sum_{p=1}^P |b_p - b_{p-1}| \equiv \sum_{p=1}^P (b_p + b_{p-1}) = 2 \sum_{p=0}^{P-1} b_p \equiv 0 \pmod 2.
> $$
>
> Do đó $U(\text{LBP}_{P,R})$ luôn là số nguyên không âm chẵn.
>
> 2. Từ kết quả ý trên, điều kiện $U \le 2$ tương đương với $U = 0$ hoặc $U = 2$:
> - Nếu $U = 0$: mọi sai khác $|b_p - b_{p-1}| = 0$, kéo theo $b_0 = b_1 = \dots = b_{P-1}$. Có đúng $2$ chuỗi như vậy là $(0, 0, \dots, 0)$ và $(1, 1, \dots, 1)$.
> - Nếu $U = 2$: trên vòng tròn gồm $P$ vị trí chỉ có đúng $2$ điểm chuyển trạng thái ($0 \to 1$ và $1 \to 0$), nghĩa là các bit $1$ tạo thành một cung liên tiếp duy nhất có độ dài $k \in \{1, 2, \dots, P - 1\}$ và các bit $0$ tạo thành cung bù có độ dài $P - k$. Với mỗi độ dài $k$ cố định ($1 \le k \le P - 1$), chỉ số bắt đầu của cung bit $1$ có thể chọn tại bất kỳ vị trí nào trong $P$ vị trí trên vòng tròn, sinh ra $P$ chuỗi phân biệt (vì $1 \le k \le P - 1$, các phép dịch vòng của một cung độ dài $k$ đều cho $P$ chuỗi khác nhau). Lấy tổng theo $k$ từ $1$ đến $P - 1$ thu được $P(P - 1)$ chuỗi.
>
> Tổng số mẫu đồng nhất là $P(P - 1) + 2$. Cộng thêm $1$ nhãn duy nhất đại diện cho tập hợp các mẫu có $U \ge 4$ thu được $P(P - 1) + 3$ nhãn (với $P = 8$: $8 \times 7 + 3 = 59$).
>
> 3. Trong định nghĩa của $\text{LBP}_{P,R}^{riu2}$, tất cả các mẫu đồng nhất có cùng tổng số bit $1$ bằng $k \in \{0, 1, \dots, P\}$ đều được ánh xạ về chung nhãn $k$ (tạo ra $P + 1$ nhãn từ $0$ đến $P$), và toàn bộ nhóm không đồng nhất nhận nhãn $P + 1$, cho tổng cộng $P + 2$ nhãn (với $P = 8$: $8 + 2 = 10$).

> [!prp] Tính bất biến phép quay rời rạc của $\text{LBP}_{P,R}^{ri}$ và $\text{LBP}_{P,R}^{riu2}$
> Giả sử ảnh $I$ được quay quanh điểm tâm $(r_c, c_c)$ một góc bội của bước lấy mẫu $\phi_k = \frac{2\pi k}{P}$ ($k \in \mathbb{Z}$), làm hoán vị vòng tròn bộ mức xám lân cận $(g_0, \dots, g_{P-1}) \mapsto (g_{k \bmod P}, \dots, g_{(P-1+k) \bmod P})$. Khi đó hai toán tử $\text{LBP}_{P,R}^{ri}$ và $\text{LBP}_{P,R}^{riu2}$ hoàn toàn bất biến.

> [!prf]
> Dưới phép quay góc $\phi_k$, chuỗi bit tại điểm tâm biến đổi thành $b'_p = b_{(p+k) \bmod P}$ với mọi $p = 0, \dots, P-1$, tương ứng với mã số nguyên $x' = \operatorname{ROR}(x, k)$. Do nhóm các phép dịch vòng $\{\operatorname{ROR}(\cdot, i) : 0 \le i < P\}$ có tính chất đóng $\operatorname{ROR}(\operatorname{ROR}(x, k), i) = \operatorname{ROR}(x, (k + i) \bmod P)$, tập hợp ảnh của $x'$ qua mọi phép dịch vòng trùng khít với tập hợp ảnh của $x$:
>
> $$
> \{\operatorname{ROR}(x', i) : 0 \le i < P\} = \{\operatorname{ROR}(x, j) : 0 \le j < P\}.
> $$
>
> Suy ra giá trị cực tiểu $\text{LBP}_{P,R}^{ri}$ không đổi. Đồng thời, phép dịch vòng chỉ hoán vị thứ tự các số hạng trong tổng chu trình $U(\cdot)$ và tổng $\sum_{p=0}^{P-1} b_p$, nên $\text{LBP}_{P,R}^{riu2}$ cũng bất biến.

> [!def] Biểu diễn histogram không gian và khoảng cách Chi-square ($\chi^2$)
> Chia ảnh mã LBP thành lưới $G \times G$ vùng chữ nhật không chồng lấn $R_1, R_2, \dots, R_{G^2}$. Trên mỗi vùng $R_m$ gồm $|R_m|$ điểm ảnh với $K$ nhãn khả dĩ ($0, \dots, K-1$), histogram chuẩn hóa $h^{(m)} = (h_0^{(m)}, \dots, h_{K-1}^{(m)})^T$ được xác định bởi
>
> $$
> h_k^{(m)} = \frac{1}{|R_m|} \sum_{(r, c) \in R_m} \mathbb{I}\big(\text{Label}(r, c) = k\big), \qquad k = 0, \dots, K-1.
> $$
>
> Vector đặc trưng của toàn ảnh là phép nối $h = \big[(h^{(1)})^T, \dots, (h^{(G^2)})^T\big]^T \in \mathbb{R}^{G^2 K}$ (khi $G = 1$, ta thu được histogram toàn ảnh bảo toàn tính bất biến vị trí cho bài toán phân loại kết cấu). Độ sai khác giữa hai vector histogram $h$ và $h'$ được đo bằng khoảng cách Chi-square ($\chi^2$) hoặc độ tương đồng giao histogram ($K_\cap$):
>
> $$
> d_{\chi^2}(h, h') = \sum_{j=1}^{G^2 K} \frac{(h_j - h'_j)^2}{h_j + h'_j + \varepsilon}, \qquad K_\cap(h, h') = \sum_{j=1}^{G^2 K} \min(h_j, h'_j),
> $$
>
> trong đó $\varepsilon > 0$ là hằng số ổn định số học nhỏ tránh chia cho không.

> [!prp] Tính chất chặn và liên hệ của khoảng cách Chi-square trên histogram chuẩn hóa
> Xét hai histogram chuẩn hóa trên một vùng ($G = 1$, $\sum_{k=0}^{K-1} h_k = \sum_{k=0}^{K-1} h'_k = 1$, $h_k, h'_k \ge 0$) với quy ước $\frac{0^2}{0} = 0$ ($\varepsilon = 0$). Khi đó:
> 1. $d_{\chi^2}(h, h') = d_{\chi^2}(h', h) \ge 0$, và $d_{\chi^2}(h, h') = 0 \iff h = h'$.
> 2. $d_{\chi^2}(h, h') \le 2$, dấu bằng đạt được khi và chỉ khi hai histogram có giá rời nhau ($h_k h'_k = 0$ với mọi $k$).
> 3. Khoảng cách Chi-square bị chặn dưới bởi bình phương khoảng cách $L_1$ và chuẩn Euclid: $\frac{1}{2}\|h - h'\|_1^2 \le \frac{1}{2}\|h - h'\|_2^2 \le d_{\chi^2}(h, h')$.

> [!prf]
> 1. Tính đối xứng và không âm hiển nhiên do $(h_k - h'_k)^2 \ge 0$ và $h_k + h'_k \ge 0$. Tổng các số hạng không âm bằng $0$ khi và chỉ khi từng số hạng bằng $0$, tức $h_k = h'_k$ với mọi $k$.
> 2. Với mọi cặp số thực không âm $u, v \ge 0$ không đồng thời bằng $0$, ta có $(u - v)^2 = (u + v)^2 - 4uv \le (u + v)^2$, suy ra $\frac{(u - v)^2}{u + v} \le u + v$, dấu bằng xảy ra khi và chỉ khi $uv = 0$. Áp dụng cho từng thành phần $k$:
>
> $$
> d_{\chi^2}(h, h') = \sum_{k=0}^{K-1} \frac{(h_k - h'_k)^2}{h_k + h'_k} \le \sum_{k=0}^{K-1} (h_k + h'_k) = \sum_{k=0}^{K-1} h_k + \sum_{k=0}^{K-1} h'_k = 1 + 1 = 2,
> $$
>
> và dấu bằng đạt được khi và chỉ khi $h_k h'_k = 0$ với mọi $k = 0, \dots, K-1$.
> 3. Do $0 \le h_k, h'_k \le 1$, ta có $0 < h_k + h'_k \le 2$ tại mọi bin khác không, nên $\frac{(h_k - h'_k)^2}{h_k + h'_k} \ge \frac{1}{2}(h_k - h'_k)^2$. Cộng theo $k$ cho $d_{\chi^2}(h, h') \ge \frac{1}{2}\|h - h'\|_2^2$. Mặt khác, áp dụng bất đẳng thức Cauchy–Schwarz cho phân tích $|h_k - h'_k| = \frac{|h_k - h'_k|}{\sqrt{h_k + h'_k}} \cdot \sqrt{h_k + h'_k}$:
>
> $$
> \|h - h'\|_1^2 = \left(\sum_{k=0}^{K-1} |h_k - h'_k|\right)^2 \le \left(\sum_{k=0}^{K-1} \frac{(h_k - h'_k)^2}{h_k + h'_k}\right) \left(\sum_{k=0}^{K-1} (h_k + h'_k)\right) = 2 \, d_{\chi^2}(h, h'),
> $$
>
> suy ra $\frac{1}{2}\|h - h'\|_1^2 \le d_{\chi^2}(h, h')$.

# Biểu đồ hướng Gradient (HOG)

> [!def] Toán tử đạo hàm rời rạc, biên độ và hướng gradient
> Cho ảnh mức xám $I(r, c)$. Sử dụng bộ lọc đạo hàm trung tâm bậc nhất không làm mượt $D_x = [-1, 0, 1]$ và $D_y = [-1, 0, 1]^T$, hai thành phần gradient rời rạc tại điểm ảnh bên trong $(r, c)$ được xác định bởi
>
> $$
> G_x(r, c) = I(r, c + 1) - I(r, c - 1), \qquad G_y(r, c) = I(r + 1, c) - I(r - 1, c).
> $$
>
> Biên độ gradient $M(r, c)$ và góc hướng không dấu $\theta(r, c) \in [0, \pi)$ (hoặc có dấu $\theta_{\text{signed}}(r, c) \in [0, 2\pi)$) được tính bởi
>
> $$
> M(r, c) = \sqrt{G_x(r, c)^2 + G_y(r, c)^2}, \qquad \theta(r, c) = \operatorname{atan2}\big(G_y(r, c), G_x(r, c)\big) \bmod \pi.
> $$

> [!def] Phân hoạch ô (Cell), nội suy phiếu bầu song tuyến tính và chuẩn hóa khối (Block Normalization)
> Chia ảnh thành lưới các ô vuông không chồng lấn (cells) kích thước $C \times C$ pixel và chia miền góc $[0, \pi)$ thành $B$ bin đều nhau có độ rộng $\Delta\theta = \frac{\pi}{B}$ với tâm bin $\theta_b = \left(b + \frac{1}{2}\right)\Delta\theta$ ($b = 0, \dots, B-1$).
> 1. **Tích lũy phiếu bầu theo ô (Orientation Binning):** Mỗi điểm ảnh $(r, c)$ trong ô đóng góp trọng số bằng biên độ $M(r, c)$ vào hai bin góc kề cận có tâm $\theta_{b_1} \le \theta(r, c) < \theta_{b_2}$ (xét tuần hoàn mô-đun $\pi$ ở hai biên $[0, \pi)$) theo nội suy tuyến tính:
>
> $$
> w_{b_1} = M(r, c) \frac{\theta_{b_2} - \theta(r, c)}{\Delta\theta}, \qquad w_{b_2} = M(r, c) \frac{\theta(r, c) - \theta_{b_1}}{\Delta\theta},
> $$
>
> tạo thành vector histogram $h_{\text{cell}} \in \mathbb{R}^B$ cho mỗi ô.
> 2. **Chuẩn hóa theo khối chồng lấn (Block Normalization):** Gom $K_b \times K_b$ ô liền kề thành một khối (block), nối các vector ô thành vector khối $v \in \mathbb{R}^{K_b^2 B}$, và chuẩn hóa bằng một trong các lược đồ chuẩn hóa Dalal–Triggs (với hằng số chính quy hóa $\varepsilon > 0$ nhỏ):
> - **Chuẩn hóa $L_2$ ($L_2$-norm):** $\hat{v} = \frac{v}{\sqrt{\|v\|_2^2 + \varepsilon^2}}$.
> - **Chuẩn hóa $L_2$-Hys:** Tính $\hat{v}$ theo chuẩn $L_2$, cắt ngưỡng mọi thành phần vượt quá $\tau$ ($\tau = 0.2$: $\tilde{v}_i = \min(\hat{v}_i, \tau)$), sau đó chuẩn hóa lại lần hai $\hat{v}_{\text{Hys}} = \frac{\tilde{v}}{\sqrt{\|\tilde{v}\|_2^2 + \varepsilon^2}}$.
> - **Chuẩn hóa $L_1$-sqrt:** $\hat{v} = \sqrt{\frac{v}{\|v\|_1 + \varepsilon}}$ (lấy căn bậc hai từng tọa độ).
>
> Vector đặc trưng HOG toàn cục là phép nối các vector chuẩn hóa trên toàn bộ các khối trượt với bước nhảy $S_b$ ô.

> [!prp] Số chiều của vector đặc trưng HOG toàn cục
> Cho ảnh đầu vào kích thước $M \times N$ pixel chia thành các ô $C \times C$ pixel ($M, N$ chia hết cho $C$), tạo thành lưới $N_r \times N_c$ ô với $N_r = M / C$ và $N_c = N / C$. Nếu mỗi khối gồm $K_b \times K_b$ ô trượt với bước nhảy $S_b$ ô ($1 \le S_b \le K_b$) và mỗi ô có $B$ bin góc, thì tổng số chiều của vector đặc trưng HOG là
>
> $$
> D_{\text{HOG}} = \left(\left\lfloor \frac{N_r - K_b}{S_b} \right\rfloor + 1\right) \left(\left\lfloor \frac{N_c - K_b}{S_b} \right\rfloor + 1\right) K_b^2 B.
> $$

> [!prf]
> Theo chiều dọc gồm $N_r$ ô, một cửa sổ khối có độ dài $K_b$ ô trượt từ vị trí $0$ đến vị trí lớn nhất $t_{\max}$ thỏa mãn $t_{\max} + K_b \le N_r$, với bước nhảy $S_b$ ô. Số vị trí hợp lệ theo chiều dọc là $\left\lfloor \frac{N_r - K_b}{S_b} \right\rfloor + 1$. Tương tự, số vị trí hợp lệ của khối theo chiều ngang là $\left\lfloor \frac{N_c - K_b}{S_b} \right\rfloor + 1$. Mỗi khối chứa $K_b^2$ ô và mỗi ô đóng góp $B$ giá trị histogram, nên mỗi khối sinh ra một vector con có kích thước $K_b^2 B$. Nhân số lượng khối trên toàn lưới với số chiều mỗi khối thu được công thức $D_{\text{HOG}}$ (ví dụ chuẩn của Dalal–Triggs cho cửa sổ $128 \times 64$ với $C = 8$, $K_b = 2$, $S_b = 1$, $B = 9$ cho $N_r = 16, N_c = 8 \implies D_{\text{HOG}} = 15 \times 7 \times 4 \times 9 = 3\,780$).

> [!prp] Tính bất biến của HOG chuẩn hóa $L_2$ và $L_1$-sqrt dưới biến đổi tuyến tính độ tương phản cục bộ
> Xét phép biến đổi tuyến tính cường độ sáng $I'(r, c) = \alpha I(r, c) + \beta$ với $\alpha > 0$ và $\beta \in \mathbb{R}$ hằng số trên phạm vi một khối HOG. Khi bỏ qua hằng số chính quy hóa $\varepsilon \to 0$, vector đặc trưng HOG chuẩn hóa $\hat{v}'$ theo chuẩn $L_2$ hoặc $L_1$-sqrt trên khối đó trùng khít với vector gốc $\hat{v}$:
>
> $$
> \hat{v}' = \hat{v}.
> $$

> [!prf]
> Tính các thành phần gradient rời rạc của ảnh sau biến đổi $I'$:
>
> $$
> G'_x(r, c) = (\alpha I(r, c + 1) + \beta) - (\alpha I(r, c - 1) + \beta) = \alpha G_x(r, c),
> $$
>
> $$
> G'_y(r, c) = (\alpha I(r + 1, c) + \beta) - (\alpha I(r - 1, c) + \beta) = \alpha G_y(r, c).
> $$
>
> Vì $\alpha > 0$, góc hướng gradient không đổi ($\theta'(r, c) = \theta(r, c)$), còn biên độ gradient nhân thêm hệ số $\alpha$:
>
> $$
> M'(r, c) = \sqrt{(\alpha G_x(r, c))^2 + (\alpha G_y(r, c))^2} = \alpha M(r, c).
> $$
>
> Do phép tích lũy phiếu bầu theo góc chỉ phụ thuộc vào $\theta(r, c)$ và tuyến tính theo biên độ $M(r, c)$, vector khối trước chuẩn hóa biến đổi thành $v' = \alpha v$ (với các phần tử $v_i \ge 0$).
> - Đối với chuẩn hóa $L_2$ (khi $\varepsilon \to 0$):
>
> $$
> \hat{v}' = \frac{v'}{\|v'\|_2} = \frac{\alpha v}{\|\alpha v\|_2} = \frac{\alpha v}{\alpha \|v\|_2} = \hat{v}.
> $$
>
> - Đối với chuẩn hóa $L_1$-sqrt (khi $\varepsilon \to 0$):
>
> $$
> \hat{v}'_i = \sqrt{\frac{v'_i}{\|v'\|_1}} = \sqrt{\frac{\alpha v_i}{\alpha \|v\|_1}} = \sqrt{\frac{v_i}{\|v\|_1}} = \hat{v}_i.
> $$

> [!obs] Ý nghĩa của hướng gradient không dấu $[0, \pi)$ và tiền xử lý Gamma
> - **Hướng không dấu vs. có dấu:** Lấy góc mô-đun $\pi$ ($\theta$ và $\theta + \pi$ gộp chung một bin) giúp HOG bất biến trước sự đảo ngược độ tương phản giữa tiền cảnh và hậu cảnh (ví dụ đối tượng sáng trên nền tối và đối tượng tối trên nền sáng có cùng đường biên hình dạng). Ngược lại, trong nhận dạng ký tự hoặc phân tích hướng dòng chảy mà chiều sáng tối mang thông tin phân biệt, ta dùng góc có dấu trong $[0, 2\pi)$.
> - **Tác dụng của nén Gamma cục bộ:** Biến đổi căn bậc hai $I \mapsto \sqrt{I}$ trước khi tính gradient biến sai phân $I(r, c+1) - I(r, c-1) \approx \frac{\Delta I}{2\sqrt{I}}$, tương đương chuẩn hóa biến thiên cường độ theo căn bậc hai mức sáng nền (luật Weber–Fechner), giúp giảm nhiễu ở vùng sáng gắt và tăng độ nhạy biên ở vùng tối.

# Ma trận đồng xuất hiện mức xám (GLCM)

> [!def] Lượng tử hóa mức xám và ma trận đồng xuất hiện có hướng ($C_\Delta$)
> Cho ảnh rời rạc $I$ kích thước $M \times N$ đã được lượng tử hóa về $N_g$ mức xám $\{0, 1, \dots, N_g - 1\}$, và một vector dịch chuyển không gian $\Delta = (\Delta r, \Delta c) \in \mathbb{Z}^2 \setminus \{(0, 0)\}$ (thường tham số hóa qua khoảng cách $d \in \mathbb{Z}^+$ và góc hướng $\theta \in \{0^\circ, 45^\circ, 90^\circ, 135^\circ\}$ tương ứng với $\Delta \in \{(0, d), (-d, d), (-d, 0), (-d, -d)\}$). Ma trận tần suất đồng xuất hiện có hướng $C_\Delta \in \mathbb{R}^{N_g \times N_g}$ có phần tử ở hàng $i$, cột $j$ bằng số cặp điểm ảnh cách nhau vector $\Delta$ lần lượt mang mức xám $i$ và $j$:
>
> $$
> C_\Delta(i, j) = \sum_{r=0}^{M-1} \sum_{c=0}^{N-1} \mathbb{I}\big(I(r, c) = i \ \text{và} \ I(r + \Delta r, c + \Delta c) = j\big), \qquad i, j \in \{0, \dots, N_g - 1\},
> $$
>
> trong đó tổng chỉ lấy trên các cặp tọa độ $(r, c)$ và $(r + \Delta r, c + \Delta c)$ cùng nằm trong miền ảnh $\Omega$.

> [!def] Ma trận xác suất đồng xuất hiện đối xứng ($P$) và các phân phối biên
> Để loại bỏ sự phụ thuộc chiều xuôi/ngược của vector dịch chuyển $\Delta$, ma trận đối xứng hóa $C_{\text{sym}} = C_\Delta + C_{-\Delta} = C_\Delta + C_\Delta^T$ được chuẩn hóa về tổng xác suất bằng $1$:
>
> $$
> P(i, j) = \frac{C_\Delta(i, j) + C_\Delta(j, i)}{\sum_{u=0}^{N_g - 1} \sum_{v=0}^{N_g - 1} \big(C_\Delta(u, v) + C_\Delta(v, u)\big)}.
> $$
>
> Từ ma trận xác suất đồng thời $P = (P(i, j)) \in \mathbb{R}^{N_g \times N_g}$, xác định các phân phối xác suất dẫn xuất sau:
> 1. **Phân phối xác suất biên:** $p_x(i) = \sum_{j=0}^{N_g - 1} P(i, j)$ và $p_y(j) = \sum_{i=0}^{N_g - 1} P(i, j)$.
> 2. **Phân phối xác suất tổng ($x + y$):** $p_{x+y}(k) = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} P(i, j) \, \mathbb{I}(i + j = k)$ với $k \in \{0, 1, \dots, 2N_g - 2\}$.
> 3. **Phân phối xác suất hiệu tuyệt đối ($|x - y|$):** $p_{|x-y|}(k) = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} P(i, j) \, \mathbb{I}(|i - j| = k)$ với $k \in \{0, 1, \dots, N_g - 1\}$.

> [!prp] Tính chất đại số và xác suất của ma trận GLCM đối xứng
> Cho ma trận xác suất đồng xuất hiện đối xứng $P \in \mathbb{R}^{N_g \times N_g}$. Khi đó:
> 1. $P^T = P$, hai phân phối biên trùng nhau ($p_x(i) = p_y(i)$ với mọi $i$), do đó kỳ vọng biên và phương sai biên bằng nhau: $\mu_x = \mu_y = \sum_{i=0}^{N_g - 1} i \, p_x(i)$ và $\sigma_x^2 = \sigma_y^2 = \sum_{i=0}^{N_g - 1} (i - \mu_x)^2 p_x(i)$.
> 2. Mọi mô-men bậc $m \ge 1$ của sai khác mức xám $|i - j|$ tính trên phân phối đồng thời $P(i, j)$ đều rút gọn về mô-men một chiều trên $p_{|x-y|}(k)$:
>
> $$
> \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} |i - j|^m P(i, j) = \sum_{k=0}^{N_g - 1} k^m \, p_{|x-y|}(k).
> $$

> [!prf]
> 1. Từ định nghĩa chuẩn hóa đối xứng, tử số thỏa mãn $C_\Delta(i, j) + C_\Delta(j, i) = C_\Delta(j, i) + C_\Delta(i, j)$ nên $P(i, j) = P(j, i)$, tức $P^T = P$. Do đó với mọi $i \in \{0, \dots, N_g - 1\}$:
>
> $$
> p_x(i) = \sum_{j=0}^{N_g - 1} P(i, j) = \sum_{j=0}^{N_g - 1} P(j, i) = p_y(i),
> $$
>
> kéo theo $\mu_x = \mu_y$ và $\sigma_x^2 = \sigma_y^2$.
>
> 2. Phân hoạch tập hợp toàn bộ $N_g^2$ cặp chỉ số $(i, j)$ theo giá trị $k = |i - j| \in \{0, 1, \dots, N_g - 1\}$:
>
> $$
> \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} |i - j|^m P(i, j) = \sum_{k=0}^{N_g - 1} \sum_{|i - j| = k} k^m P(i, j) = \sum_{k=0}^{N_g - 1} k^m \left(\sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} P(i, j) \mathbb{I}(|i - j| = k)\right) = \sum_{k=0}^{N_g - 1} k^m p_{|x-y|}(k).
> $$

> [!def] Hệ thống đặc trưng kết cấu bậc hai của Haralick
> Từ ma trận xác suất đồng xuất hiện đối xứng $P \in \mathbb{R}^{N_g \times N_g}$, các đặc trưng kết cấu cốt lõi của Haralick được định nghĩa bởi:
> 1. **Năng lượng / Mô-men góc bậc hai (Energy / Angular Second Moment — ASM):**
>
> $$
> f_{\text{ASM}} = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} P(i, j)^2, \qquad f_{\text{Energy}} = \sqrt{f_{\text{ASM}}}.
> $$
>
> 2. **Độ tương phản (Contrast):**
>
> $$
> f_{\text{Contrast}} = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} (i - j)^2 P(i, j) = \sum_{k=0}^{N_g - 1} k^2 p_{|x-y|}(k).
> $$
>
> 3. **Độ bất đồng nhất (Dissimilarity):**
>
> $$
> f_{\text{Dissimilarity}} = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} |i - j| \, P(i, j) = \sum_{k=0}^{N_g - 1} k \, p_{|x-y|}(k).
> $$
>
> 4. **Độ đồng nhất / Mô-men sai khác nghịch đảo (Homogeneity / Inverse Difference Moment — IDM):**
>
> $$
> f_{\text{Homogeneity}} = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} \frac{P(i, j)}{1 + (i - j)^2} = \sum_{k=0}^{N_g - 1} \frac{p_{|x-y|}(k)}{1 + k^2}.
> $$
>
> 5. **Entropy kết cấu (Entropy):**
>
> $$
> f_{\text{Entropy}} = -\sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} P(i, j) \ln P(i, j) \qquad (\text{quy ước } 0 \ln 0 = 0).
> $$
>
> 6. **Tương quan mức xám (Correlation):**
>
> $$
> f_{\text{Correlation}} = \sum_{i=0}^{N_g - 1} \sum_{j=0}^{N_g - 1} \frac{(i - \mu_x)(j - \mu_x)}{\sigma_x^2} P(i, j) \qquad (\sigma_x > 0).
> $$
>
> 7. **Trung bình tổng và Phương sai tổng (Sum Average & Sum Variance):**
>
> $$
> f_{\text{SumAvg}} = \sum_{k=0}^{2N_g - 2} k \, p_{x+y}(k) = 2\mu_x, \qquad f_{\text{SumVar}} = \sum_{k=0}^{2N_g - 2} (k - f_{\text{SumAvg}})^2 p_{x+y}(k).
> $$

> [!thm] Các bất đẳng thức chặn và đặc trưng cực trị của hệ thống Haralick
> Với mọi ma trận xác suất đồng xuất hiện đối xứng $P \in \mathbb{R}^{N_g \times N_g}$ ($N_g \ge 2$, $\sum_{i,j} P(i, j) = 1$, $P(i, j) \ge 0$):
> 1. **Chặn của ASM và Entropy:** $\frac{1}{N_g^2} \le f_{\text{ASM}} \le 1$ và $0 \le f_{\text{Entropy}} \le 2\ln N_g$. Cận dưới của $f_{\text{ASM}}$ và cận trên của $f_{\text{Entropy}}$ đạt được khi và chỉ khi $P(i, j) = \frac{1}{N_g^2}$ với mọi $i, j$ (kết cấu nhiễu trắng đều hoàn toàn ngẫu nhiên); ngược lại, $f_{\text{ASM}} = 1$ và $f_{\text{Entropy}} = 0$ khi và chỉ khi toàn bộ khối lượng xác suất tập trung vào một phần tử duy nhất.
> 2. **Chặn của Độ tương phản, Độ bất đồng nhất và Độ đồng nhất:**
>
> $$
> 0 \le f_{\text{Dissimilarity}} \le N_g - 1, \qquad 0 \le f_{\text{Contrast}} \le (N_g - 1)^2, \qquad \frac{1}{1 + (N_g - 1)^2} \le f_{\text{Homogeneity}} \le 1.
> $$
>
> Giá trị $f_{\text{Contrast}} = f_{\text{Dissimilarity}} = 0$ (và $f_{\text{Homogeneity}} = 1$) đạt được khi và chỉ khi $P$ là ma trận đường chéo (ảnh hằng số hoặc không biến thiên dọc hướng $\Delta$).
> 3. **Chặn của Tương quan mức xám và liên hệ với Độ tương phản:** $-1 \le f_{\text{Correlation}} \le 1$, và $f_{\text{Correlation}}$ liên hệ tuyến tính nghịch với độ tương phản qua đồng nhất thức
>
> $$
> f_{\text{Correlation}} = 1 - \frac{f_{\text{Contrast}}}{2\sigma_x^2}.
> $$

> [!prf]
> 1. Vì $0 \le P(i, j) \le 1$, ta có $P(i, j)^2 \le P(i, j)$, cộng trên toàn bộ $N_g^2$ phần tử cho $f_{\text{ASM}} \le \sum_{i,j} P(i, j) = 1$; dấu bằng xảy ra khi mỗi $P(i, j) \in \{0, 1\}$, tức tồn tại duy nhất một cặp $(i_0, j_0)$ có $P(i_0, j_0) = 1$. Áp dụng bất đẳng thức Cauchy–Schwarz cho bộ $N_g^2$ số thực $P(i, j)$ và $1$:
>
> $$
> 1 = \left(\sum_{i,j} P(i, j) \cdot 1\right)^2 \le \left(\sum_{i,j} P(i, j)^2\right) \left(\sum_{i,j} 1^2\right) = N_g^2 \, f_{\text{ASM}} \implies f_{\text{ASM}} \ge \frac{1}{N_g^2},
> $$
>
> dấu bằng đạt được khi và chỉ khi $P(i, j) = \frac{1}{N_g^2}$ với mọi $i, j$. Đối với Entropy, vì $-t \ln t \ge 0$ trên $[0, 1]$ nên $f_{\text{Entropy}} \ge 0$ (bằng $0$ khi $P(i, j) \in \{0, 1\}$). Áp dụng bất đẳng thức Jensen cho hàm lõm ngặt $\varphi(t) = -t \ln t$:
>
> $$
> \frac{1}{N_g^2} \sum_{i,j} \big(-P(i, j)\ln P(i, j)\big) \le -\left(\frac{1}{N_g^2}\sum_{i,j} P(i, j)\right)\ln\left(\frac{1}{N_g^2}\sum_{i,j} P(i, j)\right) = -\frac{1}{N_g^2}\ln\left(\frac{1}{N_g^2}\right) = \frac{2\ln N_g}{N_g^2},
> $$
>
> nhân hai vế với $N_g^2$ cho $f_{\text{Entropy}} \le 2\ln N_g$.
>
> 2. Với mọi $k = |i - j| \in \{0, 1, \dots, N_g - 1\}$, ta có $0 \le k \le N_g - 1$, $0 \le k^2 \le (N_g - 1)^2$ và $\frac{1}{1 + (N_g - 1)^2} \le \frac{1}{1 + k^2} \le 1$. Nhân các bất đẳng thức này với $p_{|x-y|}(k) \ge 0$ và lấy tổng từ $k = 0$ đến $N_g - 1$ với lưu ý $\sum_{k=0}^{N_g - 1} p_{|x-y|}(k) = 1$ thu được ngay các cận trên và dưới tương ứng. Khi $f_{\text{Contrast}} = 0$, vì $k^2 p_{|x-y|}(k) \ge 0$, mọi số hạng $k \ge 1$ đều bằng $0$, tức $P(i, j) = 0$ với mọi $i \ne j$.
>
> 3. Xem $(i, j)$ là cặp biến ngẫu nhiên rời rạc có phân phối đồng thời $P(i, j)$. Theo **Tính chất đại số và xác suất của ma trận GLCM đối xứng**, hai biến biên có cùng kỳ vọng $\mu_x = \mu_y$ và phương sai $\sigma_x^2 = \sigma_y^2$, nên $f_{\text{Correlation}} = \frac{\mathbb{E}[(i - \mu_x)(j - \mu_y)]}{\sigma_x \sigma_y}$ là hệ số tương quan Pearson và thỏa mãn $|f_{\text{Correlation}}| \le 1$ theo bất đẳng thức Cauchy–Schwarz. Mặt khác, khai triển hằng đẳng thức $(i - j)^2 = \big((i - \mu_x) - (j - \mu_x)\big)^2 = (i - \mu_x)^2 + (j - \mu_x)^2 - 2(i - \mu_x)(j - \mu_x)$ và lấy kỳ vọng theo phân phối $P(i, j)$ cho
>
> $$
> f_{\text{Contrast}} = \mathbb{E}[(i - j)^2] = \sigma_x^2 + \sigma_y^2 - 2\mathbb{E}[(i - \mu_x)(j - \mu_x)] = 2\sigma_x^2 (1 - f_{\text{Correlation}}),
> $$
>
> chia hai vế cho $2\sigma_x^2 > 0$ thu được $f_{\text{Correlation}} = 1 - \frac{f_{\text{Contrast}}}{2\sigma_x^2}$.

> [!prp] Tính bất biến dịch chuyển mức xám của các đặc trưng sai khác Haralick
> Giả sử ảnh đã lượng tử hóa $I$ được cộng thêm một hằng số nguyên $c \in \mathbb{Z}$ ($I'(r, c) = I(r, c) + c$) sao cho toàn bộ mức xám vẫn nằm trong miền giá trị hợp lệ mà không bị bão hòa cắt ngưỡng. Khi đó ma trận xác suất $P'$ chỉ là phép tịnh tiến của $P$ dọc theo đường chéo chính ($P'(i + c, j + c) = P(i, j)$), do đó năm đặc trưng $f_{\text{ASM}}$, $f_{\text{Entropy}}$, $f_{\text{Contrast}}$, $f_{\text{Dissimilarity}}$ và $f_{\text{Homogeneity}}$ hoàn toàn bất biến, trong khi $f_{\text{SumAvg}}$ tăng thêm $2c$.

> [!prf]
> Khi $I'(r, c) = I(r, c) + c$ không bị cắt ngưỡng, điều kiện $I'(r, c) = i + c$ và $I'(r + \Delta r, c + \Delta c) = j + c$ tương đương với $I(r, c) = i$ và $I(r + \Delta r, c + \Delta c) = j$, nên $P'(i + c, j + c) = P(i, j)$ và $P'(u, v) = 0$ tại các tọa độ ngoài miền tịnh tiến. Các tổng trên toàn ma trận của $P'(u, v)^2$ và $-P'(u, v)\ln P'(u, v)$ chỉ đổi chỉ số lấy tổng nên $f_{\text{ASM}}$ và $f_{\text{Entropy}}$ giữ nguyên. Tương tự, sai khác chỉ số $|(i + c) - (j + c)| = |i - j|$ không đổi nên phân phối $p_{|x-y|}(k)$ bất biến, kéo theo $f_{\text{Contrast}}$, $f_{\text{Dissimilarity}}$ và $f_{\text{Homogeneity}}$ bất biến; còn kỳ vọng biên mới là $\mu'_x = \mu_x + c \implies f'_{\text{SumAvg}} = 2\mu'_x = f_{\text{SumAvg}} + 2c$.

# Đối chiếu tổng hợp và nguyên tắc thực hành

> [!obs] So sánh khung đặc tính toán học giữa LBP, HOG và GLCM
> Tổng hợp đối chiếu ba bộ mô tả đặc trưng không gian cục bộ theo đại lượng toán học lõi, tính chất bất biến và không gian biểu diễn:
>
> $$
> \begin{array}{|l|l|l|l|}
> \hline
> \textbf{Tiêu chí} & \begin{array}{@{}l@{}}\textbf{LBP} \\ (\text{LBP}_{P,R}^{u2} / \text{LBP}_{P,R}^{riu2})\end{array} & \textbf{HOG} & \begin{array}{@{}l@{}}\textbf{GLCM} \\ \textbf{(Haralick)}\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\text{Đại lượng} \\ \text{toán học lõi}\end{array} & \begin{array}{@{}l@{}}\text{Dấu chênh lệch} \\ \mathbb{I}(g_p - g_c \ge 0)\end{array} & \begin{array}{@{}l@{}}\text{Vector gradient} \\ (G_x, G_y)\end{array} & \begin{array}{@{}l@{}}\text{Phân phối bậc hai} \\ P(i, j \mid \Delta)\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\text{Cấu trúc} \\ \text{nắm bắt}\end{array} & \begin{array}{@{}l@{}}\text{Vi kết cấu} \\ \text{(đốm, góc, cạnh nhỏ)}\end{array} & \begin{array}{@{}l@{}}\text{Hình dạng và} \\ \text{đường biên vĩ mô}\end{array} & \begin{array}{@{}l@{}}\text{Độ nhám và tính} \\ \text{lặp không gian}\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\text{Bất biến} \\ \text{chiếu sáng}\end{array} & \begin{array}{@{}l@{}}\text{Mọi biến đổi} \\ \text{tăng ngặt } f(I)\end{array} & \begin{array}{@{}l@{}}\text{Biến đổi tuyến tính} \\ \alpha I + \beta \text{ cục bộ}\end{array} & \begin{array}{@{}l@{}}\text{Nhạy cảm nếu} \\ \text{lượng tử hóa lại}\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\text{Bất biến} \\ \text{phép quay}\end{array} & \begin{array}{@{}l@{}}\text{Trực tiếp qua} \\ \text{dịch vòng } \text{LBP}^{ri}\end{array} & \begin{array}{@{}l@{}}\text{Nhạy cảm với} \\ \text{phép quay ảnh}\end{array} & \begin{array}{@{}l@{}}\text{Xấp xỉ qua trung} \\ \text{bình } 4 \text{ hướng } \theta\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\text{Số chiều} \\ \text{đặc trưng}\end{array} & \begin{array}{@{}l@{}}59 \text{ chiều/ô } (\text{u2}), \\ 10 \text{ chiều/ô } (\text{riu2})\end{array} & \begin{array}{@{}l@{}}K_b^2 B \text{ chiều/khối} \\ \text{(chuẩn } 36 \text{)}\end{array} & \begin{array}{@{}l@{}}6 \text{ đến } 14 \text{ đặc trưng/} \\ \text{cặp } (d, \theta)\end{array} \\
> \hline
> \begin{array}{@{}l@{}}\text{Độ đo} \\ \text{khoảng cách}\end{array} & \begin{array}{@{}l@{}}\text{Khoảng cách } \chi^2 \\ \text{hoặc giao } K_\cap\end{array} & \begin{array}{@{}l@{}}\text{Khoảng cách Euclid} \\ L_2 \text{ hoặc Cosine}\end{array} & \begin{array}{@{}l@{}}\text{Khoảng cách } L_2 \\ \text{sau z-score}\end{array} \\
> \hline
> \end{array}
> $$
> 

> [!obs] Các nguyên tắc thực hành và phòng ngừa sai lệch trong trích xuất đặc trưng ảnh
> 1. **Lượng tử hóa mức xám trước khi tính GLCM:** Nếu giữ nguyên ảnh $8$-bit ($N_g = 256$), ma trận GLCM có kích thước $256 \times 256 = 65\,536$ phần tử, rất thưa thớt trên các cửa sổ ảnh nhỏ và tốn chi phí tính toán. Trong thực hành, cần lượng tử hóa đều mức xám về $N_g \in \{8, 16, 32, 64\}$ trước khi lập ma trận $P$ để đảm bảo ước lượng xác suất đồng xuất hiện ổn định; đồng thời khi cần so sánh kết cấu giữa các ảnh có điều kiện sáng khác nhau, nên chuẩn hóa dải động hoặc cân bằng histogram trước khi lượng tử hóa.
> 2. **Tránh làm mượt không gian trước khi tính gradient trong HOG:** Toán tử đạo hàm rời rạc bậc nhất $D_x = [-1, 0, 1]$ và $D_y = [-1, 0, 1]^T$ đo trực tiếp bước nhảy cường độ giữa các điểm ảnh kề cận. Việc áp dụng phép lấy trung bình làm mượt cục bộ trước khi tính $G_x, G_y$ sẽ làm suy giảm biên độ chênh lệch cường độ tại ranh giới đối tượng, làm mờ đường biên sắc nét và làm giảm độ chính xác của phân bố hướng gradient trong từng ô.
> 3. **Chuẩn hóa thang đo bắt buộc cho đặc trưng Haralick (GLCM):** Theo **Các bất đẳng thức chặn và đặc trưng cực trị của hệ thống Haralick**, các đặc trưng Haralick có biên độ biến thiên chênh lệch nhau nhiều bậc độ lớn (ví dụ $f_{\text{Contrast}} \in [0, (N_g - 1)^2]$ trong khi $f_{\text{Homogeneity}} \in (0, 1]$). Nếu đưa trực tiếp vector đặc trưng GLCM vào các thuật toán dựa trên khoảng cách ($k$-NN, SVM, PCA) mà không chuẩn hóa z-score trên tập huấn luyện, đặc trưng có biên độ lớn như Contrast sẽ chi phối hoàn toàn độ đo khoảng cách.
> 4. **Lựa chọn kích thước lưới không gian ($G \times G$) theo bài toán:** Với bài toán phân loại kết cấu đồng nhất (vải, gỗ, đá), cần dùng histogram toàn ảnh ($G = 1$) hoặc lưới thô để bảo toàn tính bất biến vị trí; ngược lại, với bài toán nhận dạng đối tượng có cấu trúc hình học cố định (như khuôn mặt đã căn chỉnh mắt, mũi, miệng), cần chia lưới dày ($G \in \{4, 7, 8\}$) và nối các histogram cục bộ để mã hóa vị trí không gian của từng bộ phận.