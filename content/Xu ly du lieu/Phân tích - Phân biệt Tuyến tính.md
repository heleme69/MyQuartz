
# Không gian Euclid và đại số ma trận

> [!def] Tích vô hướng Euclid và chuẩn $L_2$
> Trong không gian vector thực $\mathbb{R}^n$, tích vô hướng chính tắc của hai vector $x = (x_1, \dots, x_n)^T$ và $y = (y_1, \dots, y_n)^T$ được xác định bởi
>
> $$
> \langle x, y \rangle = x^T y = \sum_{i=1}^n x_i y_i.
> $$
>
> Chuẩn Euclid (hay chuẩn $L_2$) của vector $x \in \mathbb{R}^n$, ký hiệu $\|x\|_2$, là căn bậc hai không âm của tích vô hướng của $x$ với chính nó:
>
> $$
> \|x\|_2 = \sqrt{x^T x} = \sqrt{\sum_{i=1}^n x_i^2}.
> $$

> [!def] Chuẩn Frobenius và vết của ma trận
> Cho ma trận thực $A = (a_{ij}) \in \mathbb{R}^{m \times n}$. Chuyển vị của $A$ là ma trận $A^T \in \mathbb{R}^{n \times m}$ có phần tử ở hàng $i$, cột $j$ bằng $a_{ji}$. Chuẩn Frobenius của $A$, ký hiệu $\|A\|_F$, được định nghĩa bởi
>
> $$
> \|A\|_F = \sqrt{\sum_{i=1}^m \sum_{j=1}^n a_{ij}^2}.
> $$
>
> Nếu $A = (a_{ij}) \in \mathbb{R}^{n \times n}$ là ma trận vuông cấp $n$, vết (trace) của $A$, ký hiệu $\operatorname{tr}(A)$, là tổng các phần tử nằm trên đường chéo chính:
>
> $$
> \operatorname{tr}(A) = \sum_{i=1}^n a_{ii}.
> $$

> [!prp] Các tính chất cơ bản của vết ma trận và chuẩn Frobenius
> Cho các ma trận $A, B \in \mathbb{R}^{m \times n}$ và $C, D \in \mathbb{R}^{n \times n}$. Khi đó:
> 1. $\operatorname{tr}(C^T) = \operatorname{tr}(C)$ và $\operatorname{tr}(C + D) = \operatorname{tr}(C) + \operatorname{tr}(D)$.
> 2. $\operatorname{tr}(AB^T) = \operatorname{tr}(B^T A)$.
> 3. $\|A\|_F^2 = \operatorname{tr}(A^T A) = \operatorname{tr}(A A^T)$.

> [!prf]
> 1. Các phần tử trên đường chéo chính của $C^T$ trùng với các phần tử trên đường chéo chính của $C$, nên $\operatorname{tr}(C^T) = \sum_{i=1}^n c_{ii} = \operatorname{tr}(C)$. Với phép cộng hai ma trận cùng cấp,
>
> $$
> \operatorname{tr}(C + D) = \sum_{i=1}^n (c_{ii} + d_{ii}) = \sum_{i=1}^n c_{ii} + \sum_{i=1}^n d_{ii} = \operatorname{tr}(C) + \operatorname{tr}(D).
> $$
>
> 2. Phần tử đường chéo thứ $i$ của tích $AB^T \in \mathbb{R}^{m \times m}$ bằng $\sum_{j=1}^n a_{ij} b_{ij}$, còn phần tử đường chéo thứ $j$ của tích $B^T A \in \mathbb{R}^{n \times n}$ bằng $\sum_{i=1}^m b_{ij} a_{ij}$. Do phép cộng hữu hạn có tính giao hoán,
>
> $$
> \operatorname{tr}(AB^T) = \sum_{i=1}^m \sum_{j=1}^n a_{ij} b_{ij} = \sum_{j=1}^n \sum_{i=1}^m b_{ij} a_{ij} = \operatorname{tr}(B^T A).
> $$
>
> 3. Áp dụng kết quả ở ý trên với $B = A$, ta thu được
>
> $$
> \|A\|_F^2 = \sum_{i=1}^m \sum_{j=1}^n a_{ij}^2 = \operatorname{tr}(A^T A) = \operatorname{tr}(A A^T).
> $$

> [!def] Độc lập tuyến tính, cơ sở và ma trận chuyển cơ sở
> Một hệ $k$ vector $\{u_1, u_2, \dots, u_k\} \subset \mathbb{R}^n$ được gọi là độc lập tuyến tính nếu đẳng thức $\sum_{i=1}^k c_i u_i = 0$ chỉ xảy ra khi $c_1 = c_2 = \dots = c_k = 0$. Hệ $E = \{e_1, \dots, e_n\} \subset \mathbb{R}^n$ gồm $n$ vector độc lập tuyến tính được gọi là một cơ sở của $\mathbb{R}^n$; khi đó mọi vector $x \in \mathbb{R}^n$ biểu diễn duy nhất dưới dạng $x = \sum_{i=1}^n \alpha_i e_i$, và vector cột $\alpha = (\alpha_1, \dots, \alpha_n)^T$ được gọi là tọa độ của $x$ trong cơ sở $E$.
>
> Cho hai cơ sở $E = \{e_1, \dots, e_n\}$ và $E' = \{e'_1, \dots, e'_n\}$ của $\mathbb{R}^n$ với khai triển $e'_j = \sum_{i=1}^n p_{ij} e_i$ ($j = 1, \dots, n$). Ma trận $P = (p_{ij}) \in \mathbb{R}^{n \times n}$ được gọi là ma trận chuyển cơ sở từ $E$ sang $E'$.

> [!prp] Công thức biến đổi tọa độ khi chuyển cơ sở
> Cho $P \in \mathbb{R}^{n \times n}$ là ma trận chuyển cơ sở từ cơ sở $E$ sang cơ sở $E'$ của $\mathbb{R}^n$. Nếu một vector $x \in \mathbb{R}^n$ có tọa độ trong $E$ là $\alpha$ và tọa độ trong $E'$ là $\alpha'$, thì $P$ khả nghịch và $\alpha = P \alpha'$, hay tương đương $\alpha' = P^{-1} \alpha$.

> [!prf]
> Thay biểu diễn $e'_j = \sum_{i=1}^n p_{ij} e_i$ vào khai triển của $x$ theo cơ sở $E'$ và đổi thứ tự lấy tổng:
>
> $$
> \sum_{i=1}^n \alpha_i e_i = x = \sum_{j=1}^n \alpha'_j e'_j = \sum_{j=1}^n \alpha'_j \left(\sum_{i=1}^n p_{ij} e_i\right) = \sum_{i=1}^n \left(\sum_{j=1}^n p_{ij} \alpha'_j\right) e_i.
> $$
>
> Theo tính duy nhất của tọa độ trong cơ sở $E$, ta có $\alpha_i = \sum_{j=1}^n p_{ij} \alpha'_j$ với mọi $i = 1, \dots, n$, tức là $\alpha = P \alpha'$. Vì $E'$ là cơ sở của $\mathbb{R}^n$ nên hệ các cột của $P$ (chính là tọa độ của $e'_1, \dots, e'_n$ trong $E$) độc lập tuyến tính; do đó $P$ khả nghịch và $\alpha' = P^{-1} \alpha$.

> [!def] Hệ trực giao, hệ trực chuẩn và ma trận trực giao
> Hệ vector $\{u_1, \dots, u_k\} \subset \mathbb{R}^m$ được gọi là hệ trực giao nếu $u_i \ne 0$ với mọi $i$ và $u_i^T u_j = 0$ với mọi $i \ne j$. Hệ này được gọi là hệ trực chuẩn nếu thỏa mãn điều kiện Kronecker:
>
> $$
> u_i^T u_j = \delta_{ij} = \begin{cases} 1, & i = j, \\ 0, & i \ne j. \end{cases}
> $$
>
> Ma trận vuông $U \in \mathbb{R}^{n \times n}$ được gọi là ma trận trực giao nếu các vector cột của $U$ lập thành một hệ trực chuẩn trong $\mathbb{R}^n$, nghĩa là $U^T U = U U^T = I_n$, trong đó $I_n$ ký hiệu ma trận đơn vị cấp $n$.

> [!prp] Bảo toàn tích vô hướng và chuẩn Euclid qua phép biến đổi trực giao
> Cho ma trận trực giao $U \in \mathbb{R}^{n \times n}$. Với mọi $x, y \in \mathbb{R}^n$, ta có $(Ux)^T (Uy) = x^T y$ và $\|Ux\|_2 = \|x\|_2$.

> [!prf]
> Áp dụng tính chất chuyển vị của tích ma trận và đẳng thức $U^T U = I_n$, ta có
>
> $$
> (Ux)^T (Uy) = x^T U^T U y = x^T I_n y = x^T y.
> $$
>
> Đặt $y = x$, thu được $\|Ux\|_2^2 = (Ux)^T(Ux) = x^T x = \|x\|_2^2$. Lấy căn bậc hai không âm hai vế cho $\|Ux\|_2 = \|x\|_2$.

> [!def] Trị riêng, vector riêng và đa thức đặc trưng
> Cho ma trận vuông $A \in \mathbb{R}^{n \times n}$. Số vô hướng $\lambda$ được gọi là trị riêng (eigenvalue) của $A$ nếu tồn tại vector khác không $x \ne 0$ sao cho $Ax = \lambda x$; khi đó $x$ được gọi là vector riêng (eigenvector) của $A$ ứng với trị riêng $\lambda$. Đa thức đặc trưng của $A$ được định nghĩa là
>
> $$
> p_A(\lambda) = \det(\lambda I_n - A),
> $$
>
> trong đó $\det(\cdot)$ ký hiệu định thức ma trận. Tập hợp các nghiệm của phương trình $p_A(\lambda) = 0$ chính là tập hợp các trị riêng của $A$.

> [!prp] Sự trùng nhau của đa thức đặc trưng của tích hai ma trận
> Cho hai ma trận vuông $A, B \in \mathbb{R}^{n \times n}$. Khi đó $p_{AB}(\lambda) = p_{BA}(\lambda)$ với mọi $\lambda \in \mathbb{R}$.

> [!prf]
> Xét hai ma trận khối vuông cấp $2n$:
>
> $$
> M = \begin{pmatrix} \lambda I_n & A \\ B & I_n \end{pmatrix}, \qquad N = \begin{pmatrix} I_n & 0 \\ -B & \lambda I_n \end{pmatrix}.
> $$
>
> Tính tích của hai ma trận khối này theo hai thứ tự:
>
> $$
> MN = \begin{pmatrix} \lambda I_n - AB & \lambda A \\ 0 & \lambda I_n \end{pmatrix}, \qquad NM = \begin{pmatrix} \lambda I_n & A \\ 0 & \lambda I_n - BA \end{pmatrix}.
> $$
>
> Áp dụng công thức tính định thức của ma trận tam giác khối và tính chất nhân tính của định thức $\det(MN) = \det(M)\det(N) = \det(NM)$, ta thu được
>
> $$
> \det(\lambda I_n - AB) \det(\lambda I_n) = \det(\lambda I_n) \det(\lambda I_n - BA).
> $$
>
> Với mọi $\lambda \ne 0$, ta có $\det(\lambda I_n) = \lambda^n \ne 0$, suy ra $\det(\lambda I_n - AB) = \det(\lambda I_n - BA)$. Vì hai đa thức bậc $n$ bằng nhau tại mọi điểm $\lambda \ne 0$, chúng đồng nhất trên toàn bộ $\mathbb{R}$, tức là $p_{AB}(\lambda) = p_{BA}(\lambda)$.

> [!def] Ma trận chéo hóa được
> Ma trận vuông $A \in \mathbb{R}^{n \times n}$ được gọi là chéo hóa được nếu tồn tại ma trận khả nghịch $P \in \mathbb{R}^{n \times n}$ và ma trận đường chéo $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ sao cho $P^{-1} A P = D$.

> [!thm] Điều kiện chéo hóa ma trận vuông
> Ma trận vuông $A \in \mathbb{R}^{n \times n}$ chéo hóa được khi và chỉ khi $A$ có $n$ vector riêng độc lập tuyến tính.

> [!prf]
> Giả sử $A$ chéo hóa được, tồn tại ma trận khả nghịch $P = [p_1 \ \dots \ p_n]$ và ma trận đường chéo $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ sao cho $P^{-1}AP = D$, tương đương $AP = PD$. So sánh cột thứ $i$ của hai vế ta được $Ap_i = \lambda_i p_i$ với mọi $i = 1, \dots, n$. Vì $P$ khả nghịch nên các cột $p_1, \dots, p_n$ độc lập tuyến tính và khác không, do đó chúng tạo thành $n$ vector riêng độc lập tuyến tính của $A$.
>
> Ngược lại, giả sử $A$ có $n$ vector riêng độc lập tuyến tính $p_1, \dots, p_n$ ứng với các trị riêng $\lambda_1, \dots, \lambda_n$. Lập ma trận $P = [p_1 \ \dots \ p_n]$ và $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$. Khi đó
>
> $$
> AP = [Ap_1 \ \dots \ Ap_n] = [\lambda_1 p_1 \ \dots \ \lambda_n p_n] = PD.
> $$
>
> Do các cột của $P$ độc lập tuyến tính nên $P$ khả nghịch; nhân hai vế bên trái với $P^{-1}$ cho $P^{-1} A P = D$.

> [!def] Ma trận đối xứng và ma trận bán xác định dương
> Ma trận vuông $S \in \mathbb{R}^{n \times n}$ được gọi là ma trận đối xứng nếu $S^T = S$. Ma trận đối xứng $S \in \mathbb{R}^{n \times n}$ được gọi là ma trận bán xác định dương nếu $x^T S x \ge 0$ với mọi $x \in \mathbb{R}^n$.

> [!thm] Khai triển phổ của ma trận đối xứng thực
> Mọi ma trận đối xứng thực $S \in \mathbb{R}^{n \times n}$ đều có toàn bộ trị riêng là số thực và tồn tại một ma trận trực giao $V \in \mathbb{R}^{n \times n}$ cùng ma trận đường chéo $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ sao cho
>
> $$
> S = V \Lambda V^T = \sum_{i=1}^n \lambda_i v_i v_i^T,
> $$
>
> trong đó các cột $v_1, \dots, v_n$ của $V$ là các vector riêng trực chuẩn của $S$. Hơn nữa, nếu $S$ bán xác định dương thì $\lambda_i \ge 0$ với mọi $i = 1, \dots, n$.

> [!prf]
> Trước hết, chứng minh mọi trị riêng của $S$ đều là số thực. Giả sử $\lambda \in \mathbb{C}$ là trị riêng của $S$ ứng với vector riêng $z \in \mathbb{C}^n \setminus \{0\}$, tức $Sz = \lambda z$. Ký hiệu $\bar{z}$ là vector liên hợp phức từng tọa độ của $z$. Vì $S$ có các phần tử thực nên $\overline{Sz} = S\bar{z} = \bar{\lambda}\bar{z}$. Xét đại lượng phức $\bar{z}^T S z$:
>
> $$
> \lambda (\bar{z}^T z) = \bar{z}^T (Sz) = (S^T \bar{z})^T z = (S\bar{z})^T z = \bar{\lambda} (\bar{z}^T z).
> $$
>
> Vì $z \ne 0$ nên $\bar{z}^T z = \sum_{i=1}^n |z_i|^2 > 0$, kéo theo $\lambda = \bar{\lambda} \in \mathbb{R}$. Giải hệ thuần nhất $(S - \lambda I_n)v = 0$ trên trường số thực và chuẩn hóa cho phép chọn được vector riêng thực $v \in \mathbb{R}^n$ thỏa mãn $\|v\|_2 = 1$.
>
> Tiếp theo, chứng minh sự tồn tại của $V$ bằng quy nạp theo cấp $n$. Với $n = 1$, khẳng định đúng với $V = [1]$. Giả sử mệnh đề đúng đến cấp $n - 1$. Chọn một vector riêng đơn vị $v_1 \in \mathbb{R}^n$ của $S$ ứng với trị riêng $\lambda_1 \in \mathbb{R}$. Bổ sung $v_1$ thành một cơ sở trực chuẩn $\{v_1, w_2, \dots, w_n\}$ của $\mathbb{R}^n$ bằng quá trình trực giao hóa Gram–Schmidt. Đặt $W_1 = [w_2 \ \dots \ w_n] \in \mathbb{R}^{n \times (n-1)}$ và $Q = [v_1 \ W_1] \in \mathbb{R}^{n \times n}$. Ma trận $Q$ là ma trận trực giao và
>
> $$
> Q^T S Q = \begin{pmatrix} v_1^T \\ W_1^T \end{pmatrix} S \begin{pmatrix} v_1 & W_1 \end{pmatrix} = \begin{pmatrix} v_1^T S v_1 & v_1^T S W_1 \\ W_1^T S v_1 & W_1^T S W_1 \end{pmatrix}.
> $$
>
> Ta có $v_1^T S v_1 = \lambda_1 v_1^T v_1 = \lambda_1$, và $W_1^T S v_1 = \lambda_1 W_1^T v_1 = 0$. Do $Q^T S Q$ đối xứng nên $v_1^T S W_1 = (W_1^T S v_1)^T = 0$. Đặt $S_1 = W_1^T S W_1 \in \mathbb{R}^{(n-1) \times (n-1)}$, khi đó $S_1^T = S_1$. Theo giả thiết quy nạp, tồn tại ma trận trực giao $U_1 \in \mathbb{R}^{(n-1) \times (n-1)}$ và ma trận đường chéo $\Lambda_1 = \operatorname{diag}(\lambda_2, \dots, \lambda_n)$ sao cho $U_1^T S_1 U_1 = \Lambda_1$. Xét ma trận khối
>
> $$
> V = Q \begin{pmatrix} 1 & 0 \\ 0 & U_1 \end{pmatrix}.
> $$
>
> Do là tích của hai ma trận trực giao nên $V$ trực giao, đồng thời
>
> $$
> V^T S V = \begin{pmatrix} 1 & 0 \\ 0 & U_1^T \end{pmatrix} \begin{pmatrix} \lambda_1 & 0 \\ 0 & S_1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & U_1 \end{pmatrix} = \begin{pmatrix} \lambda_1 & 0 \\ 0 & \Lambda_1 \end{pmatrix} = \Lambda.
> $$
>
> Nhân hai vế bên trái với $V$ và bên phải với $V^T$ cho $S = V \Lambda V^T = \sum_{i=1}^n \lambda_i v_i v_i^T$. Cuối cùng, nếu $S$ bán xác định dương thì với mọi $i = 1, \dots, n$, ta có $0 \le v_i^T S v_i = \lambda_i v_i^T v_i = \lambda_i$.

> [!obs] Tác động hình học của biến đổi tuyến tính đối xứng
> Đối với một vector $x \in \mathbb{R}^n$ có hướng bất kỳ, ảnh $Sx$ chịu đồng thời cả sự biến đổi về hướng lẫn độ dài. Trái lại, dọc theo các trục xác định bởi các vector riêng $v_i$, đẳng thức $Sv_i = \lambda_i v_i$ cho thấy tác động của $S$ chỉ là phép co giãn thuần túy theo phương $v_i$ với tỉ số $\lambda_i$ mà không gây ra phép quay trục.

> [!thm] Dạng chính tắc khối trực giao của ma trận trực giao
> Cho ma trận trực giao $Q \in \mathbb{R}^{n \times n}$. Tồn tại một cơ sở trực chuẩn của $\mathbb{R}^n$ sao cho trong cơ sở đó, ma trận của phép biến đổi trực giao tương ứng có dạng đường chéo khối gồm các khối cấp $1$ bằng $+1$ hoặc $-1$, và các khối quay phẳng cấp $2$ dạng
>
> $$
> R(\varphi) = \begin{pmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{pmatrix}, \qquad \varphi \in (0, \pi) \cup (\pi, 2\pi).
> $$

> [!prf]
> Chứng minh bằng quy nạp theo số chiều $n$. Với $n = 1$, $Q = [q]$ thỏa mãn $q^2 = 1$ nên $q = \pm 1$. Với $n = 2$, viết $Q = [q_1 \ q_2]$ với $\|q_1\|_2 = \|q_2\|_2 = 1$ và $q_1^T q_2 = 0$. Đặt $q_1 = (\cos\varphi, \sin\varphi)^T$. Khi đó $q_2$ là vector đơn vị vuông góc với $q_1$ nên $q_2 = (-\sin\varphi, \cos\varphi)^T$ (tương ứng $\det(Q) = 1$, cho khối quay $R(\varphi)$) hoặc $q_2 = (\sin\varphi, -\cos\varphi)^T$ (tương ứng $\det(Q) = -1$, ma trận đối xứng thực có hai trị riêng là $+1$ và $-1$, theo **Khai triển phổ của ma trận đối xứng thực** chéo hóa trực giao được về $\operatorname{diag}(1, -1)$).
>
> Giả sử mệnh đề đúng với mọi không gian con bất biến có chiều nhỏ hơn $n$ ($n \ge 3$). Xét đa thức đặc trưng $p_Q(\lambda) = \det(\lambda I_n - Q)$ với hệ số thực:
> - Trường hợp 1: $Q$ có trị riêng thực $\lambda_1 \in \mathbb{R}$ ứng với vector riêng đơn vị $v_1 \in \mathbb{R}^n$. Áp dụng **Bảo toàn tích vô hướng và chuẩn Euclid qua phép biến đổi trực giao** cho $\|Qv_1\|_2 = \|v_1\|_2$ suy ra $|\lambda_1| = 1$, nên $\lambda_1 \in \{1, -1\}$. Xét phần bù trực giao $W = \{w \in \mathbb{R}^n : v_1^T w = 0\}$ có chiều $n - 1$. Với mọi $w \in W$, ta có $v_1^T (Qw) = (Q^T v_1)^T w = (Q^{-1} v_1)^T w = \lambda_1^{-1} v_1^T w = 0$, nên $W$ bất biến dưới $Q$ và thu hẹp của $Q$ lên $W$ là một phép biến đổi trực giao. Áp dụng giả thiết quy nạp cho $W$ thu được cơ sở trực chuẩn cần tìm.
> - Trường hợp 2: $Q$ không có trị riêng thực. Theo định lý cơ bản của đại số, tồn tại nghiệm phức $\lambda = \alpha + i\beta \in \mathbb{C} \setminus \mathbb{R}$ ($\beta \ne 0$) của $p_Q(\lambda) = 0$ ứng với vector riêng phức $z = u + iv$ ($u, v \in \mathbb{R}^n$). So sánh phần thực và phần ảo của $Q(u + iv) = (\alpha + i\beta)(u + iv)$ cho
>
> $$
> Qu = \alpha u - \beta v, \qquad Qv = \beta u + \alpha v.
> $$
>
> Do $\beta \ne 0$, hai vector $u, v$ độc lập tuyến tính (nếu $u = c v$ thì $Qv = (\beta c + \alpha)v$, mâu thuẫn với việc $Q$ không có trị riêng thực). Do đó $W_0 = \operatorname{span}(u, v)$ là không gian con $2$ chiều bất biến dưới $Q$. Chọn một cơ sở trực chuẩn $\{e_1, e_2\}$ của $W_0$; thu hẹp của $Q$ lên $W_0$ có ma trận trực giao cấp $2$ không có trị riêng thực nên phải có dạng khối quay $R(\varphi)$. Phần bù trực giao $W_0^\perp$ có chiều $n - 2$ cũng bất biến dưới $Q$ (vì với mọi $w \in W_0^\perp$ và $y \in W_0$, $y^T (Qw) = (Q^{-1}y)^T w = 0$ do $Q^{-1}(W_0) = W_0$). Áp dụng giả thiết quy nạp cho $W_0^\perp$ hoàn tất chứng minh.

# Phân tích giá trị kỳ dị (SVD)

> [!def] Phân tích giá trị kỳ dị (SVD)
> Cho ma trận chữ nhật $A \in \mathbb{R}^{m \times n}$ có hạng $r = \operatorname{rank}(A)$. Một phân tích giá trị kỳ dị (Singular Value Decomposition - SVD) của $A$ là biểu diễn dạng
>
> $$
> A = U \Sigma V^T,
> $$
>
> trong đó $U = [u_1 \ \dots \ u_m] \in \mathbb{R}^{m \times m}$ và $V = [v_1 \ \dots \ v_n] \in \mathbb{R}^{n \times n}$ là các ma trận trực giao, còn $\Sigma \in \mathbb{R}^{m \times n}$ là ma trận thỏa mãn $\Sigma_{ij} = 0$ với mọi $i \ne j$ và các phần tử đường chéo chính sắp xếp không âm giảm dần:
>
> $$
> \sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0 = \sigma_{r+1} = \dots = \sigma_{\min(m, n)}, \qquad \sigma_i = \Sigma_{ii}.
> $$
>
> Các số thực $\sigma_i$ được gọi là các giá trị kỳ dị (singular values) của $A$; các cột $u_1, \dots, u_m$ của $U$ được gọi là các vector kỳ dị trái (left-singular vectors); và các cột $v_1, \dots, v_n$ của $V$ được gọi là các vector kỳ dị phải (right-singular vectors).

> [!thm] Sự tồn tại của phân tích giá trị kỳ dị
> Mọi ma trận chữ nhật $A \in \mathbb{R}^{m \times n}$ đều tồn tại ít nhất một phân tích giá trị kỳ dị $A = U \Sigma V^T$.

> [!prf]
> Xét ma trận $A^T A \in \mathbb{R}^{n \times n}$. Ta có $(A^T A)^T = A^T A$ và với mọi $x \in \mathbb{R}^n$, $x^T (A^T A) x = (Ax)^T (Ax) = \|Ax\|_2^2 \ge 0$, nên $A^T A$ là ma trận đối xứng bán xác định dương. Hơn nữa, $Ax = 0 \Leftrightarrow \|Ax\|_2^2 = x^T A^T A x = 0 \Leftrightarrow A^T A x = 0$ (vì $A^T A$ bán xác định dương), suy ra $\ker(A^T A) = \ker(A)$ và theo định lý hạng – số khuyết, $\operatorname{rank}(A^T A) = \operatorname{rank}(A) = r$.
>
> Áp dụng **Khai triển phổ của ma trận đối xứng thực** cho $A^T A$, tồn tại ma trận trực giao $V = [v_1 \ \dots \ v_n] \in \mathbb{R}^{n \times n}$ và các trị riêng thực không âm sắp xếp giảm dần $\lambda_1 \ge \dots \ge \lambda_r > 0 = \lambda_{r+1} = \dots = \lambda_n$ sao cho $A^T A v_i = \lambda_i v_i$ với mọi $i = 1, \dots, n$. Đặt $\sigma_i = \sqrt{\lambda_i} > 0$ với $i = 1, \dots, r$ và $\sigma_i = 0$ với $i > r$.
>
> Với $i > r$, ta có $\|Av_i\|_2^2 = v_i^T A^T A v_i = \lambda_i v_i^T v_i = 0$, kéo theo $Av_i = 0$. Với $i = 1, \dots, r$, định nghĩa các vector trong $\mathbb{R}^m$:
>
> $$
> u_i = \frac{1}{\sigma_i} A v_i.
> $$
>
> Kiểm tra tính trực chuẩn của hệ $\{u_1, \dots, u_r\}$: với mọi $1 \le i, j \le r$,
>
> $$
> u_i^T u_j = \frac{1}{\sigma_i \sigma_j} (A v_i)^T (A v_j) = \frac{1}{\sigma_i \sigma_j} v_i^T (A^T A v_j) = \frac{\lambda_j}{\sigma_i \sigma_j} v_i^T v_j = \frac{\sigma_j^2}{\sigma_i \sigma_j} \delta_{ij} = \delta_{ij}.
> $$
>
> Do đó $\{u_1, \dots, u_r\}$ là một hệ trực chuẩn trong $\mathbb{R}^m$. Bổ sung $m - r$ vector $u_{r+1}, \dots, u_m \in \mathbb{R}^m$ bằng quy trình Gram–Schmidt sao cho $U = [u_1 \ \dots \ u_m] \in \mathbb{R}^{m \times m}$ là ma trận trực giao. Lập ma trận $\Sigma \in \mathbb{R}^{m \times n}$ có phần tử $(i, i)$ bằng $\sigma_i$ với $1 \le i \le \min(m, n)$ và bằng $0$ tại mọi vị trí khác. Khi đó với mọi $i = 1, \dots, n$, cột thứ $i$ của tích $AV$ thỏa mãn
>
> $$
> (AV)_i = A v_i = \begin{cases} \sigma_i u_i, & 1 \le i \le r, \\ 0, & r < i \le n \end{cases} = (U \Sigma)_i.
> $$
>
> Suy ra $AV = U\Sigma$. Nhân hai vế bên phải với $V^T$ và sử dụng $V V^T = I_n$ ta thu được $A = U \Sigma V^T$.

> [!prp] Liên hệ phổ giữa ma trận và ma trận Gram
> Cho $A = U \Sigma V^T$ là một phân tích giá trị kỳ dị của $A \in \mathbb{R}^{m \times n}$. Khi đó:
> 1. $A A^T = U (\Sigma \Sigma^T) U^T$, tức là các cột của $U$ là các vector riêng trực chuẩn của $A A^T$ ứng với các trị riêng $\sigma_1^2, \dots, \sigma_m^2$ (với quy ước $\sigma_i = 0$ nếu $i > \min(m, n)$).
> 2. $A^T A = V (\Sigma^T \Sigma) V^T$, tức là các cột của $V$ là các vector riêng trực chuẩn của $A^T A$ ứng với các trị riêng $\sigma_1^2, \dots, \sigma_n^2$ (với quy ước $\sigma_j = 0$ nếu $j > \min(m, n)$).

> [!prf]
> Thực hiện phép nhân trực tiếp từ khai triển $A = U \Sigma V^T$ kết hợp với điều kiện trực giao $V^T V = I_n$ và $U^T U = I_m$:
>
> $$
> A A^T = (U \Sigma V^T)(U \Sigma V^T)^T = U \Sigma (V^T V) \Sigma^T U^T = U (\Sigma \Sigma^T) U^T,
> $$
>
> $$
> A^T A = (U \Sigma V^T)^T (U \Sigma V^T) = V \Sigma^T (U^T U) \Sigma V^T = V (\Sigma^T \Sigma) V^T.
> $$
>
> Vì $\Sigma \Sigma^T \in \mathbb{R}^{m \times m}$ và $\Sigma^T \Sigma \in \mathbb{R}^{n \times n}$ là các ma trận đường chéo có các phần tử đường chéo bằng bình phương các giá trị kỳ dị tương ứng, nên $U$ và $V$ lần lượt là các ma trận chéo hóa trực giao của $A A^T$ và $A^T A$.

> [!def] SVD thu gọn (Compact SVD)
> Cho ma trận $A \in \mathbb{R}^{m \times n}$ có hạng $r = \operatorname{rank}(A) \ge 1$ và phân tích $A = U \Sigma V^T$. Gọi $U_r = [u_1 \ \dots \ u_r] \in \mathbb{R}^{m \times r}$, $V_r = [v_1 \ \dots \ v_r] \in \mathbb{R}^{n \times r}$ và $\Sigma_r = \operatorname{diag}(\sigma_1, \dots, \sigma_r) \in \mathbb{R}^{r \times r}$. Biểu diễn
>
> $$
> A = U_r \Sigma_r V_r^T
> $$
>
> được gọi là phân tích giá trị kỳ dị thu gọn (Compact SVD) của $A$.

> [!prp] Khai triển tổng các ma trận hạng một
> Cho ma trận $A \in \mathbb{R}^{m \times n}$ có hạng $r \ge 1$ và phân tích thu gọn $A = U_r \Sigma_r V_r^T$. Khi đó $A$ phân tích thành tổ hợp tuyến tính của $r$ ma trận hạng một:
>
> $$
> A = \sum_{i=1}^r \sigma_i u_i v_i^T = \sum_{i=1}^r \sigma_i A_i,
> $$
>
> trong đó mỗi ma trận $A_i = u_i v_i^T \in \mathbb{R}^{m \times n}$ ($1 \le i \le r$) có $\operatorname{rank}(A_i) = 1$ và chuẩn Frobenius $\|A_i\|_F = 1$.

> [!prf]
> Khai triển tích ma trận khối $U_r \Sigma_r V_r^T$ theo từng cột của $U_r$ và từng hàng của $V_r^T$:
>
> $$
> A = U_r \Sigma_r V_r^T = \sum_{i=1}^r \sigma_i u_i v_i^T = \sum_{i=1}^r \sigma_i A_i.
> $$
>
> Với mỗi $i \in \{1, \dots, r\}$, vì $\|u_i\|_2 = \|v_i\|_2 = 1$ nên $u_i \ne 0$ và $v_i \ne 0$. Mọi cột của $A_i = u_i v_i^T$ đều là bội vô hướng của vector khác không $u_i$, suy ra $\dim \mathcal{C}(A_i) = 1$, tức là $\operatorname{rank}(A_i) = 1$. Áp dụng **Các tính chất cơ bản của vết ma trận và chuẩn Frobenius**, ta tính được
>
> $$
> \|A_i\|_F^2 = \operatorname{tr}\big((u_i v_i^T)^T (u_i v_i^T)\big) = \operatorname{tr}(v_i (u_i^T u_i) v_i^T) = \operatorname{tr}(v_i v_i^T) = v_i^T v_i = 1.
> $$

> [!def] SVD cắt cụt (Truncated SVD)
> Cho ma trận $A \in \mathbb{R}^{m \times n}$ có hạng $r$ và một số nguyên $k$ thỏa mãn $1 \le k < r$. Xấp xỉ hạng $k$ (Truncated SVD) của $A$ được xác định bằng cách giữ lại $k$ giá trị kỳ dị lớn nhất:
>
> $$
> A_k = U_k \Sigma_k V_k^T = \sum_{i=1}^k \sigma_i u_i v_i^T,
> $$
>
> trong đó $U_k = [u_1 \ \dots \ u_k] \in \mathbb{R}^{m \times k}$, $V_k = [v_1 \ \dots \ v_k] \in \mathbb{R}^{n \times k}$, và $\Sigma_k = \operatorname{diag}(\sigma_1, \dots, \sigma_k) \in \mathbb{R}^{k \times k}$.

> [!thm] Sai số xấp xỉ của SVD cắt cụt theo chuẩn Frobenius
> Cho ma trận $A \in \mathbb{R}^{m \times n}$ có hạng $r$ và các giá trị kỳ dị $\sigma_1 \ge \dots \ge \sigma_r > 0$. Với mọi số nguyên $1 \le k < r$, sai số xấp xỉ của $A_k = \sum_{i=1}^k \sigma_i u_i v_i^T$ đo theo chuẩn Frobenius thỏa mãn
>
> $$
> \|A - A_k\|_F^2 = \sum_{i=k+1}^r \sigma_i^2.
> $$

> [!prf]
> Từ **Khai triển tổng các ma trận hạng một**, phần dư của phép xấp xỉ hạng $k$ là $A - A_k = \sum_{i=k+1}^r \sigma_i u_i v_i^T$. Áp dụng **Các tính chất cơ bản của vết ma trận và chuẩn Frobenius**, tính tuyến tính của vết, và điều kiện trực chuẩn $v_i^T v_j = \delta_{ij}$:
>
> $$
> \begin{aligned}
> \|A - A_k\|_F^2 &= \operatorname{tr}\big((A - A_k)(A - A_k)^T\big) \\
> &= \operatorname{tr}\left( \left(\sum_{i=k+1}^r \sigma_i u_i v_i^T\right) \left(\sum_{j=k+1}^r \sigma_j v_j u_j^T\right) \right) \\
> &= \sum_{i=k+1}^r \sum_{j=k+1}^r \sigma_i \sigma_j \operatorname{tr}(u_i (v_i^T v_j) u_j^T) \\
> &= \sum_{i=k+1}^r \sigma_i^2 \operatorname{tr}(u_i u_i^T).
> \end{aligned}
> $$
>
> Sử dụng tính giao hoán của vết $\operatorname{tr}(u_i u_i^T) = \operatorname{tr}(u_i^T u_i) = u_i^T u_i = 1$, ta thu được
>
> $$
> \|A - A_k\|_F^2 = \sum_{i=k+1}^r \sigma_i^2.
> $$

> [!rem] Tiêu chuẩn chọn bậc xấp xỉ theo tỉ lệ năng lượng kỳ dị
> Áp dụng công thức trên với $k = 0$ (quy ước $A_0 = 0$) cho $\|A\|_F^2 = \sum_{j=1}^r \sigma_j^2$. Do đó, tỉ lệ năng lượng (bình phương chuẩn Frobenius) được bảo toàn bởi xấp xỉ hạng $k$ là $\frac{\|A_k\|_F^2}{\|A\|_F^2} = \frac{\sum_{i=1}^k \sigma_i^2}{\sum_{j=1}^r \sigma_j^2}$. Để bảo toàn tối thiểu ngưỡng tỉ lệ $\tau \in (0, 1)$ (ví dụ $\tau = 0.90$), ta chọn số nguyên $k$ nhỏ nhất thỏa mãn $\sum_{i=1}^k \sigma_i^2 \ge \tau \sum_{j=1}^r \sigma_j^2$.

> [!prp] Độ phức tạp lưu trữ của xấp xỉ hạng thấp
> Để lưu trữ xấp xỉ Truncated SVD bậc $k$ của ma trận $A \in \mathbb{R}^{m \times n}$, tổng số phần tử vô hướng cần lưu là $k(m + n + 1)$. Nếu mỗi phần tử của ma trận gốc $A$ chiếm $b_0$ byte và mỗi phần tử của các thừa số phân rã chiếm $b_1$ byte, tỉ số dung lượng lưu trữ giữa biểu diễn xấp xỉ và ma trận gốc là
>
> $$
> \rho = \frac{b_1 k (m + n + 1)}{b_0 m n}.
> $$

> [!prf]
> Biểu diễn $A_k = U_k \Sigma_k V_k^T$ được xác định hoàn toàn bởi ba thành phần: ma trận $U_k \in \mathbb{R}^{m \times k}$ gồm $mk$ phần tử, $k$ phần tử đường chéo chính của ma trận đường chéo $\Sigma_k \in \mathbb{R}^{k \times k}$, và ma trận $V_k \in \mathbb{R}^{n \times k}$ gồm $nk$ phần tử. Cộng số phần tử của ba thành phần này cho
>
> $$
> mk + k + nk = k(m + n + 1).
> $$
>
> Nhân với kích thước $b_1$ byte cho mỗi phần tử phân rã và chia cho tổng dung lượng $b_0 mn$ byte của $mn$ phần tử trong ma trận gốc $A$ thu được tỉ số $\rho = \frac{b_1 k(m + n + 1)}{b_0 mn}$ (trong bài toán nén ảnh xám $8$-bit sang số thực dấu phẩy động $32$-bit, $b_0 = 1$ và $b_1 = 4$, cho $\rho = \frac{4k(m+n+1)}{mn}$).

# Các bài toán cực trị của dạng toàn phương và chuẩn toán tử

> [!prp] Cực trị của dạng toàn phương đối xứng trên mặt cầu đơn vị
> Cho ma trận đối xứng thực $\Sigma \in \mathbb{R}^{n \times n}$ có các trị riêng sắp xếp giảm dần $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$ ứng với cơ sở trực chuẩn các vector riêng $v_1, v_2, \dots, v_n$. Khi đó trên mặt cầu đơn vị $\{a \in \mathbb{R}^n : \|a\|_2 = 1\}$:
>
> $$
> \max_{a \in \mathbb{R}^n : \|a\|_2 = 1} a^T \Sigma a = \lambda_1 \quad (\text{đạt được tại } a = \pm v_1),
> $$
>
> $$
> \min_{a \in \mathbb{R}^n : \|a\|_2 = 1} a^T \Sigma a = \lambda_n \quad (\text{đạt được tại } a = \pm v_n).
> $$

> [!prf]
> Theo **Khai triển phổ của ma trận đối xứng thực**, viết $\Sigma = V \Lambda V^T$ với $V = [v_1 \ \dots \ v_n]$ trực giao và $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$. Với mọi $a \in \mathbb{R}^n$ thỏa mãn $a^T a = 1$, đặt $b = V^T a = (b_1, \dots, b_n)^T \in \mathbb{R}^n$. Do $V$ trực giao nên
>
> $$
> \sum_{i=1}^n b_i^2 = b^T b = a^T V V^T a = a^T a = 1.
> $$
>
> Dạng toàn phương biến đổi thành tổ hợp lồi của các trị riêng:
>
> $$
> a^T \Sigma a = a^T V \Lambda V^T a = b^T \Lambda b = \sum_{i=1}^n \lambda_i b_i^2.
> $$
>
> Vì $\lambda_n \le \lambda_i \le \lambda_1$ và $b_i^2 \ge 0$ với mọi $i = 1, \dots, n$, ta có bất đẳng thức hai phía
>
> $$
> \lambda_n = \lambda_n \sum_{i=1}^n b_i^2 \le \sum_{i=1}^n \lambda_i b_i^2 \le \lambda_1 \sum_{i=1}^n b_i^2 = \lambda_1.
> $$
>
> Dấu bằng bên phải xảy ra khi $b = (\pm 1, 0, \dots, 0)^T$, tương ứng $a = Vb = \pm v_1$. Dấu bằng bên trái xảy ra khi $b = (0, \dots, 0, \pm 1)^T$, tương ứng $a = Vb = \pm v_n$.

> [!def] Chuẩn phổ của ma trận
> Chuẩn toán tử cảm sinh bởi chuẩn Euclid của ma trận $A \in \mathbb{R}^{m \times n}$, gọi là chuẩn phổ và ký hiệu $\|A\|_2$, được định nghĩa bởi
>
> $$
> \|A\|_2 = \max_{x \in \mathbb{R}^n : \|x\|_2 = 1} \|Ax\|_2 = \max_{x \in \mathbb{R}^n \setminus \{0\}} \frac{\|Ax\|_2}{\|x\|_2}.
> $$

> [!prp] Biểu diễn chuẩn phổ qua giá trị kỳ dị lớn nhất
> Cho ma trận bất kỳ $A \in \mathbb{R}^{m \times n}$ có giá trị kỳ dị lớn nhất là $\sigma_1$. Khi đó $\|A\|_2 = \sigma_1$, và giá trị cực đại đạt được tại $x = \pm v_1$ với $v_1$ là vector kỳ dị phải thứ nhất của $A$.

> [!prf]
> Với mọi $x \in \mathbb{R}^n$ thỏa mãn $\|x\|_2 = 1$, bình phương chuẩn Euclid của $Ax$ là
>
> $$
> \|Ax\|_2^2 = (Ax)^T (Ax) = x^T (A^T A) x.
> $$
>
> Theo **Liên hệ phổ giữa ma trận và ma trận Gram**, ma trận đối xứng $A^T A$ có trị riêng lớn nhất bằng $\sigma_1^2$ ứng với vector riêng đơn vị $v_1$. Áp dụng **Cực trị của dạng toàn phương đối xứng trên mặt cầu đơn vị** cho $\Sigma = A^T A$, ta thu được
>
> $$
> \max_{\|x\|_2 = 1} \|Ax\|_2^2 = \max_{\|x\|_2 = 1} x^T (A^T A) x = \sigma_1^2.
> $$
>
> Lấy căn bậc hai không âm hai vế cho $\max_{\|x\|_2 = 1} \|Ax\|_2 = \sigma_1$, và dấu bằng đạt được tại $x = \pm v_1$.

> [!prp] Cực trị của dạng song tuyến tính trên mặt cầu đơn vị
> Cho ma trận bất kỳ $A \in \mathbb{R}^{m \times n}$ có giá trị kỳ dị lớn nhất là $\sigma_1$. Khi đó
>
> $$
> \max_{a \in \mathbb{R}^m, b \in \mathbb{R}^n : \|a\|_2 = \|b\|_2 = 1} a^T A b = \sigma_1,
> $$
>
> và giá trị cực đại đạt được tại $a = u_1, b = v_1$ (hoặc $a = -u_1, b = -v_1$).

> [!prf]
> Với mọi cặp vector đơn vị $a \in \mathbb{R}^m$ ($\|a\|_2 = 1$) và $b \in \mathbb{R}^n$ ($\|b\|_2 = 1$), áp dụng bất đẳng thức Cauchy–Schwarz trong $\mathbb{R}^m$ kết hợp với **Biểu diễn chuẩn phổ qua giá trị kỳ dị lớn nhất**:
>
> $$
> a^T A b = \langle a, Ab \rangle \le \|a\|_2 \|Ab\|_2 = 1 \cdot \|Ab\|_2 \le \|A\|_2 \|b\|_2 = \sigma_1.
> $$
>
> Mặt khác, chọn $a = u_1$ và $b = v_1$, từ đẳng thức $Av_1 = \sigma_1 u_1$ và điều kiện $\|u_1\|_2 = 1$, ta tính được
>
> $$
> u_1^T A v_1 = u_1^T (\sigma_1 u_1) = \sigma_1 \|u_1\|_2^2 = \sigma_1.
> $$
>
> Do đó $\max_{\|a\|_2 = \|b\|_2 = 1} a^T A b = \sigma_1$.

# Phân tích thành phần chính (PCA)

Trong bài toán biểu diễn dữ liệu nhiều chiều, xét tập mẫu gồm $n$ quan sát trong không gian đặc trưng $p$ chiều $\mathbb{R}^p$. Khi số chiều $p$ lớn, không gian mẫu bị phân mảnh theo cấp số mũ (nếu chia mỗi trục tọa độ thành $M$ khoảng thì không gian $\mathbb{R}^p$ chia thành $M^p$ siêu hình hộp, khiến mật độ điểm mẫu trở nên thưa thớt), chi phí lưu trữ và phân rã ma trận hiệp phương sai cỡ $p \times p$ tăng theo bậc $O(p^2)$ đến $O(p^3)$, đồng thời các đặc trưng thường có tương quan tuyến tính mạnh gây dư thừa thông tin. Khác với chọn lọc đặc trưng (feature selection) chỉ giữ lại một tập con các biến gốc, trích xuất đặc trưng (feature extraction) xây dựng các biến mới dưới dạng tổ hợp tuyến tính của toàn bộ các biến ban đầu.

> [!def] Ma trận dữ liệu, ma trận quy tâm và ma trận hiệp phương sai mẫu
> Cho $n$ vector quan sát $x_1, x_2, \dots, x_n \in \mathbb{R}^p$. Ma trận dữ liệu $X \in \mathbb{R}^{n \times p}$ là ma trận có hàng thứ $i$ bằng $x_i^T$:
>
> $$
> X = \begin{pmatrix} x_1^T \\ x_2^T \\ \vdots \\ x_n^T \end{pmatrix} \in \mathbb{R}^{n \times p}.
> $$
>
> Vector trung bình mẫu $\bar{x} \in \mathbb{R}^p$ được xác định bởi $\bar{x} = \frac{1}{n} \sum_{i=1}^n x_i = \frac{1}{n} X^T \mathbf{1}_n$, với $\mathbf{1}_n = (1, \dots, 1)^T \in \mathbb{R}^n$. Ma trận quy tâm (centering matrix) cấp $n$ là
>
> $$
> H = I_n - \frac{1}{n} \mathbf{1}_n \mathbf{1}_n^T \in \mathbb{R}^{n \times n}.
> $$
>
> Ma trận dữ liệu quy tâm theo cột là $\tilde{X} = H X \in \mathbb{R}^{n \times p}$ (có hàng thứ $i$ là $\tilde{x}_i^T = (x_i - \bar{x})^T$). Ma trận hiệp phương sai mẫu của $X$ được định nghĩa bởi
>
> $$
> S = \frac{1}{n} \sum_{i=1}^n (x_i - \bar{x})(x_i - \bar{x})^T = \frac{1}{n} \tilde{X}^T \tilde{X} = \frac{1}{n} X^T H X \in \mathbb{R}^{p \times p}.
> $$

> [!prp] Tính chất đại số của ma trận quy tâm và ma trận hiệp phương sai mẫu
> Cho ma trận quy tâm $H \in \mathbb{R}^{n \times n}$ và ma trận hiệp phương sai mẫu $S \in \mathbb{R}^{p \times p}$. Khi đó:
> 1. $H$ là ma trận đối xứng và lũy đẳng: $H^T = H$ và $H^2 = H$.
> 2. Trung bình mỗi cột của $\tilde{X} = HX$ bằng $0$, tức là $\tilde{X}^T \mathbf{1}_n = 0_p$.
> 3. $S$ là ma trận đối xứng bán xác định dương.

> [!prf]
> 1. Sử dụng tính đối xứng $(\mathbf{1}_n \mathbf{1}_n^T)^T = \mathbf{1}_n \mathbf{1}_n^T$ và tích vô hướng $\mathbf{1}_n^T \mathbf{1}_n = n$, ta có $H^T = I_n^T - \frac{1}{n}(\mathbf{1}_n \mathbf{1}_n^T)^T = H$ và
>
> $$
> H^2 = \left(I_n - \frac{1}{n}\mathbf{1}_n \mathbf{1}_n^T\right)\left(I_n - \frac{1}{n}\mathbf{1}_n \mathbf{1}_n^T\right) = I_n - \frac{2}{n}\mathbf{1}_n \mathbf{1}_n^T + \frac{1}{n^2}\mathbf{1}_n (\mathbf{1}_n^T \mathbf{1}_n)\mathbf{1}_n^T = I_n - \frac{1}{n}\mathbf{1}_n \mathbf{1}_n^T = H.
> $$
>
> 2. Ta có $H \mathbf{1}_n = \mathbf{1}_n - \frac{1}{n} \mathbf{1}_n (\mathbf{1}_n^T \mathbf{1}_n) = \mathbf{1}_n - \mathbf{1}_n = 0_n$. Do đó $\tilde{X}^T \mathbf{1}_n = X^T H^T \mathbf{1}_n = X^T H \mathbf{1}_n = 0_p$.
>
> 3. Vì $S = \frac{1}{n}\tilde{X}^T \tilde{X}$, ta có $S^T = \frac{1}{n}(\tilde{X}^T \tilde{X})^T = S$, và với mọi $u \in \mathbb{R}^p$, $u^T S u = \frac{1}{n}\|\tilde{X}u\|_2^2 \ge 0$, nên $S$ đối xứng bán xác định dương.

> [!obs] Động lực chéo hóa ma trận hiệp phương sai
> Đối với hai biến dữ liệu $X_j$ và $X_l$, phương sai mẫu của tổng hai biến thỏa mãn
>
> $$
> \operatorname{Var}(X_j + X_l) = \operatorname{Var}(X_j) + \operatorname{Var}(X_l) + 2\operatorname{Cov}(X_j, X_l).
> $$
>
> Khi $\operatorname{Cov}(X_j, X_l) \ne 0$, hai trục tọa độ chia sẻ thông tin chồng lấn. Khi chuyển sang hệ cơ sở trực chuẩn mới sao cho ma trận hiệp phương sai của tọa độ mới có dạng đường chéo ($\operatorname{Cov}(Y_j, Y_l) = 0$ với mọi $j \ne l$), các thành phần mới đôi một không tương quan mẫu và tách bạch hoàn toàn lượng thông tin biến thiên.

Với một vector đơn vị $u \in \mathbb{R}^p$ ($\|u\|_2 = 1$), tọa độ hình chiếu của quan sát quy tâm $\tilde{x}_i$ lên phương $u$ là $y_i = u^T \tilde{x}_i$ ($i = 1, \dots, n$). Theo **Tính chất đại số của ma trận quy tâm và ma trận hiệp phương sai mẫu**, trung bình mẫu của $y$ là $\bar{y} = \frac{1}{n} u^T \tilde{X}^T \mathbf{1}_n = 0$, và phương sai mẫu của hình chiếu bằng

$$
s_y^2 = \frac{1}{n} \sum_{i=1}^n (u^T \tilde{x}_i)^2 = u^T \left(\frac{1}{n}\sum_{i=1}^n \tilde{x}_i \tilde{x}_i^T\right) u = u^T S u.
$$

> [!def] Bài toán tìm các hướng thành phần chính
> Phân tích thành phần chính (Principal Component Analysis - PCA) xác định tuần tự các vector đơn vị trực giao $v_1, v_2, \dots, v_p \in \mathbb{R}^p$, gọi là các vector hướng thành phần chính (principal component directions / loadings), trong đó với mỗi $j = 1, \dots, p$, $v_j$ là nghiệm của bài toán tối ưu có ràng buộc:
>
> $$
> \max_{u \in \mathbb{R}^p} u^T S u \quad \text{thỏa mãn} \quad u^T u = 1 \quad \text{và} \quad v_k^T u = 0 \quad (\forall 1 \le k < j),
> $$
>
> với quy ước khi $j = 1$ không có ràng buộc trực giao $v_k^T u = 0$.

> [!thm] Hướng thành phần chính cực đại hóa phương sai
> Gọi $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_p \ge 0$ là các trị riêng của ma trận hiệp phương sai mẫu $S \in \mathbb{R}^{p \times p}$ và $v_1, v_2, \dots, v_p \in \mathbb{R}^p$ là các vector riêng đơn vị trực chuẩn tương ứng. Với mỗi $j \in \{1, \dots, p\}$, giá trị cực đại của bài toán tối ưu thành phần chính thứ $j$ bằng $\lambda_j$ và đạt được tại $u = \pm v_j$.

> [!prf]
> Trước hết xét $j = 1$. Thiết lập hàm Lagrange với nhân tử $\lambda \in \mathbb{R}$:
>
> $$
> \mathcal{L}_1(u, \lambda) = u^T S u + \lambda (1 - u^T u).
> $$
>
> Lấy gradient của $\mathcal{L}_1$ theo $u$ và cho bằng vector không (sử dụng tính đối xứng $S^T = S$):
>
> $$
> \nabla_u \mathcal{L}_1 = 2Su - 2\lambda u = 0 \iff Su = \lambda u.
> $$
>
> Nhân hai vế bên trái với $u^T$ và dùng ràng buộc $u^T u = 1$ cho $u^T S u = \lambda u^T u = \lambda$. Để cực đại hóa $u^T S u$, ta chọn trị riêng lớn nhất $\lambda = \lambda_1$ và vector riêng đơn vị tương ứng $u = \pm v_1$.
>
> Tiếp theo xét $j \ge 2$ bằng quy nạp: giả sử các hướng thành phần chính từ $1$ đến $j - 1$ lần lượt là $v_1, \dots, v_{j-1}$. Thiết lập hàm Lagrange cho bước thứ $j$ với các nhân tử $\lambda, \mu_1, \dots, \mu_{j-1} \in \mathbb{R}$:
>
> $$
> \mathcal{L}_j(u, \lambda, \mu_1, \dots, \mu_{j-1}) = u^T S u + \lambda(1 - u^T u) - \sum_{k=1}^{j-1} \mu_k (v_k^T u).
> $$
>
> Lấy gradient theo $u$ và đặt bằng vector không:
>
> $$
> \nabla_u \mathcal{L}_j = 2Su - 2\lambda u - \sum_{k=1}^{j-1} \mu_k v_k = 0.
> $$
>
> Cố định một chỉ số $l \in \{1, \dots, j-1\}$ và nhân hai vế bên trái với $v_l^T$:
>
> $$
> 2 v_l^T S u - 2\lambda (v_l^T u) - \sum_{k=1}^{j-1} \mu_k (v_l^T v_k) = 0.
> $$
>
> Theo ràng buộc bài toán, $v_l^T u = 0$. Vì $v_l$ là vector riêng của ma trận đối xứng $S$ ứng với trị riêng $\lambda_l$, ta có $v_l^T S = (S v_l)^T = \lambda_l v_l^T$, suy ra $v_l^T S u = \lambda_l (v_l^T u) = 0$. Đồng thời, do hệ $\{v_1, \dots, v_{j-1}\}$ trực chuẩn nên $v_l^T v_k = \delta_{lk}$. Thay các đẳng thức này vào phương trình trên thu được
>
> $$
> -\mu_l = 0 \implies \mu_l = 0, \qquad \forall l \in \{1, \dots, j-1\}.
> $$
>
> Phương trình gradient rút gọn thành $Su = \lambda u$. Do đó $u$ phải là vector riêng đơn vị của $S$ nằm trong phần bù trực giao $\operatorname{span}(v_1, \dots, v_{j-1})^\perp = \operatorname{span}(v_j, \dots, v_p)$, và giá trị hàm mục tiêu bằng $u^T S u = \lambda$. Vì $\lambda_j \ge \lambda_{j+1} \ge \dots \ge \lambda_p$, giá trị cực đại đạt được là $\lambda_j$ tại $u = \pm v_j$.

> [!def] Ma trận điểm thành phần chính
> Đặt $V = [v_1 \ \dots \ v_p] \in \mathbb{R}^{p \times p}$ là ma trận trực giao các vector hướng thành phần chính. Với mỗi quan sát $x_i$, vector tọa độ trong hệ cơ sở mới $y_i = V^T (x_i - \bar{x}) = V^T \tilde{x}_i \in \mathbb{R}^p$ được gọi là vector điểm thành phần chính (principal component scores). Ma trận điểm thành phần chính toàn phần được xác định bởi
>
> $$
> Y = \begin{pmatrix} y_1^T \\ \vdots \\ y_n^T \end{pmatrix} = \tilde{X} V = H X V \in \mathbb{R}^{n \times p}.
> $$

> [!prp] Tính chất thống kê của các điểm thành phần chính
> Cho ma trận điểm thành phần chính $Y = \tilde{X} V \in \mathbb{R}^{n \times p}$ ứng với ma trận hiệp phương sai mẫu $S = V \Lambda V^T$, trong đó $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_p)$. Khi đó:
> 1. Vector trung bình mẫu của $Y$ bằng không: $\bar{y} = 0_p$.
> 2. Ma trận hiệp phương sai mẫu của $Y$ là ma trận đường chéo: $S_Y = \Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_p)$, tức các thành phần chính đôi một không tương quan mẫu và $\operatorname{Var}(y_j) = \lambda_j$.
> 3. Tổng phương sai mẫu được bảo toàn: $\sum_{j=1}^p \operatorname{Var}(y_j) = \sum_{j=1}^p \lambda_j = \operatorname{tr}(S) = \sum_{j=1}^p \operatorname{Var}(x_j)$.
> 4. Phương sai suy rộng (định thức ma trận hiệp phương sai) được bảo toàn: $\prod_{j=1}^p \operatorname{Var}(y_j) = \prod_{j=1}^p \lambda_j = \det(S)$.

> [!prf]
> 1. Áp dụng **Tính chất đại số của ma trận quy tâm và ma trận hiệp phương sai mẫu** ($\tilde{X}^T \mathbf{1}_n = 0_p$), trung bình mẫu của $Y$ bằng
>
> $$
> \bar{y} = \frac{1}{n} Y^T \mathbf{1}_n = \frac{1}{n} V^T \tilde{X}^T \mathbf{1}_n = V^T 0_p = 0_p.
> $$
>
> 2. Vì $\bar{y} = 0_p$, ma trận hiệp phương sai mẫu của $Y$ là $S_Y = \frac{1}{n} Y^T Y = \frac{1}{n} V^T \tilde{X}^T \tilde{X} V = V^T S V$. Thay khai triển phổ $S = V \Lambda V^T$ và sử dụng $V^T V = I_p$:
>
> $$
> S_Y = V^T (V \Lambda V^T) V = (V^T V) \Lambda (V^T V) = \Lambda.
> $$
>
> Các phần tử ngoài đường chéo của $S_Y$ bằng $0$ nên các thành phần chính đôi một không tương quan mẫu, còn phần tử đường chéo thứ $j$ là $\operatorname{Var}(y_j) = \lambda_j$.
>
> 3. Áp dụng **Các tính chất cơ bản của vết ma trận và chuẩn Frobenius** cho $S = V \Lambda V^T$:
>
> $$
> \operatorname{tr}(S) = \operatorname{tr}(V \Lambda V^T) = \operatorname{tr}(\Lambda V^T V) = \operatorname{tr}(\Lambda) = \sum_{j=1}^p \lambda_j = \sum_{j=1}^p \operatorname{Var}(y_j).
> $$
>
> Theo định nghĩa vết ma trận, $\operatorname{tr}(S) = \sum_{j=1}^p S_{jj} = \sum_{j=1}^p \operatorname{Var}(x_j)$.
>
> 4. Sử dụng tính nhân tính của định thức và đẳng thức $\det(V^T)\det(V) = \det(V^T V) = \det(I_p) = 1$:
>
> $$
> \det(S) = \det(V \Lambda V^T) = \det(V)\det(\Lambda)\det(V^T) = \det(\Lambda) = \prod_{j=1}^p \lambda_j = \prod_{j=1}^p \operatorname{Var}(y_j).
> $$

> [!def] Tỉ lệ phương sai giải thích (EVR)
> Tỉ lệ phương sai giải thích của thành phần chính thứ $j$ được định nghĩa là $\frac{\lambda_j}{\sum_{l=1}^p \lambda_l}$. Khi giữ lại $k$ thành phần chính đầu tiên ($1 \le k \le p$), tỉ lệ phương sai giải thích tích lũy (Explained Variance Ratio - EVR) được xác định bởi
>
> $$
> \operatorname{EVR}(k) = \frac{\sum_{j=1}^k \lambda_j}{\sum_{l=1}^p \lambda_l} = \frac{\sum_{j=1}^k \lambda_j}{\operatorname{tr}(S)}.
> $$

> [!rem] Các quy tắc định lượng chọn số chiều giữ lại
> Có ba quy tắc chuẩn để xác định số thành phần chính $k$ cần giữ lại:
> 1. **Quy tắc ngưỡng tích lũy:** Chọn số nguyên $k$ nhỏ nhất thỏa mãn $\operatorname{EVR}(k) \ge \tau$, với ngưỡng $\tau \in (0, 1)$ thường đặt ở mức $0.90$, $0.95$ hoặc $0.99$.
> 2. **Quy tắc khuỷu tay (Elbow rule):** Biểu diễn đồ thị các trị riêng $\lambda_j$ giảm dần theo chỉ số $j$ (scree plot) và chọn điểm uốn tại đó độ giảm của $\lambda_j$ chững lại và tiệm cận đường ngang.
> 3. **Tiêu chuẩn Kaiser:** Khi thực hiện PCA trên dữ liệu đã chuẩn hóa từng biến về phương sai đơn vị (ma trận hiệp phương sai trùng với ma trận tương quan mẫu có $\operatorname{tr}(S) = p$), giữ lại các thành phần chính có trị riêng vượt quá trị riêng trung bình: $\lambda_j > \bar{\lambda} = \frac{1}{p}\sum_{l=1}^p \lambda_l = 1$.

> [!thm] Tính tối ưu của PCA theo sai số tái tạo bình phương trung bình
> Cho ma trận dữ liệu quy tâm $\tilde{X} = [\tilde{x}_1 \ \dots \ \tilde{x}_n]^T \in \mathbb{R}^{n \times p}$ và số nguyên $1 \le k < p$. Xét lớp các mô hình tái tạo tuyến tính hạng $k$ dạng $\hat{x}_i = U z_i$, trong đó $U \in \mathbb{R}^{p \times k}$ thỏa mãn $U^T U = I_k$ và $z_i \in \mathbb{R}^k$. Sai số tái tạo bình phương trung bình
>
> $$
> \operatorname{MSE}(U, Z) = \frac{1}{n} \sum_{i=1}^n \|\tilde{x}_i - U z_i\|_2^2 = \frac{1}{n} \|\tilde{X}^T - U Z^T\|_F^2 \qquad (Z = [z_1 \ \dots \ z_n]^T)
> $$
>
> đạt giá trị nhỏ nhất khi các cột của $U$ là $k$ vector riêng trực chuẩn ứng với $k$ trị riêng lớn nhất $\lambda_1 \ge \dots \ge \lambda_k$ của $S = \frac{1}{n}\tilde{X}^T \tilde{X}$, và $z_i = U^T \tilde{x}_i$. Giá trị cực tiểu của sai số tái tạo bình phương trung bình bằng
>
> $$
> \min_{U^T U = I_k, \, Z \in \mathbb{R}^{n \times k}} \operatorname{MSE}(U, Z) = \sum_{j=k+1}^p \lambda_j.
> $$

> [!prf]
> Cố định một ma trận $U \in \mathbb{R}^{p \times k}$ thỏa mãn $U^T U = I_k$. Với mỗi $i \in \{1, \dots, n\}$, xét hàm mục tiêu thành phần $g(z_i) = \|\tilde{x}_i - U z_i\|_2^2 = \tilde{x}_i^T \tilde{x}_i - 2 z_i^T U^T \tilde{x}_i + z_i^T U^T U z_i$. Sử dụng $U^T U = I_k$:
>
> $$
> g(z_i) = \tilde{x}_i^T \tilde{x}_i - 2 z_i^T U^T \tilde{x}_i + z_i^T z_i.
> $$
>
> Lấy gradient theo $z_i$ và đặt bằng $0$ cho $\nabla_{z_i} g(z_i) = -2 U^T \tilde{x}_i + 2 z_i = 0 \implies z_i = U^T \tilde{x}_i$. Vì ma trận Hessian $\nabla^2_{z_i} g(z_i) = 2 I_k$ xác định dương nên $z_i = U^T \tilde{x}_i$ là điểm cực tiểu toàn cục duy nhất (về mặt hình học, $\hat{x}_i = U U^T \tilde{x}_i$ là hình chiếu trực giao của $\tilde{x}_i$ lên không gian cột $\mathcal{C}(U)$).
>
> Thay $Z = \tilde{X} U$ vào biểu thức của $\operatorname{MSE}$ và áp dụng **Các tính chất cơ bản của vết ma trận và chuẩn Frobenius** cùng tính chất $U^T U = I_k$:
>
> $$
> \begin{aligned}
> \operatorname{MSE}(U, \tilde{X}U) &= \frac{1}{n} \|\tilde{X} - \tilde{X} U U^T\|_F^2 \\
> &= \frac{1}{n} \operatorname{tr}\big((\tilde{X} - \tilde{X} U U^T)^T (\tilde{X} - \tilde{X} U U^T)\big) \\
> &= \frac{1}{n} \operatorname{tr}\big(\tilde{X}^T \tilde{X} - \tilde{X}^T \tilde{X} U U^T - U U^T \tilde{X}^T \tilde{X} + U U^T \tilde{X}^T \tilde{X} U U^T\big).
> \end{aligned}
> $$
>
> Sử dụng tính giao hoán của vết ma trận, ta có $\operatorname{tr}(\tilde{X}^T \tilde{X} U U^T) = \operatorname{tr}(U^T \tilde{X}^T \tilde{X} U)$ và
>
> $$
> \operatorname{tr}(U U^T \tilde{X}^T \tilde{X} U U^T) = \operatorname{tr}(U^T U U^T \tilde{X}^T \tilde{X} U) = \operatorname{tr}(U^T \tilde{X}^T \tilde{X} U).
> $$
>
> Thay $S = \frac{1}{n} \tilde{X}^T \tilde{X}$, biểu thức sai số rút gọn thành
>
> $$
> \operatorname{MSE}(U, \tilde{X}U) = \operatorname{tr}(S) - \operatorname{tr}(U^T S U) = \sum_{j=1}^p \lambda_j - \sum_{m=1}^k u_m^T S u_m,
> $$
>
> trong đó $u_1, \dots, u_k$ là các cột trực chuẩn của $U$. Do $\sum_{j=1}^p \lambda_j$ là hằng số, bài toán cực tiểu hóa $\operatorname{MSE}$ tương đương với cực đại hóa $\sum_{m=1}^k u_m^T S u_m$ dưới ràng buộc $U^T U = I_k$. Theo **Hướng thành phần chính cực đại hóa phương sai**, giá trị cực đại của tổng này bằng $\sum_{m=1}^k \lambda_m$ khi chọn $u_m = v_m$ ($m = 1, \dots, k$). Khi đó giá trị cực tiểu của sai số tái tạo là
>
> $$
> \operatorname{MSE}_{\min} = \sum_{j=1}^p \lambda_j - \sum_{j=1}^k \lambda_j = \sum_{j=k+1}^p \lambda_j,
> $$
>
> và vector tái tạo trong hệ tọa độ gốc được khôi phục bằng $\hat{x}_i^{\text{gốc}} = \bar{x} + \sum_{j=1}^k y_{ij} v_j$.

> [!obs] Ý nghĩa hình học của phép chiếu trực giao và sai số tái tạo từng quan sát
> Trong phép biến đổi PCA toàn phần $Y = \tilde{X} V$ với $V = [v_1 \ \dots \ v_p]$ trực giao, mỗi quan sát đã quy tâm biểu diễn chính xác dưới dạng $\tilde{x}_i = \sum_{j=1}^p y_{ij} v_j$, với $y_{ij} = v_j^T \tilde{x}_i$. Khi giữ lại $k$ thành phần chính đầu tiên ($1 \le k < p$), hình chiếu trực giao của $\tilde{x}_i$ lên không gian con $W_k = \operatorname{span}(v_1, \dots, v_k)$ là $\hat{x}_i = \sum_{j=1}^k y_{ij} v_j = V_k V_k^T \tilde{x}_i$ (trong đó $V_k = [v_1 \ \dots \ v_k]$). Nhờ tính trực chuẩn của cơ sở $\{v_1, \dots, v_p\}$, bình phương khoảng cách Euclid từ $\tilde{x}_i$ đến hình chiếu $\hat{x}_i$ bằng tổng bình phương các tọa độ bị loại bỏ:
>
> $$
> \|\tilde{x}_i - \hat{x}_i\|_2^2 = \left\|\sum_{j=k+1}^p y_{ij} v_j\right\|_2^2 = \sum_{j=k+1}^p y_{ij}^2.
> $$
>
> Lấy trung bình cộng trên toàn bộ $n$ quan sát và sử dụng **Tính chất thống kê của các điểm thành phần chính** ($\frac{1}{n}\sum_{i=1}^n y_{ij}^2 = \lambda_j$), ta thu được ngay biểu thức sai số bình phương trung bình $\frac{1}{n}\sum_{i=1}^n \|\tilde{x}_i - \hat{x}_i\|_2^2 = \sum_{j=k+1}^p \lambda_j$ trong **Tính tối ưu của PCA theo sai số tái tạo bình phương trung bình**.

# Liên hệ giữa SVD và PCA cùng các tính chất mở rộng

> [!prp] Biểu diễn PCA thông qua phân tích giá trị kỳ dị
> Cho ma trận dữ liệu quy tâm $\tilde{X} = H X \in \mathbb{R}^{n \times p}$ có phân tích giá trị kỳ dị $\tilde{X} = U \Sigma V^T$, với $U \in \mathbb{R}^{n \times n}$, $V \in \mathbb{R}^{p \times p}$ trực giao và $\Sigma \in \mathbb{R}^{n \times p}$ có các phần tử đường chéo $\sigma_1 \ge \dots \ge \sigma_{\min(n,p)} \ge 0$. Khi đó:
> 1. Các cột $v_1, \dots, v_p$ của ma trận kỳ dị phải $V$ chính là các vector hướng thành phần chính của $X$.
> 2. Các trị riêng của ma trận hiệp phương sai mẫu $S = \frac{1}{n}\tilde{X}^T\tilde{X}$ liên hệ với các giá trị kỳ dị của $\tilde{X}$ qua $\lambda_j = \frac{\sigma_j^2}{n}$ với $j = 1, \dots, \min(n, p)$, và $\lambda_j = 0$ với $j > n$.
> 3. Ma trận điểm thành phần chính toàn phần được tính trực tiếp bởi $Y = \tilde{X} V = U \Sigma$.

> [!prf]
> 1 & 2. Thay $\tilde{X} = U \Sigma V^T$ vào định nghĩa ma trận hiệp phương sai mẫu $S$ và áp dụng **Liên hệ phổ giữa ma trận và ma trận Gram**:
>
> $$
> S = \frac{1}{n} \tilde{X}^T \tilde{X} = \frac{1}{n} (U \Sigma V^T)^T (U \Sigma V^T) = V \left(\frac{1}{n} \Sigma^T \Sigma\right) V^T.
> $$
>
> Vì $V$ trực giao và $\frac{1}{n}\Sigma^T \Sigma = \operatorname{diag}\left(\frac{\sigma_1^2}{n}, \dots, \frac{\sigma_p^2}{n}\right)$ là ma trận đường chéo không âm giảm dần, đây chính là khai triển phổ của $S$. Do đó các cột của $V$ là các vector hướng thành phần chính và các trị riêng của $S$ là $\lambda_j = \frac{\sigma_j^2}{n}$ (nếu dùng ước lượng hiệp phương sai không chệch $S_{\text{unbiased}} = \frac{1}{n-1}\tilde{X}^T\tilde{X}$ thì $\lambda_j = \frac{\sigma_j^2}{n-1}$, không làm thay đổi các vector riêng $V$ cũng như tỉ lệ phương sai giải thích $\operatorname{EVR}(k)$).
>
> 3. Nhân hai vế của $\tilde{X} = U \Sigma V^T$ bên phải với $V$ và dùng $V^T V = I_p$ cho
>
> $$
> Y = \tilde{X} V = U \Sigma V^T V = U \Sigma.
> $$

> [!rem] Ưu thế ổn định số học của SVD so với chéo hóa ma trận hiệp phương sai
> Việc tính trực tiếp SVD trên ma trận dữ liệu quy tâm $\tilde{X}$ tránh phải tạo tường minh ma trận Gram $\tilde{X}^T \tilde{X}$. Trong tính toán số dấu phẩy động, phép nhân $\tilde{X}^T \tilde{X}$ làm bình phương số điều kiện (condition number) của ma trận ($\kappa(\tilde{X}^T\tilde{X}) = \kappa(\tilde{X})^2$), dễ dẫn đến mất mát độ chính xác ở các trị riêng nhỏ. Sử dụng SVD trên $\tilde{X}$ bảo toàn độ chính xác số học cao hơn.

> [!prp] Tính bất biến trực giao và sự nhạy cảm thang đo của PCA
> Cho ma trận dữ liệu $X = [x_1 \ \dots \ x_n]^T \in \mathbb{R}^{n \times p}$ có ma trận hiệp phương sai mẫu $S = \frac{1}{n} X^T H X$. Xét các phép biến đổi affine tác động lên từng quan sát $x_i$:
> 1. **Phép tịnh tiến:** Với mọi vector cố định $c \in \mathbb{R}^p$, tập dữ liệu $x'_i = x_i + c$ ($i = 1, \dots, n$) có cùng ma trận hiệp phương sai mẫu $S' = S$, do đó giữ nguyên toàn bộ trị riêng, hướng thành phần chính và điểm thành phần chính.
> 2. **Phép biến đổi trực giao:** Với mọi ma trận trực giao $Q \in \mathbb{R}^{p \times p}$, tập dữ liệu $x'_i = Q x_i$ có ma trận hiệp phương sai mẫu $S' = Q S Q^T$. Khi đó $S'$ có cùng bộ trị riêng $\lambda_1, \dots, \lambda_p$ với $S$, các vector hướng thành phần chính mới là $v'_j = Q v_j$, và ma trận điểm thành phần chính mới trùng khít với ma trận cũ ($Y' = Y$).
> 3. **Phép co giãn trục không đồng nhất:** Với ma trận đường chéo khả nghịch $D = \operatorname{diag}(d_1, \dots, d_p)$ mà các hệ số $|d_j|$ không bằng nhau, tập dữ liệu $x'_i = D x_i$ có ma trận hiệp phương sai mẫu $S' = D S D$. Nhìn chung, $S'$ không bảo toàn các vector riêng của $S$ cũng như tỉ lệ phương sai giải thích $\operatorname{EVR}(k)$.

> [!prf]
> 1. Trung bình mẫu của dữ liệu tịnh tiến là $\bar{x}' = \frac{1}{n}\sum_{i=1}^n (x_i + c) = \bar{x} + c$. Do đó từng quan sát sau khi quy tâm thỏa mãn $x'_i - \bar{x}' = (x_i + c) - (\bar{x} + c) = x_i - \bar{x}$, kéo theo ma trận dữ liệu quy tâm $\tilde{X}' = \tilde{X}$ và $S' = \frac{1}{n}(\tilde{X}')^T \tilde{X}' = S$.
> 2. Với phép biến đổi trực giao $x'_i = Q x_i$, trung bình mẫu mới là $\bar{x}' = Q \bar{x}$ và ma trận dữ liệu quy tâm là $\tilde{X}' = \tilde{X} Q^T$. Ma trận hiệp phương sai mẫu mới bằng
>
> $$
> S' = \frac{1}{n} (\tilde{X}')^T \tilde{X}' = \frac{1}{n} Q \tilde{X}^T \tilde{X} Q^T = Q S Q^T.
> $$
>
> Thay khai triển phổ $S = V \Lambda V^T$ vào biểu thức trên cho $S' = (QV) \Lambda (QV)^T$. Vì tích hai ma trận trực giao $V' = QV$ là một ma trận trực giao nên $S'$ và $S$ có chung ma trận trị riêng đường chéo $\Lambda$, các cột của $V'$ là $v'_j = Q v_j$, và ma trận điểm thành phần chính mới là
>
> $$
> Y' = \tilde{X}' V' = (\tilde{X} Q^T)(Q V) = \tilde{X} (Q^T Q) V = \tilde{X} V = Y.
> $$
>
> 3. Với ma trận đường chéo $D = \operatorname{diag}(d_1, \dots, d_p)$ ($d_j \ne 0$), ta có $\tilde{X}' = \tilde{X} D$ và $S' = D^T S D = D S D$. Nếu $v_j$ là vector riêng của $S$ ứng với $\lambda_j$, xét vector ứng viên $D^{-1} v_j$:
>
> $$
> S' (D^{-1} v_j) = (D S D)(D^{-1} v_j) = D (S v_j) = \lambda_j D v_j.
> $$
>
> Đẳng thức $D v_j = c_j (D^{-1} v_j) \iff D^2 v_j = c_j v_j$ chỉ xảy ra khi $v_j$ đồng thời là vector riêng của $D^2 = \operatorname{diag}(d_1^2, \dots, d_p^2)$. Khi các $d_j^2$ đôi một phân biệt và $v_j$ có ít nhất hai tọa độ khác không, $D^{-1}v_j$ không phải là vector riêng của $S'$, đồng thời phương sai tổng $\operatorname{tr}(DSD) = \sum_{j=1}^p d_j^2 S_{jj}$ thay đổi trọng số giữa các chiều nên làm biến đổi phân phối trị riêng và tỉ lệ $\operatorname{EVR}(k)$.

> [!prp] Tính toán vector riêng trong không gian số chiều lớn
> Cho ma trận dữ liệu quy tâm $\tilde{X} \in \mathbb{R}^{n \times p}$ với số quan sát nhỏ hơn số đặc trưng ($n < p$). Xét ma trận hiệp phương sai mẫu $S = \frac{1}{n} \tilde{X}^T \tilde{X} \in \mathbb{R}^{p \times p}$ và ma trận Gram chuẩn hóa $K = \frac{1}{n} \tilde{X} \tilde{X}^T \in \mathbb{R}^{n \times n}$. Nếu $\lambda > 0$ là một trị riêng dương của $K$ ứng với vector riêng đơn vị $u \in \mathbb{R}^n$ ($\|u\|_2 = 1$), thì $\lambda$ cũng là trị riêng của $S$ ứng với vector riêng đơn vị $v \in \mathbb{R}^p$ xác định bởi
>
> $$
> v = \frac{1}{\sqrt{n \lambda}} \tilde{X}^T u.
> $$
>
> Hơn nữa, nếu $\{u_1, \dots, u_r\}$ ($r = \operatorname{rank}(\tilde{X})$) là hệ vector riêng trực chuẩn của $K$ ứng với các trị riêng dương $\lambda_1 \ge \dots \ge \lambda_r > 0$, thì $\{v_1, \dots, v_r\}$ với $v_j = \frac{1}{\sqrt{n\lambda_j}} \tilde{X}^T u_j$ lập thành hệ vector riêng trực chuẩn của $S$ ứng với cùng các trị riêng đó.

> [!prf]
> Từ giả thiết $K u = \lambda u$, tức là $\frac{1}{n} \tilde{X} \tilde{X}^T u = \lambda u$, nhân hai vế bên trái với $\tilde{X}^T$ cho
>
> $$
> \left(\frac{1}{n} \tilde{X}^T \tilde{X}\right) (\tilde{X}^T u) = \lambda (\tilde{X}^T u) \iff S (\tilde{X}^T u) = \lambda (\tilde{X}^T u).
> $$
>
> Tính bình phương chuẩn Euclid của vector $\tilde{X}^T u$:
>
> $$
> \|\tilde{X}^T u\|_2^2 = u^T \tilde{X} \tilde{X}^T u = n \, u^T K u = n \lambda u^T u = n \lambda > 0.
> $$
>
> Suy ra $\tilde{X}^T u \ne 0$, do đó $\lambda$ là trị riêng của $S$ và vector $v = \frac{1}{\sqrt{n\lambda}} \tilde{X}^T u$ có chuẩn $\|v\|_2 = 1$ thỏa mãn $Sv = \lambda v$.
>
> Với hệ trực chuẩn $\{u_1, \dots, u_r\}$ ($u_i^T u_j = \delta_{ij}$), tích vô hướng giữa hai vector $v_i$ và $v_j$ tương ứng bằng
>
> $$
> v_i^T v_j = \frac{1}{n \sqrt{\lambda_i \lambda_j}} u_i^T \tilde{X} \tilde{X}^T u_j = \frac{1}{\sqrt{\lambda_i \lambda_j}} u_i^T (K u_j) = \frac{\lambda_j}{\sqrt{\lambda_i \lambda_j}} u_i^T u_j = \delta_{ij},
> $$
>
> chứng tỏ $\{v_1, \dots, v_r\}$ là hệ vector riêng trực chuẩn của $S$.

> [!obs] Nguyên tắc chuẩn hóa và phòng ngừa rò rỉ dữ liệu trong thực hành PCA
> 1. **Chuẩn hóa thang đo biến (Standardization):** Theo **Tính bất biến trực giao và sự nhạy cảm thang đo của PCA**, nghiệm của PCA không bất biến đối với phép co giãn không đồng nhất giữa các trục tọa độ. Khi các đặc trưng có đơn vị đo hoặc phương sai chênh lệch lớn, biến có biên độ số học lớn sẽ chi phối hoàn toàn phương sai tổng và kéo lệch $PC_1$ về phía nó. Do đó, khi các biến khác đơn vị đo, bắt buộc chuẩn hóa từng đặc trưng về trung bình $0$ và phương sai $1$ ($z_{ij} = \frac{x_{ij} - \bar{x}_j}{s_j}$, tương đương thực hiện PCA trên ma trận tương quan mẫu thay vì ma trận hiệp phương sai thô); chỉ giữ nguyên dữ liệu thô khi mọi biến có cùng đơn vị và cùng thang biên độ.
> 2. **Quy tâm bắt buộc và chống rò rỉ dữ liệu (Data Leakage):** Phép dịch chuyển $x_i \mapsto x_i - \bar{x}$ đảm bảo $PC_1$ đi qua tâm đám mây dữ liệu theo phương biến thiên cực đại thay vì hướng từ gốc tọa độ tới vector trung bình $\bar{x}$. Trong quy trình huấn luyện – kiểm thử, toàn bộ các tham số biến đổi ($\bar{x}$, độ lệch chuẩn $s_j$, và ma trận chiếu $V_k$) phải được ước lượng duy nhất trên tập huấn luyện, sau đó áp dụng cố định lên tập kiểm thử.
> 3. **Tính bất định về dấu và diễn giải thành phần chính:** Nếu $v_j$ là vector riêng đơn vị ứng với $\lambda_j$ thì $-v_j$ cũng là vector riêng đơn vị hợp lệ; việc đổi dấu từng trục thành phần chính không làm thay đổi không gian con chiếu hay phương sai giải thích. Ngoài ra, mỗi thành phần chính là tổ hợp tuyến tính của toàn bộ $p$ biến gốc nên thường đại diện cho một nhân tố tổng hợp trừu tượng thay vì một đại lượng vật lý đơn lẻ.

# Phân tích biệt thức tuyến tính (LDA)

Khác với PCA thực hiện giảm chiều không giám sát dựa trên phương sai tổng thể của dữ liệu không gán nhãn, phân tích biệt thức tuyến tính (Linear Discriminant Analysis — LDA) là phương pháp giảm chiều có giám sát, tìm phép biến đổi tuyến tính sao cho các quan sát cùng lớp hội tụ gần nhau nhất có thể đồng thời các tâm lớp tách xa nhau nhất có thể.

> [!def] Phân hoạch lớp và các ma trận phân tán
> Cho tập mẫu gồm $N$ quan sát trong $\mathbb{R}^p$ được phân hoạch thành $C$ lớp rời nhau $\omega_1, \omega_2, \dots, \omega_C$ ($C \ge 2$), trong đó lớp $\omega_i$ gồm $N_i \ge 1$ quan sát và $\sum_{i=1}^C N_i = N$. Vector trung bình mẫu của lớp $\omega_i$ và vector trung bình mẫu toàn cục lần lượt được định nghĩa bởi
>
> $$
> \mu_i = \frac{1}{N_i} \sum_{x \in \omega_i} x \in \mathbb{R}^p, \qquad \mu = \frac{1}{N} \sum_{i=1}^C \sum_{x \in \omega_i} x = \frac{1}{N} \sum_{i=1}^C N_i \mu_i \in \mathbb{R}^p.
> $$
>
> 1. **Ma trận phân tán nội lớp (Within-class scatter matrix):**
>
> $$
> S_W = \sum_{i=1}^C S_i, \qquad \text{với} \quad S_i = \sum_{x \in \omega_i} (x - \mu_i)(x - \mu_i)^T \in \mathbb{R}^{p \times p}.
> $$
>
> 2. **Ma trận phân tán liên lớp (Between-class scatter matrix):**
>
> $$
> S_B = \sum_{i=1}^C N_i (\mu_i - \mu)(\mu_i - \mu)^T \in \mathbb{R}^{p \times p}.
> $$
>
> 3. **Ma trận phân tán toàn phần (Total scatter matrix):**
>
> $$
> S_T = \sum_{i=1}^C \sum_{x \in \omega_i} (x - \mu)(x - \mu)^T = N S \in \mathbb{R}^{p \times p}.
> $$

> [!prp] Phân rã ma trận phân tán toàn phần
> Với mọi phân hoạch $C$ lớp của tập dữ liệu trong $\mathbb{R}^p$, ma trận phân tán toàn phần bằng tổng của ma trận phân tán nội lớp và ma trận phân tán liên lớp:
>
> $$
> S_T = S_W + S_B.
> $$

> [!prf]
> Với mỗi lớp $\omega_i$ và mỗi quan sát $x \in \omega_i$, tách hiệu $x - \mu = (x - \mu_i) + (\mu_i - \mu)$ rồi khai triển tích ngoài:
>
> $$
> \begin{aligned}
> \sum_{x \in \omega_i} (x - \mu)(x - \mu)^T &= \sum_{x \in \omega_i} (x - \mu_i)(x - \mu_i)^T + \sum_{x \in \omega_i} (x - \mu_i)(\mu_i - \mu)^T \\
> &\quad + \sum_{x \in \omega_i} (\mu_i - \mu)(x - \mu_i)^T + \sum_{x \in \omega_i} (\mu_i - \mu)(\mu_i - \mu)^T.
> \end{aligned}
> $$
>
> Từ định nghĩa trung bình lớp $\mu_i = \frac{1}{N_i} \sum_{x \in \omega_i} x$, ta có $\sum_{x \in \omega_i} (x - \mu_i) = N_i \mu_i - N_i \mu_i = 0_p$, nên hai tổng chéo ở giữa đều bằng ma trận không $0_{p \times p}$. Tổng cuối cùng gồm $N_i$ số hạng giống nhau nên bằng $N_i (\mu_i - \mu)(\mu_i - \mu)^T$. Lấy tổng theo $i = 1, \dots, C$ thu được
>
> $$
> S_T = \sum_{i=1}^C S_i + \sum_{i=1}^C N_i (\mu_i - \mu)(\mu_i - \mu)^T = S_W + S_B.
> $$

> [!prp] Biến đổi của các ma trận phân tán dưới phép chiếu tuyến tính
> Xét phép biến đổi tuyến tính $y = W^T x \in \mathbb{R}^k$ xác định bởi ma trận chiếu $W \in \mathbb{R}^{p \times k}$ ($1 \le k < p$). Ký hiệu $\tilde{\mu}_i$, $\tilde{\mu}$, $\tilde{S}_W$ và $\tilde{S}_B$ lần lượt là trung bình lớp, trung bình toàn cục, ma trận phân tán nội lớp và ma trận phân tán liên lớp của tập mẫu sau khi chiếu trong $\mathbb{R}^k$. Khi đó:
> 1. $\tilde{\mu}_i = W^T \mu_i$ với mọi $i = 1, \dots, C$ và $\tilde{\mu} = W^T \mu$.
> 2. $\tilde{S}_W = W^T S_W W$ và $\tilde{S}_B = W^T S_B W$.

> [!prf]
> 1. Áp dụng tính tuyến tính của phép nhân ma trận cho từng tổng:
>
> $$
> \tilde{\mu}_i = \frac{1}{N_i} \sum_{x \in \omega_i} W^T x = W^T \left(\frac{1}{N_i} \sum_{x \in \omega_i} x\right) = W^T \mu_i, \qquad \tilde{\mu} = \frac{1}{N} \sum_{i=1}^C N_i \tilde{\mu}_i = W^T \left(\frac{1}{N}\sum_{i=1}^C N_i \mu_i\right) = W^T \mu.
> $$
>
> 2. Với mỗi quan sát $x \in \omega_i$, ta có $y - \tilde{\mu}_i = W^T(x - \mu_i)$, suy ra $(y - \tilde{\mu}_i)(y - \tilde{\mu}_i)^T = W^T (x - \mu_i)(x - \mu_i)^T W$. Cộng dồn trên tất cả quan sát thuộc lớp $\omega_i$ và trên toàn bộ $C$ lớp cho
>
> $$
> \tilde{S}_W = \sum_{i=1}^C \sum_{x \in \omega_i} W^T (x - \mu_i)(x - \mu_i)^T W = W^T \left(\sum_{i=1}^C S_i\right) W = W^T S_W W.
> $$
>
> Tương tự, từ $\tilde{\mu}_i - \tilde{\mu} = W^T(\mu_i - \mu)$, thay vào định nghĩa của $\tilde{S}_B$ thu được
>
> $$
> \tilde{S}_B = \sum_{i=1}^C N_i W^T (\mu_i - \mu)(\mu_i - \mu)^T W = W^T \left(\sum_{i=1}^C N_i (\mu_i - \mu)(\mu_i - \mu)^T\right) W = W^T S_B W.
> $$

> [!prp] Chặn trên hạng của ma trận phân tán liên lớp
> Ma trận phân tán liên lớp $S_B \in \mathbb{R}^{p \times p}$ của bài toán phân lớp gồm $C$ lớp luôn có hạng thỏa mãn $\operatorname{rank}(S_B) \le \min(p, C - 1)$. Hơn nữa, nếu $S_W$ khả nghịch thì $\operatorname{rank}(S_W^{-1} S_B) \le \min(p, C - 1)$, do đó số lượng trị riêng khác không của $S_W^{-1} S_B$ không vượt quá $C - 1$.

> [!prf]
> Đặt các vector $z_i = \sqrt{N_i} (\mu_i - \mu) \in \mathbb{R}^p$ với $i = 1, \dots, C$, và lập ma trận $Z = [z_1 \ \dots \ z_C] \in \mathbb{R}^{p \times C}$. Khi đó
>
> $$
> S_B = \sum_{i=1}^C N_i (\mu_i - \mu)(\mu_i - \mu)^T = \sum_{i=1}^C z_i z_i^T = Z Z^T.
> $$
>
> Từ định nghĩa trung bình toàn cục $\mu = \frac{1}{N}\sum_{i=1}^C N_i \mu_i$, các vector $z_1, \dots, z_C$ thỏa mãn một ràng buộc tuyến tính không tầm thường:
>
> $$
> \sum_{i=1}^C \sqrt{N_i} \, z_i = \sum_{i=1}^C N_i (\mu_i - \mu) = \sum_{i=1}^C N_i \mu_i - \left(\sum_{i=1}^C N_i\right)\mu = N\mu - N\mu = 0_p.
> $$
>
> Vì $N_i \ge 1$ nên $\sqrt{N_i} > 0$ với mọi $i = 1, \dots, C$, chứng tỏ hệ $C$ cột của $Z$ phụ thuộc tuyến tính. Do đó $\operatorname{rank}(Z) \le C - 1$. Đồng thời $\operatorname{rank}(Z) \le p$ vì $Z$ có $p$ hàng, kéo theo
>
> $$
> \operatorname{rank}(S_B) = \operatorname{rank}(Z Z^T) = \operatorname{rank}(Z) \le \min(p, C - 1).
> $$
>
> Khi $S_W$ khả nghịch, phép nhân với ma trận khả nghịch bảo toàn hạng nên $\operatorname{rank}(S_W^{-1} S_B) = \operatorname{rank}(S_B) \le \min(p, C - 1)$. Vì hạng của một ma trận không nhỏ hơn số trị riêng khác không của nó, $S_W^{-1} S_B$ có tối đa $C - 1$ trị riêng khác không.

> [!def] Tiêu chuẩn phân biệt Fisher (Fisher Discriminant Criterion)
> Giả sử ma trận phân tán nội lớp $S_W \in \mathbb{R}^{p \times p}$ xác định dương.
> 1. Với bài toán chiếu xuống không gian một chiều $y = w^T x$ ($w \in \mathbb{R}^p \setminus \{0\}$), tiêu chuẩn phân biệt Fisher được xác định bởi tỉ số Rayleigh suy rộng:
>
> $$
> J(w) = \frac{\tilde{S}_B}{\tilde{S}_W} = \frac{w^T S_B w}{w^T S_W w}.
> $$
>
> 2. Với bài toán chiếu xuống không gian con $k$ chiều $y = W^T x$ ($W \in \mathbb{R}^{p \times k}$ có hạng cột đầy đủ, $1 \le k \le C - 1$), tiêu chuẩn phân biệt Fisher suy rộng được xác định bởi tỉ số định thức:
>
> $$
> J(W) = \frac{\det(\tilde{S}_B)}{\det(\tilde{S}_W)} = \frac{\det(W^T S_B W)}{\det(W^T S_W W)}.
> $$

> [!prp] Tính bất biến của tiêu chuẩn Fisher dưới phép biến đổi affine
> Tiêu chuẩn phân biệt Fisher suy rộng $J(W)$ thỏa mãn hai tính chất bất biến sau:
> 1. **Bất biến dưới phép đổi cơ sở trong không gian chiếu:** Với mọi ma trận khả nghịch $R \in \mathbb{R}^{k \times k}$, $J(W R) = J(W)$.
> 2. **Bất biến dưới phép biến đổi affine không suy biến của không gian đặc trưng:** Với mọi ma trận khả nghịch $A \in \mathbb{R}^{p \times p}$ và vector $b \in \mathbb{R}^p$, nếu biến đổi dữ liệu $x' = Ax + b$ và đặt $W' = A^{-T} W$, thì tiêu chuẩn Fisher đánh giá trên dữ liệu mới bằng tiêu chuẩn trên dữ liệu gốc: $J'(W') = J(W)$.

> [!prf]
> 1. Áp dụng tính nhân tính của định thức và $\det(R^T) = \det(R) \ne 0$:
>
> $$
> J(WR) = \frac{\det(R^T W^T S_B W R)}{\det(R^T W^T S_W W R)} = \frac{\det(R)^2 \det(W^T S_B W)}{\det(R)^2 \det(W^T S_W W)} = J(W).
> $$
>
> 2. Dưới phép biến đổi $x' = Ax + b$, trung bình lớp và trung bình toàn cục biến đổi thành $\mu'_i = A\mu_i + b$ và $\mu' = A\mu + b$, suy ra $x' - \mu'_i = A(x - \mu_i)$ và $\mu'_i - \mu' = A(\mu_i - \mu)$. Do đó các ma trận phân tán mới là $S'_W = A S_W A^T$ và $S'_B = A S_B A^T$. Với $W' = A^{-T} W$, ta có $(W')^T A = W^T A^{-1} A = W^T$, kéo theo
>
> $$
> J'(W') = \frac{\det\big((W')^T A S_B A^T W'\big)}{\det\big((W')^T A S_W A^T W'\big)} = \frac{\det(W^T S_B W)}{\det(W^T S_W W)} = J(W).
> $$

> [!thm] Nghiệm tối ưu của bài toán phân biệt tuyến tính hai lớp
> Xét bài toán phân lớp gồm $C = 2$ lớp $\omega_1, \omega_2$ với $\mu_1 \ne \mu_2$ và ma trận phân tán nội lớp $S_W$ xác định dương. Khi đó bài toán cực đại hóa tiêu chuẩn Fisher $\max_{w \in \mathbb{R}^p \setminus \{0\}} J(w) = \max_{w \ne 0} \frac{w^T S_B w}{w^T S_W w}$ đạt giá trị cực đại tại mọi vector dạng
>
> $$
> w^* = \alpha S_W^{-1}(\mu_1 - \mu_2) \qquad (\alpha \in \mathbb{R} \setminus \{0\}),
> $$
>
> đồng thời $w^*$ là vector riêng ứng với trị riêng dương duy nhất của ma trận $S_W^{-1} S_B$.

> [!prf]
> Với $C = 2$, từ $\mu = \frac{N_1 \mu_1 + N_2 \mu_2}{N}$, ta có $\mu_1 - \mu = \frac{N_2}{N}(\mu_1 - \mu_2)$ và $\mu_2 - \mu = -\frac{N_1}{N}(\mu_1 - \mu_2)$. Thay vào định nghĩa của $S_B$:
>
> $$
> S_B = N_1 \frac{N_2^2}{N^2}(\mu_1 - \mu_2)(\mu_1 - \mu_2)^T + N_2 \frac{N_1^2}{N^2}(\mu_1 - \mu_2)(\mu_1 - \mu_2)^T = \frac{N_1 N_2}{N} (\mu_1 - \mu_2)(\mu_1 - \mu_2)^T.
> $$
>
> Đặt hằng số $c = \frac{N_1 N_2}{N} > 0$. Vì $S_W$ đối xứng xác định dương, $w^T S_W w > 0$ với mọi $w \ne 0$. Tính gradient của $J(w) = \frac{w^T S_B w}{w^T S_W w}$ theo $w$ và cho bằng vector không:
>
> $$
> \nabla_w J(w) = \frac{2(w^T S_W w) S_B w - 2(w^T S_B w) S_W w}{(w^T S_W w)^2} = 0 \iff S_B w = J(w) S_W w.
> $$
>
> Nhân hai vế bên trái với $S_W^{-1}$ thu được phương trình trị riêng suy rộng $S_W^{-1} S_B w = \lambda w$ với $\lambda = J(w)$. Do $\mu_1 \ne \mu_2$ và $S_W^{-1}$ xác định dương, tồn tại vector $w$ sao cho $w^T(\mu_1 - \mu_2) \ne 0$, nên cực đại $\lambda > 0$. Mặt khác, với mọi $w \in \mathbb{R}^p$:
>
> $$
> S_B w = c (\mu_1 - \mu_2)\big((\mu_1 - \mu_2)^T w\big) = \gamma (\mu_1 - \mu_2),
> $$
>
> trong đó $\gamma = c(\mu_1 - \mu_2)^T w \in \mathbb{R}$ là một số vô hướng. Thay vào phương trình $S_W^{-1} S_B w = \lambda w$ cho $\lambda w = \gamma S_W^{-1}(\mu_1 - \mu_2)$. Vì $\lambda > 0$ và $w \ne 0$ nên $\gamma \ne 0$, suy ra $w^* = \alpha S_W^{-1}(\mu_1 - \mu_2)$ với $\alpha = \gamma / \lambda \ne 0$. Hơn nữa, theo **Chặn trên hạng của ma trận phân tán liên lớp**, $\operatorname{rank}(S_W^{-1} S_B) \le 2 - 1 = 1$, nên $\lambda = c(\mu_1 - \mu_2)^T S_W^{-1}(\mu_1 - \mu_2) > 0$ là trị riêng dương duy nhất và đạt giá trị cực đại toàn cục.

> [!thm] Nghiệm tối ưu của bài toán phân biệt tuyến tính đa lớp
> Xét bài toán phân lớp gồm $C$ lớp với ma trận phân tán nội lớp $S_W \in \mathbb{R}^{p \times p}$ xác định dương và $1 \le k \le \operatorname{rank}(S_B) \le C - 1$. Ma trận chiếu $W^* = [w_1^* \ \dots \ w_k^*] \in \mathbb{R}^{p \times k}$ cực đại hóa tiêu chuẩn Fisher suy rộng $J(W) = \frac{\det(W^T S_B W)}{\det(W^T S_W W)}$ có các cột là $k$ vector riêng độc lập tuyến tính của $S_W^{-1} S_B$ ứng với $k$ trị riêng lớn nhất $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_k > 0$:
>
> $$
> S_B w_j^* = \lambda_j S_W w_j^* \iff S_W^{-1} S_B w_j^* = \lambda_j w_j^* \qquad (j = 1, \dots, k).
> $$

> [!prf]
> Xét hàm mục tiêu logarit $\Phi(W) = \ln J(W) = \ln \det(W^T S_B W) - \ln \det(W^T S_W W)$ trên miền các ma trận $W \in \mathbb{R}^{p \times k}$ sao cho $W^T S_B W$ và $W^T S_W W$ khả nghịch. Sử dụng công thức vi phân ma trận $\nabla_W \ln \det(W^T M W) = 2 M W (W^T M W)^{-1}$ đối với ma trận đối xứng $M$, điều kiện dừng $\nabla_W \Phi(W) = 0$ tương đương với
>
> $$
> 2 S_B W (W^T S_B W)^{-1} - 2 S_W W (W^T S_W W)^{-1} = 0 \iff S_W^{-1} S_B W = W (W^T S_W W)^{-1} (W^T S_B W).
> $$
>
> Vì $S_W$ đối xứng xác định dương, tồn tại ma trận đối xứng xác định dương $S_W^{1/2}$ và nghịch đảo $S_W^{-1/2}$ sao cho $S_W = S_W^{1/2} S_W^{1/2}$ (thu được từ **Khai triển phổ của ma trận đối xứng thực** $S_W = Q D Q^T$ bằng cách đặt $S_W^{1/2} = Q D^{1/2} Q^T$). Đặt $B = S_W^{1/2} W \in \mathbb{R}^{p \times k}$ và $A = S_W^{-1/2} S_B S_W^{-1/2} \in \mathbb{R}^{p \times p}$. Khi đó $A$ là ma trận đối xứng bán xác định dương và
>
> $$
> J(W) = \frac{\det(B^T A B)}{\det(B^T B)}.
> $$
>
> Theo **Tính bất biến của tiêu chuẩn Fisher dưới phép biến đổi affine**, giá trị của $J(W)$ không đổi khi thay $W$ bởi $W R$ ($R \in \mathbb{R}^{k \times k}$ khả nghịch), nên ta có thể chuẩn hóa $B^T B = W^T S_W W = I_k$ (tức các cột của $B$ trực chuẩn). Phương trình dừng rút gọn thành $A B = B (B^T A B)$. Chéo hóa ma trận đối xứng $B^T A B = U \Lambda U^T$ với $U \in \mathbb{R}^{k \times k}$ trực giao và $\Lambda = \operatorname{diag}(\lambda_1, \dots, \lambda_k)$, rồi đặt $\tilde{B} = B U$ ($\tilde{B}^T \tilde{B} = I_k$), ta thu được
>
> $$
> A \tilde{B} = \tilde{B} \Lambda \implies A \tilde{b}_j = \lambda_j \tilde{b}_j \qquad (j = 1, \dots, k).
> $$
>
> Khi đó $J(W) = \det(\Lambda) = \prod_{j=1}^k \lambda_j$, đạt cực đại khi chọn $\lambda_1 \ge \dots \ge \lambda_k > 0$ là $k$ trị riêng lớn nhất của $A$. Chuyển ngược lại biến ban đầu qua $w_j^* = S_W^{-1/2} \tilde{b}_j$, ta có
>
> $$
> S_W^{-1} S_B w_j^* = S_W^{-1/2} \left(S_W^{-1/2} S_B S_W^{-1/2}\right) \tilde{b}_j = S_W^{-1/2} A \tilde{b}_j = \lambda_j S_W^{-1/2} \tilde{b}_j = \lambda_j w_j^*.
> $$

> [!obs] So sánh cơ chế giảm chiều và các giới hạn cấu trúc của LDA so với PCA
> 1. **Mục tiêu tối ưu và khả năng kháng nhiễu phương sai lớn:** Từ **Phân rã ma trận phân tán toàn phần**, PCA tối đa hóa phương sai toàn phần $\operatorname{tr}(U^T S_T U) = \operatorname{tr}(U^T S_W U) + \operatorname{tr}(U^T S_B U)$ mà không phân biệt nguồn biến thiên nội lớp hay liên lớp. Nếu dữ liệu chứa các đặc trưng nhiễu độc lập với nhãn nhưng có biên độ lớn, $\operatorname{tr}(U^T S_W U)$ chi phối khiến PCA chọn nhầm các phương nhiễu. Trái lại, LDA tối đa hóa tỉ số phân tán liên lớp trên nội lớp, tự động nén các phương biến thiên nội lớp và ưu tiên các hướng tách biệt tâm lớp; đồng thời theo **Tính bất biến của tiêu chuẩn Fisher dưới phép biến đổi affine**, LDA bất biến trước phép co giãn đơn vị đo của các trục đặc trưng (khác với sự nhạy cảm thang đo của PCA).
> 2. **Giới hạn về số chiều tối đa ($k \le C - 1$):** Theo **Chặn trên hạng của ma trận phân tán liên lớp**, LDA trích xuất được tối đa $C - 1$ trục đặc trưng độc lập (chẳng hạn bài toán $2$ lớp luôn chiếu về không gian $1$ chiều). Nếu bài toán phân loại đòi hỏi nhiều hơn $C - 1$ đặc trưng để bảo toàn cấu trúc phân bố, LDA không thể cung cấp thêm các chiều bổ sung từ các trị riêng bằng $0$.
> 3. **Thất bại khi thông tin phân biệt nằm ở phương sai thay vì kỳ vọng:** Nếu các lớp có cùng vector trung bình ($\mu_1 = \mu_2 = \dots = \mu_C = \mu$) nhưng khác nhau về hình dạng hoặc hướng phân tán (chẳng hạn hai phân bố elip đồng tâm vuông góc nhau, hoặc một lớp hình cầu nằm gọn bên trong một lớp hình elip dẹt), thì $\mu_i - \mu = 0$ với mọi $i$, dẫn đến $S_B = 0$ và $J(W) \equiv 0$. Trong trường hợp này LDA hoàn toàn mất khả năng phân biệt, trong khi PCA vẫn xác định được trục phương sai lớn nhất của lớp trải rộng.
> 4. **Giả định phân bố đơn đỉnh (Unimodal Gaussian):** Tiêu chuẩn Fisher chỉ sử dụng mô-men bậc nhất (trung bình lớp) và mô-men bậc hai gộp chung (ma trận phân tán nội lớp $S_W$), ngầm giả định các lớp có phân bố đơn đỉnh với cấu trúc hiệp phương sai tương đồng. Khi một lớp gồm nhiều cụm tách rời đối xứng qua tâm chung (như cấu trúc phân bố dạng bàn cờ hoặc bài toán XOR), phép chiếu tuyến tính của LDA sẽ làm các lớp chồng lấn lên nhau.