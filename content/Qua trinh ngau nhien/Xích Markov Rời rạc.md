
> [!rem] (ký hiệu)  
> Không gian trạng thái ký hiệu $E$ (đếm được; một số tài liệu dùng $I$ hoặc $S$); các trạng thái ký hiệu bằng các chỉ số $i, j, k \in E$. Ký hiệu $I$ dành riêng cho **ma trận đơn vị**.  
>  
> Với xích Markov $(X_n)_{n \ge 0}$:  
>  
> * $\mathbb{P}_i(\,\cdot\,) := \mathbb{P}(\,\cdot \mid X_0 = i)$ và $\mathbb{E}_i[\,\cdot\,] := \mathbb{E}[\,\cdot \mid X_0 = i]$ là xác suất và kỳ vọng khi xích *khởi đầu* tại $i$ (với $\mathbb{P}(X_0 = i) > 0$).  
> * $\mathcal{F}_n = \sigma(X_0, \dots, X_n)$ là $\sigma$-đại số biểu diễn toàn bộ thông tin lịch sử của xích tính đến thời điểm $n$.  
  
# Công cụ xác suất nền tảng  
  
> [!def] Xác suất có điều kiện và Luật nhân xác suất  
> Cho không gian xác suất $(\Omega, \mathcal{F}, \mathbb{P})$ và hai biến cố $A, B \in \mathcal{F}$ thỏa mãn $\mathbb{P}(B) > 0$. **Xác suất có điều kiện** (*conditional probability*) của $A$ khi biết $B$ được định nghĩa bởi:  
>  
> $$  
> \mathbb{P}(A \mid B) = \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}.  
> $$  
>  
> Từ định nghĩa này, ta có **luật nhân xác suất** (*multiplication rule*):  
>  
> $$  
> \mathbb{P}(A \cap B) = \mathbb{P}(A \mid B)\mathbb{P}(B) = \mathbb{P}(B \mid A)\mathbb{P}(A) \quad (\text{khi } \mathbb{P}(A) > 0, \mathbb{P}(B) > 0).  
> $$  
>  
> Tổng quát cho $n$ biến cố $A_1, A_2, \dots, A_n$ với $\mathbb{P}(A_1 \cap \dots \cap A_{n-1}) > 0$:  
>  
> $$  
> \mathbb{P}(A_1 \cap A_2 \cap \dots \cap A_n) = \mathbb{P}(A_1)\mathbb{P}(A_2 \mid A_1)\mathbb{P}(A_3 \mid A_1 \cap A_2) \dots \mathbb{P}(A_n \mid A_1 \cap \dots \cap A_{n-1}).  
> $$  
  
> [!def] Hệ biến cố đầy đủ  
> Một họ đếm được các biến cố $\{B_k\}_{k \in K} \subset \mathcal{F}$ được gọi là một **hệ đầy đủ** (hay một **phân hoạch** (*partition*) của không gian mẫu $\Omega$) nếu thỏa mãn:  
>  
> 1. $B_j \cap B_k = \emptyset$ với mọi $j \neq k$.  
> 2. $\bigcup_{k \in K} B_k = \Omega$.  
  
> [!prp] Công thức xác suất toàn phần (Law of total probability)  
> Cho $\{B_k\}_{k \in K}$ là một hệ đầy đủ các biến cố với $\mathbb{P}(B_k) > 0$ với mọi $k \in K$. Khi đó, với mọi biến cố $A \in \mathcal{F}$:  
>  
> $$  
> \mathbb{P}(A) = \sum_{k \in K} \mathbb{P}(A \cap B_k) = \sum_{k \in K} \mathbb{P}(A \mid B_k)\mathbb{P}(B_k).  
> $$  
  
> [!prf]  
> Vì $\bigcup_{k \in K} B_k = \Omega$, ta phân tích biến cố $A$:  
>  
> $$  
> A = A \cap \Omega = A \cap \left( \bigcup_{k \in K} B_k \right) = \bigcup_{k \in K} (A \cap B_k).  
> $$  
>  
> Do các tập $B_k$ đôi một rời nhau nên các tập $(A \cap B_k)$ cũng đôi một rời nhau. Theo tính chất cộng tính đếm được của độ đo xác suất:  
>  
> $$  
> \mathbb{P}(A) = \sum_{k \in K} \mathbb{P}(A \cap B_k).  
> $$  
>  
> Áp dụng luật nhân xác suất $\mathbb{P}(A \cap B_k) = \mathbb{P}(A \mid B_k)\mathbb{P}(B_k)$, ta có điều phải chứng minh.  
  
> [!prp] Công thức xác suất toàn phần dạng có điều kiện  
> Cho $\{B_k\}_{k \in K}$ là một hệ đầy đủ và biến cố $C \in \mathcal{F}$ thỏa mãn $\mathbb{P}(C) > 0$. Với mọi biến cố $A \in \mathcal{F}$:  
>  
> $$  
> \mathbb{P}(A \mid C) = \sum_{k \in K} \mathbb{P}(A \mid B_k \cap C)\mathbb{P}(B_k \mid C),  
> $$  
>  
> trong đó các số hạng ứng với $\mathbb{P}(B_k \cap C) = 0$ được quy ước bằng $0$.  
  
> [!prf]  
> Theo định nghĩa xác suất có điều kiện và phân tích trên hệ đầy đủ $\{B_k\}$:  
>  
> $$  
> \mathbb{P}(A \mid C) = \frac{\mathbb{P}(A \cap C)}{\mathbb{P}(C)} = \frac{\mathbb{P}\left(\bigcup_{k \in K} (A \cap B_k \cap C)\right)}{\mathbb{P}(C)} = \frac{\sum_{k \in K} \mathbb{P}(A \cap B_k \cap C)}{\mathbb{P}(C)}.  
> $$  
>  
> Với mỗi $k$ sao cho $\mathbb{P}(B_k \cap C) > 0$, theo luật nhân xác suất ta có:  
>  
> $$  
> \mathbb{P}(A \cap B_k \cap C) = \mathbb{P}(A \mid B_k \cap C)\mathbb{P}(B_k \cap C) = \mathbb{P}(A \mid B_k \cap C)\mathbb{P}(B_k \mid C)\mathbb{P}(C).  
> $$  
>  
> Thay vào tử số và triệt tiêu $\mathbb{P}(C) > 0$, ta thu được kết quả.  
  
> [!prp] Phân phối biên qua phép lấy tổng hệ đầy đủ (Marginal distribution)  
> Cho dãy biến ngẫu nhiên $(X_0, X_1, \dots, X_n)$ nhận giá trị trong không gian trạng thái đếm được $E$. Với bất kỳ tập chỉ số con $\{t_1, \dots, t_k\} \subset \{0, 1, \dots, n\}$, **phân phối biên** (*marginal distribution*) của tập con được tính bằng cách lấy tổng phân phối đồng thời toàn phần trên mọi trạng thái có thể của các biến ngẫu nhiên còn lại:  
>  
> $$  
> \mathbb{P}(X_{t_1} = i_{t_1}, \dots, X_{t_k} = i_{t_k}) = \sum_{\{i_s : s \notin \{t_1, \dots, t_k\}\}} \mathbb{P}(X_0 = i_0, X_1 = i_1, \dots, X_n = i_n).  
> $$  
>  
> Cụ thể, để thu gọn lịch sử từ thời điểm $0$ đến $n-1$ về hai thời điểm $n$ và $n+1$:  
>  
> $$  
> \mathbb{P}(X_n = i_n, X_{n+1} = i_{n+1}) = \sum_{i_0 \in E} \dots \sum_{i_{n-1} \in E} \mathbb{P}(X_0 = i_0, \dots, X_{n-1} = i_{n-1}, X_n = i_n, X_{n+1} = i_{n+1}).  
> $$  
  
> [!prf]  
> Ta trình bày chứng minh cho trường hợp thu gọn về hai biến ngẫu nhiên $(X_n, X_{n+1})$.  
>  
> Đặt biến cố tại hai thời điểm cuối là:  
>  
> $$  
> A = \{X_n = i_n, X_{n+1} = i_{n+1}\} = \{\omega \in \Omega : X_n(\omega) = i_n, X_{n+1}(\omega) = i_{n+1}\}.  
> $$  
>  
> Với mỗi bộ giá trị quá khứ cụ thể $(i_0, i_1, \dots, i_{n-1}) \in E^n$, ta định nghĩa biến cố:  
>  
> $$  
> B(i_0, \dots, i_{n-1}) = \{X_0 = i_0, \dots, X_{n-1} = i_{n-1}\} = \bigcap_{s=0}^{n-1} \{X_s = i_s\}.  
> $$  
>  
> Họ các biến cố $\{B(i_0, \dots, i_{n-1})\}_{(i_0, \dots, i_{n-1}) \in E^n}$ lập thành một hệ đầy đủ của không gian mẫu $\Omega$:  
>  
> 1. Tính đôi một xung khắc: Nếu hai bộ chỉ số quá khứ khác nhau, tồn tại ít nhất một vị trí $s \in \{0, \dots, n-1\}$ sao cho $i_s \neq i'_s$. Vì ánh xạ $X_s: \Omega \to E$ gán cho mỗi $\omega$ một giá trị duy nhất, ta có $\{X_s = i_s\} \cap \{X_s = i'_s\} = \emptyset$, kéo theo:  
>  
> $$  
> B(i_0, \dots, i_{n-1}) \cap B(i'_0, \dots, i'_{n-1}) = \emptyset \quad (\forall (i_0, \dots, i_{n-1}) \neq (i'_0, \dots, i'_{n-1})).  
> $$  
>  
> 2. Tính phủ kín không gian mẫu: Với mọi kết quả sơ cấp $\omega \in \Omega$, vector $(X_0(\omega), \dots, X_{n-1}(\omega))$ luôn thuộc vào $E^n$. Do đó:  
>  
> $$  
> \bigcup_{(i_0, \dots, i_{n-1}) \in E^n} B(i_0, \dots, i_{n-1}) = \Omega.  
> $$  
>  
> Áp dụng công thức xác suất toàn phần cho biến cố $A$ trên hệ đầy đủ trên:  
>  
> $$  
> \mathbb{P}(A) = \sum_{(i_0, \dots, i_{n-1}) \in E^n} \mathbb{P}\big(A \cap B(i_0, \dots, i_{n-1})\big).  
> $$  
>  
> Theo định nghĩa tập hợp, biến cố giao là:  
>  
> $$  
> A \cap B(i_0, \dots, i_{n-1}) = \{X_0 = i_0, \dots, X_{n-1} = i_{n-1}, X_n = i_n, X_{n+1} = i_{n+1}\}.  
> $$  
>  
> Thay vào tổng xác suất:  
>  
> $$  
> \mathbb{P}(X_n = i_n, X_{n+1} = i_{n+1}) = \sum_{i_0 \in E} \dots \sum_{i_{n-1} \in E} \mathbb{P}(X_0 = i_0, \dots, X_{n-1} = i_{n-1}, X_n = i_n, X_{n+1} = i_{n+1}).  
> $$  
  
# Định nghĩa của Xích Markov rời rạc  
  
> [!def] Quá trình ngẫu nhiên và Quỹ đạo  
> Gọi $(\Omega, \mathcal{F}, \mathbb{P})$ là một không gian xác suất và $(E, \mathcal{E})$ là không gian trạng thái (*state space*). Một **quá trình ngẫu nhiên** (*stochastic process*) là một họ các biến ngẫu nhiên $(X_t)_{t \in T}$ xác định trên $(\Omega, \mathcal{F}, \mathbb{P})$ nhận giá trị trong $(E, \mathcal{E})$.  
>  
> Tập chỉ số $T$ biểu diễn thời gian:  
> * Nếu $T$ đếm được (chẳng hạn $T = \mathbb{N}$), quá trình được gọi là quá trình ngẫu nhiên thời gian rời rạc.  
> * Nếu $T$ liên tục (chẳng hạn $T = \mathbb{R}^+$ hoặc $[0, t_0]$), quá trình được gọi là quá trình ngẫu nhiên thời gian liên tục.  
>  
> Với mỗi biến cố sơ cấp $\omega \in \Omega$ cố định, ánh xạ  
>  
> $$  
> T \to E, \quad t \mapsto X_t(\omega)  
> $$  
>  
> được gọi là một **quỹ đạo** (*trajectory* hay *sample path*) của quá trình ngẫu nhiên. Một đoạn hữu hạn $(X_0(\omega), \dots, X_n(\omega))$ của quỹ đạo gọi là một **đường đi** (*path*).  
  
> [!rem] Giải thích định nghĩa  
> $X_t$ là biến ngẫu nhiên nhận giá trị trong $(E, \mathcal{E})$, với mỗi $t \in T$ cố định, ánh xạ $X_t: \Omega \to E$ thỏa mãn:  
>  
> $$  
> \forall B \in \mathcal{E}, \quad \{X_t \in B\} \equiv X_t^{-1}(B) = \{\omega \in \Omega : X_t(\omega) \in B\} \in \mathcal{F}.  
> $$  
>  
> Quá trình ngẫu nhiên tương đương ánh xạ hai biến $(t, \omega) \mapsto X_t(\omega)$. Khi cố định $\omega \in \Omega$, ánh xạ theo thời gian:  
>  
> $$  
> X(\cdot, \omega): T \to E, \quad t \mapsto X_t(\omega)  
> $$  
>  
> là một phần tử thuộc không gian hàm $E^T$. Mỗi quỹ đạo là một hàm số tất định ứng với biến cố $\omega$.  
>  
> Với tập chỉ số hữu hạn $\{t_0, t_1, \dots, t_n\} \subset T$ và các trạng thái $i_0, i_1, \dots, i_n \in E$, biến cố tương ứng trong $\Omega$ là một giao hữu hạn các tập nghịch ảnh:  
>  
> $$  
> \{X_{t_0} = i_0, X_{t_1} = i_1, \dots, X_{t_n} = i_n\} = \bigcap_{k=0}^n X_{t_k}^{-1}(\{i_k\}) \in \mathcal{F}.  
> $$  
>  
> Họ các biến cố trụ này tạo thành cơ sở sinh ra $\sigma$-đại số tích trên không gian $E^T$.  
  
> [!def] Không gian trạng thái, Độ đo và Phân phối ban đầu  
> Giả sử không gian trạng thái $E$ là tập đếm được, $E = \{i, j, k, \dots\}$. Mỗi phần tử $i \in E$ được gọi là một **trạng thái** (*state*).  
>  
> * Một vector hàng $\lambda = (\lambda_i : i \in E)$ được gọi là một **độ đo** (*measure*) trên $E$ nếu $\lambda_i \ge 0$ với mọi $i \in E$.  
> * Nếu $\sum_{i \in E} \lambda_i = 1$, thì $\lambda$ được gọi là một **phân phối xác suất** (*distribution*).  
> * **Phân phối ban đầu** (*initial distribution*) của dãy biến ngẫu nhiên $(X_n)_{n \ge 0}$ là vector hàng $\lambda = (\lambda_i : i \in E)$ với $\lambda_i = \mathbb{P}(X_0 = i)$. Trường hợp xích xuất phát chắc chắn từ trạng thái $i$, ta có $\lambda = \delta_i = (0, \dots, 1, \dots, 0)$.  
  
> [!def] Ma trận ngẫu nhiên  
> Một ma trận $P = (p_{ij})_{i,j \in E}$ được gọi là một **ma trận ngẫu nhiên** (*stochastic matrix*) nếu:  
>  
> 1. $p_{ij} \ge 0$ với mọi $i, j \in E$.  
> 2. $\sum_{j \in E} p_{ij} = 1$ với mọi $i \in E$ (mỗi hàng của $P$ là một phân phối xác suất trên $E$).  
  
> [!prp] Tính chất bảo toàn của ma trận ngẫu nhiên  
> Cho $P$ là một ma trận ngẫu nhiên. Khi đó:  
>  
> 1. Với mọi số nguyên $n \ge 1$, lũy thừa ma trận $P^n$ cũng là một ma trận ngẫu nhiên.  
> 2. $P$ luôn có một trị riêng là $\lambda = 1$ với vector riêng phải tương ứng là vector cột $\mathbf{1} = (1, 1, \dots)^T$.  
  
> [!prf]  
> 1. Với điều kiện không âm, vì các phần tử $p_{ij} \ge 0$, tích các ma trận không âm luôn cho các phần tử không âm, do đó $(P^n)_{ij} \ge 0$ với mọi $n \ge 1$.  
>  
> Điều kiện tổng hàng bằng 1 tương đương với phương trình ma trận $P \mathbf{1} = \mathbf{1}$. Ta quy nạp theo $n$:  
> Với $n = 1$, mệnh đề đúng theo định nghĩa ma trận ngẫu nhiên. Giả sử $P^{n-1} \mathbf{1} = \mathbf{1}$, khi đó:  
>  
> $$  
> P^n \mathbf{1} = P^{n-1} (P \mathbf{1}) = P^{n-1} \mathbf{1} = \mathbf{1}.  
> $$  
>  
> Hoặc kiểm tra qua từng phần tử:  
>  
> $$  
> \sum_{j \in E} (P^n)_{ij} = \sum_{j \in E} \sum_{k \in E} (P^{n-1})_{ik} p_{kj} = \sum_{k \in E} (P^{n-1})_{ik} \left( \sum_{j \in E} p_{kj} \right) = \sum_{k \in E} (P^{n-1})_{ik} \cdot 1 = 1.  
> $$  
>  
> Vậy $P^n$ là ma trận ngẫu nhiên.  
>  
> 2. Từ đẳng thức $P \mathbf{1} = 1 \cdot \mathbf{1}$, theo định nghĩa trị riêng và vector riêng, $\lambda = 1$ là một trị riêng của $P$ với vector riêng tương ứng $\mathbf{1} \neq \mathbf{0}$.  
  
> [!def] Xích Markov rời rạc và Tính thuần nhất  
> Dãy các biến ngẫu nhiên $(X_n)_{n \ge 0}$ nhận giá trị trong tập đếm được $E$ được gọi là một **xích Markov** (*Markov chain*) với phân phối ban đầu $\lambda$ và ma trận chuyển $P = (p_{ij})$ nếu với mọi $n \ge 0$ và mọi dãy trạng thái $i_0, i_1, \dots, i_{n+1} \in E$:  
>  
> 1. $\mathbb{P}(X_0 = i_0) = \lambda_{i_0}$.  
> 2. $\mathbb{P}(X_{n+1} = i_{n+1} \mid X_0 = i_0, \dots, X_n = i_n) = \mathbb{P}(X_{n+1} = i_{n+1} \mid X_n = i_n) = p_{i_n i_{n+1}}$ (**tính chất Markov**, *Markov property*).  
>  
> Xích Markov được gọi là **thuần nhất theo thời gian** (*homogeneous*) nếu xác suất chuyển không phụ thuộc vào thời điểm $n$:  
>  
> $$  
> \mathbb{P}(X_{n+1} = j \mid X_n = i) = \mathbb{P}(X_1 = j \mid X_0 = i) = p_{ij}, \quad \forall n \ge 0.  
> $$  
  
# Định lý đặc trưng và Tiến hóa của xích Markov  
  
> [!prp] Đặc trưng phân phối đồng thời của Xích Markov  
> Dãy biến ngẫu nhiên $(X_n)_{n \ge 0}$ là xích Markov với phân phối ban đầu $\lambda$ và ma trận chuyển $P$ khi và chỉ khi với mọi $n \ge 0$ và mọi trạng thái $i_0, i_1, \dots, i_n \in E$:  
>  
> $$  
> \mathbb{P}(X_0 = i_0, X_1 = i_1, \dots, X_n = i_n) = \lambda_{i_0} p_{i_0 i_1} p_{i_1 i_2} \dots p_{i_{n-1} i_n}.  
> $$  
  
> [!prf]  
> Chiều thuận ($\implies$): Giả sử $(X_n)_{n \ge 0}$ là xích Markov $(\lambda, P)$.  
>  
> Xét biến cố $\{X_0 = i_0, X_1 = i_1, \dots, X_n = i_n\}$. Áp dụng luật nhân xác suất cho dãy biến cố:  
>  
> $$  
> \mathbb{P}(X_0 = i_0, \dots, X_n = i_n) = \mathbb{P}(X_0 = i_0) \prod_{k=0}^{n-1} \mathbb{P}(X_{k+1} = i_{k+1} \mid X_0 = i_0, \dots, X_k = i_k).  
> $$  
>  
> Theo định nghĩa phân phối ban đầu, ta có $\mathbb{P}(X_0 = i_0) = \lambda_{i_0}$. Theo tính chất Markov trong định nghĩa xích Markov và định nghĩa ma trận ngẫu nhiên:  
>  
> $$  
> \mathbb{P}(X_{k+1} = i_{k+1} \mid X_0 = i_0, \dots, X_k = i_k) = \mathbb{P}(X_{k+1} = i_{k+1} \mid X_k = i_k) = p_{i_k i_{k+1}}.  
> $$  
>  
> Thay trực tiếp vào tích trên, ta nhận được công thức xác suất đồng thời:  
>  
> $$  
> \mathbb{P}(X_0 = i_0, X_1 = i_1, \dots, X_n = i_n) = \lambda_{i_0} p_{i_0 i_1} p_{i_1 i_2} \dots p_{i_{n-1} i_n}.  
> $$  
>  
> Chiều đảo ($\impliedby$): Giả sử hệ thức tích đúng với mọi $n \ge 0$ và mọi trạng thái $i_0, \dots, i_n \in E$.  
>  
> Với $n = 0$, ta thu được ngay điều kiện phân phối ban đầu $\mathbb{P}(X_0 = i_0) = \lambda_{i_0}$.  
>  
> Với $n \ge 0$, xét trường hợp $\mathbb{P}(X_0 = i_0, \dots, X_n = i_n) > 0$. Theo định nghĩa xác suất có điều kiện:  
>  
> $$  
> \mathbb{P}(X_{n+1} = i_{n+1} \mid X_0 = i_0, \dots, X_n = i_n) = \frac{\mathbb{P}(X_0 = i_0, \dots, X_n = i_n, X_{n+1} = i_{n+1})}{\mathbb{P}(X_0 = i_0, \dots, X_n = i_n)}.  
> $$  
>  
> Thay giả thiết tích vào tử số và mẫu số, sau khi rút gọn ta được $p_{i_n i_{n+1}}$.  
>  
> Mặt khác, để tính $\mathbb{P}(X_{n+1} = i_{n+1} \mid X_n = i_n)$, ta áp dụng mệnh đề phân phối biên qua phép lấy tổng hệ đầy đủ cho toàn bộ kịch bản quá khứ:  
>  
> $$  
> \mathbb{P}(X_n = i_n, X_{n+1} = i_{n+1}) = \sum_{i_0, \dots, i_{n-1} \in E} \mathbb{P}(X_0 = i_0, \dots, X_n = i_n, X_{n+1} = i_{n+1})  
> $$  
>  
> $$  
> = \left( \sum_{i_0, \dots, i_{n-1} \in E} \lambda_{i_0} p_{i_0 i_1} \dots p_{i_{n-1} i_n} \right) p_{i_n i_{n+1}}.  
> $$  
>  
> Biểu thức trong ngoặc chính là $\mathbb{P}(X_n = i_n)$ theo mệnh đề phân phối biên qua phép lấy tổng hệ đầy đủ. Do đó:  
>  
> $$  
> \mathbb{P}(X_n = i_n, X_{n+1} = i_{n+1}) = \mathbb{P}(X_n = i_n) \cdot p_{i_n i_{n+1}}.  
> $$  
>  
> Theo định nghĩa xác suất có điều kiện:  
>  
> $$  
> \mathbb{P}(X_{n+1} = i_{n+1} \mid X_n = i_n) = \frac{\mathbb{P}(X_n = i_n, X_{n+1} = i_{n+1})}{\mathbb{P}(X_n = i_n)} = p_{i_n i_{n+1}}.  
> $$  
>  
> Như vậy ta có:  
>  
> $$  
> \mathbb{P}(X_{n+1} = i_{n+1} \mid X_0 = i_0, \dots, X_n = i_n) = \mathbb{P}(X_{n+1} = i_{n+1} \mid X_n = i_n) = p_{i_n i_{n+1}}.  
> $$  
>  
> Điều này chứng tỏ quá trình thỏa mãn tính chất Markov và tính thuần nhất thời gian trong định nghĩa xích Markov.  
  
> [!prp] Tính chất Markov tổng quát (General Markov property)  
> Cho $(X_n)_{n \ge 0}$ là một xích Markov với phân phối ban đầu $\lambda$ và ma trận chuyển $P$. Khi đó, với mọi thời điểm nguyên $0 \le m < n$, mọi trạng thái $k, j \in E$ và mọi kịch bản quá khứ $i_0, i_1, \dots, i_{m-1} \in E$ sao cho $\mathbb{P}(X_0 = i_0, \dots, X_{m-1} = i_{m-1}, X_m = k) > 0$:  
>  
> 1. **(Dạng đồng thời)** Với mọi $k_{m+1}, \dots, k_{n-1} \in E$ và $k_n \in E$:  
>  
> $$  
> \mathbb{P}(X_{m+1} = k_{m+1}, \dots, X_n = k_n \mid X_m = k, X_{m-1} = i_{m-1}, \dots, X_0 = i_0) = p_{k k_{m+1}} p_{k_{m+1} k_{m+2}} \cdots p_{k_{n-1} k_n}.  
> $$  
>  
> 2. **(Dạng một thời điểm)**  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_m = k, X_{m-1} = i_{m-1}, \dots, X_0 = i_0) = \mathbb{P}(X_n = j \mid X_m = k) = (P^{n-m})_{kj}.  
> $$  
  
> [!prf]  
> Đặt biến cố lịch sử trước thời điểm $m$ là:  
>  
> $$  
> H_{<m} = \{X_0 = i_0, X_1 = i_1, \dots, X_{m-1} = i_{m-1}\}.  
> $$  
>  
> **1. Chứng minh dạng đồng thời.** Xét một quỹ đạo cụ thể từ $m$ đến $n$ với các trạng thái $k_{m+1}, \dots, k_{n-1} \in E$ và $k_n \in E$.  
>  
> Áp dụng định nghĩa xác suất có điều kiện:  
>  
> $$  
> \mathbb{P}(X_{m+1} = k_{m+1}, \dots, X_n = k_n \mid X_m = k, H_{<m}) = \frac{\mathbb{P}(H_{<m}, X_m = k, X_{m+1} = k_{m+1}, \dots, X_n = k_n)}{\mathbb{P}(H_{<m}, X_m = k)}.  
> $$  
>  
> Theo mệnh đề đặc trưng phân phối đồng thời của xích Markov, phân tích cả tử số và mẫu số thành dạng tích:  
> * Tử số là xác suất đồng thời từ bước $0$ đến bước $n$:  
>  
> $$  
> \lambda_{i_0} p_{i_0 i_1} \dots p_{i_{m-1} k} \cdot \left( p_{k k_{m+1}} p_{k_{m+1} k_{m+2}} \dots p_{k_{n-1} k_n} \right).  
> $$  
>  
> * Mẫu số là xác suất đồng thời từ bước $0$ đến bước $m$:  
>  
> $$  
> \lambda_{i_0} p_{i_0 i_1} \dots p_{i_{m-1} k}.  
> $$  
>  
> Chia tử số cho mẫu số, cụm tích lịch sử $\lambda_{i_0} p_{i_0 i_1} \dots p_{i_{m-1} k}$ bị triệt tiêu hoàn toàn:  
>  
> $$  
> \mathbb{P}(X_{m+1} = k_{m+1}, \dots, X_n = k_n \mid X_m = k, H_{<m}) = p_{k k_{m+1}} p_{k_{m+1} k_{m+2}} \dots p_{k_{n-1} k_n}.  
> $$  
>  
> Biểu thức vế phải hoàn toàn không phụ thuộc vào trạng thái quá khứ $(i_0, \dots, i_{m-1})$.  
>  
> **2. Chứng minh dạng một thời điểm.** Để thu gọn về duy nhất trạng thái tương lai $X_n = j$, áp dụng mệnh đề phân phối biên qua phép lấy tổng hệ đầy đủ trên tất cả các trạng thái trung gian $k_{m+1}, \dots, k_{n-1} \in E$ (với $k_n = j$):  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_m = k, H_{<m}) = \sum_{k_{m+1} \in E} \dots \sum_{k_{n-1} \in E} p_{k k_{m+1}} p_{k_{m+1} k_{m+2}} \dots p_{k_{n-1} j}.  
> $$  
>  
> Mặt khác, áp dụng cùng phép phân tích tỉ số xác suất có điều kiện cho riêng hai thời điểm $m$ và tương lai (tức không điều kiện theo quá khứ):  
>  
> $$  
> \mathbb{P}(X_{m+1} = k_{m+1}, \dots, X_n = j \mid X_m = k) = p_{k k_{m+1}} p_{k_{m+1} k_{m+2}} \dots p_{k_{n-1} j}.  
> $$  
>  
> Lấy tổng trên toàn bộ các trạng thái trung gian $k_{m+1}, \dots, k_{n-1} \in E$:  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_m = k) = \sum_{k_{m+1} \in E} \dots \sum_{k_{n-1} \in E} p_{k k_{m+1}} p_{k_{m+1} k_{m+2}} \dots p_{k_{n-1} j}.  
> $$  
>  
> Theo định nghĩa phép nhân $n-m$ ma trận liên tiếp, tổng trên bằng $(P^{n-m})_{kj}$. Do đó:  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_m = k, X_{m-1} = i_{m-1}, \dots, X_0 = i_0) = \mathbb{P}(X_n = j \mid X_m = k) = (P^{n-m})_{kj}.  
> $$  
  
> [!prp] Tính chất Markov đối với Biến cố Quá khứ Tổng quát  
> Cho xích Markov $(X_n)_{n \ge 0}$ với không gian trạng thái đếm được $E$. Với thời điểm hiện tại $m \ge 0$, $\mathcal{F}_m = \sigma(X_0, \dots, X_m)$ biểu diễn toàn bộ thông tin lịch sử tính đến bước $m$.  
>  
> Khi đó, với mọi biến cố quá khứ $H \in \mathcal{F}_{m-1}$ (với quy ước $\mathcal{F}_{-1}$ là $\sigma$-đại số tầm thường) và mọi trạng thái hiện tại $k \in E$ sao cho $\mathbb{P}(H \cap \{X_m = k\}) > 0$, với mọi $n \ge 1$ và mọi trạng thái tương lai $j_1, \dots, j_n \in E$:  
>  
> $$  
> \mathbb{P}(X_{m+1} = j_1, \dots, X_{m+n} = j_n \mid X_m = k, \, H) = p_{k j_1} p_{j_1 j_2} \cdots p_{j_{n-1} j_n}.  
> $$  
>  
> Lấy tổng theo $j_1, \dots, j_{n-1}$, ta thu được trường hợp một thời điểm:  
>  
> $$  
> \mathbb{P}(X_{m+n} = j \mid X_m = k, \, H) = \mathbb{P}(X_{m+n} = j \mid X_m = k) = (P^n)_{kj}.  
> $$  
>  
> Nói cách khác, một khi trạng thái hiện tại $X_m = k$ đã được xác định, tương lai $(X_{m+1}, \dots, X_{m+n})$ hoàn toàn độc lập có điều kiện với mọi biến cố quá khứ $H$.  
  
> [!prf]  
> Biến cố quá khứ $H \in \sigma(X_0, \dots, X_{m-1})$ luôn biểu diễn được dưới dạng hợp đếm được của các biến cố sơ cấp dạng trụ:  
>  
> $$  
> H = \bigcup_{(i_0, \dots, i_{m-1}) \in K_H} \{X_0 = i_0, \dots, X_{m-1} = i_{m-1}\},  
> $$  
>  
> trong đó $K_H \subseteq E^m$ là tập hợp các chuỗi quỹ đạo quá khứ thỏa mãn $H$.  
>  
> Đặt $F = \{X_{m+1} = j_1, \dots, X_{m+n} = j_n\}$. Vì các biến cố trụ đôi một xung khắc, áp dụng công thức xác suất toàn phần cho biến cố đồng thời $F \cap \{X_m = k\} \cap H$:  
>  
> $$  
> \mathbb{P}(F, \, X_m = k, \, H) = \sum_{(i_0, \dots, i_{m-1}) \in K_H} \mathbb{P}(F, \, X_m = k, \, X_{m-1} = i_{m-1}, \dots, X_0 = i_0).  
> $$  
>  
> Theo Tính chất Markov tổng quát (dạng đồng thời), mỗi số hạng trong tổng được phân tích thành (các số hạng có $\mathbb{P}(X_m = k, X_{m-1} = i_{m-1}, \dots, X_0 = i_0) = 0$ hiển nhiên thỏa mãn đẳng thức $0 = 0$):  
>  
> $$  
> p_{k j_1} \cdots p_{j_{n-1} j_n} \cdot \mathbb{P}(X_m = k, \, X_{m-1} = i_{m-1}, \dots, X_0 = i_0).  
> $$  
>  
> Đưa thừa số chung $p_{k j_1} \cdots p_{j_{n-1} j_n}$ ra ngoài dấu tổng:  
>  
> $$  
> \mathbb{P}(F, \, X_m = k, \, H) = p_{k j_1} \cdots p_{j_{n-1} j_n} \sum_{(i_0, \dots, i_{m-1}) \in K_H} \mathbb{P}(X_m = k, \, X_{m-1} = i_{m-1}, \dots, X_0 = i_0) = p_{k j_1} \cdots p_{j_{n-1} j_n} \cdot \mathbb{P}(X_m = k, \, H).  
> $$  
>  
> Chia hai vế cho $\mathbb{P}(X_m = k, \, H) > 0$, ta thu được điều phải chứng minh. Trường hợp một thời điểm suy ra bằng cách lấy tổng theo các trạng thái trung gian, giống như chứng minh Tính chất Markov tổng quát.  
  
> [!prp] Chuyển trạng thái qua phân hoạch trung gian  
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất với không gian trạng thái đếm được $E$. Với các thời điểm $0 < m < n$ và hai trạng thái $i, j \in E$ sao cho $\mathbb{P}(X_0 = i) > 0$:  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_0 = i) = \sum_{k \in E} \mathbb{P}(X_m = k \mid X_0 = i)\mathbb{P}(X_n = j \mid X_m = k).  
> $$  
  
> [!prf]  
> Cố định thời điểm trung gian $m$ với $0 < m < n$.  
>  
> Họ các biến cố $\{X_m = k\}_{k \in E}$ lập thành một hệ đầy đủ của không gian mẫu $\Omega$.  
>  
> Áp dụng công thức xác suất toàn phần dạng có điều kiện cho biến cố mục tiêu $A = \{X_n = j\}$ trên hệ đầy đủ $\{X_m = k\}_{k \in E}$ với điều kiện $C = \{X_0 = i\}$:  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_0 = i) = \sum_{k \in E} \mathbb{P}(X_n = j \mid X_m = k, X_0 = i)\mathbb{P}(X_m = k \mid X_0 = i).  
> $$  
>  
> Theo mệnh đề tính chất Markov tổng quát, với thời điểm hiện tại là $m$, quá khứ tại thời điểm $0$ độc lập với tương lai tại thời điểm $n$:  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_m = k, X_0 = i) = \mathbb{P}(X_n = j \mid X_m = k).  
> $$  
>  
> Thay đẳng thức này vào tổng ở trên:  
>  
> $$  
> \mathbb{P}(X_n = j \mid X_0 = i) = \sum_{k \in E} \mathbb{P}(X_m = k \mid X_0 = i)\mathbb{P}(X_n = j \mid X_m = k).  
> $$  
  
> [!def] Xác suất chuyển sau $n$ bước và Phương trình Chapman – Kolmogorov  
> **Xác suất chuyển** (*transition probability*) từ trạng thái $i$ sang trạng thái $j$ sau $n$ bước được ký hiệu là:  
>  
> $$  
> p_{ij}^{(n)} = \mathbb{P}(X_n = j \mid X_0 = i) = \mathbb{P}(X_{m+n} = j \mid X_m = i).  
> $$  
>  
> Ma trận chuyển sau $n$ bước là $P^{(n)} = (p_{ij}^{(n)})_{i, j \in E}$ với quy ước $P^{(0)} = I$ (ma trận đơn vị).  
>  
> Với mọi số nguyên không âm $m, n \ge 0$ và mọi $i, j \in E$, **phương trình Chapman – Kolmogorov** phát biểu rằng:  
>  
> $$  
> p_{ij}^{(m+n)} = \sum_{k \in E} p_{ik}^{(m)} p_{kj}^{(n)}.  
> $$  
>  
> Dưới dạng ma trận:  
>  
> $$  
> P^{(m+n)} = P^{(m)} P^{(n)} \implies P^{(n)} = P^n.  
> $$  
  
> [!prf]  
> Cố định thời điểm trung gian $m$. Theo mệnh đề chuyển trạng thái qua phân hoạch trung gian, ta có:  
>  
> $$  
> p_{ij}^{(m+n)} = \sum_{k \in E} p_{ik}^{(m)} p_{kj}^{(n)}.  
> $$  
>  
> Biểu thức vế phải chính là định nghĩa của phần tử tại hàng $i$, cột $j$ trong tích hai ma trận $P^{(m)} P^{(n)}$, do đó:  
>  
> $$  
> P^{(m+n)} = P^{(m)} P^{(n)}.  
> $$  
>  
> Quy nạp toán học theo số bước $n$: với $n = 1$ ta có $P^{(1)} = P = P^1$. Giả sử $P^{(n-1)} = P^{n-1}$, khi đó chọn $m = 1$ trong đẳng thức trên:  
>  
> $$  
> P^{(n)} = P^{(1)} P^{(n-1)} = P \cdot P^{n-1} = P^n.  
> $$  
  
> [!prp] Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)  
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất với ma trận chuyển $P$. Với bất kỳ các thời điểm tăng dần $0 \le t_0 < t_1 < \dots < t_k$ và các trạng thái tương ứng $i_0, i_1, \dots, i_k \in E$:  
>  
> 1. Phân phối đồng thời có điều kiện khi xuất phát từ $X_{t_0} = i_0$:  
>  
> $$  
> \mathbb{P}(X_{t_1} = i_1, X_{t_2} = i_2, \dots, X_{t_k} = i_k \mid X_{t_0} = i_0) = p_{i_0 i_1}^{(t_1 - t_0)} p_{i_1 i_2}^{(t_2 - t_1)} \dots p_{i_{k-1} i_k}^{(t_k - t_{k-1})}.  
> $$  
>  
> 2. Đặc biệt với hai thời điểm $m < n$ và điểm xuất phát $X_0 = i$:  
>  
> $$  
> \mathbb{P}_i(X_m = k, \, X_n = j) = p_{ik}^{(m)} p_{kj}^{(n-m)}.  
> $$  
  
> [!prf]  
> 1. Áp dụng luật nhân xác suất có điều kiện:  
>  
> $$  
> \mathbb{P}\left(\bigcap_{r=1}^k \{X_{t_r} = i_r\} \;\middle|\; X_{t_0} = i_0\right) = \prod_{r=1}^k \mathbb{P}(X_{t_r} = i_r \mid X_{t_{r-1}} = i_{r-1}, \dots, X_{t_0} = i_0).  
> $$  
>  
> Áp dụng Tính chất Markov đối với Biến cố Quá khứ Tổng quát (trường hợp một thời điểm) cho từng nhân tử:  
>  
> $$  
> \mathbb{P}(X_{t_r} = i_r \mid X_{t_{r-1}} = i_{r-1}, \dots, X_{t_0} = i_0) = \mathbb{P}(X_{t_r} = i_r \mid X_{t_{r-1}} = i_{r-1}) = (P^{t_r - t_{r-1}})_{i_{r-1} i_r} = p_{i_{r-1} i_r}^{(t_r - t_{r-1})}.  
> $$  
>  
> Tích các xác suất chuyển này cho ta công thức mong muốn.  
>  
> 2. Áp dụng trực tiếp khẳng định 1 cho hai thời điểm $t_0 = 0, t_1 = m, t_2 = n$ với điều kiện $X_0 = i$:  
>  
> $$  
> \mathbb{P}_i(X_m = k, \, X_n = j) = \mathbb{P}(X_m = k \mid X_0 = i) \cdot \mathbb{P}(X_n = j \mid X_m = k, X_0 = i) = p_{ik}^{(m)} p_{kj}^{(n-m)}.  
> $$  
  
> [!prp] Tiến hóa phân phối trạng thái vô điều kiện  
> Cho $(X_n)_{n \ge 0}$ là xích Markov với phân phối ban đầu $\lambda = \lambda^{(0)}$ và ma trận chuyển $P$. Đặt $\lambda^{(n)} = (\lambda_j^{(n)} : j \in E)$ là vector hàng biểu diễn **phân phối vô điều kiện** (*unconditional distribution*) của biến ngẫu nhiên $X_n$, tức $\lambda_j^{(n)} = \mathbb{P}(X_n = j)$. Khi đó, với mọi $n \ge 0$:  
>  
> $$  
> \lambda_j^{(n)} = \sum_{i \in E} \lambda_i^{(0)} p_{ij}^{(n)} \iff \lambda^{(n)} = \lambda^{(0)} P^n.  
> $$  
  
> [!prf]  
> Xét biến cố $\{X_n = j\}$. Họ các biến cố xuất phát $\{X_0 = i\}_{i \in E}$ lập thành một hệ đầy đủ của không gian mẫu $\Omega$.  
>  
> Áp dụng công thức xác suất toàn phần trên hệ đầy đủ này:  
>  
> $$  
> \mathbb{P}(X_n = j) = \sum_{i \in E} \mathbb{P}(X_0 = i) \mathbb{P}(X_n = j \mid X_0 = i).  
> $$  
>  
> Theo định nghĩa phân phối ban đầu $\mathbb{P}(X_0 = i) = \lambda_i^{(0)}$ và xác suất chuyển sau $n$ bước $\mathbb{P}(X_n = j \mid X_0 = i) = p_{ij}^{(n)}$, ta có:  
>  
> $$  
> \lambda_j^{(n)} = \sum_{i \in E} \lambda_i^{(0)} p_{ij}^{(n)}.  
> $$  
>  
> Biểu thức vế phải chính là phần tử thứ $j$ của tích giữa vector hàng $\lambda^{(0)}$ và ma trận $P^{(n)} = P^n$. Do đó, viết dưới dạng vector ma trận:  
>  
> $$  
> \lambda^{(n)} = \lambda^{(0)} P^n.  
> $$


> [!prp] Phân phối trạng thái trung gian khi biết hai đầu mút (Markov Bridge)
> Cho xích Markov thuần nhất $(X_n)_{n \ge 0}$ trên không gian trạng thái $E$, với ma trận chuyển $P$.
>
> Với ba thời điểm $0 \le a < b < c$ và các trạng thái $i,k,j \in E$, giả sử $p_{ij}^{(c-a)} > 0$. Khi đó:
>
> $$
> \mathbb{P}(X_b=k \mid X_a=i,X_c=j)
> =
> \frac{
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}
> }{
> p_{ij}^{(c-a)}
> }.
> $$
>
> Công thức này cho phép xác định xác suất xích ở trạng thái trung gian $k$ tại thời điểm $b$, khi đã biết trạng thái xuất phát $i$ tại thời điểm $a$ và trạng thái kết thúc $j$ tại thời điểm $c$.
>
> **Lưu ý:** Đây là xác suất có điều kiện trên cả quá khứ và tương lai, nên không thể trực tiếp bỏ điều kiện $X_c=j$ bằng tính Markov.

> [!prf]
> **Bước 1. Áp dụng định nghĩa xác suất có điều kiện.**
>
> Theo định nghĩa:
>
> $$
> \mathbb{P}(A \mid B)
> =
> \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)},
> \qquad \mathbb{P}(B)>0.
> $$
>
> Đặt $A=\{X_b=k\}$ và $B=\{X_a=i,X_c=j\}$. Khi đó:
>
> $$
> \begin{aligned}
> &\mathbb{P}(X_b=k \mid X_a=i,X_c=j)\\
> &=
> \frac{
> \mathbb{P}(X_a=i,X_b=k,X_c=j)
> }{
> \mathbb{P}(X_a=i,X_c=j)
> }.
> \end{aligned}
> $$
>
> **Bước 2. Áp dụng luật nhân xác suất.**
>
> Phân tích tử số:
>
> $$
> \begin{aligned}
> &\mathbb{P}(X_a=i,X_b=k,X_c=j)\\
> &=
> \mathbb{P}(X_a=i)
> \mathbb{P}(X_b=k,X_c=j \mid X_a=i).
> \end{aligned}
> $$
>
> Tương tự, mẫu số:
>
> $$
> \begin{aligned}
> &\mathbb{P}(X_a=i,X_c=j)\\
> &=
> \mathbb{P}(X_a=i)
> \mathbb{P}(X_c=j \mid X_a=i).
> \end{aligned}
> $$
>
> Vì $\mathbb{P}(X_a=i,X_c=j)>0$, ta có $\mathbb{P}(X_a=i)>0$ và có thể rút gọn:
>
> $$
> \begin{aligned}
> &\mathbb{P}(X_b=k \mid X_a=i,X_c=j)\\
> &=
> \frac{
> \mathbb{P}(X_b=k,X_c=j \mid X_a=i)
> }{
> \mathbb{P}(X_c=j \mid X_a=i)
> }.
> \end{aligned}
> $$
>
> **Bước 3. Áp dụng mệnh đề Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance).**
>
> Theo mệnh đề trong note:
>
> $$
> \begin{aligned}
> &\mathbb{P}(X_b=k,X_c=j \mid X_a=i)\\
> &=
> \mathbb{P}(X_b=k \mid X_a=i)\\
> &\quad\cdot
> \mathbb{P}(X_c=j \mid X_b=k,X_a=i).
> \end{aligned}
> $$
>
> Theo tính Markov, khi đã biết $X_b=k$, trạng thái tương lai $X_c$ không còn phụ thuộc vào trạng thái quá khứ $X_a=i$:
>
> $$
> \mathbb{P}(X_c=j \mid X_b=k,X_a=i)
> =
> \mathbb{P}(X_c=j \mid X_b=k).
> $$
>
> Theo định nghĩa xác suất chuyển nhiều bước:
>
> $$
> \mathbb{P}(X_b=k \mid X_a=i)
> =
> p_{ik}^{(b-a)}
> $$
>
> và
>
> $$
> \mathbb{P}(X_c=j \mid X_b=k)
> =
> p_{kj}^{(c-b)}.
> $$
>
> Do đó:
>
> $$
> \mathbb{P}(X_b=k,X_c=j \mid X_a=i)
> =
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}.
> $$
>
> Đẳng thức này vẫn đúng khi một trạng thái trung gian có xác suất bằng $0$, nhờ công thức phân phối đồng thời trong mệnh đề đã nêu.
>
> **Bước 4. Tính mẫu số bằng xác suất chuyển nhiều bước.**
>
> Theo định nghĩa:
>
> $$
> \mathbb{P}(X_c=j \mid X_a=i)
> =
> p_{ij}^{(c-a)}.
> $$
>
> **Bước 5. Kết hợp tử số và mẫu số.**
>
> Thay các kết quả vào biểu thức ở Bước 2:
>
> $$
> \mathbb{P}(X_b=k \mid X_a=i,X_c=j)
> =
> \frac{
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}
> }{
> p_{ij}^{(c-a)}
> }.
> $$
>
> Điều phải chứng minh.

> [!rem] Liên hệ với phương trình Chapman–Kolmogorov
> Theo phương trình Chapman–Kolmogorov:
>
> $$
> p_{ij}^{(c-a)}
> =
> \sum_{k \in E}
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}.
> $$
>
> Do đó, cộng xác suất Markov Bridge theo tất cả các trạng thái trung gian:
>
> $$
> \begin{aligned}
> &\sum_{k \in E}
> \mathbb{P}(X_b=k \mid X_a=i,X_c=j)\\
> &=
> \frac{
> \displaystyle\sum_{k \in E}
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}
> }{
> p_{ij}^{(c-a)}
> }\\
> &=1.
> \end{aligned}
> $$
>
> Như vậy, công thức Markov Bridge xác định một phân phối xác suất hợp lệ trên các trạng thái trung gian.
>
> **Mở rộng cho tập trạng thái:** Với $A \subseteq E$:
>
> $$
> \mathbb{P}(X_b \in A \mid X_a=i,X_c=j)
> =
> \frac{
> \displaystyle\sum_{k \in A}
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}
> }{
> p_{ij}^{(c-a)}
> }.
> $$


> [!prp] Tính độc lập có điều kiện của các đoạn đường đi (Conditional Independence of Markov Segments)
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất với ma trận chuyển $P$. Xét các thời điểm $0 \le t_0 < t_1 < \dots < t_r$ và các trạng thái $i_0, i_1, \dots, i_r \in E$.
>
> Đặt biến cố:
>
> $$
> B = \bigcap_{s=0}^{r} \{X_{t_s} = i_s\},
> \qquad \mathbb{P}(B) > 0.
> $$
>
> Với mỗi $s = 1, \dots, r$, gọi $A_s$ là biến cố chỉ phụ thuộc vào các trạng thái tại những thời điểm nằm giữa $t_{s-1}$ và $t_s$.
>
> Khi đó, các biến cố $A_1, \dots, A_r$ độc lập có điều kiện khi biết $B$, và:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(\bigcap_{s=1}^{r} A_s \mid B\right)\\
> &=
> \prod_{s=1}^{r}
> \mathbb{P}\left(
> A_s \mid X_{t_{s-1}} = i_{s-1},
> X_{t_s} = i_s
> \right).
> \end{aligned}
> $$
>
> Nếu $A_{r+1}$ chỉ phụ thuộc vào các trạng thái sau thời điểm $t_r$, thì:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> \bigcap_{s=1}^{r+1} A_s \mid B
> \right)\\
> &=
> \left[
> \prod_{s=1}^{r}
> \mathbb{P}\left(
> A_s \mid X_{t_{s-1}} = i_{s-1},
> X_{t_s} = i_s
> \right)
> \right]\\
> &\quad\cdot
> \mathbb{P}(A_{r+1} \mid X_{t_r} = i_r).
> \end{aligned}
> $$
>
> Mỗi đoạn giữa hai mốc đã biết có phân phối có điều kiện tương ứng với một Markov Bridge. Đoạn sau mốc cuối cùng tuân theo phân phối chuyển thông thường.

> [!prf]
> 1. Trước hết, xét trường hợp mỗi đoạn chứa một thời điểm trung gian $u_s$, với $t_{s-1} < u_s < t_s$. Đặt $A_s = \{X_{u_s} = k_s\}$.
>
> Theo định nghĩa xác suất có điều kiện:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> \bigcap_{s=1}^{r} A_s \mid B
> \right)\\
> &=
> \frac{
> \mathbb{P}\left(B \cap \bigcap_{s=1}^{r} A_s\right)
> }{
> \mathbb{P}(B)
> }.
> \end{aligned}
> $$
>
> 2. Áp dụng mệnh đề *Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)* cho dãy thời điểm $t_0 < u_1 < t_1 < \dots < u_r < t_r$:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> B \cap \bigcap_{s=1}^{r} A_s
> \right)\\
> &=
> \mathbb{P}(X_{t_0} = i_0)
> \prod_{s=1}^{r}
> p_{i_{s-1}k_s}^{(u_s-t_{s-1})}
> p_{k_si_s}^{(t_s-u_s)}.
> \end{aligned}
> $$
>
> Tương tự, phân phối đồng thời của các trạng thái tại những mốc đã biết là:
>
> $$
> \mathbb{P}(B)
> =
> \mathbb{P}(X_{t_0} = i_0)
> \prod_{s=1}^{r}
> p_{i_{s-1}i_s}^{(t_s-t_{s-1})}.
> $$
>
> 3. Thay hai biểu thức vào định nghĩa xác suất có điều kiện và rút gọn nhân tử $\mathbb{P}(X_{t_0} = i_0)$:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> \bigcap_{s=1}^{r} A_s \mid B
> \right)\\
> &=
> \prod_{s=1}^{r}
> \frac{
> p_{i_{s-1}k_s}^{(u_s-t_{s-1})}
> p_{k_si_s}^{(t_s-u_s)}
> }{
> p_{i_{s-1}i_s}^{(t_s-t_{s-1})}
> }.
> \end{aligned}
> $$
>
> Theo công thức Markov Bridge, mỗi nhân tử trong tích bằng:
>
> $$
> \begin{aligned}
> &\frac{
> p_{i_{s-1}k_s}^{(u_s-t_{s-1})}
> p_{k_si_s}^{(t_s-u_s)}
> }{
> p_{i_{s-1}i_s}^{(t_s-t_{s-1})}
> }\\
> &=
> \mathbb{P}\left(
> X_{u_s} = k_s
> \mid X_{t_{s-1}} = i_{s-1},
> X_{t_s} = i_s
> \right).
> \end{aligned}
> $$
>
> Suy ra:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> X_{u_1} = k_1, \dots, X_{u_r} = k_r
> \mid B
> \right)\\
> &=
> \prod_{s=1}^{r}
> \mathbb{P}\left(
> X_{u_s} = k_s
> \mid X_{t_{s-1}} = i_{s-1},
> X_{t_s} = i_s
> \right).
> \end{aligned}
> $$
>
> 4. Nếu mỗi đoạn chứa nhiều thời điểm trung gian, áp dụng cùng phép phân tích cho phân phối đồng thời của các trạng thái trong đoạn đó.
>
> Với $t_{s-1} < u_{s,1} < \dots < u_{s,q_s} < t_s$, ta có:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> X_{u_{s,1}} = k_{s,1}, \dots,
> X_{u_{s,q_s}} = k_{s,q_s}
> \mid X_{t_{s-1}} = i_{s-1},
> X_{t_s} = i_s
> \right)\\
> &=
> \frac{
> p_{i_{s-1}k_{s,1}}^{(u_{s,1}-t_{s-1})}
> }{
> p_{i_{s-1}i_s}^{(t_s-t_{s-1})}
> }\\
> &\quad\cdot
> \left[
> \prod_{h=2}^{q_s}
> p_{k_{s,h-1}k_{s,h}}^{(u_{s,h}-u_{s,h-1})}
> \right]
> p_{k_{s,q_s}i_s}^{(t_s-u_{s,q_s})}.
> \end{aligned}
> $$
>
> Lấy tổng trên các cấu hình trạng thái thỏa mãn $A_s$, ta thu được công thức cho các biến cố phụ thuộc vào nhiều thời điểm trung gian.
>
> 5. Cuối cùng, xét biến cố $A_{r+1}$ chỉ phụ thuộc vào các trạng thái sau $t_r$.
>
> Theo mệnh đề *Tính chất Markov đối với Biến cố Quá khứ Tổng quát*, phân phối tương lai khi biết $X_{t_r} = i_r$ không phụ thuộc vào lịch sử trước thời điểm $t_r$.
>
> Áp dụng luật nhân xác suất có điều kiện:
>
> $$
> \begin{aligned}
> &\mathbb{P}\left(
> \bigcap_{s=1}^{r+1} A_s \mid B
> \right)\\
> &=
> \mathbb{P}\left(
> \bigcap_{s=1}^{r} A_s \mid B
> \right)
> \mathbb{P}(A_{r+1} \mid X_{t_r} = i_r).
> \end{aligned}
> $$
>
> Thay kết quả đã chứng minh ở trên vào đẳng thức này, ta thu được công thức mở rộng.
>
> Điều phải chứng minh.

> [!exm] Phân phối đồng thời có điều kiện qua nhiều thời điểm
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất trên không gian trạng thái $E = \{1,2,3\}$ với ma trận chuyển:
>
> $$
> P =
> \begin{pmatrix}
> 0.4 & 0.1 & 0.5\\
> 0.4 & 0 & 0.6\\
> 0 & 0.4 & 0.6
> \end{pmatrix}.
> $$
>
> Giả sử $\mathbb{P}(X_1 = 1) > 0$. Tính xác suất:
>
> $$
> \mathbb{P}(
> X_6 = 1, X_{10} = 2, X_3 = 3
> \mid X_8 = 3, X_1 = 1, X_4 = 2
> ).
> $$
>
> **Lời giải.**
>
> 1. Sắp xếp các thời điểm theo thứ tự tăng dần:
>
> $$
> 1 < 3 < 4 < 6 < 8 < 10.
> $$
>
> Các trạng thái đã biết trong biến cố điều kiện là $X_1 = 1$, $X_4 = 2$ và $X_8 = 3$. Theo đó, đường đi được chia thành ba đoạn:
>
> - Đoạn $1 < 3 < 4$ chứa trạng thái trung gian $X_3 = 3$.
> - Đoạn $4 < 6 < 8$ chứa trạng thái trung gian $X_6 = 1$.
> - Đoạn $8 < 10$ chứa trạng thái tương lai $X_{10} = 2$.
>
> Áp dụng mệnh đề *Tính độc lập có điều kiện của các đoạn đường đi*, xác suất cần tính được phân tích thành:
>
> $$
> \begin{aligned}
> &\mathbb{P}(
> X_3 = 3, X_6 = 1, X_{10} = 2
> \mid X_1 = 1, X_4 = 2, X_8 = 3
> )\\
> &=
> \mathbb{P}(X_3 = 3 \mid X_1 = 1, X_4 = 2)\\
> &\quad\cdot
> \mathbb{P}(X_6 = 1 \mid X_4 = 2, X_8 = 3)\\
> &\quad\cdot
> \mathbb{P}(X_{10} = 2 \mid X_8 = 3).
> \end{aligned}
> $$
>
> Ký hiệu ba nhân tử ở vế phải lần lượt là $A$, $B$ và $C$.
>
> 2. Xét xác suất $A = \mathbb{P}(X_3 = 3 \mid X_1 = 1, X_4 = 2)$.
>
> Theo mệnh đề *Phân phối trạng thái trung gian khi biết hai đầu mút (Markov Bridge)*, với $a < b < c$:
>
> $$
> \mathbb{P}(X_b = k \mid X_a = i, X_c = j)
> =
> \frac{
> p_{ik}^{(b-a)}p_{kj}^{(c-b)}
> }{
> p_{ij}^{(c-a)}
> },
> $$
>
> với điều kiện $p_{ij}^{(c-a)} > 0$.
>
> Áp dụng công thức cho $a = 1$, $b = 3$, $c = 4$ và $i = 1$, $k = 3$, $j = 2$:
>
> $$
> \begin{aligned}
> A
> &= \mathbb{P}(X_3 = 3 \mid X_1 = 1, X_4 = 2)\\
> &= \frac{
> p_{13}^{(3-1)}p_{32}^{(4-3)}
> }{
> p_{12}^{(4-1)}
> }\\
> &= \frac{p_{13}^{(2)}p_{32}}{p_{12}^{(3)}}.
> \end{aligned}
> $$
>
> Theo phương trình Chapman – Kolmogorov, ma trận chuyển sau $n$ bước thỏa mãn $P^{(n)} = P^n$. Nhân ma trận chuyển $P$ cho kết quả:
>
> $$
> P^2 =
> \begin{pmatrix}
> 0.20 & 0.24 & 0.56\\
> 0.16 & 0.28 & 0.56\\
> 0.16 & 0.24 & 0.60
> \end{pmatrix},
> $$
>
> $$
> P^3 =
> \begin{pmatrix}
> 0.176 & 0.244 & 0.580\\
> 0.176 & 0.240 & 0.584\\
> 0.160 & 0.256 & 0.584
> \end{pmatrix}.
> $$
>
> Từ các ma trận trên, ta xác định được $p_{13}^{(2)} = 0.56$, $p_{12}^{(3)} = 0.244$ và $p_{32} = 0.4$. Thay vào công thức Markov Bridge:
>
> $$
> \begin{aligned}
> A
> &= \frac{0.56 \cdot 0.4}{0.244}\\
> &= \frac{56}{61}\\
> &\approx 0.91803.
> \end{aligned}
> $$
>
> 3. Xét xác suất $B = \mathbb{P}(X_6 = 1 \mid X_4 = 2, X_8 = 3)$.
>
> Tiếp tục áp dụng công thức Markov Bridge với $a = 4$, $b = 6$, $c = 8$ và $i = 2$, $k = 1$, $j = 3$:
>
> $$
> \begin{aligned}
> B
> &= \mathbb{P}(X_6 = 1 \mid X_4 = 2, X_8 = 3)\\
> &= \frac{
> p_{21}^{(6-4)}p_{13}^{(8-6)}
> }{
> p_{23}^{(8-4)}
> }\\
> &= \frac{p_{21}^{(2)}p_{13}^{(2)}}{p_{23}^{(4)}}.
> \end{aligned}
> $$
>
> Từ $P^2$, ta xác định được $p_{21}^{(2)} = 0.16$ và $p_{13}^{(2)} = 0.56$.
>
> Để tính $p_{23}^{(4)}$, áp dụng phương trình Chapman – Kolmogorov:
>
> $$
> p_{ij}^{(m+n)}
> =
> \sum_{k \in E}
> p_{ik}^{(m)}p_{kj}^{(n)}.
> $$
>
> Chọn $i = 2$, $j = 3$ và $m = n = 2$. Phân hoạch theo trạng thái trung gian sau hai bước:
>
> $$
> \begin{aligned}
> p_{23}^{(4)}
> &= \sum_{k=1}^{3}p_{2k}^{(2)}p_{k3}^{(2)}\\
> &= p_{21}^{(2)}p_{13}^{(2)}
> +p_{22}^{(2)}p_{23}^{(2)}
> +p_{23}^{(2)}p_{33}^{(2)}\\
> &= 0.16(0.56)+0.28(0.56)+0.56(0.60)\\
> &= 0.5824.
> \end{aligned}
> $$
>
> Thay các xác suất chuyển vào biểu thức của $B$:
>
> $$
> \begin{aligned}
> B
> &= \frac{0.16 \cdot 0.56}{0.5824}\\
> &= \frac{14}{91}\\
> &\approx 0.15385.
> \end{aligned}
> $$
>
> 4. Xét xác suất $C = \mathbb{P}(X_{10} = 2 \mid X_8 = 3)$.
>
> Vì thời điểm 10 nằm sau mốc cuối cùng đã biết, áp dụng định nghĩa xác suất chuyển sau $n$ bước:
>
> $$
> p_{ij}^{(n)}
> =
> \mathbb{P}(X_{m+n} = j \mid X_m = i).
> $$
>
> Với $m = 8$, $n = 2$, $i = 3$ và $j = 2$:
>
> $$
> \begin{aligned}
> C
> &= \mathbb{P}(X_{10} = 2 \mid X_8 = 3)\\
> &= p_{32}^{(2)}.
> \end{aligned}
> $$
>
> Áp dụng phương trình Chapman – Kolmogorov với $m = n = 1$:
>
> $$
> \begin{aligned}
> p_{32}^{(2)}
> &= \sum_{k=1}^{3}p_{3k}p_{k2}\\
> &= p_{31}p_{12}+p_{32}p_{22}+p_{33}p_{32}\\
> &= 0(0.1)+0.4(0)+0.6(0.4)\\
> &= 0.24.
> \end{aligned}
> $$
>
> Vì vậy, $C = 0.24$.
>
> 5. Thay ba xác suất thành phần vào công thức phân tích ở bước 1:
>
> $$
> \begin{aligned}
> &\mathbb{P}(
> X_6 = 1, X_{10} = 2, X_3 = 3
> \mid X_8 = 3, X_1 = 1, X_4 = 2
> )\\
> &= A \cdot B \cdot C\\
> &= \frac{56}{61}\cdot\frac{14}{91}\cdot0.24\\
> &\approx 0.033897.
> \end{aligned}
> $$
>
> Xác suất cần tìm xấp xỉ $0.033897$.
>
> 6. Kiểm chứng kết quả bằng định nghĩa xác suất có điều kiện và mệnh đề *Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)*.
>
> Theo định nghĩa xác suất có điều kiện:
>
> $$
> \mathbb{P}(A \mid B)
> =
> \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}.
> $$
>
> Áp dụng cho biến cố cần tính:
>
> $$
> \begin{aligned}
> &\mathbb{P}(
> X_3 = 3, X_6 = 1, X_{10} = 2
> \mid X_1 = 1, X_4 = 2, X_8 = 3
> )\\
> &=
> \frac{
> \mathbb{P}(
> X_1 = 1, X_3 = 3, X_4 = 2,
> X_6 = 1, X_8 = 3, X_{10} = 2
> )
> }{
> \mathbb{P}(X_1 = 1, X_4 = 2, X_8 = 3)
> }.
> \end{aligned}
> $$
>
> Theo mệnh đề *Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)*, tử số được phân tích thành:
>
> $$
> \begin{aligned}
> &\mathbb{P}(
> X_1 = 1, X_3 = 3, X_4 = 2,
> X_6 = 1, X_8 = 3, X_{10} = 2
> )\\
> &=
> \mathbb{P}(X_1 = 1)
> p_{13}^{(2)}p_{32}
> p_{21}^{(2)}p_{13}^{(2)}p_{32}^{(2)}.
> \end{aligned}
> $$
>
> Áp dụng cùng mệnh đề cho các mốc thời gian $1 < 4 < 8$, mẫu số bằng:
>
> $$
> \begin{aligned}
> &\mathbb{P}(X_1 = 1, X_4 = 2, X_8 = 3)\\
> &=
> \mathbb{P}(X_1 = 1)
> p_{12}^{(3)}p_{23}^{(4)}.
> \end{aligned}
> $$
>
> Rút gọn nhân tử $\mathbb{P}(X_1 = 1)$ và nhóm các xác suất chuyển:
>
> $$
> \begin{aligned}
> &\frac{
> p_{13}^{(2)}p_{32}
> p_{21}^{(2)}p_{13}^{(2)}p_{32}^{(2)}
> }{
> p_{12}^{(3)}p_{23}^{(4)}
> }\\
> &=
> \frac{p_{13}^{(2)}p_{32}}{p_{12}^{(3)}}
> \cdot
> \frac{p_{21}^{(2)}p_{13}^{(2)}}{p_{23}^{(4)}}
> \cdot p_{32}^{(2)}\\
> &= A \cdot B \cdot C\\
> &\approx 0.033897.
> \end{aligned}
> $$
>
> Kết quả trùng với phương pháp phân tích thành các Markov Bridge.
