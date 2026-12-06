
# 0. Tổng quan bài toán và Nền tảng số học nhị phân

## 0.1. Bài toán nền tảng và Quy ước ký hiệu

> [!prob] Bài toán truy vấn đoạn – cập nhật điểm (Range Query – Point Update)
> Cho mảng $A$ gồm $n$ phần tử (đánh chỉ số **0-indexed** từ $0$ đến $n - 1$) và một phép toán hai ngôi có tính kết hợp $\otimes$ (ví dụ: cộng $+$, $\min$, $\max$, $\gcd$, nhân ma trận, nối xâu). Cần xử lý trực tuyến (*online* — mỗi truy vấn phải trả lời ngay lập tức mà không biết trước các truy vấn tiếp theo) hai loại thao tác:
> 1. **Cập nhật điểm (Point Update):** Gán $A[p] \leftarrow v$ ($0 \le p < n$).
> 2. **Truy vấn đoạn (Range Query):** Tính giá trị tổng hợp $A[l] \otimes A[l+1] \otimes \dots \otimes A[r-1]$ trên đoạn con liên tiếp.
>
> **Động lực:** Với kích thước lớn (chẳng hạn $n = q = 10^5$), thuật toán duyệt trực tiếp tốn $n \cdot q = 10^{10}$ phép tính, không khả thi trong thực tế. Nếu dùng mảng cộng dồn (*prefix sum*), truy vấn mất $O(1)$ nhưng cập nhật điểm lại mất $O(n)$. **Cây phân đoạn (Segment Tree)** cân bằng cả hai thao tác về mức $O(\log n)$, giảm số phép tính xuống cỡ $10^5 \log_2(10^5) \approx 1.7 \times 10^6$.

> [!nota] Quy ước ký hiệu, Kiểu dữ liệu và Test case minh họa
> - **Miền truy vấn:** Mọi thao tác trên đoạn sử dụng **khoảng nửa mở (half-open interval)** $[l, r) = \{i \in \mathbb{Z} : l \le i < r\}$ với $0 \le l \le r \le n$. Trên mảng cây $t$, đoạn này tương ứng với khoảng chỉ số lá $[L, R) = [l + n, r + n)$.
> - **Kiểu dữ liệu:** Các đoạn mã minh họa ở §1–§6 dùng kiểu `int` cho ngắn gọn; khi tính tổng trên mảng lớn hoặc giá trị cập nhật lớn, cần dùng `long long` để tránh tràn số (như trong template §7).
> - **Test case minh họa:** Mảng $n = 8$, $A = [5, 3, 7, 9, 6, 4, 1, 2]$ với phép tổng. Riêng §3 dùng $n = 5$, $A = [5, 3, 7, 9, 6]$ và $n = 6$, $A = [5, 3, 7, 9, 6, 4]$ để minh họa trường hợp $n \ne 2^k$.

## 0.2. Quy ước khoảng nửa mở

> [!def] Phép toán trên khoảng nửa mở
> Với hai số nguyên $a \le b$:
> - **Độ dài (Length):** $|[a, b)| = b - a$. Khoảng rỗng khi và chỉ khi $a = b$.
> - **Phân hoạch rời (Disjoint union):** Với mọi điểm chia $m \in [a, b]$, ta có $[a, b) = [a, m) \sqcup [m, b)$ mà không cần cộng trừ hằng số $1$ tại biên nối.
> - **Phép co giãn (Scaling):** Với hằng số nguyên $c \ge 1$, đặt $c \cdot [a, b) := [ca, cb)$. Khoảng này gồm đúng $c(b - a)$ số nguyên liên tiếp và phân hoạch thành $b - a$ khối rời nhau, mỗi khối độ dài $c$.

> [!rem] Lợi thế của khoảng nửa mở trong cài đặt
> Khi vòng lặp tách một nút đơn lẻ ở biên trái ($l \leftarrow l + 1$) hoặc biên phải ($r \leftarrow r - 1$), phần còn lại vẫn giữ nguyên dạng nửa mở $[l', r')$ không cần hiệu chỉnh $\pm 1$, và điều kiện dừng vòng lặp quy về duy nhất biểu thức $l \ge r$.

## 0.3. Các phép toán thao tác bit (Bitwise Operators)

> [!def] Định nghĩa các phép toán bit trên số nguyên không âm
> Cho số nguyên $x \ge 0$ có biểu diễn nhị phân $x = \sum_{i \ge 0} b_i 2^i$ với $b_i \in \{0, 1\}$, và số nguyên $k \ge 0$:
> - **Dịch trái (`x << k`):** Dịch toàn bộ các bit sang trái $k$ vị trí (điền $0$ vào $k$ bit thấp nhất), tương đương nhân với lũy thừa của $2$:
>   $$x \ll k = x \cdot 2^k.$$
> - **Dịch phải (`x >> k`):** Dịch toàn bộ các bit sang phải $k$ vị trí (loại bỏ $k$ bit thấp nhất), tương đương phép chia lấy phần nguyên cho $2^k$:
>   $$x \gg k = \left\lfloor \frac{x}{2^k} \right\rfloor.$$
> - **Phép AND bit (`x & y`):** Thực hiện phép hội logic trên từng cặp bit tương ứng ($1 \mathbin{\&} 1 = 1$, các trường hợp khác bằng $0$). Đặc biệt, `x & 1` trích xuất **bit có trọng số thấp nhất (LSB)** $b_0 = x \bmod 2$:
>   $$x \mathbin{\&} 1 = \begin{cases} 0 & \text{nếu } x \text{ chẵn}, \\ 1 & \text{nếu } x \text{ lẻ}. \end{cases}$$
>   Tổng quát, bit thứ $k$ của $x$ được truy xuất qua `(x >> k) & 1`.
> - **Phép OR bit (`x | y`):** Thực hiện phép tuyển logic trên từng cặp bit tương ứng ($0 \mathbin{|} 0 = 0$, các trường hợp khác bằng $1$). Đặc biệt, `x | 1` thiết lập bit thấp nhất $b_0 \leftarrow 1$:
>   $$x \mathbin{|} 1 = \begin{cases} x + 1 & \text{nếu } x \text{ chẵn}, \\ x & \text{nếu } x \text{ lẻ}. \end{cases}$$
> - **Phép XOR bit (`x ^ y`, ký hiệu toán học $x \oplus y$):** Thực hiện phép tuyển loại trừ (cộng modulo $2$) trên từng cặp bit tương ứng ($0 \oplus 0 = 1 \oplus 1 = 0$, $0 \oplus 1 = 1 \oplus 0 = 1$). Đặc biệt, `x ^ 1` ($x \oplus 1$) **đảo trạng thái bit thấp nhất** $b_0 \leftarrow 1 - b_0$:
>   $$x \oplus 1 = \begin{cases} x + 1 & \text{nếu } x \text{ chẵn}, \\ x - 1 & \text{nếu } x \text{ lẻ}. \end{cases}$$

> [!rem] Ý nghĩa điều hướng trên cây nhị phân
> Với mọi nút $p \ge 1$ và nút $x \ge 2$:
> - **Con trái (Left child):** $p \ll 1 = 2p$ (bit thấp nhất luôn bằng $0$, chỉ số chẵn).
> - **Con phải (Right child):** $(p \ll 1) \mathbin{|} 1 = 2p + 1$ (bit thấp nhất luôn bằng $1$, chỉ số lẻ).
> - **Nút cha (Parent):** $x \gg 1 = \lfloor x / 2 \rfloor$.
> - **Nút anh em (Sibling):** $x \oplus 1$ (chuyển đổi trực tiếp giữa con trái $2p$ và con phải $2p + 1$ của cùng nút cha $p$).
> - **Kiểm tra vị trí con:** `x & 1` $= 1 \iff x$ là con phải; `x & 1` $= 0 \iff x$ là con trái.

> [!def] Mặt nạ bit, Trọng số Hamming và Giới hạn dịch bit
> - **Mặt nạ (mask):** Với $k \ge 0$, $(1 \ll k) - 1$ là số có đúng $k$ bit $1$ ở các vị trí $0, \dots, k-1$. Phép `x & ((1 << k) - 1)` giữ lại $k$ bit thấp nhất của $x$:
>   $$x \mathbin{\&} (2^k - 1) = x \bmod 2^k.$$
> - **Trọng số Hamming (popcount):** $\operatorname{popcnt}(x) = \sum_{i \ge 0} b_i$ là số bit $1$ của $x$; hàm `__builtin_popcount` / `__builtin_popcountll` tính trong $O(1)$ nhờ chỉ thị phần cứng. Luôn có $\operatorname{popcnt}(x) \le \operatorname{len}(x)$.
> - **Giới hạn dịch bit:** Với kiểu số nguyên $w$ bit, phép dịch bởi $k \ge w$ hoặc $k < 0$ là **Undefined Behavior**. Khi cần mặt nạ $64$ bit phải viết `1ULL << k` (không phải `1 << k`) và tách riêng trường hợp $k = 64$.

> [!prf]
> Viết $x = q \cdot 2^k + s$ với $0 \le s < 2^k$. Các bit từ vị trí $k$ trở lên của mặt nạ $2^k - 1$ đều bằng $0$ nên bị xóa khỏi kết quả, còn $k$ bit thấp của mặt nạ đều bằng $1$ nên giữ nguyên $k$ bit thấp của $x$, tức $s = x \bmod 2^k$.

## 0.4. Độ dài bit

> [!def] Độ dài bit (Bit length)
> Với số nguyên $x \ge 1$, **độ dài bit** $\operatorname{len}(x)$ là số chữ số của $x$ trong biểu diễn nhị phân chuẩn tắc:
> $$\operatorname{len}(x) = \lfloor \log_2 x \rfloor + 1 \iff 2^{\operatorname{len}(x)-1} \le x < 2^{\operatorname{len}(x)}.$$
> Trong C++, giá trị này được tính trong thời gian $O(1)$ qua hàm nội tại đếm số bit $0$ đứng đầu (`__builtin_clz` trên kiểu số nguyên $32$-bit không dấu):
> $$\operatorname{len}(x) = 32 - \operatorname{clz}(\text{unsigned}(x)).$$

> [!lem] Tính chất của độ dài bit
> Với mọi $x \ge 1$:
> 1. `x >> j` $\ge 1$ khi và chỉ khi $0 \le j < \operatorname{len}(x)$. Đặc biệt, `x >> (len(x) - 1)` $= 1$ và `x >> len(x)` $= 0$.
> 2. **Tập tổ tiên:** $\operatorname{Anc}(x) = \{\, x \gg j : 0 \le j < \operatorname{len}(x) \,\}$ gồm đúng $\operatorname{len}(x)$ nút phân biệt nằm trên đường đi từ $x$ lên gốc $1$.
> 3. **Chiều cao cây:** Đặt $h = \operatorname{len}(n)$. Mọi nút lá $q \in [n, 2n)$ đều thỏa mãn $\operatorname{len}(q) \in \{h, h + 1\}$.

> [!prf]
> 1. Theo định nghĩa, $2^{k-1} \le x < 2^k$ với $k = \operatorname{len}(x)$, nên $\lfloor x / 2^j \rfloor \ge 1$ khi $j \le k - 1$ và bằng $0$ khi $j \ge k$.
> 2. Theo (1), $x \gg j \ge 1$ với $0 \le j < \operatorname{len}(x)$, và dãy này giảm ngặt theo $j$ vì $x \gg (j+1) = \lfloor (x \gg j)/2 \rfloor < x \gg j$, nên các phần tử đôi một phân biệt.
> 3. Từ $2^{h-1} \le n < 2^h$ suy ra $[n, 2n) \subseteq [2^{h-1}, 2^{h+1})$, kéo theo $\operatorname{len}(q) \in \{h, h + 1\}$.

> [!rem] Hệ quả trong hàm `push`
> Với $h = \operatorname{len}(n)$ (ví dụ $n = 8 \implies h = 4$; $n = 5 \implies h = 3$), mọi lá $q \in [n, 2n)$ có $q \gg h \in \{0, 1\}$. Trong quá trình đẩy nhãn cập nhật từ trên xuống, khi $q \gg h = 0$ tức là chỉ số chưa chạm tới gốc $1$ nên được bỏ qua.

## 0.5. Đồng nhất thức điều hướng

> [!def] Phép chia làm tròn lên
> Với $x \ge 0$ và $m \ge 1$: $\lceil x / m \rceil = \lfloor (x + m - 1) / m \rfloor$.

> [!prf]
> Viết $x = qm + s$ với $0 \le s < m$.
> - Nếu $s = 0$: $\lceil x/m \rceil = q$ và $\lfloor (qm + m - 1)/m \rfloor = q + \lfloor (m-1)/m \rfloor = q$.
> - Nếu $s \ge 1$: $\lceil x/m \rceil = q + 1$ và $x + m - 1 = qm + (s + m - 1)$ với $m \le s + m - 1 \le 2m - 2 < 2m$, nên $\lfloor (x + m - 1)/m \rfloor = q + 1$.

> [!lem] Các đồng nhất thức số học cơ sở
> Với mọi số nguyên $x \ge 1$, $y \ge 0$ và $a, b \ge 0$:
> 1. **Dịch bit liên tiếp:** `(y >> a) >> b` $=$ `y >> (a + b)`.
> 2. **Phân rã chẵn lẻ:** $x = 2\,(x \gg 1) + (x \mathbin{\&} 1)$. Do đó cha của $2x$ và $2x + 1$ đều là $x$, và hai con của nút $q \gg 1$ chính là $q$ và $q \oplus 1$.
> 3. **Bước dịch con trỏ biên:** Sau khi thực hiện bước tách biên `if (l & 1) l++; if (r & 1) --r;` rồi thu hẹp `l >>= 1, r >>= 1`, hai con trỏ cập nhật theo quy tắc:
>    $$l \leftarrow \lceil l / 2 \rceil, \qquad r \leftarrow \lfloor r / 2 \rfloor.$$

> [!prf]
> 1. Viết $y = q \cdot 2^{a+b} + s$ với $0 \le s < 2^{a+b}$. Khi đó $\lfloor y / 2^a \rfloor = q \cdot 2^b + \lfloor s / 2^a \rfloor$ với $0 \le \lfloor s / 2^a \rfloor < 2^b$; chia tiếp cho $2^b$ lấy phần nguyên ta thu được $q = \lfloor y / 2^{a+b} \rfloor$.
> 2. Biểu thức trên chính là phép chia Euclid của $x$ cho $2$ với thương $x \gg 1$ và số dư $x \mathbin{\&} 1$. Khi xét nút cha $x = q \gg 1$, hai nút con trực tiếp của nó là $2x = q - (q \mathbin{\&} 1)$ và $2x + 1$, trùng khít với cặp $\{q, q \oplus 1\}$.
> 3. Xét tính chẵn lẻ của hai biên: nếu $l = 2k$, phép tách biên không cộng thêm và phép dịch phải cho $k = \lceil l / 2 \rceil$; nếu $l = 2k + 1$, phép tách biên tăng $l$ thành $2k + 2$ rồi dịch phải cho $k + 1 = \lceil l / 2 \rceil$. Tương tự, nếu $r = 2m$, phép dịch phải cho $m = \lfloor r / 2 \rfloor$; nếu $r = 2m + 1$, phép tách biên giảm $r$ thành $2m$ rồi dịch phải cho $m = \lfloor r / 2 \rfloor$.

## 0.6. Khối nhị phân

> [!def] Khối nhị phân $B(p, j)$
> Với chỉ số nút $p \ge 1$ và độ sâu tương đối $j \ge 0$, định nghĩa khối nhị phân:
> $$B(p, j) = p \cdot 2^j + [0, 2^j) = [\,p \cdot 2^j,\ (p + 1) \cdot 2^j\,).$$
> Đây là tập chỉ số của toàn bộ các nút nằm **dưới $p$ đúng $j$ tầng** trong cây nhị phân vô hạn đánh số kiểu heap, có độ dài $|B(p, j)| = 2^j$. Với $j \ge 1$, khối này phân hoạch rời thành hai nửa bằng nhau ứng với hai nút con:
> $$B(p, j) = B(2p, j - 1) \sqcup B(2p + 1, j - 1).$$

> [!lem] Đặc trưng thuộc khối
> Với mọi nút $x \ge 1$, chỉ số $y \ge 0$ và độ sâu $j \ge 0$:
> $$y \in B(x, j) \iff (y \gg j) = x.$$

> [!prf]
> Theo định nghĩa, $y \in B(x, j) \iff x 2^j \le y < (x + 1)2^j \iff x \le y / 2^j < x + 1 \iff \lfloor y / 2^j \rfloor = x$.

> [!rem] Ý nghĩa đại số của cửa sổ con trỏ
> Với hai số nguyên $l \le r$, các khối $B(u, j)$ với $u \in [l, r)$ nằm kề sát nhau vì mỗi khối $B(u, j) = [u 2^j, (u+1)2^j)$ kết thúc đúng tại điểm đầu $(u+1)2^j$ của khối kế tiếp $B(u+1, j)$. Do đó hợp rời của chúng phủ kín khoảng co giãn:
> $$\bigsqcup_{u \in [l, r)} B(u, j) = [l \cdot 2^j,\ r \cdot 2^j) = [l, r) \cdot 2^j.$$
> Cửa sổ con trỏ $[l, r)$ tại lần lặp $j$ chính là ký hiệu nén của hợp rời các khối nhị phân cùng độ cao này.

# 1. Cấu trúc lưu trữ và Dựng cây (Build)

> [!def] Bố cục mảng phẳng và Bất biến cây
> Cấu trúc **Iterative Segment Tree** (cài đặt vòng lặp từ dưới lên — *bottom-up*) biểu diễn cây phân đoạn trên một mảng một chiều $t[0..2n-1]$ kích thước đúng $2n$:
> - **Nút lá (Leaves):** Nằm liên tiếp tại nửa sau $t[n..2n-1]$, trong đó phần tử $A[i]$ được lưu trực tiếp tại $t[n + i]$ ($0 \le i < n$).
> - **Nút trong (Internal nodes):** Nằm tại nửa đầu $t[1..n-1]$ (chỉ số $0$ bỏ trống).
>
> Với phép toán hai ngôi có tính kết hợp $\otimes$, cây thỏa mãn **bất biến cây $(\mathcal{I})$**:
> $$(\mathcal{I}) \qquad t[x] = t[2x] \otimes t[2x+1] \quad \forall\, x \in [1, n-1].$$

> [!prp] Tính đúng đắn và Độ phức tạp của thuật toán dựng cây (`build`)
> Sau khi nạp $t[n + i] = A[i]$ với mọi $0 \le i < n$, vòng lặp duyệt chỉ số $i$ giảm dần từ $n - 1$ về $1$ và gán $t[i] = t[2i] \otimes t[2i + 1]$ sẽ:
> 1. Thiết lập chính xác bất biến $(\mathcal{I})$ trên toàn bộ tập nút trong $[1, n-1]$.
> 2. Chạy trong thời gian $\Theta(n)$ và tiêu tốn đúng $2n$ ô nhớ.

> [!prf]
> **1. Tính đúng đắn:** Chứng minh bằng quy nạp mạnh theo chiều giảm của $i$ từ $n - 1$ xuống $1$. Tại bước xét nút $i \in [1, n-1]$, hai nút con của nó có chỉ số là $2i$ và $2i + 1$.
> - Vì $i \ge 1$ nên $2i > i$ và $2i + 1 > i$.
> - Nếu $2i \ge n$ (hoặc $2i + 1 \ge n$), nút con tương ứng là nút lá nên đã được gán sẵn giá trị $A[2i - n]$ (hoặc $A[2i + 1 - n]$) trước khi vòng lặp bắt đầu.
> - Nếu $2i < n$ (hoặc $2i + 1 < n$), nút con tương ứng là nút trong có chỉ số lớn hơn $i$ nên theo giả thiết quy nạp đã được tính xong ở các bước lặp trước đó.
>
> Do vậy tại thời điểm tính $t[i]$, cả hai toán hạng $t[2i]$ và $t[2i+1]$ đều đã mang giá trị cuối cùng, đảm bảo $t[i] = t[2i] \otimes t[2i+1]$ giữ nguyên cho đến khi vòng lặp kết thúc tại $i = 1$.
>
> **2. Độ phức tạp:** Vòng lặp thực hiện chính xác $n - 1$ bước lặp, mỗi bước thực hiện đúng một phép kết hợp $\otimes$ tốn $O(1)$, do đó tổng thời gian dựng cây là $\Theta(n)$.

> [!algo] Khởi tạo và Dựng cây (`build`)
> > [!code]- C++
> > ```cpp
> > const int N = 1e5;
> > int n, t[2 * N];
> >
> > void build() {                          // O(n): thiết lập bất biến (I) từ dưới lên
> >   for (int i = n - 1; i > 0; --i) t[i] = t[i << 1] + t[i << 1 | 1];
> > }
> >
> > // Đọc dữ liệu đầu vào trực tiếp vào nửa sau của mảng t:
> > // for (int i = 0; i < n; ++i) cin >> t[n + i];
> > // build();
> > ```

> [!exm] Sơ đồ đối chiếu mảng gốc $A[0..n-1]$, mảng cây $t[0..2n-1]$ và quá trình `build()` (Test case $n = 8$)
> Mảng đầu vào $A = [5, 3, 7, 9, 6, 4, 1, 2]$ được nạp vào $t[8..15]$. Sau đó `build()` tính ngược từ $i = 7$ về $i = 1$:
> ```text
> i = 7 : t[7] = t[14] + t[15] = 1 + 2   = 3
> i = 6 : t[6] = t[12] + t[13] = 6 + 4   = 10
> i = 5 : t[5] = t[10] + t[11] = 7 + 9   = 16
> i = 4 : t[4] = t[8]  + t[9]  = 5 + 3   = 8
> i = 3 : t[3] = t[6]  + t[7]  = 10 + 3  = 13
> i = 2 : t[2] = t[4]  + t[5]  = 8 + 16  = 24
> i = 1 : t[1] = t[2]  + t[3]  = 24 + 13 = 37
> ```
> ```text
> Mảng gốc A[0..7]:
>   Chỉ số i   :  0    1    2    3    4    5    6    7
>   Giá trị A  : [5]  [3]  [7]  [9]  [6]  [4]  [1]  [2]
>                 |    |    |    |    |    |    |    |   (ánh xạ i -> i + n)
>                 v    v    v    v    v    v    v    v
> Mảng cây t[0..15]:
>   Chỉ số p   :  0 |  1   2   3   4   5   6   7 |  8   9  10  11  12  13  14  15
>   Giá trị t  :  - | 37  24  13   8  16  10   3 |  5   3   7   9   6   4   1   2
>                 ^   \___________  ___________/    \_____________  _____________/
>            không dùng       nút trong                      nút lá (= A)
> ```
> Biểu diễn dưới dạng cây phân cấp (mỗi nút ghi `chỉ_số:giá_trị`):
> ```text
>                       1:37
>                  /            \
>           2:24                    3:13
>        /         \               /         \
>     4:8        5:16        6:10        7:3
>    /   \       /    \      /    \      /    \
>  8:5   9:3   10:7  11:9  12:6  13:4  14:1  15:2
>  A0    A1    A2    A3    A4    A5    A6    A7
> ```
> Kiểm tra các định nghĩa trên test case ($n = 8 \implies h = \operatorname{len}(8) = 4$):
> - $B(5, 1) = [10, 12)$: hai lá $10, 11$, tương ứng $A[2], A[3]$. Kiểm tra (E4): $10 \gg 1 = 5$, $11 \gg 1 = 5$. ✓
> - $\operatorname{Anc}(11) = \{11, 5, 2, 1\}$ có $\operatorname{len}(11) = 4$ phần tử. ✓
> - $q = 13$ lẻ nên là con phải của $6$, và nút *sibling* là $13 \oplus 1 = 12$. ✓

# 2. Cập nhật điểm & Truy vấn đoạn (Phép toán giao hoán)

Trong mục này, ta xét bài toán cơ bản ở §0.1 với phép toán tổng hợp giao hoán $\otimes = +$ (các phép $\min, \max, \oplus$ hoạt động tương tự; trường hợp không giao hoán được xét ở §4).

## 2.1. Thao tác Point Update

> [!prp] `modify(p, v)` bảo toàn bất biến $(\mathcal{I})$
> Sau thao tác `modify(p, v)`, bất biến $(\mathcal{I})$ ở §1 vẫn được duy trì và $t[p + n] = v$, với độ phức tạp thời gian $O(\log n)$.

> [!prf]
> Chỉ nút lá $t[p + n]$ bị gán giá trị trực tiếp. Một đẳng thức $t[x] = t[2x] + t[2x+1]$ chỉ có thể bị vi phạm nếu $2x$ hoặc $2x+1$ vừa thay đổi, tức $x$ là nút cha của nút vừa cập nhật.
> - Vòng lặp khởi tạo $q = p + n$ và liên tục nhảy lên nút cha $q \leftarrow q \gg 1$.
> - Từ phân rã chẵn lẻ $q = 2(q \gg 1) + (q \mathbin{\&} 1)$, hai con của nút cha $q \gg 1$ chính là $q$ và nút *sibling* $q \oplus 1$. Do đó phép gán $t[q \gg 1] = t[q] + t[q \oplus 1]$ khôi phục chính xác đẳng thức tại nút cha.
> - Quá trình lan truyền ngược đi qua các tổ tiên của $p + n$ và dừng lại khi chạm gốc $q = 1$ (tốn $\operatorname{len}(p+n) - 1 \le h = \lfloor \log_2 n \rfloor + 1 = O(\log n)$ bước, vì mọi lá có $\operatorname{len} \le h + 1$ theo Bổ đề §0.4). Với mọi $q \ge 2$, chỉ số $q \gg 1 \le (2n-1)/2 < n$ luôn thuộc tập nút trong hợp lệ $[1, n-1]$.
>
> Tất cả các nút không nằm trên đường đi từ lá $p + n$ lên gốc $1$ đều giữ nguyên hai con và giá trị của chính nó, nên $(\mathcal{I})$ được bảo toàn trên toàn bộ cây.

## 2.2. Duyệt hai con trỏ từ dưới lên (Bottom-Up Traversal) và Phân rã khoảng truy vấn

> [!obs] Trực giác tách biên và thu hẹp cửa sổ truy vấn
> Thay vì duyệt từng lá đơn lẻ ở đáy cây, vòng lặp duy trì một cửa sổ nửa mở $[l, r)$ tại tầng hiện tại và cố gắng **thu hẹp cửa sổ lên tầng cha** sau mỗi bước thông qua phép chia đôi chỉ số (`l >>= 1, r >>= 1`):
> - Hai nút *sibling* $(2k, 2k+1)$ chỉ có thể gộp thành nút cha $k$ khi đoạn truy vấn phủ trọn cả hai.
> - **Tại biên trái $l$:** Nếu $l$ lẻ (`l & 1`), nút $l$ là **con phải** nên nút cha $l \gg 1$ chứa cả phần tử nằm ngoài đoạn về bên trái. Ta phải cộng trực tiếp $t[l]$ vào kết quả và dịch biên sang phải (`l++`).
> - **Tại biên phải $r$:** Vì khoảng là nửa mở $[l, r)$, phần tử biên thực sự nằm ở $r - 1$. Nếu $r$ lẻ (`r & 1`), thì $r - 1$ là **con trái** nên nút cha của $r - 1$ tràn ra ngoài đoạn về bên phải. Ta giảm biên (`--r`) rồi cộng trực tiếp $t[r]$.
> ```text
> Tầng cha   :      [   k-1   ]   [    k    ]   [   k+1   ]
>                    /       \     /       \     /       \
> Tầng hiện  :  [2k-2]     [2k-1] [2k]   [2k+1] [2k+2]   [2k+3]
>                            ^l                            ^r
>               (l lẻ: lấy t[2k-1] rồi l++, phần còn lại [2k, 2k+2) gộp thành [k, k+1))
> ```

> [!lem] Vị trí con trỏ ở lần lặp $j$ và Phân rã $[L, R)$ thành các khối nhị phân
> Đặt $L = l + n$, $R = r + n$ và xét quá trình thực thi `query(l, r)`. Gọi $(l_j, r_j)$ là trạng thái cặp con trỏ **trước** lần lặp thứ $j$ ($j \ge 0$), với $(l_0, r_0) = (L, R)$. Khi đó:
> 1. **Công thức dạng đóng của con trỏ:** Với mọi $j \ge 0$, $l_j = \lceil L / 2^j \rceil$ và $r_j = \lfloor R / 2^j \rfloor$.
> 2. **Phân hoạch rời:** Trước mỗi lần lặp $j$, ta luôn có:
>    $$[L, R) = \bigsqcup_{(u, i)\ \text{đã chọn}} B(u, i)\ \ \sqcup\ \ [\,l_j 2^j,\ r_j 2^j\,),$$
>    và mọi nút $u$ được chọn tại lần lặp $j$ đều tương ứng với khối $B(u, j)$.

> [!prf]
> **1. Công thức dạng đóng:** Quy nạp theo $j$; với $j = 0$ hiển nhiên $l_0 = L$, $r_0 = R$. Sau bước tách biên và dịch bit, $l_{j+1} = \lceil l_j / 2 \rceil$ và $r_{j+1} = \lfloor r_j / 2 \rfloor$.
> - Với biên phải: $r_{j+1} = \lfloor r_j / 2 \rfloor = \lfloor \lfloor R / 2^j \rfloor / 2 \rfloor = \lfloor R / 2^{j+1} \rfloor$.
> - Với biên trái, dùng $\lceil x / 2 \rceil = \lfloor (x + 1) / 2 \rfloor$ và $\lceil L / 2^j \rceil = \lfloor (L + 2^j - 1) / 2^j \rfloor$:
>   $$l_{j+1} = \left\lfloor \frac{l_j + 1}{2} \right\rfloor = \left\lfloor \frac{1}{2} \left\lfloor \frac{L + 2^j - 1 + 2^j}{2^j} \right\rfloor \right\rfloor = \left\lfloor \frac{L + 2^{j+1} - 1}{2^{j+1}} \right\rfloor = \left\lceil \frac{L}{2^{j+1}} \right\rceil.$$
>
> **2. Phân hoạch rời:** Quy nạp theo $j$. Cơ sở $j = 0$ hiển nhiên vì $[l_0 2^0, r_0 2^0) = [L, R)$. Giả sử đẳng thức đúng trước lần lặp $j$ với $l = l_j < r = r_j$:
> - *Biên trái:* Nếu $l$ lẻ, tách khối đầu tiên $[l2^j, r2^j) = B(l, j) \sqcup [(l+1)2^j, r2^j)$, khớp với việc cộng $t[l]$ và tăng $l \leftarrow l + 1$.
> - *Biên phải:* Nếu $r$ lẻ, tách khối cuối cùng $[l'2^j, r2^j) = [l'2^j, (r-1)2^j) \sqcup B(r-1, j)$, khớp với việc giảm $r \leftarrow r - 1$ rồi cộng $t[r]$.
> - *Bảo toàn thứ tự và thu hẹp:* Gọi cặp chỉ số sau khi tách biên là $(l', r')$. Nếu cả $l, r$ cùng lẻ thì $r - l \ge 2$ nên $l + 1 \le r - 1$; nếu chỉ một biên lẻ thì $l < r$ đảm bảo $l' \le r'$. Cả $l'$ và $r'$ đều chẵn, nên phép chia đôi nguyên cho $[l'2^j, r'2^j) = [l_{j+1}2^{j+1}, r_{j+1}2^{j+1})$.
>
> Vòng lặp dừng khi $l_j \ge r_j$. Kết hợp với $l_j \le r_j$ suy ra $l_j = r_j$, cửa sổ còn lại rỗng và $[L, R)$ bằng hợp rời của toàn bộ các khối đã chọn.

> [!prp] Số nút được chọn
> Với $m = \lfloor \log_2 n \rfloor$, `query(l, r)` chạy tối đa $m + 1$ lần lặp và chọn tối đa $2m + 1$ nút, tức $O(\log n)$.

> [!prf]
> Gọi $s_j \in \{0, 1, 2\}$ là số nút chọn ở lần lặp $j$ và $W_j = r_j - l_j$. Sau bước tách biên, độ rộng còn $W_j - s_j$ và cả hai biên đều chẵn, nên dịch bit chia đôi chính xác:
> $$W_{j+1} = \frac{W_j - s_j}{2} \le \frac{W_j}{2} \implies W_j \le \frac{n}{2^j}.$$
> Lần lặp $j$ chỉ chạy khi $W_j \ge 1$, tức $2^j \le n$, tức $j \le m$. Vậy có tối đa $m + 1$ lần lặp. Ở lần lặp $m$ (nếu chạy) ta có $1 \le W_m \le n/2^m < 2$ nên $W_m = 1$, tức $r_m = l_m + 1$ có đúng một biên lẻ và $s_m = 1$. Các lần lặp $j < m$ chọn tối đa $2$ nút. Tổng cộng $\le 2m + 1$.

> [!algo] Point Update (`modify`) và Range Query (`query`)
> > [!code]- C++
> > ```cpp
> > void modify(int p, int v) {             // Point update: A[p] = v, O(log n)
> >   for (t[p += n] = v; p > 1; p >>= 1) t[p >> 1] = t[p] + t[p ^ 1];
> > }
> >
> > int query(int l, int r) {               // Range query: tổng trên [l, r), O(log n)
> >   int res = 0;
> >   for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
> >     if (l & 1) res += t[l++];
> >     if (r & 1) res += t[--r];
> >   }
> >   return res;
> > }
> > ```

> [!exm] Walkthrough đối chiếu hai mảng: `query(1, 6)` và `modify(3, 10)` (Test case $n = 8$)
> **1. Range Query `query(1, 6)`** (tổng $A[1..5] = 3 + 7 + 9 + 6 + 4 = 29$).
> Khởi tạo $l = 1 + 8 = 9$, $r = 6 + 8 = 14$, `res = 0`:
> ```text
> Mảng gốc A :  0     1     2     3     4     5     6     7
> Giá trị A  : [5] | [3]   [7]   [9]   [6]   [4] | [1]   [2]
>                  |<------- đoạn [1, 6) ------->|
>
> Mảng cây t :  0 |  1   2   3   4   5   6   7 |  8   9  10  11  12  13  14  15
> Giá trị t  :  - | 37  24  13   8  16  10   3 |  5   3   7   9   6   4   1   2
> Lần lặp 0  :                                         ^l                  ^r
>                                                      * (chọn t[9]=3, l->10)
> Lần lặp 1  :                      ^l      ^r(=7)
>                                   *   * (chọn t[5]=16, --r=6 chọn t[6]=10)
> Lần lặp 2  :          ^l=^r(=3)  -> DỪNG (l == r)
> ```
> Ba khối được chọn là $B(9,0)$, $B(5,1)$, $B(6,1)$ phủ rời đúng $[1, 6)$ trên mảng $A$, cho `res = 3 + 16 + 10 = 29`.
>
> **2. Point Update `modify(3, 10)`** (gán $A[3] \leftarrow 10$).
> Chỉ số lá tương ứng là $p = 3 + 8 = 11$. Các ô bị cập nhật trên hai mảng đánh dấu `*`:
> ```text
> Mảng gốc A :  0     1     2     3*    4     5     6     7
> Giá trị A  : [5]   [3]   [7]  [10]   [6]   [4]   [1]   [2]
>
> Mảng cây t :  0 |  1*  2*  3   4   5*  6   7 |  8   9  10  11* 12  13  14  15
> Giá trị t  :  - | 38  25  13   8  17  10   3 |  5   3   7  10   6   4   1   2
>                    ^   ^           ^                       ^
>                    |___|___________|_______________________| (lan truyền từ 11 -> 5 -> 2 -> 1)
> ```

# 3. Tính đúng đắn với kích thước $n$ bất kỳ ($n \ne 2^k$)

Khi $n \ne 2^k$, cây không còn là cây nhị phân hoàn chỉnh, nhưng cấu trúc mảng phẳng vẫn giữ nguyên kích thước $2n$ mà không cần đệm thêm phần tử giả cho đủ lũy thừa của $2$. Lúc này, một số nút trong gộp các lá ở hai đầu mảng (gọi là **nút vắt ngang**), và ta thiết lập khái niệm **nút chuẩn tắc** để chứng minh các thao tác không bao giờ bị sai lệch bởi các nút này.

> [!def] Nút chuẩn tắc (Canonical Node) và Bậc chuẩn tắc
> Một nút $u \ge 1$ được gọi là **chuẩn tắc** (so với kích thước $n$) nếu tồn tại số nguyên $j \ge 0$ sao cho $B(u, j) \subseteq [n, 2n)$. Khi đó $j$ được gọi là **bậc chuẩn tắc** của $u$. Ngược lại, nếu với mọi $j \ge 0$ đều có $B(u, j) \not\subseteq [n, 2n)$, ta gọi $u$ là **nút vắt ngang (wrap-around node)**.
>
> *Đặc trưng phân rã truy vấn:* Một nút $u$ là nút chuẩn tắc bậc $j$ khi và chỉ khi tồn tại một khoảng truy vấn hợp lệ $[l, r) \subseteq [0, n)$ mà $u$ xuất hiện trực tiếp trong tập nút phân rã của truy vấn đó. Thật vậy, nếu $B(u, j) = [u 2^j, (u+1)2^j) \subseteq [n, 2n)$, thì khi truy vấn đoạn $[u 2^j - n, (u+1)2^j - n)$, hai con trỏ $l_i = u 2^{j-i}$ và $r_i = (u+1)2^{j-i}$ cùng chẵn suốt từ $i = 0$ đến $j - 1$, rồi tại lần lặp $j$ cửa sổ thu về $[u, u + 1)$ và chọn duy nhất nút $u$.

> [!lem] Tính duy nhất của bậc chuẩn tắc và Độ dài khối
> Giả sử $u \ge 1$ là một nút chuẩn tắc với bậc chuẩn tắc $j \ge 0$ (tức $B(u, j) \subseteq [n, 2n)$). Khi đó:
> 1. **Tính duy nhất của bậc:** Với mọi lá $q \in [n, 2n)$ và mọi số nguyên $j' \ge 0$:
>    $$(q \gg j') = u \iff j' = j \text{ và } q \in B(u, j).$$
>    Đặc biệt, bậc chuẩn tắc $j$ của $u$ là **duy nhất**, và tập tất cả các lá nhận $u$ làm tổ tiên thứ $j$ đúng bằng khối $B(u, j)$ gồm chính xác $2^j$ lá liên tiếp.
> 2. **Tính đóng xuống dưới:** Nếu $j \ge 1$, cả hai nút con $2u$ và $2u + 1$ đều là nút chuẩn tắc với bậc chuẩn tắc duy nhất là $j - 1$, quản lý đúng $2^{j-1}$ lá mỗi nút.
> 3. **Giá trị tổng hợp:** $t[u] = \sum_{x \in B(u, j)} t[x]$, trong đó vế phải chỉ gồm các lá thực sự của mảng. Tổng quát, với phép toán kết hợp $\otimes$ bất kỳ, $t[u]$ bằng tích theo thứ tự tăng dần của chỉ số $x \in B(u, j)$.

> [!prf]
> **1. Tính duy nhất của bậc:** Ta có $(q \gg j') = u \iff \lfloor q / 2^{j'} \rfloor = u \iff u 2^{j'} \le q < (u + 1)2^{j'} \iff q \in B(u, j')$. Vì $B(u, j) \subseteq [n, 2n)$ nên $u 2^j \ge n$ và $(u + 1) 2^j \le 2n$. Xét hai trường hợp $j' \ne j$:
> - Nếu $j' > j$: phần tử nhỏ nhất của $B(u, j')$ là $u 2^{j'} \ge 2 \cdot u 2^j \ge 2n$, nên $B(u, j') \cap [n, 2n) = \emptyset$.
> - Nếu $j' < j$: phần tử lớn nhất của $B(u, j')$ là $(u + 1) 2^{j'} - 1 \le (u + 1) 2^{j - 1} - 1 \le n - 1$, nên $B(u, j') \cap [n, 2n) = \emptyset$.
>
> Do đó, với $q \in [n, 2n)$, điều kiện $q \in B(u, j')$ chỉ có thể xảy ra khi $j' = j$. Tính duy nhất của $j$ kéo theo số lá thuộc khối của $u$ luôn cố định là $|B(u, j)| = 2^j$.
>
> **2. Tính đóng xuống dưới:** Khi $j \ge 1$, ta có phân hoạch rời $B(u, j) = B(2u, j - 1) \sqcup B(2u + 1, j - 1) \subseteq [n, 2n)$, nên cả $2u$ và $2u + 1$ đều là nút chuẩn tắc với bậc $j - 1$.
>
> **3. Giá trị tổng hợp:** Quy nạp theo $j$. Với $j = 0$, $B(u, 0) = \{u\}$ hiển nhiên. Với $j \ge 1$, từ $(u + 1)2^j \le 2n$ suy ra $u + 1 \le 2n / 2^j = n / 2^{j-1} \le n$ (vì $j \ge 1$), tức $u \le n - 1$ nên $u$ là nút trong. Áp dụng bất biến $(\mathcal{I})$ (§1) và giả thiết quy nạp cho hai con $2u, 2u + 1$ thu được:
> $$t[u] = t[2u] + t[2u + 1] = \sum_{x \in B(2u, j-1)} t[x] + \sum_{x \in B(2u+1, j-1)} t[x] = \sum_{x \in B(u, j)} t[x].$$
> Lập luận quy nạp hoàn toàn tương tự cho phép toán kết hợp $\otimes$ bất kỳ theo thứ tự từ trái sang phải.

> [!thm] Tính đúng đắn trên mảng kích thước $n \ge 1$ bất kỳ
> Với mọi $n \ge 1$ và mọi khoảng truy vấn $0 \le l < r \le n$:
> 1. Mọi nút $u$ được chọn trong vòng lặp `query(l, r)` hoặc `modify(l, r)` đều là **nút chuẩn tắc** với bậc chuẩn tắc chính là chỉ số lần lặp $j$ tại thời điểm chọn.
> 2. `query(l, r)` trả về chính xác $\sum_{i=l}^{r-1} A[i]$.

> [!prf]
> Đặt $L = l + n$, $R = r + n$. Khi đó $[L, R) \subseteq [n, 2n)$. Theo phân hoạch rời ở §2.2, $[L, R) = \bigsqcup_u B(u, j_u)$ với $j_u$ là chỉ số lần lặp chọn nút $u$. Vì mỗi $B(u, j_u) \subseteq [L, R) \subseteq [n, 2n)$, mọi nút được chọn đều là nút chuẩn tắc với bậc $j_u$. Áp dụng phần (3) của Bổ đề trên và cộng theo các nút được chọn thu được:
> $$\text{res} = \sum_u t[u] = \sum_u \sum_{x \in B(u, j_u)} t[x] = \sum_{x \in [L, R)} t[x] = \sum_{i=l}^{r-1} A[i].$$

> [!prp] Gốc $t[1]$ chỉ chuẩn tắc khi $n = 2^k$
> $$B(1, j) = [2^j, 2^{j+1}) \subseteq [n, 2n) \iff 2^j \ge n \text{ và } 2^{j+1} \le 2n \iff n \le 2^j \le n.$$
> Vậy gốc $t[1]$ là nút chuẩn tắc khi và chỉ khi $n = 2^j$. Với $n \ne 2^k$, gốc là nút vắt ngang, nên theo Định lý trên không bao giờ được chọn: mọi truy vấn hợp lệ, kể cả `query(0, n)`, đều dừng trước khi đọc $t[1]$.

> [!exm] Hiện tượng lệch tầng và nút vắt ngang: $n = 6$, $A = [5, 3, 7, 9, 6, 4]$
> Lá là $t[6..11]$. Nút $2$ quản lý $4$ lá ($A_2..A_5$), trong khi nút $3$ chỉ quản lý $2$ lá ($A_0, A_1$), tuy là hai nút anh em:
> ```text
>                       1:34  (vắt ngang, không bao giờ đọc)
>                  /              \
>           2:26                    3:8
>         /        \               /     \
>      4:16        5:10        6:5       7:3
>      /  \        /  \        A0        A1
>   8:7   9:9   10:6  11:4
>   A2    A3     A4    A5
> ```
> **Truy vấn `query(0, 6)`:** $l = 6$, $r = 12$.
> ```text
> Lần lặp 0: l = 6, r = 12 đều chẵn -> không chọn; dịch bit: l = 3, r = 6
> Lần lặp 1: l = 3 lẻ -> chọn t[3] = 8 (khối B(3,1) = {6,7});  l = 4
>            r = 6 chẵn; dịch bit: l = 2, r = 3
> Lần lặp 2: l = 2 chẵn
>            r = 3 lẻ -> --r = 2, chọn t[2] = 26 (khối B(2,2) = {8..11})
>            dịch bit: l = 1, r = 1 -> dừng
> ```
> Kết quả $8 + 26 = 34$. Hai nút được chọn nằm ở hai độ cao khác nhau (lần lặp $1$ và $2$), và gốc $t[1]$ hoàn toàn không được đọc.

> [!exm] Walkthrough test case $n = 5$, $A = [5, 3, 7, 9, 6]$
> Các lá nằm tại $t[5..9]$, các nút trong tại $t[1..4]$:
> $t_4 = t_8 + t_9 = 15$, $t_3 = t_6 + t_7 = 10$, $t_2 = t_4 + t_5 = 20$, $t_1 = t_2 + t_3 = 30$.
> ```text
>                      1:30 (không bao giờ đọc)
>                 /            \
>            2:20 (vắt ngang)     3:10
>           /       \            /     \
>        4:15       5:5        6:3     7:7
>        /  \       (A0)       (A1)    (A2)
>      8:9  9:6
>      (A3) (A4)
> ```
> Nút $2$ phủ tập lá $\{5, 8, 9\}$, tương ứng $A[0], A[3], A[4]$ (không liên tiếp), nên $t[2]$ là nút vắt ngang. Các nút $3, 4, 5, 6, 7, 8, 9$ đều là nút chuẩn tắc.
>
> **Truy vấn `query(0, 5)`:** $l = 5$, $r = 10$.
> ```text
> Lần lặp 0: idx : 5    6    7    8    9
>            l,r : ^l                        ^r(=10)
>            l = 5 lẻ  -> chọn t[5] = 5 (A[0]), l = 6;  r = 10 chẵn
>            dịch bit: l = 3, r = 5
>
> Lần lặp 1: idx : 3         4
>            l,r : ^l        .   ^r(=5)
>            l = 3 lẻ  -> chọn t[3] = 10 (A[1] + A[2]), l = 4
>            r = 5 lẻ  -> --r = 4, chọn t[4] = 15 (A[3] + A[4])
>            dịch bit: l = 2, r = 2 -> dừng
> ```
> Kết quả $5 + 10 + 15 = 30 = \sum A$. Các nút $1$ và $2$ không hề được đọc.

# 4. Phép kết hợp không giao hoán (Non-Commutative Semigroup)

> [!prob] Bài toán Range Query – Point Update khi phép toán không giao hoán
> Xét bài toán ở §0.1 khi phép toán tổng hợp $\otimes$ có tính kết hợp nhưng **không giao hoán** ($a \otimes b \ne b \otimes a$), chẳng hạn:
> - Nhân ma trận vuông trên đoạn;
> - Nối xâu ký tự;
> - Tính tổng đoạn con lớn nhất (*Maximum Subarray Sum*) hoặc kiểm tra dãy ngoặc đúng trên đoạn.
>
> Khi đó, thứ tự xuất hiện của các phần tử từ trái sang phải trong biểu thức $A[l] \otimes A[l+1] \otimes \dots \otimes A[r-1]$ bắt buộc phải được bảo toàn tuyệt đối.

> [!obs] Trực giác tách hai biến tích lũy trái – phải
> Trong vòng lặp `query(l, r)` từ dưới lên, các nút chọn ở **biên trái** tiến từ trái sang phải, còn các nút chọn ở **biên phải** lùi từ phải sang trái. Do đó ta tách hai biến tích lũy độc lập `resl` và `resr` với quy tắc `resl = combine(resl, t[l++])` và `resr = combine(t[--r], resr)`, cuối cùng trả về `combine(resl, resr)`.

> [!prf]
> Gọi $u_1, \dots, u_a$ là dãy các nút chọn ở biên trái (theo thứ tự thời gian được chọn) và $w_1, \dots, w_b$ là dãy các nút chọn ở biên phải.
>
> Tại lần lặp $j$, khối trái được chọn là $[l2^j, (l+1)2^j)$ nằm ở **đầu** cửa sổ hiện tại, và phần cửa sổ còn lại bắt đầu ngay tại $(l+1)2^j$. Do đó các khối $B(u_1), \dots, B(u_a)$ nối tiếp liền kề từ trái sang phải. Tương tự, khối phải được chọn $[(r-1)2^j, r2^j)$ nằm ở **cuối** cửa sổ và phần còn lại kết thúc ngay trước nó, nên các khối $B(w_b), \dots, B(w_1)$ nối tiếp liền kề từ trái sang phải.
>
> Hợp rời toàn bộ các khối theo đúng thứ tự trên mảng là $B(u_1), \dots, B(u_a), B(w_b), \dots, B(w_1)$. Theo Bổ đề giá trị tổng hợp ở §3 (cho phép toán kết hợp $\otimes$), mỗi $t[u]$ bằng tích theo thứ tự tăng của chỉ số lá trong $B(u, j_u)$, nên kết quả đúng bằng:
> $$t[u_1] \otimes \cdots \otimes t[u_a] \otimes t[w_b] \otimes \cdots \otimes t[w_1] = \text{resl} \otimes \text{resr}.$$
> Nếu gộp chung vào một biến duy nhất theo thứ tự chọn thì biểu thức trở thành $\cdots t[u_a] \otimes t[w_1] \cdots$, làm đảo lộn thứ tự phần tử khi $\otimes$ không giao hoán.

> [!algo] Point Update & Range Query cho phép kết hợp không giao hoán
> > [!code]- C++
> > ```cpp
> > void modify(int p, const Node& v) {     // chú ý thứ tự con trái (p<<1) và con phải (p<<1|1)
> >   for (t[p += n] = v; p >>= 1; ) t[p] = combine(t[p << 1], t[p << 1 | 1]);
> > }
> >
> > Node query(int l, int r) {
> >   bool f1 = true, f2 = true;            // cờ đánh dấu biến tích lũy đang rỗng
> >   Node resl, resr;
> >   for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
> >     if (l & 1) resl = f1 ? t[l++] : combine(resl, t[l++]), f1 = false;
> >     if (r & 1) resr = f2 ? t[--r] : combine(t[--r], resr), f2 = false;
> >   }
> >   if (f2) return resl;
> >   if (f1) return resr;
> >   return combine(resl, resr);
> > }
> > ```

> [!rem] Vì sao dùng hai cờ `f1`, `f2` thay vì phần tử đơn vị
> **Phần tử đơn vị (identity element)** $e \in S$ là phần tử thỏa mãn $e \otimes x = x \otimes e = x$ với mọi $x \in S$ (ví dụ $0$ với phép cộng, $+\infty$ với phép $\min$, ma trận đơn vị $I$ với phép nhân ma trận). Tuy nhiên, trong nhiều bài toán (như tìm đoạn con có tổng lớn nhất hoặc GCD trên cấu trúc phức tạp), việc định nghĩa một phần tử đơn vị giả $e$ rất cồng kềnh. Hai cờ `f1`, `f2` cho phép khởi tạo trực tiếp `resl` và `resr` bằng phần tử đầu tiên gặp được mà không cần phần tử đơn vị (với điều kiện $l < r$). Lưu ý trong `modify`, không được viết `combine(t[p], t[p ^ 1])` vì `p` có thể là con phải (lẻ).

> [!exm] Walkthrough: Nối xâu trên $n = 8$ lá `a..h`, truy vấn `[1, 7)`
> Phép $\otimes$ là nối xâu, mảng lá $A = [a,b,c,d,e,f,g,h]$:
> ```text
>                    1: abcdefgh
>               /                   \
>          2: abcd                    3: efgh
>         /       \                  /       \
>      4: ab      5: cd          6: ef       7: gh
>      / \        / \            / \         / \
>     a   b      c   d          e   f       g   h
> idx: 8   9     10  11         12  13      14  15
> ```
> Kết quả đúng là `"bcdefg"`. Khởi tạo $l = 9$, $r = 15$:
> ```text
> Lần lặp 0: l = 9  lẻ -> resl = t[9]  = "b",   l = 10
>            r = 15 lẻ -> --r = 14, resr = t[14] = "g"
>            dịch bit: l = 5, r = 7
> Lần lặp 1: l = 5  lẻ -> resl = combine("b", t[5]) = "b" + "cd" = "bcd",  l = 6
>            r = 7  lẻ -> --r = 6, resr = combine(t[6], "g") = "ef" + "g" = "efg"
>            dịch bit: l = 3, r = 3 -> dừng
> Kết quả: combine(resl, resr) = "bcd" + "efg" = "bcdefg"   ✓
> ```
> Nếu dùng một biến tích lũy duy nhất, thứ tự ghép sẽ là $b, g, cd, ef \to \text{"bgcdef"}$ (sai).

# 5. Cập nhật đoạn & Truy vấn điểm (Dual Segment Tree)

> [!prob] Bài toán Range Update – Point Query
> Cho mảng $A$ gồm $n$ phần tử (**0-indexed**). Cần thực hiện trực tuyến hai loại thao tác:
> 1. **Cập nhật đoạn (Range Update):** Cộng thêm hằng số $\delta$ vào tất cả các phần tử $A[i]$ với $i \in [l, r)$.
> 2. **Truy vấn điểm (Point Query):** Cho biết giá trị hiện tại của phần tử $A[p]$ ($0 \le p < n$).
>
> Nếu thực hiện cập nhật điểm cho từng phần tử trong $[l, r)$ bằng cây ở §2, mỗi lần cập nhật đoạn tốn tới $O(n \log n)$. Ta có thể đạt $O(\log n)$ cho cả hai thao tác bằng cách **đảo ngược vai trò** của hai hàm `modify` và `query`.

> [!prp] Tính đối ngẫu khi phép cập nhật có tính giao hoán
> Thay vì lưu giá trị tổng hợp của cây con, mỗi nút $u$ trong mảng $t[1..2n-1]$ lưu tổng các lượng tăng $\delta$ **gắn trực tiếp** vào $u$ (không đẩy xuống con).
> - Khi **cập nhật đoạn $[l, r)$**, ta phân rã $[l+n, r+n)$ thành $O(\log n)$ nút chuẩn tắc như vòng lặp `query` ở §2.2 và cộng $\delta$ vào $t[u]$ của các nút đó.
> - Khi **truy vấn điểm $p$**, ta đi ngược từ lá $p + n$ lên gốc $1$ và cộng dồn tất cả các giá trị gắn trên đường đi:
> $$A[p] = A_{\text{init}}[p] + \sum_{u \in \operatorname{Anc}(p+n)} t[u], \qquad \operatorname{Anc}(q) = \{\, q \gg j : 0 \le j < \operatorname{len}(q) \,\}.$$

> [!prf]
> Mọi nút $u$ được chọn bởi `modify(l, r, \delta)` ở lần lặp $j_u$ đều thỏa $B(u, j_u) \subseteq [L, R) \subseteq [n, 2n)$, nên $u$ là nút chuẩn tắc với bậc duy nhất $j_u$. Với lá $q = p + n \in [n, 2n)$ và $j' \ge 0$ bất kỳ, ta có $(q \gg j') = u \iff q \in B(u, j')$; từ tính duy nhất của bậc chuẩn tắc (§3), điều này chỉ xảy ra khi $j' = j_u$ và $q \in B(u, j_u)$. Vậy:
> $$u \in \operatorname{Anc}(q) \iff q \in B(u, j_u).$$
> Vì các khối $B(u, j_u)$ phân hoạch rời đúng $[L, R) = [l+n, r+n)$, lá $q$ nhận đúng một lần $\delta$ từ tổ tiên của nó nếu $q \in [L, R)$ và không nhận gì nếu $q \notin [L, R)$.

> [!algo] Dual Segment Tree: Range Update, Point Query & Dàn toàn bộ mảng
> > [!code]- C++
> > ```cpp
> > void modify(int l, int r, int v) {      // Range update: cộng v vào [l, r), O(log n)
> >   for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
> >     if (l & 1) t[l++] += v;
> >     if (r & 1) t[--r] += v;
> >   }
> > }
> >
> > int query(int p) {                      // Point query: giá trị tích lũy tại p, O(log n)
> >   int res = 0;
> >   for (p += n; p > 0; p >>= 1) res += t[p];
> >   return res;                           // cộng thêm A_init[p] nếu mảng khởi tạo khác 0
> > }
> >
> > void push_all() {                       // O(n): đẩy toàn bộ cập nhật xuống các lá
> >   for (int i = 1; i < n; ++i) {
> >     t[i << 1]     += t[i];
> >     t[i << 1 | 1] += t[i];
> >     t[i] = 0;
> >   }
> > }
> > ```

> [!rem] Tính đúng đắn của `push_all()`
> Nếu sau một chuỗi thao tác cập nhật đoạn ta cần đọc toàn bộ mảng $A[0..n-1]$, thay vì gọi `query(p)` $n$ lần mất $O(n \log n)$, ta dùng `push_all()` trong $O(n)$. Gọi $c_u$ là tổng lượng cập nhật ban đầu gắn tại nút $u$ trước khi gọi `push_all()`. Bằng quy nạp theo chỉ số $i$ tăng dần từ $1$ đến $n - 1$: khi vòng lặp đến nút $i$, nút cha $i \gg 1 < i$ đã đẩy giá trị của nó xuống $i$, nên lúc này $t[i] = c_i + t_{\text{sau}}[i \gg 1] = \sum_{u \in \operatorname{Anc}(i)} c_u$ (do $\operatorname{Anc}(i) = \{i\} \cup \operatorname{Anc}(i \gg 1)$). Các nút vắt ngang luôn có $c_u = 0$ nên việc đẩy xuống hoàn toàn vô hại. Khi kết thúc, mỗi lá $p + n$ giữ đúng $t[p+n] = \sum_{u \in \operatorname{Anc}(p+n)} c_u$.

> [!exm] Walkthrough đối chiếu hai mảng: hai lần Range Update rồi Point Query (Test case $n = 8$)
> Mảng gốc $A_{\text{init}} = [5,3,7,9,6,4,1,2]$, mảng delta $t[0..15]$ khởi tạo toàn $0$:
> ```text
> Trạng thái sau modify(1, 6, +10) và modify(0, 4, +5):
>
> Mảng gốc A_init :  0     1     2     3     4     5     6     7
> Giá trị ban đầu : [5]   [3]   [7]   [9]   [6]   [4]   [1]   [2]
> Cộng [1, 6) +10 :       +10   +10   +10   +10   +10
> Cộng [0, 4) +5  : +5    +5    +5    +5
>                  -----------------------------------------------
> Giá trị thực A  : [10]  [18]  [22]  [24]  [16]  [14]  [1]   [2]
>
> Mảng delta t    :  0 |  1   2   3   4   5   6   7 |  8   9  10  11  12  13  14  15
> Giá trị delta   :  - |  0  +5   0   0 +10 +10   0 |  0 +10   0   0   0   0   0   0
>                             ^           ^   ^            ^
>                         [0,4)+5      [1,6)+10 tách thành t[9], t[5], t[6]
>
> Point Query (cộng ngược từ lá lên gốc):
>   p = 3 -> lá 11 -> tổ tiên {11, 5, 2, 1}: t[11]+t[5]+t[2]+t[1] = 0+10+5+0 = 15 => 9 + 15 = 24  ✓
>   p = 4 -> lá 12 -> tổ tiên {12, 6, 3, 1}: t[12]+t[6]+t[3]+t[1] = 0+10+0+0 = 10 => 6 + 10 = 16  ✓
> ```

> [!warn] Giới hạn của kỹ thuật đối ngẫu
> Kỹ thuật này chỉ hoạt động khi hai phép cập nhật ở hai độ sâu khác nhau có thể hoán đổi thứ tự mà không làm đổi kết quả (như phép cộng hoặc phép XOR). Nếu phép cập nhật là **gán giá trị** (`A[i] = v`), một nút ở tầng trên và một nút ở tầng dưới cùng phủ lá $p$ sẽ không lưu thông tin lần gán nào diễn ra sau. Để xử lý đồng thời **cập nhật đoạn** và **truy vấn đoạn** (kể cả phép gán), ta cần kỹ thuật **Lazy Propagation** ở mục tiếp theo.

# 6. Cập nhật lười (Lazy Propagation)

> [!prob] Bài toán Range Update – Range Query
> Cho mảng $A$ gồm $n$ phần tử (**0-indexed**) và một phép toán tổng hợp có tính kết hợp $\otimes$. Cần thực hiện đồng thời hai loại thao tác trực tuyến trên các đoạn con liên tiếp:
> 1. **Cập nhật đoạn (Range Update):** Biến đổi toàn bộ các phần tử $A[i]$ với $i \in [l, r)$ theo một phép cập nhật $f$ (ví dụ: cộng thêm hằng số $v$, hoặc gán bằng $v$).
> 2. **Truy vấn đoạn (Range Query):** Tính giá trị tổng hợp $A[l] \otimes A[l+1] \otimes \dots \otimes A[r-1]$ trên đoạn $[l, r)$.
>
> **Trực giác (Cơ chế "giấy ghi nợ"):** Nhãn *lazy tag* $d[u]$ giống như một tờ giấy ghi nợ đặt tại nút $u$: nút $u$ ghi *"toàn bộ khối các nút con dưới tôi đang nợ phép biến đổi này"*. Khi cập nhật đoạn phủ trọn khối của $u$, ta chỉ sửa $t[u]$ và ghi nợ vào $d[u]$ rồi dừng lại, không đi sâu xuống dưới. Chỉ khi một thao tác sau đó thực sự đi xuyên qua $u$ xuống các tầng thấp hơn, ta mới trả nợ bằng cách đẩy $d[u]$ xuống hai con trực tiếp của $u$ (`push`). Nhờ đó cả cập nhật đoạn lẫn truy vấn đoạn đều chạy trong $O(\log n)$.

> [!def] Mảng lazy tag $d$ và Bất biến trạng thái
> - Chiều cao cây $h = \operatorname{len}(n) = \lfloor \log_2 n \rfloor + 1$. Cần khởi tạo `h = 32 - __builtin_clz((unsigned)n);` **ngay sau khi đọc giá trị $n$** (không khai báo toàn cục trước `main` khi $n = 0$ vì `__builtin_clz(0)` gây *Undefined Behavior*).
> - Mảng `d[1..n-1]` lưu **lazy tag** đang chờ đẩy xuống **hai con trực tiếp** của nút $p$. Các nút lá không có con nên không cần lưu lazy tag, tổng bộ nhớ là $3n$.
> - **Bất biến trạng thái:** Tại mọi thời điểm ngoài quá trình cập nhật/truy vấn, $t[i]$ luôn **đã bao gồm** tác động của lazy tag $d[i]$ tại chính nút $i$, nhưng **chưa bao gồm** lazy tag của bất kỳ tổ tiên thực sự nào của $i$.

## 6.1. Hai bổ đề nền tảng cho Lazy Propagation

> [!lem] Bổ đề đường đi biên của các nút được chọn
> Trong một thao tác trên $[l, r)$, đặt $L = l + n$, $R = r + n$. Mọi tổ tiên thực sự của bất kỳ nút nào được chọn trong vòng lặp đều là tổ tiên của lá $L$ hoặc của lá $R - 1$.

> [!prf]
> Từ công thức dạng đóng của con trỏ ở §2.2, trước lần lặp $j$ ta có $l_j = \lceil L / 2^j \rceil$ và $r_j = \lfloor R / 2^j \rfloor$, tương đương hai bất biến kẹp biên:
> $$(l_j - 1)\,2^j < L \le l_j\,2^j \quad\text{và}\quad r_j\,2^j \le R < (r_j+1)\,2^j.$$
> - **Biên trái:** Tại lần lặp $j$, nút được chọn là $u = l_j$ lẻ. Nếu $u = 1$ (nút gốc) thì $u$ không có tổ tiên thực sự. Nếu $u \ge 3$, viết $u = 2m + 1$ với nút cha $m = u \gg 1 \ge 1$. Từ bất biến biên trái, $(u-1)2^j < L \le u 2^j$, suy ra:
>   $$L \in [\,(u-1)2^j,\ (u+1)2^j\,) = [2m \cdot 2^j,\ (2m+2) \cdot 2^j) = B(m,\, j+1) \implies m = L \gg (j+1).$$
>   Vậy nút cha $m$ là tổ tiên của lá $L$.
> - **Biên phải:** Nút được chọn là $w = r_j - 1$ với $r_j$ lẻ, viết được dưới dạng $w = 2m'$ với nút cha $m' = w \gg 1 \ge 1$. Từ bất biến biên phải, $r_j 2^j \le R < (r_j+1)2^j$, suy ra:
>   $$R - 1 \in [\,r_j 2^j - 1,\ (r_j+1)2^j - 1\,) \subseteq [\,(r_j-1)2^j,\ (r_j+1)2^j\,) = B(m',\, j+1) \implies m' = (R-1) \gg (j+1).$$
>   Vậy nút cha $m'$ là tổ tiên của lá $R - 1$.
>
> Vì nút cha của mọi nút được chọn đều nằm trên đường đi từ $L$ hoặc $R - 1$ lên gốc, toàn bộ các tổ tiên thực sự của chúng cũng nằm trên hai đường biên này.

> [!lem] Bất biến chuẩn tắc của lazy tag và Tính chính xác của độ dài khối $k$
> Trong mọi biến thể cập nhật lười (tăng đoạn, gán đoạn, biến đổi tuyến tính):
> 1. **Mọi nút $u$ có $d[u] \ne 0$ đều là nút chuẩn tắc**, và nếu $j$ là bậc chuẩn tắc duy nhất của $u$ thì $u$ quản lý chính xác $2^j$ lá. Mọi nút vắt ngang luôn thỏa mãn $d[u] = 0$.
> 2. **Trong `modify` / `add`:** Tại lần lặp $j$, biến độ dài `k` (hoặc `len`) bằng $2^j$, khớp đúng bậc chuẩn tắc $j$ của mọi nút được chọn.
> 3. **Trong `build(p)`:** Tại bước nhảy thứ $j$ ($j \ge 1$) từ lá $p$ lên tổ tiên $u = p \gg j$, biến độ dài bằng $2^j$. Nếu $d[u] \ne 0$, theo tính duy nhất của bậc chuẩn tắc (§3) thì bậc của $u$ bắt buộc bằng $j$, nên khối của $u$ có đúng $2^j$ lá. Nếu $u$ là nút vắt ngang thì $d[u] = 0$ nên không bao giờ mang nhãn nợ.
> 4. **Trong `push(p)`:** Tại bước $s$ (từ $h$ về $1$), biến độ dài bằng $2^{s-1}$ và $i = p \gg s$. Khi $i > 0$ và $d[i] \ne 0$, bậc chuẩn tắc duy nhất của $i$ bắt buộc phải bằng $s$, suy ra hai con $2i, 2i+1$ là nút chuẩn tắc bậc $s - 1$ quản lý đúng $2^{s-1}$ lá mỗi nút.

> [!prf]
> **Tính chất (1):** Quy nạp theo chuỗi thao tác. Ban đầu mọi $d[u] = 0$. Khi chọn $u$ ở lần lặp $j$ của thao tác cập nhật đoạn, $[L, R) \subseteq [n, 2n)$ đảm bảo $B(u, j) \subseteq [n, 2n)$ nên $u$ là nút chuẩn tắc bậc $j$. Khi `push` đẩy lazy tag từ nút $i$ (chuẩn tắc bậc $s$) xuống hai con $2i, 2i+1$, từ $B(i, s) = B(2i, s-1) \sqcup B(2i+1, s-1) \subseteq [n, 2n)$ suy ra hai con là nút chuẩn tắc bậc $s - 1$. Không có thao tác nào ghi $d[u] \ne 0$ lên nút vắt ngang.
>
> **Tính chất (2), (3), (4):** Với lá $p \in [n, 2n)$, nếu $u = p \gg j$ là nút chuẩn tắc thì từ điều kiện $p \in B(u, j)$ và tính duy nhất của bậc chuẩn tắc (§3), bậc của $u$ duy nhất bằng $j$, kéo theo số lá của $u$ đúng bằng $2^j$.

## 6.2. Range Increment & Range Maximum Query

> [!obs] Tính phân phối của phép tăng đối với phép lấy Max
> Với mọi tập chỉ số $I$ và hằng số $\delta$:
> $$\max_{i \in I}(a_i + \delta) = \Big(\max_{i \in I} a_i\Big) + \delta,$$
> độc lập với kích thước $|I|$ và thứ tự thực hiện các phép cộng. Do đó: (i) **không cần `push` trước `inc`** vì các lazy tag cộng giao hoán với nhau, và (ii) **không cần theo dõi độ dài khối** $k$.

> [!algo] Range Increment & Range Max Query trong $O(\log n)$
> > [!code]- C++
> > ```cpp
> > int h;                                  // gán h = 32 - __builtin_clz((unsigned)n) NGAY SAU khi đọc n
> > int d[N];
> >
> > void apply(int p, int v) {              // áp lazy tag cộng v lên nút p
> >   t[p] += v;
> >   if (p < n) d[p] += v;
> > }
> >
> > void build(int p) {                     // cập nhật ngược các tổ tiên của p
> >   while (p > 1) p >>= 1, t[p] = max(t[p << 1], t[p << 1 | 1]) + d[p];
> > }
> >
> > void push(int p) {                      // đẩy lazy tag từ gốc xuống lá p
> >   for (int s = h; s > 0; --s) {
> >     int i = p >> s;
> >     if (i > 0 && d[i] != 0) {
> >       apply(i << 1, d[i]);
> >       apply(i << 1 | 1, d[i]);
> >       d[i] = 0;
> >     }
> >   }
> > }
> >
> > void inc(int l, int r, int v) {         // Range update: cộng v vào [l, r)
> >   if (l >= r) return;
> >   l += n, r += n;
> >   int l0 = l, r0 = r;
> >   for (; l < r; l >>= 1, r >>= 1) {
> >     if (l & 1) apply(l++, v);
> >     if (r & 1) apply(--r, v);
> >   }
> >   build(l0);
> >   build(r0 - 1);
> > }
> >
> > int query(int l, int r) {               // Range query: max trên [l, r)
> >   if (l >= r) return INT_MIN;
> >   l += n, r += n;
> >   push(l);
> >   push(r - 1);
> >   int res = INT_MIN;
> >   for (; l < r; l >>= 1, r >>= 1) {
> >     if (l & 1) res = max(res, t[l++]);
> >     if (r & 1) res = max(t[--r], res);
> >   }
> >   return res;
> > }
> > ```

> [!prf] Tính đúng đắn của `inc` và `query`
> Với mỗi nút $x$, đặt $\mathrm{val}(x) = t[x] + \sum_{a \in \operatorname{Anc}(x) \setminus \{x\}} d[a]$ là **giá trị thực sự** của khối $x$. Ta duy trì bất biến $(\mathcal{J})$: mọi nút chuẩn tắc $x < n$ đều thỏa mãn $t[x] = \max(t[2x], t[2x+1]) + d[x]$.
> 1. **Tính nhất quán giữa các tầng:** Đặt $S = \sum_{a \in \operatorname{Anc}(x) \setminus \{x\}} d[a]$ là tổng tag của các tổ tiên thực sự của $x$. Khi đó $\mathrm{val}(2x) = t[2x] + d[x] + S$ và $\mathrm{val}(2x+1) = t[2x+1] + d[x] + S$, suy ra:
>    $$\max(\mathrm{val}(2x), \mathrm{val}(2x+1)) = \max(t[2x], t[2x+1]) + d[x] + S = t[x] + S = \mathrm{val}(x).$$
>    Quy nạp xuống tận tầng lá cho $\mathrm{val}(u) = \max_{q \in B(u, j)} \mathrm{val}(q)$ với mọi nút chuẩn tắc $u$ bậc $j$.
> 2. **Tác động của `apply(p, v)`:** Cộng $v$ vào cả $t[p]$ và $d[p]$ làm $\mathrm{val}$ của $p$ và mọi hậu duệ của $p$ tăng đúng $v$, trong khi các nút ngoài cây con $p$ không đổi. Bất biến $(\mathcal{J})$ chỉ có thể bị vi phạm tại các tổ tiên thực sự của $p$.
> 3. **Tính đúng đắn của vòng lặp chọn:** Một lá $q \in [n, 2n)$ có tổ tiên được chọn $u$ khi và chỉ khi $q \in B(u, j_u)$ (tính duy nhất của bậc chuẩn tắc, §3), và các khối $B(u, j_u)$ phân hoạch rời đúng $[L, R)$. Vậy $\mathrm{val}(q)$ tăng đúng $v$ nếu $q \in [L, R)$ và không đổi nếu $q \notin [L, R)$.
> 4. **Khôi phục $(\mathcal{J})$ bằng `build`:** Mọi tổ tiên thực sự của các nút được chọn đều nằm trên hai đường biên $L$ và $R - 1$ (§6.1) và được tính lại từ dưới lên. Gọi `build(L)` trước, `build(R - 1)` sau đảm bảo tại tổ tiên chung của hai biên cả hai nhánh con đều đã mang giá trị mới nhất. Bản thân nút chọn nằm trên đường biên vẫn giữ đúng $(\mathcal{J})$ vì hai con của nó không thay đổi.
> 5. **Tác động của `push` tại nút $i$:** Gán $t[c] \mathrel{+}= d[i]$, $d[c] \mathrel{+}= d[i]$ cho hai con $c \in \{2i, 2i+1\}$, rồi đặt $d[i] = 0$. Khi đó $\mathrm{val}$ của $c$ và mọi hậu duệ không đổi (vì $d[i]$ rời khỏi tổng tổ tiên $S$ nhưng được bù vào $t[c]$ và $d[c]$), còn $(\mathcal{J})$ tại $i$ vẫn đúng vì hai con cùng tăng $d[i]$ trong khi $d[i]$ về $0$.
> 6. **Tính đúng đắn của `query`:** Sau hai lệnh `push(L)` và `push(R - 1)`, mọi tổ tiên thực sự của các nút được chọn đều có $d = 0$, nên $t[u] = \mathrm{val}(u) = \max_{q \in B(u, j)} \mathrm{val}(q)$. Lấy $\max$ trên các khối phân hoạch $[L, R)$ cho đáp án chính xác.

> [!exm] Walkthrough: `inc(1, 6, +10)` rồi `query(2, 6)` trên cây Max (Test case $n = 8$)
> **Trạng thái ban đầu** ($A = [5,3,7,9,6,4,1,2]$, mọi $d = 0$):
> ```text
>                       1:9
>                  /            \
>           2:9                     3:6
>        /         \               /         \
>     4:5        5:9         6:6         7:2
>    /   \       /    \      /    \      /    \
>  8:5   9:3   10:7  11:9  12:6  13:4  14:1  15:2
> ```
>
> **Bước 1: Vòng lặp `apply` của `inc(1, 6, +10)`.** $l_0 = 9$, $r_0 = 14$:
> ```text
> Lần lặp 0: l = 9 lẻ  -> apply(9, +10):  t[9] = 13            ; l = 10
>            dịch bit: l = 5, r = 7
> Lần lặp 1: l = 5 lẻ  -> apply(5, +10):  t[5] = 19, d[5] = 10 ; l = 6
>            r = 7 lẻ  -> apply(6, +10):  t[6] = 16, d[6] = 10
>            dịch bit: l = 3, r = 3 -> dừng
> ```
>
> **Bước 2: `build(9)` rồi `build(13)`.**
> ```text
> build(9):  p=4: t[4] = max(t[8], t[9]) + d[4]   = max(5, 13) + 0   = 13
>            p=2: t[2] = max(t[4], t[5]) + d[2]   = max(13, 19) + 0  = 19
>            p=1: t[1] = max(t[2], t[3]) + d[1]   = max(19, 6)       = 19   (t[3] còn cũ)
> build(13): p=6: t[6] = max(t[12], t[13]) + d[6] = max(6, 4) + 10   = 16
>            p=3: t[3] = max(t[6], t[7]) + d[3]   = max(16, 2)       = 16
>            p=1: t[1] = max(t[2], t[3]) + d[1]   = max(19, 16)      = 19   ✓
> ```
> Trạng thái cây sau `inc` (dấu `*` là nút vừa `apply`, `d=+10` là lazy tag chưa đẩy xuống):
> ```text
>                       1:19
>                  /            \
>           2:19                    3:16
>        /         \               /         \
>     4:13       5:19*       6:16*       7:2
>               d=+10       d=+10
>    /   \       /    \      /    \      /    \
>  8:5  9:13*  10:7  11:9  12:6  13:4  14:1  15:2     <- lá 10..13 giữ giá trị cũ
> ```
>
> **Bước 3: `query(2, 6)`.** $l = 10$, $r = 14$. Thực hiện `push` trên hai đường biên:
> ```text
> push(10): đường 1 -> 2 -> 5. d[5] = 10 != 0:
>           apply(10, +10): t[10] = 17;  apply(11, +10): t[11] = 19;  d[5] = 0
> push(13): đường 1 -> 3 -> 6. d[6] = 10 != 0:
>           apply(12, +10): t[12] = 16;  apply(13, +10): t[13] = 14;  d[6] = 0
> ```
> Vòng lặp truy vấn: $l = 10, r = 14$ chẵn nên dịch bit thành $l = 5, r = 7$:
> ```text
> l = 5 lẻ -> res = max(-inf, t[5]) = 19
> r = 7 lẻ -> --r = 6, res = max(t[6], 19) = max(16, 19) = 19
> dừng. Kết quả = 19   ✓   (max của {17, 19, 16, 14})
> ```

## 6.3. Range Assignment & Range Sum Query

> [!prp] Ngữ nghĩa ghi đè của lazy tag phép gán
> Quy ước $d[p] \ne 0$ biểu thị toàn bộ khối của $p$ vừa được gán giá trị $d[p]$, mới hơn mọi lazy tag và giá trị đang nằm trong cây con gốc $p$, và khi đó $t[p] = d[p] \cdot k$ (với $k$ là số lá của khối $p$, được bảo đảm chính xác bởi Bổ đề 6.1 phần 2).
> - **Lazy tag cũ ở tầng dưới** bị ghi đè khi `push` đẩy $d[p]$ xuống hai con: `apply(child, d[p], k)` cập nhật lại cả $t[\text{child}]$ và $d[\text{child}]$.
> - **Lazy tag cũ ở tầng trên** đã được giải phóng bởi hai lệnh `push` ở đầu hàm trước khi ghi tag mới, nên không bao giờ đè ngược lên tag mới.

> [!warn] Giá trị đánh dấu rỗng cho mảng lazy tag $d$
> Cài đặt dưới đây quy ước giá trị gán $v \ne 0$ và dùng $d[p] = 0$ để biểu thị "không có lazy tag". Nếu $0$ là một giá trị gán hợp lệ của phép biến đổi, cần bổ sung mảng `bool has[N]` để đánh dấu trạng thái thay vì kiểm tra `d[p] == 0`.

> [!algo] Range Assignment & Range Sum Query
> > [!code]- C++
> > ```cpp
> > int h;                                  // gán h = 32 - __builtin_clz((unsigned)n) NGAY SAU khi đọc n
> > int d[N];
> >
> > void apply(int p, int v, int k) {       // gán toàn bộ khối của p (k phần tử) = v
> >   t[p] = v * k;
> >   if (p < n) d[p] = v;
> > }
> >
> > void calc(int p, int k) {               // tính lại nút p (k phần tử)
> >   t[p] = d[p] ? d[p] * k : t[p << 1] + t[p << 1 | 1];
> > }
> >
> > void build(int p) {                     // cập nhật ngược các tổ tiên của lá p
> >   for (int k = 2; p > 1; k <<= 1) calc(p >>= 1, k);
> > }
> >
> > void push(int p) {                      // đẩy lazy tag dọc đường gốc -> lá p
> >   for (int s = h, k = 1 << (h - 1); s > 0; --s, k >>= 1) {
> >     int i = p >> s;
> >     if (i > 0 && d[i] != 0) {
> >       apply(i << 1, d[i], k);
> >       apply(i << 1 | 1, d[i], k);
> >       d[i] = 0;
> >     }
> >   }
> > }
> >
> > void modify(int l, int r, int v) {      // Range assign: A[l..r) = v (v != 0)
> >   if (l >= r) return;
> >   l += n, r += n;
> >   push(l);
> >   push(r - 1);
> >   int l0 = l, r0 = r;
> >   for (int k = 1; l < r; l >>= 1, r >>= 1, k <<= 1) {
> >     if (l & 1) apply(l++, v, k);
> >     if (r & 1) apply(--r, v, k);
> >   }
> >   build(l0);
> >   build(r0 - 1);
> > }
> >
> > int query(int l, int r) {               // Range query: tổng trên [l, r)
> >   if (l >= r) return 0;
> >   l += n, r += n;
> >   push(l);
> >   push(r - 1);
> >   int res = 0;
> >   for (; l < r; l >>= 1, r >>= 1) {
> >     if (l & 1) res += t[l++];
> >     if (r & 1) res += t[--r];
> >   }
> >   return res;
> > }
> > ```

> [!prf] Tính đúng đắn của `modify` (gán đoạn) và `query` (tổng đoạn)
> Với mỗi lá $q \in [n, 2n)$, định nghĩa **giá trị thực sự** $\mathrm{val}(q) = d[w]$ nếu tồn tại tổ tiên $w \in \operatorname{Anc}(q)$ có $d[w] \ne 0$ (chọn $w$ gần gốc nhất, tức có chỉ số nhỏ nhất), và $\mathrm{val}(q) = t[q]$ nếu mọi tổ tiên của $q$ đều có $d = 0$. Ta duy trì bất biến $(\mathcal{K})$: mọi nút chuẩn tắc $x$ bậc $j$ thỏa mãn $t[x] = d[x] \cdot 2^j$ nếu $d[x] \ne 0$, và $t[x] = t[2x] + t[2x+1]$ nếu $d[x] = 0$.
> 1. **Nhất quán tổng con:** Nếu mọi tổ tiên thực sự của một nút chuẩn tắc $x$ bậc $j$ đều có $d = 0$, quy nạp theo $j$ từ $(\mathcal{K})$ cho $t[x] = \sum_{q \in B(x, j)} \mathrm{val}(q)$.
> 2. **Tác động của `push` tại nút $i$:** Khi $d[i] \ne 0$, mọi tổ tiên thực sự của $i$ đều đã có $d = 0$ (do vòng lặp `push` quét từ gốc xuống). Gán $d[2i] = d[2i+1] = d[i]$ và $d[i] = 0$ giữ nguyên tổ tiên gần gốc nhất mang nhãn $d[i]$ cho mọi lá dưới $i$, nên $\mathrm{val}(q)$ không đổi; đồng thời `apply` đặt lại $t[2i] = t[2i+1] = d[i] \cdot 2^{s-1}$ nên $(\mathcal{K})$ được bảo toàn.
> 3. **Tác động của `modify(l, r, v)`:** Hai lệnh `push(L)` và `push(R - 1)` xóa sạch mọi nhãn $d \ne 0$ trên toàn bộ tổ tiên thực sự của các nút được chọn (§6.1). Sau đó vòng lặp gọi `apply(u, v, 2^j)` tại các nút chọn $u$ phân hoạch rời $[L, R)$, đặt $d[u] = v$ (trở thành tổ tiên duy nhất có nhãn khác $0$ cho mọi lá $q \in B(u, j)$) và $t[u] = v \cdot 2^j$. Các lá ngoài $[L, R)$ không thuộc khối nào được chọn nên giữ nguyên $\mathrm{val}(q)$. Cuối cùng, hai lệnh `build` khôi phục $(\mathcal{K})$ trên hai đường biên.
> 4. **Tính đúng đắn của `query(l, r)`:** Sau `push(L)` và `push(R - 1)`, mọi tổ tiên thực sự của các nút chọn $u$ đều có $d = 0$, do đó $t[u] = \sum_{q \in B(u, j_u)} \mathrm{val}(q)$ và tổng trên phân hoạch $[L, R)$ cho đáp án chính xác.

> [!rem] Trade-off giữa độ gọn mã nguồn và số lần gọi `calc`
> Cách gọi `build(l0)` và `build(r0 - 1)` tuần tự có thể tính lại các tổ tiên chung hai lần, nhưng vẫn giữ nguyên độ phức tạp $O(\log n)$ (tối đa $2h$ lần `calc`), đồng thời mã nguồn ngắn gọn và loại bỏ hoàn toàn các điều kiện biên phức tạp như trường hợp $l = r = 1$.

> [!exm] Walkthrough: `modify(1, 6, 2)` rồi `modify(2, 4, 9)` (Range Assign & Range Sum)
> **Trạng thái ban đầu** (cây tổng của §1, mọi $d = 0$): $t_1=37$, $t_2=24$, $t_3=13$, $t_4=8$, $t_5=16$, $t_6=10$, $t_7=3$.
>
> **Thao tác 1: `modify(1, 6, 2)`.** $l_0 = 9$, $r_0 = 14$. `push` không tác động vì chưa có lazy tag:
> ```text
> Lần lặp 0 (k=1): l = 9 lẻ -> apply(9, 2, 1):  t[9] = 2                  ; l = 10
>                  dịch bit: l = 5, r = 7, k = 2
> Lần lặp 1 (k=2): l = 5 lẻ -> apply(5, 2, 2):  t[5] = 4, d[5] = 2        ; l = 6
>                  r = 7 lẻ -> apply(6, 2, 2):  t[6] = 4, d[6] = 2
>                  dịch bit: l = 3, r = 3 -> dừng
> build(9):  p=4: d[4] = 0 -> t[4] = t[8] + t[9]  = 5 + 2  = 7
>            p=2: d[2] = 0 -> t[2] = t[4] + t[5]  = 7 + 4  = 11
>            p=1:             t[1] = t[2] + t[3]  = 11 + 13 = 24 (t[3] còn cũ)
> build(13): p=6: d[6] = 2 -> t[6] = d[6] * 2     = 4
>            p=3: d[3] = 0 -> t[3] = t[6] + t[7]  = 4 + 3  = 7
>            p=1:             t[1] = t[2] + t[3]  = 11 + 7  = 18  ✓
> ```
> ```text
>                       1:18
>                  /            \
>           2:11                    3:7
>        /         \               /         \
>     4:7        5:4*        6:4*        7:3
>               d=2         d=2
>    /   \       /    \      /    \      /    \
>  8:5   9:2*  10:7  11:9  12:6  13:4  14:1  15:2   <- lá 10..13 giữ giá trị cũ
> ```
> Mảng thực tế: $[5,2,2,2,2,2,1,2]$, tổng bằng $18$. ✓
>
> **Thao tác 2: `modify(2, 4, 9)`.** $l = 10$, $r = 12$. Bước `push` giải phóng tag cũ trước khi ghi đè:
> ```text
> push(10): đường 1 -> 2 -> 5. d[5] = 2 != 0:
>           apply(10, 2, 1): t[10] = 2;  apply(11, 2, 1): t[11] = 2;  d[5] = 0
> push(11): d[5] = 0 rồi, không làm gì.
> ```
> Hai lá $10, 11$ nhận giá trị $2$ trước khi bị đoạn mới ghi đè. Sau `push`, vòng lặp thực thi:
> ```text
> Lần lặp 0 (k=1): l = 10, r = 12 đều chẵn -> không chọn; dịch bit: l = 5, r = 6, k = 2
> Lần lặp 1 (k=2): l = 5 lẻ -> apply(5, 9, 2): t[5] = 18, d[5] = 9 ; l = 6
>                  r = 6 chẵn
>                  dịch bit: l = 3, r = 3 -> dừng
> build(10): p=5: d[5] = 9 -> t[5] = 9 * 2 = 18
>            p=2: d[2] = 0 -> t[2] = t[4] + t[5] = 7 + 18 = 25
>            p=1:             t[1] = t[2] + t[3] = 25 + 7  = 32
> build(11): cho cùng kết quả: 18, 25, 32.
> ```
> Mảng thực tế: $[5,2,9,9,2,2,1,2]$, tổng bằng $32$. ✓

# 7. Template và Tổng kết

> [!algo] template
> > [!code]- C++
> > ```cpp
> > #include <bits/stdc++.h>
> > using namespace std;
> >
> > // Iterative Segment Tree (Bottom-Up), 0-indexed, half-open interval [l, r).
> > // Hỗ trợ: Point Assign, Range Add (Lazy Propagation), Range Sum Query.
> > struct SegTree {
> >   using T = long long;
> >   int n, h;
> >   vector<T> t;   // t[1..2n-1]: lưu giá trị nút (t[n+i] ứng với A[i])
> >   vector<T> d;   // d[1..n-1]: lưu lazy tag cộng còn nợ cho hai con
> >
> >   explicit SegTree(int n)
> >       : n(n), h(n > 0 ? 32 - __builtin_clz((unsigned)n) : 0), t(2 * n, 0), d(n, 0) {}
> >
> >   static T combine(T a, T b) { return a + b; }        // phép kết hợp (trái, phải)
> >
> >   // Áp lazy tag cộng v lên nút p quản lý len phần tử
> >   void apply(int p, T v, int len) {
> >     t[p] += v * len;
> >     if (p < n) d[p] += v;
> >   }
> >
> >   // Tính lại nút p từ hai con; nếu p là nút vắt ngang thì d[p] == 0 nên d[p] * len == 0
> >   void pull(int p, int len) {
> >     t[p] = combine(t[p << 1], t[p << 1 | 1]) + d[p] * len;
> >   }
> >
> >   // Cập nhật ngược các tổ tiên của nút p, độ dài khối khởi đầu là 2
> >   void build_up(int p) {
> >     for (int len = 2; p > 1; len <<= 1) pull(p >>= 1, len);
> >   }
> >
> >   // Đẩy lazy tag dọc đường từ gốc xuống lá p (p đã cộng n)
> >   void push(int p) {
> >     for (int s = h, len = 1 << (h - 1); s > 0; --s, len >>= 1) {
> >       int i = p >> s;
> >       if (i > 0 && d[i] != 0) {
> >         apply(i << 1, d[i], len);
> >         apply(i << 1 | 1, d[i], len);
> >         d[i] = 0;
> >       }
> >     }
> >   }
> >
> >   // Dựng cây từ mảng a (kích thước n): O(n)
> >   void init(const vector<T>& a) {
> >     for (int i = 0; i < n; ++i) t[n + i] = a[i];
> >     for (int i = n - 1; i > 0; --i) t[i] = combine(t[i << 1], t[i << 1 | 1]);
> >     fill(d.begin(), d.end(), 0);
> >   }
> >
> >   // Point update: gán A[pos] = v, O(log n). Phải push trước vì phép gán không giao hoán với tag cộng.
> >   void set(int pos, T v) {
> >     int p = pos + n;
> >     push(p);
> >     t[p] = v;
> >     build_up(p);
> >   }
> >
> >   // Range update: cộng v vào mọi A[i] với i thuộc [l, r), O(log n)
> >   void add(int l, int r, T v) {
> >     if (l >= r || v == 0) return;
> >     l += n, r += n;
> >     int l0 = l, r0 = r - 1;
> >     for (int len = 1; l < r; l >>= 1, r >>= 1, len <<= 1) {
> >       if (l & 1) apply(l++, v, len);
> >       if (r & 1) apply(--r, v, len);
> >     }
> >     build_up(l0);
> >     build_up(r0);
> >   }
> >
> >   // Range query: tổng trên [l, r), O(log n). Hai biến resl/resr giữ đúng thứ tự kết hợp.
> >   T query(int l, int r) {
> >     if (l >= r) return 0;
> >     l += n, r += n;
> >     push(l);
> >     push(r - 1);
> >     T resl = 0, resr = 0;               // phần tử đơn vị (identity element) của combine
> >     for (; l < r; l >>= 1, r >>= 1) {
> >       if (l & 1) resl = combine(resl, t[l++]);
> >       if (r & 1) resr = combine(t[--r], resr);
> >     }
> >     return combine(resl, resr);
> >   }
> > };
> >
> > int main() {
> >   ios::sync_with_stdio(false);
> >   cin.tie(nullptr);
> >
> >   vector<long long> a = {5, 3, 7, 9, 6, 4, 1, 2};
> >   SegTree st((int)a.size());
> >   st.init(a);
> >
> >   cout << st.query(1, 6) << '\n';       // 3 + 7 + 9 + 6 + 4 = 29
> >
> >   st.add(2, 7, 10);                     // a = {5, 3, 17, 19, 16, 14, 11, 2}
> >   cout << st.query(0, 8) << '\n';       // 87
> >
> >   st.set(3, 100);                       // a = {5, 3, 17, 100, 16, 14, 11, 2}
> >   cout << st.query(2, 5) << '\n';       // 17 + 100 + 16 = 133
> >
> >   return 0;
> > }
> > ```

> [!rem] Hướng dẫn tùy biến template
> - **Thay đổi phép toán tổng hợp (Monoid):** `query` giữ đúng thứ tự kết hợp cho `combine` bất kỳ có tính kết hợp (kể cả không giao hoán) nhờ tách hai biến `resl`, `resr` như §4; chỉ cần sửa `combine` và phần tử đơn vị khởi tạo của `resl`, `resr`.
> - **Thay đổi phép cập nhật lười (Lazy Tag):** Phần cập nhật lười chỉ đúng khi tác động của lazy tag **phân phối** qua `combine` (cần sửa lại `apply` và `pull` cho tương ứng). Với cập nhật cộng – truy vấn tổng: $\sum (a_i + v) = \sum a_i + v \cdot \text{len}$. Với cập nhật cộng – truy vấn max/min: bỏ thừa số `len` (§6.2). Với cập nhật gán – truy vấn tổng: dùng phép gán đè $v \cdot \text{len}$ (§6.3).
> - **Point Update (`set`):** Luôn gọi `push(p)` trước khi gán giá trị mới cho lá, trừ khi phép cập nhật có tính giao hoán với lazy tag đang tồn đọng.

> [!nota] Tổng kết các biến thể, truy vấn và độ phức tạp
> $$
> \begin{array}{l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} c @{\hspace{6pt}}|@{\hspace{6pt}} c}
> \textbf{Biến thể} & \textbf{Cập nhật} & \textbf{Truy vấn} & \textbf{Thời gian} & \textbf{Bộ nhớ} \\
> \hline
> \begin{array}{@{}l@{}} \text{Cơ bản} \\ \text{(§1, §2)} \end{array} & A[p] \leftarrow v & \begin{array}{@{}l@{}} \bigoplus_{i \in [l, r)} A[i] \\ \text{(giao hoán)} \end{array} & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 2n \\
> \hline
> \begin{array}{@{}l@{}} \text{Không giao hoán} \\ \text{(§4)} \end{array} & A[p] \leftarrow v & \begin{array}{@{}l@{}} \bigotimes_{i \in [l, r)} A[i] \\ \text{(kết hợp)} \end{array} & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 2n \\
> \hline
> \begin{array}{@{}l@{}} \text{Dual SegTree} \\ \text{(§5)} \end{array} & A[l..r) \oplus\!= \delta & \begin{array}{@{}l@{}} A[p] \text{ hoặc} \\ \text{dàn mảng } O(n) \end{array} & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 2n \\
> \hline
> \begin{array}{@{}l@{}} \text{Lazy: Tăng -- Max} \\ \text{(§6.2)} \end{array} & A[l..r) +\!= v & \max_{i \in [l, r)} A[i] & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 3n \\
> \hline
> \begin{array}{@{}l@{}} \text{Lazy: Gán -- Tổng} \\ \text{(§6.3)} \end{array} & A[l..r) \leftarrow v & \sum_{i \in [l, r)} A[i] & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 3n \\
> \hline
> \begin{array}{@{}l@{}} \text{Template} \\ \text{(§7)} \end{array} & \begin{array}{@{}l@{}} A[p] \leftarrow v \\ A[l..r) +\!= v \end{array} & \sum_{i \in [l, r)} A[i] & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 3n
> \end{array}
> $$