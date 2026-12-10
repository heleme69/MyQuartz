
# 1. Bổ đề Urysohn

> [!def] Định nghĩa: Không gian tôpô chuẩn tắc (Normal Space)
> Một không gian tôpô $X$ được gọi là **chuẩn tắc** (*normal space*) nếu với mọi cặp tập con đóng, rời nhau $A, B \subset X$ ($A \cap B = \emptyset$), luôn tồn tại hai tập mở rời nhau $U, V \subset X$ sao cho $A \subset U$ và $B \subset V$.
>
> Một tính chất đặc trưng tương đương thường được sử dụng trực tiếp trong chứng minh: Không gian $X$ là chuẩn tắc khi và chỉ khi với mọi tập đóng $C \subset X$ và mọi tập mở $U \subset X$ chứa $C$ ($C \subset U$), tồn tại một tập mở $V \subset X$ nằm kẹp ở giữa sao cho:
> $$C \subset V \subset \overline{V} \subset U$$

> [!lem] Bổ đề Urysohn
> Cho $X$ là một không gian tôpô chuẩn tắc, $A$ và $B$ là hai tập con đóng và rời nhau của $X$ ($A \cap B = \emptyset$). Khi đó, với mọi đoạn đóng $[a, b] \subset \mathbb{R}$ ($a < b$), luôn tồn tại một ánh xạ liên tục $f: X \to [a, b]$ sao cho:
> $$f(x) = a \quad \forall x \in A \qquad \text{và} \qquad f(x) = b \quad \forall x \in B$$

> [!obs] (Sơ đồ chứng minh Bổ đề Urysohn)
> 
> * **Quy về đoạn chuẩn $[0, 1]$:** Mọi đoạn đóng $[a, b]$ đều đồng phôi với $[0, 1]$ qua phép biến đổi tuyến tính $t \mapsto (b - a)t + a$, nên chỉ cần chứng minh cho $[a, b] = [0, 1]$.
> * **Bước 1:** Xây dựng họ tập mở $\{U_p\}_{p \in P}$ đánh chỉ số bởi tập hữu tỉ $P = \mathbb{Q} \cap [0, 1]$ thỏa mãn tính chất bao đóng lồng nhau: $p < q \implies \overline{U_p} \subset U_q$.
> * **Bước 2:** Mở rộng định nghĩa họ tập mở $\{U_p\}$ ra toàn bộ tập số hữu tỉ $\mathbb{Q}$.
> * **Bước 3:** Định nghĩa hàm $f(x) = \inf \{p \in \mathbb{Q} \mid x \in U_p\}$.
> * **Bước 4:** Kiểm tra điều kiện biên $f|_A \equiv 0$, $f|_B \equiv 1$ và chứng minh tính liên tục của $f$ trên toàn bộ không gian $X$.

> [!prf]
> Do mọi đoạn đóng $[a, b] \subset \mathbb{R}$ đều đồng phôi với đoạn đơn vị $[0, 1]$, không mất tính tổng quát, ta chỉ cần chứng minh bài toán cho trường hợp $[a, b] = [0, 1]$.
> 
> **Bước 1: Xây dựng họ tập mở $\{U_p\}_{p \in P}$ với $P = \mathbb{Q} \cap [0, 1]$**
> 
> Mục tiêu là xây dựng với mỗi $p \in P$ một tập mở $U_p \subset X$ sao cho nếu $p < q$ thì $\overline{U_p} \subset U_q$.
> 
> Vì $P$ là tập đếm được, ta có thể sắp xếp các phần tử của $P$ thành một dãy vô hạn $(p_1, p_2, p_3, \dots)$ sao cho hai phần tử đầu tiên là $p_1 = 1$ và $p_2 = 0$.
> 
> * Khởi tạo cho $p_1 = 1$ và $p_2 = 0$: Đặt $U_1 = X \setminus B$. Vì $B$ đóng nên $U_1$ mở, và vì $A \cap B = \emptyset$ nên $A \subset U_1$. Theo tính chất của **Định nghĩa: Không gian tôpô chuẩn tắc (Normal Space)**, tồn tại một tập mở $U_0$ sao cho:
>   $$A \subset U_0 \subset \overline{U_0} \subset U_1$$
> 
> * Quy nạp theo chỉ số $n$: Gọi $P_n = \{p_1, p_2, \dots, p_n\}$ là tập gồm $n$ phần tử đầu tiên của dãy ($n \ge 2$). Giả sử ta đã xác định được $U_p$ cho mọi $p \in P_n$ thỏa mãn điều kiện $p < q \implies \overline{U_p} \subset U_q$. Xét phần tử kế tiếp $r = p_{n+1}$ và đặt $P_{n+1} = P_n \cup \{r\}$.
> 
>   Vì $P_{n+1}$ là tập con hữu hạn của $[0, 1]$ chứa cả $0$ và $1$, với $r \notin \{0, 1\}$, phần tử $r$ luôn có một phần tử đứng ngay trước $p \in P_n$ và một phần tử đứng ngay sau $q \in P_n$ theo thứ tự thông thường trên $\mathbb{R}$ (tức là $p < r < q$ và không có phần tử nào của $P_n$ nằm giữa $p$ và $q$).
> 
>   Theo giả thiết quy nạp, $\overline{U_p} \subset U_q$. Áp dụng tính chuẩn tắc của $X$ cho tập đóng $\overline{U_p}$ và tập mở $U_q$, tồn tại một tập mở $U_r$ sao cho:
>   $$\overline{U_p} \subset U_r \subset \overline{U_r} \subset U_q$$
> 
> * Kiểm tra tính chất lồng nhau trên $P_{n+1}$: Lấy $s \in P_n$ bất kỳ.
>   - Nếu $s \le p$, theo giả thiết quy nạp $\overline{U_s} \subset \overline{U_p} \subset U_r$.
>   - Nếu $s \ge q$, theo giả thiết quy nạp $\overline{U_r} \subset U_q \subset U_s$.
> 
>   Vậy điều kiện lồng nhau được bảo toàn trên $P_{n+1}$. Theo nguyên lý quy nạp toán học, họ tập mở $\{U_p\}_{p \in P}$ được xác định cho mọi $p \in P$. $\checkmark$
> 
> **Bước 2: Mở rộng định nghĩa $U_p$ ra toàn bộ tập $\mathbb{Q}$**
> 
> Ta mở rộng họ $\{U_p\}$ cho mọi số hữu tỉ $p \in \mathbb{Q}$ bằng quy ước:
> $$U_p = \begin{cases} \emptyset & \text{nếu } p < 0 \\ X & \text{nếu } p > 1 \end{cases}$$
> Dễ thấy tính chất $p < q \implies \overline{U_p} \subset U_q$ vẫn nghiệm đúng với mọi $p, q \in \mathbb{Q}$. $\checkmark$
> 
> **Bước 3: Xây dựng hàm $f$ và kiểm tra giá trị trên $A, B$**
> 
> Với mỗi điểm $x \in X$, xét tập hợp các chỉ số hữu tỉ mà tập mở tương ứng chứa $x$:
> $$\mathbb{Q}(x) = \{p \in \mathbb{Q} \mid x \in U_p\}$$
> Vì $U_p = \emptyset$ với $p < 0$ và $U_p = X$ với $p > 1$, tập $\mathbb{Q}(x)$ không chứa bất kỳ số hữu tỉ âm nào và luôn chứa mọi số hữu tỉ lớn hơn $1$. Do đó $\mathbb{Q}(x)$ bị chặn dưới bởi $0$ và khác rỗng, nên tồn tại cận dưới đúng (infimum) hữu hạn trong $[0, 1]$. Ta định nghĩa:
> $$f(x) = \inf \mathbb{Q}(x) = \inf \{p \in \mathbb{Q} \mid x \in U_p\}$$
> 
> * Nếu $x \in A$: Vì $A \subset U_0 \subset U_p$ với mọi $p \ge 0$, ta có $\mathbb{Q}(x) = \mathbb{Q} \cap [0, +\infty)$, suy ra $f(x) = 0$.
> * Nếu $x \in B$: Vì $U_p \subset U_1 = X \setminus B$ với mọi $p \le 1$, điểm $x$ không thuộc $U_p$ nào với $p \le 1$, nên $\mathbb{Q}(x) = \mathbb{Q} \cap (1, +\infty)$, suy ra $f(x) = 1$. $\checkmark$
> 
> **Bước 4: Chứng minh $f$ liên tục trên $X$**
> 
> Trước hết, ta thiết lập hai nhận xét trung gian cho mọi $x \in X$ và $r \in \mathbb{Q}$:
> 1. *Nếu $x \in \overline{U_r}$ thì $f(x) \le r$:* Thật vậy, với mọi $s \in \mathbb{Q}$ thỏa $s > r$, ta có $x \in \overline{U_r} \subset U_s$, nên $s \in \mathbb{Q}(x)$. Do đó $f(x) = \inf \mathbb{Q}(x) \le s$ với mọi $s > r$, kéo theo $f(x) \le r$.
> 2. *Nếu $x \notin U_r$ thì $f(x) \ge r$:* Thật vậy, với mọi $s \in \mathbb{Q}$ thỏa $s < r$, ta có $U_s \subset \overline{U_s} \subset U_r$, nên $x \notin U_s$. Vậy $\mathbb{Q}(x)$ không chứa phần tử nào nhỏ hơn $r$, suy ra $f(x) = \inf \mathbb{Q}(x) \ge r$.
> 
> Bây giờ, lấy một điểm $x_0 \in X$ bất kỳ và một khoảng mở $(c, d) \subset \mathbb{R}$ chứa $f(x_0)$. Ta cần tìm một lân cận mở $U$ của $x_0$ sao cho $f(U) \subset (c, d)$.
> 
> Do tính trù mật của $\mathbb{Q}$ trong $\mathbb{R}$, tồn tại hai số hữu tỉ $p, q \in \mathbb{Q}$ sao cho:
> $$c < p < f(x_0) < q < d$$
> Xét tập hợp:
> $$U = U_q \setminus \overline{U_p}$$
> Vì $U_q$ mở và $\overline{U_p}$ đóng nên $U$ là một tập mở trong $X$.
> 
> * *Kiểm tra $x_0 \in U$:* Vì $f(x_0) > p$, theo phản đảo của nhận xét (1) ta có $x_0 \notin \overline{U_p}$. Vì $f(x_0) < q$, theo phản đảo của nhận xét (2) ta có $x_0 \in U_q$. Vậy $x_0 \in U_q \setminus \overline{U_p} = U$.
> * *Kiểm tra $f(U) \subset (c, d)$:* Lấy $x \in U$ bất kỳ.
>   - Do $x \in U_q \subset \overline{U_q}$, áp dụng nhận xét (1) cho $q$ ta được $f(x) \le q$.
>   - Do $x \notin \overline{U_p}$ nên $x \notin U_p$, áp dụng nhận xét (2) cho $p$ ta được $f(x) \ge p$.
> 
> Suy ra $f(x) \in [p, q] \subset (c, d)$ với mọi $x \in U$, tức là $f(U) \subset (c, d)$. Điều này chứng tỏ $f$ liên tục tại $x_0$. Do $x_0$ tùy ý, $f$ liên tục trên toàn bộ $X$. $\checkmark$

# 2. Định lý thác triển Tietze

> [!thm] Định lý thác triển Tietze (Tietze Extension Theorem)
> Cho $X$ là một không gian tôpô chuẩn tắc và $A \subset X$ là một không gian con đóng của $X$. Khi đó, mọi ánh xạ liên tục $f: A \to [-1, 1]$ đều có thể mở rộng (thác triển) thành một ánh xạ liên tục $g: X \to [-1, 1]$ trên toàn bộ không gian $X$, tức là:
> $$g(a) = f(a) \quad \forall a \in A$$

> [!lem] Bổ đề xấp xỉ bước đơn
> Cho $X$ là không gian chuẩn tắc, $A \subset X$ là tập con đóng, $r > 0$ và $f: A \to [-r, r]$ là ánh xạ liên tục. Khi đó, tồn tại một ánh xạ liên tục $g: X \to \mathbb{R}$ thỏa mãn đồng thời hai điều kiện:
> 1. $|g(x)| \le \frac{1}{3}r$ với mọi $x \in X$.
> 2. $|f(a) - g(a)| \le \frac{2}{3}r$ với mọi $a \in A$.

> [!prf]
> Chia đoạn $[-r, r]$ thành ba đoạn con bằng nhau có độ dài $\frac{2}{3}r$:
> $$I_1 = \left[-r, -\frac{1}{3}r\right], \qquad I_2 = \left[-\frac{1}{3}r, \frac{1}{3}r\right], \qquad I_3 = \left[\frac{1}{3}r, r\right]$$
> Đặt hai tập nghịch ảnh:
> $$B = f^{-1}(I_1) \qquad \text{và} \qquad C = f^{-1}(I_3)$$
> Vì $f: A \to [-r, r]$ liên tục và $I_1, I_3$ là hai tập con đóng, rời nhau của $[-r, r]$, nên $B$ và $C$ là hai tập con đóng, rời nhau trong $A$. Hơn nữa, vì $A$ đóng trong $X$, cả $B$ và $C$ đều là các tập đóng và rời nhau trong $X$.
> 
> Áp dụng **Bổ đề Urysohn** cho cặp tập đóng rời nhau $B, C \subset X$ và đoạn đóng $\left[-\frac{1}{3}r, \frac{1}{3}r\right]$, tồn tại một hàm liên tục $g: X \to \left[-\frac{1}{3}r, \frac{1}{3}r\right]$ sao cho:
> $$g(x) = -\frac{1}{3}r \quad \forall x \in B \qquad \text{và} \qquad g(x) = \frac{1}{3}r \quad \forall x \in C$$
> 
> * *Kiểm tra điều kiện (1):* Vì miền giá trị của $g$ nằm trong $\left[-\frac{1}{3}r, \frac{1}{3}r\right]$, hiển nhiên $|g(x)| \le \frac{1}{3}r$ với mọi $x \in X$.
> * *Kiểm tra điều kiện (2):* Lấy $a \in A$ bất kỳ, xét ba trường hợp:
>   - Nếu $a \in B$: Cả $f(a)$ và $g(a)$ đều thuộc $I_1$ (đoạn có độ dài $\frac{2}{3}r$), nên $|f(a) - g(a)| \le \frac{2}{3}r$.
>   - Nếu $a \in C$: Cả $f(a)$ và $g(a)$ đều thuộc $I_3$ (đoạn có độ dài $\frac{2}{3}r$), nên $|f(a) - g(a)| \le \frac{2}{3}r$.
>   - Nếu $a \notin B \cup C$: Khi đó $f(a) \in I_2$, và đồng thời $g(a) \in \left[-\frac{1}{3}r, \frac{1}{3}r\right] = I_2$. Vì $I_2$ cũng có độ dài $\frac{2}{3}r$, ta vẫn có $|f(a) - g(a)| \le \frac{2}{3}r$.
> 
> Vậy hàm $g$ thỏa mãn cả hai điều kiện của bổ đề. $\checkmark$

> [!obs] (Sơ đồ chứng minh Định lý thác triển Tietze)
> 
> * **Bước 1:** Xây dựng quy nạp một dãy hàm liên tục $\{g_n\}_{n=1}^\infty$ trên $X$ sao cho mỗi hàm $g_n$ triệt tiêu dần sai số của $f$ trên $A$ theo cấp số nhân với công bội $\frac{2}{3}$.
> * **Bước 2:** Định nghĩa chuỗi hàm $g(x) = \sum_{i=1}^\infty g_i(x)$ và chứng minh dãy tổng riêng $S_n(x) = \sum_{i=1}^n g_i(x)$ hội tụ đều về $g$ trên $X$ (qua tiêu chuẩn Cauchy đều), từ đó suy ra tính liên tục của $g$.
> * **Bước 3:** Kiểm tra $g(a) = f(a)$ trên $A$ và $g(X) \subset [-1, 1]$.

> [!prf]
> **Bước 1: Xây dựng dãy hàm xấp xỉ quy nạp $\{g_n\}_{n=1}^\infty$**
> 
> Ta chứng minh bằng quy nạp rằng tồn tại một dãy các hàm liên tục $g_n: X \to \mathbb{R}$ ($n \ge 1$) thỏa mãn với mọi $n \ge 1$:
> $$\text{(i)}\quad |g_n(x)| \le \frac{1}{3}\left(\frac{2}{3}\right)^{n-1} \quad \forall x \in X, \qquad \text{(ii)}\quad \left|f(a) - \sum_{i=1}^n g_i(a)\right| \le \left(\frac{2}{3}\right)^n \quad \forall a \in A$$
> 
> * *Trường hợp cơ sở ($n = 1$):* Áp dụng **Bổ đề xấp xỉ bước đơn** cho hàm $f: A \to [-1, 1]$ với $r = 1$, ta nhận được hàm liên tục $g_1: X \to \mathbb{R}$ thỏa mãn $|g_1(x)| \le \frac{1}{3}$ trên $X$ và $|f(a) - g_1(a)| \le \frac{2}{3}$ trên $A$.
> * *Bước quy nạp:* Giả sử đã xây dựng được $g_1, \dots, g_n$ thỏa mãn (i) và (ii). Xét hàm phần dư trên $A$:
>   $$h_n(a) = f(a) - \sum_{i=1}^n g_i(a)$$
>   Hàm $h_n$ liên tục trên $A$ và theo giả thiết quy nạp (ii), $|h_n(a)| \le \left(\frac{2}{3}\right)^n$ với mọi $a \in A$. Áp dụng **Bổ đề xấp xỉ bước đơn** cho hàm $h_n$ với $r = \left(\frac{2}{3}\right)^n$, tồn tại hàm liên tục $g_{n+1}: X \to \mathbb{R}$ sao cho:
>   $$|g_{n+1}(x)| \le \frac{1}{3}\left(\frac{2}{3}\right)^n \quad \forall x \in X$$
>   và với mọi $a \in A$:
>   $$\left|f(a) - \sum_{i=1}^{n+1} g_i(a)\right| = |h_n(a) - g_{n+1}(a)| \le \frac{2}{3}\left(\frac{2}{3}\right)^n = \left(\frac{2}{3}\right)^{n+1}$$
> 
> Theo nguyên lý quy nạp, dãy hàm $\{g_n\}_{n=1}^\infty$ được xác định với mọi $n \ge 1$. $\checkmark$
> 
> **Bước 2: Chứng minh chuỗi hàm hội tụ đều và liên tục trên $X$**
> 
> Xét dãy tổng riêng $S_n(x) = \sum_{i=1}^n g_i(x)$. Vì mỗi $g_i$ liên tục trên $X$ nên $S_n$ liên tục trên $X$ với mọi $n \ge 1$.
> 
> Với hai chỉ số $k > n$ bất kỳ và mọi $x \in X$, áp dụng bất đẳng thức tam giác và chặn trên (i), ta có:
> $$|S_k(x) - S_n(x)| = \left|\sum_{i=n+1}^k g_i(x)\right| \le \sum_{i=n+1}^k |g_i(x)| \le \frac{1}{3} \sum_{i=n+1}^k \left(\frac{2}{3}\right)^{i-1}$$
> Tính tổng hình học ở vế phải:
> $$\frac{1}{3} \sum_{i=n+1}^k \left(\frac{2}{3}\right)^{i-1} = \frac{1}{3} \cdot \frac{\left(\frac{2}{3}\right)^n - \left(\frac{2}{3}\right)^k}{1 - \frac{2}{3}} = \left(\frac{2}{3}\right)^n - \left(\frac{2}{3}\right)^k < \left(\frac{2}{3}\right)^n$$
> 
> Vì $\left(\frac{2}{3}\right)^n \to 0$ khi $n \to \infty$ độc lập với $x$, dãy $\{S_n(x)\}$ là một dãy Cauchy tại mỗi điểm $x \in X$, do đó hội tụ điểm về một hàm giới hạn:
> $$g(x) = \sum_{i=1}^\infty g_i(x) = \lim_{k \to \infty} S_k(x)$$
> Cố định $n$ và cho $k \to \infty$ trong bất đẳng thức $|S_k(x) - S_n(x)| < \left(\frac{2}{3}\right)^n$, ta thu được đánh giá sai số đều trên toàn bộ $X$:
> $$|g(x) - S_n(x)| \le \left(\frac{2}{3}\right)^n \quad \forall x \in X$$
> Điều này chứng tỏ dãy hàm liên tục $\{S_n\}$ hội tụ đều về $g$ trên $X$. Vì giới hạn đều của một dãy hàm liên tục là một hàm liên tục, ánh xạ $g: X \to \mathbb{R}$ liên tục trên toàn bộ $X$. $\checkmark$
> 
> **Bước 3: Kiểm tra tính chất thác triển trên $A$ và miền giá trị $[-1, 1]$**
> 
> * *Khớp giá trị trên $A$:* Với mọi $a \in A$, từ điều kiện (ii) ta có $|f(a) - S_n(a)| \le \left(\frac{2}{3}\right)^n$. Cho $n \to \infty$, vế phải tiến về $0$ và $S_n(a) \to g(a)$, suy ra:
>   $$g(a) = f(a) \quad \forall a \in A$$
> * *Miền giá trị nằm trong $[-1, 1]$:* Với mọi $x \in X$, ta có:
>   $$|g(x)| \le \sum_{i=1}^\infty |g_i(x)| \le \sum_{i=1}^\infty \frac{1}{3}\left(\frac{2}{3}\right)^{i-1} = \frac{1/3}{1 - 2/3} = 1$$
>   Do đó $g(x) \in [-1, 1]$ với mọi $x \in X$.
> 
> Kết luận, $g: X \to [-1, 1]$ là một thác triển liên tục của $f$ lên toàn bộ không gian $X$. $\checkmark$