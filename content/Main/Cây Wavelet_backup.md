
# 0. Tổng quan bài toán, Nén tọa độ và Nền tảng chia bit

## 0.1. Bài toán nền tảng và Quy ước ký hiệu

> [!prob] Bài toán truy vấn hai chiều trên mảng tĩnh (2D Index–Value Range Queries)
> Cho mảng tĩnh $A$ gồm $n$ phần tử (**0-indexed** từ $0$ đến $n - 1$, giá trị không đổi trong suốt quá trình truy vấn) và $q$ truy vấn trực tuyến (*online*) trên các đoạn con nửa mở $[l, r)$ ($0 \le l < r \le n$). Cần hỗ trợ đồng thời ba loại truy vấn cơ bản:
> 1. **Đếm tần suất điểm (Range Count):** Đếm số phần tử có giá trị bằng đúng $K$ trong đoạn $[l, r)$:
>    $$\operatorname{count\_eq}(l, r, K) = \big\vert{}\{\, i \in [l, r) : A[i] = K \,\}\big\vert{}.$$
> 2. **Đếm tần suất theo ngưỡng (Range Frequency):** Đếm số phần tử có giá trị không vượt quá $K$ (tổng quát là thuộc đoạn giá trị đóng $[x, y]$) trong $[l, r)$:
>    $$\operatorname{count\_leq}(l, r, K) = \big\vert{}\{\, i \in [l, r) : A[i] \le K \,\}\big\vert{}.$$
> 3. **Thống kê thứ tự trên đoạn (Range $k$-th Order Statistic):** Tìm phần tử nhỏ thứ $k$ (theo thứ hạng **0-indexed**, với $0 \le k < r - l$) sau khi sắp xếp không giảm các phần tử của $A[l..r-1]$.
>
> **Động lực:** Với kích thước lớn (chẳng hạn $n, q \le 10^5$ và $\vert{}A[i]\vert{} \le 10^9$), thuật toán sao chép và sắp xếp trực tiếp từng đoạn truy vấn tốn $O(q \cdot n \log n)$, không khả thi trong thực tế. **Cây Wavelet (Wavelet Tree)** tổ chức dữ liệu theo từng tầng bit của miền giá trị trên mảng phẳng, cho phép trả lời trọn vẹn cả ba truy vấn trên trong cùng một cấu trúc duy nhất với độ phức tạp **$O(\log \sigma)$** mỗi truy vấn (trong đó $\sigma \le n$ là số giá trị phân biệt của mảng).

> [!obs] Khác biệt cốt lõi so với Cây phân đoạn
> **Cây phân đoạn (Segment Tree)** chia đôi tuần tự **miền chỉ số mảng** $[0, n)$ và lưu tại mỗi nút một giá trị tổng hợp đại số (như tổng, $\min$, $\max$) để hỗ trợ cập nhật động $O(\log n)$, nhưng không lưu phân bố chi tiết của từng giá trị bên trong đoạn.
>
> Ngược lại, **Cây Wavelet** chia đôi tuần tự **miền giá trị** (theo từng bit từ cao xuống thấp) trong khi **bảo toàn thứ tự xuất hiện tương đối theo chỉ số** của các phần tử ở mọi tầng. Nhờ vậy, cấu trúc lọc đồng thời cả điều kiện **vị trí $[l, r)$** lẫn điều kiện **giá trị $[x, y]$** trong $O(\log \sigma)$.

> [!nota] Quy ước ký hiệu, Kiểu dữ liệu và Test case minh họa
> - **Giao diện chỉ số và khoảng nửa mở:** Toàn bộ hàm công khai nhận chỉ số **0-indexed** trên mảng $A[0..n-1]$ và **khoảng nửa mở $[l, r) = \{i \in \mathbb{Z} : l \le i < r\}$** ($0 \le l \le r \le n$). Khoảng rỗng khi và chỉ khi $l = r$, và độ dài khoảng là $\vert{}[l, r)\vert{} = r - l$.
> - **Thứ hạng $k$ (0-indexed):** Truy vấn `kth_smallest(l, r, k)` nhận $k \in [0, r - l)$, trong đó $k = 0$ trả về phần tử nhỏ nhất và $k = r - l - 1$ trả về phần tử lớn nhất trên $[l, r)$. (Nếu bài toán cho thứ hạng 1-indexed $k_1 \in [1, r - l]$, chỉ cần truyền $k = k_1 - 1$).
> - **Kiểu dữ liệu:** Các đoạn mã minh họa dùng kiểu `int` (và `uint64_t` cho từ máy $64$-bit khi nén bitvector); nếu giá trị phần tử vượt quá $2 \cdot 10^9$, có thể đổi kiểu phần tử mảng $A$ và `vals` sang `long long` mà không làm thay đổi kích thước chỉ số nén.
> - **Test case minh họa:** Mảng $n = 8$, $A = [5, 3, 7, 9, 6, 4, 1, 2]$. Sau nén tọa độ thu được $\sigma = 8$ giá trị phân biệt $V = [1, 2, 3, 4, 5, 6, 7, 9]$ và mảng chỉ số nén $\tilde{A} = [4, 2, 6, 7, 5, 3, 0, 1]$ ($L = 3$ tầng bit).

## 0.2. Nén tọa độ và Biểu diễn nhị phân trên miền giá trị

> [!def] Nén tọa độ (Coordinate Compression) và Số tầng bit $L$
> Cho mảng $A[0..n-1]$ ($n \ge 1$). Sắp xếp và loại bỏ các phần tử trùng lặp của $A$ để thu được mảng giá trị tăng ngặt $V[0..\sigma - 1]$ với $1 \le \sigma \le n$. Ánh xạ mỗi phần tử $A[i]$ sang **chỉ số nén** không âm:
> $$\tilde{A}[i] = \operatorname{lower\_bound}(V, A[i]) \in [0, \sigma - 1] \quad \forall\, i \in [0, n - 1].$$
> Đặt **số tầng bit** $L$ của cấu trúc là độ dài bit tối thiểu đủ để biểu diễn mọi chỉ số nén trong $[0, \sigma - 1]$:
> $$L = \begin{cases} 1 & \text{nếu } \sigma = 1, \\ \lceil \log_2 \sigma \rceil = 32 - \operatorname{clz}(\text{unsigned}(\sigma - 1)) & \text{nếu } \sigma \ge 2, \end{cases}$$
> trong đó `__builtin_clz` đếm số bit $0$ đứng đầu của số nguyên $32$-bit không dấu trong thời gian $O(1)$. Khi đó $[0, \sigma - 1] \subseteq [0, 2^L)$ và $L \le \max(1, \lceil \log_2 n \rceil) = O(\log n)$. Với $\sigma \ge 2$, $L = \operatorname{len}(\sigma - 1)$ theo định nghĩa độ dài bit ở bài *Cây phân đoạn*.

> [!def] Trích xuất bit $\beta_b(x)$ và Quy tắc rẽ nhánh theo tầng
> Mỗi chỉ số nén $x \in [0, 2^L)$ có biểu diễn nhị phân $L$ bit từ bit có trọng số cao nhất (MSB, vị trí $L - 1$) xuống bit thấp nhất (LSB, vị trí $0$):
> $$x = \sum_{b = 0}^{L - 1} \beta_b(x)\, 2^b, \qquad \beta_b(x) := (x \gg b) \mathbin{\&} 1 \in \{0, 1\}.$$
> Tại tầng độ sâu $d \in [0, L - 1]$, cấu trúc phân loại các phần tử dựa trên bit thứ $b = L - 1 - d$:
> - $\beta_b(x) = 0 \iff x$ thuộc **nửa dưới** của miền giá trị hiện tại (**rẽ sang nhánh trái**).
> - $\beta_b(x) = 1 \iff x$ thuộc **nửa trên** của miền giá trị hiện tại (**rẽ sang nhánh phải**).

> [!rem] Ý nghĩa hình học của việc chia theo bit $\beta_b(x)$
> Khi miền giá trị ban đầu được mở rộng lên lũy thừa của $2$ là $[0, 2^L)$, điểm chia trung vị tại tầng $d = 0$ là $\operatorname{mid} = 2^{L-1} - 1$: các số $x \in [0, 2^{L-1})$ có bit cao nhất $\beta_{L-1}(x) = 0$, còn các số $x \in [2^{L-1}, 2^L)$ có $\beta_{L-1}(x) = 1$. Tiếp tục xét các bit thấp hơn ở các tầng $d = 1, \dots, L - 1$ chính là phép chia đôi tuần tự miền giá trị mà không cần lưu biên $[\operatorname{lo}, \operatorname{hi}, \operatorname{mid}]$.

# 1. Cấu trúc lưu trữ mảng phẳng và Dựng cây (Build)

## 1.1. Bố cục mảng phẳng theo tầng và Phép ánh xạ khoảng nửa mở

> [!def] Bố cục mảng phẳng theo tầng và Mảng cộng dồn rẽ trái $B_d$
> Xuất phát từ mảng chỉ số nén $A^{(0)}[0..n-1] = \tilde{A}[0..n-1]$. Với mỗi tầng $d = 0, 1, \dots, L - 1$ (ứng với vị trí bit $b = L - 1 - d$), cây Wavelet duy trì một tầng mảng phẳng gồm:
> 1. **Mảng cộng dồn rẽ trái $B_d[0..n]$:** Lưu số lượng phần tử có bit $\beta_b = 0$ (rẽ trái) trong tiền tố độ dài $i$ của mảng trạng thái $A^{(d)}$:
>    $$B_d[0] = 0, \qquad B_d[i] = \sum_{j = 0}^{i - 1} \big(1 - \beta_b(A^{(d)}[j])\big) \quad \forall\, i \in [1, n].$$
> 2. **Cột mốc ranh giới trái–phải $z_d$:** Tổng số phần tử rẽ trái trên toàn bộ mảng tại tầng $d$:
>    $$z_d := B_d[n].$$
> 3. **Phép chuyển tầng $A^{(d)} \to A^{(d+1)}$:** Phân hoạch ổn định `std::stable_partition` toàn bộ mảng $A^{(d)}[0..n-1]$ theo điều kiện $\beta_b(x) = 0$:
>    - Nửa trái $A^{(d+1)}[0..z_d - 1]$ gồm toàn bộ các phần tử của $A^{(d)}$ có $\beta_b(x) = 0$, **giữ nguyên thứ tự xuất hiện ban đầu**.
>    - Nửa phải $A^{(d+1)}[z_d..n - 1]$ gồm toàn bộ các phần tử của $A^{(d)}$ có $\beta_b(x) = 1$, **giữ nguyên thứ tự xuất hiện ban đầu**.
> ```text
> Tầng d (xét bit b = L - 1 - d):
>   A^(d)[0..n-1] :  [ ... các phần tử trộn lẫn bit b=0 và bit b=1 ... ]
>                                |  stable_partition (bit b == 0)
>                                v
>   A^(d+1)[0..n-1]: [  tất cả phần tử bit b=0  |  tất cả phần tử bit b=1  ]
>                    0                         z_d                        n
> ```

> [!lem] Bổ đề bất biến khối giá trị và Công thức ánh xạ khoảng nửa mở $[l, r)$
> Với mỗi tầng $d \in [0, L]$ và mỗi tiền tố bit $p \in [0, 2^d)$, định nghĩa **lớp tương đương giá trị** $C(d, p) = \{\, x \in [0, 2^L) : (x \gg (L - d)) = p \,\}$ (tập các số có $d$ bit cao nhất tạo thành số $p$). Khi đó:
> 1. **Tính liên tiếp của mọi khối giá trị:** Tại tầng $d$, toàn bộ các phần tử của mảng gốc có chỉ số nén thuộc $C(d, p)$ luôn nằm **liên tiếp** thành một khoảng nửa mở $U_{d, p} = [s_{d,p}, e_{d,p}) \subseteq [0, n)$ trong $A^{(d)}$, và giữ nguyên thứ tự xuất hiện ban đầu.
> 2. **Công thức ánh xạ khoảng nửa mở:** Giả sử tại tầng $d$, khoảng nửa mở $[l, r)$ nằm trọn trong một khối lớp $U_{d, p}$ ($s_{d,p} \le l \le r \le e_{d,p}$). Đặt $b = L - 1 - d$. Khi chuyển xuống tầng $d + 1$:
>    - Các phần tử thuộc $[l, r)$ có $\beta_b(x) = 0$ (rẽ trái) nằm trọn trong khối con $U_{d+1, 2p}$ tại đúng khoảng nửa mở:
>      $$[l_0, r_0) = [\,B_d[l],\ B_d[r]\,), \qquad \text{số lượng: } \operatorname{cnt}_0(l, r) = B_d[r] - B_d[l].$$
>    - Các phần tử thuộc $[l, r)$ có $\beta_b(x) = 1$ (rẽ phải) nằm trọn trong khối con $U_{d+1, 2p+1}$ tại đúng khoảng nửa mở:
>      $$[l_1, r_1) = [\,z_d + (l - B_d[l]),\ z_d + (r - B_d[r])\,), \qquad \text{số lượng: } \operatorname{cnt}_1(l, r) = (r - l) - (B_d[r] - B_d[l]).$$

> [!prf]
> **1. Tính liên tiếp của khối giá trị (quy nạp theo $d$):** Với $d = 0$, $C(0, 0) = [0, 2^L)$ phủ toàn bộ $U_{0, 0} = [0, n)$. Giả sử tại tầng $d$, mọi lớp $C(d, p)$ đều tạo thành các khoảng nửa mở liên tiếp $U_{d, p} = [s_{d,p}, e_{d,p})$ trong $A^{(d)}$. Khi thực hiện `stable_partition` toàn cục theo điều kiện $\beta_b(x) = 0$:
> - Toàn bộ phần tử có $\beta_b(x) = 0$ của cả mảng được gom vào $[0, z_d)$ theo đúng thứ tự xuất hiện trong $A^{(d)}$. Vì các khối $U_{d, p}$ rời nhau và kề nhau, tập con các phần tử $\beta_b(x) = 0$ của riêng khối $U_{d, p}$ (chính là lớp con $C(d+1, 2p)$) nằm liền kề nhau trong $[0, z_d)$ bắt đầu tại vị trí $s_{d+1, 2p} = B_d[s_{d,p}]$ và kết thúc tại $e_{d+1, 2p} = B_d[e_{d,p}]$.
> - Tương tự, toàn bộ phần tử có $\beta_b(x) = 1$ của cả mảng được gom vào $[z_d, n)$ theo đúng thứ tự xuất hiện trong $A^{(d)}$. Tập con $\beta_b(x) = 1$ của khối $U_{d, p}$ (chính là lớp con $C(d+1, 2p+1)$) nằm liền kề nhau bắt đầu tại $s_{d+1, 2p+1} = z_d + (s_{d,p} - B_d[s_{d,p}])$ và kết thúc tại $e_{d+1, 2p+1} = z_d + (e_{d,p} - B_d[e_{d,p}])$.
>
> **2. Công thức ánh xạ khoảng $[l, r) \subseteq U_{d, p}$:**
> - Trong nội bộ khối $U_{d, p}$, số phần tử có $\beta_b(x) = 0$ đứng trước $l$ là $B_d[l] - B_d[s_{d,p}]$, và đứng trước $r$ là $B_d[r] - B_d[s_{d,p}]$. Cộng thêm điểm bắt đầu $s_{d+1, 2p} = B_d[s_{d,p}]$ của khối con $U_{d+1, 2p}$ làm triệt tiêu biên $s_{d,p}$, thu được tọa độ toàn cục:
>   $$l_0 = B_d[s_{d,p}] + \big(B_d[l] - B_d[s_{d,p}]\big) = B_d[l], \qquad r_0 = B_d[s_{d,p}] + \big(B_d[r] - B_d[s_{d,p}]\big) = B_d[r].$$
> - Tương tự, trong nội bộ $U_{d, p}$, số phần tử có $\beta_b(x) = 1$ đứng trước $l$ là $(l - B_d[l]) - (s_{d,p} - B_d[s_{d,p}])$. Cộng thêm điểm bắt đầu $s_{d+1, 2p+1} = z_d + (s_{d,p} - B_d[s_{d,p}])$ của khối con $U_{d+1, 2p+1}$ một lần nữa triệt tiêu hoàn toàn biên $s_{d,p}$:
>   $$l_1 = z_d + (s_{d,p} - B_d[s_{d,p}]) + \big((l - B_d[l]) - (s_{d,p} - B_d[s_{d,p}])\big) = z_d + (l - B_d[l]),$$
>   và biên phải là $r_1 = z_d + (r - B_d[r])$.

> [!rem] Hệ quả của phép triệt tiêu biên khối và Khoảng nửa mở
> Nhờ biên khối $s_{d, p}$ tự triệt tiêu trong cả hai nhánh và quy ước khoảng nửa mở $[l, r)$, cả hai đầu mút $l$ và $r$ biến đổi theo **cùng một công thức đối xứng** mà không cần cộng trừ hằng số $1$, đồng thời thuật toán truy vấn chỉ cần lưu duy nhất cặp con trỏ $[l, r)$ qua các tầng.

## 1.2. Thuật toán dựng cây trong $\Theta(n \log n)$

> [!prp] Tính đúng đắn và Độ phức tạp dựng cây (`build`)
> Vòng lặp dựng cây duyệt $d$ từ $0$ đến $L - 1$ ($b = L - 1 - d$):
> 1. **Thời gian:** Nén tọa độ mất $\Theta(n \log n)$; mỗi tầng $d \in [0, L - 1]$ tính mảng cộng dồn $B_d[0..n]$ và phân hoạch ổn định `std::stable_partition` trên $n$ phần tử trong $\Theta(n)$. Tổng thời gian dựng cây là $\Theta(n \log n)$ (hoặc $\Theta(n \log \sigma)$ nếu mảng đầu vào đã nén sẵn).
> 2. **Bộ nhớ:** Mảng `B` hai chiều gồm $L$ hàng, mỗi hàng $n + 1$ phần tử, tiêu tốn $\Theta(n \log \sigma)$ ô nhớ (sẽ được nén xuống $\approx 1.5 n \log \sigma$ bit ở §3).

> [!prf]
> Tại mỗi tầng $d$, vòng lặp tính $B_d[i + 1] = B_d[i] + \text{pred}(\text{cur}[i])$ thực hiện $n$ phép tính $O(1)$. Hàm chuẩn `std::stable_partition` phân hoạch đoạn `cur[0..n)` theo điều kiện `pred` và bảo toàn thứ tự tương đối của các phần tử cùng nhóm trong thời gian $\Theta(n)$. Nhân qua $L = O(\log \sigma)$ tầng thu được $\Theta(n \log \sigma)$, cộng với $\Theta(n \log n)$ sắp xếp nén tọa độ ban đầu cho tổng thời gian $\Theta(n \log n)$.

> [!algo] Dựng cây Wavelet mảng phẳng (`build`)
> > [!code]- C++
> > ```cpp
> > int n, sigma, L;
> > vector<int> vals;                       // bảng ánh xạ ngược: chỉ số nén -> giá trị gốc
> > vector<vector<int>> B;                  // B[d][0..n]: mảng cộng dồn bit b == 0 tại tầng d
> > vector<int> z;                          // z[d] = B[d][n]: ranh giới giữa bit 0 và bit 1
> >
> > void build(const vector<int>& a) {      // O(n log n): không làm thay đổi mảng a gốc
> >   n = (int)a.size();
> >   vals = a;
> >   sort(vals.begin(), vals.end());
> >   vals.erase(unique(vals.begin(), vals.end()), vals.end());
> >   sigma = (int)vals.size();
> >   L = (sigma <= 1) ? 1 : (32 - __builtin_clz((unsigned)(sigma - 1)));
> >
> >   vector<int> cur(n);
> >   for (int i = 0; i < n; ++i) {
> >     cur[i] = int(lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin());
> >   }
> >
> >   B.assign(L, vector<int>(n + 1, 0));
> >   z.assign(L, 0);
> >   for (int d = 0; d < L; ++d) {
> >     int b = L - 1 - d;
> >     auto pred = [b](int x) { return ((x >> b) & 1) == 0; };
> >     for (int i = 0; i < n; ++i) B[d][i + 1] = B[d][i] + pred(cur[i]);
> >     z[d] = B[d][n];
> >     stable_partition(cur.begin(), cur.end(), pred);
> >   }
> > }
> > ```

> [!exm] Walkthrough quá trình `build()` và Sơ đồ các tầng (Test case $n = 8$)
> Với mảng gốc $A = [5, 3, 7, 9, 6, 4, 1, 2]$ ($n = 8$), sau nén tọa độ:
> - Bảng giá trị phân biệt $V[0..7] = [1, 2, 3, 4, 5, 6, 7, 9]$ ($\sigma = 8 \implies L = 3$ tầng bit).
> - Mảng chỉ số nén ban đầu $A^{(0)} = [4, 2, 6, 7, 5, 3, 0, 1]$:
> ```text
> Tầng d = 0 (xét bit b = 2, mask 100_2):
>   Chỉ số i   :  0       1       2       3       4       5       6       7
>   A^(0)      :  4(100)  2(010)  6(110)  7(111)  5(101)  3(011)  0(000)  1(001)
>   bit b == 0?:    0       1       0       0       0       1       1       1
>   B[0][0..8] : 0   0       1       1       1       1       2       3       4   (z[0] = 4)
>   stable_partition -> A^(1) = [ 2, 3, 0, 1 | 4, 6, 7, 5 ]
>                                 \_ bit=0 _/ \_ bit=1 _/
>
> Tầng d = 1 (xét bit b = 1, mask 010_2):
>   A^(1)      :  2(010)  3(011)  0(000)  1(001) | 4(100)  6(110)  7(111)  5(101)
>   bit b == 0?:    0       0       1       1    |   1       0       0       1
>   B[1][0..8] : 0   0       0       1       2    |   3       3       3       4   (z[1] = 4)
>   stable_partition -> A^(2) = [ 0, 1 | 4, 5 | 2, 3 | 6, 7 ]
>   tiền tố 2 bit   :           00       10       01       11
>
> Tầng d = 2 (xét bit b = 0, mask 001_2):
>   A^(2)      :  0(000)  1(001) | 4(100)  5(101) | 2(010)  3(011) | 6(110)  7(111)
>   bit b == 0?:    1       0    |   1       0    |   1       0    |   1       0
>   B[2][0..8] : 0   1       1    |   2       2    |   3       3    |   4       4   (z[2] = 4)
>   stable_partition -> A^(3) = [ 0 | 4 | 2 | 6 | 1 | 5 | 3 | 7 ]
>   tiền tố 3 bit   :           000 100 010 110 001 101 011 111
> ```
> Kiểm tra Bổ đề ánh xạ trên đoạn nửa mở $[1, 6)$ của mảng gốc ($A[1..5] = [3, 7, 9, 6, 4]$, chỉ số nén $[2, 6, 7, 5, 3]$):
> - Tại tầng $d = 0$: $B[0][1] = 0$, $B[0][6] = 2$, $z[0] = 4$.
> - Nhánh bit $b_2 = 0$ (giá trị nén $\le 3$): $[B[0][1], B[0][6]) = [0, 2) \implies A^{(1)}[0..1] = [2, 3]$ (tương ứng giá trị gốc $[3, 4]$, giữ nguyên thứ tự $3$ trước $4$). ✓
> - Nhánh bit $b_2 = 1$ (giá trị nén $\ge 4$): $[4 + (1 - 0), 4 + (6 - 2)) = [5, 8) \implies A^{(1)}[5..7] = [6, 7, 5]$ (tương ứng giá trị gốc $[7, 9, 6]$, giữ nguyên thứ tự $7, 9, 6$). ✓

# 2. Các phép truy vấn trên đoạn $[l, r)$ trong $O(\log \sigma)$

## 2.1. Đếm số phần tử bằng $K$ trên đoạn: `count_eq(l, r, val)`

> [!prp] Thuật toán và Tính đúng đắn của `count_eq(l, r, val)`
> Tìm chỉ số nén $\operatorname{id} = \operatorname{lower\_bound}(V, \text{val})$ trong $V$ (nếu $\operatorname{id} = \sigma$ hoặc $V[\operatorname{id}] \ne \text{val}$, trả về $0$). Duyệt $d$ từ $0$ đến $L - 1$ ($b = L - 1 - d$):
> - Nếu $\beta_b(\operatorname{id}) = 0$, cập nhật $[l, r) \leftarrow [B_d[l], B_d[r])$.
> - Nếu $\beta_b(\operatorname{id}) = 1$, cập nhật $[l, r) \leftarrow [z_d + (l - B_d[l]),\; z_d + (r - B_d[r]))$.
>
> Sau khi kết thúc vòng lặp qua toàn bộ $L$ tầng bit, trả về độ dài khoảng nửa mở còn lại $r - l$ trong thời gian $O(\log \sigma)$.

> [!prf]
> Bằng quy nạp theo $d \in [0, L]$: đặt tiền tố $d$ bit cao của $\operatorname{id}$ là $p_d = \operatorname{id} \gg (L - d)$. Theo Bổ đề ánh xạ (§1.1), sau $d$ bước lặp, khoảng $[l, r)$ chứa đúng các phần tử thuộc đoạn gốc $[l_0, r_0)$ có chỉ số nén thuộc lớp tương đương $C(d, p_d)$. Khi $d = L$, lớp $C(L, \operatorname{id}) = \{\operatorname{id}\}$ chỉ gồm duy nhất giá trị $\operatorname{id}$, nên độ dài khoảng $|[l, r)| = r - l$ đúng bằng số lần xuất hiện của `val` trong $[l_0, r_0)$. Mỗi tầng tốn $O(1)$ nên tổng thời gian là $O(\log \sigma)$.

## 2.2. Đếm số phần tử $\le K$ và thuộc khoảng giá trị $[x, y]$: `count_leq(l, r, val)`

> [!prp] Thuật toán `count_leq(l, r, val)` và Đếm trên đoạn giá trị $[x, y]$
> Tìm chỉ số nén lớn nhất $\operatorname{id} = \operatorname{upper\_bound}(V, \text{val}) - 1$ thỏa $V[\operatorname{id}] \le \text{val}$ (nếu $\operatorname{id} < 0$, tức mọi phần tử của mảng đều lớn hơn `val`, trả về $0$). Khởi tạo `ans = 0` và duyệt $d$ từ $0$ đến $L - 1$ ($b = L - 1 - d$):
> - Tính số phần tử của $[l, r)$ rẽ trái: $\operatorname{cnt}_0 = B_d[r] - B_d[l]$.
> - Nếu $\beta_b(\operatorname{id}) = 0$: chỉ các phần tử có $\beta_b = 0$ mới có thể $\le \operatorname{id}$; cập nhật $[l, r) \leftarrow [B_d[l], B_d[r])$.
> - Nếu $\beta_b(\operatorname{id}) = 1$: toàn bộ $\operatorname{cnt}_0$ phần tử có $\beta_b = 0$ đều nhỏ hơn ngặt $\operatorname{id}$ ở bit thứ $b$; cộng trực tiếp `ans += cnt_0` và cập nhật $[l, r) \leftarrow [z_d + (l - B_d[l]),\; z_d + (r - B_d[r]))$.
>
> Sau vòng lặp $L$ tầng, khoảng $[l, r)$ còn lại chứa đúng các phần tử bằng $\operatorname{id}$; cộng thêm `ans += (r - l)` và trả về `ans` trong thời gian $O(\log \sigma)$.
>
> Từ `count_leq`, số phần tử thuộc đoạn giá trị đóng $[x, y]$ trong $[l, r)$ được suy ra ngay qua nguyên lý bù trừ:
> $$\operatorname{count\_range}(l, r, x, y) = \operatorname{count\_leq}(l, r, y) - \operatorname{count\_leq}(l, r, x - 1).$$

> [!prf]
> Hai số nguyên không âm $x, \operatorname{id} \in [0, 2^L)$ thỏa $x \le \operatorname{id}$ khi và chỉ khi $x = \operatorname{id}$, hoặc tồn tại duy nhất vị trí bit $b \in [0, L - 1]$ sao cho $x$ và $\operatorname{id}$ trùng nhau ở mọi bit cao hơn $b$, đồng thời $\beta_b(x) = 0$ và $\beta_b(\operatorname{id}) = 1$. Vòng lặp duyệt $b$ từ $L - 1$ về $0$ đếm rời rạc từng nhóm phần tử rẽ trái tại các vị trí bit $b$ mà $\beta_b(\operatorname{id}) = 1$ (mỗi nhóm mất $O(1)$), và cuối cùng cộng thêm số phần tử trùng khớp hoàn toàn cả $L$ bit ($r - l$). Tổng thời gian là $O(\log \sigma)$.

## 2.3. Tìm phần tử nhỏ thứ $k$ trên đoạn: `kth_smallest(l, r, k)`

> [!prp] Thuật toán và Tính đúng đắn của `kth_smallest(l, r, k)`
> Cho khoảng nửa mở $[l, r)$ ($0 \le l < r \le n$) và thứ hạng **0-indexed** $k \in [0, r - l)$. Khởi tạo chỉ số nén kết quả `ans_id = 0` và duyệt $d$ từ $0$ đến $L - 1$ ($b = L - 1 - d$):
> - Tính số phần tử của $[l, r)$ rẽ trái: $\operatorname{cnt}_0 = B_d[r] - B_d[l]$.
> - Nếu $k < \operatorname{cnt}_0$: bit thứ $b$ của đáp án bằng $0$; cập nhật $[l, r) \leftarrow [B_d[l], B_d[r])$ và giữ nguyên $k$.
> - Nếu $k \ge \operatorname{cnt}_0$: bit thứ $b$ của đáp án bằng $1$; bật bit `ans_id |= (1 << b)`, cập nhật $[l, r) \leftarrow [z_d + (l - B_d[l]),\; z_d + (r - B_d[r]))$ và giảm thứ hạng $k \leftarrow k - \operatorname{cnt}_0$.
>
> Sau vòng lặp $L$ tầng, trả về giá trị gốc `vals[ans_id]` trong thời gian $O(\log \sigma)$.

> [!prf]
> Tại tầng $d$ ($b = L - 1 - d$), tập phần tử hiện hành trên $[l, r)$ phân hoạch thành hai nhóm: $\operatorname{cnt}_0$ phần tử có bit $\beta_b = 0$ (đều nhỏ hơn ngặt nhóm còn lại) và $(r - l) - \operatorname{cnt}_0$ phần tử có bit $\beta_b = 1$. Khi sắp xếp không giảm, $\operatorname{cnt}_0$ phần tử đầu tiên chiếm các thứ hạng $0, 1, \dots, \operatorname{cnt}_0 - 1$. Do đó phần tử đứng thứ $k$ (0-indexed) thuộc nhóm $\beta_b = 0$ khi và chỉ khi $k < \operatorname{cnt}_0$; ngược lại nó thuộc nhóm $\beta_b = 1$ với thứ hạng mới $k - \operatorname{cnt}_0$. Vòng lặp xác định chính xác từng bit của `ans_id` từ MSB xuống LSB sau $L$ bước ($O(\log \sigma)$).

> [!algo] Ba hàm truy vấn trên mảng phẳng `B` (`count_eq`, `count_leq`, `kth_smallest`)
> > [!code]- C++
> > ```cpp
> > int count_eq(int l, int r, int val) const {
> >   if (l >= r || sigma == 0) return 0;
> >   int id = int(lower_bound(vals.begin(), vals.end(), val) - vals.begin());
> >   if (id == sigma || vals[id] != val) return 0;
> >   for (int d = 0; d < L; ++d) {
> >     if (l >= r) return 0;
> >     int b = L - 1 - d;
> >     if (((id >> b) & 1) == 0) {
> >       l = B[d][l];
> >       r = B[d][r];
> >     } else {
> >       l = z[d] + (l - B[d][l]);
> >       r = z[d] + (r - B[d][r]);
> >     }
> >   }
> >   return r - l;
> > }
> >
> > int count_leq(int l, int r, int val) const {
> >   if (l >= r || sigma == 0) return 0;
> >   int id = int(upper_bound(vals.begin(), vals.end(), val) - vals.begin()) - 1;
> >   if (id < 0) return 0;
> >   int ans = 0;
> >   for (int d = 0; d < L; ++d) {
> >     if (l >= r) break;
> >     int b = L - 1 - d;
> >     int cnt0 = B[d][r] - B[d][l];
> >     if (((id >> b) & 1) == 0) {
> >       l = B[d][l];
> >       r = B[d][r];
> >     } else {
> >       ans += cnt0;
> >       l = z[d] + (l - B[d][l]);
> >       r = z[d] + (r - B[d][r]);
> >     }
> >   }
> >   return ans + (r - l);
> > }
> >
> > int kth_smallest(int l, int r, int k) const { // 0 <= k < r - l
> >   int ans_id = 0;
> >   for (int d = 0; d < L; ++d) {
> >     int b = L - 1 - d;
> >     int cnt0 = B[d][r] - B[d][l];
> >     if (k < cnt0) {
> >       l = B[d][l];
> >       r = B[d][r];
> >     } else {
> >       ans_id |= (1 << b);
> >       l = z[d] + (l - B[d][l]);
> >       r = z[d] + (r - B[d][r]);
> >       k -= cnt0;
> >     }
> >   }
> >   return vals[ans_id];
> > }
> > ```

> [!exm] Walkthrough ba truy vấn trên test case $A = [5, 3, 7, 9, 6, 4, 1, 2]$ ($n = 8$)
> Xét đoạn nửa mở $[1, 6)$, tương ứng dãy con $A[1..5] = [3, 7, 9, 6, 4]$ (sắp xếp: $[3, 4, 6, 7, 9]$):
>
> **1. `kth_smallest(1, 6, 2)`** (tìm phần tử nhỏ thứ $2$ theo 0-indexed, kỳ vọng $= 6$):
> ```text
> Khởi tạo: [l, r) = [1, 6), k = 2, ans_id = 000_2
>   d = 0 (b = 2): cnt0 = B[0][6] - B[0][1] = 2 - 0 = 2. Vì k = 2 >= 2:
>                  ans_id = 100_2, l = 4 + (1 - 0) = 5, r = 4 + (6 - 2) = 8, k = 2 - 2 = 0.
>   d = 1 (b = 1): cnt0 = B[1][8] - B[1][5] = 4 - 3 = 1. Vì k = 0 < 1:
>                  ans_id = 100_2, l = B[1][5] = 3, r = B[1][8] = 4, k = 0.
>   d = 2 (b = 0): cnt0 = B[2][4] - B[2][3] = 2 - 2 = 0. Vì k = 0 >= 0:
>                  ans_id = 101_2 (= 5), l = 4 + (3 - 2) = 5, r = 4 + (4 - 2) = 6, k = 0.
> Kết quả: vals[5] = 6   ✓
> ```
>
> **2. `count_leq(1, 6, 6)`** (đếm số phần tử $\le 6$ trong $[3, 7, 9, 6, 4]$, kỳ vọng $= 3$):
> ```text
> Giá trị 6 có chỉ số nén id = 5 = 101_2. Khởi tạo: [l, r) = [1, 6), ans = 0
>   d = 0 (b = 2): bit_2(5) = 1 -> ans += B[0][6] - B[0][1] = 2;  [l, r) -> [5, 8).
>   d = 1 (b = 1): bit_1(5) = 0 -> [l, r) -> [B[1][5], B[1][8]) = [3, 4).
>   d = 2 (b = 0): bit_0(5) = 1 -> ans += B[2][4] - B[2][3] = 0;  [l, r) -> [5, 6).
> Kết thúc vòng lặp: ans + (r - l) = 2 + (6 - 5) = 3   ✓   (các phần tử 3, 4, 6)
> ```
>
> **3. `count_eq(1, 6, 7)`** (đếm số phần tử $== 7$ trong $[3, 7, 9, 6, 4]$, kỳ vọng $= 1$):
> ```text
> Giá trị 7 có chỉ số nén id = 6 = 110_2. Khởi tạo: [l, r) = [1, 6)
>   d = 0 (b = 2): bit_2(6) = 1 -> [l, r) -> [4 + (1 - 0), 4 + (6 - 2)) = [5, 8).
>   d = 1 (b = 1): bit_1(6) = 1 -> [l, r) -> [4 + (5 - 3), 4 + (8 - 4)) = [6, 8).
>   d = 2 (b = 0): bit_0(6) = 0 -> [l, r) -> [B[2][6], B[2][8]) = [3, 4).
> Kết thúc vòng lặp: r - l = 4 - 3 = 1   ✓   (phần tử 7)
> ```

# 3. Nén Bitvector 64-bit và Phép toán $\operatorname{rank}_1(i)$ trong $O(1)$

> [!obs] Động lực nén bộ nhớ hai tầng (Succinct Bitvector)
> Ở §1, mảng `B` hai chiều kích thước $L \times (n + 1)$ lưu mỗi tổng tiền tố bằng kiểu `int` $32$-bit, tốn $32 n L$ bit. Tuy nhiên, tại mỗi tầng $d$, thông tin cần lưu chỉ là một xâu nhị phân độ dài $n$ (bit $1$ nếu phần tử rẽ trái, bit $0$ nếu rẽ phải).
>
> Bằng cách đóng gói mỗi nhóm $64$ bit liên tiếp vào một từ máy `uint64_t` và chỉ lưu mảng cộng dồn thưa ở ranh giới các khối $64$-bit, bộ nhớ giảm xuống còn **$1.5 n$ bit** mỗi tầng (giảm **$21.3\times$** so với `int` $32$-bit) trong khi vẫn tính được $B_d[i] = \operatorname{rank}_1(i)$ trong **$O(1)$**.

> [!def] Cấu trúc Bitvector nén theo khối 64-bit
> Với xâu nhị phân độ dài $n$ ($0 \dots n - 1$), chia thành $K = \lfloor n / 64 \rfloor + 1$ khối $64$-bit:
> - **Mảng khối bit `b[0..K-1]` (`uint64_t`):** Bit thứ $(i \mathbin{\&} 63)$ (tính từ bit thấp nhất LSB) của từ máy `b[i >> 6]` lưu bit trạng thái tại vị trí $i$.
> - **Mảng cột mốc thưa `c[0..K]` (`int`):** `c[k]` lưu tổng số bit $1$ nằm trong toàn bộ $k$ khối hoàn chỉnh đứng trước khối $k$ (trên tiền tố $[0, 64k)$):
>   $$c[0] = 0, \qquad c[k] = \sum_{t = 0}^{k - 1} \operatorname{popcount}(b[t]) \quad \forall\, k \in [1, K].$$

> [!lem] Công thức tính $B_d[i] = \operatorname{rank}_1(i)$ trong $O(1)$
> Với mọi $i \in [0, n]$, đặt $k = i \gg 6 = \lfloor i / 64 \rfloor$ (chỉ số khối hiện tại) và $r = i \mathbin{\&} 63 = i \bmod 64$ (số bit dư ở đầu khối $k$). Khi đó số lượng bit $1$ trong tiền tố $[0, i)$ bằng:
> $$\operatorname{rank}_1(i) = c[k] + \begin{cases} 0 & \text{nếu } r = 0, \\ \operatorname{popcount}\!\big(\, b[k] \mathbin{\&} ((1\text{ULL} \ll r) - 1) \,\big) & \text{nếu } 1 \le r \le 63. \end{cases}$$

> [!prf]
> Phân hoạch tiền tố chỉ số $[0, i)$ thành hai phần rời nhau:
> 1. **Phần chẵn ($k$ khối hoàn chỉnh):** $[0, 64k)$ gồm $k$ từ máy $b[0], \dots, b[k - 1]$ có tổng số bit $1$ bằng $c[k]$.
> 2. **Phần lẻ ($r$ bit đầu của khối $k$):** $[64k, 64k + r)$ tương ứng với $r$ bit có trọng số thấp nhất (vị trí $0 \dots r - 1$) của `b[k]`.
>    - Nếu $r = 0$, phần lẻ rỗng nên đóng góp bằng $0$ (tách riêng nhánh này tránh phép dịch bit `1ULL << 64` gây *Undefined Behavior* trong C++).
>    - Nếu $1 \le r \le 63$, biểu thức `(1ULL << r) - 1` tạo ra mặt nạ có đúng $r$ bit $1$ ở các vị trí $0 \dots r - 1$ và $64 - r$ bit $0$ phía trên. Phép hội bit `b[k] & ((1ULL << r) - 1)` giữ lại đúng $r$ bit đầu.
>
> Hàm nội tại `__builtin_popcountll` biên dịch trực tiếp thành chỉ thị phần cứng `POPCNT` của CPU, đếm số bit $1$ của thanh ghi $64$-bit trong $1$ chu kỳ xung nhịp ($O(1)$).

> [!rem] Phụ thuộc kiến thức bit
> Phần này dùng: (i) `i >> 6` $= \lfloor i/64 \rfloor$ và `i & 63` $= i \bmod 64$ (đồng nhất thức mặt nạ `x & (2^k - 1)` $= x \bmod 2^k$); (ii) **popcount**; (iii) dịch bit với số bit lớn hơn hoặc bằng độ rộng kiểu là Undefined Behavior, nên phải tách nhánh $r = 0$ và dùng `1ULL`. Cả ba được định nghĩa ở §0.3 của bài *Cây phân đoạn*.

> [!algo] Cấu trúc `BitVector` nén 64-bit hỗ trợ `rank1(i)` trong $O(1)$
> > [!code]- C++
> > ```cpp
> > struct BitVector {
> >   vector<uint64_t> b;
> >   vector<int> c;
> >
> >   BitVector() = default;
> >   explicit BitVector(int n) : b((n >> 6) + 1, 0), c((n >> 6) + 2, 0) {}
> >
> >   void set_bit(int i) { b[i >> 6] |= (1ULL << (i & 63)); }
> >
> >   void build() {
> >     for (size_t k = 0; k < b.size(); ++k) {
> >       c[k + 1] = c[k] + __builtin_popcountll(b[k]);
> >     }
> >   }
> >
> >   // Trả về số lượng bit 1 trong tiền tố [0, i) (0 <= i <= n), O(1)
> >   int rank1(int i) const {
> >     int k = i >> 6, r = i & 63;
> >     int res = c[k];
> >     if (r > 0) res += __builtin_popcountll(b[k] & ((1ULL << r) - 1));
> >     return res;
> >   }
> > };
> > ```

> [!exm] Minh họa tính `rank1(i)` trên khối 64-bit
> Giả sử khối `b[0]` (quản lý chỉ số $0 \dots 63$) có $8$ bit thấp nhất (từ phải sang trái, vị trí $7 \to 0$) là `...01101100_2` và `c[0] = 0`. Khi gọi `rank1(6)` ($k = 0$, $r = 6$):
> ```text
> Vị trí bit trong b[0] :  ...   7    6  |  5    4    3    2    1    0
> Giá trị bit b[0]      :  ...   0    1  |  1    0    1    1    0    0
> Mặt nạ (1ULL << 6) - 1:  ...   0    0  |  1    1    1    1    1    1
> Phép hội b[0] & mask  :  ...   0    0  |  1    0    1    1    0    0
> __builtin_popcountll  :  3 bit 1  =>  rank1(6) = c[0] + 3 = 3   ✓
> ```

# 4. Cập nhật hoán đổi hai phần tử liền kề (`swap_adj`)

> [!prp] Cập nhật động hoán đổi hai phần tử kề nhau trong $O(\log \sigma)$
> Trên mảng tiền tố phẳng $B_d[0..n]$ (§1), thao tác **hoán đổi hai phần tử liền kề $A[p]$ và $A[p + 1]$** ($0 \le p < n - 1$) cập nhật toàn bộ cấu trúc trong **$O(\log \sigma)$** mà không cần dựng lại cây, bằng một vòng lặp duy nhất từ tầng $d = 0$ xuống $L - 1$.

> [!prf]
> Xét hai chỉ số nén $x = \tilde{A}[p]$ và $y = \tilde{A}[p + 1]$ đứng kề nhau tại cặp vị trí $(p, p + 1)$ ở tầng $d = 0$:
> - Nếu $x = y$, cấu trúc không thay đổi.
> - Nếu $x \ne y$, gọi $d^*$ là tầng đầu tiên (bit $b^* = L - 1 - d^*$ cao nhất) mà $\beta_{b^*}(x) \ne \beta_{b^*}(y)$.
> - Với mọi tầng $d < d^*$, $x$ và $y$ có cùng bit $\beta_b(x) = \beta_b(y)$, nên phép phân hoạch ổn định `stable_partition` giữ chúng **tiếp tục đứng kề nhau** tại cặp vị trí $(p_{d+1}, p_{d+1} + 1)$ ở tầng kế tiếp, đồng thời mọi mảng tổng tiền tố $B_d[0..n]$ hoàn toàn không đổi.
> - Tại đúng tầng $d^*$, một phần tử có bit trạng thái rẽ trái bằng $1$ ($\beta_{b^*} = 0$) và phần tử kia bằng $0$ ($\beta_{b^*} = 1$). Hoán đổi $A[p]$ và $A[p + 1]$ chỉ đảo chỗ hai bit kề nhau tại vị trí $p_{d^*}$ và $p_{d^*} + 1$ ở tầng $d^*$, làm thay đổi **duy nhất phần tử $B_{d^*}[p_{d^*} + 1]$** (tăng $1$ nếu trước đó $x$ đi phải, giảm $1$ nếu $x$ đi trái), còn thứ tự tương đối của các phần tử trong nửa trái $[0, z_{d^*})$ và nửa phải $[z_{d^*}, n)$ ở mọi tầng $d > d^*$ hoàn toàn bất biến.

> [!algo] Thao tác hoán đổi hai phần tử liền kề `swap_adj(p)` trong $O(\log \sigma)$
> > [!code]- C++
> > ```cpp
> > // Hoán đổi A[p] và A[p + 1] (0 <= p < n - 1) trên mảng tiền tố B[0..L-1][0..n]
> > void swap_adj(int p) {
> >   for (int d = 0; d < L; ++d) {
> >     int bit_p  = B[d][p + 1] - B[d][p];     // 1 nếu rẽ trái (bit b == 0), 0 nếu rẽ phải
> >     int bit_p1 = B[d][p + 2] - B[d][p + 1];
> >     if (bit_p != bit_p1) {
> >       B[d][p + 1] += (bit_p == 0 ? 1 : -1); // cập nhật điểm rẽ nhánh duy nhất và dừng
> >       return;
> >     }
> >     p = (bit_p == 1) ? B[d][p] : (z[d] + (p - B[d][p]));
> >   }
> > }
> > ```

> [!exm] Walkthrough `swap_adj(1)` trên test case $A = [5, 3, 7, 9, 6, 4, 1, 2]$ ($n = 8$)
> Hoán đổi $A[1] = 3$ (chỉ số nén $2 = 010_2$) và $A[2] = 7$ (chỉ số nén $6 = 110_2$):
> ```text
> Tầng d = 0 (b = 2):
>   bit_p  = B[0][2] - B[0][1] = 1 - 0 = 1  (phần tử 2 rẽ trái)
>   bit_p1 = B[0][3] - B[0][2] = 1 - 1 = 0  (phần tử 6 rẽ phải)
>   Vì bit_p != bit_p1 -> tách nhánh ngay tại tầng d = 0!
>   Cập nhật duy nhất: B[0][2] -= 1 (từ 1 thành 0) và DỪNG.
> ```
> Sau cập nhật $A = [5, 7, 3, 9, 6, 4, 1, 2]$, chỉ số nén $[4, 6, 2, 7, 5, 3, 0, 1]$ và $B[0] = [0,0,0,1,1,1,2,3,4]$ (các $B[1], B[2]$ không đổi). Kiểm tra trên đoạn $[1, 3)$ chứa đúng hai vị trí vừa đổi, tập giá trị $\{3, 7\}$:
> ```text
> kth_smallest(1, 3, 0), kỳ vọng 3:
>   d = 0: cnt0 = B[0][3] - B[0][1] = 1 - 0 = 1 > k = 0 -> trái, [l, r) = [B[0][1], B[0][3]) = [0, 1)
>   d = 1: cnt0 = B[1][1] - B[1][0] = 0 <= k = 0 -> phải, ans_id = 010_2,
>          [l, r) = [4 + (0 - 0), 4 + (1 - 0)) = [4, 5), k = 0
>   d = 2: cnt0 = B[2][5] - B[2][4] = 3 - 2 = 1 > k = 0 -> trái, ans_id = 010_2 = 2
>   Kết quả: vals[2] = 3 ✓
>
> kth_smallest(1, 3, 1), kỳ vọng 7:
>   d = 0: cnt0 = 1 <= k = 1 -> phải, ans_id = 100_2,
>          [l, r) = [4 + (1 - 0), 4 + (3 - 1)) = [5, 6), k = 0
>   d = 1: cnt0 = B[1][6] - B[1][5] = 3 - 3 = 0 <= k = 0 -> phải, ans_id = 110_2,
>          [l, r) = [4 + (5 - 3), 4 + (6 - 3)) = [6, 7), k = 0
>   d = 2: cnt0 = B[2][7] - B[2][6] = 4 - 3 = 1 > k = 0 -> trái, ans_id = 110_2 = 6
>   Kết quả: vals[6] = 7 ✓
> ```

# 5. Template và Tổng kết

> [!algo] template
> > [!code]- C++
> > ```cpp
> > #include <bits/stdc++.h>
> > using namespace std;
> >
> > // Wavelet Tree mảng phẳng (Bitvector 64-bit) với Nén Tọa Độ.
> > // Giao diện ngoài: 0-indexed, khoảng nửa mở [l, r), thứ hạng k 0-indexed (0 <= k < r - l).
> > struct WaveletTree {
> >   struct BitVector {
> >     vector<uint64_t> b;
> >     vector<int> c;
> >
> >     BitVector() = default;
> >     explicit BitVector(int n) : b((n >> 6) + 1, 0), c((n >> 6) + 2, 0) {}
> >
> >     void set_bit(int i) { b[i >> 6] |= (1ULL << (i & 63)); }
> >
> >     void build() {
> >       for (size_t k = 0; k < b.size(); ++k) {
> >         c[k + 1] = c[k] + __builtin_popcountll(b[k]);
> >       }
> >     }
> >
> >     // Số lượng bit 1 trong tiền tố [0, i) (0 <= i <= n): O(1)
> >     int rank1(int i) const {
> >       int k = i >> 6, r = i & 63;
> >       int res = c[k];
> >       if (r > 0) res += __builtin_popcountll(b[k] & ((1ULL << r) - 1));
> >       return res;
> >     }
> >   };
> >
> >   int n = 0, sigma = 0, L = 0;
> >   vector<int> vals;                     // giá trị phân biệt đã sắp xếp (nén tọa độ)
> >   vector<BitVector> bv;                 // bv[d]: bitvector của tầng d (bit b = L - 1 - d)
> >   vector<int> z;                        // z[d]: tổng số phần tử rẽ trái tại tầng d
> >
> >   WaveletTree() = default;
> >
> >   // Dựng cây từ mảng a (không làm thay đổi a): O(n log n)
> >   explicit WaveletTree(const vector<int>& a) : n((int)a.size()) {
> >     if (n == 0) return;
> >     vals = a;
> >     sort(vals.begin(), vals.end());
> >     vals.erase(unique(vals.begin(), vals.end()), vals.end());
> >     sigma = (int)vals.size();
> >     L = (sigma <= 1) ? 1 : (32 - __builtin_clz((unsigned)(sigma - 1)));
> >
> >     vector<int> cur(n);
> >     for (int i = 0; i < n; ++i) {
> >       cur[i] = int(lower_bound(vals.begin(), vals.end(), a[i]) - vals.begin());
> >     }
> >
> >     bv.assign(L, BitVector(n));
> >     z.assign(L, 0);
> >     for (int d = 0; d < L; ++d) {
> >       int b = L - 1 - d;
> >       auto pred = [b](int x) { return ((x >> b) & 1) == 0; };
> >       for (int i = 0; i < n; ++i) {
> >         if (pred(cur[i])) bv[d].set_bit(i);
> >       }
> >       bv[d].build();
> >       z[d] = bv[d].rank1(n);
> >       stable_partition(cur.begin(), cur.end(), pred);
> >     }
> >   }
> >
> >   // Đếm số phần tử == val trong [l, r): O(log sigma)
> >   int count_eq(int l, int r, int val) const {
> >     if (l >= r || sigma == 0) return 0;
> >     int id = int(lower_bound(vals.begin(), vals.end(), val) - vals.begin());
> >     if (id == sigma || vals[id] != val) return 0;
> >     for (int d = 0; d < L; ++d) {
> >       if (l >= r) return 0;
> >       int b = L - 1 - d;
> >       int bl = bv[d].rank1(l), br = bv[d].rank1(r);
> >       if (((id >> b) & 1) == 0) {
> >         l = bl;
> >         r = br;
> >       } else {
> >         l = z[d] + (l - bl);
> >         r = z[d] + (r - br);
> >       }
> >     }
> >     return r - l;
> >   }
> >
> >   // Đếm số phần tử <= val trong [l, r): O(log sigma)
> >   int count_leq(int l, int r, int val) const {
> >     if (l >= r || sigma == 0) return 0;
> >     int id = int(upper_bound(vals.begin(), vals.end(), val) - vals.begin()) - 1;
> >     if (id < 0) return 0;
> >     int ans = 0;
> >     for (int d = 0; d < L; ++d) {
> >       if (l >= r) break;
> >       int b = L - 1 - d;
> >       int bl = bv[d].rank1(l), br = bv[d].rank1(r);
> >       if (((id >> b) & 1) == 0) {
> >         l = bl;
> >         r = br;
> >       } else {
> >         ans += br - bl;
> >         l = z[d] + (l - bl);
> >         r = z[d] + (r - br);
> >       }
> >     }
> >     return ans + (r - l);
> >   }
> >
> >   // Đếm số phần tử thuộc đoạn giá trị đóng [lo_val, hi_val] trong [l, r): O(log sigma)
> >   int count_range(int l, int r, int lo_val, int hi_val) const {
> >     if (l >= r || lo_val > hi_val) return 0;
> >     return count_leq(l, r, hi_val) - count_leq(l, r, lo_val - 1);
> >   }
> >
> >   // Tìm phần tử nhỏ thứ k (0-indexed: 0 <= k < r - l) trong [l, r): O(log sigma)
> >   int kth_smallest(int l, int r, int k) const {
> >     assert(0 <= l && l < r && r <= n && 0 <= k && k < r - l);
> >     int ans_id = 0;
> >     for (int d = 0; d < L; ++d) {
> >       int b = L - 1 - d;
> >       int bl = bv[d].rank1(l), br = bv[d].rank1(r);
> >       int cnt0 = br - bl;
> >       if (k < cnt0) {
> >         l = bl;
> >         r = br;
> >       } else {
> >         ans_id |= (1 << b);
> >         l = z[d] + (l - bl);
> >         r = z[d] + (r - br);
> >         k -= cnt0;
> >       }
> >     }
> >     return vals[ans_id];
> >   }
> > };
> >
> > int main() {
> >   ios::sync_with_stdio(false);
> >   cin.tie(nullptr);
> >
> >   vector<int> a = {5, 3, 7, 9, 6, 4, 1, 2};
> >   WaveletTree wt(a);
> >
> >   // Trên [1, 6) = {3, 7, 9, 6, 4} (sắp xếp: {3, 4, 6, 7, 9})
> >   cout << wt.kth_smallest(1, 6, 2) << '\n';       // nhỏ thứ 2 (0-indexed) = 6
> >   cout << wt.count_leq(1, 6, 6) << '\n';          // số phần tử <= 6 là 3 ({3, 4, 6})
> >   cout << wt.count_range(1, 6, 4, 8) << '\n';     // số phần tử trong [4, 8] là 3 ({4, 6, 7})
> >   cout << wt.count_eq(0, 8, 7) << '\n';           // số phần tử == 7 trên toàn mảng là 1
> >
> >   return 0;
> > }
> > ```

> [!nota] Tổng kết các thao tác và Độ phức tạp
> $$
> \begin{array}{l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} c @{\hspace{6pt}}|@{\hspace{6pt}} c}
> \textbf{Thao tác} & \textbf{Ý nghĩa trên đoạn nửa mở } [l, r) & \textbf{Thời gian} & \textbf{Bộ nhớ} \\
> \hline
> \texttt{build(a)} & \text{Nén tọa độ và dựng } L = \lceil \log_2 \sigma \rceil \text{ tầng bit} & \Theta(n \log n) & \approx 1.5 n \log \sigma \text{ bit} \\
> \hline
> \texttt{count\_eq(l, r, val)} & \text{Đếm } \big|\{i \in [l, r) : A[i] = \text{val}\}\big| & O(\log \sigma) & \text{—} \\
> \hline
> \texttt{count\_leq(l, r, val)} & \text{Đếm } \big|\{i \in [l, r) : A[i] \le \text{val}\}\big| & O(\log \sigma) & \text{—} \\
> \hline
> \texttt{count\_range(l, r, x, y)} & \text{Đếm } \big|\{i \in [l, r) : x \le A[i] \le y\}\big| & O(\log \sigma) & \text{—} \\
> \hline
> \texttt{kth\_smallest(l, r, k)} & \text{Phần tử nhỏ thứ } k \text{ (0-indexed) của } A[l..r-1] & O(\log \sigma) & \text{—} \\
> \hline
> \texttt{swap\_adj(p)} & \text{Hoán đổi } A[p] \leftrightarrow A[p+1] \text{ (trên mảng } B\text{)} & O(\log \sigma) & O(n \log \sigma)
> \end{array}
> $$