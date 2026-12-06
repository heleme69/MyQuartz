
# Định nghĩa Phân phối dừng  
  
> [!rem] Ký hiệu  
> Không gian trạng thái $E$ (đếm được); các trạng thái ký hiệu bằng chỉ số $i, j, k \in E$.  
>  
> Ma trận chuyển $P = (p_{ij})_{i,j \in E}$, với $p_{ij}^{(n)} = \mathbb{P}(X_n = j \mid X_0 = i)$.  
>  
> $\mathbb{P}_i(\cdot) = \mathbb{P}(\cdot \mid X_0 = i)$, $\mathbb{E}_i[\cdot] = \mathbb{E}[\cdot \mid X_0 = i]$.  
>  
> Một *độ đo* (*measure*) trên $E$ là một vector hàng $\mu = (\mu_i)_{i \in E}$ với $\mu_i \ge 0$; một *phân phối* (*distribution*) là độ đo có tổng bằng 1. Phép nhân $\mu P$ hiểu theo hàng: $(\mu P)_j = \sum_{i \in E} \mu_i p_{ij}$.  
  
> [!def] Độ đo bất biến và phân phối dừng  
> Giả sử $\mu$ là một độ đo dương trên $E$ sao cho $\mu_i < \infty$ với mọi $i \in E$ và $\mu \not\equiv 0$. $\mu$ được gọi là **độ đo bất biến** (*invariant measure*) hay **độ đo dừng** (*stationary measure*) nếu:  
>  
> $$  
> \mu = \mu P,  
> $$  
>  
> hay tương đương:  
>  
> $$  
> \forall j \in E, \quad \mu_j = \sum_{i \in E} \mu_i p_{ij}.  
> $$  
>  
> Một độ đo dừng được gọi là **phân phối dừng** (*stationary distribution*) nếu $\sum_{i \in E} \mu_i = 1$.  
>  
> Theo quy nạp ma trận, $\mu = \mu P \implies \mu = \mu P^n$ với mọi $n \ge 1$. Do đó, nếu *phân phối ban đầu* $\lambda$ là phân phối dừng thì $\lambda^{(n)} = \lambda P^n = \lambda$, tức:  
>  
> $$  
> \forall j \in E, \quad \mathbb{P}[X_n = j] = \mathbb{P}[X_0 = j], \quad \forall n \ge 0.  
> $$  
>  
> Phân phối một chiều của xích *không đổi theo thời gian*.  
  
> [!rem] Độ đo bất biến so với phân phối dừng  
> 1. Với không gian trạng thái hữu hạn, một độ đo bất biến luôn chuẩn hoá được thành phân phối dừng (vì tổng $0 < \sum_{i \in E} \mu_i < \infty$).  
> 2. Với không gian vô hạn, có thể tồn tại độ đo bất biến nhưng $\sum_{i \in E} \mu_i = \infty$ (không chuẩn hoá được). Khi xích bất khả quy và tái diễn, đây chính là tình huống *tái diễn bằng không* (*null recurrent*): xích có độ đo dừng mà không có phân phối dừng.  
> 3. Độ đo bất biến (khi tồn tại và duy nhất sai khác hằng số) chỉ xác định đến một hằng số nhân dương: nếu $\mu$ bất biến thì $c\mu$ cũng bất biến với mọi $c > 0$.  
  
> [!prf] Chứng minh  
> **1. Chuẩn hóa độ đo trên không gian hữu hạn:**  
> Giả sử không gian trạng thái $E$ hữu hạn và $\mu = (\mu_i)_{i \in E}$ là một độ đo bất biến, tức $\mu = \mu P$ với $\mu_i \ge 0$ và $\mu \not\equiv 0$.  
> Vì $E$ hữu hạn và $\mu_i < \infty$ với mọi $i \in E$, ta có tổng:  
>  
> $$  
> S = \sum_{i \in E} \mu_i < \infty.  
> $$  
>  
> Hơn nữa, do $\mu \not\equiv 0$ và $\mu_i \ge 0$ nên $S > 0$. Đặt $\pi_i = \frac{\mu_i}{S}$ với mọi $i \in E$. Ta kiểm tra hai điều kiện của phân phối dừng:  
> - Tính phân phối xác suất:  
>  
> $$  
> \sum_{j \in E} \pi_j = \sum_{j \in E} \frac{\mu_j}{S} = \frac{1}{S} \sum_{j \in E} \mu_j = \frac{S}{S} = 1.  
> $$  
>  
> - Tính bất biến: Do phép nhân ma trận có tính phân phối đối với nhân vô hướng:  
>  
> $$  
> \pi P = \left(\frac{1}{S} \mu\right) P = \frac{1}{S} (\mu P) = \frac{1}{S} \mu = \pi.  
> $$  
>  
> Do đó, $\pi$ là một phân phối dừng.  
>  
> **2. Tồn tại độ đo dừng nhưng không có phân phối dừng trên không gian vô hạn:**  
> Xét ví dụ bước ngẫu nhiên đối xứng đơn giản trên $E = \mathbb{Z}$: từ mỗi trạng thái $i$, xích chuyển sang $i-1$ hoặc $i+1$ với xác suất bằng nhau $p_{i, i-1} = p_{i, i+1} = \frac{1}{2}$.  
> Chọn độ đo $\mu$ với $\mu_i = 1$ với mọi $i \in \mathbb{Z}$. Khi đó:  
>  
> $$  
> (\mu P)_j = \sum_{i \in \mathbb{Z}} \mu_i p_{ij} = \mu_{j-1} p_{j-1, j} + \mu_{j+1} p_{j+1, j} = 1 \cdot \frac{1}{2} + 1 \cdot \frac{1}{2} = 1 = \mu_j, \quad \forall j \in \mathbb{Z}.  
> $$  
>  
> Vậy $\mu$ là một độ đo bất biến. Tuy nhiên:  
>  
> $$  
> \sum_{i \in \mathbb{Z}} \mu_i = \sum_{i \in \mathbb{Z}} 1 = \infty.  
> $$  
>  
> Do tổng phân kỳ ra vô cùng, không tồn tại bất kỳ hằng số nhân dương $c > 0$ nào để $\sum_{i \in \mathbb{Z}} (c\mu_i) = 1$. Do xích này bất khả quy và tái diễn, mọi độ đo dừng đều tỷ lệ với $\mu$ (theo Định lý Tính duy nhất của Độ đo dừng ở phần sau), kéo theo xích không có bất kỳ phân phối dừng nào (trường hợp tái diễn bằng không).  
>  
> **3. Tính bất biến khi nhân với một hằng số dương:**  
> Giả sử $\mu$ thỏa mãn phương trình cân bằng $\mu = \mu P$. Với mọi hằng số $c > 0$, xét vector $v = c\mu$:  
> - Với mọi $i \in E$, $v_i = c\mu_i \ge 0$ và $v_i < \infty$. Do $\mu \not\equiv 0$ và $c > 0$ nên $v \not\equiv 0$.  
> - Xét phương trình nhân ma trận:  
>  
> $$  
> v P = (c\mu) P = c(\mu P) = c\mu = v.  
> $$  
>  
> Suy ra $c\mu$ cũng là một độ đo bất biến.  
  
> [!exm] Công thức tổng quát cho xích 2 trạng thái  
> Xét xích Markov trên không gian trạng thái $E = \{1, 2\}$ với ma trận chuyển:  
>  
> $$  
> P = \begin{pmatrix} 1 - a & a \\ b & 1 - b \end{pmatrix}, \quad 0 < a, b \le 1.  
> $$  
>  
> Gọi phân phối dừng là $\pi = (\pi_1, \pi_2)$. Từ phương trình cân bằng $\pi = \pi P$:  
>  
> $$  
> \pi_1 = (1 - a)\pi_1 + b\pi_2 \iff a\pi_1 = b\pi_2.  
> $$  
>  
> Kết hợp với điều kiện chuẩn hóa $\pi_1 + \pi_2 = 1$:  
>  
> $$  
> \pi = \left(\frac{b}{a + b}, \, \frac{a}{a + b}\right).  
> $$  
>  
> **Ví dụ cụ thể:**  
> Cho ma trận chuyển:  
>  
> $$  
> P = \begin{pmatrix} \frac{3}{4} & \frac{1}{4} \\ \frac{1}{2} & \frac{1}{2} \end{pmatrix}.  
> $$  
>  
> Ở đây $a = \frac{1}{4}$ và $b = \frac{1}{2}$. Áp dụng công thức trên:  
>  
> $$  
> \pi_1 = \frac{\frac{1}{2}}{\frac{1}{4} + \frac{1}{2}} = \frac{2}{3}, \quad \pi_2 = \frac{\frac{1}{4}}{\frac{1}{4} + \frac{1}{2}} = \frac{1}{3}.  
> $$  
>  
> Vậy phân phối dừng là $\pi = \left(\frac{2}{3}, \frac{1}{3}\right)$.  
>  
> Trừ trường hợp suy biến $a = b = 0$ (hai trạng thái cô lập, không giao tiếp), xích Markov 2 trạng thái luôn có duy nhất một phân phối dừng.  
  
> [!prp] Phương trình cân bằng dòng (Flux balance equations)  
> Cho xích Markov với không gian trạng thái $E$ và ma trận xác suất chuyển $P = (p_{ij})_{i,j \in E}$. Khi đó, một phân phối $\lambda = (\lambda_j)_{j \in E}$ là phân phối dừng (tức $\lambda = \lambda P$) khi và chỉ khi thỏa mãn **phương trình cân bằng dòng**:  
>  
> $$  
> \lambda_j \sum_{k \neq j} p_{jk} = \sum_{i \neq j} \lambda_i p_{ij}, \quad \forall j \in E.  
> $$  
>  
> Trong đó:  
> - **Vế trái** $\lambda_j \sum_{k \neq j} p_{jk}$: Biểu diễn tổng lượng xác suất (dòng xác suất) rời khỏi trạng thái $j$.  
> - **Vế phải** $\sum_{i \neq j} \lambda_i p_{ij}$: Biểu diễn tổng lượng xác suất (dòng xác suất) đi vào trạng thái $j$.  
>  
> Một phân phối dừng thiết lập trạng thái cân bằng động hoàn toàn giữa dòng vào và dòng ra tại mỗi trạng thái $j \in E$.  
  
> [!prf] Chứng minh  
> Giả sử $\lambda$ là phân phối dừng, theo định nghĩa:  
>  
> $$  
> \lambda_j = \sum_{i \in E} \lambda_i p_{ij}, \quad \forall j \in E.  
> $$  
>  
> Tách số hạng ứng với $i = j$ ở vế phải:  
>  
> $$  
> \lambda_j = \lambda_j p_{jj} + \sum_{i \neq j} \lambda_i p_{ij}.  
> $$  
>  
> Chuyển $\lambda_j p_{jj}$ sang vế trái:  
>  
> $$  
> \lambda_j (1 - p_{jj}) = \sum_{i \neq j} \lambda_i p_{ij}.  
> $$  
>  
> Mặt khác, do $P$ là ma trận ngẫu nhiên nên tổng mỗi hàng bằng $1$, tức $\sum_{k \in E} p_{jk} = 1 \iff p_{jj} + \sum_{k \neq j} p_{jk} = 1$, suy ra:  
>  
> $$  
> 1 - p_{jj} = \sum_{k \neq j} p_{jk}.  
> $$  
>  
> Thay đẳng thức này vào vế trái, ta thu được:  
>  
> $$  
> \lambda_j \sum_{k \neq j} p_{jk} = \sum_{i \neq j} \lambda_i p_{ij}, \quad \forall j \in E.  
> $$  
>  
> Ngược lại, nếu phương trình cân bằng dòng được thỏa mãn, biến đổi ngược các bước tương đương ở trên ta trực tiếp thu lại $\lambda_j = (\lambda P)_j$ với mọi $j \in E$, tức $\lambda = \lambda P$.  
  
> [!rem] Mối liên hệ với Trị riêng và Vector riêng của Ma trận chuyển  
> Phương trình cân bằng phân phối dừng $\pi = \pi P$ (và dạng tương đương là phương trình cân bằng dòng) chính là bài toán tìm **vector riêng trái** (*left eigenvector*) của ma trận chuyển $P$ ứng với **trị riêng** (*eigenvalue*) $\lambda = 1$:  
>  
> $$  
> \pi P = 1 \cdot \pi \iff \pi (P - I) = 0 \iff (P^\top - I) \pi^\top = 0.  
> $$  
>  
> Mọi ma trận chuyển ngẫu nhiên $P$ (tổng mỗi hàng bằng 1) luôn có ít nhất một trị riêng bằng $1$, với vector riêng phải tương ứng là vector cột $\mathbf{1} = (1, 1, \dots, 1)^\top$.  
  
> [!thm] Định lý về Bán kính phổ (Spectral radius) của Ma trận chuyển  
> Cho $P = (p_{ij})$ là ma trận chuyển ngẫu nhiên cỡ $r \times r$ ($p_{ij} \ge 0$ và $\sum_j p_{ij} = 1$). Với mọi trị riêng $\lambda \in \mathbb{C}$ của $P$, ta luôn có:  
> $$  
> |\lambda| \le 1.  
> $$  
>  
> Do đó, bán kính phổ của ma trận chuyển thỏa mãn $\rho(P) = 1$, và trị riêng $\lambda = 1$ là một trị riêng có module cực đại (*dominant eigenvalue*).  
  
> [!prf]  
> Giả sử $\lambda \in \mathbb{C}$ là một trị riêng bất kỳ của ma trận $P$, và gọi $v = (v_1, v_2, \dots, v_r)^\top \in \mathbb{C}^r \setminus \{\mathbf{0}\}$ là một vector riêng phải tương ứng, nghĩa là $Pv = \lambda v$.  
>  
> Chọn chỉ số $k \in \{1, 2, \dots, r\}$ sao cho tọa độ $v_k$ có độ lớn tuyệt đối cực đại:  
> $$  
> |v_k| = \max_{1 \le i \le r} |v_i| = \|v\|_\infty.  
> $$  
>  
> Vì $v \ne \mathbf{0}$ nên $|v_k| > 0$. Xét phương trình tại thành phần thứ $k$ của hệ thức $Pv = \lambda v$:  
> $$  
> \sum_{j=1}^r p_{kj} v_j = \lambda v_k.  
> $$  
>  
> Lấy giá trị tuyệt đối hai vế và áp dụng bất đẳng thức tam giác:  
> $$  
> |\lambda| |v_k| = \left| \sum_{j=1}^r p_{kj} v_j \right| \le \sum_{j=1}^r |p_{kj} v_j|.  
> $$  
>  
> Do các xác suất chuyển $p_{kj} \ge 0$ và $|v_j| \le |v_k|$ với mọi $j$:  
> $$  
> |\lambda| |v_k| \le \sum_{j=1}^r p_{kj} |v_j| \le \sum_{j=1}^r p_{kj} |v_k| = |v_k| \sum_{j=1}^r p_{kj}.  
> $$  
>  
> Mặt khác, vì tổng xác suất trên mỗi hàng của ma trận $P$ bằng $1$, ta có $\sum_{j=1}^r p_{kj} = 1$. Do đó:  
> $$  
> |\lambda| |v_k| \le |v_k| \cdot 1.  
> $$  
>  
> Chia cả hai vế cho $|v_k| > 0$, ta thu được:  
> $$  
> |\lambda| \le 1.  
> $$  
>  
> Vì $P$ luôn có trị riêng $\lambda = 1$, suy ra $\rho(P) = \max \{|\lambda| : \lambda \in \sigma(P)\} = 1$.  
  
> [!thm] Định lý về Không gian hạt nhân (Kernel) và Dạng đại số của Phương trình cân bằng dòng  
> Cho xích Markov hữu hạn với không gian trạng thái $E = \{1, \dots, r\}$ và ma trận chuyển $P$.  
> 1. Vector $\pi = (\pi_1, \dots, \pi_r)$ là một phân phối dừng khi và chỉ khi vector cột $\pi^\top$ thuộc không gian hạt nhân (*null space*) của ma trận $(P^\top - I)$:  
> $$  
> \pi^\top \in \ker(P^\top - I) \quad \text{với } \pi_i \ge 0, \; \sum_{i=1}^r \pi_i = 1.  
> $$  
>  
> 2. Phương trình xác định không gian hạt nhân $\pi (P - I) = 0$ tương đương hoàn toàn với hệ phương trình cân bằng dòng:  
> $$  
> \pi_j \sum_{k \neq j} p_{jk} = \sum_{i \neq j} \pi_i p_{ij}, \quad \forall j \in E.  
> $$  
  
> [!prf] Chứng minh  
> **1. Chứng minh tính chất không gian hạt nhân:**  
> Theo định nghĩa, $\pi$ là phân phối dừng khi và chỉ khi:  
> $$  
> \pi P = \pi \iff \pi P - \pi = 0 \iff \pi (P - I) = 0.  
> $$  
>  
> Lấy chuyển vị cả hai vế của phương trình ma trận trên:  
> $$  
> (\pi (P - I))^\top = 0^\top \iff (P - I)^\top \pi^\top = 0 \iff (P^\top - I) \pi^\top = 0.  
> $$  
>  
> Theo định nghĩa không gian hạt nhân của một toán tử ma trận, điều này tương đương với:  
> $$  
> \pi^\top \in \ker(P^\top - I).  
> $$  
>  
> Kết hợp với điều kiện phân phối xác suất $\pi_i \ge 0$ và $\sum_{i=1}^r \pi_i = 1$, ta có kết luận thứ nhất.  
>  
> **2. Biến đổi tương đương sang phương trình cân bằng dòng:**  
> Xét phương trình $\pi (P - I) = 0$. Thành phần thứ $j$ ($j \in E$) của vector hàng kết quả được viết tường minh:  
>  
> $$  
> (\pi(P - I))_j = 0 \iff \sum_{i \in E} \pi_i p_{ij} - \pi_j = 0.  
> $$  
>  
> Vì $P$ là ma trận ngẫu nhiên, ta có $\sum_{k \in E} p_{jk} = 1$. Nhân cả hai vế với $\pi_j$:  
> $$  
> \pi_j = \pi_j \sum_{k \in E} p_{jk}.  
> $$  
>  
> Thay biểu thức này của $\pi_j$ vào phương trình ban đầu:  
> $$  
> \sum_{i \in E} \pi_i p_{ij} - \pi_j \sum_{k \in E} p_{jk} = 0.  
> $$  
>  
> Tách riêng phần tử chéo $i = j$ ở tổng thứ nhất và $k = j$ ở tổng thứ hai:  
> $$  
> \left( \pi_j p_{jj} + \sum_{i \neq j} \pi_i p_{ij} \right) - \left( \pi_j p_{jj} + \pi_j \sum_{k \neq j} p_{jk} \right) = 0.  
> $$  
>  
> Triệt tiêu số hạng chung $\pi_j p_{jj}$:  
> $$  
> \sum_{i \neq j} \pi_i p_{ij} - \pi_j \sum_{k \neq j} p_{jk} = 0.  
> $$  
> Chuyển vế, ta thu được:  
> $$  
> \pi_j \sum_{k \neq j} p_{jk} = \sum_{i \neq j} \pi_i p_{ij}.  
> $$  
>  
> Vì các phép biến đổi trên đều là tương đương hai chiều với mọi $j \in E$, phương trình vector riêng trái $\pi(P - I) = 0$ tương đương hoàn toàn với hệ phương trình cân bằng dòng.  
  
# Điều kiện tồn tại và duy nhất  
  
> [!prp] Tính dừng ngặt của Xích Markov  
> Cho xích Markov $(X_n)_{n \ge 0}$ có phân phối dừng $\pi$. Nếu phân phối ban đầu là phân phối dừng (tức $\mathbb{P}(X_0 = i) = \pi_i$ với mọi $i \in E$), thì xích Markov là **dừng ngặt** (*strictly stationary*): với mọi số nguyên $k \ge 0$, mọi dãy trạng thái $(i_0, i_1, \dots, i_k) \in E^{k+1}$ và mọi thời điểm $n \ge 0$, ta có:  
>  
> $$  
> \mathbb{P}[X_n = i_0, X_{n+1} = i_1, \dots, X_{n+k} = i_k] = \mathbb{P}[X_0 = i_0, X_1 = i_1, \dots, X_k = i_k].  
> $$  
>  
> Nói cách khác, phân phối đồng thời của xích không đổi khi tịnh tiến thời gian; quan sát quá trình từ thời điểm $n$ cho quy luật thống kê giống hệt quan sát từ thời điểm $0$.  
  
> [!prf] Chứng minh  
> Theo mệnh đề Đặc trưng phân phối đồng thời của xích Markov:  
>  
> $$  
> \mathbb{P}[X_n = i_0, X_{n+1} = i_1, \dots, X_{n+k} = i_k] = \mathbb{P}[X_n = i_0] p_{i_0 i_1} p_{i_1 i_2} \cdots p_{i_{k-1} i_k}.  
> $$  
>  
> Vì phân phối ban đầu là phân phối dừng $\lambda = \pi$, theo mệnh đề Tiến hóa phân phối trạng thái vô điều kiện ta có $\lambda^{(n)} = \pi P^n = \pi$. Do đó:  
>  
> $$  
> \mathbb{P}[X_n = i_0] = \pi_{i_0} = \mathbb{P}[X_0 = i_0].  
> $$  
>  
> Thay vào hệ thức trên:  
>  
> $$  
> \mathbb{P}[X_n = i_0, \dots, X_{n+k} = i_k] = \pi_{i_0} p_{i_0 i_1} \cdots p_{i_{k-1} i_k} = \mathbb{P}[X_0 = i_0, \dots, X_k = i_k].  
> $$  
>  
> Mệnh đề được chứng minh.  
  
> [!def] Độ đo đảo ngược và Phương trình cân bằng chi tiết  
> Cho xích Markov với ma trận chuyển $P$. Một độ đo dương $\mu$ ($\mu_i < \infty$, $\mu \not\equiv 0$) được gọi là **đảo ngược** (*reversible*) nếu thỏa mãn **phương trình cân bằng chi tiết** (*detailed balance equations*):  
>  
> $$  
> \mu_i p_{ij} = \mu_j p_{ji}, \quad \forall i, j \in E.  
> $$  
>  
> Nếu $\mu$ chuẩn hóa được thành phân phối xác suất $\pi$ ($\sum_{i \in E} \pi_i = 1$) thỏa mãn phương trình trên, ta gọi $\pi$ là **phân phối dừng đảo ngược** và xích Markov tương ứng là **đảo ngược được theo thời gian** (*time-reversible*).  
  
> [!thm] Đảo ngược kéo theo Dừng  
> Mọi độ đo đảo ngược đều là độ đo dừng. Ngược lại, một độ đo dừng **chưa chắc** đã đảo ngược (tính đảo ngược là điều kiện mạnh hơn tính dừng).  
  
> [!prf] Chứng minh  
> Giả sử $\mu$ thỏa mãn điều kiện cân bằng chi tiết: $\mu_i p_{ij} = \mu_j p_{ji}$ với mọi $i, j \in E$. Lấy tổng hai vế theo tất cả $i \in E$:  
>  
> $$  
> \sum_{i \in E} \mu_i p_{ij} = \sum_{i \in E} \mu_j p_{ji} = \mu_j \sum_{i \in E} p_{ji}.  
> $$  
>  
> Vì $P$ là ma trận ngẫu nhiên nên tổng xác suất chuyển rời khỏi trạng thái $j$ luôn bằng 1, tức $\sum_{i \in E} p_{ji} = 1$. Do đó:  
>  
> $$  
> \sum_{i \in E} \mu_i p_{ij} = \mu_j \cdot 1 = \mu_j, \quad \forall j \in E.  
> $$  
>  
> Phương trình này chính là $\mu P = \mu$. Vậy $\mu$ là độ đo dừng.  
>  
> **Phản ví dụ cho chiều ngược lại:**  
> Xét xích Markov xác định theo chu trình (*cycle*) một chiều trên $E = \{1, 2, 3\}$ với $p_{12} = p_{23} = p_{31} = 1$ (các xác suất khác bằng 0). Dễ thấy $\pi = (1/3, 1/3, 1/3)$ là phân phối dừng vì $\pi P = \pi$. Tuy nhiên:  
>  
> $$  
> \pi_1 p_{12} = \frac{1}{3} \cdot 1 = \frac{1}{3} \ne 0 = \frac{1}{3} \cdot 0 = \pi_2 p_{21}.  
> $$  
>  
> Do đó $\pi$ không thỏa mãn cân bằng chi tiết, xích không đảo ngược.  
  
> [!rem] Ý nghĩa xác suất của Tính đảo ngược theo thời gian  
> Nếu xích Markov khởi đầu từ phân phối dừng đảo ngược $\pi$, thì với mọi $n \ge 0$ và mọi cặp trạng thái $(i, j) \in E^2$:  
>  
> $$  
> \mathbb{P}[X_n = j \mid X_{n+1} = i] = \mathbb{P}[X_{n+1} = j \mid X_n = i] = p_{ij}.  
> $$  
>  
> **Ý nghĩa:** Nếu ta ghi lại tiến trình vận hành của xích thành một đoạn phim rồi phát ngược thời gian ($n \to n-1$), quá trình đảo ngược đó vẫn là một xích Markov có cùng ma trận xác suất chuyển $P$ như khi phát xuôi chiều.  
  
> [!def] Thời điểm quay lại, Tái diễn dương và Tái diễn bằng không  
> Với mỗi trạng thái $i \in E$, gọi $T_i = \inf\{n \ge 1 : X_n = i\}$ là **thời điểm quay lại đầu tiên** (*first return time*) của $i$, và $m_i = \mathbb{E}_i[T_i]$ là **kỳ vọng thời điểm quay lại** (*mean return time*).  
> Một trạng thái tái diễn $i$ ($\mathbb{P}_i(T_i < \infty) = 1$) được phân loại thành:  
> - **Tái diễn dương** (*positive recurrent*): nếu $m_i < \infty$.  
> - **Tái diễn bằng không** (*null recurrent*): nếu $m_i = \infty$.  
>  
> *Nhận xét:* Tính tái diễn dương hay tái diễn bằng không là **tính chất theo lớp** (nếu $i \leftrightarrow j$ thì $i, j$ cùng loại).  
  
> [!obs] Kỹ thuật Biểu diễn Hành trình Tái sinh và Phân rã Đường đi  
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất trên không gian trạng thái đếm được $E$. Với trạng thái neo cố định $i \in E$, gọi $T_i = \inf\{m \ge 1 : X_m = i\}$ là thời điểm quay lại đầu tiên của $i$ (hành trình tái sinh đầu tiên của $i$ là đoạn quỹ đạo từ $0$ đến $T_i$; xem định nghĩa Thời điểm quay lại, Hành trình và Tính tái sinh). Ta có các kết quả giải tích sau:  
>  
> 1. **Biểu diễn chuỗi của biến ngẫu nhiên số lần ghé thăm trong hành trình:**  
> Biến ngẫu nhiên $N_j^{(T_i)}$ đếm số lần xích ghé thăm trạng thái $j \in E$ trong hành trình tái sinh đầu tiên (tính từ bước $1$ đến $T_i$) được biểu diễn tương đương qua chuỗi vô hạn:  
> $$  
> N_j^{(T_i)} := \sum_{n=1}^{T_i} \mathbb{1}_{\{X_n = j\}} = \sum_{n=1}^\infty \mathbb{1}_{\{X_n = j, \, T_i \ge n\}}.  
> $$  
>  
> 2. **Phân rã biên thời gian (Boundary Decomposition):**  
> Với mọi số nguyên $m \ge 2$ và mọi trạng thái $j \in E$:  
> $$  
> \mathbb{P}_i(X_m = j, \, T_i \ge m - 1) = \mathbb{P}_i(X_m = j, \, T_i \ge m) + \mathbb{P}_i(T_i = m - 1) p_{ij}.  
> $$  
>  
> 3. **Phân rã hành trình chưa chạm (Taboo Excursion Decomposition):**  
> Với mọi số nguyên $m \ge 2$ và mọi trạng thái $j \in E$ (hành trình chưa chạm là đoạn quỹ đạo tránh $i$, tính từ bước $1$):  
> $$  
> \mathbb{P}_i(X_m = j, \, T_i \ge m) = \sum_{k \ne i} p_{ik} \, \mathbb{P}_k(X_{m-1} = j, \, T_i \ge m - 1).  
> $$  
  
> [!prf] Chứng minh Kỹ thuật Biểu diễn Hành trình Tái sinh và Phân rã Đường đi  
> **1. Chứng minh Biểu diễn chuỗi của biến ngẫu nhiên số lần ghé thăm trong hành trình:**  
> Xét một kết quả sơ cấp $\omega \in \Omega$ bất kỳ:  
> - Nếu $T_i(\omega) = \infty$: Điều kiện $n \le T_i(\omega)$ nghiệm đúng với mọi số nguyên $n \ge 1$, kéo theo $\mathbb{1}_{\{n \le T_i\}}(\omega) = 1$ với mọi $n \ge 1$. Do đó:  
> $$  
> \sum_{n=1}^{T_i(\omega)} \mathbb{1}_{\{X_n(\omega) = j\}} = \sum_{n=1}^\infty \mathbb{1}_{\{X_n(\omega) = j\}} = \sum_{n=1}^\infty \mathbb{1}_{\{X_n(\omega) = j\}} \mathbb{1}_{\{n \le T_i(\omega)\}}.  
> $$  
> - Nếu $1 \le T_i(\omega) < \infty$: Ta có $\mathbb{1}_{\{n \le T_i\}}(\omega) = 1$ khi $1 \le n \le T_i(\omega)$, và $\mathbb{1}_{\{n \le T_i\}}(\omega) = 0$ khi $n > T_i(\omega)$. Chuỗi vô hạn tự động triệt tiêu toàn bộ các số hạng từ $T_i(\omega) + 1$ trở đi:  
> $$  
> \sum_{n=1}^\infty \mathbb{1}_{\{X_n(\omega) = j\}} \mathbb{1}_{\{n \le T_i\}}(\omega) = \sum_{n=1}^{T_i(\omega)} \mathbb{1}_{\{X_n(\omega) = j\}} \cdot 1 + \sum_{n=T_i(\omega)+1}^\infty \mathbb{1}_{\{X_n(\omega) = j\}} \cdot 0 = \sum_{n=1}^{T_i(\omega)} \mathbb{1}_{\{X_n(\omega) = j\}}.  
> $$  
> Vì tích của hai hàm chỉ thị là hàm chỉ thị của giao hai biến cố:  
> $$  
> \mathbb{1}_{\{X_n = j\}} \mathbb{1}_{\{T_i \ge n\}} = \mathbb{1}_{\{X_n = j\} \cap \{T_i \ge n\}} = \mathbb{1}_{\{X_n = j, \, T_i \ge n\}},  
> $$  
> ta thu được đẳng thức đồng nhất đúng theo từng điểm $\omega \in \Omega$.  
>  
> **2. Chứng minh Phân rã biên thời gian:**  
> Xét số nguyên $m \ge 2$. Biến ngẫu nhiên nguyên $T_i$ luôn thỏa mãn phân hoạch tập hợp:  
> $$  
> \{T_i \ge m - 1\} = \{T_i = m - 1\} \cup \{T_i \ge m\}.  
> $$  
> Hai tập hợp trên rời nhau vì $(m - 1) < m$. Lấy giao cả hai vế với biến cố $\{X_m = j\}$:  
> $$  
> \{X_m = j, \, T_i \ge m - 1\} = \{X_m = j, \, T_i \ge m\} \cup \{X_m = j, \, T_i = m - 1\}.  
> $$  
> Do hai biến cố ở vế phải xung khắc, lấy xác suất $\mathbb{P}_i$ hai vế:  
> $$  
> \mathbb{P}_i(X_m = j, \, T_i \ge m - 1) = \mathbb{P}_i(X_m = j, \, T_i \ge m) + \mathbb{P}_i(X_m = j, \, T_i = m - 1).  
> $$  
> Đối với số hạng biên thứ hai, theo Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm:  
> $$  
> \{T_i = m - 1\} = \{X_1 \ne i, \, X_2 \ne i, \, \dots, \, X_{m-2} \ne i\} \cap \{X_{m-1} = i\}.  
> $$  
> Đặt biến cố quá khứ $H = \bigcap_{r=1}^{m-2} \{X_r \ne i\} \in \mathcal{F}_{m-2}$. Khi đó $\{T_i = m - 1\} = H \cap \{X_{m-1} = i\}$. Áp dụng công thức nhân xác suất và **Tính chất Markov đối với Biến cố Quá khứ Tổng quát** tại thời điểm hiện tại $m - 1$:  
> $$  
> \begin{aligned}  
> \mathbb{P}_i(X_m = j, \, T_i = m - 1) &= \mathbb{P}_i(X_m = j, \, X_{m-1} = i, \, H) \\  
> &= \mathbb{P}_i(X_m = j \mid X_{m-1} = i, \, H) \cdot \mathbb{P}_i(X_{m-1} = i, \, H) \\  
> &= \mathbb{P}(X_m = j \mid X_{m-1} = i) \cdot \mathbb{P}_i(T_i = m - 1) \\  
> &= p_{ij} \, \mathbb{P}_i(T_i = m - 1).  
> \end{aligned}  
> $$  
> Thay vào đẳng thức cộng xác suất, ta thu được:  
> $$  
> \mathbb{P}_i(X_m = j, \, T_i \ge m - 1) = \mathbb{P}_i(X_m = j, \, T_i \ge m) + \mathbb{P}_i(T_i = m - 1) p_{ij}.  
> $$  
>  
> **3. Chứng minh Phân rã hành trình chưa chạm:**  
> Với $m \ge 2$, theo Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm:  
> $$  
> \{T_i \ge m\} = \bigcap_{r=1}^{m-1} \{X_r \ne i\} = \{X_1 \ne i, \, X_2 \ne i, \, \dots, \, X_{m-1} \ne i\}.  
> $$  
> Phân hoạch không gian mẫu theo trạng thái ở bước đầu tiên $X_1 \in E$. Vì điều kiện đòi hỏi $X_1 \ne i$, ta biểu diễn biến cố qua hợp đếm được của các tập đôi một rời nhau theo $k \ne i$:  
> $$  
> \{X_m = j, \, T_i \ge m\} = \bigcup_{k \ne i} \big( \{X_1 = k\} \cap \{X_2 \ne i, \dots, X_{m-1} \ne i, \, X_m = j\} \big).  
> $$  
> Áp dụng tính cộng tính đếm được của độ đo xác suất $\mathbb{P}_i$ và công thức nhân xác suất:  
> $$  
> \begin{aligned}  
> \mathbb{P}_i(X_m = j, \, T_i \ge m) &= \sum_{k \ne i} \mathbb{P}_i(X_1 = k, \, X_2 \ne i, \dots, X_{m-1} \ne i, \, X_m = j) \\  
> &= \sum_{k \ne i} \mathbb{P}_i(X_1 = k) \cdot \mathbb{P}_i(X_2 \ne i, \dots, X_{m-1} \ne i, \, X_m = j \mid X_1 = k) \\  
> &= \sum_{k \ne i} p_{ik} \, \mathbb{P}_i(X_2 \ne i, \dots, X_{m-1} \ne i, \, X_m = j \mid X_1 = k).  
> \end{aligned}  
> $$  
> Áp dụng **Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)**: khi biết $X_1 = k$, quá trình tương lai sau 1 bước $(X_{1+n})_{n \ge 0}$ có cùng phân phối xác suất với xích khởi đầu từ $k$ ($X_0 = k$). Do đó, tịnh tiến lùi toàn bộ chỉ số thời gian đi 1 đơn vị:  
> $$  
> \mathbb{P}_i(X_2 \ne i, \dots, X_{m-1} \ne i, \, X_m = j \mid X_1 = k) = \mathbb{P}_k(X_1 \ne i, \dots, X_{m-2} \ne i, \, X_{m-1} = j).  
> $$  
> Lại theo Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm, sự kiện xích tránh $i$ trong $m - 2$ bước đầu tiên chính là:  
> $$  
> \bigcap_{r=1}^{m-2} \{X_r \ne i\} = \{T_i \ge m - 1\} \quad (\text{với quy ước } \{T_i \ge 1\} = \Omega \text{ khi } m = 2).  
> $$  
> Do đó:  
> $$  
> \mathbb{P}_k(X_1 \ne i, \dots, X_{m-2} \ne i, \, X_{m-1} = j) = \mathbb{P}_k(X_{m-1} = j, \, T_i \ge m - 1).  
> $$  
> Thay kết quả này vào tổng, ta thu được:  
> $$  
> \mathbb{P}_i(X_m = j, \, T_i \ge m) = \sum_{k \ne i} p_{ik} \, \mathbb{P}_k(X_{m-1} = j, \, T_i \ge m - 1).  
> $$  
  
> [!lem] Tính Dương ngặt và Hữu hạn của Độ đo dừng trên Xích Bất khả quy  
> Cho xích Markov bất khả quy với ma trận chuyển $P$ và $\mu$ là một vector thỏa mãn $\mu = \mu P$ với $\mu \ge 0$ và $\mu \not\equiv 0$. Khi đó:  
>  
> $$  
> 0 < \mu_j < \infty, \quad \forall j \in E.  
> $$  
>  
> Nói riêng, nếu tồn tại một trạng thái $i$ sao cho $\mu_i = 0$ thì $\mu \equiv 0$; và nếu chuẩn hóa $\mu_i = 1$ thì mọi $\mu_j$ đều bị chặn ngặt giữa hai giá trị dương hữu hạn.  
  
> [!prf]  
> Do xích bất khả quy, với mọi cặp trạng thái $i, j \in E$, luôn tồn tại các số nguyên $n, m \ge 1$ sao cho $p_{ij}^{(n)} > 0$ và $p_{ji}^{(m)} > 0$.  
>  
> Vì $\mu = \mu P$, quy nạp theo số bước ta có $\mu = \mu P^r$ với mọi $r \ge 1$.  
>  
> **1. Chứng minh $\mu_j > 0$ (Dương ngặt):**  
> Vì $\mu \not\equiv 0$, tồn tại ít nhất một trạng thái $i \in E$ sao cho $\mu_i > 0$. Xét thành phần thứ $j$ của $\mu = \mu P^n$:  
> $$  
> \mu_j = \sum_{k \in E} \mu_k p_{kj}^{(n)} \ge \mu_i p_{ij}^{(n)}.  
> $$  
> Do $\mu_i > 0$ và $p_{ij}^{(n)} > 0$, ta suy ra ngay $\mu_j > 0$.  
>  
> **2. Chứng minh $\mu_j < \infty$ (Hữu hạn):**  
> Cố định trạng thái $i$ có $\mu_i < \infty$. Xét thành phần thứ $i$ của phương trình $\mu = \mu P^m$:  
> $$  
> \mu_i = \sum_{k \in E} \mu_k p_{ki}^{(m)} \ge \mu_j p_{ji}^{(m)}.  
> $$  
> Suy ra:  
> $$  
> \mu_j \le \frac{\mu_i}{p_{ji}^{(m)}} < \infty.  
> $$  
> Do đó $0 < \mu_j < \infty$ với mọi $j \in E$.  
  
> [!thm] Tồn tại và Xây dựng Độ đo dừng từ Tính tái diễn  
> Cho xích Markov bất khả quy và tái diễn. Với mỗi trạng thái cố định $i \in E$, định nghĩa vector $\mu^i = (\mu_j^i)_{j \in E}$ thông qua kỳ vọng số lần ghé thăm trạng thái $j$ trong hành trình tái sinh đầu tiên của $i$:  
>  
> $$  
> \mu_j^i := \mathbb{E}_i \left[ N_j^{(T_i)} \right] = \mathbb{E}_i \left[ \sum_{n=1}^{T_i} \mathbb{1}_{\{X_n = j\}} \right], \quad \forall j \in E.  
> $$  
>  
> Khi đó:  
> 1. $\mu_i^i = 1$ và $0 < \mu_j^i < \infty$ với mọi $j \in E$.  
> 2. $\mu^i$ là một **độ đo dừng** của xích, tức $\mu^i = \mu^i P$.  
> 3. Tổng độ đo trên toàn không gian trạng thái chính là kỳ vọng thời điểm quay lại của $i$:  
>  
> $$  
> \sum_{j \in E} \mu_j^i = \mathbb{E}_i[T_i] = m_i.  
> $$  
  
> [!prf]  
> **1. Tính giá trị $\mu_i^i$ và tổng độ đo:**  
> Do thời điểm quay lại đầu tiên $T_i = \inf\{n \ge 1 : X_n = i\}$, trong khoảng thời gian $n \in \{1, \dots, T_i\}$, xích chỉ ghé thăm trạng thái neo $i$ đúng một lần duy nhất tại bước kết thúc $n = T_i$. Do đó:  
>  
> $$  
> N_i^{(T_i)} = \sum_{n=1}^{T_i} \mathbb{1}_{\{X_n = i\}} = \mathbb{1}_{\{X_{T_i} = i\}} = 1 \quad \text{hầu chắc chắn dưới } \mathbb{P}_i.  
> $$  
>  
> Suy ra $\mu_i^i = \mathbb{E}_i[N_i^{(T_i)}] = \mathbb{E}_i[1] = 1$.  
>  
> Lấy tổng theo toàn bộ $j \in E$, do các biến ngẫu nhiên chỉ thị không âm, áp dụng định lý hội tụ đơn điệu (*monotone convergence theorem*, hoán đổi tổng và kỳ vọng):  
>  
> $$  
> \sum_{j \in E} \mu_j^i = \sum_{j \in E} \mathbb{E}_i \left[ N_j^{(T_i)} \right] = \mathbb{E}_i \left[ \sum_{n=1}^{T_i} \sum_{j \in E} \mathbb{1}_{\{X_n = j\}} \right] = \mathbb{E}_i \left[ \sum_{n=1}^{T_i} 1 \right] = \mathbb{E}_i[T_i] = m_i.  
> $$  
>  
> **2. Chứng minh tính bất biến $\mu^i = \mu^i P$:**  
> Theo mục 1 của Kỹ thuật Biểu diễn Hành trình Tái sinh và Phân rã Đường đi:  
>  
> $$  
> \mu_j^i = \mathbb{E}_i \left[ \sum_{n=1}^\infty \mathbb{1}_{\{X_n = j, \, T_i \ge n\}} \right] = \sum_{n=1}^\infty \mathbb{P}_i(X_n = j, \, T_i \ge n).  
> $$  
>  
> Nhân $\mu^i$ với cột thứ $j$ của ma trận chuyển $P$:  
>  
> $$  
> (\mu^i P)_j = \sum_{k \in E} \mu_k^i p_{kj} = \sum_{k \in E} \left( \sum_{n=1}^\infty \mathbb{P}_i(X_n = k, \, T_i \ge n) \right) p_{kj} = \sum_{n=1}^\infty \sum_{k \in E} \mathbb{P}_i(X_n = k, \, T_i \ge n) p_{kj}.  
> $$  
>  
> Xét biến cố $\{T_i \ge n\} = \bigcap_{r=1}^{n-1} \{X_r \ne i\} \in \mathcal{F}_{n-1}$. Theo **Tính chất Markov đối với Biến cố Quá khứ Tổng quát**, tương lai bước $n+1$ khi biết $X_n = k$ hoàn toàn độc lập với quá khứ $\{T_i \ge n\}$:  
>  
> $$  
> \mathbb{P}_i(X_{n+1} = j \mid X_n = k, \, T_i \ge n) = \mathbb{P}(X_{n+1} = j \mid X_n = k) = p_{kj}.  
> $$  
>  
> Áp dụng công thức nhân xác suất:  
>  
> $$  
> \mathbb{P}_i(X_n = k, \, T_i \ge n) p_{kj} = \mathbb{P}_i(X_n = k, \, X_{n+1} = j, \, T_i \ge n).  
> $$  
>  
> Lấy tổng theo mọi $k \in E$, theo công thức xác suất toàn phần:  
>  
> $$  
> \sum_{k \in E} \mathbb{P}_i(X_n = k, \, X_{n+1} = j, \, T_i \ge n) = \mathbb{P}_i(X_{n+1} = j, \, T_i \ge n).  
> $$  
>  
> Thay vào biểu thức của $(\mu^i P)_j$ và đổi chỉ số thời gian $m = n + 1 \ge 2$:  
>  
> $$  
> (\mu^i P)_j = \sum_{n=1}^\infty \mathbb{P}_i(X_{n+1} = j, \, T_i \ge n) = \sum_{m=2}^\infty \mathbb{P}_i(X_m = j, \, T_i \ge m - 1).  
> $$  
>  
> Áp dụng **Phân rã biên thời gian** từ Kỹ thuật Biểu diễn Hành trình Tái sinh và Phân rã Đường đi:  
>  
> $$  
> (\mu^i P)_j = \sum_{m=2}^\infty \mathbb{P}_i(X_m = j, \, T_i \ge m) + \sum_{m=2}^\infty \mathbb{P}_i(T_i = m - 1) p_{ij}.  
> $$  
>  
> Ta đánh giá hai tổng:  
> - **Tổng thứ nhất:** Là chuỗi bắt đầu từ $m = 2$: $\sum_{m=2}^\infty \mathbb{P}_i(X_m = j, \, T_i \ge m)$, bị thiếu số hạng ứng với $m = 1$.  
> - **Tổng thứ hai:** Đặt $r = m - 1 \ge 1$ và áp dụng tính tái diễn của xích $\sum_{r=1}^\infty \mathbb{P}_i(T_i = r) = \mathbb{P}_i(T_i < \infty) = 1$:  
> $$  
> \sum_{m=2}^\infty \mathbb{P}_i(T_i = m - 1) p_{ij} = p_{ij} \sum_{r=1}^\infty \mathbb{P}_i(T_i = r) = p_{ij} \cdot 1 = p_{ij}.  
> $$  
>  
> Theo Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm, do $\{T_i \ge 1\} = \Omega$, ta có đẳng thức nối:  
>  
> $$  
> p_{ij} = \mathbb{P}_i(X_1 = j) = \mathbb{P}_i(X_1 = j, \, T_i \ge 1).  
> $$  
>  
> Như vậy, giá trị $p_{ij}$ từ tổng thứ hai bù trừ chính xác số hạng $m = 1$ còn thiếu của tổng thứ nhất:  
>  
> $$  
> (\mu^i P)_j = \sum_{m=2}^\infty \mathbb{P}_i(X_m = j, \, T_i \ge m) + \mathbb{P}_i(X_1 = j, \, T_i \ge 1) = \sum_{m=1}^\infty \mathbb{P}_i(X_m = j, \, T_i \ge m) = \mu_j^i.  
> $$  
>  
> Vậy $\mu^i = \mu^i P$. Vì $\mu_i^i = 1 > 0$, áp dụng Bổ đề Tính Dương ngặt và Hữu hạn của Độ đo dừng trên Xích Bất khả quy, ta suy ra $0 < \mu_j^i < \infty$ với mọi $j \in E$.  
  
> [!thm] Tính duy nhất của Độ đo dừng và Phân phối dừng  
> Cho xích Markov bất khả quy và tái diễn:  
> 1. Độ đo dừng là **duy nhất sai khác một hằng số nhân dương**: nếu $\mu$ và $\nu$ đều là độ đo dừng thì tồn tại hằng số $c > 0$ sao cho $\mu = c\nu$; nói riêng mọi $\mu^i$ ($i \in E$) đều tỷ lệ với nhau.  
> 2. Nếu xích **tái diễn dương** ($m_i < \infty$), phân phối dừng là **duy nhất** và được xác định bằng cách chuẩn hóa $\mu^i$:  
>  
> $$  
> \pi_j = \frac{\mu_j^i}{m_i}, \quad \forall j \in E.  
> $$  
  
> [!prf]  
> **1. Tính duy nhất sai khác một hằng số nhân dương:**  
> Giả sử $\nu = (\nu_j)_{j \in E}$ là một độ đo dừng bất kỳ thỏa mãn $\nu = \nu P$ với $\nu \ge 0$ và $\nu \not\equiv 0$.  
>  
> Cố định một trạng thái neo $i \in E$. Do xích bất khả quy, $\nu_i > 0$. Bằng cách xét vector chuẩn hóa $\frac{1}{\nu_i} \nu$, ta giả thiết không mất tính tổng quát rằng $\nu_i = 1 = \mu_i^i$.  
>  
> Với mỗi $j \in E$, từ phương trình dừng $\nu_j = \sum_{k \in E} \nu_k p_{kj}$, ta tách riêng số hạng tại mốc neo $k = i$:  
>  
> $$  
> \nu_j = \nu_i p_{ij} + \sum_{k \neq i} \nu_k p_{kj} = p_{ij} + \sum_{k \neq i} \nu_k p_{kj}.  
> $$  
>  
> Vì $\{T_i \ge 1\} = \Omega$, ta có $p_{ij} = \mathbb{P}_i(X_1 = j, \, T_i \ge 1)$ và $p_{kj} = \mathbb{P}_k(X_1 = j, \, T_i \ge 1)$. Do đó:  
>  
> $$  
> \nu_j = \mathbb{P}_i(X_1 = j, \, T_i \ge 1) + \sum_{k \neq i} \nu_k \, \mathbb{P}_k(X_1 = j, \, T_i \ge 1).  
> $$  
>  
> Ta chứng minh bằng quy nạp theo $n \ge 1$ rằng với mọi $n$:  
>  
> $$  
> \nu_j = \sum_{m=1}^n \mathbb{P}_i(X_m = j, \, T_i \ge m) + \sum_{k \neq i} \nu_k \, \mathbb{P}_k(X_n = j, \, T_i \ge n).  
> $$  
>  
> - Khẳng định đúng với $n = 1$ theo đẳng thức trên.  
> - Giả sử hệ thức đúng đến $n \ge 1$. Trong tổng số dư thứ hai, thay thế từng $\nu_k$ ($k \ne i$) theo phương trình dừng tách mốc $i$: $\nu_k = p_{ik} + \sum_{r \ne i} \nu_r p_{rk}$. Khi đó:  
> $$  
> \sum_{k \ne i} \nu_k \, \mathbb{P}_k(X_n = j, \, T_i \ge n) = \sum_{k \ne i} p_{ik} \, \mathbb{P}_k(X_n = j, \, T_i \ge n) + \sum_{r \ne i} \nu_r \left( \sum_{k \ne i} p_{rk} \, \mathbb{P}_k(X_n = j, \, T_i \ge n) \right).  
> $$  
> Áp dụng **Phân rã hành trình chưa chạm** từ Kỹ thuật Biểu diễn Hành trình Tái sinh và Phân rã Đường đi cho cả hai cụm tổng:  
> - Cụm xuất phát từ $i$: $\sum_{k \ne i} p_{ik} \, \mathbb{P}_k(X_n = j, \, T_i \ge n) = \mathbb{P}_i(X_{n+1} = j, \, T_i \ge n + 1)$.  
> - Cụm xuất phát từ $r \ne i$: $\sum_{k \ne i} p_{rk} \, \mathbb{P}_k(X_n = j, \, T_i \ge n) = \mathbb{P}_r(X_{n+1} = j, \, T_i \ge n + 1)$.  
>  
> Thay lại vào hệ thức, ta thu được đẳng thức đúng cho $n + 1$.  
>  
> Vì $\nu_k \ge 0$ và các xác suất chuyển bị cấm đều không âm, tổng số dư luôn thỏa mãn:  
>  
> $$  
> \sum_{k \neq i} \nu_k \, \mathbb{P}_k(X_n = j, \, T_i \ge n) \ge 0.  
> $$  
>  
> Bỏ tổng số dư không âm này đi, ta thu được đánh giá chặn dưới hữu hạn:  
>  
> $$  
> \nu_j \ge \sum_{m=1}^n \mathbb{P}_i(X_m = j, \, T_i \ge m), \quad \forall n \ge 1.  
> $$  
>  
> Cho $n \to \infty$, vế phải hội tụ đơn điệu về $\mu_j^i = \mathbb{E}_i[N_j^{(T_i)}]$:  
>  
> $$  
> \nu_j \ge \sum_{m=1}^\infty \mathbb{P}_i(X_m = j, \, T_i \ge m) = \mu_j^i, \quad \forall j \in E.  
> $$  
>  
> Đặt vector hiệu $\eta = \nu - \mu^i$. Khi đó:  
> - $\eta \ge 0$ theo đánh giá chặn dưới ở trên.  
> - $\eta$ thỏa mãn phương trình dừng: $\eta P = (\nu - \mu^i)P = \nu P - \mu^i P = \nu - \mu^i = \eta$.  
> - Tại trạng thái neo $i$: $\eta_i = \nu_i - \mu_i^i = 1 - 1 = 0$.  
>  
> Áp dụng Bổ đề Tính Dương ngặt và Hữu hạn của Độ đo dừng trên Xích Bất khả quy: nếu $\eta \not\equiv 0$ thì mọi thành phần của nó bắt buộc phải dương ngặt ($\eta_j > 0, \forall j \in E$, kể cả tại $i$). Mâu thuẫn với $\eta_i = 0$ dẫn đến bắt buộc $\eta \equiv 0$, tức là:  
>  
> $$  
> \nu_j = \mu_j^i, \quad \forall j \in E.  
> $$  
>  
> Vậy mọi độ đo dừng $\nu$ đều tỷ lệ với $\mu^i$ ($\nu = \nu_i \mu^i$). Độ đo dừng là duy nhất sai khác hằng số nhân.  
>  
> **2. Tính duy nhất của Phân phối dừng:**  
> Nếu xích tái diễn dương ($m_i < \infty$), gọi $\pi$ là một phân phối dừng bất kỳ ($\pi = \pi P, \sum_{j \in E} \pi_j = 1$).  
>  
> Do $\pi$ là một độ đo dừng, theo kết quả ở phần 1, $\pi$ buộc phải tỷ lệ với $\mu^i$, tức tồn tại $c > 0$ sao cho:  
>  
> $$  
> \pi_j = c \mu_j^i, \quad \forall j \in E.  
> $$  
>  
> Lấy tổng hai vế theo toàn bộ $j \in E$:  
>  
> $$  
> 1 = \sum_{j \in E} \pi_j = c \sum_{j \in E} \mu_j^i = c \, m_i \implies c = \frac{1}{m_i}.  
> $$  
>  
> Do đó phân phối dừng là duy nhất và được xác định tường minh bởi:  
>  
> $$  
> \pi_j = \frac{\mu_j^i}{m_i}, \quad \forall j \in E.  
> $$  
  
> [!thm] Định lý Đặc trưng Tồn tại Phân phối dừng  
> Cho xích Markov bất khả quy với ma trận chuyển $P$. Các mệnh đề sau là tương đương:  
> 1. Mọi trạng thái của xích là tái diễn dương.  
> 2. Tồn tại ít nhất một trạng thái $i \in E$ là tái diễn dương.  
> 3. Xích có một phân phối dừng $\pi$.  
>  
> Khi các điều kiện trên thỏa mãn, phân phối dừng $\pi$ là **duy nhất**, dương ngặt tại mọi trạng thái ($\pi_i > 0, \forall i \in E$), và thỏa mãn hệ thức:  
>  
> $$  
> \pi_i = \frac{1}{m_i} = \frac{1}{\mathbb{E}_i[T_i]}, \quad \forall i \in E.  
> $$  
>  
> **Hệ quả quan trọng:** Mọi xích Markov bất khả quy trên không gian trạng thái **hữu hạn** luôn tái diễn dương, do đó **luôn tồn tại duy nhất một phân phối dừng**.  
  
> [!prf] Chứng minh  
> $(1) \implies (2)$: Hiển nhiên vì $E \neq \emptyset$.  
>  
> $(2) \implies (3)$: Giả sử tồn tại trạng thái $i$ tái diễn dương, tức $m_i = \mathbb{E}_i[T_i] < \infty$. Khi đó $i$ tái diễn, và do tính tái diễn là tính chất lớp nên xích bất khả quy này tái diễn. Theo Định lý xây dựng độ đo dừng từ Tính tái diễn, vector $\mu^i$ thỏa mãn $\mu^i = \mu^i P$ và có tổng $\sum_{j \in E} \mu_j^i = m_i < \infty$. Chuẩn hóa $\pi_j = \frac{\mu_j^i}{m_i}$ ta được một phân phối dừng $\pi$.  
>  
> $(3) \implies (1)$: Giả sử xích có phân phối dừng $\pi$. Vì xích bất khả quy nên theo Bổ đề Tính Dương ngặt và Hữu hạn của Độ đo dừng trên Xích Bất khả quy ta có $\pi_i > 0$ với mọi $i \in E$.  
>  
> *Bước 1: xích tái diễn.* Giả sử phản chứng xích thoáng qua (do tính chất lớp, mọi trạng thái đều thoáng qua). Với mọi $i, j \in E$, theo hệ thức hàm Green $G(i, j) = \delta_{\{i=j\}} + \mathbb{P}_i(T_j < \infty) \, G(j, j)$ và $G(j, j) < \infty$, ta có:  
>  
> $$  
> \sum_{n=0}^\infty p_{ij}^{(n)} = G(i, j) < \infty \implies \lim_{n \to \infty} p_{ij}^{(n)} = 0.  
> $$  
>  
> Mặt khác, từ $\pi = \pi P^n$ ta có $\pi_j = \sum_{i \in E} \pi_i p_{ij}^{(n)}$ với $0 \le \pi_i p_{ij}^{(n)} \le \pi_i$ và $\sum_{i \in E} \pi_i = 1 < \infty$. Theo định lý hội tụ bị chặn (*dominated convergence theorem*) cho chuỗi:  
>  
> $$  
> \pi_j = \lim_{n \to \infty} \sum_{i \in E} \pi_i p_{ij}^{(n)} = \sum_{i \in E} \pi_i \lim_{n \to \infty} p_{ij}^{(n)} = 0,  
> $$  
>  
> mâu thuẫn với $\pi_j > 0$. Vậy xích tái diễn.  
>  
> *Bước 2: xích tái diễn dương.* Vì xích bất khả quy và tái diễn, theo Định lý Tính duy nhất của Độ đo dừng, $\pi$ phải tỷ lệ với $\mu^i$, nghĩa là tồn tại $c > 0$ sao cho $\pi_j = c \mu_j^i$.  
> Tại $j = i$, do $\mu_i^i = 1$ nên:  
>  
> $$  
> \pi_i = c \mu_i^i = c \cdot 1 = c.  
> $$  
>  
> Do đó $\pi_j = \pi_i \mu_j^i$. Lấy tổng hai vế theo $j \in E$:  
>  
> $$  
> 1 = \sum_{j \in E} \pi_j = \pi_i \sum_{j \in E} \mu_j^i = \pi_i m_i \implies m_i = \frac{1}{\pi_i} < \infty.  
> $$  
>  
> Vì đẳng thức này đúng với mọi trạng thái $i \in E$, suy ra mọi trạng thái đều có kỳ vọng thời điểm quay lại hữu hạn, tức mọi trạng thái đều là tái diễn dương.  
>  
> **Chứng minh hệ quả không gian hữu hạn:**  
> Giả sử $E$ hữu hạn và xích bất khả quy. Theo Mệnh đề Tính hữu hạn của kỳ vọng thời điểm chạm trong xích Markov bất khả quy hữu hạn, với mọi $i \in E$:  
>  
> $$  
> m_i = \mathbb{E}_i[T_i] < \infty.  
> $$  
>  
> Do $\mathbb{E}_i[T_i] < \infty$ nên $\mathbb{P}_i(T_i < \infty) = 1$, tức $i$ tái diễn; kết hợp với $m_i < \infty$, $i$ là tái diễn dương. Vậy mọi trạng thái đều tái diễn dương, theo định lý trên (điều kiện $(1) \implies (3)$) xích luôn tồn tại duy nhất một phân phối dừng.

> [!prp] Giá trị của Phân phối dừng theo Phân loại Trạng thái
> Cho xích Markov thuần nhất $(X_n)_{n \ge 0}$ trên không gian trạng thái hữu hạn $E$, được phân hoạch thành tập các trạng thái thoáng qua $S$ và các lớp giao tiếp đóng $C_1, \dots, C_r$:
> $$
> E = S \sqcup C_1 \sqcup \cdots \sqcup C_r.
> $$
> Với mọi phân phối dừng $\pi = (\pi_i)_{i \in E}$ của xích:
> 1. **Trên tập trạng thái thoáng qua:** $\pi_i = 0$ với mọi $i \in S$.
> 2. **Trên từng lớp giao tiếp đóng $C_\ell$ ($\ell = 1, \dots, r$):** Mỗi lớp đóng $C_\ell$ sở hữu một phân phối dừng riêng duy nhất $\rho^{(\ell)} = (\rho_j^{(\ell)})_{j \in C_\ell}$ thỏa mãn $\rho_j^{(\ell)} > 0$ ($\forall j \in C_\ell$) và $\sum_{j \in C_\ell} \rho_j^{(\ell)} = 1$. Khi đó, tọa độ của $\pi$ trên $C_\ell$ tỷ lệ thuận với $\rho^{(\ell)}$:
>    $$
>    \pi_j = \alpha_\ell \, \rho_j^{(\ell)}, \quad \forall j \in C_\ell,
>    $$
>    trong đó $\alpha_\ell = \sum_{j \in C_\ell} \pi_j \ge 0$ là tổng khối lượng xác suất dừng phân bổ trên lớp $C_\ell$. Đặc biệt, nếu $C_\ell = \{a\}$ là một trạng thái hấp thụ ($p_{aa} = 1$), thì $\rho^{(\ell)} = (1)$ và $\pi_a = \alpha_\ell$.

> [!prf] 
> **1. Chứng minh $\pi_i = 0$ với mọi trạng thái thoáng qua $i \in S$:**
> Giả sử $i \in S$ là trạng thái thoáng qua. Theo tính chất của trạng thái thoáng qua, kỳ vọng tổng số lần ghé thăm trạng thái $i$ xuất phát từ bất kỳ trạng thái $k \in E$ nào đều hữu hạn (theo hệ thức hàm Green $G(k, i) = \delta_{\{k=i\}} + \mathbb{P}_k(T_i < \infty) G(i, i) < \infty$):
> $$
> \sum_{n=0}^\infty p_{ki}^{(n)} = G(k, i) < \infty \implies \lim_{n \to \infty} p_{ki}^{(n)} = 0, \quad \forall k \in E.
> $$
> Vì $\pi$ là phân phối dừng nên $\pi = \pi P^n$ với mọi $n \ge 1$. Xét tọa độ thứ $i$:
> $$
> \pi_i = \sum_{k \in E} \pi_k p_{ki}^{(n)}.
> $$
> Do không gian trạng thái $E$ hữu hạn, lấy giới hạn khi $n \to \infty$ và hoán đổi giới hạn với tổng hữu hạn:
> $$
> \pi_i = \lim_{n \to \infty} \sum_{k \in E} \pi_k p_{ki}^{(n)} = \sum_{k \in E} \pi_k \left( \lim_{n \to \infty} p_{ki}^{(n)} \right) = \sum_{k \in E} \pi_k \cdot 0 = 0.
> $$
> 
> **2. Chứng minh cấu trúc của $\pi$ trên từng lớp đóng $C_\ell$:**
> Cố định một lớp giao tiếp đóng $C_\ell$. Theo định nghĩa lớp đóng, không có xác suất chuyển từ bên trong $C_\ell$ ra bên ngoài, tức $p_{jk} = 0$ với mọi $j \in C_\ell$ và $k \notin C_\ell$. Do đó, khối ma trận con $P_{C_\ell} = (p_{jk})_{j,k \in C_\ell}$ thỏa mãn:
> $$
> \sum_{k \in C_\ell} p_{jk} = \sum_{k \in E} p_{jk} = 1, \quad \forall j \in C_\ell,
> $$
> nghĩa là $P_{C_\ell}$ là một ma trận xác suất chuyển hợp lệ của một xích Markov con trên không gian hữu hạn $C_\ell$. Hơn nữa, vì mọi trạng thái trong $C_\ell$ giao tiếp với nhau, xích con này là **bất khả quy** trên không gian hữu hạn $C_\ell$. Theo hệ quả của Định lý Đặc trưng Tồn tại Phân phối dừng, tồn tại duy nhất một phân phối dừng $\rho^{(\ell)} = (\rho_j^{(\ell)})_{j \in C_\ell}$ của $P_{C_\ell}$ thỏa mãn $\rho^{(\ell)} P_{C_\ell} = \rho^{(\ell)}$, $\rho_j^{(\ell)} > 0$ và $\sum_{j \in C_\ell} \rho_j^{(\ell)} = 1$.
> 
> Bây giờ, xét phương trình cân bằng $\pi = \pi P$ tại một trạng thái $k \in C_\ell$ bất kỳ:
> $$
> \pi_k = \sum_{j \in E} \pi_j p_{jk} = \sum_{j \in S} \pi_j p_{jk} + \sum_{j \in C_\ell} \pi_j p_{jk} + \sum_{m \ne \ell} \sum_{j \in C_m} \pi_j p_{jk}.
> $$
> Ta đánh giá từng tổng ở vế phải:
> - Với $j \in S$: $\pi_j = 0$ theo chứng minh ở Phần 1.
> - Với $j \in C_m$ ($m \ne \ell$): vì $C_m$ là lớp đóng và $k \notin C_m$ nên $p_{jk} = 0$.
> 
> Phương trình trên rút gọn thành:
> $$
> \pi_k = \sum_{j \in C_\ell} \pi_j p_{jk}, \quad \forall k \in C_\ell.
> $$
> Điều này chứng tỏ vector thu hẹp $\pi|_{C_\ell} = (\pi_j)_{j \in C_\ell}$ thỏa mãn $\pi|_{C_\ell} P_{C_\ell} = \pi|_{C_\ell}$. Đặt $\alpha_\ell = \sum_{j \in C_\ell} \pi_j \ge 0$:
> - Nếu $\alpha_\ell = 0$: do $\pi_j \ge 0$ nên $\pi_j = 0 = 0 \cdot \rho_j^{(\ell)}$ với mọi $j \in C_\ell$.
> - Nếu $\alpha_\ell > 0$: vector chuẩn hóa $\frac{1}{\alpha_\ell} \pi|_{C_\ell}$ là một phân phối dừng của xích con bất khả quy trên $C_\ell$. Do tính duy nhất của $\rho^{(\ell)}$, ta có $\frac{1}{\alpha_\ell} \pi|_{C_\ell} = \rho^{(\ell)}$, tức $\pi_j = \alpha_\ell \rho_j^{(\ell)}$ với mọi $j \in C_\ell$.

> [!thm] Cấu trúc Tổ hợp Lồi của Tập Phân phối dừng trên Không gian Hữu hạn
> Cho xích Markov thuần nhất trên không gian trạng thái hữu hạn $E$ có phân hoạch gồm tập trạng thái thoáng qua $S$ và $r$ lớp giao tiếp đóng $C_1, \dots, C_r$ ($r \ge 1$). Với mỗi $\ell \in \{1, \dots, r\}$, gọi $\rho^{(\ell)}$ là phân phối dừng riêng duy nhất của lớp $C_\ell$, và ký hiệu $\widetilde{\rho}^{(\ell)}$ là vector mở rộng của $\rho^{(\ell)}$ lên toàn bộ $E$:
> $$
> \widetilde{\rho}_j^{(\ell)} = \begin{cases} \rho_j^{(\ell)}, & \text{nếu } j \in C_\ell, \\ 0, & \text{nếu } j \notin C_\ell. \end{cases}
> $$
> Khi đó:
> 1. **Biểu diễn nghiệm tổng quát:** Tập hợp tất cả các phân phối dừng của xích là bao lồi (*convex hull*) sinh bởi $r$ phân phối dừng cực biên $\widetilde{\rho}^{(1)}, \dots, \widetilde{\rho}^{(r)}$:
>    $$
>    \pi = \sum_{\ell=1}^r \alpha_\ell \, \widetilde{\rho}^{(\ell)}, \quad \text{với } \alpha_\ell \ge 0 \text{ và } \sum_{\ell=1}^r \alpha_\ell = 1.
>    $$
> 2. **Điều kiện cần và đủ để duy nhất:** Phân phối dừng của xích là **duy nhất** khi và chỉ khi xích có **đúng một lớp giao tiếp đóng** ($r = 1$). Khi $r \ge 2$, xích có vô số phân phối dừng tạo thành một đơn hình (*simplex*) $(r-1)$ chiều.

> [!prf] 
> **1. Chứng minh chiều thuận (Mọi phân phối dừng $\pi$ đều có dạng tổ hợp lồi):**
> Giả sử $\pi = (\pi_j)_{j \in E}$ là một phân phối dừng bất kỳ của xích. Theo Mệnh đề Giá trị của Phân phối dừng theo Phân loại Trạng thái:
> - Với $j \in S$: $\pi_j = 0$.
> - Với $j \in C_\ell$: $\pi_j = \alpha_\ell \rho_j^{(\ell)}$, trong đó $\alpha_\ell = \sum_{k \in C_\ell} \pi_k \ge 0$.
> 
> Sử dụng định nghĩa của các vector mở rộng $\widetilde{\rho}^{(\ell)}$ (vốn chỉ nhận giá trị khác $0$ trên $C_\ell$), tại mọi tọa độ $j \in E$ ta đều có thể viết đồng nhất:
> $$
> \pi_j = \sum_{\ell=1}^r \alpha_\ell \, \widetilde{\rho}_j^{(\ell)} \iff \pi = \sum_{\ell=1}^r \alpha_\ell \, \widetilde{\rho}^{(\ell)}.
> $$
> Hơn nữa, từ điều kiện chuẩn hóa của phân phối dừng $\pi$ trên toàn không gian $E = S \sqcup C_1 \sqcup \cdots \sqcup C_r$:
> $$
> 1 = \sum_{j \in E} \pi_j = \sum_{j \in S} \pi_j + \sum_{\ell=1}^r \sum_{j \in C_\ell} \pi_j = 0 + \sum_{\ell=1}^r \alpha_\ell = \sum_{\ell=1}^r \alpha_\ell.
> $$
> Vậy $\pi$ là một tổ hợp lồi của các $\widetilde{\rho}^{(1)}, \dots, \widetilde{\rho}^{(r)}$.
> 
> **2. Chứng minh chiều đảo (Mọi tổ hợp lồi đều là một phân phối dừng):**
> Trước hết, kiểm tra mỗi vector mở rộng $\widetilde{\rho}^{(\ell)}$ đều là một phân phối dừng của $P$:
> - Rõ ràng $\widetilde{\rho}_j^{(\ell)} \ge 0$ với mọi $j \in E$ và $\sum_{j \in E} \widetilde{\rho}_j^{(\ell)} = \sum_{j \in C_\ell} \rho_j^{(\ell)} = 1$.
> - Xét tọa độ thứ $k$ của vector $\widetilde{\rho}^{(\ell)} P$:
>   $$
>   (\widetilde{\rho}^{(\ell)} P)_k = \sum_{j \in E} \widetilde{\rho}_j^{(\ell)} p_{jk} = \sum_{j \in C_\ell} \rho_j^{(\ell)} p_{jk}.
>   $$
>   + Nếu $k \in C_\ell$: $\sum_{j \in C_\ell} \rho_j^{(\ell)} p_{jk} = (\rho^{(\ell)} P_{C_\ell})_k = \rho_k^{(\ell)} = \widetilde{\rho}_k^{(\ell)}$.
>   + Nếu $k \notin C_\ell$: vì $C_\ell$ là lớp đóng nên $p_{jk} = 0$ với mọi $j \in C_\ell$, suy ra $(\widetilde{\rho}^{(\ell)} P)_k = 0 = \widetilde{\rho}_k^{(\ell)}$.
>   Vậy $\widetilde{\rho}^{(\ell)} P = \widetilde{\rho}^{(\ell)}$ với mọi $\ell = 1, \dots, r$.
> 
> Bây giờ, với bộ hệ số tùy ý $\alpha_1, \dots, \alpha_r \ge 0$ thỏa mãn $\sum_{\ell=1}^r \alpha_\ell = 1$, đặt $\pi = \sum_{\ell=1}^r \alpha_\ell \widetilde{\rho}^{(\ell)}$. Ta có $\pi_j \ge 0$ với mọi $j \in E$, và nhờ tính tuyến tính của phép nhân ma trận và phép lấy tổng:
> $$
> \pi P = \left( \sum_{\ell=1}^r \alpha_\ell \widetilde{\rho}^{(\ell)} \right) P = \sum_{\ell=1}^r \alpha_\ell (\widetilde{\rho}^{(\ell)} P) = \sum_{\ell=1}^r \alpha_\ell \widetilde{\rho}^{(\ell)} = \pi,
> $$
> $$
> \sum_{j \in E} \pi_j = \sum_{\ell=1}^r \alpha_\ell \left( \sum_{j \in E} \widetilde{\rho}_j^{(\ell)} \right) = \sum_{\ell=1}^r \alpha_\ell \cdot 1 = 1.
> $$
> Do đó $\pi$ là một phân phối dừng hợp lệ.
> 
> **3. Chứng minh điều kiện cần và đủ để duy nhất:**
> - **Điều kiện đủ ($r = 1$):** Khi $r = 1$, ràng buộc $\sum_{\ell=1}^1 \alpha_\ell = 1$ ép duy nhất $\alpha_1 = 1$, nên $\pi = \widetilde{\rho}^{(1)}$ là duy nhất.
> - **Điều kiện cần (Phản chứng khi $r \ge 2$):** Vì $C_1, \dots, C_r$ là các lớp giao tiếp đôi một rời nhau nên các vector $\widetilde{\rho}^{(1)}, \dots, \widetilde{\rho}^{(r)}$ có tập giá (*support*) rời nhau từng đôi một ($\operatorname{supp}(\widetilde{\rho}^{(\ell)}) = C_\ell$), do đó chúng **độc lập tuyến tính**. Khi $r \ge 2$, các phân phối dừng cực biên $\widetilde{\rho}^{(1)}$ và $\widetilde{\rho}^{(2)}$ phân biệt nhau ($\widetilde{\rho}^{(1)} \ne \widetilde{\rho}^{(2)}$), kéo theo mọi điểm trên đoạn nối $\alpha \widetilde{\rho}^{(1)} + (1-\alpha)\widetilde{\rho}^{(2)}$ ($\alpha \in [0, 1]$) đều là các phân phối dừng khác nhau. Vậy phân phối dừng không duy nhất.

# Chu kỳ của trạng thái và tính phi chu kỳ

> [!def] Chu kỳ của trạng thái (Periodicity)
> Cho xích Markov $(X_n)_{n \ge 0}$ thuần nhất trên không gian trạng thái $E$ với ma trận chuyển $P$. Với mỗi trạng thái $i \in E$, tập hợp các số bước quay lại có xác suất dương được định nghĩa bởi:
> 
> $$
> \mathcal{T}(i) := \{n \ge 1 : p_{ii}^{(n)} > 0\}.
> $$
> 
> **Chu kỳ** (*period*) của trạng thái $i$, ký hiệu là $d(i)$, là ước số chung lớn nhất (*greatest common divisor*) của tập hợp $\mathcal{T}(i)$:
> 
> $$
> d(i) = \gcd \{n \ge 1 : p_{ii}^{(n)} > 0\} = \gcd \mathcal{T}(i).
> $$
> 
> *(Quy ước $d(i) = 0$ nếu tập $\mathcal{T}(i) = \emptyset$. Khi xích bất khả quy và tái diễn, $\mathcal{T}(i) \ne \emptyset$ nên $d(i) \ge 1$).*
> 
> - Nếu $d(i) = 1$, trạng thái $i$ được gọi là **phi chu kỳ** (*aperiodic*).
> - Nếu $d(i) > 1$, trạng thái $i$ được gọi là **có chu kỳ** (*periodic*) với chu kỳ $d(i)$.

> [!def] Xích Markov phi chu kỳ
> Một xích Markov $(X_n)_{n \ge 0}$ được gọi là **phi chu kỳ** (*aperiodic*) nếu mọi trạng thái của nó đều là phi chu kỳ; ngược lại, xích được gọi là **có chu kỳ** (*periodic*).

> [!rem] Dấu hiệu nhận biết nhanh trạng thái phi chu kỳ
> 1. Nếu trạng thái $i$ có vòng lặp tự thân với xác suất dương ($p_{ii} > 0$), thì $1 \in \mathcal{T}(i)$. Vì $\gcd(1, \dots) = 1$, ta có ngay $d(i) = 1$.
> 2. Nếu tồn tại hai số nguyên nguyên tố cùng nhau $u, v \ge 1$ ($\gcd(u, v) = 1$) sao cho $p_{ii}^{(u)} > 0$ và $p_{ii}^{(v)} > 0$, thì $d(i) = 1$.

> [!obs] Tính tất định của Tập hợp các Bước Quay lại $\mathcal{T}(i)$
> Với mỗi trạng thái $i \in E$, tập hợp $\mathcal{T}(i) = \{n \ge 1 : p_{ii}^{(n)} > 0\}$ là một **tập con tất định** (*deterministic subset*) của tập số nguyên dương $\mathbb{N}^*$.
> 
> Khác với biến ngẫu nhiên thời điểm quay lại đầu tiên $T_i: \Omega \to \mathbb{N}^* \cup \{\infty\}$ phụ thuộc vào quỹ đạo ngẫu nhiên $\omega$, giá trị của các xác suất chuyển sau $n$ bước $p_{ii}^{(n)} = (P^n)_{ii} = \mathbb{P}_i(X_n = i) \in [0, 1]$ hoàn toàn cố định ngay từ đầu bởi cấu trúc ma trận chuyển $P$. Mệnh đề $p_{ii}^{(n)} > 0$ nhận giá trị chân lý tất định với từng $n \ge 1$.

> [!prp] Biểu diễn Tập hợp $\mathcal{T}(i)$ qua Thời điểm Quay lại Đầu tiên $T_i$
> Cho trạng thái $i \in E$ và gọi $\mathcal{S}(i) := \{m \ge 1 : \mathbb{P}_i(T_i = m) > 0\}$ là tập các giá trị khả dĩ của thời điểm quay lại đầu tiên $T_i = \inf\{n \ge 1 : X_n = i\}$ (tức các độ dài khả dĩ của hành trình tái sinh đầu tiên của $i$).
> 
> Khi đó, tập hợp các bước quay lại $\mathcal{T}(i)$ trùng khớp với tập hợp tất cả các tổng hữu hạn các phần tử thuộc $\mathcal{S}(i)$:
> 
> $$
> \mathcal{T}(i) = \left\{ \sum_{k=1}^r m_k : r \ge 1, \, m_k \in \mathcal{S}(i) \right\}.
> $$

> [!prf] Chứng minh Biểu diễn Tập hợp $\mathcal{T}(i)$ qua Thời điểm Quay lại Đầu tiên $T_i$
> Đặt $A = \left\{ \sum_{k=1}^r m_k : r \ge 1, \, m_k \in \mathcal{S}(i) \right\}$.
> 
> **1. Chứng minh $A \subseteq \mathcal{T}(i)$:**
> Lấy tùy ý $m \in \mathcal{S}(i)$, theo định nghĩa ta có $\mathbb{P}_i(T_i = m) > 0$. Theo Biểu diễn Tập hợp của các Biến cố Thời điểm Chạm:
> $$
> \{T_i = m\} = \{X_1 \ne i, \dots, X_{m-1} \ne i, \, X_m = i\} \subseteq \{X_m = i\}.
> $$
> Do tính đơn điệu của độ đo xác suất $\mathbb{P}_i$:
> $$
> p_{ii}^{(m)} = \mathbb{P}_i(X_m = i) \ge \mathbb{P}_i(T_i = m) > 0 \implies m \in \mathcal{T}(i).
> $$
> Suy ra $\mathcal{S}(i) \subseteq \mathcal{T}(i)$. Mặt khác, nếu $u, v \in \mathcal{T}(i)$, theo phương trình Chapman–Kolmogorov:
> $$
> p_{ii}^{(u+v)} = \sum_{k \in E} p_{ik}^{(u)} p_{ki}^{(v)} \ge p_{ii}^{(u)} p_{ii}^{(v)} > 0 \implies u + v \in \mathcal{T}(i).
> $$
> Do đó $\mathcal{T}(i)$ đóng dưới phép cộng thông thường. Từ đó suy ra mọi tổng hữu hạn các phần tử thuộc $\mathcal{S}(i)$ đều phải nằm trong $\mathcal{T}(i)$, tức là $A \subseteq \mathcal{T}(i)$.
> 
> **2. Chứng minh $\mathcal{T}(i) \subseteq A$:**
> Ta chứng minh bằng quy nạp theo $n \ge 1$ rằng nếu $n \in \mathcal{T}(i)$ thì $n \in A$:
> - Với $n = 1$: Nếu $1 \in \mathcal{T}(i) \iff p_{ii}^{(1)} > 0$. Vì $T_i = \inf\{m \ge 1 : X_m = i\}$ nên $\{T_i = 1\} = \{X_1 = i\}$, kéo theo $\mathbb{P}_i(T_i = 1) = p_{ii}^{(1)} > 0 \implies 1 \in \mathcal{S}(i) \subseteq A$.
> - Giả sử khẳng định đúng với mọi $k < n$. Xét $n \in \mathcal{T}(i)$, tức $p_{ii}^{(n)} > 0$. Áp dụng Mệnh đề Phân hoạch theo Thời điểm Chạm đầu tiên:
>   $$
>   p_{ii}^{(n)} = \sum_{\ell=1}^n \mathbb{P}_i(T_i = \ell) p_{ii}^{(n-\ell)}.
>   $$
>   Vì $p_{ii}^{(n)} > 0$, bắt buộc phải tồn tại ít nhất một chỉ số $\ell \in \{1, \dots, n\}$ sao cho $\mathbb{P}_i(T_i = \ell) > 0$ và $p_{ii}^{(n-\ell)} > 0$.
>   Từ $\mathbb{P}_i(T_i = \ell) > 0$, ta có $\ell \in \mathcal{S}(i)$.
>   Xét thừa số $p_{ii}^{(n-\ell)}$:
>   + Nếu $\ell = n$: ta có $n = \ell \in \mathcal{S}(i) \subseteq A$.
>   + Nếu $1 \le \ell < n$: ta có $1 \le n - \ell < n$ và $p_{ii}^{(n-\ell)} > 0 \implies (n - \ell) \in \mathcal{T}(i)$. Theo giả thiết quy nạp, $(n - \ell) \in A$, tức là tồn tại phân tích $n - \ell = \sum_{k=1}^r m_k$ với $m_k \in \mathcal{S}(i)$. Suy ra:
>     $$
>     n = \ell + (n - \ell) = \ell + \sum_{k=1}^r m_k \in A.
>     $$
> Theo nguyên lý quy nạp toán học, $\mathcal{T}(i) \subseteq A$.
> 
> Kết hợp hai chiều, ta có đẳng thức tập hợp $\mathcal{T}(i) = A$.

> [!thm] Sự Đồng nhất của Chu kỳ qua Thời điểm Quay lại Đầu tiên
> Chu kỳ của trạng thái $i \in E$ hoàn toàn được xác định thông qua ước số chung lớn nhất của tập các giá trị khả dĩ của thời điểm quay lại đầu tiên $T_i$:
> 
> $$
> d(i) = \gcd \mathcal{T}(i) = \gcd \mathcal{S}(i) = \gcd \{m \ge 1 : \mathbb{P}_i(T_i = m) > 0\}.
> $$

> [!prf] Chứng minh Sự Đồng nhất của Chu kỳ qua Thời điểm Quay lại Đầu tiên
> Đặt $d_1 = \gcd \mathcal{T}(i)$ và $d_2 = \gcd \mathcal{S}(i)$.
> 
> **1. Chứng minh $d_1 \mid d_2$:**
> Theo Mệnh đề Biểu diễn Tập hợp $\mathcal{T}(i)$ qua Thời điểm Quay lại Đầu tiên $T_i$, ta có $\mathcal{S}(i) \subseteq \mathcal{T}(i)$. Bất kỳ ước chung nào của tập $\mathcal{T}(i)$ đều là ước chung của tập con $\mathcal{S}(i)$. Do đó:
> $$
> d_1 \mid d_2 \implies d_1 \le d_2.
> $$
> 
> **2. Chứng minh $d_2 \mid d_1$:**
> Cũng theo mệnh đề trên, mọi phần tử $n \in \mathcal{T}(i)$ đều có dạng biểu diễn $n = \sum_{k=1}^r m_k$ với $m_k \in \mathcal{S}(i)$.
> Vì $d_2 = \gcd \mathcal{S}(i)$ nên $d_2$ là ước của mọi $m_k$ ($m_k \equiv 0 \pmod{d_2}$ với mọi $k$). Khi đó:
> $$
> n = \sum_{k=1}^r m_k \equiv \sum_{k=1}^r 0 \equiv 0 \pmod{d_2}.
> $$
> Hệ thức này nghiệm đúng với mọi $n \in \mathcal{T}(i)$, chứng tỏ $d_2$ là một ước chung của tập hợp $\mathcal{T}(i)$. Vì $d_1$ là ước chung lớn nhất của $\mathcal{T}(i)$, ta suy ra:
> $$
> d_2 \mid d_1 \implies d_2 \le d_1.
> $$
> 
> Từ hai chiều suy biến số học trên, ta thu được $d_1 = d_2$, tức là $d(i) = \gcd \mathcal{T}(i) = \gcd \mathcal{S}(i)$.

> [!thm] Sự bảo toàn chu kỳ qua quan hệ giao tiếp (Tính chất lớp của Chu kỳ)
> Chu kỳ là một **tính chất theo lớp** (*class property*): Nếu hai trạng thái $i$ và $j$ giao tiếp với nhau ($i \leftrightarrow j$), thì:
> 
> $$
> d(i) = d(j).
> $$
> 
> Do đó, trong một xích Markov bất khả quy, mọi trạng thái đều có cùng một chu kỳ; ta gọi chung đại lượng này là **chu kỳ của xích Markov**.

> [!prf] Chứng minh Sự bảo toàn chu kỳ qua quan hệ giao tiếp
> Vì $i \leftrightarrow j$, theo định nghĩa quan hệ giao tiếp, tồn tại hai số nguyên $m, n \ge 1$ sao cho:
> $$
> p_{ij}^{(m)} > 0 \quad \text{và} \quad p_{ji}^{(n)} > 0.
> $$
> 
> Theo phương trình Chapman–Kolmogorov:
> $$
> p_{ii}^{(m+n)} = \sum_{r \in E} p_{ir}^{(m)} p_{ri}^{(n)} \ge p_{ij}^{(m)} p_{ji}^{(n)} > 0 \implies (m + n) \in \mathcal{T}(i).
> $$
> Theo định nghĩa của chu kỳ, $d(i)$ là ước chung của mọi phần tử thuộc $\mathcal{T}(i)$, do đó $d(i)$ là ước của $m + n$:
> $$
> (m + n) \equiv 0 \pmod{d(i)}.
> $$
> 
> Bây giờ, lấy một số nguyên $s \in \mathcal{T}(j)$ tùy ý, tức là $p_{jj}^{(s)} > 0$. Xét các mốc thời gian $0 < m < m + s < m + s + n$. Theo mệnh đề **Phân phối Đồng thời qua Nhiều Thời điểm (Shift Invariance)** kết hợp phương trình Chapman–Kolmogorov:
> $$
> p_{ii}^{(m + s + n)} \ge \mathbb{P}_i(X_m = j, \, X_{m+s} = j, \, X_{m+s+n} = i) = p_{ij}^{(m)} p_{jj}^{(s)} p_{ji}^{(n)} > 0.
> $$
> Suy ra $(m + s + n) \in \mathcal{T}(i)$, kéo theo $d(i)$ cũng là ước của $m + s + n$:
> $$
> (m + s + n) \equiv 0 \pmod{d(i)}.
> $$
> Lấy hiệu hai số nguyên chia hết cho $d(i)$:
> $$
> s = (m + s + n) - (m + n) \equiv 0 - 0 \equiv 0 \pmod{d(i)}.
> $$
> Vì hệ thức này đúng với mọi $s \in \mathcal{T}(j)$, đại lượng $d(i)$ là một ước số chung của tập hợp $\mathcal{T}(j)$. Theo tính chất của ước số chung lớn nhất $d(j) = \gcd \mathcal{T}(j)$:
> $$
> d(i) \mid d(j) \implies d(i) \le d(j).
> $$
> 
> Hoán đổi vai trò của $i$ và $j$ trong lập luận trên, ta thu được $d(j) \mid d(i) \implies d(j) \le d(i)$.
> 
> Kết hợp hai bất đẳng thức, ta kết luận $d(i) = d(j)$.

> [!lem] Tính dương đều của xác suất chuyển khi phi chu kỳ (Bổ đề Bước nhảy Đủ lớn)
> Cho xích Markov $(X_n)_{n \ge 0}$ và trạng thái $i \in E$ phi chu kỳ ($d(i) = 1$). Khi đó tồn tại một số nguyên $N_0 \in \mathbb{N}^*$ sao cho:
> 
> $$
> p_{ii}^{(n)} > 0, \quad \forall n \ge N_0.
> $$
> 
> Hơn nữa, nếu xích Markov bất khả quy và phi chu kỳ, thì với mọi cặp trạng thái $i, j \in E$, tồn tại $N(i, j) \in \mathbb{N}^*$ sao cho:
> 
> $$
> p_{ij}^{(n)} > 0, \quad \forall n \ge N(i, j).
> $$

> [!prf] Chứng minh Tính dương đều của xác suất chuyển khi phi chu kỳ
> **Bước 1: Tìm hai phần tử liên tiếp trong $\mathcal{T}(i)$ (hoặc chỉ ra $1 \in \mathcal{T}(i)$)**
> Xét tập $\mathcal{T}(i) = \{n \ge 1 : p_{ii}^{(n)} > 0\}$. Theo phương trình Chapman–Kolmogorov, nếu $u, v \in \mathcal{T}(i)$ thì $p_{ii}^{(u+v)} \ge p_{ii}^{(u)} p_{ii}^{(v)} > 0$, do đó $\mathcal{T}(i)$ đóng dưới phép cộng thông thường.
> 
> Do $d(i) = \gcd \mathcal{T}(i) = 1$, tồn tại tập con hữu hạn $\{a_1, \dots, a_k\} \subseteq \mathcal{T}(i)$ sao cho $\gcd(a_1, \dots, a_k) = 1$ (dãy ước chung $\gcd(a_1, \dots, a_m)$ giảm theo $m$ nên dừng ở $1$ sau hữu hạn bước). Theo đồng nhất thức Bézout, tồn tại $c_1, \dots, c_k \in \mathbb{Z}$ sao cho $\sum_{j=1}^k c_j a_j = 1$. Tách các hệ số theo dấu:
> 
> $$
> u := \sum_{c_j > 0} c_j a_j, \qquad v := \sum_{c_j < 0} (-c_j) a_j, \qquad u - v = 1.
> $$
> 
> Vì $\mathcal{T}(i)$ đóng dưới phép cộng, $u \in \mathcal{T}(i)$ và $v \in \mathcal{T}(i) \cup \{0\}$ (giá trị $0$ khi tổng rỗng).
> - **Nếu $v = 0$:** thì $u = 1 \in \mathcal{T}(i)$, tức $p_{ii} > 0$. Khi đó $p_{ii}^{(n)} \ge (p_{ii})^n > 0$ với mọi $n \ge 1$, bổ đề đúng với $N_0 = 1$ và ta bỏ qua Bước 2.
> - **Nếu $v \ge 1$:** đặt $a := v$ và $b := v + 1 = u$. Khi đó $a, b \in \mathcal{T}(i)$ và $\gcd(a, b) = 1$ (hai số nguyên liên tiếp).
> **Bước 2: Phủ kín mọi số nguyên đủ lớn bằng tổ hợp không âm của $a$ và $b$**
> Cố định hai số $a, b \in \mathcal{T}(i)$ với $\gcd(a, b) = 1$.
> Xét tập hợp các bội số $\{0 \cdot b, 1 \cdot b, 2 \cdot b, \dots, (a - 1) \cdot b\}$. 
> 
> Vì $\gcd(a, b) = 1$, khi chia $a$ số này cho $a$, ta nhận được $a$ số dư đôi một khác nhau trong tập $\{0, 1, \dots, a - 1\}$. Do đó, với mỗi số dư $r \in \{0, 1, \dots, a - 1\}$, luôn tồn tại duy nhất một số nguyên $x_r \in \{0, 1, \dots, a - 1\}$ sao cho:
> $$
> x_r \cdot b \equiv r \pmod a.
> $$
> 
> Đặt ngưỡng $N_0 = a \cdot b$. Lấy tùy ý số nguyên $n \ge N_0$. 
> Chia $n$ cho $a$, ta có $n = q \cdot a + r$ với $q \in \mathbb{N}$ và $r \in \{0, 1, \dots, a - 1\}$. 
> Theo kết quả trên, xét hiệu $n - x_r \cdot b$:
> $$
> n - x_r \cdot b \equiv r - r \equiv 0 \pmod a.
> $$
> Do đó, tồn tại số nguyên $y$ sao cho:
> $$
> n - x_r \cdot b = y \cdot a \iff n = x_r \cdot b + y \cdot a.
> $$
> Ta đánh giá dấu của hệ số $y$:
> $$
> y = \frac{n - x_r \cdot b}{a} \ge \frac{N_0 - (a - 1)b}{a} = \frac{ab - ab + b}{a} = \frac{b}{a} > 0.
> $$
> Như vậy, với mọi $n \ge N_0$, số nguyên $n$ luôn được biểu diễn dưới dạng tổ hợp tuyến tính với các hệ số nguyên không âm $x_r \ge 0$ và $y > 0$:
> $$
> n = x_r \cdot b + y \cdot a.
> $$
> 
> Vì $a, b \in \mathcal{T}(i)$ và $\mathcal{T}(i)$ đóng dưới phép cộng, nên:
> $$
> x_r \cdot b \in \mathcal{T}(i) \cup \{0\} \quad \text{và} \quad y \cdot a \in \mathcal{T}(i) \implies n = x_r \cdot b + y \cdot a \in \mathcal{T}(i).
> $$
> Do đó $p_{ii}^{(n)} > 0$ với mọi $n \ge N_0$.
> 
> **Bước 3: Mở rộng cho cặp trạng thái $(i, j)$ bất kỳ khi xích bất khả quy**
> Khi xích bất khả quy, với mọi cặp $(i, j) \in E^2$, luôn tồn tại $m \ge 0$ sao cho $p_{ij}^{(m)} > 0$. 
> Với mọi $n \ge N_0 + m$, ta có $n - m \ge N_0$. Áp dụng phương trình Chapman–Kolmogorov:
> $$
> p_{ij}^{(n)} = \sum_{k \in E} p_{ik}^{(n-m)} p_{kj}^{(m)} \ge p_{ii}^{(n-m)} p_{ij}^{(m)}.
> $$
> Do $n - m \ge N_0$ nên $p_{ii}^{(n-m)} > 0$. Kết hợp với $p_{ij}^{(m)} > 0$, ta suy ra:
> $$
> p_{ij}^{(n)} \ge p_{ii}^{(n-m)} p_{ij}^{(m)} > 0, \quad \forall n \ge N_0 + m.
> $$
> Đặt $N(i, j) = N_0 + m$, bổ đề được chứng minh hoàn tất.

> [!exm] Nhận biết tính phi chu kỳ qua vòng lặp tự thân
> Xét xích Markov trên không gian trạng thái $E = \{0, 1, 2, 3\}$ với ma trận chuyển:
> 
> $$
> P = \begin{pmatrix} 0 & \frac{1}{4} & 0 & \frac{3}{4} \\ \frac{1}{2} & 0 & \frac{1}{3} & \frac{1}{6} \\ 0 & 0 & 0 & 1 \\ 0 & \frac{1}{2} & \frac{1}{4} & \frac{1}{4} \end{pmatrix}.
> $$
> 
> 1. Kiểm tra tính bất khả quy: xích có chu trình nối mọi trạng thái $0 \to 1 \to 2 \to 3 \to 1 \to 0$, do đó mọi trạng thái đều giao tiếp với nhau. Xích bất khả quy.
> 2. Xác định chu kỳ: Tại trạng thái $3$, xích có vòng lặp tự thân với xác suất $p_{33} = \frac{1}{4} > 0$. Suy ra $1 \in \mathcal{T}(3) \implies d(3) = 1$.
> 3. Áp dụng Định lý Sự bảo toàn chu kỳ qua quan hệ giao tiếp: vì xích bất khả quy nên $d(0) = d(1) = d(2) = d(3) = 1$. Xích là **phi chu kỳ**.

> [!exm] Xích có chu kỳ dạng chu trình tất định
> Xét xích Markov xác định trên $E = \{0, 1, 2\}$ chuyển động một chiều theo chu trình $0 \to 1 \to 2 \to 0$ với xác suất bằng $1$:
> 
> $$
> p_{01} = 1, \quad p_{12} = 1, \quad p_{20} = 1.
> $$
> 
> Từ mỗi trạng thái $i$, thời điểm quay lại đầu tiên $T_i$ nhận giá trị duy nhất là $3$ với xác suất $\mathbb{P}_i(T_i = 3) = 1$. Do đó:
> 
> $$
> \mathcal{S}(i) = \{3\}.
> $$
> 
> Theo Định lý Sự Đồng nhất của Chu kỳ qua Thời điểm Quay lại Đầu tiên:
> 
> $$
> d(i) = \gcd \mathcal{S}(i) = \gcd\{3\} = 3, \quad \forall i \in \{0, 1, 2\}.
> $$
> 
> Tập hợp các bước quay lại là $\mathcal{T}(i) = \{3, 6, 9, \dots\}$. Xích là xích có chu kỳ với **chu kỳ $d = 3$**.

> [!exm] Phân biệt chu kỳ qua độ dài các chu trình nguyên tố cùng nhau
> 1. Xét ma trận chuyển $P = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ trên $E = \{0, 1\}$: từ trạng thái $0$, xích chỉ có thể quay lại sau số bước chẵn. Do đó $\mathcal{S}(0) = \{2\}$, suy ra $\mathcal{T}(0) = \{2, 4, 6, \dots\}$ và $d = \gcd\{2, 4, 6, \dots\} = 2$. Xích có **chu kỳ $2$**.
> 2. Xét xích Markov trên $E = \{0, 1, 2\}$ với ma trận chuyển: 
> $$P = \begin{pmatrix} 0 & 1 & 0 \\ \frac{1}{2} & 0 & \frac{1}{2} \\ 1 & 0 & 0 \end{pmatrix}.
> $$
> Xích bất khả quy (có chu trình $0 \to 1 \to 2 \to 0$ đi qua mọi trạng thái). Từ trạng thái $0$ tồn tại đồng thời hai hành trình tái sinh: $0 \to 1 \to 0$ (độ dài $2$, xác suất $\frac{1}{2}$) và $0 \to 1 \to 2 \to 0$ (độ dài $3$, xác suất $\frac{1}{2}$). Do đó $\mathcal{S}(0) = \{2, 3\}$ và $d(0) = \gcd\{2, 3\} = 1$. Áp dụng tính chất lớp, xích là **phi chu kỳ**.

# Hội tụ về cân bằng và Định lý Ergodic

> [!def] Xích Markov Ergodic
> Một xích Markov $(X_n)_{n \ge 0}$ thuần nhất trên không gian trạng thái $E$ được gọi là **ergodic** nếu nó đồng thời thỏa mãn ba tính chất:
> 1. **Bất khả quy** (*irreducible*);
> 2. **Tái diễn dương** (*positive recurrent*);
> 3. **Phi chu kỳ** (*aperiodic*).
> 
> *Lưu ý:* Định lý Hội tụ về Phân phối Dừng dùng cả ba điều kiện, còn Định lý Ergodic (luật số lớn) chỉ cần hai điều kiện đầu.

> [!rem] Vai trò của từng điều kiện trong tính chất Ergodic
> - **Bất khả quy và Tái diễn dương:** Theo Định lý Đặc trưng Tồn tại Phân phối dừng, xích đảm bảo tồn tại một phân phối dừng duy nhất $\pi$ và thỏa mãn $\pi_j = \frac{1}{\mathbb{E}_j[T_j]} > 0$ với mọi $j \in E$.
> - **Phi chu kỳ ($d = 1$):** Đảm bảo rằng nhịp bước đi của xích không bị chia cắt thành các pha dao động tuần hoàn, cho phép dãy xác suất chuyển $p_{ij}^{(n)}$ hội tụ về một hằng số theo thời gian mà không bị dao động chu kỳ.

> [!thm] Định lý Hội tụ về Phân phối Dừng (Convergence to Equilibrium)
> Cho xích Markov $(X_n)_{n \ge 0}$ là ergodic (bất khả quy, tái diễn dương, phi chu kỳ) với phân phối dừng duy nhất $\pi$.
> 
> Khi đó:
> 1. Với mọi trạng thái xuất phát $i \in E$ và trạng thái đích $j \in E$:
>    $$
>    \lim_{n \to \infty} p_{ij}^{(n)} = \pi_j = \frac{1}{\mathbb{E}_j[T_j]}.
>    $$
> 2. Với mọi phân phối ban đầu bất kỳ $\lambda = (\lambda_i)_{i \in E}$:
>    $$
>    \lim_{n \to \infty} \mathbb{P}_\lambda(X_n = j) = \lim_{n \to \infty} (\lambda P^n)_j = \pi_j, \quad \forall j \in E.
>    $$
> 
> Nói cách khác, về lâu dài khi thời gian $n \to \infty$, phân phối của xích sẽ tiệm cận về phân phối dừng $\pi$ và hoàn toàn **quên đi trạng thái xuất phát ban đầu**. Khi đó, ma trận xác suất chuyển $P^n$ tiến về một ma trận mà mọi hàng đều đồng nhất và bằng vector $\pi$:
> 
> $$
> \lim_{n \to \infty} P^n = \begin{pmatrix} \pi_1 & \pi_2 & \dots \\ \pi_1 & \pi_2 & \dots \\ \vdots & \vdots & \ddots \end{pmatrix} = \mathbf{1} \pi.
> $$

> [!prf] Chứng minh Định lý Hội tụ về Phân phối Dừng
> Ta chứng minh bằng phương pháp ghép cặp đôi ngẫu nhiên (*Coupling Method* do Doeblin đề xuất), trước hết cho $E$ hữu hạn; phần mở rộng cho $E$ đếm được ở cuối chứng minh:
> 
> **Bước 1: Xây dựng xích ghép đôi (Bivariate Markov Chain)**
> Xét hai bản sao độc lập của xích:
> - $(X_n)_{n \ge 0}$ có phân phối ban đầu tùy ý $\lambda$ và ma trận chuyển $P$.
> - $(Y_n)_{n \ge 0}$ khởi đầu từ chính phân phối dừng $\pi$ (tức $\mathbb{P}(Y_0 = j) = \pi_j$) và có cùng ma trận chuyển $P$.
> 
> Vì $Y_0 \sim \pi$ và $\pi$ là phân phối dừng, theo Mệnh đề Tính dừng ngặt của Xích Markov, với mọi bước $n \ge 0$ ta luôn có:
> $$
> \mathbb{P}(Y_n = j) = \pi_j, \quad \forall j \in E.
> $$
> 
> Quá trình ghép đôi $W_n = (X_n, Y_n)$ là một xích Markov trên không gian tích $E \times E$ với ma trận chuyển độc lập $p_{(i_1, i_2), (j_1, j_2)} = p_{i_1 j_1} p_{i_2 j_2}$.
> Do $(X_n)$ là ergodic (bất khả quy và phi chu kỳ), theo Bổ đề Bước nhảy Đủ lớn, với mọi cặp trạng thái $(i_1, j_1)$ và $(i_2, j_2)$, tồn tại ngưỡng thời gian $N$ để $p_{i_1 j_1}^{(n)} > 0$ và $p_{i_2 j_2}^{(n)} > 0$ với mọi $n \ge N$. Suy ra:
> $$
> p_{(i_1, i_2), (j_1, j_2)}^{(n)} = p_{i_1 j_1}^{(n)} p_{i_2 j_2}^{(n)} > 0, \quad \forall n \ge N.
> $$
> Do đó xích tích $W_n$ cũng bất khả quy trên không gian hữu hạn $E \times E$.
> 
> **Bước 2: Thời điểm gặp nhau (Coupling Time)**
> Định nghĩa thời điểm gặp nhau đầu tiên giữa hai xích là:
> $$
> \tau = \inf\{n \ge 0 : X_n = Y_n\}.
> $$
> Cố định $k \in E$ và đặt $T_{(k,k)} = \inf\{n \ge 1 : W_n = (k, k)\}$. Vì $(k, k)$ nằm trên đường chéo nên $\tau \le T_{(k,k)}$ (hoặc $\tau = 0$ nếu $X_0 = Y_0$). Xích tích $W_n$ bất khả quy trên không gian hữu hạn $E \times E$, theo Mệnh đề Tính hữu hạn của kỳ vọng thời điểm chạm trong xích Markov bất khả quy hữu hạn, $\mathbb{E}_w[T_{(k,k)}] < \infty$ với mọi trạng thái xuất phát $w \in E \times E$. Phân phối ban đầu của $W$ là $\lambda \otimes \pi$, tổ hợp lồi hữu hạn của các $\delta_w$, nên:
> $$
> \mathbb{E}[\tau] \le \mathbb{E}[T_{(k,k)}] < \infty \implies \mathbb{P}(\tau < \infty) = 1 \iff \lim_{n \to \infty} \mathbb{P}(\tau > n) = 0.
> $$
> 
> **Bước 3: Đánh giá khoảng cách sai khác**
> Với mỗi trạng thái $j \in E$ và mốc bước $n$:
> $$
> \mathbb{P}(X_n = j) - \mathbb{P}(Y_n = j) = \mathbb{P}(X_n = j, \, \tau \le n) + \mathbb{P}(X_n = j, \, \tau > n) - \big(\mathbb{P}(Y_n = j, \, \tau \le n) + \mathbb{P}(Y_n = j, \, \tau > n)\big).
> $$
> Với mỗi $0 \le m \le n$, biến cố $\{\tau = m\}$ thuộc quá khứ của xích tích $W$ đến thời điểm $m$, và trên biến cố này $X_m = Y_m$. Áp dụng tính chất Markov của $W$ tại thời điểm $m$ (hai thành phần độc lập và cùng ma trận chuyển $P$), với mỗi $j \in E$:
> 
> $$
> \mathbb{P}(X_n = j, \, \tau = m) = \sum_{k \in E} \mathbb{P}(\tau = m, \, X_m = k) \, p_{kj}^{(n-m)} = \sum_{k \in E} \mathbb{P}(\tau = m, \, Y_m = k) \, p_{kj}^{(n-m)} = \mathbb{P}(Y_n = j, \, \tau = m).
> $$
> 
> Lấy tổng theo $m = 0, 1, \dots, n$ ta được $\mathbb{P}(X_n = j, \, \tau \le n) = \mathbb{P}(Y_n = j, \, \tau \le n)$. Do đó:
> $$
> |\mathbb{P}(X_n = j) - \mathbb{P}(Y_n = j)| = |\mathbb{P}(X_n = j, \, \tau > n) - \mathbb{P}(Y_n = j, \, \tau > n)| \le \mathbb{P}(\tau > n).
> $$
> Thay $\mathbb{P}(Y_n = j) = \pi_j$:
> $$
> |\mathbb{P}_\lambda(X_n = j) - \pi_j| \le \mathbb{P}(\tau > n).
> $$
> Cho $n \to \infty$, vì $\lim_{n \to \infty} \mathbb{P}(\tau > n) = 0$, ta suy ra:
> $$
> \lim_{n \to \infty} \mathbb{P}_\lambda(X_n = j) = \pi_j.
> $$
> Chọn phân phối ban đầu tập trung tại trạng thái $i$ ($\lambda = \delta_i$), ta nhận được $\lim_{n \to \infty} p_{ij}^{(n)} = \pi_j$.
> 
> **Mở rộng cho $E$ đếm được:** Chỉ có Bước 2 dùng tính hữu hạn của $E$. Khi $E$ đếm được, xích tích $W_n$ vẫn bất khả quy (theo Bổ đề Bước nhảy Đủ lớn, với $n \ge \max\{N(i_1, j_1), N(i_2, j_2)\}$ ta có $p^{(n)}_{(i_1, i_2), (j_1, j_2)} > 0$). Hơn nữa $\pi \otimes \pi$, $(\pi \otimes \pi)_{(a,b)} = \pi_a \pi_b$, là một phân phối dừng của $W$ vì:
> 
> $$
> \sum_{(a, b)} \pi_a \pi_b \, p_{ac} \, p_{bd} = \Big( \sum_a \pi_a p_{ac} \Big) \Big( \sum_b \pi_b p_{bd} \Big) = \pi_c \pi_d.
> $$
> 
> Theo Định lý Đặc trưng Tồn tại Phân phối dừng (chiều $(3) \implies (1)$), $W$ tái diễn dương, nên chạm $(k, k)$ hầu chắc chắn từ mọi trạng thái xuất phát; vì phân phối ban đầu $\lambda \otimes \pi$ là tổ hợp lồi đếm được của các $\delta_w$, ta vẫn có $\mathbb{P}(\tau < \infty) = 1$. Các Bước 1 và 3 giữ nguyên.

> [!rem] So sánh Phân phối Giới hạn và Phân phối Dừng
> 1. **Điều kiện phi chu kỳ là then chốt đối với Phân phối Giới hạn:**
>    - Nếu xích có chu kỳ $d \ge 2$, phân phối dừng duy nhất $\pi$ **vẫn luôn tồn tại** (do $\pi$ chỉ đòi hỏi tính bất khả quy và tái diễn dương).
>    - Tuy nhiên, **phân phối giới hạn thông thường $\lim_{n \to \infty} p_{ij}^{(n)}$ không tồn tại**, vì các giá trị $p_{ij}^{(n)}$ sẽ dao động tuần hoàn mãi mãi giữa các bước chia hết và không chia hết cho chu kỳ $d$.
> 2. **Trường hợp không tái diễn dương:** Nếu xích bất khả quy là thoáng qua hoặc tái diễn bằng không thì $\lim_{n \to \infty} p_{ij}^{(n)} = 0$ với mọi $i, j \in E$:
>    - *Thoáng qua:* theo hệ thức $G(i, j) = \delta_{\{i=j\}} + \mathbb{P}_i(T_j < \infty) \, G(j, j)$ và $G(j, j) < \infty$ ta có $\sum_{n=0}^\infty p_{ij}^{(n)} = G(i, j) < \infty$, suy ra số hạng tổng quát $p_{ij}^{(n)} \to 0$.
>    - *Tái diễn bằng không* ($m_j = \infty$): kết quả này được thừa nhận, không chứng minh ở đây.
> 
>    Khi đó xích không có bất kỳ phân phối giới hạn nào (vì tổng $\sum_{j \in E} 0 = 0 \ne 1$).

> [!thm] Định lý Ergodic (Luật Số Lớn cho Xích Markov)
> Cho xích Markov $(X_n)_{n \ge 0}$ bất khả quy và tái diễn dương, với phân phối dừng duy nhất $\pi$ và phân phối ban đầu bất kỳ.
> 
> Với mọi hàm số $f: E \to \mathbb{R}$ thỏa mãn điều kiện tích phân khả tích đối với phân phối dừng:
> 
> $$
> \sum_{i \in E} |f(i)| \pi_i < \infty,
> $$
> 
> trung bình thời gian của hàm $f$ dọc theo quỹ đạo hội tụ hầu chắc chắn về kỳ vọng không gian theo phân phối dừng:
> 
> $$
> \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n f(X_k) = \sum_{i \in E} f(i) \pi_i = \mathbb{E}_\pi[f] \quad \text{hầu chắc chắn}.
> $$

> [!prf] Chứng minh Định lý Ergodic
> **1. Trường hợp hàm chỉ thị một trạng thái ($f = \mathbb{1}_{\{j\}}$):**
> Xét trạng thái $j \in E$. Đại lượng $S_n(j) = \sum_{k=1}^n \mathbb{1}_{\{X_k = j\}}$ là số lần xích ghé thăm trạng thái $j$ tính đến bước $n$.
> 
> Gọi $T_j^{(1)}, T_j^{(2)}, \dots$ là các thời điểm ghé thăm trạng thái $j$ liên tiếp tính từ bước $1$ (nếu $X_0 = j$ thì đây chính là các thời điểm quay lại; nếu $X_0 \ne j$ thì $T_j^{(1)}$ là thời điểm chạm đầu tiên).
> Đặt $Y_k = T_j^{(k)} - T_j^{(k-1)}$ (với $T_j^{(0)} = 0$) là độ dài của hành trình thứ $k$. Theo Định nghĩa Thời điểm quay lại, Hành trình và Tính tái sinh, nhờ Tính chất Markov mạnh, các biến ngẫu nhiên $(Y_k)_{k \ge 2}$ là độc lập, cùng phân phối với kỳ vọng hữu hạn:
> $$
> \mathbb{E}[Y_k] = \mathbb{E}_j[T_j] = m_j = \frac{1}{\pi_j} < \infty.
> $$
> Khối đầu tiên $Y_1 = T_j^{(1)}$ khác phân phối với $Y_k$ ($k \ge 2$) khi $X_0 \ne j$, nhưng vì xích bất khả quy và tái diễn nên $Y_1 < \infty$ hầu chắc chắn, suy ra $Y_1 / r \to 0$. Áp dụng Luật số lớn cổ điển (SLLN) cho dãy $(Y_k)_{k \ge 2}$:
> $$
> \lim_{r \to \infty} \frac{T_j^{(r)}}{r} = \lim_{r \to \infty} \left( \frac{Y_1}{r} + \frac{1}{r} \sum_{k=2}^r Y_k \right) = 0 + m_j = \frac{1}{\pi_j} \quad \text{hầu chắc chắn}.
> $$
> Với mỗi bước $n$, gọi $r(n) = S_n(j)$ là số lần ghé thăm trạng thái $j$ tính đến bước $n$. Theo định nghĩa, thời điểm quay lại thứ $r(n)$ và $r(n) + 1$ kẹp lấy $n$:
> $$
> T_j^{(r(n))} \le n < T_j^{(r(n)+1)}.
> $$
> Do xích tái diễn dương, $r(n) \to \infty$ hầu chắc chắn khi $n \to \infty$. Chia các vế cho $r(n)$:
> $$
> \frac{T_j^{(r(n))}}{r(n)} \le \frac{n}{S_n(j)} < \frac{T_j^{(r(n)+1)}}{r(n)+1} \cdot \frac{r(n)+1}{r(n)}.
> $$
> Cho $n \to \infty$, cả hai đầu đều hội tụ về $m_j = \frac{1}{\pi_j}$. Theo định lý kẹp:
> $$
> \lim_{n \to \infty} \frac{n}{S_n(j)} = \frac{1}{\pi_j} \iff \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \mathbb{1}_{\{X_k = j\}} = \pi_j \quad \text{hầu chắc chắn}.
> $$
> 
> **2. Mở rộng cho hàm $f$ tổng quát (qua phân rã hành trình):**
> Cố định một trạng thái $j \in E$ và dùng lại các ký hiệu $T_j^{(k)}$, $r(n) = S_n(j)$ ở trên. Đặt $F_n = \sum_{k=1}^n f(X_k)$ và với mỗi $k \ge 1$:
> 
> $$
> V_k = \sum_{n = T_j^{(k-1)} + 1}^{T_j^{(k)}} f(X_n), \qquad W_k = \sum_{n = T_j^{(k-1)} + 1}^{T_j^{(k)}} |f(X_n)|.
> $$
> 
> Khi đó $F_{T_j^{(r)}} = \sum_{k=1}^r V_k$. Theo Tính chất Markov mạnh, các cặp $(V_k, W_k)_{k \ge 2}$ độc lập, cùng phân phối với $\sum_{n=1}^{T_j} f(X_n)$ và $\sum_{n=1}^{T_j} |f(X_n)|$ dưới $\mathbb{P}_j$. Theo Định lý Tồn tại và Xây dựng Độ đo dừng cùng Định lý Tính duy nhất, $\mu_l^j = m_j \pi_l$, nên:
> 
> $$
> \mathbb{E}[W_k] = \sum_{l \in E} |f(l)| \, \mu_l^j = m_j \sum_{l \in E} |f(l)| \, \pi_l < \infty, \qquad \mathbb{E}[V_k] = \sum_{l \in E} f(l) \, \mu_l^j = m_j \, \mathbb{E}_\pi[f].
> $$
> 
> (Hoán đổi tổng và kỳ vọng hợp lệ vì $\mathbb{E}[W_k] < \infty$.) Áp dụng SLLN cho $(V_k)_{k \ge 2}$ và $(W_k)_{k \ge 2}$ (các khối đầu hữu hạn hầu chắc chắn nên không ảnh hưởng giới hạn):
> 
> $$
> \lim_{r \to \infty} \frac{1}{r} \sum_{k=1}^r V_k = m_j \, \mathbb{E}_\pi[f] \quad \text{và} \quad \frac{W_r}{r} = \frac{1}{r}\sum_{k=1}^r W_k - \frac{r-1}{r} \cdot \frac{1}{r-1}\sum_{k=1}^{r-1} W_k \to 0 \quad \text{hầu chắc chắn}.
> $$
> 
> Với mỗi $n$, vì $T_j^{(r(n))} \le n < T_j^{(r(n)+1)}$, phần $F_n - F_{T_j^{(r(n))}}$ chỉ gồm các số hạng trong hành trình thứ $r(n)+1$, nên $|F_n - F_{T_j^{(r(n))}}| \le W_{r(n)+1}$. Do đó:
> 
> $$
> \frac{F_n}{n} = \frac{F_{T_j^{(r(n))}}}{r(n)} \cdot \frac{r(n)}{n} + \theta_n \frac{W_{r(n)+1}}{r(n)+1} \cdot \frac{r(n)+1}{n}, \qquad |\theta_n| \le 1.
> $$
> 
> Cho $n \to \infty$: $r(n) \to \infty$, $\frac{r(n)}{n} \to \pi_j$ (kết quả Phần 1), $\frac{F_{T_j^{(r(n))}}}{r(n)} \to m_j \, \mathbb{E}_\pi[f]$ và $\frac{W_{r(n)+1}}{r(n)+1} \to 0$. Vậy:
> 
> $$
> \lim_{n \to \infty} \frac{F_n}{n} = m_j \, \mathbb{E}_\pi[f] \cdot \pi_j = \mathbb{E}_\pi[f] \quad \text{hầu chắc chắn},
> $$
> 
> vì $m_j \pi_j = 1$.

> [!rem] Ý nghĩa Tần suất Dài hạn và Tính chất Không cần Phi chu kỳ
> 1. **Ý nghĩa tần suất dài hạn:**
>    Chọn $f(x) = \mathbb{1}_{\{j\}}(x)$, Định lý Ergodic khẳng định:
>    $$
>    \lim_{n \to \infty} \frac{1}{n} \sum_{k=1}^n \mathbb{1}_{\{X_k = j\}} = \pi_j \quad \text{hầu chắc chắn}.
>    $$
>    Đại lượng $\pi_j$ chính là **tỷ lệ thời gian trung bình dài hạn** mà quỹ đạo của xích lưu lại ở trạng thái $j$.
> 2. **Định lý Ergodic không đòi hỏi tính phi chu kỳ:**
>    Khác với Định lý Hội tụ về Phân phối Dừng (bắt buộc phải phi chu kỳ), Định lý Ergodic đúng cho **cả các xích có chu kỳ $d > 1$**. Phép lấy trung bình thời gian (trung bình Cesàro) $\frac{1}{n} \sum_{k=1}^n$ đã tự động triệt tiêu và làm mượt mọi dao động tuần hoàn của chu kỳ.

> [!exm] Kiểm tra Tính Ergodic và Tìm Phân phối Giới hạn
> Xét xích Markov trên $E = \{1, 2, 3\}$ với sơ đồ chuyển trạng thái có ma trận:
> 
> $$
> P = \begin{pmatrix} 0 & \frac{2}{3} & \frac{1}{3} \\ \frac{1}{2} & 0 & \frac{1}{2} \\ \frac{1}{4} & \frac{1}{4} & \frac{1}{2} \end{pmatrix}.
> $$
> 
> 1. **Kiểm tra tính Ergodic:**
>    - *Bất khả quy:* Từ trạng thái $1$, xích có thể tới $2$ và $3$. Từ $2$ tới $1, 3$. Từ $3$ tới $1, 2$. Mọi trạng thái đều giao tiếp với nhau, nên xích bất khả quy.
>    - *Tái diễn dương:* Do không gian $E$ hữu hạn và bất khả quy, mọi trạng thái đều tái diễn dương.
>    - *Phi chu kỳ:* Tại trạng thái $3$, xích có vòng lặp tự thân $p_{33} = \frac{1}{2} > 0$. Do đó $d(3) = 1$. Áp dụng tính chất lớp, xích là phi chu kỳ.
>    
>    Vậy xích là **ergodic**.
> 
> 2. **Tìm phân phối dừng $\pi$:**
>    Hệ phương trình cân bằng $\pi = \pi P$ cùng điều kiện chuẩn hóa là:
>    $$
>    \begin{cases}
>    \pi_1 = \frac{1}{2}\pi_2 + \frac{1}{4}\pi_3 \\
>    \pi_2 = \frac{2}{3}\pi_1 + \frac{1}{4}\pi_3 \\
>    \pi_1 + \pi_2 + \pi_3 = 1
>    \end{cases}
>    $$
>    Thay $\pi_1$ từ phương trình đầu vào phương trình thứ hai:
>    $$
>    \pi_2 = \frac{2}{3}\left(\frac{1}{2}\pi_2 + \frac{1}{4}\pi_3\right) + \frac{1}{4}\pi_3 = \frac{1}{3}\pi_2 + \frac{5}{12}\pi_3 \implies \frac{2}{3}\pi_2 = \frac{5}{12}\pi_3 \implies \pi_2 = \frac{5}{8}\pi_3.
>    $$
>    Suy ra $\pi_1 = \frac{1}{2} \cdot \frac{5}{8}\pi_3 + \frac{1}{4}\pi_3 = \frac{9}{16}\pi_3$. Điều kiện chuẩn hóa cho:
>    $$
>    \left(\frac{9}{16} + \frac{10}{16} + \frac{16}{16}\right)\pi_3 = \frac{35}{16}\pi_3 = 1 \implies \pi_3 = \frac{16}{35}, \quad \pi_2 = \frac{10}{35}, \quad \pi_1 = \frac{9}{35}.
>    $$
>    Kiểm tra bằng phương trình thứ ba của $\pi = \pi P$: $\pi_3 = \frac{1}{3}\pi_1 + \frac{1}{2}\pi_2 + \frac{1}{2}\pi_3 = \frac{3}{35} + \frac{5}{35} + \frac{8}{35} = \frac{16}{35}$.
> 
> 3. **Kết luận về phân phối giới hạn:**
>    Do xích là ergodic, áp dụng Định lý Hội tụ về Phân phối Dừng, phân phối dừng $\pi = \left(\frac{9}{35}, \frac{10}{35}, \frac{16}{35}\right)$ chính là **phân phối giới hạn** duy nhất của xích, độc lập với điểm xuất phát:
>    $$
>    \lim_{n \to \infty} p_{ij}^{(n)} = \pi_j, \quad \forall i, j \in \{1, 2, 3\}.
>    $$