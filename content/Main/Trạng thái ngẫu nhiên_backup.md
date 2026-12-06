
# Cấu trúc lớp và thứ tự một phần  
  
> [!rem] (ký hiệu)  
> Không gian trạng thái ký hiệu $E$ (một số tài liệu dùng $I$ hoặc $S$); các trạng thái ký hiệu bằng các chỉ số $i, j, k \in E$.  
>  
> Ma trận chuyển $P = (p_{ij})_{i, j \in E}$, với  
>  
> $$  
> p_{ij} = \mathbb{P}(X_{n+1} = j \mid X_n = i), \quad p_{ij}^{(n)} = \mathbb{P}(X_n = j \mid X_0 = i)  
> $$  
>  
> $\mathbb{P}_i(\,\cdot\,) := \mathbb{P}(\,\cdot \mid X_0 = i)$ và $\mathbb{E}_i[\,\cdot\,] := \mathbb{E}[\,\cdot \mid X_0 = i]$ là xác suất và kỳ vọng khi xích *khởi đầu* tại $i$.  
>  
> $\mathcal{F}_n = \sigma(X_0, \dots, X_n)$ là $\sigma$-đại số biểu diễn toàn bộ thông tin lịch sử của xích tính đến thời điểm $n$ (*filtration* tự nhiên).  
  
Xét một xích Markov $(X_n)_{n \ge 0}$ được định nghĩa trên không gian trạng thái $E$ với ma trận chuyển $P$.  
  
> [!def] (Lớp giao tiếp)  
> Cho hai trạng thái $i$ và $j$. Ta nói rằng $i$ **dẫn đến** $j$ (*$i$ leads to $j$*) hay $j$ **có thể tiếp cận được** từ $i$ (*$j$ is accessible from $i$*), ký hiệu $i \to j$, nếu:  
>  
> $$  
> \exists n \in \mathbb{N}, \quad p_{ij}^{(n)} = \mathbb{P}(X_n = j \mid X_0 = i) > 0  
> $$  
>  
> Quan hệ này có nghĩa là bắt đầu từ $i$, sau một số hữu hạn bước ta có thể đi đến $j$.  
> * Ta nói rằng $i$ **giao tiếp** (*communicate*) với $j$, ký hiệu $i \leftrightarrow j$, nếu $i \to j$ và $j \to i$.  
  
> [!prp]  
> Quan hệ giao tiếp $\leftrightarrow$ là một quan hệ tương đương.  
  
> [!prf]  
> Để chứng minh $\leftrightarrow$ là một quan hệ tương đương trên không gian trạng thái $E$, ta cần chứng minh ba tính chất: phản xạ, đối xứng và bắc cầu.  
>  
> 1. Tính phản xạ ($i \leftrightarrow i$ với mọi $i \in E$):  
> Với $n = 0$, theo định nghĩa xác suất có điều kiện:  
> $$  
> p_{ii}^{(0)} = \mathbb{P}(X_0 = i \mid X_0 = i) = 1 > 0  
> $$  
> Do đó, $i \to i$ với mọi $i \in E$. Suy ra $i \leftrightarrow i$.  
>  
> 2. Tính đối xứng ($i \leftrightarrow j \implies j \leftrightarrow i$):  
> Giả sử $i \leftrightarrow j$. Theo định nghĩa của quan hệ giao tiếp, điều này có nghĩa là $i \to j$ và $j \to i$.  
> Từ đó trực tiếp suy ra $j \to i$ và $i \to j$, tức là $j \leftrightarrow i$.  
>  
> 3. Tính bắc cầu ($i \leftrightarrow j$ và $j \leftrightarrow k \implies i \leftrightarrow k$):  
> Giả sử $i \leftrightarrow j$ và $j \leftrightarrow k$. Ta cần chứng minh $i \to k$ và $k \to i$.  
> Vì $i \to j$ và $j \to k$, tồn tại $m, n \in \mathbb{N}$ sao cho $p_{ij}^{(m)} > 0$ và $p_{jk}^{(n)} > 0$.  
> Áp dụng phương trình Chapman-Kolmogorov:  
> $$  
> p_{ik}^{(m+n)} = \sum_{r \in E} p_{ir}^{(m)} p_{rk}^{(n)} \ge p_{ij}^{(m)} p_{jk}^{(n)} > 0  
> $$  
> Do đó tồn tại bước $m + n \in \mathbb{N}$ sao cho $p_{ik}^{(m+n)} > 0$, tức là $i \to k$.  
> Tương tự, vì $k \to j$ và $j \to i$, tồn tại các số nguyên $u, v \in \mathbb{N}$ sao cho $p_{kj}^{(u)} > 0$ và $p_{ji}^{(v)} > 0$.  
> Theo phương trình Chapman-Kolmogorov:  
> $$  
> p_{ki}^{(u+v)} = \sum_{r \in E} p_{kr}^{(u)} p_{ri}^{(v)} \ge p_{kj}^{(u)} p_{ji}^{(v)} > 0  
> $$  
> Suy ra $k \to i$.  
>  
> Kết hợp $i \to k$ và $k \to i$, ta thu được $i \leftrightarrow k$.  
>  
> Vậy $\leftrightarrow$ là một quan hệ tương đương trên $E$.  
  
> [!def] Lớp tương đương  
> Các trạng thái $E$ của xích Markov có thể được phân hoạch thành các lớp tương đương gọi là **các lớp bất khả quy** (*irreducible class*). Nếu $E$ thu gọn còn một lớp duy nhất, xích Markov được gọi là **bất khả quy** (*irreducible*).  
>  
> Lớp $C'$ có thể *tiếp cận* được từ $C$, ký hiệu $C \to C'$, nếu  
>  
> $$  
> \forall (i, i') \in C \times C', \quad i \to i'  
> $$  
>  
> Một lớp tương đương $C$ là **lớp đóng** (*closed class*) nếu, với mọi $i, j$ sao cho $(i \in C \text{ và } i \to j \implies j \in C)$, tức $C$ là lớp mà không thể thoát ra ngoài.  
>  
> Nếu $C$ không đóng thì nó **mở** (*open class*), khi đó tồn tại $i \in C$ và $j \notin C$ sao cho $i \to j$.  
  
> [!prp] Tính tương đương của định nghĩa lớp đóng  
> Cho xích Markov xác định trên không gian trạng thái $E$ và một lớp tương đương $C \subseteq E$. Hai mệnh đề sau là tương đương:  
>  
> 1. Với mọi $i, j \in E$, nếu $i \in C$ và $i \to j$ thì $j \in C$.  
> 2. Với mọi $i \in C$ và mọi $n \in \mathbb{N}$,  
>  
> $$  
> \sum_{j \in C} p_{ij}^{(n)} = 1  
> $$  
  
> [!prf]  
> Xét chiều thuận $(1) \implies (2)$:  
> Giả sử mệnh đề $(1)$ đúng. Lấy tùy ý $i \in C$ và $n \in \mathbb{N}$. Do tính chuẩn hóa của xác suất trên toàn không gian trạng thái $E$, ta có:  
>  
> $$  
> \sum_{j \in E} p_{ij}^{(n)} = \sum_{j \in C} p_{ij}^{(n)} + \sum_{j \notin C} p_{ij}^{(n)} = 1  
> $$  
>  
> Giả sử phản chứng $\sum_{j \in C} p_{ij}^{(n)} \neq 1$, kéo theo:  
>  
> $$  
> \sum_{j \notin C} p_{ij}^{(n)} > 0  
> $$  
>  
> Vì $p_{ij}^{(n)} \ge 0$ với mọi $j$, phải tồn tại ít nhất một trạng thái $k \notin C$ sao cho $p_{ik}^{(n)} > 0$. Theo định nghĩa của quan hệ giao tiếp, điều này có nghĩa là $i \to k$. Áp dụng giả thiết $(1)$, vì $i \in C$ và $i \to k$ nên suy ra $k \in C$, mâu thuẫn trực tiếp với $k \notin C$. Do đó:  
>  
> $$  
> \sum_{j \notin C} p_{ij}^{(n)} = 0 \iff \sum_{j \in C} p_{ij}^{(n)} = 1  
> $$  
>  
> Xét chiều đảo $(2) \implies (1)$:  
> Giả sử mệnh đề $(2)$ đúng. Xét trạng thái $i \in C$ và giả sử tồn tại $j \in E$ sao cho $i \to j$. Theo định nghĩa, tồn tại một số nguyên $m \in \mathbb{N}$ thỏa mãn $p_{ij}^{(m)} > 0$.  
> Giả sử phản chứng $j \notin C$. Khi đó:  
>  
> $$  
> \sum_{k \notin C} p_{ik}^{(m)} \ge p_{ij}^{(m)} > 0  
> $$  
>  
> Do tổng xác suất rời khỏi $i$ luôn bảo toàn:  
>  
> $$  
> \sum_{k \in C} p_{ik}^{(m)} = 1 - \sum_{k \notin C} p_{ik}^{(m)} \le 1 - p_{ij}^{(m)} < 1  
> $$  
>  
> Điều này mâu thuẫn với giả thiết $(2)$ là $\sum_{k \in C} p_{ik}^{(m)} = 1$ với mọi $m \in \mathbb{N}$. Vì vậy, bắt buộc $j \in C$. Mệnh đề $(1)$ được chứng minh.  
  
> [!rem] Trạng thái hấp thụ
> Một trạng thái $i \in E$ được gọi là **trạng thái hấp thụ** (*absorbing state*) khi và chỉ khi tập đơn tử $\{i\}$ là một lớp đóng. Theo định nghĩa và tính chất lớp đóng ở trên, điều này tương đương với:
> 
> $$
> p_{ii} = 1
> $$
> 
> (hay nói cách khác, $p_{ij} = 0$ với mọi $j \ne i$, một khi xích đi vào trạng thái $i$ thì không thể rời khỏi nó trong mọi bước tiếp theo, tức $p_{ii}^{(n)} = 1$ với mọi $n \ge 1$). Ngược lại, khi $p_{ii} < 1$, xích chỉ lưu lại $i$ trong một số bước hữu hạn hầu chắc chắn trước khi nhảy sang trạng thái khác.
  
> [!prp] (Cấu trúc Thứ tự một phần giữa các Lớp và Sự tồn tại của Lớp đóng)  
> Giả sử không gian trạng thái $E$ được phân hoạch thành họ các lớp giao tiếp đôi một rời nhau $\mathcal{C}$. Định nghĩa quan hệ tiếp cận $\preceq$ giữa hai lớp giao tiếp $C, C' \in \mathcal{C}$ bởi:  
>  
> $$  
> C \preceq C' \iff C \to C' \quad (\exists i \in C, \, \exists j \in C': i \to j)  
> $$  
>  
> Khi đó:  
>  
> 1. Quan hệ $\preceq$ là một **quan hệ thứ tự một phần** (*partial order*) trên $\mathcal{C}$.  
> 2. Lớp $C \in \mathcal{C}$ là **phần tử cực đại** (*maximal element*) đối với thứ tự $\preceq$ khi và chỉ khi $C$ là một **lớp đóng** (*closed class*).  
> 3. Nếu $E$ hữu hạn, xích Markov luôn tồn tại ít nhất một lớp đóng.  
  
> [!prf]  
> **1. Tính phản đối xứng của $\preceq$:**  
> Tính phản xạ, bắc cầu và phản đối xứng suy ra trực tiếp từ quan hệ $\to$ giữa các trạng thái đại diện.  
>  
> Ví dụ với tính phản đối xứng: Giả sử $C_1 \preceq C_2$ và $C_2 \preceq C_1$. Tồn tại $i, i' \in C_1$ và $j, j' \in C_2$ sao cho $i \to j$ và $j' \to i'$. Vì $j \to j'$ và $i' \to i$, ta có chuỗi dẫn $j \to j' \to i' \to i \implies j \to i$. Kết hợp với $i \to j$, suy ra $i \leftrightarrow j$. Do đó hai lớp tương đương trùng nhau: $C_1 = C_2$.  
>  
> **2. $C$ cực đại $\iff C$ là lớp đóng:**  
> Chiều $(\implies)$: Giả sử $C$ cực đại. Nếu $i \in C$ và $i \to k$, gọi $C_k$ là lớp chứa $k$, ta có $C \preceq C_k$. Do $C$ cực đại nên $C_k = C \implies k \in C$. Vậy $C$ đóng.  
>  
> Chiều $(\impliedby)$: Giả sử $C$ đóng. Nếu $C \preceq C'$, tồn tại $i \in C, j \in C'$ sao cho $i \to j$. Do $C$ đóng nên $j \in C \implies C' = C$. Vậy $C$ là cực đại.  
>  
> **3. Sự tồn tại lớp đóng khi $E$ hữu hạn:**  
> Khi $E$ hữu hạn, số lớp $|\mathcal{C}| = r < \infty$. Giả sử phản chứng không có lớp nào đóng (tức không có phần tử cực đại). Khi đó từ mỗi lớp luôn tồn tại một lớp khác lớn hơn ngặt, sinh ra chuỗi tăng vô hạn:  
>  
> $$  
> C_1 \prec C_2 \prec C_3 \prec \dots  
> $$  
>  
> Do tính phản đối xứng, các lớp trong chuỗi phải đôi một khác nhau (nếu $a < b$ mà $C_a = C_b$ thì $C_a \prec C_a$, vô lý). Điều này kéo theo họ $\mathcal{C}$ có vô hạn phần tử, mâu thuẫn với $|\mathcal{C}| < \infty$. Vậy luôn tồn tại ít nhất một lớp đóng.  
  
# Bài toán hấp thụ và phân tích bước đầu  
  
> [!def] (Thời điểm chạm, Xác suất chạm và Thời điểm chạm trung bình)  
> Cho xích Markov $(X_n)_{n \ge 0}$ với không gian trạng thái $E$ và tập con $A \subseteq E$.  
>  
> **Thời điểm chạm** (*hitting time*) vào tập $A$ là biến ngẫu nhiên:  
> $$  
> H_A = \inf\{n \ge 0 : X_n \in A\}  
> $$  
> quy ước $\inf \emptyset = \infty$.  
>  
> **Xác suất chạm** (*hitting probability*): Xác suất xích xuất phát từ $i$ sẽ chạm vào tập $A$ sau một số bước hữu hạn:  
> $$  
> h_i^A = \mathbb{P}_i(H_A < \infty)  
> $$  
> Khi $A$ là một lớp đóng, $h_i^A$ còn được gọi là **xác suất hấp thụ** (*absorption probability*).  
>  
> **Thời điểm chạm trung bình** (*mean hitting time*): Kỳ vọng của thời điểm chạm vào tập $A$ khi xích xuất phát từ $i$:  
> $$  
> k_i^A = \mathbb{E}_i(H_A) = \sum_{n < \infty} n \, \mathbb{P}_i(H_A = n) + \infty \cdot \mathbb{P}_i(H_A = \infty)  
> $$  
  
> [!thm] Phương trình xác suất chạm (First Step Analysis)  
> Vector xác suất chạm $h^A = (h_i^A : i \in E)$ là **nghiệm không âm nhỏ nhất** (*minimal non-negative solution*) của hệ:  
>  
> $$  
> \begin{cases}  
> h_i^A = 1, & i \in A, \\  
> h_i^A = \displaystyle\sum_{j \in E} p_{ij} h_j^A, & i \notin A.  
> \end{cases}  
> $$  
  
> [!prf]  
> Chứng minh gồm hai phần: kiểm tra $h^A$ là một nghiệm và chứng minh tính cực tiểu (nghiệm không âm nhỏ nhất).  
>  
> **Phần 1: $h^A$ thỏa mãn hệ phương trình**  
>  
> Trường hợp $i \in A$:  
> Nếu xích xuất phát từ $i \in A$, thì $X_0 = i \in A$, dẫn đến $H_A = 0 < \infty$ chắc chắn xảy ra:  
>  
> $$  
> h_i^A = \mathbb{P}_i(H_A < \infty) = 1  
> $$  
>  
> Trường hợp $i \notin A$:  
> Khi $X_0 = i \notin A$, thời điểm chạm sớm nhất vào $A$ phải thỏa $H_A \ge 1$. Do đó:  
>  
> $$  
> \{H_A < \infty\} = \{1 \le H_A < \infty\}  
> $$  
>  
> Phân tích theo trạng thái sau bước nhảy đầu tiên $X_1 = j \in E$ bằng công thức xác suất toàn phần:  
>  
> $$  
> h_i^A = \mathbb{P}_i(H_A < \infty) = \sum_{j \in E} \mathbb{P}_i(H_A < \infty,\, X_1 = j) = \sum_{j \in E} \mathbb{P}_i(H_A < \infty \mid X_1 = j) \, \mathbb{P}_i(X_1 = j)  
> $$  
>  
> Theo tính chất Markov tại thời điểm $n = 1$ và tính thuần nhất thời gian:  
>  
> $$  
> \mathbb{P}_i(H_A < \infty \mid X_1 = j) = \mathbb{P}_j(H_A < \infty) = h_j^A  
> $$  
>  
> Vì $\mathbb{P}_i(X_1 = j) = p_{ij}$, thay vào tổng ta được:  
>  
> $$  
> h_i^A = \sum_{j \in E} p_{ij} h_j^A, \quad \forall i \notin A  
> $$  
>  
> Như vậy, vector $h^A = (h_i^A : i \in E)$ thỏa mãn hệ phương trình đã cho. Hiển nhiên $h_i^A = \mathbb{P}_i(H_A < \infty) \ge 0$, nên $h^A$ là một nghiệm không âm.  
>  
> **Phần 2: $h^A$ là nghiệm không âm nhỏ nhất**  
>  
> Giả sử $x = (x_i : i \in E)$ là một nghiệm không âm bất kỳ của hệ, nghĩa là $x_i \ge 0$ với mọi $i \in E$ và thỏa mãn:  
>  
> $$  
> \begin{cases}  
> x_i = 1, & i \in A, \\  
> x_i = \displaystyle\sum_{j \in E} p_{ij} x_j, & i \notin A.  
> \end{cases}  
> $$  
>  
> Ta cần chứng minh $x_i \ge h_i^A$ với mọi $i \in E$.  
>  
> Đặt $H_A^{(n)} = \inf\{0 \le k \le n : X_k \in A\}$ và xác suất chạm trong tối đa $n$ bước là:  
>  
> $$  
> h_i^{A, (n)} = \mathbb{P}_i(H_A \le n)  
> $$  
>  
> Ta chứng minh bằng quy nạp theo $n$ rằng $x_i \ge \mathbb{P}_i(H_A \le n)$ với mọi $i \in E$:  
>  
> 1. **Với $n = 0$:**  
> Nếu $i \in A$: $\mathbb{P}_i(H_A \le 0) = \mathbb{P}_i(X_0 \in A) = 1 = x_i$.  
> Nếu $i \notin A$: $\mathbb{P}_i(H_A \le 0) = \mathbb{P}_i(X_0 \in A) = 0 \le x_i$ (do $x_i \ge 0$).  
> Vậy khẳng định đúng với $n = 0$.  
>  
> 2. **Giả sử khẳng định đúng đến bước $n$:** $x_j \ge \mathbb{P}_j(H_A \le n)$ với mọi $j \in E$.  
>  
> 3. **Xét bước $n + 1$:**  
> Nếu $i \in A$: $\mathbb{P}_i(H_A \le n + 1) = 1 = x_i$.  
> Nếu $i \notin A$: để xích chạm $A$ trong vòng $n + 1$ bước, nó phải nhảy đến một trạng thái $j$ ở bước 1 rồi từ $j$ chạm $A$ trong tối đa $n$ bước kế tiếp:  
>  
> $$  
> \mathbb{P}_i(H_A \le n + 1) = \sum_{j \in E} p_{ij} \, \mathbb{P}_j(H_A \le n)  
> $$  
>  
> Áp dụng giả thiết quy nạp $\mathbb{P}_j(H_A \le n) \le x_j$:  
>  
> $$  
> \mathbb{P}_i(H_A \le n + 1) \le \sum_{j \in E} p_{ij} x_j = x_i  
> $$  
>  
> Theo nguyên lý quy nạp toán học, ta có $x_i \ge \mathbb{P}_i(H_A \le n)$ với mọi $n \ge 0$ và mọi $i \in E$.  
>  
> Lấy giới hạn hai vế khi $n \to \infty$, theo tính liên tục của độ đo xác suất trên dãy biến cố tăng $\{H_A \le n\} \uparrow \{H_A < \infty\}$:  
>  
> $$  
> x_i \ge \lim_{n \to \infty} \mathbb{P}_i(H_A \le n) = \mathbb{P}_i(H_A < \infty) = h_i^A, \quad \forall i \in E  
> $$  
>  
> Do đó, $h^A$ là nghiệm không âm nhỏ nhất của hệ.  
  
> [!thm] Phương trình thời điểm chạm trung bình (Mean Hitting Time First Step Analysis)  
> Vector thời điểm chạm trung bình $k^A = (k_i^A : i \in E)$ với $k_i^A = \mathbb{E}_i(H_A)$ là nghiệm không âm nhỏ nhất của hệ:  
>  
> $$  
> \begin{cases}  
> k_i^A = 0, & i \in A, \\  
> k_i^A = 1 + \displaystyle\sum_{j \notin A} p_{ij} k_j^A, & i \notin A.  
> \end{cases}  
> $$  
  
> [!prf]  
> **Phần 1: $k^A$ thỏa mãn hệ phương trình**  
>  
> Trường hợp $i \in A$:  
> Nếu $X_0 = i \in A$, biến ngẫu nhiên thời điểm chạm nhận giá trị $H_A = 0$ hầu chắc chắn, do đó:  
>  
> $$  
> k_i^A = \mathbb{E}_i(H_A) = 0  
> $$  
>  
> Trường hợp $i \notin A$:  
> Vì $X_0 \notin A$, thời điểm chạm sớm nhất vào $A$ thỏa mãn $H_A \ge 1$. Do đó:  
>  
> $$  
> H_A = 1 + (H_A - 1)  
> $$  
>  
> Phân tích theo bước nhảy đầu tiên $X_1 = j \in E$:  
>  
> $$  
> k_i^A = \mathbb{E}_i(H_A) = 1 + \sum_{j \in E} p_{ij} \, \mathbb{E}[H_A - 1 \mid X_1 = j]  
> $$  
>  
> Theo tính chất Markov tại bước 1:  
> * Nếu $j \in A$, xích chạm $A$ ngay tại bước 1, nên thời gian còn lại là $H_A - 1 = 0$.  
> * Nếu $j \notin A$, thời gian còn lại từ bước 1 trở đi có cùng phân phối với $H_A$ khi xích xuất phát từ $j$, tức $\mathbb{E}[H_A - 1 \mid X_1 = j] = \mathbb{E}_j(H_A) = k_j^A$.  
>  
> Do đó, tổng triệt tiêu trên tập $A$ và chỉ còn lại trên $E \setminus A$:  
>  
> $$  
> k_i^A = 1 + \sum_{j \notin A} p_{ij} k_j^A, \quad \forall i \notin A  
> $$  
>  
> **Phần 2: $k^A$ là nghiệm không âm nhỏ nhất**  
>  
> Giả sử $y = (y_i : i \in E)$ là một nghiệm không âm bất kỳ của hệ ($y_i \ge 0, \forall i \in E$). Bằng quy nạp tương tự như phần xác suất chạm với biến cố cắt cụt $H_A \wedge n = \min(H_A, n)$, ta có $y_i \ge \mathbb{E}_i(H_A \wedge n)$ với mọi $n \ge 0$. Cho $n \to \infty$, theo định lý hội tụ đơn điệu ta được $y_i \ge \mathbb{E}_i(H_A) = k_i^A$. Do đó $k^A$ là nghiệm không âm nhỏ nhất.  
  
> [!def] Dạng chính tắc của Ma trận chuyển (Canonical Form)  
> Xét tập trạng thái đích $A \subset E$ và tập các trạng thái chưa chạm $E_0 = E \setminus A$. Ta hoán vị các hàng và cột của không gian trạng thái $E$ sao cho các trạng thái thuộc $E_0$ được xếp trước, các trạng thái thuộc $A$ được xếp sau ($E = E_0 \cup A$).  
>  
> Khi coi $A$ là tập các trạng thái hấp thụ ($p_{ii} = 1, \forall i \in A$), ma trận chuyển $P$ có dạng khối chính tắc:  
>  
> $$  
> P = \begin{pmatrix} Q & R \\ \mathbf{0} & I \end{pmatrix}  
> $$  
>  
> trong đó:  
> * $Q = (p_{ij})_{i, j \in E_0}$: Ma trận chuyển giữa các trạng thái trong $E_0$.  
> * $R = (p_{ij})_{i \in E_0, j \in A}$: Ma trận chuyển từ trạng thái thuộc $E_0$ sang trạng thái thuộc $A$.  
> * $I$: Ma trận đơn vị kích thước $|A| \times |A|$.  
> * $\mathbf{0}$: Ma trận không kích thước $|A| \times |E_0|$.  
  
> [!prp] Sự tồn tại và Biểu diễn của Ma trận cơ bản (Fundamental Matrix)  
> Cho xích Markov hữu hạn có tập trạng thái đích $A$ (gồm các trạng thái hấp thụ) và tập các trạng thái chưa chạm $E_0 = E \setminus A$. Giả sử từ mỗi $i \in E_0$, xích đến được $A$ với xác suất dương. (Khi đó mọi trạng thái trong $E_0$ đều là trạng thái thoáng qua.) Khi đó:  
>  
> 1. $\lim_{n \to \infty} Q^n = \mathbf{0}$ (ma trận không).  
> 2. Ma trận $I - Q$ khả nghịch và nghịch đảo của nó được biểu diễn bởi chuỗi hội tụ:  
>  
> $$  
> N = (I - Q)^{-1} = \sum_{n=0}^\infty Q^n = I + Q + Q^2 + \dots  
> $$  
>  
> Ma trận $N$ được gọi là **ma trận cơ bản** (*fundamental matrix*) của xích Markov.  
>  
> 3. Với mọi $i, j \in E_0$, phần tử $N_{ij}$ biểu diễn kỳ vọng số lần xích ghé thăm trạng thái $j$ trước khi bị hấp thụ vào $A$ khi xuất phát từ $i$ (hàm Green hạn chế trên $E_0$):  
>  
> $$  
> N_{ij} = \sum_{n=0}^\infty p_{ij}^{(n)} = G(i, j)  
> $$  
  
> [!prf]  
> **Chứng minh (1):** Vì từ mỗi trạng thái thuộc $E_0$ xích đều có thể dẫn tới $A$, với mỗi $i \in E_0$ tồn tại một số nguyên $m_i \ge 1$ sao cho $\mathbb{P}_i(X_{m_i} \in A) > 0$. Do tập $E_0$ hữu hạn, đặt $m = \max_{i \in E_0} m_i < \infty$ và:  
>  
> $$  
> \varepsilon = \min_{i \in E_0} \mathbb{P}_i(H_A \le m) > 0  
> $$  
>  
> Khi đó, xác suất xích vẫn còn nằm trong $E_0$ sau $m$ bước không vượt quá $1 - \varepsilon < 1$. Nhờ tính chất Markov và tính thuần nhất thời gian, sau $k$ khối thời gian độ dài $m$ (tức sau $km$ bước):  
>  
> $$  
> \sum_{j \in E_0} (Q^{km})_{ij} \le (1 - \varepsilon)^k  
> $$  
>  
> Cho $k \to \infty$, vì $0 \le 1 - \varepsilon < 1$ nên $(1 - \varepsilon)^k \to 0$, kéo theo mọi phần tử của ma trận không âm $Q^n$ đều tiến về 0:  
>  
> $$  
> \lim_{n \to \infty} Q^n = \mathbf{0}  
> $$  
>  
> **Chứng minh (2):** Xét tổng riêng cấp số nhân ma trận $S_n = \sum_{k=0}^{n-1} Q^k = I + Q + \dots + Q^{n-1}$. Ta có hằng đẳng thức:  
>  
> $$  
> (I - Q) S_n = S_n (I - Q) = I - Q^n  
> $$  
>  
> Lấy giới hạn hai vế khi $n \to \infty$, do $\lim_{n \to \infty} Q^n = \mathbf{0}$, ta thu được:  
>  
> $$  
> (I - Q) \left( \sum_{n=0}^\infty Q^n \right) = \left( \sum_{n=0}^\infty Q^n \right) (I - Q) = I  
> $$  
>  
> Theo định nghĩa ma trận nghịch đảo, $I - Q$ khả nghịch và $(I - Q)^{-1} = \sum_{n=0}^\infty Q^n = N$.  
>  
> **Chứng minh (3):** Đặt biến ngẫu nhiên số lần ghé thăm trạng thái $j \in E_0$ trước khi bị hấp thụ vào $A$ là $N_j = \sum_{n=0}^\infty \mathbb{1}_{\{X_n = j\}}$. Lấy kỳ vọng có điều kiện khi xuất phát từ $i \in E_0$:  
>  
> $$  
> \mathbb{E}_i(N_j) = \mathbb{E}_i \left[ \sum_{n=0}^\infty \mathbb{1}_{\{X_n = j\}} \right] = \sum_{n=0}^\infty \mathbb{P}_i(X_n = j) = \sum_{n=0}^\infty (Q^n)_{ij} = \left(\sum_{n=0}^\infty Q^n\right)_{ij} = N_{ij}  
> $$  
  
> [!prp] Dạng ma trận của Xác suất chạm và Thời điểm chạm trung bình  
> Xét vector xác suất chạm $h_{E_0}^A = (h_i^A)_{i \in E_0}$, vector thời điểm chạm trung bình $k_{E_0}^A = (k_i^A)_{i \in E_0}$, vector cột toàn số 1 trên $A$ là $\mathbf{1}_A$, và vector cột toàn số 1 trên $E_0$ là $\mathbf{1}_{E_0}$.  
>  
> Khi từ mỗi trạng thái trong $E_0$ xích đến được $A$ với xác suất dương, nghiệm duy nhất của hệ phương trình First Step Analysis được xác định tường minh qua ma trận cơ bản $N = (I - Q)^{-1}$:  
>  
> 1. **Dạng ma trận của Xác suất chạm:**  
>  
> $$  
> h_{E_0}^A = Q h_{E_0}^A + R \mathbf{1}_A \iff (I - Q) h_{E_0}^A = R \mathbf{1}_A \iff h_{E_0}^A = N R \mathbf{1}_A  
> $$  
>  
> 2. **Dạng ma trận của Thời điểm chạm trung bình:**  
>  
> $$  
> k_{E_0}^A = \mathbf{1}_{E_0} + Q k_{E_0}^A \iff (I - Q) k_{E_0}^A = \mathbf{1}_{E_0} \iff k_{E_0}^A = N \mathbf{1}_{E_0}  
> $$  
>  
> Cụ thể, thời điểm chạm trung bình từ trạng thái $i \in E_0$ bằng tổng các phần tử trên hàng thứ $i$ của ma trận cơ bản $N$:  
>  
> $$  
> k_i^A = \sum_{j \in E_0} N_{ij}, \quad \forall i \in E_0  
> $$  
  
> [!prf]  
> **1. Chứng minh dạng ma trận của Xác suất chạm:**  
>  
> Với mỗi $i \in E_0 = E \setminus A$, theo Định lý phương trình xác suất chạm:  
>  
> $$  
> h_i^A = \sum_{j \in E} p_{ij} h_j^A = \sum_{j \in E_0} p_{ij} h_j^A + \sum_{j \in A} p_{ij} h_j^A  
> $$  
>  
> Do điều kiện biên $h_j^A = 1$ với mọi $j \in A$, phương trình trở thành:  
>  
> $$  
> h_i^A = \sum_{j \in E_0} p_{ij} h_j^A + \sum_{j \in A} p_{ij} \cdot 1, \quad \forall i \in E_0  
> $$  
>  
> Gom tất cả các hàng $i \in E_0$ lại dưới dạng ma trận:  
> * Vector cột vế trái $(h_i^A)_{i \in E_0}$ chính là $h_{E_0}^A$.  
> * Hàng thứ $i$ của tổng $\sum_{j \in E_0} p_{ij} h_j^A$ là phần tử thứ $i$ của tích ma trận - vector $Q h_{E_0}^A$.  
> * Hàng thứ $i$ của tổng $\sum_{j \in A} p_{ij} \cdot 1$ là phần tử thứ $i$ của tích ma trận - vector $R \mathbf{1}_A$.  
>  
> Do đó, ta có phương trình ma trận:  
>  
> $$  
> h_{E_0}^A = Q h_{E_0}^A + R \mathbf{1}_A \iff (I - Q) h_{E_0}^A = R \mathbf{1}_A  
> $$  
>  
> Theo mệnh đề về sự tồn tại của ma trận cơ bản, ma trận $I - Q$ khả nghịch và có ma trận nghịch đảo duy nhất $N = (I - Q)^{-1}$. Nhân hai vế với $N$, ta thu được:  
>  
> $$  
> h_{E_0}^A = (I - Q)^{-1} R \mathbf{1}_A = N R \mathbf{1}_A  
> $$  
>  
> **2. Chứng minh dạng ma trận của Thời điểm chạm trung bình:**  
>  
> Với mỗi $i \in E_0 = E \setminus A$, theo Định lý phương trình thời điểm chạm trung bình:  
>  
> $$  
> k_i^A = 1 + \sum_{j \notin A} p_{ij} k_j^A = 1 + \sum_{j \in E_0} p_{ij} k_j^A, \quad \forall i \in E_0  
> $$  
>  
> Gom tất cả các hàng $i \in E_0$ lại dưới dạng ma trận:  
> * Vector cột vế trái $(k_i^A)_{i \in E_0}$ chính là $k_{E_0}^A$.  
> * Hằng số $1$ ở mỗi hàng tương ứng với vector cột $\mathbf{1}_{E_0}$.  
> * Hàng thứ $i$ của tổng $\sum_{j \in E_0} p_{ij} k_j^A$ là phần tử thứ $i$ của tích ma trận - vector $Q k_{E_0}^A$.  
>  
> Ta thu được phương trình ma trận:  
>  
> $$  
> k_{E_0}^A = \mathbf{1}_{E_0} + Q k_{E_0}^A \iff (I - Q) k_{E_0}^A = \mathbf{1}_{E_0}  
> $$  
>  
> Nhân hai vế với ma trận cơ bản $N = (I - Q)^{-1}$:  
>  
> $$  
> k_{E_0}^A = (I - Q)^{-1} \mathbf{1}_{E_0} = N \mathbf{1}_{E_0}  
> $$  
>  
> Khai triển phần tử thứ $i$ của vector tích $N \mathbf{1}_{E_0}$:  
>  
> $$  
> k_i^A = (N \mathbf{1}_{E_0})_i = \sum_{j \in E_0} N_{ij} \cdot 1 = \sum_{j \in E_0} N_{ij}, \quad \forall i \in E_0  
> $$  
  
# Thời điểm chạm đầu tiên và tính chất tái sinh  
  
> [!obs]  
> Trong phần tiếp theo, ta sẽ nghiên cứu một cách thứ hai để phân loại các trạng thái, phụ thuộc vào các kiểu hành vi của xích.  
>  
> Trong toàn bộ mục này, xét một xích Markov $(X_n)_{n \ge 0}$ nhận giá trị trong không gian trạng thái $E$ với ma trận chuyển $P$.  
>  
> Cho một trạng thái $i \in E$ sao cho $\mathbb{P}(X_0 = i) > 0$. Ta ký hiệu gọn $\mathbb{P}_i(\,\cdot\,)$ là xác suất có điều kiện $\mathbb{P}(\,\cdot \mid X_0 = i)$, tức là xác suất khi biết sự kiện $\{X_0 = i\}$ đã xảy ra.  
  
> [!def] (Thời điểm chạm)  
> Với xích Markov $(X_n)_{n \ge 0}$ trên không gian trạng thái $E$ và $i \in E$, định nghĩa:  
>  
> Thời điểm chạm (*hitting time*):  
> $$  
> H_i := \inf\{n \ge 0 : X_n = i\}  
> $$  
>  
> Thời điểm chạm đầu tiên (*first passage time*):  
> $$  
> T_i := \inf\{n \ge 1 : X_n = i\}  
> $$  
>  
> Tổng quát, với tập con $A \subseteq E$: $H_A := \inf\{n \ge 0 : X_n \in A\}$. (Quy ước $\inf \emptyset = +\infty$.)  
  
> [!rem] Phân biệt $H_i$ và $T_i$  
> Điểm khác nhau duy nhất nằm ở việc có tính bước $n = 0$ hay không:  
>  
> $H_i$ tính từ $n = 0$: nếu đang ở sẵn $i$ thì đã *chạm* ngay, $H_i = 0$.  
>  
> $T_i$ tính từ $n \ge 1$: buộc phải bước ít nhất một lần rồi mới xét việc *quay lại* $i$, nên $T_i \ge 1$. Khi xích khởi đầu tại chính $i$ ($X_0 = i$), $T_i$ còn được gọi là **thời điểm quay lại đầu tiên** (*first return time*) của $i$.  
  
> [!obs] (Thời điểm chạm đầu tiên $T_j$ là một biến ngẫu nhiên)  
> Thời điểm chạm đầu tiên $T_j = \inf\{n \ge 1 : X_n = j\}$ không phải là một tập hợp chỉ số cố định, mà là một biến ngẫu nhiên từ không gian mẫu $\Omega$ vào tập số tự nhiên mở rộng $\mathbb{N}^* \cup \{\infty\}$:  
>  
> $$  
> T_j: \Omega \to \mathbb{N}^* \cup \{\infty\}, \quad \omega \mapsto T_j(\omega) = \inf\{n \ge 1 : X_n(\omega) = j\}  
> $$  
>  
> Với mọi mốc nguyên $n \ge 1$, biến cố $\{T_j \le n\}$ được biểu diễn qua hợp hữu hạn các tập nghịch ảnh đo được của các biến ngẫu nhiên $X_k$:  
>  
> $$  
> \{T_j \le n\} \equiv T_j^{-1}(\{1, \dots, n\}) = \bigcup_{k=1}^n \{X_k = j\} = \bigcup_{k=1}^n X_k^{-1}(\{j\}) \in \mathcal{F}  
> $$  
>  
> Vậy $T_j$ là một ánh xạ đo được, tức là một **biến ngẫu nhiên**.  
  
> [!rem] Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm  
> Cho trạng thái $j \in E$ và thời điểm chạm đầu tiên $T_j = \inf\{n \ge 1 : X_n = j\} \in \mathbb{N}^* \cup \{\infty\}$. Với mỗi số nguyên $\ell \ge 1$, các biến cố đường đi (*path events*) liên quan đến $T_j$ được biểu diễn giải tích như sau:  
>  
> 1. **Biến cố chạm hữu hạn tại bước $\ell$:**  
> $$  
> \{T_j = \ell\} = \{X_1 \ne j, \, X_2 \ne j, \, \dots, \, X_{\ell-1} \ne j\} \cap \{X_\ell = j\} = H \cap \{X_\ell = j\},  
> $$  
> với $H = \{X_1 \ne j, \dots, X_{\ell-1} \ne j\} \in \mathcal{F}_{\ell-1}$ là biến cố quá khứ. Biến cố này xác định chắc chắn trạng thái hiện tại $X_\ell = j$.  
>  
> 2. **Biến cố chưa chạm trước bước $\ell$ (Biến cố đuôi, *tail event*):**  
> $$  
> \{T_j \ge \ell\} = \{T_j \le \ell - 1\}^c = \bigcap_{k=1}^{\ell-1} \{X_k \ne j\} \in \mathcal{F}_{\ell-1}.  
> $$  
> Đặc biệt: với $\ell = 1$, ta có $\{T_j \ge 1\} = \Omega$.  
>  
> 3. **Biến cố không bao giờ chạm (Chạm tại vô cùng):**  
> $$  
> \{T_j = \infty\} = \bigcap_{\ell=1}^\infty \{T_j \ge \ell\} = \bigcap_{k=1}^\infty \{X_k \ne j\}.  
> $$  
> Do đó, trên biến cố $\{T_j = \infty\}$, ta luôn có $\sum_{k=1}^\infty \mathbb{1}_{\{X_k = j\}} = 0$.  
>  
> 4. **Phân hoạch không gian mẫu $\Omega$:**  
> $$  
> \Omega = \{T_j = \infty\} \cup \{T_j < \infty\} = \{T_j = \infty\} \cup \left( \bigcup_{\ell=1}^\infty \{T_j = \ell\} \right),  
> $$  
> trong đó các tập hợp trên đôi một rời nhau.  
  
> [!def] Thời điểm dừng (Stopping time)  
> Một biến ngẫu nhiên $\tau : \Omega \to \mathbb{N} \cup \{\infty\}$ được gọi là **thời điểm dừng** (*stopping time*) đối với $(X_n)_{n \ge 0}$ nếu với mọi $n \ge 0$:  
>  
> $$  
> \{\tau = n\} \in \mathcal{F}_n = \sigma(X_0, \dots, X_n).  
> $$  
>  
> Nói cách khác, việc quyết định "$\tau = n$ hay không" chỉ dựa vào quỹ đạo của xích đến thời điểm $n$, không cần nhìn tương lai.  
>  
> $\sigma$-đại số các biến cố xảy ra trước thời điểm dừng $\tau$ (*$\sigma$-algebra of the $\tau$-past*) là:  
>  
> $$  
> \mathcal{F}_\tau = \{B \in \mathcal{F} : B \cap \{\tau = n\} \in \mathcal{F}_n, \ \forall n \ge 0\}.  
> $$  
  
> [!rem] Các thời điểm chạm là thời điểm dừng  
> Với mọi $A \subseteq E$ và $j \in E$, $H_A$ và $T_j$ đều là thời điểm dừng, vì:  
>  
> $$  
> \{H_A = n\} = \{X_0 \notin A, \dots, X_{n-1} \notin A, X_n \in A\} \in \mathcal{F}_n, \qquad \{T_j = \ell\} = H \cap \{X_\ell = j\} \in \mathcal{F}_\ell  
> $$  
>  
> (theo Mục 1 của Nhận xét Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm). Ngược lại, "thời điểm ghé thăm $j$ lần cuối" nói chung **không** là thời điểm dừng, vì để biết đó có phải lần cuối hay không ta phải nhìn vào tương lai.  
  
> [!thm] Tính chất Markov mạnh (Strong Markov property)  
> Cho $(X_n)_{n \ge 0}$ là xích Markov với ma trận chuyển $P$, $\tau$ là một thời điểm dừng và $i \in E$ sao cho $\mathbb{P}(\tau < \infty, X_\tau = i) > 0$. Khi đó, với mọi biến cố $B \in \mathcal{F}_\tau$ thỏa $\mathbb{P}(B, \tau < \infty, X_\tau = i) > 0$, mọi $n \ge 1$ và mọi $j_1, \dots, j_n \in E$:  
>  
> $$  
> \mathbb{P}\big(X_{\tau+1} = j_1, \dots, X_{\tau+n} = j_n \;\big|\; B, \, \tau < \infty, \, X_\tau = i\big) = p_{i j_1} p_{j_1 j_2} \cdots p_{j_{n-1} j_n}.  
> $$  
>  
> Nói cách khác, có điều kiện theo $\{\tau < \infty, X_\tau = i\}$, quá trình $(X_{\tau + n})_{n \ge 0}$ là xích Markov với phân phối ban đầu $\delta_i$ và ma trận chuyển $P$, và **độc lập** với $\mathcal{F}_\tau$ (quá khứ đến thời điểm $\tau$). Đây chính là **tính tái sinh** (*regeneration*) của xích tại thời điểm dừng.  
  
> [!prf]  
> Cố định $m \ge 0$. Vì $B \in \mathcal{F}_\tau$ nên $B \cap \{\tau = m\} \in \mathcal{F}_m$, do đó $B \cap \{\tau = m\} \cap \{X_m = i\}$ là một biến cố quá khứ tính đến thời điểm $m$ (với $X_m = i$ là trạng thái hiện tại). Áp dụng Tính chất Markov đối với Biến cố Quá khứ Tổng quát tại mốc $m$ (và công thức tích của xác suất chuyển cho quỹ đạo $j_1, \dots, j_n$):  
>  
> $$  
> \mathbb{P}\big(X_{m+1} = j_1, \dots, X_{m+n} = j_n, \, B, \, \tau = m, \, X_m = i\big) = \mathbb{P}\big(B, \, \tau = m, \, X_m = i\big) \, p_{i j_1} \cdots p_{j_{n-1} j_n}.  
> $$  
>  
> Lấy tổng theo $m \ge 0$ (các biến cố $\{\tau = m\}$ đôi một rời nhau và $\{\tau < \infty\} = \bigcup_m \{\tau = m\}$):  
>  
> $$  
> \mathbb{P}\big(X_{\tau+1} = j_1, \dots, X_{\tau+n} = j_n, \, B, \, \tau < \infty, \, X_\tau = i\big) = \mathbb{P}\big(B, \, \tau < \infty, \, X_\tau = i\big) \, p_{i j_1} \cdots p_{j_{n-1} j_n}.  
> $$  
>  
> Chia hai vế cho $\mathbb{P}(B, \tau < \infty, X_\tau = i) > 0$ ta được điều phải chứng minh. Vì vế phải không phụ thuộc vào $B$, quá trình tương lai độc lập với $\mathcal{F}_\tau$ (cho $B = \Omega$ ta thu được phân phối của chính quá trình tương lai).  
  
> [!def] Thời điểm quay lại, Hành trình và Tính tái sinh  
> Cho trạng thái $i \in E$ và xích khởi đầu tại $X_0 = i$. **Thời điểm quay lại thứ $k$** (*$k$-th return time*) được định nghĩa quy nạp:  
>  
> $$  
> T_i^{(0)} = 0, \qquad T_i^{(k+1)} = \inf\{m > T_i^{(k)} : X_m = i\}.  
> $$  
>  
> Nói riêng $T_i^{(1)} = T_i$ là thời điểm kết thúc hành trình đầu tiên. Mỗi $T_i^{(k)}$ là một thời điểm dừng (suy ra quy nạp từ $T_i$). **Hành trình thứ $k$ của $i$** (*$k$-th excursion from $i$*) là đoạn quỹ đạo từ thời điểm $T_i^{(k-1)}$ đến $T_i^{(k)}$:  
>  
> $$  
> \big(X_{T_i^{(k-1)}},\, X_{T_i^{(k-1)}+1},\, \dots,\, X_{T_i^{(k)}}\big), \quad \text{trên } \{T_i^{(k)} < \infty\}.  
> $$  
>  
> Ta nói xích **tái sinh** (*regenerates*) tại $i$ vì tại mỗi thời điểm hữu hạn $T_i^{(k)}$, theo Tính chất Markov mạnh, quá trình tương lai $(X_{T_i^{(k)}+n})_{n \ge 0}$ độc lập với quá khứ và có cùng phân phối với xích khởi đầu từ $i$.  
  
> [!rem]  
> Khi $i$ tái diễn, các hành trình kế tiếp là các biến ngẫu nhiên độc lập, cùng phân phối. Đây là lý do một đại lượng đo trên hành trình đầu tiên (như $N_j^{(T_i)}$) đại diện được cho mọi hành trình.  
  
> [!prp] Phân hoạch theo Thời điểm Chạm đầu tiên (First Passage Decomposition)  
> Cho xích Markov $(X_n)_{n \ge 0}$ và hai trạng thái $i, j \in E$. Gọi $T_j = \inf\{m \ge 1 : X_m = j\}$ là thời điểm chạm đầu tiên trạng thái $j$. Khi đó, với mọi $n \ge 1$, xác suất chuyển sau $n$ bước thỏa mãn:  
>  
> $$p_{ij}^{(n)} = \sum_{\ell=1}^n \mathbb{P}_i(T_j = \ell) p_{jj}^{(n-\ell)}$$  
  
> [!prf]  
> Với $n \ge 1$, biến cố $\{X_n = j\}$ đòi hỏi xích phải chạm $j$ lần đầu tiên tại một mốc thời gian $\ell$ nào đó thỏa mãn $1 \le \ell \le n$.  
>  
> Do các biến cố $\{T_j = \ell\}$ đôi một xung khắc, áp dụng công thức xác suất toàn phần:  
>  
> $$p_{ij}^{(n)} = \mathbb{P}_i(X_n = j) = \sum_{\ell=1}^n \mathbb{P}_i(X_n = j, \, T_j = \ell)$$  
>  
> Nhận xét rằng $\{T_j = \ell\} = \{X_1 \ne j, \dots, X_{\ell-1} \ne j\} \cap \{X_\ell = j\} = H \cap \{X_\ell = j\}$ với $H \in \mathcal{F}_{\ell-1}$. Áp dụng tính chất Markov tại mốc thời gian hiện tại $\ell$:  
>  
> $$\mathbb{P}_i(X_n = j \mid T_j = \ell) = \mathbb{P}_i(X_n = j \mid X_\ell = j, \, H) = \mathbb{P}(X_n = j \mid X_\ell = j) = p_{jj}^{(n-\ell)}$$  
>  
> Theo công thức nhân xác suất:  
>  
> $$\mathbb{P}_i(X_n = j, \, T_j = \ell) = \mathbb{P}_i(T_j = \ell) \, \mathbb{P}_i(X_n = j \mid T_j = \ell) = \mathbb{P}_i(T_j = \ell) p_{jj}^{(n-\ell)}$$  
>  
> Thay lại vào tổng xác suất toàn phần, ta thu được điều phải chứng minh:  
>  
> $$p_{ij}^{(n)} = \sum_{\ell=1}^n \mathbb{P}_i(T_j = \ell) p_{jj}^{(n-\ell)}$$  

# Thời điểm thoát và thời gian lưu lại

> [!def] (Thời điểm thoát đầu tiên và thời gian lưu lại trạng thái)
> Cho xích Markov $(X_n)_{n \ge 0}$ trên không gian trạng thái $E$ với ma trận chuyển $P = (p_{ij})_{i, j \in E}$. Với mỗi trạng thái $i \in E$, **thời điểm thoát đầu tiên** (*first exit time*) khỏi $i$ được định nghĩa bởi:
> 
> $$
> \tau_i := \inf\{n \ge 1 : X_n \ne i\} = H_{E \setminus \{i\}}
> $$
> 
> (quy ước $\inf \emptyset = +\infty$). Khi xích khởi đầu tại $X_0 = i$, $\tau_i$ đo đúng số bước liên tiếp xích lưu lại trạng thái $i$ trước khi chuyển sang một trạng thái khác $i$, nên còn được gọi là **thời gian lưu lại trạng thái** (*sojourn time* hay *holding time*) tại $i$.

> [!rem] (Đối chiếu giữa thời điểm thoát $\tau_i$, thời điểm quay lại $T_i$ và thời điểm dừng)
> 1. **Là thời điểm dừng:** Vì $\tau_i = H_{E \setminus \{i\}}$ là thời điểm chạm vào tập $A = E \setminus \{i\}$, theo Nhận xét **Các thời điểm chạm là thời điểm dừng**, $\tau_i$ luôn là một **thời điểm dừng** đối với filtration tự nhiên $(\mathcal{F}_n)_{n \ge 0}$, với biểu diễn biến cố:
> 
> $$
> \{\tau_i = n\} = \{X_1 = i, \dots, X_{n-1} = i, X_n \ne i\} \in \mathcal{F}_n, \qquad \{\tau_i > n\} = \{X_1 = i, \dots, X_n = i\} \in \mathcal{F}_n.
> $$
> 
> 2. **Quan hệ đối ngẫu với thời điểm quay lại đầu tiên $T_i$:** Khi $X_0 = i$, $\tau_i$ và $T_i = \inf\{n \ge 1 : X_n = i\}$ loại trừ lẫn nhau tại bước $n = 1$:
>    * Nếu $X_1 = i$: xích quay lại $i$ ngay ở bước đầu tiên ($T_i = 1$) và chưa thoát khỏi $i$ ($\tau_i \ge 2$).
>    * Nếu $X_1 \ne i$: xích thoát khỏi $i$ ngay ở bước đầu tiên ($\tau_i = 1$) và cần ít nhất $2$ bước để quay lại ($T_i \ge 2$).
>    
>    Do đó, trên $\{X_0 = i\}$, ta luôn có đồng nhất thức $\min(\tau_i, T_i) = 1$ và phân hoạch $\{T_i = 1\} \sqcup \{\tau_i = 1\} = \Omega$.

> [!prp] (Phân phối Hình học và tính không nhớ của thời gian lưu lại trạng thái)
> Xét xích Markov $(X_n)_{n \ge 0}$ khởi đầu tại $X_0 = i \in E$.
> 
> 1. **Trạng thái hấp thụ ($p_{ii} = 1$):** $\mathbb{P}_i(\tau_i = \infty) = 1$.
> 2. **Trạng thái không hấp thụ ($p_{ii} < 1$):** Đặt $q_i := 1 - p_{ii} = \sum_{j \ne i} p_{ij} \in (0, 1]$ là xác suất thoát một bước khỏi $i$. Khi đó:
>    * Thời gian lưu $\tau_i$ hữu hạn hầu chắc chắn và tuân theo **phân phối Hình học** tham số $q_i = 1 - p_{ii}$, ký hiệu $\tau_i \sim \text{Geom}(1 - p_{ii})$:
> 
> $$
> \mathbb{P}_i(\tau_i = n) = p_{ii}^{n-1}(1 - p_{ii}), \qquad \mathbb{P}_i(\tau_i > n) = p_{ii}^n, \qquad \forall n \ge 1.
> $$
> 
>    * Kỳ vọng và phương sai của thời gian lưu lại trạng thái $i$ là:
> 
> $$
> \mathbb{E}_i[\tau_i] = \frac{1}{1 - p_{ii}}, \qquad \text{Var}_i(\tau_i) = \frac{p_{ii}}{(1 - p_{ii})^2}.
> $$
> 
>    * **Tính không nhớ rời rạc:** Với mọi $m, n \in \mathbb{N}$ thỏa $p_{ii}^m > 0$:
> 
> $$
> \mathbb{P}_i(\tau_i > m + n \mid \tau_i > m) = \mathbb{P}_i(\tau_i > n).
> $$

> [!prf]
> **1. Trường hợp $p_{ii} = 1$:** Theo Nhận xét **Trạng thái hấp thụ**, $p_{ii}^{(n)} = 1$ với mọi $n \ge 1$, nên $\mathbb{P}_i(\tau_i > n) = \mathbb{P}_i(X_1 = i, \dots, X_n = i) = p_{ii}^n = 1$ với mọi $n \ge 1$. Lấy giới hạn khi $n \to \infty$ trên dãy biến cố giảm $\{\tau_i > n\} \downarrow \{\tau_i = \infty\}$ cho $\mathbb{P}_i(\tau_i = \infty) = 1$.
> 
> **2. Trường hợp $p_{ii} < 1$:** Với mỗi số nguyên $n \ge 1$, biến cố $\{\tau_i > n\} = \{X_1 = i, \dots, X_n = i\}$ xảy ra khi xích giữ nguyên trạng thái $i$ trong $n$ bước liên tiếp. Áp dụng tính chất Markov thuần nhất nhiều bước:
> 
> $$
> \mathbb{P}_i(\tau_i > n) = \underbrace{p_{ii} \cdot p_{ii} \cdots p_{ii}}_{n \text{ lần}} = p_{ii}^n, \qquad \forall n \ge 0.
> $$
> 
> Vì $\{\tau_i = n\} = \{\tau_i > n - 1\} \setminus \{\tau_i > n\}$ với mọi $n \ge 1$, lấy xác suất $\mathbb{P}_i$ thu được:
> 
> $$
> \mathbb{P}_i(\tau_i = n) = p_{ii}^{n-1} - p_{ii}^n = p_{ii}^{n-1}(1 - p_{ii}), \qquad \forall n \ge 1,
> $$
> 
> chính là hàm khối xác suất của phân phối $\text{Geom}(1 - p_{ii})$ trên $\mathbb{N}^*$ (với $\mathbb{P}_i(\tau_i < \infty) = \sum_{n=1}^\infty p_{ii}^{n-1}(1 - p_{ii}) = 1$ do $0 \le p_{ii} < 1$). Công thức kỳ vọng $\mathbb{E}_i[\tau_i] = \sum_{n=0}^\infty \mathbb{P}_i(\tau_i > n) = \sum_{n=0}^\infty p_{ii}^n = \frac{1}{1 - p_{ii}}$ và phương sai $\text{Var}_i(\tau_i) = \frac{p_{ii}}{(1 - p_{ii})^2}$ suy ra trực tiếp từ các đặc trưng của phân phối Hình học. Cuối cùng, với mọi $m, n \in \mathbb{N}$:
> 
> $$
> \mathbb{P}_i(\tau_i > m + n \mid \tau_i > m) = \frac{\mathbb{P}_i(\tau_i > m + n)}{\mathbb{P}_i(\tau_i > m)} = \frac{p_{ii}^{m+n}}{p_{ii}^m} = p_{ii}^n = \mathbb{P}_i(\tau_i > n).
> $$

> [!prp] (Phân phối chuyển có điều kiện khi thoát và tính độc lập với thời gian lưu)
> Cho xích Markov $(X_n)_{n \ge 0}$ khởi đầu tại trạng thái không hấp thụ $i \in E$ ($p_{ii} < 1$). Xét trạng thái đầu tiên $X_{\tau_i} \in E \setminus \{i\}$ mà xích nhảy tới ngay tại thời điểm thoát $\tau_i$. Khi đó:
> 
> 1. Phân phối của trạng thái đích $X_{\tau_i}$ trùng với xác suất chuyển một bước có điều kiện khi biết xích rời khỏi $i$:
> 
> $$
> \tilde{p}_{ij} := \mathbb{P}_i(X_{\tau_i} = j) = \mathbb{P}(X_{n+1} = j \mid X_n = i,\, X_{n+1} \ne i) = \frac{p_{ij}}{1 - p_{ii}}, \qquad \forall j \ne i,
> $$
> 
> và $\tilde{p}_{ii} = 0$, thỏa mãn $\sum_{j \ne i} \tilde{p}_{ij} = 1$.
> 
> 2. Hai biến ngẫu nhiên $\tau_i$ (thời gian lưu tại $i$) và $X_{\tau_i}$ (trạng thái đích khi rời khỏi $i$) **độc lập** với nhau dưới $\mathbb{P}_i$:
> 
> $$
> \mathbb{P}_i(\tau_i = n, X_{\tau_i} = j) = \mathbb{P}_i(\tau_i = n)\,\mathbb{P}_i(X_{\tau_i} = j) = p_{ii}^{n-1} p_{ij}, \qquad \forall n \ge 1,\ \forall j \ne i.
> $$

> [!prf]
> Cố định $n \ge 1$ và $j \ne i$. Biến cố $\{\tau_i = n, X_{\tau_i} = j\}$ xảy ra khi và chỉ khi quỹ đạo của xích trong $n$ bước đầu là $X_1 = i, \dots, X_{n-1} = i, X_n = j$. Áp dụng tính chất Markov thuần nhất:
> 
> $$
> \mathbb{P}_i(\tau_i = n, X_{\tau_i} = j) = \mathbb{P}_i(X_1 = i, \dots, X_{n-1} = i, X_n = j) = p_{ii}^{n-1} p_{ij}.
> $$
> 
> Lấy tổng hai vế theo mọi $n \ge 1$ (sử dụng tính cộng tính đếm được trên phân hoạch $\{\tau_i < \infty\} = \bigsqcup_{n=1}^\infty \{\tau_i = n\}$ và $\mathbb{P}_i(\tau_i < \infty) = 1$):
> 
> $$
> \mathbb{P}_i(X_{\tau_i} = j) = \sum_{n=1}^\infty \mathbb{P}_i(\tau_i = n, X_{\tau_i} = j) = \sum_{n=1}^\infty p_{ii}^{n-1} p_{ij} = p_{ij} \sum_{n=1}^\infty p_{ii}^{n-1} = \frac{p_{ij}}{1 - p_{ii}}.
> $$
> 
> Mặt khác, với mọi $m \ge 0$ sao cho $\mathbb{P}(X_m = i) > 0$, theo định nghĩa xác suất có điều kiện và tính thuần nhất:
> 
> $$
> \mathbb{P}(X_{m+1} = j \mid X_m = i,\, X_{m+1} \ne i) = \frac{\mathbb{P}(X_{m+1} = j \mid X_m = i)}{\mathbb{P}(X_{m+1} \ne i \mid X_m = i)} = \frac{p_{ij}}{1 - p_{ii}} = \tilde{p}_{ij}.
> $$
> 
> Thay $p_{ij} = (1 - p_{ii})\tilde{p}_{ij}$ vào đẳng thức xác suất đồng thời ở trên, kết hợp với $\mathbb{P}_i(\tau_i = n) = p_{ii}^{n-1}(1 - p_{ii})$ từ Mệnh đề **Phân phối Hình học và tính không nhớ của thời gian lưu lại trạng thái**, ta được:
> 
> $$
> \mathbb{P}_i(\tau_i = n, X_{\tau_i} = j) = \big(p_{ii}^{n-1}(1 - p_{ii})\big)\tilde{p}_{ij} = \mathbb{P}_i(\tau_i = n)\,\mathbb{P}_i(X_{\tau_i} = j), \qquad \forall n \ge 1,\ \forall j \ne i,
> $$
> 
> chứng tỏ $\tau_i$ và $X_{\tau_i}$ độc lập dưới $\mathbb{P}_i$.

# Hàm Green và phân loại trạng thái  
  
> [!def] (Trạng thái tái diễn và thoáng qua)  
> Một trạng thái $i \in E$ được gọi là **tái diễn** (*recurrent*) nếu  
>  
> $$  
> \mathbb{P}_i(T_i < +\infty) = 1  
> $$  
>  
> Trạng thái $i \in E$ được gọi là **thoáng qua** (*transient*) nếu không thoả điều kiện trên, tức là khi  
>  
> $$  
> \mathbb{P}_i(T_i < +\infty) < 1 \quad (\text{tương đương } \mathbb{P}_i(T_i = +\infty) > 0)  
> $$  
>  
> Nghĩa là:  
> $i$ là tái diễn nếu *chắc chắn* sẽ quay lại;  
> $i$ là thoáng qua nếu có xác suất dương *không bao giờ* quay lại, tức là rời khỏi $i$ vĩnh viễn.  
  
> [!def] (Số lần ghé thăm và Hàm Green)  
> **Số lần ghé thăm** (*number of visits*) *trạng thái $i$* là biến ngẫu nhiên $N_i$ được định nghĩa bởi  
>  
> $$  
> N_i = \sum_{n=0}^\infty \mathbb{1}_{\{X_n = i\}}  
> $$  
>  
> Đại lượng $G(i, j) := \mathbb{E}_i[N_j] = \mathbb{E}[N_j \mid X_0 = i]$ là kỳ vọng số lần ghé thăm trạng thái $j$ khi xuất phát từ trạng thái $i$. $G$ được gọi là **hàm Green** (*Green's function*).  
  
> [!rem] Biểu diễn Biến cố của Biến ngẫu nhiên Số lần ghé thăm $N_i$  
> Số lần ghé thăm $N_i = \sum_{n=0}^\infty \mathbb{1}_{\{X_n = i\}}$ là một biến ngẫu nhiên nhận giá trị trong $\mathbb{N} \cup \{\infty\}$. Khi xích xuất phát từ $i$ ($X_0 = i$), các biến cố của $N_i$ liên hệ trực tiếp với dãy thời điểm quay lại $T_i^{(k)}$ (xem định nghĩa Thời điểm quay lại, Hành trình và Tính tái sinh):  
>  
> 1. **Biến cố ghé thăm ít nhất $n$ lần:**  
> $$  
> \{N_i \ge n\} = \{T_i^{(n-1)} < \infty\}, \quad \forall n \ge 1.  
> $$  
> Dãy $\{N_i \ge n\}_{n \ge 1}$ là dãy giảm theo quan hệ bao hàm tập hợp.  
>  
> 2. **Biến cố ghé thăm vô hạn lần:**  
> $$  
> \{N_i = \infty\} = \bigcap_{n=1}^\infty \{N_i \ge n\} = \bigcap_{n=1}^\infty \{T_i^{(n)} < \infty\}.  
> $$  
>  
> 3. **Biến cố ghé thăm đúng $n$ lần (hoàn thành $n-1$ hành trình rồi thoát ly):**  
> $$  
> \{N_i = n\} = \{T_i^{(n-1)} < \infty\} \cap \{T_i^{(n)} = \infty\}.  
> $$  
  
> [!prp] Tính chất Tái sinh của Số lần Ghé thăm (Regeneration at First Hitting Time)  
> Cho xích Markov $(X_n)_{n \ge 0}$ và hai trạng thái $i, j \in E$. Gọi $T_j = \inf\{m \ge 1 : X_m = j\}$ và $N_j = \sum_{k=0}^\infty \mathbb{1}_{\{X_k = j\}}$ là tổng số lần ghé thăm trạng thái $j$.  
>  
> Khi đó, với mọi $n \ge 0$, xác suất để số lần ghé thăm trạng thái $j$ sau thời điểm chạm đầu tiên đạt ít nhất $n+1$ lần thỏa mãn:  
>  
> $$\mathbb{P}_i\left( \sum_{m=T_j}^\infty \mathbb{1}_{\{X_m = j\}} \ge n+1, \, T_j < \infty \right) = \mathbb{P}_i(T_j < \infty) \, \mathbb{P}_j(N_j \ge n+1)$$  
  
> [!prf]  
> Phân hoạch biến cố theo các giá trị rời nhau của thời điểm chạm $T_j = \ell \in \mathbb{N}^*$:  
>  
> $$\mathbb{P}_i\left( \sum_{m=T_j}^\infty \mathbb{1}_{\{X_m = j\}} \ge n+1, \, T_j < \infty \right) = \sum_{\ell=1}^\infty \mathbb{P}_i\left( \sum_{m=\ell}^\infty \mathbb{1}_{\{X_m = j\}} \ge n+1, \, T_j = \ell \right)$$  
>  
> Đặt $k = m - \ell \ge 0$. Biến cố $\{T_j = \ell\}$ hoàn toàn được xác định bởi quỹ đạo đến bước $\ell$ với $X_\ell = j$. Theo Tính chất Markov mạnh (tính tái sinh) tại thời điểm dừng $T_j$, trên biến cố $\{T_j = \ell\}$ xích trong tương lai $(X_{\ell+k})_{k \ge 0}$ độc lập với quá khứ và có cùng phân phối với xích khởi đầu từ $j$:  
>  
> $$\mathbb{P}_i\left( \sum_{k=0}^\infty \mathbb{1}_{\{X_{\ell+k} = j\}} \ge n+1 \;\middle|\; T_j = \ell \right) = \mathbb{P}_j\left( \sum_{k=0}^\infty \mathbb{1}_{\{X_k = j\}} \ge n+1 \right) = \mathbb{P}_j(N_j \ge n+1)$$  
>  
> Áp dụng công thức nhân xác suất và đưa đại lượng không phụ thuộc vào $\ell$ ra ngoài dấu tổng:  
>  
> $$\begin{aligned}  
> \sum_{\ell=1}^\infty \mathbb{P}_i\left( \sum_{m=\ell}^\infty \mathbb{1}_{\{X_m = j\}} \ge n+1, \, T_j = \ell \right)  
> &= \sum_{\ell=1}^\infty \mathbb{P}_i(T_j = \ell) \, \mathbb{P}_j(N_j \ge n+1) \\  
> &= \mathbb{P}_j(N_j \ge n+1) \sum_{\ell=1}^\infty \mathbb{P}_i(T_j = \ell) \\  
> &= \mathbb{P}_i(T_j < \infty) \, \mathbb{P}_j(N_j \ge n+1)  
> \end{aligned}$$  
  
> [!lem] (Biểu diễn hàm Green qua xác suất chuyển)  
> Với mọi $(i, j) \in E^2$,  
>  
> $$  
> G(i, j) = \sum_{n=0}^\infty p_{ij}^{(n)}  
> $$  
  
> [!prf]  
> Theo định nghĩa của biến ngẫu nhiên $N_j$ và toán tử kỳ vọng có điều kiện $\mathbb{E}_i$:  
>  
> $$  
> G(i, j) = \mathbb{E}_i[N_j] = \mathbb{E}_i\left[ \sum_{n=0}^\infty \mathbb{1}_{\{X_n = j\}} \right]  
> $$  
>  
> Vì các số hạng $\mathbb{1}_{\{X_n = j\}} \ge 0$, áp dụng định lý hội tụ đơn điệu (Monotone Convergence Theorem) hoặc tính chất tuyến tính của kỳ vọng cho chuỗi không âm, ta có thể hoán đổi kỳ vọng và tổng vô hạn:  
>  
> $$  
> G(i, j) = \sum_{n=0}^\infty \mathbb{E}_i\left[ \mathbb{1}_{\{X_n = j\}} \right]  
> $$  
>  
> Mặt khác, kỳ vọng của hàm chỉ thị chính là xác suất của biến cố tương ứng:  
>  
> $$  
> \mathbb{E}_i\left[ \mathbb{1}_{\{X_n = j\}} \right] = \mathbb{P}_i(X_n = j) = \mathbb{P}(X_n = j \mid X_0 = i) = p_{ij}^{(n)}  
> $$  
>  
> Thay vào đẳng thức trên, ta thu được:  
>  
> $$  
> G(i, j) = \sum_{n=0}^\infty p_{ij}^{(n)}  
> $$  

> [!rem] (Ma trận Green và liên hệ với ma trận cơ bản trong bài toán hấp thụ)
> Khi xếp các giá trị của hàm Green thành mảng hai chiều $G = \big(G(i, j)\big)_{i, j \in E}$, theo bổ đề **Biểu diễn chuỗi của hàm Green qua xác suất chuyển**, ta thu được **ma trận Green** (*Green's matrix* hay *potential matrix*) biểu diễn dưới dạng chuỗi lũy thừa của ma trận chuyển $P$:
> 
> $$
> G = \sum_{n=0}^\infty P^n = I + P + P^2 + \dots,
> $$
> 
> trong đó các phần tử $G(i, i)$ nằm trên **đường chéo chính** biểu diễn kỳ vọng số lần quay lại chính trạng thái xuất phát $i$.
> 
> **Liên hệ với ma trận cơ bản $N$ trong bài toán hấp thụ:** Xét phân hoạch không gian trạng thái $E = E_0 \cup A$ với $A$ là tập các trạng thái hấp thụ ($p_{aa} = 1, \forall a \in A$) và ma trận chuyển dạng khối chính tắc $P = \begin{pmatrix} Q & R \\ \mathbf{0} & I \end{pmatrix}$ (xem **Dạng chính tắc của Ma trận chuyển (Canonical Form)**). Bằng quy nạp theo $n \ge 1$, lũy thừa bậc $n$ của $P$ có dạng:
> 
> $$
> P^n = \begin{pmatrix} Q^n & (I + Q + \dots + Q^{n-1})R \\ \mathbf{0} & I \end{pmatrix}.
> $$
> 
> Do đó, khối ma trận con của ma trận Green $G = \sum_{n=0}^\infty P^n$ thu hẹp trên tập các trạng thái thoáng qua $E_0 \times E_0$ chính là **ma trận cơ bản** (*fundamental matrix*) đã xây dựng ở mệnh đề **Sự tồn tại và Biểu diễn của Ma trận cơ bản (Fundamental Matrix)**:
> 
> $$
> G|_{E_0 \times E_0} = \sum_{n=0}^\infty Q^n = (I - Q)^{-1} = N.
> $$
> 
> Trong khi đó, đối với các trạng thái tái diễn (nói riêng là các trạng thái hấp thụ $a \in A$), chuỗi lũy thừa phân kỳ nên $G(a, a) = \infty$. Như vậy, ma trận cơ bản $N$ thực chất là **phần hữu hạn của ma trận Green** thu hẹp trên tập trạng thái thoáng qua $E_0$.
  
> [!lem] (Hệ thức truy hồi phân phối số lần ghé thăm và hàm Green)  
> Với mọi $(i, j) \in E^2$:  
>  
> 1. Với mọi $n \in \mathbb{N}^*$,  
> $$  
> \mathbb{P}_i(N_j \ge n + 1) = \mathbb{P}_i(T_j < \infty) \, \mathbb{P}_j(N_j \ge n).  
> $$  
> Đẳng thức này cũng đúng cho $n = 0$ nếu $i \ne j$.  
>  
> 2. Đối với hàm Green,  
> $$  
> G(i, j) = \delta_{\{i=j\}} + \mathbb{P}_i(T_j < \infty) \, G(j, j),  
> $$  
> trong đó $G(i, j) = \mathbb{E}_i[N_j]$ và $\delta_{\{i=j\}} = 1$ nếu $i = j$ (ngược lại bằng $0$).  
  
> [!prf]  
> **1. Chứng minh hệ thức truy hồi phân phối qua Biểu diễn Tập hợp:**  
> Xét $n \ge 1$. Từ định nghĩa số lần ghé thăm $N_j = \mathbb{1}_{\{X_0 = j\}} + \sum_{k=1}^\infty \mathbb{1}_{\{X_k = j\}}$ và biểu diễn tập hợp tại Mục 3 của Nhận xét Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm:  
> $$  
> \{T_j = \infty\} = \bigcap_{k=1}^\infty \{X_k \ne j\} \implies \sum_{k=1}^\infty \mathbb{1}_{\{X_k = j\}} = 0 \text{ trên } \{T_j = \infty\}.  
> $$  
> Do đó trên $\{T_j = \infty\}$, ta có $N_j = \mathbb{1}_{\{X_0 = j\}} \le 1$. Vì $n \ge 1 \implies n + 1 \ge 2$, biến cố $\{N_j \ge n + 1\} \cap \{T_j = \infty\} = \emptyset$.  
>  
> Áp dụng phân hoạch không gian mẫu $\Omega = \{T_j = \infty\} \cup \bigcup_{\ell=1}^\infty \{T_j = \ell\}$:  
> $$  
> \mathbb{P}_i(N_j \ge n + 1) = \sum_{\ell=1}^\infty \mathbb{P}_i(N_j \ge n + 1, \, T_j = \ell).  
> $$  
> Trên biến cố $\{T_j = \ell\} = H \cap \{X_\ell = j\}$, xích đạt tới $j$ lần đầu tiên tại mốc $\ell$. Khi đó:  
> $$  
> N_j \ge n + 1 \iff \sum_{m=\ell}^\infty \mathbb{1}_{\{X_m = j\}} \ge n + 1.  
> $$  
> Áp dụng Mệnh đề **Tính chất Tái sinh của Số lần Ghé thăm**:  
> $$  
> \mathbb{P}_i\left( \sum_{m=\ell}^\infty \mathbb{1}_{\{X_m = j\}} \ge n + 1 \;\middle|\; T_j = \ell \right) = \mathbb{P}_j(N_j \ge n + 1) = \mathbb{P}_j(N_j \ge n).  
> $$  
> Đưa thừa số không phụ thuộc $\ell$ này ra ngoài dấu tổng:  
> $$  
> \mathbb{P}_i(N_j \ge n + 1) = \mathbb{P}_j(N_j \ge n) \sum_{\ell=1}^\infty \mathbb{P}_i(T_j = \ell) = \mathbb{P}_i(T_j < \infty) \, \mathbb{P}_j(N_j \ge n).  
> $$  
> Khi $i \ne j$, với $n = 0$: Biến cố $\{N_j \ge 1\}$ tương đương với việc xích chạm $j$ ít nhất một lần ở thời điểm nào đó, tức là $\{T_j < \infty\}$. Do $\mathbb{P}_j(N_j \ge 0) = 1$, đẳng thức vẫn đúng.  
>  
> **2. Chứng minh hệ thức đối với hàm Green:**  
> Tách số hạng đầu tiên ứng với $n = 0$ trong chuỗi hàm Green:  
> $$  
> G(i, j) = \sum_{n=0}^\infty p_{ij}^{(n)} = p_{ij}^{(0)} + \sum_{n=1}^\infty p_{ij}^{(n)} = \delta_{\{i=j\}} + \sum_{n=1}^\infty p_{ij}^{(n)}.  
> $$  
> Thay thế biểu thức từ Mệnh đề **Phân hoạch theo Thời điểm Chạm đầu tiên** $p_{ij}^{(n)} = \sum_{\ell=1}^n \mathbb{P}_i(T_j = \ell) p_{jj}^{(n-\ell)}$:  
> $$  
> \sum_{n=1}^\infty p_{ij}^{(n)} = \sum_{n=1}^\infty \sum_{\ell=1}^n \mathbb{P}_i(T_j = \ell) p_{jj}^{(n-\ell)}.  
> $$  
> Do các số hạng đều không âm, áp dụng định lý Fubini-Tonelli đổi thứ tự lấy tổng ($1 \le \ell \le n < \infty \iff 1 \le \ell < \infty, \, \ell \le n < \infty$):  
> $$  
> \sum_{n=1}^\infty p_{ij}^{(n)} = \sum_{\ell=1}^\infty \mathbb{P}_i(T_j = \ell) \left( \sum_{n=\ell}^\infty p_{jj}^{(n-\ell)} \right).  
> $$  
> Đổi biến thời gian tịnh tiến $m = n - \ell \ge 0$, tổng trong ngoặc chính là hàm Green $G(j, j) = \sum_{m=0}^\infty p_{jj}^{(m)}$:  
> $$  
> \sum_{n=1}^\infty p_{ij}^{(n)} = \sum_{\ell=1}^\infty \mathbb{P}_i(T_j = \ell) \cdot G(j, j) = \left( \sum_{\ell=1}^\infty \mathbb{P}_i(T_j = \ell) \right) G(j, j) = \mathbb{P}_i(T_j < \infty) \, G(j, j).  
> $$  
> Thay kết quả vào biểu thức ban đầu, ta thu được:  
> $$  
> G(i, j) = \delta_{\{i=j\}} + \mathbb{P}_i(T_j < \infty) \, G(j, j).  
> $$  
  
> [!thm] (Đặc trưng hóa các điều kiện tái diễn và thoáng qua)
> Các điều kiện sau là tương đương cho trạng thái $i \in E$ (khi bắt đầu từ $i$ với xác suất $\mathbb{P}_i$):
> 
> 1. Trạng thái $i$ là **tái diễn** (*recurrent*), tức là $\mathbb{P}_i(T_i < \infty) = 1$.
> 2. $\mathbb{P}_i(N_i = \infty) = 1$.
> 3. $G(i, i) = \infty$.
> 
> Tương tự, các điều kiện sau là tương đương cho trạng thái $i \in E$:
> 
> 1. Trạng thái $i$ là **thoáng qua** (*transient*), tức là $\mathbb{P}_i(T_i < \infty) < 1$.
> 2. $\mathbb{P}_i(N_i = \infty) = 0$.
> 3. $G(i, i) < \infty$.
> 
> Trong trường hợp trạng thái $i$ thoáng qua, xác suất xích rời khỏi $i$ vĩnh viễn $p := \mathbb{P}_i(T_i = \infty) = 1 - \mathbb{P}_i(T_i < \infty) > 0$ được gọi là **xác suất thoát ly vĩnh viễn** (*escape probability*), và tổng số lần ghé thăm $N_i$ khi xuất phát từ $i$ tuân theo **phân phối hình học** (*geometric distribution*) trên $\{1, 2, 3, \dots\}$ với tham số thành công là xác suất thoát ly này, tức $N_i \sim \text{Geom}\big(\mathbb{P}_i(T_i = \infty)\big)$:
> 
> $$
> \mathbb{P}_i(N_i = n) = \big(1 - \mathbb{P}_i(T_i = \infty)\big)^{n-1} \mathbb{P}_i(T_i = \infty), \qquad \mathbb{P}_i(N_i > n) = \big(\mathbb{P}_i(T_i < \infty)\big)^n, \qquad \forall n \ge 1.
> $$
> 
> Kỳ vọng (chính là giá trị ma trận Green tại đường chéo) và phương sai của số lần ghé thăm $N_i$ dưới $\mathbb{P}_i$ lần lượt cho bởi:
> 
> $$
> \mathbb{E}_i[N_i] = G(i, i) = \frac{1}{\mathbb{P}_i(T_i = \infty)}, \qquad \text{Var}_i(N_i) = \frac{\mathbb{P}_i(T_i < \infty)}{\big(\mathbb{P}_i(T_i = \infty)\big)^2}.
> $$

> [!prf]
> **1. Chứng minh tương đương giữa điều kiện (1) và điều kiện (2):**
> 
> Khi xuất phát từ $i$ ($X_0 = i$), xích chắc chắn ghé thăm $i$ tại mốc $0$, do đó $\mathbb{P}_i(N_i \ge 1) = 1$.
> 
> Theo Nhận xét về **Biểu diễn Biến cố của Biến ngẫu nhiên Số lần ghé thăm $N_i$**, biến cố xích ghé thăm $i$ ít nhất $n$ lần được đồng nhất với việc thời điểm quay lại thứ $n - 1$ là hữu hạn:
> 
> $$
> \{N_i \ge n\} = \{T_i^{(n-1)} < \infty\}, \qquad \forall n \ge 1 \quad (\text{với quy ước } T_i^{(0)} = 0).
> $$
> 
> Áp dụng Bổ đề **Hệ thức truy hồi phân phối số lần ghé thăm và hàm Green** cho trường hợp $j = i$:
> 
> $$
> \mathbb{P}_i(N_i \ge n + 1) = \mathbb{P}_i(T_i < \infty) \, \mathbb{P}_i(N_i \ge n), \qquad \forall n \ge 1.
> $$
> 
> *Bản chất qua hành trình tái sinh:* Mỗi khi xích chạm lại $i$, nhờ tính chất tái sinh, xích khởi động lại độc lập với quá khứ và có xác suất quay lại tiếp tục không đổi $f_{ii} := \mathbb{P}_i(T_i < \infty)$. Bằng quy nạp theo số hành trình tái sinh $n \ge 1$:
> 
> $$
> \mathbb{P}_i(N_i \ge n) = \mathbb{P}_i\big(T_i^{(n-1)} < \infty\big) = \big(\mathbb{P}_i(T_i < \infty)\big)^{n-1} = f_{ii}^{n-1}.
> $$
> 
> Cũng theo Nhận xét về **Biểu diễn Biến cố của Biến ngẫu nhiên Số lần ghé thăm $N_i$**, biến cố $\{N_i = \infty\} = \bigcap_{n=1}^\infty \{N_i \ge n\}$ là giao đếm được của một dãy tập giảm. Theo tính liên tục dưới của độ đo xác suất $\mathbb{P}_i$:
> 
> $$
> \mathbb{P}_i(N_i = \infty) = \mathbb{P}_i\left( \bigcap_{n=1}^\infty \{N_i \ge n\} \right) = \lim_{n \to \infty} \mathbb{P}_i(N_i \ge n) = \lim_{n \to \infty} f_{ii}^{n-1}.
> $$
> 
> Khảo sát giới hạn cấp số nhân theo tham số $f_{ii} \in [0, 1]$:
> * **Nếu $i$ tái diễn ($\mathbb{P}_i(T_i < \infty) = 1$):** $f_{ii} = 1 \implies \lim_{n \to \infty} 1^{n-1} = 1$, do đó $\mathbb{P}_i(N_i = \infty) = 1$. Ngược lại, nếu $\mathbb{P}_i(N_i = \infty) = 1$ thì bắt buộc $\lim_{n \to \infty} f_{ii}^{n-1} = 1$, điều này chỉ xảy ra khi $f_{ii} = 1$.
> * **Nếu $i$ thoáng qua ($\mathbb{P}_i(T_i < \infty) < 1$):** $0 \le f_{ii} < 1 \implies \lim_{n \to \infty} f_{ii}^{n-1} = 0$, do đó $\mathbb{P}_i(N_i = \infty) = 0$. Ngược lại, nếu $\mathbb{P}_i(N_i = \infty) = 0$ thì bắt buộc $f_{ii} < 1$.
> 
> Vậy điều kiện (1) và điều kiện (2) tương đương hoàn toàn.
> 
> **2. Chứng minh tương đương giữa điều kiện (1) và điều kiện (3):**
> 
> Áp dụng hệ thức hàm Green từ Bổ đề **Hệ thức truy hồi phân phối số lần ghé thăm và hàm Green** cho trường hợp $j = i$:
> 
> $$
> G(i, i) = \delta_{\{i=i\}} + \mathbb{P}_i(T_i < \infty) \, G(i, i) = 1 + \mathbb{P}_i(T_i < \infty) \, G(i, i).
> $$
> 
> Chuyển vế số hạng chứa $G(i, i)$:
> 
> $$
> G(i, i) \big(1 - \mathbb{P}_i(T_i < \infty)\big) = 1.
> $$
> 
> Theo Nhận xét về **Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm** (Mục 4, phân hoạch $\Omega = \{T_i < \infty\} \cup \{T_i = \infty\}$ gồm hai tập rời nhau), xác suất thoát ly vĩnh viễn khỏi $i$ thỏa mãn:
> 
> $$
> \mathbb{P}_i(T_i = \infty) = 1 - \mathbb{P}_i(T_i < \infty).
> $$
> 
> Phương trình cân bằng hàm Green trở thành:
> 
> $$
> G(i, i) \, \mathbb{P}_i(T_i = \infty) = 1.
> $$
> 
> Phân tích phương trình này:
> * **Trường hợp thoáng qua ($\mathbb{P}_i(T_i < \infty) < 1$):** Xác suất thoát ly là số dương $\mathbb{P}_i(T_i = \infty) > 0$. Chia cả hai vế cho số dương này:
> 
> $$
> G(i, i) = \frac{1}{\mathbb{P}_i(T_i = \infty)} < \infty.
> $$
> 
> Ngược lại, nếu $G(i, i) < \infty$, từ phương trình trên đại lượng $\mathbb{P}_i(T_i = \infty) = 1 / G(i, i) > 0$, suy ra $\mathbb{P}_i(T_i < \infty) = 1 - \mathbb{P}_i(T_i = \infty) < 1$.
> * **Trường hợp tái diễn ($\mathbb{P}_i(T_i < \infty) = 1$):** Xác suất thoát ly bằng $0$: $\mathbb{P}_i(T_i = \infty) = 0$. Giả sử phản chứng $G(i, i) < \infty$, khi đó $G(i, i) \cdot 0 = 0 \ne 1$, mâu thuẫn. Do đó bắt buộc:
> 
> $$
> G(i, i) = \infty.
> $$
> 
> Ngược lại, nếu $G(i, i) = \infty$, thì bắt buộc $\mathbb{P}_i(T_i = \infty) = 0$, kéo theo $\mathbb{P}_i(T_i < \infty) = 1$.
> 
> Vậy điều kiện (1) và điều kiện (3) tương đương hoàn toàn.
> 
> **3. Phân phối hình học, kỳ vọng và phương sai của số lần ghé thăm qua Biến cố Tái sinh:**
> 
> Khi trạng thái $i$ là thoáng qua ($p := \mathbb{P}_i(T_i = \infty) > 0$), với mỗi số nguyên $n \ge 1$, áp dụng biểu diễn phân hoạch biến cố của $N_i$: sự kiện ghé thăm đúng $n$ lần tương đương với việc xích hoàn thành thành công $n - 1$ hành trình đầu tiên và gặp biến cố thoát ly vĩnh viễn tại hành trình thứ $n$:
> 
> $$
> \{N_i = n\} = \{T_i^{(n-1)} < \infty\} \cap \{T_i^{(n)} = \infty\}.
> $$
> 
> Áp dụng luật nhân xác suất và **Tính chất Markov mạnh** tại thời điểm dừng $T_i^{(n-1)}$ (trên biến cố $\{T_i^{(n-1)} < \infty\}$, xích ở tại trạng thái $i$ và tương lai được khởi động lại độc lập với quá khứ):
> 
> $$
> \begin{aligned}
> \mathbb{P}_i(N_i = n) &= \mathbb{P}_i\big(T_i^{(n-1)} < \infty\big) \cdot \mathbb{P}_i\big(T_i^{(n)} = \infty \;\big|\; T_i^{(n-1)} < \infty\big) \\
> &= \mathbb{P}_i\big(T_i^{(n-1)} < \infty\big) \cdot \mathbb{P}_i(T_i = \infty).
> \end{aligned}
> $$
> 
> Thay giá trị $\mathbb{P}_i(T_i^{(n-1)} < \infty) = (\mathbb{P}_i(T_i < \infty))^{n-1} = (1 - \mathbb{P}_i(T_i = \infty))^{n-1}$ từ Mục 1, ta thu được ngay:
> 
> $$
> \mathbb{P}_i(N_i = n) = \big(1 - \mathbb{P}_i(T_i = \infty)\big)^{n-1} \mathbb{P}_i(T_i = \infty), \qquad \forall n \ge 1.
> $$
> 
> Đồng thời, từ Mục 1 ta cũng có hàm xác suất đuôi $\mathbb{P}_i(N_i > n) = \mathbb{P}_i(N_i \ge n + 1) = \big(\mathbb{P}_i(T_i < \infty)\big)^n$ với mọi $n \ge 1$. Đây chính là phân phối hình học $\text{Geom}(p)$ trên $\{1, 2, 3, \dots\}$ với tham số xác suất thành công $p = \mathbb{P}_i(T_i = \infty) \in (0, 1]$ và xác suất thất bại $1 - p = \mathbb{P}_i(T_i < \infty)$. Từ các đặc trưng moment của phân phối hình học, ta suy ra trực tiếp kỳ vọng và phương sai của $N_i$ dưới $\mathbb{P}_i$:
> 
> $$
> \mathbb{E}_i[N_i] = G(i, i) = \frac{1}{p} = \frac{1}{\mathbb{P}_i(T_i = \infty)}, \qquad \text{Var}_i(N_i) = \frac{1 - p}{p^2} = \frac{\mathbb{P}_i(T_i < \infty)}{\big(\mathbb{P}_i(T_i = \infty)\big)^2}.
> $$
  
> [!prp] (Sự bảo toàn tính tái diễn qua quan hệ giao tiếp)  
> Xét hai trạng thái $i$ và $j$. Giả sử chúng giao tiếp với nhau, tức là $i \leftrightarrow j$. Khi đó $i$ và $j$ hoặc đều tái diễn, hoặc đều thoáng qua.  
  
> [!prf]  
> Vì $i \leftrightarrow j$, theo định nghĩa quan hệ giao tiếp, tồn tại hai số nguyên $m, n \ge 0$ sao cho:  
> $$  
> p_{ij}^{(m)} > 0 \quad \text{và} \quad p_{ji}^{(n)} > 0  
> $$  
>  
> Xét hàm Green (số lần ghé thăm kỳ vọng) tại trạng thái $i$:  
> $$  
> G(i, i) = \sum_{k=0}^\infty p_{ii}^{(k)}  
> $$  
>  
Với mọi số nguyên $k \ge 0$, xét các thời điểm $0 < n < n + k < n + k + m$. Theo mệnh đề **Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)**, xác suất quỹ đạo xuất phát từ $j$, đi qua $i$ tại bước $n$, quay lại $i$ tại bước $n+k$, và trở về $j$ tại bước $n+k+m$ thỏa mãn:  
> $$  
> p_{jj}^{(n + k + m)} \ge \mathbb{P}_j(X_n = i, \, X_{n+k} = i, \, X_{n+k+m} = j) = p_{ji}^{(n)} p_{ii}^{(k)} p_{ij}^{(m)}  
> $$  
>  
> Lấy tổng hai vế theo $k \ge 0$:  
> $$  
> \sum_{k=0}^\infty p_{jj}^{(n + k + m)} \ge p_{ji}^{(n)} \left(\sum_{k=0}^\infty p_{ii}^{(k)}\right) p_{ij}^{(m)} = p_{ji}^{(n)} G(i, i) p_{ij}^{(m)}  
> $$  
>  
> Mặt khác, chuỗi ở vế trái là một phần của chuỗi hàm Green $G(j, j)$:  
> $$  
> G(j, j) = \sum_{t=0}^\infty p_{jj}^{(t)} \ge \sum_{k=0}^\infty p_{jj}^{(n + k + m)}  
> $$  
>  
> Do đó, ta thu được bất đẳng thức:  
> $$  
> G(j, j) \ge p_{ji}^{(n)} p_{ij}^{(m)} G(i, i)  
> $$  
>  
> Tương tự, hoán đổi vai trò của $i$ và $j$, tồn tại hằng số $p_{ij}^{(m)} p_{ji}^{(n)} > 0$ sao cho:  
> $$  
> G(i, i) \ge p_{ij}^{(m)} p_{ji}^{(n)} G(j, j)  
> $$  
>  
> Đặt $c = p_{ji}^{(n)} p_{ij}^{(m)} > 0$, ta có:  
> $$  
> c \, G(i, i) \le G(j, j) \le \frac{1}{c} \, G(i, i)  
> $$  
>  
> Từ bất đẳng thức kép trên:  
> * Nếu $i$ tái diễn thì $G(i, i) = \infty$, suy ra $G(j, j) = \infty$, do đó $j$ tái diễn.  
> * Nếu $i$ thoáng qua thì $G(i, i) < \infty$, suy ra $G(j, j) < \infty$, do đó $j$ thoáng qua.  
>  
> Vậy $i$ và $j$ có cùng tính chất tái diễn hoặc thoáng qua.  
  
> [!def] (Lớp tái diễn / Lớp thoáng qua)  
> Một lớp tương đương (lớp giao tiếp) được gọi là:  
> 1. **tái diễn** nếu một (và khi đó mọi) trạng thái trong lớp là tái diễn;  
> 2. **thoáng qua** nếu một (và khi đó mọi) trạng thái trong lớp là thoáng qua.  
  
> [!prp] (Tính đóng của lớp tái diễn)  
> Một lớp tái diễn là **đóng**; nói cách khác, xác suất rời khỏi một lớp tái diễn bằng 0.  
  
> [!prf]  
> Giả sử phản chứng rằng lớp tái diễn $C$ không đóng.  
>  
> Khi đó tồn tại trạng thái $i \in C$ và trạng thái $j \notin C$ sao cho $i \to j$, tức là tồn tại $m \ge 1$ để:  
> $$  
> p_{ij}^{(m)} = \mathbb{P}_i(X_m = j) > 0.  
> $$  
> Vì $j \notin C$ và $C$ là một lớp giao tiếp cực đại, ta có $j \not\to i$ (nếu $j \to i$ thì $i \leftrightarrow j \implies j \in C$, mâu thuẫn). Do $j \not\to i$, từ $j$ xích không bao giờ quay lại $i$:  
> $$  
> \mathbb{P}_j(T_i < \infty) = 0 \iff \mathbb{P}_j(T_i = \infty) = 1.  
> $$  
> Theo Mục 3 của Nhận xét Biểu diễn Tập hợp Thời điểm Chạm, trên biến cố $\{T_i = \infty\}$, xích không bao giờ ghé thăm $i$ ở các bước tương lai. Do đó, theo tính chất Markov tại bước $m$:  
> $$  
> \mathbb{P}_i\left( \sum_{k=m+1}^\infty \mathbb{1}_{\{X_k = i\}} = 0 \;\middle|\; X_m = j \right) = \mathbb{P}_j(T_i = \infty) = 1.  
> $$  
> Điều này dẫn đến trên biến cố $\{X_m = j\}$, tổng số lần ghé thăm trạng thái $i$ không thể vượt quá $m$ lần:  
> $$  
> N_i = \sum_{k=0}^m \mathbb{1}_{\{X_k = i\}} + \sum_{k=m+1}^\infty \mathbb{1}_{\{X_k = i\}} \le m + 0 = m < \infty \quad \text{hầu chắc chắn trên } \{X_m = j\}.  
> $$  
> Kéo theo hai biến cố $\{N_i = \infty\}$ và $\{X_m = j\}$ xung khắc hầu chắc chắn:  
> $$  
> \mathbb{P}_i(N_i = \infty, \, X_m = j) = 0.  
> $$  
> Áp dụng công thức xác suất toàn phần:  
> $$  
> \mathbb{P}_i(N_i = \infty) = \mathbb{P}_i(N_i = \infty, \, X_m = j) + \mathbb{P}_i(N_i = \infty, \, X_m \ne j) \le 0 + \mathbb{P}_i(X_m \ne j) = 1 - p_{ij}^{(m)} < 1.  
> $$  
> Điều này mâu thuẫn trực tiếp với giả thiết $i$ là trạng thái tái diễn (vốn đòi hỏi $\mathbb{P}_i(N_i = \infty) = 1$ theo Định lý Đặc trưng hóa). Vậy lớp tái diễn $C$ bắt buộc phải là một lớp đóng.  
  
> [!prp] (Tính tái diễn của lớp đóng hữu hạn)  
> Mọi lớp đóng có số phần tử hữu hạn đều tái diễn.  
  
> [!prf]  
> Giả sử $C$ là một lớp đóng hữu hạn gồm các trạng thái $\{1, 2, \dots, K\}$.  
>  
> Giả sử phản chứng rằng $C$ không tái diễn. Vì tính tái diễn/thoáng qua là tính chất lớp, mọi trạng thái trong $C$ đều phải là thoáng qua.  
>  
> Do mỗi trạng thái $k \in C$ là thoáng qua, hàm Green tại đó là hữu hạn với mọi điểm xuất phát $i \in C$:  
>  
> $$  
> G(i, k) = \sum_{n=0}^\infty p_{ik}^{(n)} < \infty, \quad \forall k \in C  
> $$  
>  
> Lấy tổng số lần ghé thăm trên toàn bộ lớp $C$:  
>  
> $$  
> \sum_{k \in C} G(i, k) = \sum_{k \in C} \sum_{n=0}^\infty p_{ik}^{(n)} = \sum_{n=0}^\infty \sum_{k \in C} p_{ik}^{(n)}  
> $$  
>  
> Vì $C$ là tập đóng và xuất phát từ $i \in C$, xích không bao giờ rời khỏi $C$, tức là $\sum_{k \in C} p_{ik}^{(n)} = 1$ với mọi $n \ge 0$. Do đó:  
>  
> $$  
> \sum_{k \in C} G(i, k) = \sum_{n=0}^\infty 1 = \infty  
> $$  
>  
> Mặt khác, vì $C$ có hữu hạn phần tử ($|C| < \infty$), tổng của hữu hạn các số hữu hạn $G(i, k)$ bắt buộc phải là một số hữu hạn:  
>  
> $$  
> \sum_{k \in C} G(i, k) < \infty  
> $$  
>  
> Mâu thuẫn này chứng tỏ không thể có chuyện mọi trạng thái trong $C$ đều thoáng qua. Vậy lớp đóng hữu hạn $C$ phải là một lớp tái diễn.  
  
> [!prp] (Tính hữu hạn của kỳ vọng thời điểm chạm trong xích Markov bất khả quy hữu hạn)  
> Cho $(X_n)_{n \ge 0}$ là một xích Markov bất khả quy trên không gian trạng thái hữu hạn $E$. Khi đó, với mọi $i, j \in E$,  
>  
> $$  
> \mathbb{E}_i(T_j) < \infty  
> $$  
>  
> trong đó $T_j := \inf\{n \ge 1 : X_n = j\}$ là thời điểm chạm đầu tiên trạng thái $j$ khi xuất phát từ $i$.  
  
> [!prf]  
> Cố định trạng thái đích $j \in E$.  
>  
> **Bước 1: Thiết lập chặn dưới xác suất chạm**  
> Do xích Markov $(X_n)_{n \ge 0}$ bất khả quy, mọi trạng thái đều liên thông tới $j$, tức là với mỗi $i \in E$, luôn tồn tại $n_i \in \mathbb{N}^*$ sao cho:  
> $$  
> p_{ij}^{(n_i)} = \mathbb{P}_i(X_{n_i} = j) > 0  
> $$  
> Vì không gian trạng thái $E$ hữu hạn, ta xác định thời điểm cực đại và xác suất tối thiểu tương ứng:  
> $$  
> N := \max_{i \in E} n_i < \infty \quad \text{và} \quad \varepsilon := \min_{i \in E} p_{ij}^{(n_i)} > 0  
> $$  
> Với mọi $i \in E$, do $n_i \le N$, nếu xích tới $j$ ở bước $n_i$ thì thời điểm chạm đầu tiên không vượt quá $N$, kéo theo quan hệ bao hàm giữa các biến cố:  
> $$  
> \{X_{n_i} = j\} \subseteq \{T_j \le n_i\} \subseteq \{T_j \le N\}  
> $$  
> Suy ra:  
> $$  
> \mathbb{P}_i(T_j \le N) \ge \mathbb{P}_i(X_{n_i} = j) = p_{ij}^{(n_i)} \ge \varepsilon > 0  
> $$  
> Lấy biến cố đối, xác suất không chạm $j$ trong $N$ bước đầu tiên thỏa mãn:  
> $$  
> \mathbb{P}_i(T_j > N) = 1 - \mathbb{P}_i(T_j \le N) \le 1 - \varepsilon, \quad \forall i \in E  
> $$  
>  
> **Bước 2: Phân chia khối và đánh giá xác suất đuôi**  
> Chia trục thời gian thành các khối rời nhau có độ dài bằng $N$:  
> $$  
> [0, N],\; [N, 2N],\; [2N, 3N],\; \dots,\; [(m-1)N, mN] \quad (m \ge 1)  
> $$  
> Với mỗi khối thứ $k \ge 1$, đặt biến cố không ghé thăm $j$ trong khối là:  
> $$  
> A_k := \bigcap_{r=(k-1)N + 1}^{kN} \{X_r \neq j\}  
> $$  
> Khi đó, biến cố xích chưa chạm $j$ sau $m$ khối ($m \ge 1$) được viết thành:  
> $$  
> \{T_j > mN\} = \bigcap_{k=1}^m A_k  
> $$  
>  
> Với $m \ge 2$, đặt $t_0 := (m-1)N$ là mốc bắt đầu khối thứ $m$. Biến cố $\bigcap_{k=1}^{m-1} A_k$ hoàn toàn thuộc về quá khứ $\mathcal{F}_{t_0} = \sigma(X_0, \dots, X_{t_0})$. Sử dụng công thức xác suất toàn phần theo trạng thái $X_{t_0} \in E$:  
> $$  
> \mathbb{P}_i\left(\bigcap_{k=1}^m A_k\right) = \sum_{x \in E} \mathbb{P}_i\left(A_m \;\middle|\; \bigcap_{k=1}^{m-1} A_k,\, X_{t_0} = x\right) \mathbb{P}_i\left(\bigcap_{k=1}^{m-1} A_k,\, X_{t_0} = x\right)  
> $$  
>  
> Theo **Tính chất Markov đối với Biến cố Quá khứ Tổng quát**, khi đã biết trạng thái hiện tại $X_{t_0} = x$, tương lai $A_m$ độc lập có điều kiện với toàn bộ quá khứ. Kết hợp tính thuần nhất thời gian:  
> $$  
> \mathbb{P}_i\left(A_m \;\middle|\; \bigcap_{k=1}^{m-1} A_k,\, X_{t_0} = x\right) = \mathbb{P}\left(\bigcap_{r=1}^N \{X_r \neq j\} \;\middle|\; X_0 = x\right) = \mathbb{P}_x(T_j > N) \le 1 - \varepsilon  
> $$  
>  
> Thay cận trên $1 - \varepsilon$ vào tổng:  
> $$  
> \mathbb{P}_i\left(\bigcap_{k=1}^m A_k\right) \le (1 - \varepsilon) \sum_{x \in E} \mathbb{P}_i\left(\bigcap_{k=1}^{m-1} A_k,\, X_{t_0} = x\right) = (1 - \varepsilon) \, \mathbb{P}_i\left(\bigcap_{k=1}^{m-1} A_k\right)  
> $$  
>  
> Bằng quy nạp theo số khối $m$, ta thu được chặn trên dạng hàm mũ:  
> $$  
> \mathbb{P}_i(T_j > mN) = \mathbb{P}_i\left(\bigcap_{k=1}^m A_k\right) \le (1 - \varepsilon)^m, \quad \forall m \ge 1  
> $$  
>  
> **Bước 3: Tính kỳ vọng $\mathbb{E}_i(T_j)$ qua chuỗi đuôi phân phối**  
> Do $T_j$ nhận giá trị trong $\mathbb{N}^* \cup \{\infty\}$, kỳ vọng được biểu diễn qua tổng các xác suất đuôi và gom theo từng khối:  
> $$  
> \mathbb{E}_i(T_j) = \sum_{t=0}^\infty \mathbb{P}_i(T_j > t) = \sum_{m=0}^\infty \sum_{t=mN}^{(m+1)N - 1} \mathbb{P}_i(T_j > t)  
> $$  
>  
> Vì biến cố $\{T_j > t\}$ thu hẹp dần khi $t$ tăng, hàm $t \mapsto \mathbb{P}_i(T_j > t)$ là hàm không tăng. Do đó, với mọi $t \in [mN, (m+1)N)$:  
> $$  
> \mathbb{P}_i(T_j > t) \le \mathbb{P}_i(T_j > mN) \le (1 - \varepsilon)^m  
> $$  
>  
> Mỗi khối chứa đúng $N$ giá trị nguyên của $t$, nên ta chặn trên chuỗi tổng:  
> $$  
> \mathbb{E}_i(T_j) \le \sum_{m=0}^\infty N (1 - \varepsilon)^m = N \sum_{m=0}^\infty (1 - \varepsilon)^m  
> $$  
>  
> Vì $0 < \varepsilon \le 1$ nên $0 \le 1 - \varepsilon < 1$. Cấp số nhân lùi vô hạn hội tụ:  
> $$  
> \mathbb{E}_i(T_j) \le N \cdot \frac{1}{1 - (1 - \varepsilon)} = \frac{N}{\varepsilon} < \infty  
> $$  
>  
> Chứng minh hoàn tất.