
# 0. Tổng quan bài toán và Nền tảng số học bù hai

## 0.1. Bài toán nền tảng và Động lực nén cấu trúc

> [!prob] Bài toán truy vấn tổng tiền tố – cập nhật điểm (Prefix Sum Query – Point Update)
> Cho mảng $A$ gồm $n$ phần tử (đánh chỉ số **0-indexed** từ $0$ đến $n - 1$) và một phép toán hai ngôi $\otimes$ tạo thành một **nhóm giao hoán (Abelian group)** $(G, \otimes)$ — tức là phép toán có tính kết hợp, giao hoán và **mỗi phần tử $g$ đều có phần tử nghịch đảo $g^{-1}$** (ví dụ: phép cộng $+$ với phép trừ $-$, hoặc phép XOR $\oplus$ với chính nó làm nghịch đảo). Cần xử lý trực tuyến (*online*) hai loại thao tác:
> 1. **Cập nhật điểm (Point Update):** Biến đổi $A[p] \leftarrow A[p] \otimes \delta$ ($0 \le p < n$).
> 2. **Truy vấn tiền tố (Prefix Query):** Tính giá trị tổng hợp $P(r) = A[0] \otimes A[1] \otimes \dots \otimes A[r-1]$ với $0 \le r \le n$.
>
> Từ truy vấn tiền tố, tổng hợp trên một khoảng nửa mở $[l, r)$ bất kỳ ($0 \le l \le r \le n$) được suy ra ngay qua phần tử nghịch đảo:
> $$\bigotimes_{i \in [l, r)} A[i] = P(r) \otimes P(l)^{-1}.$$
>
> **Động lực:** Mảng thường cho phép cập nhật $O(1)$ nhưng truy vấn $O(n)$; mảng cộng dồn (*prefix sum*) cho phép truy vấn $O(1)$ nhưng cập nhật $O(n)$ (với $n = q = 10^5$, cả hai đều tốn $n \cdot q = 10^{10}$ phép tính). **Cây Fenwick (Fenwick Tree / Binary Indexed Tree — BIT)** cân bằng cả hai thao tác về mức $O(\log n)$ chỉ với **đúng $n$ ô nhớ** và hằng số thời gian nhỏ nhất.

> [!def] Phân cấp cấu trúc đại số 
> $$\small
> \renewcommand{\arraystretch}{1.35}
> \begin{array}{l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} c}
> \textbf{Cấu trúc} & \textbf{Tiên đề} & \textbf{Ví dụ} & \textbf{Cấu trúc dữ liệu phù hợp} \\
> \hline
> \begin{array}[t]{@{}l@{}}\textbf{Nửa nhóm}\\\text{(semigroup)}\end{array} & \text{kết hợp} & \begin{array}[t]{@{}l@{}}\text{nối xâu,}\\\min, \max, \gcd\end{array} & \begin{array}[t]{@{}c@{}}\text{Cây phân đoạn}\\\text{(truy vấn đoạn bất kỳ)}\end{array} \\
> \hline
> \textbf{Monoid} & \begin{array}[t]{@{}l@{}}\text{nửa nhóm có}\\\text{đơn vị } e\end{array} & \begin{array}[t]{@{}l@{}}(+, 0),\ (\min, +\infty),\\\text{nhân ma trận với } I\end{array} & \begin{array}[t]{@{}c@{}}\text{Cây phân đoạn}\\\text{(khởi tạo kết quả bằng } e\text{)}\end{array} \\
> \hline
> \begin{array}[t]{@{}l@{}}\textbf{Nhóm}\\\textbf{giao hoán}\end{array} & \begin{array}[t]{@{}l@{}}\text{monoid giao hoán,}\\\text{mỗi phần tử có nghịch đảo}\end{array} & \begin{array}[t]{@{}l@{}}(+, -),\\(\oplus, \text{chính nó})\end{array} & \begin{array}[t]{@{}c@{}}\textbf{Fenwick Tree:}\\\text{truy vấn đoạn }P(r) \otimes P(l)^{-1}\end{array}
> \end{array}$$
>
> Mỗi cấu trúc phía dưới có đầy đủ tiên đề của cấu trúc phía trên. Cây phân đoạn chỉ cần **nửa nhóm**, còn Cây Fenwick cần **nhóm giao hoán**: tính giao hoán để các khối $F(i)$ cộng dồn theo thứ tự bất kỳ khi `add`, và phần tử nghịch đảo để suy ra $\bigotimes_{i \in [l, r)} A[i] = P(r) \otimes P(l)^{-1}$ từ hai truy vấn tiền tố. Khi thiếu nghịch đảo ($\min, \max, \gcd$), Fenwick chỉ trả lời được truy vấn tiền tố. Các kỹ thuật cập nhật đoạn còn dựa vào tính tuyến tính của phép cộng, nên chỉ áp dụng cho $\otimes = +$.

> [!obs] Liên hệ với Cây phân đoạn: Nén cây bằng cách loại bỏ nút con phải
> Trong **Cấu trúc lưu trữ mảng phẳng** của *Cây phân đoạn không đệ quy*, một cây nhị phân đầy đủ trên $n$ phần tử cần $2n - 1$ nút vì mỗi nút cha $p$ lưu cả hai con $2p$ (con trái) và $2p + 1$ (con phải).
>
> Nhận xét then chốt: khi phép toán $\otimes$ có phần tử nghịch đảo, thông tin của nút con phải luôn khôi phục được từ nút cha và nút con trái qua phép nghịch đảo $t[2p+1] = t[p] \otimes t[2p]^{-1}$ (với phép cộng, đó là phép trừ $t[p] - t[2p]$). Do đó, **Cây Fenwick** xóa bỏ toàn bộ các nút con phải khỏi cây nhị phân, chỉ giữ lại đúng $n$ nút (mỗi nút tương ứng với phần tử cuối cùng mà khối nhị phân của nó quản lý). Hệ quả là bộ nhớ giảm một nửa từ $2n$ xuống còn $n$, đổi lại mất khả năng xử lý các phép toán không có nghịch đảo như $\min, \max, \gcd$.

> [!nota] Quy ước chỉ số, Kiểu dữ liệu và Test case minh họa
> - **Giao diện người dùng (0-indexed & khoảng nửa mở):** Toàn bộ các hàm công khai (`add`, `prefix_sum`, `range_sum`) nhận chỉ số mảng $A[0..n-1]$ theo chuẩn **0-indexed** và miền truy vấn **khoảng nửa mở $[l, r)$** ($0 \le l \le r \le n$), đồng nhất tuyệt đối với bài *Cây phân đoạn*.
> - **Mảng nội bộ (1-indexed):** Bên trong cấu trúc, mảng `bit[1..n]` được đánh chỉ số từ $1$ đến $n$ (bỏ trống `bit[0]`) để phép toán tách bit thấp nhất `i & -i` hoạt động tự nhiên không rơi vào vòng lặp vô hạn tại $0$. Chỉ số mảng $p \in [0, n)$ ánh xạ sang chỉ số nội bộ $i = p + 1 \in [1, n]$.
> - **Kiểu dữ liệu:** Các đoạn mã phân tích dùng kiểu `int` hoặc `long long`; trong thực hành tính tổng trên mảng lớn cần dùng `long long` để tránh tràn số.
> - **Test case minh họa:** Mảng $n = 8$, $A = [5, 3, 7, 9, 6, 4, 1, 2]$ với phép cộng $+$.

## 0.2. Biểu diễn số bù hai và Phép toán tách bit thấp nhất (`i & -i`)

> [!def] Biểu diễn số âm bù hai (Two's Complement)
> Trong kiến trúc máy tính hiện đại (chuẩn C++20 trở đi bắt buộc dùng bù hai cho số nguyên có dấu), số đối $-x$ của một số nguyên $x$ được biểu diễn bằng cách đảo toàn bộ các bit của $x$ rồi cộng thêm $1$:
> $$-x = (\sim x) + 1 \iff \sim x = -x - 1.$$

> [!lem] Đồng nhất thức tách bit $1$ thấp nhất (LSB — Least Significant Bit)
> Cho số nguyên dương $x \ge 1$. Viết $x$ dưới dạng phân rã nhị phân duy nhất:
> $$x = a \cdot 2^{k+1} + 2^k, \qquad (a \in \mathbb{Z}_{\ge 0},\; k \ge 0),$$
> tức là trong biểu diễn nhị phân, bit $1$ nằm ở vị trí thấp nhất của $x$ là bit thứ $k$ (tính từ $0$), và toàn bộ $k$ bit thấp hơn (từ $0$ đến $k - 1$) đều bằng $0$:
> $$x = (\underbrace{\dots}_{a} \; 1 \; \underbrace{00\dots0}_{k\text{ bit }0})_2.$$
> Khi đó, đặt $\operatorname{lowbit}(x) := 2^k$, ta luôn có đồng nhất thức:
> $$\operatorname{lowbit}(x) = x \mathbin{\&} (-x) = x \mathbin{\&} \sim(x - 1) = 2^k.$$

> [!prf]
> Xét biểu diễn nhị phân của $x$ và $-x = (\sim x) + 1$:
> 1. Đảo toàn bộ các bit của $x$ biến bit $1$ ở vị trí $k$ thành $0$, và biến toàn bộ $k$ bit $0$ đứng sau thành $1$:
>    $$\sim x = (\underbrace{\dots}_{\sim a} \; 0 \; \underbrace{11\dots1}_{k\text{ bit }1})_2.$$
> 2. Cộng thêm $1$ vào $\sim x$ gây ra phép nhớ (*carry*) lan truyền qua toàn bộ $k$ bit $1$ ở cuối (biến chúng về $0$) và dừng lại đúng tại vị trí thứ $k$ (biến bit $0$ thành $1$):
>    $$-x = (\sim x) + 1 = (\underbrace{\dots}_{\sim a} \; 1 \; \underbrace{00\dots0}_{k\text{ bit }0})_2.$$
> 3. Thực hiện phép hội bit (`&`) từng vị trí giữa $x$ và $-x$: phần tiền tố phía trên vị trí $k$ là $a \mathbin{\&} (\sim a) = 0$; tại vị trí $k$ là $1 \mathbin{\&} 1 = 1$; toàn bộ $k$ vị trí thấp hơn là $0 \mathbin{\&} 0 = 0$. Do đó:
>    $$x \mathbin{\&} (-x) = (0\dots0 \; 1 \; \underbrace{00\dots0}_{k\text{ bit }0})_2 = 2^k.$$

> [!rem] Hai phép dịch chuyển bit cơ sở của Fenwick Tree
> Với mọi chỉ số $i \ge 1$ có $\operatorname{lowbit}(i) = 2^k$:
> - **Lùi biên (Xóa bit $1$ thấp nhất):** Phép gán $i \leftarrow i - (i \mathbin{\&} -i) = i - 2^k = a \cdot 2^{k+1}$ xóa đi bit $1$ thấp nhất của $i$, làm giảm số lượng bit $1$ của $i$ đi đúng $1$.
> - **Tiến biên (Cộng bit $1$ thấp nhất):** Phép gán $i \leftarrow i + (i \mathbin{\&} -i) = (a + 1) \cdot 2^{k+1}$ tạo ra phép nhớ tại vị trí $k$, đẩy vị trí bit $1$ thấp nhất mới lên **ít nhất** là $k + 1$:
>   $$\operatorname{lowbit}(i + \operatorname{lowbit}(i)) \ge 2 \cdot \operatorname{lowbit}(i).$$

# 1. Cấu trúc dữ liệu, Khối quản lý và Dựng cây (Build)

## 1.1. Định nghĩa khối quản lý của nút trong Fenwick Tree

> [!def] Khối quản lý $F(i)$ và Bất biến Fenwick
> Với mỗi chỉ số nội bộ $i \in [1, n]$ (tương ứng phần tử $A[i - 1]$ trong mảng 0-indexed), đặt $\lambda_i = \operatorname{lowbit}(i) = i \mathbin{\&} (-i)$. Nút `bit[i]` quản lý **khối nhị phân nửa mở** gồm đúng $\lambda_i$ phần tử kết thúc ngay trước chỉ số $i$:
> $$F(i) = [\,i - \lambda_i,\ i\,) \subseteq [0, n), \qquad \vert{}F(i)\vert{} = \lambda_i.$$
> Với phép toán tổng hợp $\otimes = +$, mảng `bit[1..n]` duy trì **bất biến Fenwick $(\mathcal{F})$**:
> $$(\mathcal{F}) \qquad \texttt{bit}[i] = \sum_{x \in F(i)} A[x] = \sum_{x = i - \lambda_i}^{i - 1} A[x] \quad \forall\, i \in [1, n].$$

> [!obs] Đối chiếu trực quan với Cây phân đoạn
> Mỗi khối $F(i) = [i - 2^k, i)$ có độ dài là lũy thừa của $2$ và điểm bắt đầu $i - 2^k = a \cdot 2^{k+1}$ là bội của $2^k$. Do đó, nếu tịnh tiến sang mảng cây phân đoạn $t[n..2n-1]$, mọi khối $F(i)$ đều trùng khớp với một **nút chuẩn tắc (canonical node)** là **con trái** (hoặc gốc của rừng) trong cây phân đoạn, còn toàn bộ các nút con phải bị lược bỏ.

> [!exm] Sơ đồ phân hoạch các khối $F(i)$ và đối chiếu mảng $A[0..7]$ với `bit[1..8]` (Test case $n = 8$)
> Với $n = 8$, $A = [5, 3, 7, 9, 6, 4, 1, 2]$:
> ```text
> Mảng gốc A (0-indexed):
>   Chỉ số x :   0     1     2     3     4     5     6     7
>   Giá trị A:  [5]   [3]   [7]   [9]   [6]   [4]   [1]   [2]
>
> Các khối F(i) = [i - lowbit(i), i) trong mảng bit[1..8] (1-indexed):
>   i = 8 (1000_2), λ_8 = 8 : [=================== bit[8] = 37 ====================]  F(8) = [0, 8)
>   i = 4 (0100_2), λ_4 = 4 : [====== bit[4] = 24 ======]
>   i = 2 (0010_2), λ_2 = 2 : [ bit[2]=8 ]               [ bit[6]=10]                 F(6) = [4, 6)
>   i = 1,3,5,7   , λ_i = 1 : [b1=5] [b3=7]             [b5=6] [b7=1]
>   Giá trị bit[1..8]       :   5     8     7    24      6    10     1    37
> ```
> Nhận xét từ sơ đồ:
> - Mỗi cột $x \in [0, 7]$ bị phủ bởi đúng các khối $F(i)$ chứa $x$ (ví dụ phần tử $A[4] = 6$ nằm trong $F(5) = [4, 5)$, $F(6) = [4, 6)$ và $F(8) = [0, 8)$).
> - Mọi tiền tố $[0, r)$ đều ghép khít từ các khối rời nhau đọc từ phải sang trái: ví dụ $[0, 7) = F(7) \sqcup F(6) \sqcup F(4) = [6, 7) \sqcup [4, 6) \sqcup [0, 4)$, cho tổng $\texttt{bit}[7] + \texttt{bit}[6] + \texttt{bit}[4] = 1 + 10 + 24 = 35$.

## 1.2. Dựng cây trong thời gian tuyến tính $\Theta(n)$

> [!lem] Phân hoạch con trực tiếp của một khối $F(i)$
> Cho chỉ số $i \in [1, n]$ với $\operatorname{lowbit}(i) = 2^k$ ($k \ge 1$). Khi đó khối $F(i) = [i - 2^k, i)$ phân hoạch rời thành đúng $k$ khối con chuẩn của Fenwick Tree cùng phần tử đơn lẻ $A[i - 1]$:
> $$F(i) = \{i - 1\} \;\sqcup\; \bigsqcup_{t = 0}^{k - 1} F\!\left(i - 2^t\right).$$

> [!prf]
> Viết $i = a \cdot 2^{k+1} + 2^k$. Với mỗi $t \in \{0, 1, \dots, k - 1\}$, xét chỉ số $c_t = i - 2^t = a \cdot 2^{k+1} + 2^{k-1} + \dots + 2^t$. Bit $1$ thấp nhất của $c_t$ nằm ở vị trí $t$, nên $\operatorname{lowbit}(c_t) = 2^t$. Do đó khối quản lý của $c_t$ là:
> $$F(c_t) = [\,c_t - 2^t,\ c_t\,) = [\,i - 2^{t+1},\ i - 2^t\,).$$
> Các khoảng nửa mở $[i - 2^{t+1}, i - 2^t)$ với $t = k-1, k-2, \dots, 0$ nối tiếp liền kề nhau:
> $$\bigsqcup_{t = 0}^{k - 1} [\,i - 2^{t+1},\ i - 2^t\,) = [\,i - 2^k,\ i - 1\,).$$
> Hợp thêm phần tử đơn lẻ $\{i - 1\}$ ở cuối cho ra chính xác $[i - 2^k, i) = F(i)$.

> [!prp] Thuật toán dựng cây tuyến tính `build`
> Bắt đầu từ trạng thái $\texttt{bit}[i] = A[i - 1]$ với mọi $i \in [1, n]$. Duyệt $i$ tăng dần từ $1$ đến $n$, tại mỗi bước đặt $j = i + \operatorname{lowbit}(i)$; nếu $j \le n$ thì cộng dồn $\texttt{bit}[j] \mathrel{+}= \texttt{bit}[i]$. Thuật toán thiết lập bất biến $(\mathcal{F})$ trên toàn bộ $[1, n]$ trong thời gian $\Theta(n)$.

> [!prf]
> Xét một chỉ số $j \in [1, n]$ bất kỳ có $\operatorname{lowbit}(j) = 2^k$. Ta chứng minh tập các chỉ số $i < j$ thỏa mãn $i + \operatorname{lowbit}(i) = j$ chính là tập $\{j - 2^t : 0 \le t < k\}$:
> - **Chiều thuận:** Với $i = j - 2^t$ ($0 \le t < k$), ta đã chứng minh $\operatorname{lowbit}(i) = 2^t$, nên $i + \operatorname{lowbit}(i) = (j - 2^t) + 2^t = j$.
> - **Chiều đảo:** Giả sử $i < j$ có $\operatorname{lowbit}(i) = 2^t$ và $i + 2^t = j$. Vì $j = i + 2^t$ là bội của $2^{t+1}$ (do phép nhớ ở bit $t$), suy ra $2^{t+1} \mid j$, nghĩa là $t + 1 \le k \iff 0 \le t < k$ và $i = j - 2^t$.
>
> Khi vòng lặp duyệt $i$ tăng dần, mọi $c_t = j - 2^t < j$ đều được xử lý xong trước khi vòng lặp chạm tới $j$, nên tại thời điểm đó $\texttt{bit}[c_t]$ đã mang đúng tổng trên $F(c_t)$. Cộng dồn toàn bộ các $\texttt{bit}[c_t]$ vào giá trị khởi tạo $A[j - 1]$ của $\texttt{bit}[j]$ cho ra tổng trên $\{j - 1\} \sqcup \bigsqcup_{t=0}^{k-1} F(j - 2^t) = F(j)$ (theo Bổ đề trên). Vòng lặp thực hiện $n$ bước, mỗi bước tốn $O(1)$, nên tổng thời gian là $\Theta(n)$.

> [!algo] Khởi tạo và Dựng cây Fenwick trong $\Theta(n)$
> > [!code]- C++
> > ```cpp
> > void build(const vector<long long>& a) { // a 0-indexed kích thước n, O(n)
> >   for (int i = 1; i <= n; ++i) bit[i] = a[i - 1];
> >   for (int i = 1; i <= n; ++i) {
> >     int j = i + (i & -i);
> >     if (j <= n) bit[j] += bit[i];
> >   }
> > }
> > ```

# 2. Point Update & Range Query (Nhóm giao hoán)

## 2.1. Truy vấn tổng tiền tố `prefix_sum(r)` và Truy vấn đoạn `range_sum(l, r)`

> [!lem] Phân rã tiền tố $[0, r)$ thành các khối quản lý rời nhau
> Cho số nguyên $r \in [0, n]$. Xét dãy chỉ số tạo bởi phép lặp xóa bit $1$ thấp nhất: $i_0 = r$, và $i_{m+1} = i_m - \operatorname{lowbit}(i_m)$ cho đến khi $i_K = 0$. Khi đó:
> 1. $K$ bằng số lượng bit $1$ trong biểu diễn nhị phân của $r$, thỏa mãn $K \le \lfloor \log_2 n \rfloor + 1 = O(\log n)$.
> 2. Khoảng tiền tố $[0, r)$ phân hoạch rời chính xác thành $K$ khối quản lý:
>    $$[0, r) = \bigsqcup_{m = 0}^{K - 1} F(i_m).$$

> [!prf]
> **1. Số bước lặp:** Với mỗi $i_m > 0$, phép biến đổi $i_{m+1} = i_m - \operatorname{lowbit}(i_m)$ xóa đi bit $1$ thấp nhất của $i_m$ mà không làm thay đổi các bit phía trên. Do đó sau đúng $K$ bước (với $K$ là trọng số Hamming — số bit $1$ của $r \le n$), toàn bộ các bit $1$ đều bị xóa và $i_K = 0$. Vì $r \le n < 2^{\lfloor \log_2 n \rfloor + 1}$, số bit $1$ không vượt quá $\lfloor \log_2 n \rfloor + 1$.
>
> **2. Phân hoạch rời:** Theo định nghĩa khối quản lý, $F(i_m) = [i_m - \operatorname{lowbit}(i_m), i_m) = [i_{m+1}, i_m)$. Lấy hợp rời trên toàn bộ $m = 0, \dots, K - 1$ thu được dãy khoảng nửa mở liên tiếp:
> $$\bigsqcup_{m = 0}^{K - 1} F(i_m) = [i_1, i_0) \sqcup [i_2, i_1) \sqcup \dots \sqcup [i_K, i_{K-1}) = [i_K, i_0) = [0, r).$$

> [!prp] Tính đúng đắn của `prefix_sum(r)` và `range_sum(l, r)`
> Dưới bất biến $(\mathcal{F})$, hàm `prefix_sum(r)` trả về $\sum_{x=0}^{r-1} A[x]$ và `range_sum(l, r)` trả về $\sum_{x=l}^{r-1} A[x]$ trong thời gian $O(\log n)$.

> [!prf]
> Cộng dồn giá trị $\texttt{bit}[i_m]$ qua các bước lặp của `prefix_sum(r)` và áp dụng Bổ đề phân rã tiền tố:
> $$\sum_{m = 0}^{K - 1} \texttt{bit}[i_m] = \sum_{m = 0}^{K - 1} \sum_{x \in F(i_m)} A[x] = \sum_{x \in [0, r)} A[x].$$
> Với khoảng nửa mở $[l, r)$ ($0 \le l \le r \le n$), nhờ tính chất cộng tính $[0, r) = [0, l) \sqcup [l, r)$, ta thu được $\sum_{x \in [l, r)} A[x] = \texttt{prefix\_sum}(r) - \texttt{prefix\_sum}(l)$.

## 2.2. Cập nhật điểm `add(p, delta)`

> [!lem] Đặc trưng bao hàm của các khối quản lý chứa phần tử $A[p]$
> Cho vị trí mảng $p \in [0, n)$ và đặt $u_0 = p + 1 \in [1, n]$. Xét dãy chỉ số tạo bởi phép lặp cộng bit $1$ thấp nhất: $u_{m+1} = u_m + \operatorname{lowbit}(u_m)$ cho đến khi $u_M > n$. Khi đó:
> 1. Số bước lặp $M \le \lfloor \log_2 n \rfloor + 1 = O(\log n)$.
> 2. Với mọi chỉ số $i \in [1, n]$:
>    $$p \in F(i) \iff i \in \{u_0, u_1, \dots, u_{M-1}\}.$$

> [!prf]
> **1. Số bước lặp:** Ở mỗi bước, $\operatorname{lowbit}(u_{m+1}) \ge 2 \cdot \operatorname{lowbit}(u_m)$ (§0.2), nên $\operatorname{lowbit}(u_m) \ge 2^m$. Vòng lặp dừng ngay khi $u_m > n$, do đó $2^{M-1} \le u_{M-1} \le n \implies M \le \lfloor \log_2 n \rfloor + 1$.
>
> **2. Đặc trưng bao hàm:** Điều kiện $p \in F(i) = [i - \operatorname{lowbit}(i), i)$ tương đương với:
> $$i - \operatorname{lowbit}(i) \le u_0 - 1 < i \iff i - \operatorname{lowbit}(i) < u_0 \le i.$$
> Gọi $k = \log_2 \operatorname{lowbit}(i)$, tức $i = a \cdot 2^{k+1} + 2^k$. Bất đẳng thức trên viết lại thành:
> $$a \cdot 2^{k+1} < u_0 \le a \cdot 2^{k+1} + 2^k.$$
> - Nếu $u_0 = a \cdot 2^{k+1} + 2^k$ thì $i = u_0$.
> - Nếu $a \cdot 2^{k+1} < u_0 < a \cdot 2^{k+1} + 2^k$, thì $u_0$ có dạng $u_0 = a \cdot 2^{k+1} + r_0$ với $1 \le r_0 < 2^k$. Khi thực hiện liên tiếp phép biến đổi $x \leftarrow x + \operatorname{lowbit}(x)$ xuất phát từ $u_0$, phần tiền tố $a \cdot 2^{k+1}$ không bị ảnh hưởng cho đến khi phần dư $r_0$ được nâng dần qua các lũy thừa của $2$ và chạm đúng $2^k$, tạo ra giá trị $a \cdot 2^{k+1} + 2^k = i$. Ngược lại, mọi số hạng trong dãy $\{u_m\}$ đều giữ nguyên các bit từ vị trí $k+1$ trở lên khi còn $\le a \cdot 2^{k+1} + 2^k$, nên không thể bỏ qua $i$ để nhảy thẳng sang số lớn hơn.

> [!prp] `add(p, delta)` bảo toàn bất biến $(\mathcal{F})$
> Khi tăng $A[p] \leftarrow A[p] + \delta$, thao tác cộng $\delta$ vào $\texttt{bit}[u_m]$ với mọi $m \in \{0, \dots, M-1\}$ khôi phục chính xác bất biến $(\mathcal{F})$ trong thời gian $O(\log n)$.

> [!prf]
> Khi $A[p]$ tăng thêm $\delta$, tổng $\sum_{x \in F(i)} A[x]$ tăng thêm $\delta$ nếu $p \in F(i)$ và không đổi nếu $p \notin F(i)$. Theo Bổ đề đặc trưng bao hàm ở trên, tập các chỉ số $i \in [1, n]$ có $p \in F(i)$ trùng khớp tuyệt đối với tập các nút $\{u_0, \dots, u_{M-1}\}$ mà vòng lặp đi qua. Do đó bất biến $(\mathcal{F})$ được bảo toàn trên toàn bộ $[1, n]$.

> [!algo] Point Update (`add`) & Range Query (`prefix_sum`, `range_sum`)
> > [!code]- C++
> > ```cpp
> > void add(int p, long long delta) {      // Point update: A[p] += delta (0-indexed), O(log n)
> >   for (int i = p + 1; i <= n; i += i & -i) {
> >     bit[i] += delta;
> >   }
> > }
> >
> > long long prefix_sum(int r) {           // Tổng trên [0, r), O(log n)
> >   long long res = 0;
> >   for (int i = r; i > 0; i -= i & -i) {
> >     res += bit[i];
> >   }
> >   return res;
> > }
> >
> > long long range_sum(int l, int r) {     // Tổng trên [l, r), O(log n)
> >   return prefix_sum(r) - prefix_sum(l);
> > }
> > ```

> [!rem] Phép gán $A[p] \leftarrow v$ trên Fenwick
> Fenwick Tree chỉ nhận **cộng dồn** $\delta$. Để hỗ trợ phép gán, cần lưu thêm mảng giá trị hiện tại `a[0..n-1]` và dùng $\delta = v - a[p]$:
> ```cpp
> void assign(int p, T v) { add(p, v - a[p]); a[p] = v; }   // O(log n), cần giữ mảng a
> ```
> (Cây phân đoạn gán trực tiếp được vì lưu giá trị nút chứ không lưu tổng có nghịch đảo.)

> [!exm] Walkthrough: `add(2, +10)` và `range_sum(2, 7)` (Test case $n = 8$)
> Khởi tạo $A = [5, 3, 7, 9, 6, 4, 1, 2]$, mảng `bit[1..8] = [5, 8, 7, 24, 6, 10, 1, 37]`:
>
> **1. Cập nhật điểm `add(2, +10)`** (tăng $A[2]$ từ $7$ lên $17$). Xuất phát từ $i = 2 + 1 = 3$:
> ```text
> Bước 0: i = 3 (0011_2), lowbit = 1 -> bit[3] += 10 (thành 17) ; i = 3 + 1 = 4
> Bước 1: i = 4 (0100_2), lowbit = 4 -> bit[4] += 10 (thành 34) ; i = 4 + 4 = 8
> Bước 2: i = 8 (1000_2), lowbit = 8 -> bit[8] += 10 (thành 47) ; i = 8 + 8 = 16 > 8 -> DỪNG
> ```
> Các khối bị cập nhật là $F(3) = [2, 3)$, $F(4) = [0, 4)$, $F(8) = [0, 8)$ — chính xác tất cả các khối chứa chỉ số $2$.
>
> **2. Truy vấn đoạn `range_sum(2, 7)`** $= \texttt{prefix\_sum}(7) - \texttt{prefix\_sum}(2)$:
> ```text
> prefix_sum(7):
>   i = 7 (0111_2), lowbit = 1 -> res += bit[7] (1)  ; i = 6
>   i = 6 (0110_2), lowbit = 2 -> res += bit[6] (10) ; i = 4
>   i = 4 (0100_2), lowbit = 4 -> res += bit[4] (34) ; i = 0 -> DỪNG. Tổng = 45.
>
> prefix_sum(2):
>   i = 2 (0010_2), lowbit = 2 -> res += bit[2] (8)  ; i = 0 -> DỪNG. Tổng = 8.
>
> Kết quả: range_sum(2, 7) = 45 - 8 = 37  ✓  (17 + 9 + 6 + 4 + 1 = 37)
> ```

> [!warn] Ràng buộc cấu trúc đại số của Fenwick Tree
> Công thức `range_sum(l, r) = prefix_sum(r) - prefix_sum(l)` bắt buộc phép toán $\otimes$ phải có **phần tử nghịch đảo**. Với các phép toán không có nghịch đảo như $\min, \max, \gcd$, Fenwick Tree chỉ trả lời được truy vấn tiền tố $[0, r)$ (và cập nhật theo chiều đơn điệu, ví dụ chỉ giảm dần cho $\min$ hoặc chỉ tăng dần cho $\max$). Khi cần truy vấn $\min/\max$ trên đoạn $[l, r)$ tùy ý, bắt buộc phải sử dụng **Cây phân đoạn** (như đã trình bày ở bài trước).

# 3. Range Update & Point Query (Kỹ thuật mảng hiệu)

> [!prob] Bài toán Range Update – Point Query
> Cho mảng $A$ gồm $n$ phần tử (**0-indexed**). Cần thực hiện trực tuyến hai loại thao tác:
> 1. **Cập nhật đoạn (Range Update):** Cộng thêm hằng số $\delta$ vào tất cả các phần tử $A[x]$ với $x \in [l, r)$ ($0 \le l < r \le n$).
> 2. **Truy vấn điểm (Point Query):** Cho biết giá trị hiện tại của phần tử $A[p]$ ($0 \le p < n$).

> [!def] Mảng hiệu (Difference Array)
> Định nghĩa mảng hiệu $D[0..n-1]$ của mảng $A[0..n-1]$ bởi:
> $$D[0] = A[0], \qquad D[x] = A[x] - A[x - 1] \quad \forall\, x \in [1, n - 1].$$

> [!prp] Quy giản Range Update – Point Query về bài toán Fenwick cơ bản
> 1. **Khôi phục giá trị điểm qua tổng tiền tố của $D$:** Với mọi $p \in [0, n)$, giá trị $A[p]$ bằng tổng tiền tố độ dài $p + 1$ của mảng hiệu $D$:
>    $$A[p] = \sum_{x = 0}^{p} D[x].$$
> 2. **Biến đổi khi cập nhật đoạn $[l, r)$ thêm $\delta$:** Thao tác cộng $\delta$ vào toàn bộ $A[x]$ với $x \in [l, r)$ chỉ làm thay đổi **tối đa hai phần tử** của mảng hiệu $D$:
>    $$D[l] \leftarrow D[l] + \delta, \qquad D[r] \leftarrow D[r] - \delta \quad (\text{nếu } r < n).$$

> [!prf]
> **1. Tổng lồng nhau (Telescoping sum):**
> $$\sum_{x = 0}^{p} D[x] = A[0] + \sum_{x = 1}^{p} (A[x] - A[x - 1]) = A[p].$$
>
> **2. Hiệu bất biến bên trong đoạn:** Với mọi $x \in [l + 1, r - 1]$, cả $A[x]$ và $A[x - 1]$ đều cùng tăng thêm $\delta$, nên hiệu $D[x] = (A[x] + \delta) - (A[x - 1] + \delta)$ không đổi. Tại biên trái $l$, $A[l]$ tăng $\delta$ còn $A[l - 1]$ giữ nguyên (nếu $l > 0$) nên $D[l]$ tăng $\delta$. Tại biên phải $r$ (nếu $r < n$), $A[r]$ giữ nguyên còn $A[r - 1]$ tăng $\delta$ nên $D[r] = A[r] - (A[r - 1] + \delta)$ giảm $\delta$.
>
> Như vậy, bài toán quy về duy trì một **Fenwick Tree trên mảng hiệu $D$**: cập nhật đoạn $[l, r)$ tương đương gọi `add(l, +delta)` và `add(r, -delta)` (nếu $r < n$), còn truy vấn điểm $A[p]$ tương đương gọi `prefix_sum(p + 1)`.

> [!algo] Range Update & Point Query bằng Mảng hiệu và Fenwick Tree
> > [!code]- C++
> > ```cpp
> > // Fenwick Tree lưu mảng hiệu D[0..n-1]
> > void range_add(int l, int r, long long delta) { // Cộng delta vào A[l..r), O(log n)
> >   if (l >= r) return;
> >   add(l, delta);
> >   if (r < n) add(r, -delta);
> > }
> >
> > long long point_query(int p) {                  // Lấy giá trị A[p], O(log n)
> >   return prefix_sum(p + 1);
> > }
> > ```

# 4. Range Update & Range Query (Tuyến tính hóa bằng hai cây Fenwick)

> [!prob] Bài toán Range Update – Range Query
> Cho mảng $A$ gồm $n$ phần tử (**0-indexed**). Cần thực hiện đồng thời hai loại thao tác trực tuyến trong thời gian $O(\log n)$:
> 1. **Cập nhật đoạn (Range Update):** Cộng thêm hằng số $\delta$ vào tất cả các phần tử $A[x]$ với $x \in [l, r)$.
> 2. **Truy vấn đoạn (Range Query):** Tính tổng $\sum_{x = l}^{r - 1} A[x]$ trên đoạn $[l, r)$.

> [!thm] Công thức khai triển tổng tiền tố qua hai mảng hiệu trọng số
> Gọi $D[0..n-1]$ là mảng hiệu của $A$. Với mọi độ dài tiền tố $r \in [0, n]$, tổng tiền tố $P(r) = \sum_{p = 0}^{r - 1} A[p]$ được biểu diễn dưới dạng hiệu của hai tổng tiền tố độc lập:
> $$P(r) = r \cdot \sum_{x = 0}^{r - 1} D[x] \;-\; \sum_{x = 0}^{r - 1} x \cdot D[x].$$

> [!prf]
> Thay biểu diễn $A[p] = \sum_{x = 0}^{p} D[x]$ vào tổng tiền tố $P(r)$ và hoán đổi thứ tự lấy tổng trên miền tam giác $0 \le x \le p \le r - 1$:
> $$\begin{aligned}
> P(r) &= \sum_{p = 0}^{r - 1} \sum_{x = 0}^{p} D[x] \\
> &= \sum_{x = 0}^{r - 1} \sum_{p = x}^{r - 1} D[x] \\
> &= \sum_{x = 0}^{r - 1} (r - x) \cdot D[x] \\
> &= r \cdot \sum_{x = 0}^{r - 1} D[x] \;-\; \sum_{x = 0}^{r - 1} x \cdot D[x].
> \end{aligned}$$

> [!obs] Cơ chế duy trì hai cây Fenwick `bit1` và `bit2`
> Từ định lý trên, ta sử dụng hai cây Fenwick độc lập kích thước $n$:
> - `bit1` quản lý mảng $G_1[x] = D[x]$.
> - `bit2` quản lý mảng $G_2[x] = x \cdot D[x]$.
>
> Khi cập nhật đoạn $[l, r)$ thêm $\delta$:
> - Tại chỉ số $l$: $D[l]$ tăng $\delta \implies G_1[l] \mathrel{+}= \delta$ và $G_2[l] \mathrel{+}= l \cdot \delta$.
> - Tại chỉ số $r$ (nếu $r < n$): $D[r]$ giảm $\delta \implies G_1[r] \mathrel{-}= \delta$ và $G_2[r] \mathrel{-}= r \cdot \delta$.
>
> Khi truy vấn tổng tiền tố $P(r)$:
> $$P(r) = r \cdot \texttt{prefix\_sum}(\texttt{bit1}, r) - \texttt{prefix\_sum}(\texttt{bit2}, r).$$

> [!rem] So sánh với Lazy Propagation trên Cây phân đoạn
> Kỹ thuật hai cây Fenwick này cực kỳ gọn nhẹ về bộ nhớ ($2n$ ô nhớ, nhỏ hơn $3n$ của *Lazy Propagation*) và hằng số thời gian rất nhanh. Tuy nhiên, nó **chỉ áp dụng được cho cặp thao tác cộng đoạn – truy vấn tổng** vì phụ thuộc vào tính chất tuyến tính của phép cộng. Với các thao tác phi tuyến tính hoặc không có nghịch đảo như **gán đoạn (Range Assignment)** hay **cộng đoạn – truy vấn Max**, bắt buộc phải dùng *Lazy Propagation* trên Cây phân đoạn.

> [!algo] Range Update & Range Query bằng hai cây Fenwick
> > [!code]- C++
> > ```cpp
> > void add_bit(vector<long long>& b, int p, long long delta) {
> >   for (int i = p + 1; i <= n; i += i & -i) b[i] += delta;
> > }
> >
> > long long sum_bit(const vector<long long>& b, int r) {
> >   long long res = 0;
> >   for (int i = r; i > 0; i -= i & -i) res += b[i];
> >   return res;
> > }
> >
> > void range_add(int l, int r, long long delta) { // Cộng delta vào A[l..r), O(log n)
> >   if (l >= r) return;
> >   add_bit(bit1, l, delta);
> >   add_bit(bit2, l, l * delta);
> >   if (r < n) {
> >     add_bit(bit1, r, -delta);
> >     add_bit(bit2, r, -r * delta);
> >   }
> > }
> >
> > long long prefix_sum(int r) {                   // Tổng trên [0, r), O(log n)
> >   return r * sum_bit(bit1, r) - sum_bit(bit2, r);
> > }
> >
> > long long range_sum(int l, int r) {             // Tổng trên [l, r), O(log n)
> >   return prefix_sum(r) - prefix_sum(l);
> > }
> > ```

# 5. Tìm kiếm nhị phân trên Cây Fenwick (Binary Lifting)

> [!prob] Bài toán tìm biên dưới của tổng tiền tố (Lower Bound on Prefix Sums)
> Cho mảng không âm $A[0..n-1]$ ($A[x] \ge 0$ với mọi $x$, do đó hàm tổng tiền tố $P(r) = \sum_{x=0}^{r-1} A[x]$ không giảm) và một ngưỡng $S > 0$. Cần tìm độ dài tiền tố $r \in [1, n]$ nhỏ nhất sao cho $P(r) \ge S$ (tương đương tìm vị trí 0-indexed $p = r - 1$ đầu tiên thỏa mãn $\sum_{x=0}^{p} A[x] \ge S$).
>
> Nếu kết hợp tìm kiếm nhị phân thông thường với `prefix_sum(mid)`, độ phức tạp là $O(\log^2 n)$. Kỹ thuật **Binary Lifting** ngay trên cấu trúc bit của Fenwick Tree giảm độ phức tạp xuống còn $O(\log n)$.

> [!prp] Thuật toán Binary Lifting trên Fenwick Tree
> Đặt $m = \lfloor \log_2 n \rfloor$. Khởi tạo vị trí `pos = 0` và tổng tích lũy `sum = 0`. Duyệt lũy thừa $k$ giảm dần từ $m$ về $0$, đặt `nxt = pos + (1 << k)`:
> - Nếu `nxt <= n` và `sum + bit[nxt] < S`, ta cập nhật `pos = nxt` và `sum += bit[nxt]`.
>
> Sau khi vòng lặp kết thúc, `pos` chính là độ dài tiền tố lớn nhất có tổng $< S$, do đó đáp án cần tìm là `pos + 1` (tức chỉ số 0-indexed `pos`). Thời gian thực thi là $\Theta(\log n)$.

> [!prf]
> Bằng quy nạp theo chiều giảm của $k$ từ $m$ về $0$, ta duy trì bất biến: ở đầu bước xét $k$, `pos` là bội của $2^{k+1}$ (nên toàn bộ $k + 1$ bit thấp nhất của `pos` đều bằng $0$), và `sum` bằng đúng tổng tiền tố $P(\texttt{pos}) < S$.
> - Khi xét `nxt = pos + 2^k`, vì `pos` chia hết cho $2^{k+1}$ nên bit $1$ thấp nhất của `nxt` nằm chính xác tại vị trí $k$, tức $\operatorname{lowbit}(\texttt{nxt}) = 2^k$.
> - Theo định nghĩa khối quản lý, $\texttt{bit}[\texttt{nxt}]$ lưu tổng trên $F(\texttt{nxt}) = [\texttt{nxt} - 2^k, \texttt{nxt}) = [\texttt{pos}, \texttt{nxt})$.
> - Do đó `sum + bit[nxt]` $= P(\texttt{pos}) + \sum_{x \in [\texttt{pos}, \texttt{nxt})} A[x] = P(\texttt{nxt})$ trong thời gian $O(1)$ mà không cần gọi hàm truy vấn.
> - Vì $A[x] \ge 0$, hàm $P$ đơn điệu không giảm nên bước nhảy tham lam từ bit cao xuống bit thấp xác định chính xác biểu diễn nhị phân của số nguyên `pos` lớn nhất thỏa mãn $P(\texttt{pos}) < S$.

> [!algo] Tìm kiếm nhị phân trên Fenwick Tree (`lower_bound`)
> > [!code]- C++
> > ```cpp
> > // Trả về chỉ số 0-indexed p nhỏ nhất sao cho A[0] + ... + A[p] >= target.
> > // Trả về n nếu tổng toàn mảng < target. Yêu cầu A[i] >= 0.
> > int lower_bound(long long target) {
> >   int pos = 0;
> >   long long sum = 0;
> >   int max_pw = (n > 0) ? (31 - __builtin_clz((unsigned)n)) : -1;
> >   for (int k = max_pw; k >= 0; --k) {
> >     int nxt = pos + (1 << k);
> >     if (nxt <= n && sum + bit[nxt] < target) {
> >       pos = nxt;
> >       sum += bit[nxt];
> >     }
> >   }
> >   return pos; // p = pos (0-indexed) tương ứng độ dài tiền tố pos + 1
> > }
> > ```

# 6. Template và Tổng kết

> [!algo] template
> > [!code]- C++
> > ```cpp
> > #include <bits/stdc++.h>
> > using namespace std;
> >
> > // Fenwick Tree (Binary Indexed Tree), giao diện ngoài 0-indexed, khoảng nửa mở [l, r).
> > // Hỗ trợ: Dựng cây O(n), Point Update, Range Query, Binary Lifting O(log n).
> > struct FenwickTree {
> >   using T = long long;
> >   int n;
> >   vector<T> bit; // mảng nội bộ 1-indexed: bit[1..n]
> >
> >   explicit FenwickTree(int n) : n(n), bit(n + 1, 0) {}
> >
> >   // Dựng cây từ mảng a (0-indexed, kích thước n): O(n)
> >   void init(const vector<T>& a) {
> >     for (int i = 1; i <= n; ++i) bit[i] = a[i - 1];
> >     for (int i = 1; i <= n; ++i) {
> >       int j = i + (i & -i);
> >       if (j <= n) bit[j] += bit[i];
> >     }
> >   }
> >
> >   // Point update: A[p] += delta (0-indexed), O(log n)
> >   void add(int p, T delta) {
> >     for (int i = p + 1; i <= n; i += i & -i) bit[i] += delta;
> >   }
> >
> >   // Prefix query: tổng trên [0, r), O(log n)
> >   T prefix_sum(int r) const {
> >     T res = 0;
> >     for (int i = r; i > 0; i -= i & -i) res += bit[i];
> >     return res;
> >   }
> >
> >   // Range query: tổng trên [l, r), O(log n)
> >   T range_sum(int l, int r) const {
> >     return prefix_sum(r) - prefix_sum(l);
> >   }
> >
> >   // Binary lifting: tìm p (0-indexed) nhỏ nhất sao cho prefix_sum(p + 1) >= target (A[i] >= 0)
> >   int lower_bound(T target) const {
> >     int pos = 0;
> >     T sum = 0;
> >     int max_pw = (n > 0) ? (31 - __builtin_clz((unsigned)n)) : -1;
> >     for (int k = max_pw; k >= 0; --k) {
> >       int nxt = pos + (1 << k);
> >       if (nxt <= n && sum + bit[nxt] < target) {
> >         pos = nxt;
> >         sum += bit[nxt];
> >       }
> >     }
> >     return pos;
> >   }
> > };
> >
> > // Fenwick Tree hỗ trợ cả Range Update và Range Query cho phép cộng: O(log n)
> > struct RangeFenwick {
> >   using T = long long;
> >   int n;
> >   FenwickTree bit1, bit2;
> >
> >   explicit RangeFenwick(int n) : n(n), bit1(n), bit2(n) {}
> >
> >   // Cộng delta vào mọi A[i] với i thuộc [l, r): O(log n)
> >   void range_add(int l, int r, T delta) {
> >     if (l >= r || delta == 0) return;
> >     bit1.add(l, delta);
> >     bit2.add(l, (T)l * delta);
> >     if (r < n) {
> >       bit1.add(r, -delta);
> >       bit2.add(r, (T)(-r) * delta);
> >     }
> >   }
> >
> >   // Tổng trên [0, r): O(log n)
> >   T prefix_sum(int r) const {
> >     return (T)r * bit1.prefix_sum(r) - bit2.prefix_sum(r);
> >   }
> >
> >   // Tổng trên [l, r): O(log n)
> >   T range_sum(int l, int r) const {
> >     return prefix_sum(r) - prefix_sum(l);
> >   }
> > };
> >
> > int main() {
> >   ios::sync_with_stdio(false);
> >   cin.tie(nullptr);
> >
> >   vector<long long> a = {5, 3, 7, 9, 6, 4, 1, 2};
> >   FenwickTree ft((int)a.size());
> >   ft.init(a);
> >
> >   cout << ft.range_sum(1, 6) << '\n';       // 3 + 7 + 9 + 6 + 4 = 29
> >   ft.add(2, 10);                            // a[2] = 17, tổng toàn mảng = 47
> >   cout << ft.range_sum(2, 7) << '\n';       // 17 + 9 + 6 + 4 + 1 = 37
> >   cout << ft.lower_bound(25) << '\n';       // 5 + 3 + 17 = 25 => chỉ số p = 2
> >
> >   RangeFenwick rft((int)a.size());
> >   rft.range_add(1, 6, 10);                  // cộng +10 vào [1, 6)
> >   rft.range_add(0, 4, 5);                   // cộng +5 vào [0, 4)
> >   cout << rft.range_sum(0, 8) << '\n';      // 5*10 + 4*5 = 70
> >
> >   return 0;
> > }
> > ```

> [!nota] Tổng kết các biến thể Fenwick Tree và So sánh với Iterative Segment Tree
> $$
> \begin{array}{l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} l @{\hspace{6pt}}|@{\hspace{6pt}} c @{\hspace{6pt}}|@{\hspace{6pt}} c}
> \textbf{Biến thể} & \textbf{Cập nhật} & \textbf{Truy vấn} & \textbf{Thời gian} & \textbf{Bộ nhớ} \\
> \hline
> \begin{array}{@{}l@{}} \text{Fenwick cơ bản} \\ \text{(§1, §2)} \end{array} & A[p] \otimes\!= \delta & \begin{array}{@{}l@{}} \bigotimes_{i \in [l, r)} A[i] \\ \text{(nhóm giao hoán)} \end{array} & ... & n \\
> \hline
> \begin{array}{@{}l@{}} \text{Fenwick mảng hiệu} \\ \text{(§3)} \end{array} & A[l..r) +\!= \delta & A[p] & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & n \\
> \hline
> \begin{array}{@{}l@{}} \text{Hai cây Fenwick} \\ \text{(§4)} \end{array} & A[l..r) +\!= \delta & \sum_{i \in [l, r)} A[i] & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 2n \\
> \hline
> \begin{array}{@{}l@{}} \text{Binary Lifting} \\ \text{(§5)} \end{array} & A[p] +\!= \delta & \min\{p : P(p+1) \ge S\} & O(\log n) & n \\
> \hline
> \begin{array}{@{}l@{}} \text{Iterative SegTree} \\ \text{(Đối chiếu)} \end{array} & \begin{array}{@{}l@{}} A[p] \leftarrow v \\ A[l..r) \leftarrow v \end{array} & \begin{array}{@{}l@{}} \bigotimes_{i \in [l, r)} A[i] \\ \text{(nửa nhóm bất kỳ)} \end{array} & \begin{array}{@{}c@{}} \Theta(n) \\ O(\log n) \end{array} & 2n \text{--} 3n
> \end{array}
> $$