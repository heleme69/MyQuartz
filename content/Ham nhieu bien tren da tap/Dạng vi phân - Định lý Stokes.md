
> [!obs] Bức tranh lớn
> Trong giải tích cổ điển, các định lý tích phân cơ bản như Định lý cơ bản của giải tích, Định lý Green, Định lý Stokes cổ điển và Định lý phân kỳ Gauss, tuy được phát biểu bằng những toán tử vi phân khác nhau (đạo hàm thường, $\operatorname{curl}$, $\operatorname{div}$) nhưng thực chất đều là các trường hợp riêng của **một nguyên lý thống nhất**: tích phân của đạo hàm ngoài một biểu thức vi phân trên miền bằng tích phân của chính biểu thức đó trên biên:
> $$\int_\Omega d\omega = \int_{\partial\Omega}\omega.$$
>
> Để thiết lập khuôn khổ tổng quát này, ta cần xây dựng đối tượng $\omega$ gọi là **$k$-dạng vi phân** (differential $k$-form), là lớp đối tượng thích hợp để lấy tích phân trên các đa tạp con $k$ chiều trong $\mathbb R^n$. Cấu trúc của lý thuyết được dẫn dắt tự nhiên bởi bốn yêu cầu hình học và giải tích cốt lõi:
>
> 1. **Đo thể tích có hướng vô cùng bé (Mục 1–4):** Để tích phân được trên một đa tạp con $k$ chiều, tại mỗi điểm ta cần một phiếm hàm đo thể tích $k$ chiều có hướng của hình hộp sinh bởi $k$ vector tiếp tuyến $\vec v_1,\dots,\vec v_k$. Trong đại số tuyến tính, thể tích có hướng chính là **định thức**, đặc trưng bởi tính *đa tuyến tính* theo từng biến và tính *thay phiên* (hoán đổi hai vector thì giá trị đổi dấu). Điều này dẫn trực tiếp tới **không gian đối ngẫu** $(\mathbb R^n)^*$, không gian các ánh xạ đa tuyến tính thay phiên $\Lambda^k(\mathbb R^n)$, và phép nhân **tích ngoài** $\wedge$ kiến tạo các phần tử thể tích bậc cao từ các $1$-dạng.
> 2. **Toán tử vi phân bậc cao bất biến tọa độ (Mục 5–6):** Từ $0$-dạng (hàm trơn $f$), vi phân toàn phần $df$ cho ta một $1$-dạng. Mở rộng phép lấy vi phân này lên các dạng bậc tùy ý cho ta **đạo hàm ngoài** $d:\mathcal A^k(U)\to\mathcal A^{k+1}(U)$ (tổng quát hóa $\nabla$, $\operatorname{curl}$, $\operatorname{div}$ và thỏa mãn đồng nhất thức nền tảng $d^2=0$). Đồng thời, để đưa tích phân trên đa tạp con $M=\vec g(\Omega)$ về miền tham số phẳng $\Omega\subset\mathbb R^k$, ta cần phép kéo về **pullback** $\vec g^*$ tự động ghi nhận ma trận Jacobi và giao hoán với $d$.
> 3. **Tính bất biến của tích phân dưới phép đổi tham số (Mục 7):** Nhờ cấu trúc thay phiên của $k$-dạng, khi đổi tham số hóa bởi vi phôi $\varphi$, định thức Jacobi $\det D\varphi$ xuất hiện trực tiếp mà không lấy trị tuyệt đối, bảo toàn trọn vẹn thông tin về dấu khi chuyển hệ tọa độ tham số.
> 4. **Định hướng cảm sinh trên biên và Định lý Stokes (Mục 8):** Từ tính bất biến tới dấu ở Mục 7, ta xác định được một **định hướng** nhất quán trên đa tạp $M$ và quy tắc truyền định hướng sang biên $\partial M$ thông qua pháp tuyến hướng ngoài. Nhờ kỹ thuật phân hoạch đơn vị và pullback về hình hộp đơn vị, đẳng thức $\int_M d\omega = \int_{\partial M}\omega$ được thiết lập trọn vẹn, thu được tất cả các định lý tích phân cổ điển như những hệ quả trực tiếp.

# 0. Kiến thức nền tảng

> [!rem] Vai trò của mục này
> Mục này tổng hợp các kết quả chuẩn từ Đại số tuyến tính và Giải tích nhiều biến được sử dụng xuyên suốt tài liệu mà không chứng minh lại, giúp các lập luận về dạng vi phân tập trung trọn vẹn vào cấu trúc đại số và hình học.

> [!def] Nhóm đối xứng và dấu hoán vị (Symmetric group and sign)
> Ký hiệu $S_k$ là nhóm các song ánh (hoán vị) $\sigma:\{1,\dots,k\}\to\{1,\dots,k\}$. Mọi hoán vị $\sigma\in S_k$ đều phân tích được thành tích của $s$ phép chuyển vị (đổi chỗ hai phần tử, đặc biệt là đổi chỗ hai phần tử liền kề). Tính chẵn lẻ của $s$ chỉ phụ thuộc vào $\sigma$, xác định **dấu hoán vị** (sign/parity):
> $$\operatorname{sgn}(\sigma) := (-1)^s \in \{+1, -1\}.$$
> Ánh xạ $\operatorname{sgn}: S_k \to \{\pm 1\}$ là một đồng cấu nhóm: $\operatorname{sgn}(\sigma\circ\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)$.

> [!thm] Công thức Leibniz và tính chất của định thức
> Cho ma trận vuông $A = (a_{ij}) \in M_k(\mathbb R)$. Định thức của $A$ được xác định bởi **công thức Leibniz**:
> $$\det A = \sum_{\sigma\in S_k} \operatorname{sgn}(\sigma) \prod_{p=1}^k a_{p,\sigma(p)} = \sum_{\sigma\in S_k} \operatorname{sgn}(\sigma) \prod_{p=1}^k a_{\sigma(p),p}.$$
> Từ công thức này suy ra các tính chất cơ bản:
> 1. $\det A$ là hàm đa tuyến tính theo các hàng (và theo các cột) của $A$.
> 2. Hoán đổi hai hàng (hoặc hai cột) của $A$ làm $\det A$ đổi dấu; đặc biệt nếu $A$ có hai hàng (hoặc hai cột) tỉ lệ hay trùng nhau thì $\det A = 0$.
> 3. Tính nhân: $\det(AB) = \det A \cdot \det B$ với mọi $A, B \in M_k(\mathbb R)$.

> [!thm] Định lý cơ bản của giải tích (Fundamental Theorem of Calculus)
> Nếu hàm số $F: [a,b] \to \mathbb R$ khả vi liên tục (lớp $C^1$) trên đoạn $[a,b]$, thì
> $$\int_a^b F'(t)\,dt = F(b) - F(a).$$

> [!thm] Quy tắc đạo hàm hợp và Định lý Schwarz
> Cho $U \subset \mathbb R^m$, $V \subset \mathbb R^n$ mở và các ánh xạ trơn ($C^\infty$) $\vec g: U \to V$, $f: V \to \mathbb R$.
> 1. **Quy tắc đạo hàm hợp (Chain rule):** Hợp $\vec h \circ \vec g$ trơn và có ma trận Jacobi thỏa mãn $D(\vec h \circ \vec g)(\vec u) = D\vec h(\vec g(\vec u))\,D\vec g(\vec u)$. Viết theo tọa độ:
> $$\frac{\partial(f\circ\vec g)}{\partial u_j}(\vec u) = \sum_{l=1}^n \frac{\partial f}{\partial x_l}(\vec g(\vec u))\,\frac{\partial g_l}{\partial u_j}(\vec u).$$
> 2. **Định lý Schwarz (Giao hoán đạo hàm riêng hỗn hợp):** Vì $f$ thuộc lớp $C^2$, các đạo hàm riêng cấp hai không phụ thuộc thứ tự lấy đạo hàm:
> $$\frac{\partial^2 f}{\partial x_k \partial x_j} = \frac{\partial^2 f}{\partial x_j \partial x_k} \qquad (\forall j, k \in \{1,\dots,n\}).$$

> [!thm] Định lý hàm ngược (Inverse Function Theorem)
> Cho $U \subset \mathbb R^n$ mở và ánh xạ trơn $\vec g: U \to \mathbb R^n$. Nếu tại $\vec u_0 \in U$ có $\det D\vec g(\vec u_0) \ne 0$, thì tồn tại một lân cận mở $W \subset U$ của $\vec u_0$ sao cho $\vec g(W)$ mở trong $\mathbb R^n$ và hạn chế $\vec g|_W: W \to \vec g(W)$ là một **vi phôi** (diffeomorphism - song ánh trơn có ánh xạ ngược trơn), với $D(\vec g^{-1})(\vec g(\vec u)) = [D\vec g(\vec u)]^{-1}$.

> [!thm] Định lý Fubini (Fubini's Theorem)
> Nếu $f: [a_1,b_1]\times\cdots\times[a_n,b_n] \to \mathbb R$ liên tục, thì tích phân bội trên hình hộp đóng có thể tính bằng cách lấy tích phân lặp theo bất kỳ thứ tự biến nào:
> $$\int_{[a_1,b_1]\times\cdots\times[a_n,b_n]} f(\vec x)\,dV = \int_{a_1}^{b_1}\!\cdots\!\int_{a_n}^{b_n} f(x_1,\dots,x_n)\,dx_n\cdots dx_1.$$

> [!thm] Định lý đổi biến cổ điển (Classical Change of Variables Theorem)
> Cho $U \subset \mathbb R^n$ mở, $\Omega \subset U$ là miền bị chặn với biên có thể tích $n$ chiều bằng $0$, và $\vec g: U \to \mathbb R^n$ là một vi phôi lên tập mở $\vec g(U)$ (do đó $\det D\vec g(\vec u) \ne 0$ với mọi $\vec u \in U$). Với mọi hàm liên tục $f: \vec g(\Omega) \to \mathbb R$:
> $$\int_{\vec g(\Omega)} f(\vec x)\,dV_{\vec x} = \int_\Omega f(\vec g(\vec u))\,|\det D\vec g(\vec u)|\,dV_{\vec u}.$$

> [!thm] Sự tồn tại phân hoạch đơn vị trơn (Smooth Partition of Unity)
> Cho $M \subset \mathbb R^n$ là tập compact và $\{W_\alpha\}_{\alpha=1}^N$ là một phủ mở hữu hạn của $M$ trong $\mathbb R^n$. Khi đó tồn tại các hàm trơn $\rho_1,\dots,\rho_N: \mathbb R^n \to [0,1]$ sao cho:
> 1. Giá của mỗi hàm nằm gọn trong tập phủ tương ứng: $\operatorname{supp}(\rho_\alpha) := \overline{\{\vec x \in \mathbb R^n : \rho_\alpha(\vec x) \ne 0\}} \subset W_\alpha$.
> 2. $\sum_{\alpha=1}^N \rho_\alpha(\vec x) = 1$ với mọi $\vec x$ thuộc một lân cận mở nào đó của $M$.

# 1. Không gian đối ngẫu

> [!def] Không gian đối ngẫu (dual space)
> Không gian vector các ánh xạ tuyến tính $\mathbb R^n\to\mathbb R$ gọi là **không gian đối ngẫu** $(\mathbb R^n)^*$. Với cơ sở chính tắc $\vec e_1,\dots,\vec e_n$ của $\mathbb R^n$, **cơ sở đối ngẫu chính tắc** (standard dual basis) $dx_1,\dots,dx_n$ được xác định bởi
> $$dx_i(\vec e_j)=\delta_{ij}.$$
> Do đó nếu $\vec v=(v_1,\dots,v_n)^T$ thì $dx_i(\vec v)=v_i$.

> [!prp] Cơ sở của không gian đối ngẫu
> Họ $\{dx_1,\dots,dx_n\}$ là cơ sở của $(\mathbb R^n)^*$; đặc biệt $\dim(\mathbb R^n)^*=n$.

> [!prf]
> *Độc lập tuyến tính.* Giả sử $\sum_i c_i\,dx_i=0$ (ánh xạ không). Tính tại $\vec e_j$ và áp dụng **Định nghĩa Không gian đối ngẫu (dual space)**:
> $$0=\sum_i c_i\,dx_i(\vec e_j)=\sum_i c_i\delta_{ij}=c_j,$$
> nên mọi $c_j=0$.
>
> *Sinh.* Cho $\varphi\in(\mathbb R^n)^*$ và $\vec v=\sum_j v_j\vec e_j$. Do $\varphi$ tuyến tính và áp dụng **Định nghĩa Không gian đối ngẫu (dual space)** ($v_j = dx_j(\vec v)$), ta có
> $$\varphi(\vec v)=\sum_j v_j\,\varphi(\vec e_j)=\sum_j \varphi(\vec e_j)\,dx_j(\vec v),$$
> tức $\varphi=\sum_j\varphi(\vec e_j)\,dx_j$.

> [!rem] Chuyển sang không gian bậc cao
> Không gian đối ngẫu $(\mathbb R^n)^*$ cung cấp các $1$-dạng $dx_i$ dùng để đo độ dài có hướng theo từng trục tọa độ (tích phân đường $1$ chiều). Để tích phân trên mặt cong $2$ chiều hay đa tạp $k$ chiều, ta cần mở rộng khái niệm này thành các hàm nhận đầu vào là $k$ vector và đo thể tích $k$ chiều có hướng của hình hộp sinh bởi chúng, đó chính là các hàm đa tuyến tính thay phiên trong $\Lambda^k(\mathbb R^n)$.

# 2. Các không gian $\Lambda^k(\mathbb R^n)$

> [!def] Hàm đa tuyến tính thay phiên (alternating multilinear)
> $\Lambda^k(\mathbb R^n)$ là không gian vector các hàm đa tuyến tính thay phiên $\underbrace{\mathbb R^n\times\cdots\times\mathbb R^n}_{k\text{ lần}}\to\mathbb R$ (đổi chỗ hai biến thì giá trị đổi dấu). Quy ước $\Lambda^0(\mathbb R^n)=\mathbb R$ (hàm không có biến đầu vào là hằng số).
>
> Ta có $\Lambda^1(\mathbb R^n)=(\mathbb R^n)^*$ có chiều $n$ (theo **Mệnh đề Cơ sở của không gian đối ngẫu**), và $\Lambda^n(\mathbb R^n)$ có chiều $1$ (sinh bởi $\det$).

> [!def] $k$-chỉ số (multi-index)
> Một **$k$-chỉ số** $I$ trong $\mathbb R^n$ là bộ **có thứ tự** $(i_1,\dots,i_k)$ với mỗi $i_j\in\{1,\dots,n\}$. Thứ tự có ý nghĩa: $(7,3,7)\ne(3,7,7)$. Các $i_j$ không bắt buộc phân biệt. $I$ gọi là **tăng** nếu $i_1<i_2<\dots<i_k$.

> [!def] Hàm cơ sở $dx_I$
> Với $k$-chỉ số $I=(i_1,\dots,i_k)$ và các vector $\vec v_1,\dots,\vec v_k\in\mathbb R^n$, đặt $V=[\vec v_1\ \cdots\ \vec v_k]$ ($n\times k$) và $V_I$ là ma trận con gồm các hàng $i_1,\dots,i_k$ của $V$:
> $$dx_I(\vec v_1,\dots,\vec v_k)=\det V_I=\det\begin{pmatrix} dx_{i_1}(\vec v_1)&\cdots&dx_{i_1}(\vec v_k)\\ \vdots&&\vdots\\ dx_{i_k}(\vec v_1)&\cdots&dx_{i_k}(\vec v_k)\end{pmatrix}.$$

> [!exm] Ví dụ
> $n=3,\ k=2$, $\vec v_1=(2,4,5)^T$, $\vec v_2=(-1,0,3)^T$.
> - $I=(1,3)$: $V_I=\begin{pmatrix}2&-1\\5&3\end{pmatrix}$, nên $dx_I(\vec v_1,\vec v_2)=6+5=11$.
> - $I=(2,2)$: $V_I=\begin{pmatrix}4&0\\4&0\end{pmatrix}$, nên $dx_I(\vec v_1,\vec v_2)=0$.

> [!prp] Cơ sở của $\Lambda^k(\mathbb R^n)$
> $\dim\Lambda^k(\mathbb R^n)=\binom nk$ và một cơ sở của $\Lambda^k(\mathbb R^n)$ là $\{dx_I:\ I=(i_1<\dots<i_k)\}$.

> [!prf]
> *$dx_I$ thuộc $\Lambda^k(\mathbb R^n)$.* Theo **Định nghĩa Hàm cơ sở $dx_I$** và **Định lý Công thức Leibniz và tính chất của định thức**, $dx_I(\vec v_1,\dots,\vec v_k)=\det V_I$ là đa tuyến tính theo các cột $\vec v_1,\dots,\vec v_k$ và đổi dấu khi hoán đổi hai cột, nên theo **Định nghĩa Hàm đa tuyến tính thay phiên (alternating multilinear)** thì $dx_I\in\Lambda^k(\mathbb R^n)$.
>
> *Sinh.* Cho $\varphi\in\Lambda^k(\mathbb R^n)$. Viết $\vec v_j=\sum_{i}v_{ij}\vec e_i$. Khai triển đa tuyến tính:
> $$\varphi(\vec v_1,\dots,\vec v_k)=\sum_{(i_1,\dots,i_k)}v_{i_11}\cdots v_{i_kk}\ \varphi(\vec e_{i_1},\dots,\vec e_{i_k}).$$
> Nếu $k$-chỉ số $(i_1,\dots,i_k)$ có hai chỉ số trùng nhau thì hoán đổi hai vector bằng nhau cho $\varphi=-\varphi$, tức $\varphi(\vec e_{i_1},\dots,\vec e_{i_k})=0$. Các số hạng còn lại có chỉ số phân biệt, mỗi bộ như vậy là hoán vị $\sigma\in S_k$ của một $k$-chỉ số tăng $I=(i_1<\dots<i_k)$ duy nhất: $(i_{\sigma(1)},\dots,i_{\sigma(k)})$. Vì $\varphi$ thay phiên nên theo **Định nghĩa Nhóm đối xứng và dấu hoán vị (Symmetric group and sign)**, $\varphi(\vec e_{i_{\sigma(1)}},\dots,\vec e_{i_{\sigma(k)}})=\operatorname{sgn}(\sigma)\,\varphi(\vec e_I)$. Gom nhóm theo $I$, áp dụng **Định lý Công thức Leibniz và tính chất của định thức** và **Định nghĩa Hàm cơ sở $dx_I$**:
> $$\varphi(\vec v_1,\dots,\vec v_k)=\sum_{I\text{ tăng}}\varphi(\vec e_I)\underbrace{\sum_{\sigma\in S_k}\operatorname{sgn}(\sigma)\,v_{i_{\sigma(1)}1}\cdots v_{i_{\sigma(k)}k}}_{=\det V_I}=\sum_{I\text{ tăng}}\varphi(\vec e_I)\,dx_I(\vec v_1,\dots,\vec v_k).$$
>
> *Độc lập tuyến tính.* Giả sử $\sum_{I\text{ tăng}} c_I\,dx_I=0$. Lấy $J=(j_1<\dots<j_k)$ tăng và tính tại $(\vec e_{j_1},\dots,\vec e_{j_k})$. Ma trận $V$ khi đó có cột $m$ là $\vec e_{j_m}$. Nếu $I=J$ thì $V_I=\mathrm{Id}_k$ và $dx_I(\vec e_J)=1$. Nếu $I\ne J$ (cả hai tăng, cùng $k$ phần tử) thì tồn tại $i\in I\setminus J$, hàng $i$ của $V_I$ toàn số $0$ nên $dx_I(\vec e_J)=0$. Vậy $0=\sum_{I\text{ tăng}} c_I\,dx_I(\vec e_J)=c_J$.
>
> Số $k$-chỉ số tăng là số tập con $k$ phần tử của $\{1,\dots,n\}$, tức $\binom nk$.

> [!exm] $\Lambda^2(\mathbb R^3)$
> Theo **Mệnh đề Cơ sở của $\Lambda^k(\mathbb R^n)$**, $\dim\Lambda^2(\mathbb R^3)=\binom32=\dfrac{3!}{2!\,1!}=3$, cơ sở là $\{dx_{12},\,dx_{13},\,dx_{23}\}$.

> [!obs] Nhu cầu về phép toán đại số trên $\Lambda^k(\mathbb R^n)$
> Ta đã xây dựng được cơ sở $\{dx_I\}$ cho từng không gian $\Lambda^k(\mathbb R^n)$ riêng lẻ thông qua định thức con $\det V_I$. Tuy nhiên, việc tính toán trực tiếp qua định thức con khá cồng kềnh; ta cần một phép nhân nội tại kết hợp các $1$-dạng $dx_{i_1},\dots,dx_{i_k}$ thành $dx_I$ theo quy tắc đại số tự nhiên, đó là **tích ngoài** $\wedge$.

# 3. Tích ngoài (wedge product)

> [!lem] Đổi dấu khi hoán đổi chỉ số
> Nếu $k$-chỉ số $I'$ nhận được từ $I$ bằng cách hoán đổi hai chỉ số thì $dx_{I'}=-dx_I$. Hệ quả: nếu $I$ có hai chỉ số trùng nhau thì $dx_I=0$; nếu $I$ gồm các chỉ số phân biệt và $I=(i^+_{\sigma(1)},\dots,i^+_{\sigma(k)})$ với $I^+$ tăng, $\sigma\in S_k$, thì $dx_I=\operatorname{sgn}(\sigma)\,dx_{I^+}$.

> [!prf]
> Hoán đổi hai chỉ số $i_a,i_b$ làm hai hàng $a,b$ của $V_I$ đổi chỗ, nên theo **Định nghĩa Hàm cơ sở $dx_I$** và **Định lý Công thức Leibniz và tính chất của định thức**, $\det V_{I'}=-\det V_I$ với mọi $\vec v_1,\dots,\vec v_k$, tức $dx_{I'}=-dx_I$.
>
> Nếu $i_a=i_b$ thì $I'=I$, do đó $dx_I=-dx_I$, suy ra $dx_I=0$.
>
> Nếu các chỉ số phân biệt, theo **Định nghĩa Nhóm đối xứng và dấu hoán vị (Symmetric group and sign)**, $\sigma$ là tích của $s$ chuyển vị nên $I$ nhận được từ $I^+$ bằng $s$ phép hoán đổi hai chỉ số, mỗi phép nhân $dx$ với $-1$. Vậy $dx_I=(-1)^s dx_{I^+}=\operatorname{sgn}(\sigma)\,dx_{I^+}$.

> [!def] Tích ngoài (wedge product)
> Tích ngoài $\wedge:\Lambda^k(\mathbb R^n)\times\Lambda^\ell(\mathbb R^n)\to\Lambda^{k+\ell}(\mathbb R^n)$ là ánh xạ song tuyến tính xác định bởi giá trị trên cơ sở
> $$dx_I\wedge dx_J:=dx_{(I,J)}\qquad(I,\,J\text{ tăng}),$$
> với $(I,J)=(i_1,\dots,i_k,j_1,\dots,j_\ell)$ là **phép nối** (concatenation). Phép nối của hai chỉ số không nhất thiết tăng, nhưng $dx_{(I,J)}\in\Lambda^{k+\ell}(\mathbb R^n)$ vẫn xác định theo **Định nghĩa Hàm cơ sở $dx_I$**. Vì $\{dx_I\}$ ($I$ tăng) là cơ sở của $\Lambda^k(\mathbb R^n)$ theo **Mệnh đề Cơ sở của $\Lambda^k(\mathbb R^n)$**, ánh xạ song tuyến tính này tồn tại và duy nhất.

> [!lem] Công thức tích ngoài trên mọi chỉ số
> $dx_I\wedge dx_J=dx_{(I,J)}$ với **mọi** $k$-chỉ số $I$ và $\ell$-chỉ số $J$ (không nhất thiết tăng).

> [!prf]
> Nếu $I$ hoặc $J$ có chỉ số lặp thì theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**, $dx_I=0$ hoặc $dx_J=0$ nên vế trái bằng $0$; đồng thời $(I,J)$ cũng có chỉ số lặp nên $dx_{(I,J)}=0$.
>
> Nếu $I,J$ đều gồm các chỉ số phân biệt, theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**, viết $dx_I=\varepsilon_I\,dx_{I^+}$, $dx_J=\varepsilon_J\,dx_{J^+}$ ($\varepsilon_I,\varepsilon_J=\pm1$ là dấu hoán vị). Tính song tuyến tính trong **Định nghĩa Tích ngoài (wedge product)** cho
> $$dx_I\wedge dx_J=\varepsilon_I\varepsilon_J\,dx_{I^+}\wedge dx_{J^+}=\varepsilon_I\varepsilon_J\,dx_{(I^+,J^+)}.$$
> Mặt khác $(I,J)$ nhận được từ $(I^+,J^+)$ bằng cách hoán vị các phần tử trong khối đầu (dấu $\varepsilon_I$) và trong khối sau (dấu $\varepsilon_J$), nên **Bổ đề Đổi dấu khi hoán đổi chỉ số** cho $dx_{(I,J)}=\varepsilon_I\varepsilon_J\,dx_{(I^+,J^+)}$. Hai vế bằng nhau.

> [!exm] Hai 1-dạng trong $\mathbb R^2$
> $\omega=a_1dx_1+a_2dx_2$, $\eta=b_1dx_1+b_2dx_2$. Tính song tuyến tính và **Định nghĩa Tích ngoài (wedge product)** cho
> $$\omega\wedge\eta=a_1b_1dx_{11}+a_1b_2dx_{12}+a_2b_1dx_{21}+a_2b_2dx_{22}.$$
> Áp dụng **Bổ đề Đổi dấu khi hoán đổi chỉ số**, ta có $dx_{11}=0$, $dx_{22}=0$, $dx_{21}=-dx_{12}$. Do đó
> $$\omega\wedge\eta=(a_1b_2-a_2b_1)\,dx_{12}.$$

> [!prp] Tính chất của tích ngoài
> Với $\omega\in\Lambda^k(\mathbb R^n)$, $\eta\in\Lambda^\ell(\mathbb R^n)$, $\varphi\in\Lambda^m(\mathbb R^n)$:
> 1. Kết hợp: $(\omega\wedge\eta)\wedge\varphi=\omega\wedge(\eta\wedge\varphi)$.
> 2. Phản giao hoán có dấu: $\omega\wedge\eta=(-1)^{k\ell}\,\eta\wedge\omega$.

> [!prf]
> Cả hai vế của mỗi đẳng thức đều song tuyến tính (hoặc tam tuyến tính), nên theo **Mệnh đề Cơ sở của $\Lambda^k(\mathbb R^n)$**, chỉ cần kiểm tra trên các phần tử cơ sở $dx_I,dx_J,dx_K$ ($I,J,K$ tăng).
>
> *(1)* Áp dụng **Bổ đề Công thức tích ngoài trên mọi chỉ số** hai lần liên tiếp: $(dx_I\wedge dx_J)\wedge dx_K=dx_{(I,J)}\wedge dx_K=dx_{((I,J),K)}$ và $dx_I\wedge(dx_J\wedge dx_K)=dx_I\wedge dx_{(J,K)}=dx_{(I,(J,K))}$. Cả hai chỉ số này đều là phép nối $I,J,K$ theo thứ tự đó, nên hai vế bằng nhau.
>
> *(2)* Theo **Định nghĩa Tích ngoài (wedge product)**, $dx_I\wedge dx_J=dx_{(i_1,\dots,i_k,j_1,\dots,j_\ell)}$. Chuyển $j_1$ về đầu dãy bằng $k$ phép hoán đổi liền kề (qua $i_k,\dots,i_1$): $(j_1,i_1,\dots,i_k,j_2,\dots,j_\ell)$. Tiếp tục chuyển $j_2$ ra sau $j_1$, cũng cần $k$ phép hoán đổi, và cứ thế đến $j_\ell$. Tổng cộng $k\ell$ phép hoán đổi, mỗi phép đổi dấu theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**:
> $$dx_{(I,J)}=(-1)^{k\ell}dx_{(J,I)}\quad\Longrightarrow\quad dx_I\wedge dx_J=(-1)^{k\ell}dx_J\wedge dx_I.$$

> [!lem] Biểu diễn $dx_I$ qua tích ngoài các $dx_i$
> Với mọi $k$-chỉ số $I=(i_1,\dots,i_k)$, ta có $dx_I=dx_{i_1}\wedge\cdots\wedge dx_{i_k}$ (không cần ngoặc, do tính kết hợp).

> [!prf]
> Quy nạp theo $k$. Với $k=1$ hiển nhiên. Giả sử đúng với $k-1$. Theo tính kết hợp trong **Mệnh đề Tính chất của tích ngoài**, giả thiết quy nạp và **Bổ đề Công thức tích ngoài trên mọi chỉ số**:
> $$dx_{i_1}\wedge\cdots\wedge dx_{i_{k-1}}\wedge dx_{i_k}=dx_{(i_1,\dots,i_{k-1})}\wedge dx_{(i_k)}=dx_{(i_1,\dots,i_{k-1},i_k)}=dx_I.$$

> [!rem] Từ đại số tuyến tính sang giải tích
> Các phần tử của $\Lambda^k(\mathbb R^n)$ mới chỉ là các "thước đo thể tích" cố định tại một điểm duy nhất. Để tích phân trên một miền hay đa tạp cong, thước đo này phải biến thiên trơn từ điểm này sang điểm khác, tương tự như trường vector gán một vector cho mỗi điểm trong không gian. Điều này dẫn tới khái niệm **dạng vi phân** trên tập mở $U\subset\mathbb R^n$.

# 4. Dạng vi phân trên tập mở

> [!def] $k$-dạng vi phân
> Cho $U\subset\mathbb R^n$ mở. Một hàm **trơn** $\omega:U\to\Lambda^k(\mathbb R^n)$ gọi là **$k$-dạng vi phân** trên $U$. Tập các $k$-dạng $\mathcal A^k(U)$ là không gian vector (vô hạn chiều) với phép cộng và nhân vô hướng từng điểm của $\Lambda^k(\mathbb R^n)$. Theo **Mệnh đề Cơ sở của $\Lambda^k(\mathbb R^n)$**, ta viết duy nhất
> $$\omega=\sum_{I\text{ tăng}} f_I\,dx_I,\qquad f_I:U\to\mathbb R\ \text{trơn}.$$
> Tổng trên mọi $I$ (kể cả không tăng) cũng biểu diễn được một $k$-dạng vi phân, và thuận tiện về sau vì $dx_I=\pm dx_{I^+}$ theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**.

> [!rem] Ký hiệu
> $\omega:\ \vec x\mapsto\sum_If_I(\vec x)\,dx_I\in\Lambda^k(\mathbb R^n)$. Khi đó $\omega(\vec x)$ là một hàm đa tuyến tính thay phiên, và $\omega(\vec x)(\vec v_1,\dots,\vec v_k)$ là một số thực. Với $k=0$, $\omega(\vec x)\in\Lambda^0(\mathbb R^n)=\mathbb R$.

> [!exm] 1-dạng trong $\mathbb R^2$
> $\omega=f_1dx_1+f_2dx_2$, $\vec v=(v_1,v_2)^T$. Theo **Định nghĩa Không gian đối ngẫu (dual space)**:
> $$\omega(\vec x)(\vec v)=f_1(\vec x)v_1+f_2(\vec x)v_2=\begin{pmatrix}f_1(\vec x)\\f_2(\vec x)\end{pmatrix}\cdot\vec v.$$

> [!exm] 2-dạng trong $\mathbb R^3$
> $\omega=f_{12}dx_1\wedge dx_2+f_{13}dx_1\wedge dx_3+f_{23}dx_2\wedge dx_3$. Áp dụng **Bổ đề Biểu diễn $dx_I$ qua tích ngoài các $dx_i$** và **Định nghĩa Hàm cơ sở $dx_I$**:
> $$\omega(\vec x)(\vec v_1,\vec v_2)=f_{12}\det(V_{(1,2)})+f_{13}\det(V_{(1,3)})+f_{23}\det(V_{(2,3)})=\det\begin{pmatrix}f_{23}(\vec x)&\uparrow&\uparrow\\ -f_{13}(\vec x)&\vec v_1&\vec v_2\\ f_{12}(\vec x)&\downarrow&\downarrow\end{pmatrix}.$$
> Đẳng thức cuối là khai triển định thức theo cột đầu: phần bù đại số của các phần tử hàng 1, 2, 3 lần lượt là $+\det V_{(2,3)}$, $-\det V_{(1,3)}$, $+\det V_{(1,2)}$, nên hệ số $-f_{13}$ ở hàng 2 cho đúng $+f_{13}\det V_{(1,3)}$.

> [!def] Tích ngoài của các dạng vi phân
> Với $\omega=\sum_If_I\,dx_I\in\mathcal A^k(U)$, $\eta=\sum_Jg_J\,dx_J\in\mathcal A^\ell(U)$ ($I,J$ tăng):
> $$\omega\wedge\eta:=\sum_{I,J}f_Ig_J\,dx_I\wedge dx_J=\sum_{I,J}f_Ig_J\,dx_{(I,J)}\in\mathcal A^{k+\ell}(U).$$
> Theo **Bổ đề Công thức tích ngoài trên mọi chỉ số**, công thức này vẫn đúng nếu viết $\omega,\eta$ dưới dạng tổng trên mọi chỉ số (không nhất thiết tăng), vì $dx_I\wedge dx_J=dx_{(I,J)}$ với mọi $I,J$ và $\wedge$ song tuyến tính.

> [!prp] Đại số các dạng vi phân
> Với $\omega\in\mathcal A^k(U)$, $\eta\in\mathcal A^\ell(U)$, $\varphi\in\mathcal A^m(U)$:
> 1. Phép cộng giao hoán và kết hợp trong $\mathcal A^k(U)$.
> 2. $\omega\wedge\eta=(-1)^{k\ell}\eta\wedge\omega$.
> 3. $(\omega\wedge\eta)\wedge\varphi=\omega\wedge(\eta\wedge\varphi)$.
> 4. Nếu $k=\ell$: $(\omega+\eta)\wedge\varphi=\omega\wedge\varphi+\eta\wedge\varphi$.

> [!prf]
> *(1)* Cộng theo từng điểm trong không gian vector $\Lambda^k(\mathbb R^n)$.
>
> *(2)* Với $\omega=\sum f_I dx_I$, $\eta=\sum g_Jdx_J$, các hệ số $f_I,g_J$ là hàm số thực nên giao hoán; áp dụng **Định nghĩa Tích ngoài của các dạng vi phân** và tính phản giao hoán trong **Mệnh đề Tính chất của tích ngoài**:
> $$\eta\wedge\omega=\sum_{I,J}g_Jf_I\,dx_J\wedge dx_I=(-1)^{k\ell}\sum_{I,J}f_Ig_J\,dx_I\wedge dx_J=(-1)^{k\ell}\omega\wedge\eta.$$
>
> *(3)* Với $\varphi=\sum h_Kdx_K$: áp dụng **Định nghĩa Tích ngoài của các dạng vi phân** và **Bổ đề Công thức tích ngoài trên mọi chỉ số**, cả hai vế đều bằng $\sum_{I,J,K}f_Ig_Jh_K\,dx_{(I,J,K)}$, vì hai cách nhóm cùng cho phép nối $I,J,K$.
>
> *(4)* Hệ số $f_I+g_I$ của $\omega+\eta$ phân phối: $(\omega+\eta)\wedge\varphi=\sum_{I,K}(f_I+g_I)h_K\,dx_{(I,K)}=\omega\wedge\varphi+\eta\wedge\varphi$.

> [!lem] Triệt tiêu khi bậc vượt quá số chiều
> Nếu $k>n$ thì $\Lambda^k(\mathbb R^n)=\{0\}$, do đó $\mathcal A^k(U)$ chỉ có đúng một phần tử $\omega\equiv0$.

> [!prf]
> Theo **Mệnh đề Cơ sở của $\Lambda^k(\mathbb R^n)$**, $\Lambda^k(\mathbb R^n)$ được sinh bởi các $dx_I$ với $I=(i_1,\dots,i_k)$ tăng. Vì $k>n$ nên không tồn tại bộ $k$ chỉ số tăng trong $\{1,\dots,n\}$ (hay với mọi $I$, theo nguyên lý chuồng bồ câu có hai chỉ số trùng nhau trong $I$ nên $dx_I=0$ theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**). Vậy $\Lambda^k(\mathbb R^n)=\{0\}$. Một hàm $\omega:U\to\{0\}$ chỉ có thể nhận giá trị $0$ nên $\omega\equiv0$.

> [!obs] Phép tính vi phân trên các dạng
> Đến đây, ta đã có cấu trúc đại số đầy đủ của các dạng vi phân thông qua phép cộng và tích ngoài $\wedge$. Để thiết lập cầu nối giữa miền và biên trong định lý Stokes $\int_\Omega d\omega=\int_{\partial\Omega}\omega$, bước tiếp theo là trang bị một toán tử vi phân nâng một $k$-dạng lên thành một $(k+1)$-dạng một cách tự nhiên, tổng quát hóa vi phân toàn phần $df$ của hàm số.

# 5. Đạo hàm ngoài

> [!def] Đạo hàm ngoài (exterior derivative)
> - Với $f\in\mathcal A^0(U)$ (hàm trơn $U\to\mathbb R$): $\displaystyle df=\frac{\partial f}{\partial x_1}dx_1+\cdots+\frac{\partial f}{\partial x_n}dx_n\in\mathcal A^1(U)$ (chính là $Df(\vec x)$ xem như phần tử của $\Lambda^1(\mathbb R^n)$).
> - Với $\omega=\sum_{I\text{ tăng}}f_I\,dx_I\in\mathcal A^k(U)$:
> $$d\omega=\sum_{I\text{ tăng}} df_I\wedge dx_I=\sum_{I\text{ tăng}}\sum_{j=1}^n\frac{\partial f_I}{\partial x_j}\,dx_j\wedge dx_I\in\mathcal A^{k+1}(U).$$

> [!lem] Đạo hàm ngoài không phụ thuộc cách biểu diễn
> Nếu $\omega=\sum_{I}f_I\,dx_I\in\mathcal A^k(U)$ với tổng trên **mọi** $k$-chỉ số $I$ (không nhất thiết tăng) thì $d\omega=\sum_I df_I\wedge dx_I$.

> [!prf]
> Chỉ số lặp cho $dx_I=0$ theo **Bổ đề Đổi dấu khi hoán đổi chỉ số** nên bỏ được. Nhóm các chỉ số phân biệt theo chỉ số tăng $I^+$ tương ứng, với $dx_I=\varepsilon_I dx_{I^+}$ (**Bổ đề Đổi dấu khi hoán đổi chỉ số**):
> $$\omega=\sum_{I^+}F_{I^+}\,dx_{I^+},\qquad F_{I^+}=\sum_{I\sim I^+}\varepsilon_If_I.$$
> Theo **Định nghĩa Đạo hàm ngoài (exterior derivative)** (tổng trên chỉ số tăng) và tính tuyến tính của $d$ trên hàm số:
> $$d\omega=\sum_{I^+}dF_{I^+}\wedge dx_{I^+}=\sum_{I^+}\sum_{I\sim I^+}\varepsilon_I\,df_I\wedge dx_{I^+}=\sum_{I^+}\sum_{I\sim I^+}df_I\wedge(\varepsilon_I\,dx_{I^+})=\sum_Idf_I\wedge dx_I.$$

> [!exm] Tính đạo hàm ngoài
> - $f:\mathbb R\to\mathbb R$: $df=f'(x)\,dx$.
> - $\omega=y\,dx+x\,dy\in\mathcal A^1(\mathbb R^2)$: áp dụng **Định nghĩa Đạo hàm ngoài (exterior derivative)** và **Mệnh đề Đại số các dạng vi phân**:
> $$d\omega=dy\wedge dx+dx\wedge dy=-dx\wedge dy+dx\wedge dy=0.$$
> - $\omega=x_1dx_2+x_3dx_4+x_5dx_6\in\mathcal A^1(\mathbb R^6)$:
> $$d\omega=dx_1\wedge dx_2+dx_3\wedge dx_4+dx_5\wedge dx_6\in\mathcal A^2(\mathbb R^6).$$

> [!prp] Tính chất của đạo hàm ngoài
> Cho $\omega\in\mathcal A^k(U)$, $\eta\in\mathcal A^\ell(U)$, $f\in\mathcal A^0(U)$:
> 1. Nếu $k=\ell$: $d(\omega+\eta)=d\omega+d\eta$.
> 2. $d(f\omega)=df\wedge\omega+f\,d\omega$.
> 3. $d(\omega\wedge\eta)=d\omega\wedge\eta+(-1)^k\omega\wedge d\eta$.
> 4. $d(d\omega)=0$.

> [!prf]
> *(1)* Với hàm số: $d(f+g)=\sum_i\partial_i(f+g)\,dx_i=\sum_i\partial_if\,dx_i+\sum_i\partial_ig\,dx_i=df+dg$.
>
> Với $\omega=\sum_If_Idx_I$, $\eta=\sum_Ig_Idx_I$ (cùng bậc $k$ nên cùng tập chỉ số tăng $I$), áp dụng **Định nghĩa Đạo hàm ngoài (exterior derivative)** và tính phân phối trong **Mệnh đề Đại số các dạng vi phân**:
> $$d(\omega+\eta)=\sum_Id(f_I+g_I)\wedge dx_I=\sum_I(df_I+dg_I)\wedge dx_I=\sum_Idf_I\wedge dx_I+\sum_Idg_I\wedge dx_I=d\omega+d\eta.$$
>
> *(3), rồi (2)* Vế trái và vế phải của *(3)* đều song tuyến tính theo $(\omega,\eta)$ (do *(1)* và **Mệnh đề Đại số các dạng vi phân**), nên chỉ cần kiểm tra với $\omega=f\,dx_I$, $\eta=g\,dx_J$ ($|I|=k$). Khi đó $\omega\wedge\eta=fg\,dx_{(I,J)}$ theo **Định nghĩa Tích ngoài của các dạng vi phân**. Áp dụng **Bổ đề Đạo hàm ngoài không phụ thuộc cách biểu diễn** (vì $(I,J)$ không nhất thiết tăng) và quy tắc Leibniz cho hàm số $d(fg)=g\,df+f\,dg$:
> $$d(\omega\wedge\eta)=d(fg)\wedge dx_{(I,J)}=(g\,df+f\,dg)\wedge dx_I\wedge dx_J.$$
> Xét từng số hạng bằng **Mệnh đề Đại số các dạng vi phân**:
> - $g\,df\wedge dx_I\wedge dx_J=(df\wedge dx_I)\wedge(g\,dx_J)=d\omega\wedge\eta$.
> - $f\,dg\wedge dx_I\wedge dx_J$: chuyển $dg$ ($1$-dạng) qua $dx_I$ ($k$-dạng) nhân thêm $(-1)^{1\cdot k}=(-1)^k$, được $(-1)^kf\,dx_I\wedge dg\wedge dx_J=(-1)^k(f\,dx_I)\wedge d(g\,dx_J)=(-1)^k\omega\wedge d\eta$.
>
> Cộng lại cho *(3)*. Với *(2)*, áp dụng *(3)* cho $0$-dạng $f$ (tức $k=0$): $d(f\wedge\omega)=df\wedge\omega+(-1)^0f\wedge d\omega=df\wedge\omega+f\,d\omega$.
>
> *(4)* Theo *(1)*, $d\circ d$ tuyến tính nên chỉ cần xét $\omega=f\,dx_I$ ($I$ tăng). Theo **Định nghĩa Đạo hàm ngoài (exterior derivative)**:
> $$d\omega=\sum_{j=1}^n\frac{\partial f}{\partial x_j}dx_j\wedge dx_I=\sum_{j=1}^n\frac{\partial f}{\partial x_j}dx_{(j,I)}.$$
> Áp dụng tiếp **Bổ đề Đạo hàm ngoài không phụ thuộc cách biểu diễn** cho biểu diễn trên mọi chỉ số $(j,I)$:
> $$d(d\omega)=\sum_{j=1}^n\sum_{k=1}^n\frac{\partial^2 f}{\partial x_k\partial x_j}\,dx_k\wedge dx_j\wedge dx_I.$$
> Tách tổng theo $k=j$, $k<j$, $k>j$. Số hạng $k=j$ bằng $0$ vì $dx_j\wedge dx_j=0$ theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**. Với các cặp $k>j$, đổi nhãn $(j,k)\to(k,j)$ rồi dùng $dx_j\wedge dx_k=-dx_k\wedge dx_j$ (**Mệnh đề Tính chất của tích ngoài**):
> $$d(d\omega)=\sum_{k<j}\Big(\frac{\partial^2f}{\partial x_k\partial x_j}-\frac{\partial^2f}{\partial x_j\partial x_k}\Big)dx_k\wedge dx_j\wedge dx_I=0,$$
> vì $f$ trơn ($C^2$) nên đạo hàm riêng hỗn hợp giao hoán theo **Định lý Quy tắc đạo hàm hợp và Định lý Schwarz**.

> [!rem] Vấn đề đổi biến và tham số hóa
> Đạo hàm ngoài $d$ cho phép thực hiện phép tính vi phân trên các dạng tọa độ trong $\mathbb R^n$. Tuy nhiên, các miền tích phân tổng quát thường là các đa tạp con cong $M\subset\mathbb R^n$ được mô tả thông qua một tham số hóa $\vec g:U\subset\mathbb R^m\to\mathbb R^n$. Ta cần một cơ chế kéo các dạng vi phân trên $\mathbb R^n$ ngược về miền tham số phẳng $U$ sao cho tương thích với phép nhân ngoài và đạo hàm ngoài.

# 6. Pullback

> [!def] Pullback
> Cho $U\subset\mathbb R^m$ mở với tọa độ $u_1,\dots,u_m$, và $\vec g:U\to\mathbb R^n$ trơn. Đặt $dg_i:=d(g_i)=\sum_{j=1}^m\dfrac{\partial g_i}{\partial u_j}du_j\in\mathcal A^1(U)$ theo **Định nghĩa Đạo hàm ngoài (exterior derivative)** và $dg_I:=dg_{i_1}\wedge\cdots\wedge dg_{i_k}$. Với $\omega=\sum_{I\text{ tăng}}f_I\,dx_I\in\mathcal A^k(\mathbb R^n)$, **pullback** là $k$-dạng trên $U$:
> $$\vec g^*\omega:=\sum_{I\text{ tăng}}(f_I\circ\vec g)\,dg_{i_1}\wedge\cdots\wedge dg_{i_k}\in\mathcal A^k(U).$$
> Với $k=0$: $\vec g^*f=f\circ\vec g$.

> [!prp] Tính chất của pullback
> 1. $\vec g^*$ tuyến tính.
> 2. $\vec g^*dx_i=dg_i$ và $\vec g^*(f\,dx_I)=(f\circ\vec g)\,dg_I$ với **mọi** $k$-chỉ số $I$ (không nhất thiết tăng).
> 3. $\vec g^*(\omega\wedge\eta)=\vec g^*\omega\wedge\vec g^*\eta$.

> [!prf]
> *(1)* Hệ số của $\omega+\eta$ là $f_I+h_I$ và $(f_I+h_I)\circ\vec g=f_I\circ\vec g+h_I\circ\vec g$; tương tự cho nhân vô hướng.
>
> *(2)* Với $k=1$, $I=(i)$ tăng nên đây là **Định nghĩa Pullback**. Với $k$ bất kỳ, nếu $I$ tăng thì là **Định nghĩa Pullback**. Nếu $I$ có chỉ số lặp thì $dx_I=0$ (**Bổ đề Đổi dấu khi hoán đổi chỉ số**) nên vế trái bằng $0$. Mặt khác $dg_I$ chứa hai thừa số $1$-dạng bằng nhau; đưa chúng về cạnh nhau bằng các phép đổi chỗ liền kề (mỗi phép chỉ đổi dấu theo tính phản giao hoán của $1$-dạng trong **Mệnh đề Đại số các dạng vi phân**: $\alpha\wedge\beta=-\beta\wedge\alpha$) rồi dùng $\alpha\wedge\alpha=-\alpha\wedge\alpha=0$, nên $dg_I=0$. Nếu $I$ gồm chỉ số phân biệt, $I=(i^+_{\sigma(1)},\dots,i^+_{\sigma(k)})$ với $I^+$ tăng: theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**, $f\,dx_I=\operatorname{sgn}(\sigma)f\,dx_{I^+}$ nên vế trái bằng $\operatorname{sgn}(\sigma)(f\circ\vec g)\,dg_{I^+}$. Theo **Định nghĩa Nhóm đối xứng và dấu hoán vị (Symmetric group and sign)**, $\sigma$ là tích các chuyển vị liền kề (số lẻ/chẵn theo $\operatorname{sgn}\sigma$) và mỗi lần đổi chỗ hai $1$-dạng liền kề đổi dấu, nên $dg_I=\operatorname{sgn}(\sigma)\,dg_{I^+}$. Hai vế bằng nhau.
>
> *(3)* Cả hai vế song tuyến tính theo $(\omega,\eta)$ (do *(1)* và **Mệnh đề Đại số các dạng vi phân**), nên chỉ cần xét $\omega=f\,dx_I$, $\eta=h\,dx_J$ với $I,J$ tăng. Khi đó $\omega\wedge\eta=fh\,dx_{(I,J)}$ theo **Định nghĩa Tích ngoài của các dạng vi phân**, và áp dụng *(2)* cho chỉ số $(I,J)$ (không nhất thiết tăng):
> $$\vec g^*(\omega\wedge\eta)=\big((fh)\circ\vec g\big)\,dg_{(I,J)}=(f\circ\vec g)(h\circ\vec g)\,dg_I\wedge dg_J=\vec g^*\omega\wedge\vec g^*\eta.$$

> [!exm] Một biến
> $g:U\subset\mathbb R\to\mathbb R$, $f:\mathbb R\to\mathbb R$. Theo **Định nghĩa Pullback**:
> $$g^*(f\,dx)=(f\circ g)\,dg=f(g(u))\,g'(u)\,du.$$
> (Đúng là công thức đổi biến khi tích phân.)

> [!exm] Đường tròn
> $\vec g(t)=(\cos t,\sin t)$, nên theo **Mệnh đề Tính chất của pullback**, $g^*dx=-\sin t\,dt$, $g^*dy=\cos t\,dt$. Với $\omega=-y\,dx+x\,dy$:
> $$g^*\omega=(-\sin t)(-\sin t\,dt)+(\cos t)(\cos t\,dt)=(\sin^2t+\cos^2t)\,dt=dt.$$

> [!exm] Tọa độ cực
> $\vec g(r,\theta)=(r\cos\theta,\ r\sin\theta)$. Khi đó $g^*dx=\cos\theta\,dr-r\sin\theta\,d\theta$, $g^*dy=\sin\theta\,dr+r\cos\theta\,d\theta$. Theo **Mệnh đề Tính chất của pullback** và **Mệnh đề Đại số các dạng vi phân**:
> $$g^*(dx\wedge dy)=\underbrace{\cos\theta\sin\theta\,dr\wedge dr}_{0}+r\cos^2\theta\,dr\wedge d\theta-r\sin^2\theta\,d\theta\wedge dr-\underbrace{r^2\sin\theta\cos\theta\,d\theta\wedge d\theta}_{0}.$$
> Dùng $d\theta\wedge dr=-dr\wedge d\theta$: $g^*(dx\wedge dy)=(r\cos^2\theta+r\sin^2\theta)\,dr\wedge d\theta=r\,dr\wedge d\theta$.
>
> Với $\omega=x\,dx+y\,dy$ (các hệ số pullback thành $x\circ g=r\cos\theta$, $y\circ g=r\sin\theta$):
> $$g^*\omega=r\cos\theta(\cos\theta\,dr-r\sin\theta\,d\theta)+r\sin\theta(\sin\theta\,dr+r\cos\theta\,d\theta)=r\,dr+0\cdot d\theta=r\,dr.$$

> [!thm] Pullback của $dx_I$ qua định thức
> Với $I=(i_1,\dots,i_k)$ là $k$-chỉ số của $\mathbb R^n$ và $\vec g:U\subset\mathbb R^m\to\mathbb R^n$ trơn:
> $$\vec g^*dx_I=\sum_{J\text{ tăng}}\det\big(D\vec g\big)_{I,J}\,du_J,$$
> trong đó $J$ chạy trên các $k$-chỉ số **tăng** của $\mathbb R^m$, và $A_{I,J}$ là ma trận con của $A$ gồm các hàng thuộc $I$, các cột thuộc $J$.

> [!prf]
> Theo **Mệnh đề Tính chất của pullback** *(2)*, $\vec g^*dx_I=dg_{i_1}\wedge\cdots\wedge dg_{i_k}$ với $dg_{i_p}=\sum_{q=1}^m\dfrac{\partial g_{i_p}}{\partial u_q}du_q$. Khai triển đa tuyến tính và dùng **Bổ đề Biểu diễn $dx_I$ qua tích ngoài các $dx_i$**:
> $$dg_{i_1}\wedge\cdots\wedge dg_{i_k}=\sum_{J=(j_1,\dots,j_k)}\frac{\partial g_{i_1}}{\partial u_{j_1}}\cdots\frac{\partial g_{i_k}}{\partial u_{j_k}}\,du_{j_1}\wedge\cdots\wedge du_{j_k}=\sum_{J=(j_1,\dots,j_k)}\frac{\partial g_{i_1}}{\partial u_{j_1}}\cdots\frac{\partial g_{i_k}}{\partial u_{j_k}}\,du_J,$$
> tổng trên mọi $k$-chỉ số $J$ của $\mathbb R^m$. Nếu $J$ có chỉ số lặp thì $du_J=0$ theo **Bổ đề Đổi dấu khi hoán đổi chỉ số**, nên chỉ còn các $J$ gồm $k$ chỉ số phân biệt. Mỗi $J$ như vậy được viết duy nhất dưới dạng $J=(j^+_{\sigma(1)},\dots,j^+_{\sigma(k)})$, với $J^+=(j^+_1<\dots<j^+_k)$ tăng và $\sigma\in S_k$; khi đó $du_J=\operatorname{sgn}(\sigma)\,du_{J^+}$ (**Bổ đề Đổi dấu khi hoán đổi chỉ số**). Gom theo $J^+$:
> $$\vec g^*dx_I=\sum_{J^+\text{ tăng}}\Bigg(\sum_{\sigma\in S_k}\operatorname{sgn}(\sigma)\prod_{p=1}^k\frac{\partial g_{i_p}}{\partial u_{j^+_{\sigma(p)}}}\Bigg)du_{J^+}.$$
> Biểu thức trong ngoặc là định thức ma trận $k\times k$ có phần tử $(p,l)$ là $\dfrac{\partial g_{i_p}}{\partial u_{j^+_l}}$ theo **Định lý Công thức Leibniz và tính chất của định thức**, chính là $\det(D\vec g)_{I,J^+}$.

> [!lem] Pullback giao hoán với $d$ trên hàm số
> Với $f:\mathbb R^n\to\mathbb R$ trơn và $\vec g:U\subset\mathbb R^m\to\mathbb R^n$ trơn: $\vec g^*(df)=d(\vec g^*f)$.

> [!prf]
> Áp dụng **Định lý Quy tắc đạo hàm hợp và Định lý Schwarz** cho $\dfrac{\partial(f\circ\vec g)}{\partial u_j}=\sum_{l=1}^n\dfrac{\partial f}{\partial x_l}(\vec g)\,\dfrac{\partial g_l}{\partial u_j}$. Theo **Định nghĩa Đạo hàm ngoài (exterior derivative)** và **Mệnh đề Tính chất của pullback**:
> $$d(\vec g^*f)=d(f\circ\vec g)=\sum_{j=1}^m\sum_{l=1}^n\frac{\partial f}{\partial x_l}(\vec g)\frac{\partial g_l}{\partial u_j}du_j=\sum_{l=1}^n\Big(\frac{\partial f}{\partial x_l}\circ\vec g\Big)\underbrace{\sum_{j=1}^m\frac{\partial g_l}{\partial u_j}du_j}_{dg_l}=\vec g^*\Big(\sum_{l=1}^n\frac{\partial f}{\partial x_l}dx_l\Big)=\vec g^*(df).$$

> [!thm] Pullback giao hoán với $d$
> Với $\omega\in\mathcal A^k(\mathbb R^n)$ và $\vec g:U\subset\mathbb R^m\to\mathbb R^n$ trơn: $\ \vec g^*(d\omega)=d(\vec g^*\omega)$.

> [!prf]
> *Khẳng định phụ: $d(dg_I)=0$.* Với $k=1$, $d(dg_i)=d(d(g_i))=0$ theo **Mệnh đề Tính chất của đạo hàm ngoài** *(4)*. Với $k>1$, viết $dg_I=dg_{i_1}\wedge\rho$ với $\rho=dg_{i_2}\wedge\cdots\wedge dg_{i_k}$. Quy tắc Leibniz trong **Mệnh đề Tính chất của đạo hàm ngoài** *(3)* cho $d(dg_I)=d(dg_{i_1})\wedge\rho-dg_{i_1}\wedge d\rho=-dg_{i_1}\wedge d\rho$, và $d\rho=0$ theo quy nạp theo $k$.
>
> *Chứng minh chính.* Theo **Mệnh đề Tính chất của đạo hàm ngoài** *(1)* và **Mệnh đề Tính chất của pullback** *(1)*, cả hai vế đều tuyến tính theo $\omega$, nên chỉ cần xét $\omega=f\,dx_I$ ($I$ tăng). Theo **Mệnh đề Tính chất của pullback** *(2)*, $\vec g^*\omega=(f\circ\vec g)\,dg_I$, nên **Mệnh đề Tính chất của đạo hàm ngoài** *(2)* kèm khẳng định phụ cho
> $$d(\vec g^*\omega)=d(f\circ\vec g)\wedge dg_I+(f\circ\vec g)\,d(dg_I)=d(f\circ\vec g)\wedge dg_I.$$
> Mặt khác $d\omega=df\wedge dx_I$ theo **Định nghĩa Đạo hàm ngoài (exterior derivative)**, nên tính nhân của pullback (**Mệnh đề Tính chất của pullback** *(3)*) cùng **Bổ đề Pullback giao hoán với $d$ trên hàm số** cho
> $$\vec g^*(d\omega)=\vec g^*(df)\wedge\vec g^*(dx_I)=d(f\circ\vec g)\wedge dg_I.$$
> Hai vế bằng nhau.

> [!prp] Pullback của hợp
> Với $\vec g:U\subset\mathbb R^m\to\mathbb R^n$, $\vec h:V\subset\mathbb R^n\to\mathbb R^p$ trơn, $\vec g(U)\subset V$, và $\omega\in\mathcal A^k(\mathbb R^p)$:
> $$(\vec h\circ\vec g)^*\omega=\vec g^*(\vec h^*\omega).$$

> [!prf]
> Cả hai vế tuyến tính theo $\omega$ theo **Mệnh đề Tính chất của pullback** *(1)*, nên chỉ cần xét $\omega=a\,dx_I$ ($I$ tăng). Vế trái theo **Định nghĩa Pullback**:
> $$(\vec h\circ\vec g)^*\omega=(a\circ\vec h\circ\vec g)\;d(h_{i_1}\circ\vec g)\wedge\cdots\wedge d(h_{i_k}\circ\vec g).$$
> Vế phải: $\vec h^*\omega=(a\circ\vec h)\,dh_{i_1}\wedge\cdots\wedge dh_{i_k}$. Áp dụng **Mệnh đề Tính chất của pullback** *(1), (3)* và công thức pullback hàm số $\vec g^*\phi=\phi\circ\vec g$:
> $$\vec g^*(\vec h^*\omega)=(a\circ\vec h\circ\vec g)\;\vec g^*(dh_{i_1})\wedge\cdots\wedge\vec g^*(dh_{i_k}).$$
> **Bổ đề Pullback giao hoán với $d$ trên hàm số** cho $\vec g^*(dh_i)=d(\vec g^*h_i)=d(h_i\circ\vec g)$. Thay vào, hai vế trùng nhau.

> [!obs] Sẵn sàng cho lý thuyết tích phân
> Phép pullback $\vec g^*$ tự động sinh ra định thức ma trận con Jacobi (**Định lý Pullback của $dx_I$ qua định thức**) và giao hoán với đạo hàm ngoài (**Định lý Pullback giao hoán với $d$**). Nhờ hai tính chất này, ta có đủ công cụ để định nghĩa tích phân của $k$-dạng trên miền phẳng rồi mở rộng lên đa tạp con tham số hóa $k$ chiều một cách nhất quán.

## 7. Tích phân của dạng vi phân

> [!def] Dạng thể tích (volume form)
> Theo **Mệnh đề Cơ sở của $\Lambda^k(\mathbb R^n)$**, $\Lambda^n(\mathbb R^n)$ có chiều $1$; phần tử cơ sở $dx_{1\dots n}=dx_1\wedge\cdots\wedge dx_n=\det$ gọi là **dạng thể tích** (hay $n$-dạng chuẩn).

> [!def] Tích phân $n$-dạng trên miền
> Cho $\omega=f\,dx_1\wedge\cdots\wedge dx_n\in\mathcal A^n(U)$, $U\subset\mathbb R^n$ mở, $\Omega\subset U$ là miền bị chặn với biên có thể tích $n$ chiều bằng $0$:
> $$\int_\Omega\omega:=\int_\Omega f\,dV.$$
> Vì $\omega$ trơn nên $f$ trơn, liên tục trên $\Omega$, do đó khả tích Riemann.

> [!thm] Đổi biến cho $n$-dạng
> Cho $\Omega\subset\mathbb R^n$ là miền, $\vec g:\Omega\to\mathbb R^n$ trơn, đơn ánh với $\det D\vec g>0$ trên $\Omega$, và đặt $S=\vec g(\Omega)$. Với mọi $n$-dạng $\omega=f\,dx_1\wedge\cdots\wedge dx_n$ trên $S$:
> $$\int_S\omega=\int_\Omega\vec g^*\omega.$$

> [!prf]
> Với $k=m=n$, chỉ có duy nhất một $n$-chỉ số tăng là $I=J=(1,\dots,n)$ và $(D\vec g)_{I,J}=D\vec g$. Theo **Định lý Pullback của $dx_I$ qua định thức**, ta có $\vec g^*dx_{1\dots n}=\det D\vec g\;du_{1\dots n}$, suy ra theo **Mệnh đề Tính chất của pullback** *(2)*:
> $$\vec g^*\omega=(f\circ\vec g)\det D\vec g\;du_{1\dots n}.$$
> Vì $\det D\vec g>0$ trên $\Omega$ nên $\det D\vec g=|\det D\vec g|$ (và theo **Định lý Hàm ngược (Inverse Function Theorem)**, $\vec g$ là vi phôi từ phần trong của $\Omega$ lên phần trong của $S$). Áp dụng liên tiếp **Định nghĩa Tích phân $n$-dạng trên miền** và **Định lý Đổi biến cổ điển (Classical Change of Variables Theorem)**:
> $$\int_\Omega\vec g^*\omega=\int_\Omega(f\circ\vec g)\,|\det D\vec g|\,dV=\int_{\vec g(\Omega)}f\,dV=\int_S\omega.$$

> [!def] Đa tạp con tham số hóa $k$ chiều
> $M\subset\mathbb R^n$ là **đa tạp con $k$ chiều được tham số hóa** (parametrized $k$-dimensional submanifold) nếu tồn tại miền $\Omega\subset\mathbb R^k$ và ánh xạ trơn, đơn ánh $\vec g:\Omega\to\mathbb R^n$ với $\operatorname{rank}D\vec g=k$ trên $\Omega$ sao cho $M=\vec g(\Omega)$.
>
> Lúc này $\int_M f\,dV_{\mathbb R^n}$ không xác định (vì $M$ có thể tích $n$ chiều bằng $0$ khi $k<n$), nhưng với $\omega\in\mathcal A^k(\mathbb R^n)$ ta định nghĩa
> $$\int_M\omega:=\int_\Omega\vec g^*\omega,$$
> trong đó vế phải là tích phân $k$-dạng trên miền $\Omega\subset\mathbb R^k$ đã xác định bởi **Định nghĩa Tích phân $n$-dạng trên miền**.

> [!thm] Không phụ thuộc tham số hóa (tới dấu)
> Cho hai tham số hóa $\vec g_1:\Omega_1\to M$, $\vec g_2:\Omega_2\to M$ của đa tạp con $k$ chiều $M\subset\mathbb R^n$ (với $\Omega_1,\Omega_2\subset\mathbb R^k$ liên thông) sao cho ánh xạ chuyển tham số $\varphi=\vec g_2^{-1}\circ\vec g_1:\Omega_1\to\Omega_2$ là một vi phôi. Khi đó với mọi $\omega\in\mathcal A^k(\mathbb R^n)$:
> $$\int_{\Omega_2}\vec g_2^*\omega=\begin{cases}+\displaystyle\int_{\Omega_1}\vec g_1^*\omega,&\det D\varphi>0,\\[2mm]-\displaystyle\int_{\Omega_1}\vec g_1^*\omega,&\det D\varphi<0.\end{cases}$$
> Vậy $\int_M\omega$ không phụ thuộc tham số hóa trong lớp các tham số hóa cùng định hướng (có $\det D(\vec g_2^{-1}\circ\vec g_1)>0$).

> [!prf]
> Vì $\varphi=\vec g_2^{-1}\circ\vec g_1$ là vi phôi giữa hai miền liên thông $\Omega_1,\Omega_2\subset\mathbb R^k$, hàm $\det D\varphi$ liên tục và khác $0$ trên $\Omega_1$, do đó mang một dấu không đổi $s\in\{+1,-1\}$ trên toàn bộ $\Omega_1$.
>
> Đặt $\eta=\vec g_2^*\omega=h\,du_{1\dots k}\in\mathcal A^k(\Omega_2)$ (theo **Định nghĩa Dạng thể tích (volume form)**). Tương tự chứng minh của **Định lý Đổi biến cho $n$-dạng**, áp dụng **Định lý Pullback của $dx_I$ qua định thức** trên $\mathbb R^k$ cho $\varphi^*\eta=(h\circ\varphi)\det D\varphi\;du_{1\dots k}$. Vì $\det D\varphi=s\,|\det D\varphi|$, áp dụng **Định nghĩa Tích phân $n$-dạng trên miền** và **Định lý Đổi biến cổ điển (Classical Change of Variables Theorem)** cho biến đổi $\varphi:\Omega_1\to\Omega_2$:
> $$\int_{\Omega_1}\varphi^*\eta=s\int_{\Omega_1}(h\circ\varphi)\,|\det D\varphi|\,dV=s\int_{\Omega_2}h\,dV=s\int_{\Omega_2}\eta.$$
> Mặt khác, vì $\vec g_2\circ\varphi=\vec g_1$, **Mệnh đề Pullback của hợp** cho
> $$\varphi^*\eta=\varphi^*(\vec g_2^*\omega)=(\vec g_2\circ\varphi)^*\omega=\vec g_1^*\omega.$$
> Suy ra $\int_{\Omega_1}\vec g_1^*\omega=s\int_{\Omega_2}\vec g_2^*\omega$. Nhân hai vế với $s$ (với $s^2=1$), ta được $\int_{\Omega_2}\vec g_2^*\omega=s\int_{\Omega_1}\vec g_1^*\omega$.

> [!obs] Khép lại chương trình xây dựng
> Qua **Định lý Không phụ thuộc tham số hóa (tới dấu)** ở Mục 7, tích phân của $k$-dạng trên đa tạp con $M$ bất biến dưới phép đổi tham số nếu giữ nguyên dấu của định thức Jacobi $\det D\varphi > 0$. Mảnh ghép cuối cùng cần thiết là khái niệm **định hướng** (orientation) trên đa tạp và quy tắc truyền định hướng từ miền $\Omega$ sang biên $\partial\Omega$ để phát biểu và chứng minh **Định lý Stokes**.

# 8. Định hướng và Định lý Stokes

> [!def] Định hướng trên không gian vector
> Cho không gian vector thực $V$ hữu hạn chiều ($\dim V = k \ge 1$). Hai cơ sở có thứ tự $\mathcal B = (\vec v_1,\dots,\vec v_k)$ và $\mathcal B' = (\vec w_1,\dots,\vec w_k)$ của $V$ được gọi là **cùng định hướng** (same orientation) nếu ma trận chuyển cơ sở $P$ (thỏa mãn $\vec w_j = \sum_{i=1}^k P_{ij}\vec v_i$) có $\det P > 0$, và **ngược định hướng** nếu $\det P < 0$.
>
> Quan hệ "cùng định hướng" là một quan hệ tương đương trên tập các cơ sở có thứ tự của $V$, chia tập này thành đúng hai lớp tương đương. Một **định hướng** trên $V$ là việc chọn một trong hai lớp tương đương đó (gọi là lớp các cơ sở **dương**).
>
> Trên $\mathbb R^k$, **định hướng chính tắc** (standard orientation) là lớp tương đương chứa cơ sở chính tắc $(\vec e_1,\dots,\vec e_k)$, tương ứng với phần tử cơ sở $du_{1\dots k}$ của $\Lambda^k(\mathbb R^k)$ theo **Định nghĩa Dạng thể tích (volume form)** (vì $du_{1\dots k}(\vec v_1,\dots,\vec v_k) = \det[\vec v_1\ \cdots\ \vec v_k] > 0$ khi và chỉ khi $(\vec v_1,\dots,\vec v_k)$ cùng định hướng với cơ sở chính tắc).

> [!def] Định hướng trên đa tạp con tham số hóa
> Cho $M \subset \mathbb R^n$ là **đa tạp con $k$ chiều được tham số hóa** (theo **Định nghĩa Đa tạp con tham số hóa $k$ chiều**). Tại mỗi điểm $p = \vec g(\vec u) \in M$, không gian tiếp tuyến $T_p M := \operatorname{Im} D\vec g(\vec u) \subset \mathbb R^n$ là không gian vector $k$ chiều có cơ sở tự nhiên $\big(\partial_{u_1}\vec g(\vec u),\dots,\partial_{u_k}\vec g(\vec u)\big)$.
>
> Một **định hướng** trên $M$ là một họ các tham số hóa tương thích (atlas định hướng) $\mathcal A = \{(\Omega_\alpha, \vec g_\alpha)\}$ phủ $M$ sao cho với mọi cặp giao nhau, ánh xạ chuyển tham số $\varphi = \vec g_\beta^{-1}\circ\vec g_\alpha$ thỏa mãn $\det D\varphi > 0$. Một tham số hóa $\vec g:\Omega\to M$ được gọi là **bảo toàn định hướng** (hay **dương**) nếu thuộc họ $\mathcal A$ này.
>
> Với đa tạp con định hướng $M$, tích phân của $k$-dạng $\omega\in\mathcal A^k(\mathbb R^n)$ trên $M$ được xác định duy nhất bởi
> $$\int_M \omega := \int_\Omega \vec g^*\omega,$$
> trong đó $\vec g:\Omega\to M$ là một tham số hóa bảo toàn định hướng (tính duy nhất được bảo đảm bởi **Định lý Không phụ thuộc tham số hóa (tới dấu)**). Nếu $-M$ ký hiệu cùng tập hợp $M$ nhưng lấy định hướng ngược lại, thì $\displaystyle\int_{-M}\omega = -\int_M\omega$.

> [!def] Biên định hướng cảm sinh (Induced boundary orientation)
> Xét nửa không gian trên $\mathbb H^k := \{\vec u = (u_1,\dots,u_k)\in\mathbb R^k : u_1 \le 0\}$ với biên $\partial\mathbb H^k = \{0\}\times\mathbb R^{k-1} \cong \mathbb R^{k-1}$ được tham số hóa bởi $\iota(u_2,\dots,u_k) = (0, u_2,\dots,u_k)$.
>
> Tại mỗi điểm biên $p \in \partial\mathbb H^k$, vector pháp tuyến đơn vị hướng ra ngoài (outward unit normal) là $\vec\nu = \vec e_1 = (1,0,\dots,0)^T$. Ta định nghĩa **định hướng cảm sinh** trên $\partial\mathbb H^k$ là lớp tương đương của cơ sở $(\vec w_1,\dots,\vec w_{k-1})$ sao cho bộ $k$ vector $(\vec\nu, \vec w_1,\dots,\vec w_{k-1})$ có định hướng dương trong $\mathbb R^k$ (tức $\det[\vec\nu\ \vec w_1\ \cdots\ \vec w_{k-1}] > 0$).
>
> Với cơ sở tự nhiên $(\vec e_2,\dots,\vec e_k)$ của $\partial\mathbb H^k$, vì $\det[\vec e_1\ \vec e_2\ \cdots\ \vec e_k] = +1 > 0$, nên phép tham số hóa chuẩn $\iota(u_2,\dots,u_k) = (0,u_2,\dots,u_k)$ là **bảo toàn định hướng cảm sinh** trên $\partial\mathbb H^k$.
>
> Tổng quát, cho $M\subset\mathbb R^n$ là đa tạp con $k$ chiều định hướng có biên $\partial M$ (tức tại lân cận mỗi điểm biên, $M$ được tham số hóa bảo toàn định hướng bởi $\vec g:U\cap\mathbb H^k\to M$ với $U\subset\mathbb R^k$ mở). Khi đó $\partial M$ là đa tạp con $(k-1)$ chiều được trang bị **định hướng cảm sinh** bởi các tham số hóa biên $\partial\vec g := \vec g\circ\iota : U\cap\partial\mathbb H^k \to \partial M$.
>
> *(Quy ước trường hợp $k=1$:* Nếu $M = [a,b]$ định hướng từ $a$ đến $b$, pháp tuyến hướng ngoài tại $b$ là $+1$ (cùng chiều dương $\vec e_1$) và tại $a$ là $-1$ (ngược chiều $\vec e_1$), nên $\partial[a,b] = \{+b, -a\}$, tức $\int_{\partial[a,b]} f = f(b)-f(a)$.*)*

> [!lem] Kiểm tra tính nhất quán của định hướng cảm sinh
> Nếu $\vec g_1, \vec g_2$ là hai tham số hóa bảo toàn định hướng của $M$ trên $U_1\cap\mathbb H^k$ và $U_2\cap\mathbb H^k$, thì ánh xạ chuyển tham số hạn chế lên biên $\widetilde\varphi = (\partial\vec g_2)^{-1}\circ(\partial\vec g_1)$ cũng thỏa mãn $\det D\widetilde\varphi > 0$. Do đó định hướng cảm sinh trên $\partial M$ không phụ thuộc vào việc chọn tham số hóa $\vec g$.

> [!prf]
> Viết $\varphi = \vec g_2^{-1}\circ\vec g_1 = (\varphi_1,\varphi_2,\dots,\varphi_k)$ trên miền giao. Vì $\varphi$ đưa phần trong ($u_1 < 0$) vào phần trong ($\varphi_1 < 0$) và đưa biên ($u_1 = 0$) vào biên ($\varphi_1(0, u_2,\dots,u_k) \equiv 0$), ta có:
> 1. $\dfrac{\partial\varphi_1}{\partial u_j}(0, u_2,\dots,u_k) = 0$ với mọi $j = 2,\dots,k$.
> 2. Với $u_1 < 0$ đủ gần $0$, $\dfrac{\varphi_1(u_1, u') - \varphi_1(0, u')}{u_1 - 0} > 0$, nên qua giới hạn $u_1 \to 0^-$ thu được $\dfrac{\partial\varphi_1}{\partial u_1}(0, u') \ge 0$.
>
> Tại điểm biên $(0, u')$, ma trận Jacobi $D\varphi(0,u')$ có dạng tam giác khối:
> $$D\varphi(0, u') = \begin{pmatrix} \dfrac{\partial\varphi_1}{\partial u_1}(0,u') & 0 & \cdots & 0 \\ \dfrac{\partial\varphi_2}{\partial u_1}(0,u') & & & \\ \vdots & & D\widetilde\varphi(u') & \\ \dfrac{\partial\varphi_k}{\partial u_1}(0,u') & & & \end{pmatrix}.$$
> Khai triển định thức theo hàng đầu cho $\det D\varphi(0,u') = \dfrac{\partial\varphi_1}{\partial u_1}(0,u') \cdot \det D\widetilde\varphi(u')$. Vì $\vec g_1, \vec g_2$ cùng định hướng nên $\det D\varphi > 0$, kéo theo $\dfrac{\partial\varphi_1}{\partial u_1}(0,u') > 0$, và từ đó $\det D\widetilde\varphi(u') > 0$.

> [!lem] Định lý Stokes trên hình hộp đơn vị
> Đặt hình hộp đơn vị $Q = [-1,0]\times [0,1]^{k-1} \subset \mathbb H^k$ với định hướng chính tắc của $\mathbb R^k$. Với mọi $(k-1)$-dạng vi phân trơn $\eta \in \mathcal A^{k-1}(U)$ xác định trên một tập mở $U \supset Q$:
> $$\int_Q d\eta = \int_{\partial Q}\eta.$$

> [!prf]
> Theo **Định nghĩa $k$-dạng vi phân**, viết $\eta$ dưới dạng tổng các thành phần cơ sở tăng bậc $k-1$:
> $$\eta = \sum_{i=1}^k f_i(\vec u)\,du_1\wedge\cdots\wedge\widehat{du_i}\wedge\cdots\wedge du_k,$$
> trong đó ký hiệu $\widehat{du_i}$ nghĩa là lược bỏ thừa số $du_i$. Do tính tuyến tính của đạo hàm ngoài (**Mệnh đề Tính chất của đạo hàm ngoài** *(1)*) và tính tuyến tính của tích phân, ta chỉ cần chứng minh đẳng thức cho từng số hạng $\eta_i = f(\vec u)\,du_1\wedge\cdots\wedge\widehat{du_i}\wedge\cdots\wedge du_k$ với $i \in \{1,\dots,k\}$ cố định.
>
> *Tính vế trái.* Áp dụng **Định nghĩa Đạo hàm ngoài (exterior derivative)** và **Bổ đề Đổi dấu khi hoán đổi chỉ số** (chuyển $du_i$ qua $i-1$ thừa số đứng trước để đưa về dạng chuẩn $du_{1\dots k}$):
> $$d\eta_i = \sum_{j=1}^k \frac{\partial f}{\partial u_j}\,du_j\wedge du_1\wedge\cdots\wedge\widehat{du_i}\wedge\cdots\wedge du_k = (-1)^{i-1}\frac{\partial f}{\partial u_i}\,du_1\wedge\cdots\wedge du_k.$$
> Áp dụng **Định nghĩa Tích phân $n$-dạng trên miền** (trên $\mathbb R^k$), **Định lý Fubini (Fubini's Theorem)** và **Định lý cơ bản của giải tích (Fundamental Theorem of Calculus)** theo biến $u_i$ (trên đoạn $[a_i, b_i]$, trong đó $[a_1,b_1]=[-1,0]$ và $[a_i,b_i]=[0,1]$ với $i\ge 2$):
> $$\begin{aligned}
> \int_Q d\eta_i &= (-1)^{i-1}\int_{[a_1,b_1]\times\cdots\times[a_k,b_k]} \frac{\partial f}{\partial u_i}(u_1,\dots,u_k)\,du_1\cdots du_k \\
> &= (-1)^{i-1}\int_{\prod_{j\ne i}[a_j,b_j]} \Big[f(u_1,\dots,b_i,\dots,u_k) - f(u_1,\dots,a_i,\dots,u_k)\Big]\,du_1\cdots\widehat{du_i}\cdots du_k.
> \end{aligned}$$
> $$\begin{aligned}
> \int_Q d\eta_i &= (-1)^{i-1}\int_{[a_1,b_1]\times\cdots\times[a_k,b_k]} \frac{\partial f}{\partial u_i}(u_1,\dots,u_k)\,du_1\cdots du_k \\
> &= (-1)^{i-1}\int_{\prod_{j\ne i}[a_j,b_j]} \Big[f(u_1,\dots,b_i,\dots,u_k) - f(u_1,\dots,a_i,\dots,u_k)\Big]\,du_1\cdots\widehat{du_i}\cdots du_k.
> \end{aligned}$$
>
> *Tính vế phải.* Biên $\partial Q$ gồm $2k$ mặt $(k-1)$ chiều:
> $$F_{r,1} = \{u_r = b_r\}\cap Q \quad\text{(pháp tuyến ngoài } +\vec e_r\text{)}, \qquad F_{r,0} = \{u_r = a_r\}\cap Q \quad\text{(pháp tuyến ngoài } -\vec e_r\text{)}$$
> với $r=1,\dots,k$. Tham số hóa các mặt này bởi $\iota_{r,\alpha}(u_1,\dots,\widehat{u_r},\dots,u_k) = (u_1,\dots,c_{r,\alpha},\dots,u_k)$ (với $c_{r,1}=b_r$, $c_{r,0}=a_r$).
>
> Xét dấu định hướng của $\iota_{r,\alpha}$ theo **Định nghĩa Biên định hướng cảm sinh (Induced boundary orientation)**: ma trận tạo bởi pháp tuyến ngoài $\pm\vec e_r$ và các cột của $D\iota_{r,\alpha}$ nhận được từ ma trận đơn vị $\mathrm{Id}_k$ (với cột $r$ nhân $\pm 1$) bằng cách chuyển cột $r$ lên vị trí cột $1$ qua $r-1$ lần hoán đổi cột liền kề, nên có định thức bằng $\pm(-1)^{r-1}$. Do đó $\iota_{r,1}$ mang dấu $(-1)^{r-1}$ và $\iota_{r,0}$ mang dấu $-(-1)^{r-1} = (-1)^r$.
>
> Khi kéo về $\eta_i$ qua $\iota_{r,\alpha}$ bằng **Mệnh đề Tính chất của pullback** *(2)*: vì $d(c_{r,\alpha}) = 0$, nếu $r \ne i$ thì $\iota_{r,\alpha}^*(du_r) = 0$ xuất hiện trong tích ngoài nên $\iota_{r,\alpha}^*\eta_i = 0$. Chỉ còn lại hai mặt $r = i$:
> $$\int_{\partial Q}\eta_i = (-1)^{i-1}\int_{F_{i,1}}\iota_{i,1}^*\eta_i + (-1)^i\int_{F_{i,0}}\iota_{i,0}^*\eta_i.$$
> Trên $F_{i,1}$ và $F_{i,0}$, $\iota_{i,\alpha}^*\eta_i = f(u_1,\dots,c_{i,\alpha},\dots,u_k)\,du_1\wedge\cdots\wedge\widehat{du_i}\wedge\cdots\wedge du_k$. Thay vào biểu thức trên ta thu được đúng giá trị của $\int_Q d\eta_i$.

> [!thm] Định lý Stokes (Stokes' Theorem)
> Cho $M\subset\mathbb R^n$ là một đa tạp con compact, định hướng, $k$ chiều có biên $\partial M$ được trang bị định hướng cảm sinh (theo **Định nghĩa Biên định hướng cảm sinh (Induced boundary orientation)**). Với mọi $(k-1)$-dạng vi phân trơn $\omega \in \mathcal A^{k-1}(U)$ xác định trên một tập mở $U \supset M$:
> $$\int_M d\omega = \int_{\partial M}\omega.$$
> *(Nếu $\partial M = \varnothing$, quy ước vế phải bằng $0$.)*

> [!prf]
> Chứng minh kết hợp phân hoạch đơn vị (partition of unity) với **Định lý Pullback giao hoán với $d$** và **Bổ đề Định lý Stokes trên hình hộp đơn vị**:
>
> *Bước 1: Trường hợp $\operatorname{supp}(\omega)$ nằm gọn trong ảnh của một bản đồ tham số duy nhất.* Giả sử tồn tại một tham số hóa bảo toàn định hướng $\vec g: V \to M$ (với $V \subset \mathbb R^k$ mở, $\vec g$ vi phôi lên tập mở tương đối của $M$) sao cho $\operatorname{supp}(\omega)\cap M \subset \vec g(V)$.
> - *Trường hợp 1a (Lân cận điểm trong):* $\vec g(V) \cap \partial M = \varnothing$. Khi đó $\operatorname{supp}(\vec g^*\omega)$ nằm gọn trong một hình hộp đóng $Q \subset V$ (bằng cách co giãn hệ tọa độ qua vi phôi tuyến tính dương, có thể xem $Q = [-1,0]\times[0,1]^{k-1}$) và $\vec g^*\omega \equiv 0$ trên $\partial Q$. Áp dụng liên tiếp **Định nghĩa Định hướng trên đa tạp con tham số hóa**, **Định lý Pullback giao hoán với $d$**, và **Bổ đề Định lý Stokes trên hình hộp đơn vị**:
> $$\int_M d\omega = \int_Q \vec g^*(d\omega) = \int_Q d(\vec g^*\omega) = \int_{\partial Q}\vec g^*\omega = 0 = \int_{\partial M}\omega.$$
> - *Trường hợp 1b (Lân cận điểm biên):* $\vec g$ xác định trên $V\cap\mathbb H^k$ (sau khi co giãn tuyến tính bảo toàn định hướng, giả sử $\operatorname{supp}(\vec g^*\omega) \subset Q = [-1,0]\times[0,1]^{k-1}$ và $\vec g^*\omega$ triệt tiêu trên mọi mặt của $Q$ ngoại trừ mặt biên $F_{1,0} = \{u_1=0\}\cap Q \subset \partial\mathbb H^k$). Theo **Định nghĩa Biên định hướng cảm sinh (Induced boundary orientation)**, tham số hóa cảm sinh trên $\partial M$ là $\partial\vec g = \vec g\circ\iota$. Áp dụng **Định lý Pullback giao hoán với $d$**, **Bổ đề Định lý Stokes trên hình hộp đơn vị**, và **Mệnh đề Pullback của hợp**:
> $$\int_M d\omega = \int_Q \vec g^*(d\omega) = \int_Q d(\vec g^*\omega) = \int_{\partial Q}\vec g^*\omega = \int_{F_{1,0}}\iota^*(\vec g^*\omega) = \int_{F_{1,0}}(\vec g\circ\iota)^*\omega = \int_{\partial M}\omega.$$
>
> *Bước 2: Trường hợp tổng quát qua phân hoạch đơn vị.* Vì $M$ compact, ta phủ $M$ bởi hữu hạn tập mở tương đối $W_1,\dots,W_N$ của các bản đồ tham số hóa bảo toàn định hướng dạng 1a hoặc 1b. Áp dụng **Định lý Sự tồn tại phân hoạch đơn vị trơn (Smooth Partition of Unity)** cho phủ mở tương ứng của $M$ trong $\mathbb R^n$, tồn tại các hàm trơn $\{\rho_\alpha\}_{\alpha=1}^N$ sao cho $\operatorname{supp}(\rho_\alpha)\cap M \subset W_\alpha$ và $\sum_{\alpha=1}^N \rho_\alpha \equiv 1$ trên một lân cận mở của $M$.
>
> Đặt $\omega_\alpha := \rho_\alpha\,\omega$. Khi đó $\omega = \sum_{\alpha=1}^N \omega_\alpha$ trên $M$, và mỗi $\omega_\alpha$ thỏa mãn giả thiết của *Bước 1* đối với bản đồ $W_\alpha$. Áp dụng tính tuyến tính của $d$ (**Mệnh đề Tính chất của đạo hàm ngoài** *(1)*) và kết quả *Bước 1* cho từng $\omega_\alpha$:
> $$\int_M d\omega = \sum_{\alpha=1}^N \int_M d\omega_\alpha = \sum_{\alpha=1}^N \int_{\partial M}\omega_\alpha = \int_{\partial M}\sum_{\alpha=1}^N \omega_\alpha = \int_{\partial M}\omega.$$

> [!exm] Hệ quả: Các định lý tích phân cổ điển
> **Định lý Stokes (Stokes' Theorem)** thống nhất toàn bộ các định lý tích phân của giải tích vector cổ điển:
> 1. **Định lý cơ bản của giải tích ($n=1, k=1$):** Với $M=[a,b]$, $0$-dạng $\omega = f(x)$, ta có $d\omega = f'(x)\,dx$ và $\partial M = \{+b, -a\}$, suy ra $\int_a^b f'(x)\,dx = f(b)-f(a)$.
> 2. **Định lý Green ($n=2, k=2$):** Với miền compact $\Omega\subset\mathbb R^2$ định hướng chính tắc bởi $dx\wedge dy$ và $1$-dạng $\omega = P\,dx + Q\,dy$, ta có $d\omega = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx\wedge dy$. Định hướng cảm sinh trên $\partial\Omega$ là chiều ngược kim đồng hồ (vì cặp $(\vec\nu, \vec T)$ dương khi $\vec\nu$ hướng ngoài và $\vec T$ quay ngược kim đồng hồ), cho ra:
> $$\iint_\Omega \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\,dy = \oint_{\partial\Omega} P\,dx + Q\,dy.$$
> 3. **Định lý Stokes cổ điển ($n=3, k=2$):** Với mặt định hướng $S\subset\mathbb R^3$ và $1$-dạng công $\omega = F_1\,dx + F_2\,dy + F_3\,dz$ tương ứng trường vector $\vec F = (F_1,F_2,F_3)$, tính toán theo **Định nghĩa Đạo hàm ngoài (exterior derivative)** cho
> $$d\omega = \Big(\frac{\partial F_3}{\partial y}-\frac{\partial F_2}{\partial z}\Big)dy\wedge dz + \Big(\frac{\partial F_1}{\partial z}-\frac{\partial F_3}{\partial x}\Big)dz\wedge dx + \Big(\frac{\partial F_2}{\partial x}-\frac{\partial F_1}{\partial y}\Big)dx\wedge dy,$$
> chính là $2$-dạng thông lượng của trường $\operatorname{curl}\vec F$. Định hướng cảm sinh trên $\partial S$ trùng với quy tắc bàn tay phải, cho ra $\iint_S (\operatorname{curl}\vec F)\cdot d\vec S = \oint_{\partial S}\vec F\cdot d\vec r$.
> 4. **Định lý phân kỳ Gauss ($n=3, k=3$):** Với khối compact $\Omega\subset\mathbb R^3$ và $2$-dạng thông lượng $\omega = F_1\,dy\wedge dz + F_2\,dz\wedge dx + F_3\,dx\wedge dy$, ta có $d\omega = \left(\dfrac{\partial F_1}{\partial x} + \dfrac{\partial F_2}{\partial y} + \dfrac{\partial F_3}{\partial z}\right)dx\wedge dy\wedge dz = (\operatorname{div}\vec F)\,dx\wedge dy\wedge dz$, thu được $\iiint_\Omega \operatorname{div}\vec F\,dV = \iint_{\partial\Omega}\vec F\cdot d\vec S$.

> [!thm] Định lý giá trị trung bình cho tích phân dạng vi phân
> Cho $\Omega \subset \mathbb R^k$ là miền compact, **liên thông** (connected), có thể tích $\operatorname{Vol}(\Omega) > 0$, và $M = \vec g(\Omega) \subset \mathbb R^n$ là một đa tạp con $k$ chiều được tham số hóa bảo toàn định hướng bởi $\vec g: \Omega \to M$. Với mọi $k$-dạng vi phân liên tục $\eta \in \mathcal A^k(U)$ xác định trên một lân cận mở $U \supset M$, tồn tại một điểm $p_0 = \vec g(\vec u_0) \in M$ sao cho:
> $$\int_M \eta = \operatorname{Vol}(\Omega)\,(\vec g^*\eta)(\vec u_0)(\vec e_1,\dots,\vec e_k) = \operatorname{Vol}(\Omega)\,\eta(p_0)\big(\partial_{u_1}\vec g(\vec u_0),\dots,\partial_{u_k}\vec g(\vec u_0)\big).$$
> *(Trường hợp riêng $k=n$ và $\vec g = \mathrm{Id}_{\mathbb R^n}$ trên quả cầu đóng $\Omega = B'(x,r)$ với $\eta = f\,dx_{1\dots n}$ : $\displaystyle\frac{1}{\operatorname{Vol}(B'(x,r))}\int_{B'(x,r)} f\,dV = f(x_r)$.)*

> [!prf]
> Theo **Định nghĩa Dạng thể tích (volume form)** và **Định nghĩa Tích phân $n$-dạng trên miền** (trên $\mathbb R^k$), viết $\vec g^*\eta = h(\vec u)\,du_{1\dots k}$ với $h: \Omega \to \mathbb R$ liên tục trên tập compact $\Omega$.
>
> Theo định lý Weierstrass, $h$ đạt giá trị nhỏ nhất $m = \min_{\vec u\in\Omega} h(\vec u)$ và giá trị lớn nhất $M_0 = \max_{\vec u\in\Omega} h(\vec u)$ trên $\Omega$. Vì $m \le h(\vec u) \le M_0$ với mọi $\vec u\in\Omega$ và $\operatorname{Vol}(\Omega) > 0$, tính đơn điệu của tích phân cho
> $$m\operatorname{Vol}(\Omega) \le \int_\Omega h(\vec u)\,dV \le M_0\operatorname{Vol}(\Omega) \quad\Longrightarrow\quad m \le \frac{1}{\operatorname{Vol}(\Omega)}\int_M \eta \le M_0.$$
> Mặt khác, vì $\Omega$ liên thông và $h$ liên tục nên ảnh $h(\Omega)$ là một tập liên thông trong $\mathbb R$, tức là đoạn đóng $[m, M_0]$. Do đó tồn tại $\vec u_0 \in \Omega$ sao cho $h(\vec u_0) = \dfrac{1}{\operatorname{Vol}(\Omega)}\int_M \eta$.
>
> Cuối cùng, đặt $p_0 = \vec g(\vec u_0)$. Từ $\vec g^*\eta = h\,du_{1\dots k}$ và $du_{1\dots k}(\vec e_1,\dots,\vec e_k) = \det\mathrm{Id}_k = 1$ (**Định nghĩa Hàm cơ sở $dx_I$**), kết hợp với **Định nghĩa Pullback** cho thấy $(\vec g^*\eta)(\vec u_0)(\vec e_1,\dots,\vec e_k) = \eta(p_0)\big(\partial_{u_1}\vec g(\vec u_0),\dots,\partial_{u_k}\vec g(\vec u_0)\big) = h(\vec u_0)$.

> [!cor] Biểu diễn hình học của đạo hàm ngoài (từ Định lý Stokes)
> Cho $U \subset \mathbb R^n$ mở, $p \in U$, $\vec v_1,\dots,\vec v_k \in \mathbb R^n$ độc lập tuyến tính, và $\omega \in \mathcal A^{k-1}(U)$ trơn. Với $r > 0$ đủ nhỏ, xét tham số hóa affine của hình hộp đơn vị $[0,1]^k \subset \mathbb R^k$ vào $U$:
> $$\vec g_r: [0,1]^k \to U, \qquad \vec g_r(u_1,\dots,u_k) := p + r\sum_{j=1}^k u_j\vec v_j.$$
> Đặt $M_r := \vec g_r([0,1]^k)$ với định hướng cảm sinh bởi $\vec g_r$. Khi đó giá trị của $d\omega(p)$ được xác định hoàn toàn không phụ thuộc tọa độ bởi giới hạn:
> $$d\omega(p)(\vec v_1,\dots,\vec v_k) = \lim_{r\to 0^+} \frac{1}{r^k}\int_{\partial M_r} \omega.$$

> [!prf]
> Vì $\vec v_1,\dots,\vec v_k$ độc lập tuyến tính và $r > 0$, ánh xạ $\vec g_r$ đơn ánh với $\operatorname{rank} D\vec g_r = k$, nên $M_r$ là một đa tạp con compact, định hướng, $k$ chiều có biên từng mảnh (theo **Định nghĩa Đa tạp con tham số hóa $k$ chiều**). Miền tham số $\Omega = [0,1]^k$ compact, liên thông, có thể tích $\operatorname{Vol}([0,1]^k) = 1$, và $\partial_{u_j}\vec g_r(\vec u) = r\vec v_j$ với mọi $j=1,\dots,k$.
>
> Áp dụng **Định lý Stokes (Stokes' Theorem)** trên $M_r$ cho $(k-1)$-dạng $\omega$, sau đó áp dụng **Định lý giá trị trung bình cho tích phân dạng vi phân** cho $k$-dạng $\eta = d\omega$, tồn tại điểm $p_r = \vec g_r(\vec u_r) \in M_r$ sao cho:
> $$\int_{\partial M_r} \omega = \int_{M_r} d\omega = 1 \cdot d\omega(p_r)(r\vec v_1,\dots,r\vec v_k) = r^k\,d\omega(p_r)(\vec v_1,\dots,\vec v_k),$$
> trong đó đẳng thức cuối dùng tính đa tuyến tính của $d\omega(p_r) \in \Lambda^k(\mathbb R^n)$ (**Định nghĩa Hàm đa tuyến tính thay phiên (alternating multilinear)**).
>
> Chia hai vế cho $r^k > 0$ và cho $r \to 0^+$: vì $p_r = p + r\sum_{j=1}^k u_{r,j}\vec v_j \to p$ và $d\omega$ liên tục trên $U$, ta thu được:
> $$\lim_{r\to 0^+} \frac{1}{r^k}\int_{\partial M_r} \omega = \lim_{r\to 0^+} d\omega(p_r)(\vec v_1,\dots,\vec v_k) = d\omega(p)(\vec v_1,\dots,\vec v_k).$$