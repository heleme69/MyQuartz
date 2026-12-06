
> [!obs] Bức tranh lớn
> Trong giải tích nhiều biến trên $\mathbb R^n$, hai phép toán đối ngẫu nhau là đạo hàm ngoài $d$ (nâng bậc từ $(k-1)$-dạng lên $k$-dạng) và toán tử nguyên hàm vi phân trên miền hình sao (hạ bậc từ $k$-dạng đóng xuống $(k-1)$-dạng thế), kết hợp với **Định lý Stokes (Stokes' Theorem)** tạo thành một sơ đồ tính toán thống nhất cho các bài toán tích phân đường, tích phân mặt và tích phân bội:
> $$\mathcal A^0(U) \underset{\text{Hàm thế } f}{\overset{d}{\rightleftarrows}} \mathcal A^1(U) \underset{\text{Dạng thế } \alpha}{\overset{d}{\rightleftarrows}} \mathcal A^2(U) \underset{\text{Dạng thế } \beta}{\overset{d}{\rightleftarrows}} \mathcal A^3(U).$$
> Nhờ sơ đồ này, để tính tích phân $\displaystyle\int_M \omega$ của một $k$-dạng $\omega$ trên đa tạp con định hướng $M$, ta có ba phương pháp cơ bản:
> 1. *Tính trực tiếp tại bậc $k$:* Kéo về $\omega$ về miền tham số phẳng $\Omega \subset \mathbb R^k$ thông qua pullback $\vec g^*\omega$.
> 2. *Hạ bậc xuống $k-1$:* Khi $\omega$ là dạng đóng ($d\omega = 0$) trên miền hình sao, tìm $(k-1)$-dạng thế $\alpha$ thỏa mãn $\omega = d\alpha$ bằng **Bổ đề Poincaré (Poincaré Lemma)**, rồi đưa tích phân về biên $\partial M$ nhờ **Định lý Stokes (Stokes' Theorem)**: $\displaystyle\int_M d\alpha = \int_{\partial M}\alpha$.
> 3. *Nâng bậc lên $k+1$:* Khi $d\omega = 0$ nhưng việc tìm dạng thế $\alpha$ phức tạp, ghép thêm một mảnh phụ $M_{\text{phụ}}$ để tạo thành biên kín $\partial W = M \cup (-M_{\text{phụ}})$ của một miền $(k+1)$ chiều $W$, rồi dùng $\displaystyle\int_{\partial W}\omega = \int_W d\omega = 0$ để quy tích phân về mảnh phẳng đơn giản hơn.

## 1. Tóm lược công cụ từ lý thuyết dạng vi phân

> [!rem] Quy ước tham chiếu
> Các kết quả trong mục này được trích xuất từ phần lý thuyết nền tảng về dạng vi phân để áp dụng trực tiếp trong các bài toán tính toán bên dưới.

> [!def] Phép tính vi phân và tích phân trên dạng vi phân
> Cho tập mở $U \subset \mathbb R^n$ và một đa tạp con compact, định hướng, $k$ chiều $M \subset U$ có biên $\partial M$ được trang bị **Định nghĩa Biên định hướng cảm sinh (Induced boundary orientation)**:
> 1. *Đạo hàm ngoài* (**Định nghĩa Đạo hàm ngoài (exterior derivative)**): Với $f \in \mathcal A^0(U)$, $df = \sum_{j=1}^n \dfrac{\partial f}{\partial x_j}\,dx_j$. Với $\omega = \sum_{I\text{ tăng}} f_I\,dx_I \in \mathcal A^k(U)$, $d\omega = \sum_{I\text{ tăng}} df_I \wedge dx_I \in \mathcal A^{k+1}(U)$, và luôn thỏa mãn $d(d\omega) = 0$ (**Mệnh đề Tính chất của đạo hàm ngoài** *(4)*).
> 2. *Pullback và tích phân qua tham số hóa* (**Định nghĩa Pullback**, **Định nghĩa Định hướng trên đa tạp con tham số hóa**): Nếu $\vec g: \Omega \subset \mathbb R^k \to M$ là một tham số hóa bảo toàn định hướng của $M$, thì
> $$\int_M \omega := \int_\Omega \vec g^*\omega,$$
> trong đó $\vec g^*$ bảo toàn tích ngoài ($\vec g^*(\omega\wedge\eta) = \vec g^*\omega\wedge\vec g^*\eta$) và giao hoán với đạo hàm ngoài ($\vec g^*(d\omega) = d(\vec g^*\omega)$ theo **Định lý Pullback giao hoán với $d$**).
> 3. *Định lý Stokes* (**Định lý Stokes (Stokes' Theorem)**): Với mọi $(k-1)$-dạng vi phân trơn $\omega \in \mathcal A^{k-1}(U)$,
> $$\int_M d\omega = \int_{\partial M} \omega.$$
> *(Nếu $\partial M = \varnothing$, quy ước vế phải bằng $0$.)*

> [!prp] Biểu diễn tích phân đường và tích phân mặt trong $\mathbb R^3$
> Trong không gian tọa độ $(x, y, z) \in \mathbb R^3$ với định hướng chính tắc $dx \wedge dy \wedge dz$:
> 1. *Tích phân đường loại hai:* Trường vector $\vec F = (P, Q, R)$ dọc theo đường cong định hướng $C$ tương ứng với tích phân của $1$-dạng $\omega = P\,dx + Q\,dy + R\,dz$:
> $$\int_C P\,dx + Q\,dy + R\,dz = \int_C \omega.$$
> 2. *Tích phân mặt loại hai:* Trường vector $\vec F = (P, Q, R)$ qua mặt định hướng $S$ tương ứng với tích phân của $2$-dạng
> $$\iint_S P\,dy\wedge dz + Q\,dz\wedge dx + R\,dx\wedge dy = \int_S \omega.$$
> Cụ thể, nếu $S$ được tham số hóa bảo toàn định hướng bởi $\vec g(u, v) = (x(u,v), y(u,v), z(u,v))$ trên miền $D \subset \mathbb R^2$, thì theo **Định lý Pullback của $dx_I$ qua định thức**:
> $$\vec g^*\omega = \left(P\frac{\partial(y,z)}{\partial(u,v)} + Q\frac{\partial(z,x)}{\partial(u,v)} + R\frac{\partial(x,y)}{\partial(u,v)}\right)du\wedge dv.$$

## 2. Dạng đóng, dạng khớp và Bổ đề Poincaré

> [!def] Dạng đóng và dạng khớp (Closed and Exact forms)
> Cho $U \subset \mathbb R^n$ mở và $\omega \in \mathcal A^k(U)$ ($k \ge 1$):
> 1. $\omega$ được gọi là **dạng đóng** (closed form) trên $U$ nếu $d\omega = 0$.
> 2. $\omega$ được gọi là **dạng khớp** (exact form) trên $U$ nếu tồn tại một $(k-1)$-dạng trơn $\alpha \in \mathcal A^{k-1}(U)$ sao cho $\omega = d\alpha$. Khi đó $\alpha$ được gọi là một **dạng thế** (hay **nguyên hàm vi phân**) của $\omega$; riêng trường hợp $k=1$ ($\omega = df$), hàm $f \in \mathcal A^0(U)$ được gọi là **hàm thế** (scalar potential) của $\omega$.

> [!prp] Quan hệ giữa dạng khớp và dạng đóng
> Mọi dạng khớp trên tập mở $U \subset \mathbb R^n$ đều là dạng đóng.

> [!prf]
> Nếu $\omega \in \mathcal A^k(U)$ là dạng khớp theo **Định nghĩa Dạng đóng và dạng khớp (Closed and Exact forms)**, tồn tại $\alpha \in \mathcal A^{k-1}(U)$ sao cho $\omega = d\alpha$. Áp dụng tính chất $d^2 = 0$ trong **Mệnh đề Tính chất của đạo hàm ngoài** *(4)*, ta được $d\omega = d(d\alpha) = 0$, tức $\omega$ là dạng đóng.

> [!rem] Chiều ngược lại và điều kiện hình học của miền
> Chiều ngược lại không đúng trên miền tùy ý: chẳng hạn trên miền thủng $U = \mathbb R^2 \setminus \{\vec 0\}$, $1$-dạng $\omega = \dfrac{-y\,dx + x\,dy}{x^2+y^2}$ thỏa mãn $d\omega = 0$ nhưng không tồn tại hàm thế trơn $f$ trên toàn $U$ vì tích phân của $\omega$ dọc đường tròn đơn vị bằng $2\pi \ne 0$. Tuy nhiên, nếu $U$ là miền hình sao thì mọi dạng đóng trên $U$ đều là dạng khớp.

> [!def] Miền hình sao (Star-shaped domain)
> Tập mở $U \subset \mathbb R^n$ được gọi là **miền hình sao** (star-shaped domain) đối với tâm $\vec x_0 \in U$ nếu với mọi $\vec x \in U$, toàn bộ đoạn thẳng nối $\vec x_0$ với $\vec x$ đều nằm trọn trong $U$, tức là
> $$\vec x_0 + t(\vec x - \vec x_0) \in U \qquad (\forall t \in [0,1]).$$
> Đặc biệt, mọi tập mở lồi (như toàn không gian $\mathbb R^n$ hay quả cầu mở $B(\vec x_0, r)$) đều là miền hình sao. Bằng phép tịnh tiến tọa độ, ta thường chọn tâm $\vec x_0 = \vec 0$, khi đó $t\vec x \in U$ với mọi $\vec x \in U$ và $t \in [0,1]$.

> [!lem] Bổ đề Poincaré (Poincaré Lemma)
> Cho $U \subset \mathbb R^n$ là miền hình sao đối với gốc tọa độ $\vec 0$. Khi đó mọi dạng đóng $\omega \in \mathcal A^k(U)$ ($k \ge 1$) đều là dạng khớp trên $U$. Cụ thể trong $\mathbb R^3$:
> 1. *Trường hợp $1$-dạng ($k=1$):* Nếu $\omega = P\,dx + Q\,dy + R\,dz \in \mathcal A^1(U)$ thỏa mãn $d\omega = 0$, thì hàm số $f \in \mathcal A^0(U)$ xác định bởi tích phân dọc tia
> $$f(x,y,z) := \int_0^1 \Big[x\,P(tx, ty, tz) + y\,Q(tx, ty, tz) + z\,R(tx, ty, tz)\Big]\,dt$$
> là một hàm thế của $\omega$ trên $U$, tức là $df = \omega$.
> 2. *Trường hợp $2$-dạng ($k=2$):* Nếu $\omega = P\,dy\wedge dz + Q\,dz\wedge dx + R\,dx\wedge dy \in \mathcal A^2(U)$ thỏa mãn $d\omega = 0$, thì $1$-dạng $\alpha = \alpha_1\,dx + \alpha_2\,dy + \alpha_3\,dz \in \mathcal A^1(U)$ xác định bởi
> $$\begin{aligned}
> \alpha_1(x,y,z) &:= \int_0^1 t\Big[z\,Q(tx,ty,tz) - y\,R(tx,ty,tz)\Big]\,dt, \\
> \alpha_2(x,y,z) &:= \int_0^1 t\Big[x\,R(tx,ty,tz) - z\,P(tx,ty,tz)\Big]\,dt, \\
> \alpha_3(x,y,z) &:= \int_0^1 t\Big[y\,P(tx,ty,tz) - x\,Q(tx,ty,tz)\Big]\,dt
> \end{aligned}$$
> là một dạng thế của $\omega$ trên $U$, tức là $d\alpha = \omega$.

> [!prf]
> *Chứng minh (1).* Vì $U$ hình sao đối với $\vec 0$ và $P, Q, R$ trơn nên $f$ xác định và trơn trên $U$ (cho phép lấy đạo hàm riêng dưới dấu tích phân theo tham số $t$). Khai triển điều kiện $d\omega = 0$ theo **Định nghĩa Đạo hàm ngoài (exterior derivative)**:
> $$d\omega = \left(\frac{\partial R}{\partial y} - \frac{\partial Q}{\partial z}\right)dy\wedge dz + \left(\frac{\partial P}{\partial z} - \frac{\partial R}{\partial x}\right)dz\wedge dx + \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dx\wedge dy = 0,$$
> suy ra $\partial_y P = \partial_x Q$ và $\partial_z P = \partial_x R$. Lấy đạo hàm riêng của $f$ theo biến $x$ (áp dụng **Định lý Quy tắc dây chuyền và Định lý Schwarz** cho hàm hợp tại $(tx, ty, tz)$):
> $$\begin{aligned}
> \frac{\partial f}{\partial x}(x,y,z) &= \int_0^1 \Big[P(tx,ty,tz) + t\big(x\,\partial_x P(tx,ty,tz) + y\,\partial_x Q(tx,ty,tz) + z\,\partial_x R(tx,ty,tz)\big)\Big]\,dt \\
> &= \int_0^1 \Big[P(tx,ty,tz) + t\big(x\,\partial_x P(tx,ty,tz) + y\,\partial_y P(tx,ty,tz) + z\,\partial_z P(tx,ty,tz)\big)\Big]\,dt \\
> &= \int_0^1 \frac{d}{dt}\Big[t\,P(tx,ty,tz)\Big]\,dt = \Big[t\,P(tx,ty,tz)\Big]_{t=0}^{t=1} = P(x,y,z),
> \end{aligned}$$
> trong đó bước cuối sử dụng **Định lý cơ bản của giải tích (Fundamental Theorem of Calculus)**. Tương tự, $\partial_y f = Q$ và $\partial_z f = R$, nên $df = P\,dx + Q\,dy + R\,dz = \omega$.
>
> *Chứng minh (2).* Điều kiện $d\omega = (\partial_x P + \partial_y Q + \partial_z R)\,dx\wedge dy\wedge dz = 0$ tương đương với $\partial_x P + \partial_y Q + \partial_z R = 0$. Tính hệ số của $dy \wedge dz$ trong $d\alpha$, tức là $\partial_y \alpha_3 - \partial_z \alpha_2$:
> $$\begin{aligned}
> \frac{\partial \alpha_3}{\partial y} - \frac{\partial \alpha_2}{\partial z} &= \int_0^1 t\Big[P + ty\,\partial_y P - tx\,\partial_y Q + P + tz\,\partial_z P - tx\,\partial_z R\Big]\,dt \\
> &= \int_0^1 t\Big[2P + t\big(x\,\partial_x P + y\,\partial_y P + z\,\partial_z P\big) - tx\big(\partial_x P + \partial_y Q + \partial_z R\big)\Big]\,dt.
> \end{aligned}$$
> Vì $\partial_x P + \partial_y Q + \partial_z R = 0$, số hạng cuối triệt tiêu; phần còn lại chính là đạo hàm theo $t$ của $t^2 P(tx,ty,tz)$:
> $$\frac{\partial \alpha_3}{\partial y} - \frac{\partial \alpha_2}{\partial z} = \int_0^1 \frac{d}{dt}\Big[t^2 P(tx,ty,tz)\Big]\,dt = \Big[t^2 P(tx,ty,tz)\Big]_{t=0}^{t=1} = P(x,y,z).$$
> Hoàn toàn tương tự, $\partial_z \alpha_1 - \partial_x \alpha_3 = Q$ và $\partial_x \alpha_2 - \partial_y \alpha_1 = R$, suy ra $d\alpha = \omega$.

## 3. Các bài toán ứng dụng điển hình

> [!exm] Bài toán 1: Tích phân $1$-dạng trên đường cong hở và đường cong kín
> Trong $\mathbb R^3$, xét $1$-dạng vi phân
> $$\omega = (2xy + z)\,dx + x^2\,dy + x\,dz.$$
> 1. Kiểm tra tính đóng của $\omega$ trên $\mathbb R^3$.
> 2. Tính tích phân $\displaystyle I_1 = \int_{C_1} \omega$, với $C_1$ là cung xoắn ốc tham số hóa bởi $\vec g(t) = (\cos t, \sin t, t)$ đi từ điểm $A(1,0,0)$ ($t=0$) đến điểm $B(1,0,2\pi)$ ($t=2\pi$).
> 3. Tính tích phân $\displaystyle I_2 = \int_{C_2} \omega$, với $C_2$ là đường tròn đơn vị $x^2 + y^2 = 1$ nằm trong mặt phẳng $z = 0$, định hướng ngược chiều kim đồng hồ.

> [!ans]
> **1. Kiểm tra tính đóng của $\omega$**
> Áp dụng **Định nghĩa Đạo hàm ngoài (exterior derivative)** và **Mệnh đề Đại số các dạng vi phân**:
> $$\begin{aligned}
> d\omega &= d(2xy+z)\wedge dx + d(x^2)\wedge dy + d(x)\wedge dz \\
> &= (2y\,dx + 2x\,dy + dz)\wedge dx + 2x\,dx\wedge dy + dx\wedge dz \\
> &= -2x\,dx\wedge dy - dx\wedge dz + 2x\,dx\wedge dy + dx\wedge dz = 0.
> \end{aligned}$$
> Vậy $\omega$ là một **dạng đóng** trên toàn không gian $\mathbb R^3$ (là một **miền hình sao** đối với gốc tọa độ $\vec 0$).
>
> **2. Tính $I_1$ trên cung hở $C_1$**
> * *Cách 1 (Tính trực tiếp qua pullback):*
>   Với tham số hóa bảo toàn định hướng $\vec g(t) = (\cos t, \sin t, t)$, $t \in [0, 2\pi]$, áp dụng **Mệnh đề Tính chất của pullback**:
>   $$\vec g^*dx = -\sin t\,dt, \qquad \vec g^*dy = \cos t\,dt, \qquad \vec g^*dz = dt.$$
>   Kéo về $\omega$ về đoạn $[0, 2\pi]$ theo **Định nghĩa Pullback**:
>   $$\begin{aligned}
>   \vec g^*\omega &= (2\cos t\sin t + t)(-\sin t\,dt) + \cos^2 t(\cos t\,dt) + \cos t\,dt \\
>   &= \big(-2\sin^2 t\cos t - t\sin t + \cos^3 t + \cos t\big)\,dt.
>   \end{aligned}$$
>   Tính từng tích phân thành phần trên $[0, 2\pi]$:
>   - $\displaystyle\int_0^{2\pi} (-2\sin^2 t\cos t)\,dt = \left[-\frac{2}{3}\sin^3 t\right]_0^{2\pi} = 0$.
>   - Tích phân từng phần cho $\displaystyle\int_0^{2\pi} (-t\sin t)\,dt = \Big[t\cos t - \sin t\Big]_0^{2\pi} = (2\pi - 0) - (0 - 0) = 2\pi$.
>   - $\displaystyle\int_0^{2\pi} (\cos^3 t + \cos t)\,dt = \int_0^{2\pi} (2 - \sin^2 t)\cos t\,dt = \left[2\sin t - \frac{1}{3}\sin^3 t\right]_0^{2\pi} = 0$.
>
>   Cộng các thành phần lại theo **Định nghĩa Tích phân $n$-dạng trên miền**, thu được $I_1 = 2\pi$.
> * *Cách 2 (Dùng hàm thế $f$ và Định lý Stokes):*
>   Vì $d\omega = 0$ trên $\mathbb R^3$, áp dụng **Bổ đề Poincaré (Poincaré Lemma)** *(1)* để tìm hàm thế $f(x,y,z)$:
>   $$\begin{aligned}
>   f(x,y,z) &= \int_0^1 \Big[x(2t^2xy + tz) + y(t^2x^2) + z(tx)\Big]\,dt \\
>   &= \int_0^1 \big(3t^2x^2y + 2txz\big)\,dt = \Big[t^3x^2y + t^2xz\Big]_{t=0}^{t=1} = x^2y + xz.
>   \end{aligned}$$
>   Kiểm tra lại: $df = (2xy+z)\,dx + x^2\,dy + x\,dz = \omega$. Biên có định hướng cảm sinh của cung $C_1$ từ $A$ đến $B$ là $\partial C_1 = \{+B, -A\}$ (**Định nghĩa Biên định hướng cảm sinh (Induced boundary orientation)**). Áp dụng **Định lý Stokes (Stokes' Theorem)**:
>   $$I_1 = \int_{C_1} df = \int_{\partial C_1} f = f(B) - f(A) = f(1, 0, 2\pi) - f(1, 0, 0) = (0 + 2\pi) - 0 = 2\pi.$$
> * *Cách 3 (Đóng kín đường cong và dùng Định lý Stokes):*
>   Gọi $L_{AB}$ là đoạn thẳng nối từ $A(1,0,0)$ đến $B(1,0,2\pi)$, tham số hóa bảo toàn định hướng bởi $\vec h(t) = (1, 0, t)$ với $t \in [0, 2\pi]$. Xét mặt cong $S$ nối $C_1$ với $L_{AB}$, tham số hóa bởi $\vec\Phi(s, t) = (1 - s + s\cos t,\, s\sin t,\, t)$ trên $[0,1]\times[0,2\pi]$. Khi đó đường cong kín $C_1 \cup (-L_{AB})$ là biên định hướng cảm sinh $\partial S$ của $S$. Áp dụng **Định lý Stokes (Stokes' Theorem)** trên $S$ với $d\omega = 0$:
>   $$\int_{C_1}\omega - \int_{L_{AB}}\omega = \int_{\partial S}\omega = \int_S d\omega = 0 \quad\Longrightarrow\quad I_1 = \int_{L_{AB}}\omega.$$
>   Trên đoạn thẳng $L_{AB}$, ta có $\vec h^*dx = 0$, $\vec h^*dy = 0$, $\vec h^*dz = dt$, nên $\vec h^*\omega = 1\,dt$, suy ra
>   $$I_1 = \int_0^{2\pi} 1\,dt = 2\pi.$$
>
> **3. Tính $I_2$ trên đường tròn kín $C_2$**
> * *Cách 1 (Tính trực tiếp qua pullback):*
>   Tham số hóa $C_2$ bảo toàn định hướng bởi $\vec\gamma(t) = (\cos t, \sin t, 0)$, $t \in [0, 2\pi]$. Khi đó $\vec\gamma^*dx = -\sin t\,dt$, $\vec\gamma^*dy = \cos t\,dt$, $\vec\gamma^*dz = 0$, nên
>   $$\vec\gamma^*\omega = (-2\sin^2 t\cos t + \cos^3 t)\,dt.$$
>   Lấy tích phân trên $[0, 2\pi]$ tương tự ý 2, ta được
>   $$I_2 = \int_0^{2\pi} (-2\sin^2 t\cos t + \cos^3 t)\,dt = \left[-\frac{2}{3}\sin^3 t + \sin t - \frac{1}{3}\sin^3 t\right]_0^{2\pi} = 0.$$
> * *Cách 2 (Dùng hàm thế $f$ và Định lý Stokes):*
>   Vì $C_2$ là đường cong kín ($\partial C_2 = \varnothing$, điểm đầu và điểm cuối trùng nhau tại $A(1,0,0)$), sử dụng hàm thế $f(x,y,z) = x^2y + xz$ từ ý 2:
>   $$I_2 = \int_{C_2} df = f(1,0,0) - f(1,0,0) = 0.$$
> * *Cách 3 (Dùng Định lý Stokes trên hình tròn phẳng):*
>   Đường tròn $C_2$ là biên định hướng cảm sinh $\partial D$ của đĩa tròn phẳng $D = \{(x,y,0) \in \mathbb R^3 : x^2 + y^2 \le 1\}$ định hướng hướng lên (theo $dx \wedge dy$). Áp dụng **Định lý Stokes (Stokes' Theorem)** với $d\omega = 0$:
>   $$I_2 = \int_{\partial D}\omega = \int_D d\omega = \int_D 0 = 0.$$

> [!exm] Bài toán 2: Tích phân $2$-dạng trên mặt hở và mặt đóng
> Trong $\mathbb R^3$, xét $2$-dạng vi phân
> $$\omega = y\,dy\wedge dz - x\,dz\wedge dx + dx\wedge dy.$$
> 1. Kiểm tra tính đóng của $\omega$ trên $\mathbb R^3$.
> 2. Tính tích phân $\displaystyle J_1 = \int_S \omega$, trong đó $S$ là phần mặt paraboloid $z = 1 - x^2 - y^2$ với $z \ge 0$, định hướng sao cho pháp tuyến hướng lên trên (tức phép chiếu xuống mặt phẳng $Oxy$ bảo toàn định hướng $dx \wedge dy$).
> 3. Tính tích phân $\displaystyle J_2 = \int_\Sigma \omega$, trong đó $\Sigma$ là mặt đóng giới hạn khối đặc $\Omega = \{(x,y,z) \in \mathbb R^3 : x^2 + y^2 + z \le 1,\ z \ge 0\}$, định hướng hướng ra ngoài khối $\Omega$.

> [!ans]
> **1. Kiểm tra tính đóng của $\omega$**
> Áp dụng **Định nghĩa Đạo hàm ngoài (exterior derivative)** và **Bổ đề Đổi dấu khi hoán đổi chỉ số**:
> $$d\omega = dy\wedge dy\wedge dz - dx\wedge dz\wedge dx + d(1)\wedge dx\wedge dy = 0 - 0 + 0 = 0.$$
> Vậy $\omega$ là một **dạng đóng** trên $\mathbb R^3$.
>
> **2. Tính $J_1$ trên mặt hở $S$**
> * *Cách 1 (Tính trực tiếp qua pullback):*
>   Tham số hóa $S$ bảo toàn định hướng bằng đồ thị $\vec g(x, y) = (x, y, 1 - x^2 - y^2)$ trên đĩa tròn đóng $D = \{(x,y) \in \mathbb R^2 : x^2 + y^2 \le 1\}$ định hướng chuẩn $dx \wedge dy$. Tính vi phân pullback của $z$:
>   $$\vec g^*dz = d(1 - x^2 - y^2) = -2x\,dx - 2y\,dy.$$
>   Áp dụng **Mệnh đề Tính chất của pullback** và **Mệnh đề Đại số các dạng vi phân**:
>   $$\begin{aligned}
>   \vec g^*(dy\wedge dz) &= dy \wedge (-2x\,dx - 2y\,dy) = -2x\,dy\wedge dx = 2x\,dx\wedge dy, \\
>   \vec g^*(dz\wedge dx) &= (-2x\,dx - 2y\,dy) \wedge dx = -2y\,dy\wedge dx = 2y\,dx\wedge dy, \\
>   \vec g^*(dx\wedge dy) &= dx\wedge dy.
>   \end{aligned}$$
>   Thay vào $\vec g^*\omega$:
>   $$\vec g^*\omega = y(2x\,dx\wedge dy) - x(2y\,dx\wedge dy) + dx\wedge dy = (2xy - 2xy + 1)\,dx\wedge dy = dx\wedge dy.$$
>   Do đó, theo **Định nghĩa Tích phân $n$-dạng trên miền**:
>   $$J_1 = \int_D \vec g^*\omega = \iint_D 1\,dx\,dy = \operatorname{Area}(D) = \pi.$$
> * *Cách 2 (Đóng kín mặt bằng đáy phẳng và dùng Định lý Stokes):*
>   Gọi $D_0 = \{(x,y,0) \in \mathbb R^3 : x^2 + y^2 \le 1\}$ là đĩa đáy nằm trong mặt phẳng $z = 0$ được định hướng hướng lên trên (tham số hóa bảo toàn định hướng bởi $\vec\iota(x,y) = (x,y,0)$ với $(x,y) \in D$). Khi đó mặt đáy với định hướng hướng ra ngoài khối $\Omega$ (hướng xuống dưới) là $-D_0$, và biên có định hướng cảm sinh của khối $\Omega$ là $\partial\Omega = S \cup (-D_0)$. Áp dụng **Định lý Stokes (Stokes' Theorem)** trên khối $3$ chiều $\Omega$ với $d\omega = 0$:
>   $$\int_S \omega - \int_{D_0}\omega = \int_{\partial\Omega}\omega = \int_\Omega d\omega = 0 \quad\Longrightarrow\quad J_1 = \int_{D_0}\omega.$$
>   Trên mặt phẳng đáy $D_0$, vì $\vec\iota^*dz = d(0) = 0$ nên $\vec\iota^*(dy\wedge dz) = 0$, $\vec\iota^*(dz\wedge dx) = 0$ và $\vec\iota^*\omega = dx\wedge dy$. Vậy
>   $$J_1 = \int_D \vec\iota^*\omega = \iint_D 1\,dx\,dy = \pi.$$
> * *Cách 3 (Dùng dạng thế $\alpha$ và Định lý Stokes):*
>   Vì $d\omega = 0$ trên $\mathbb R^3$, áp dụng **Bổ đề Poincaré (Poincaré Lemma)** *(2)* với $P(x,y,z) = y$, $Q(x,y,z) = -x$, $R(x,y,z) = 1$ để tìm $1$-dạng thế $\alpha = \alpha_1\,dx + \alpha_2\,dy + \alpha_3\,dz$:
>   $$\begin{aligned}
>   \alpha_1(x,y,z) &= \int_0^1 t\big[z(-tx) - y(1)\big]\,dt = \int_0^1 (-t^2xz - ty)\,dt = -\frac{1}{3}xz - \frac{1}{2}y, \\
>   \alpha_2(x,y,z) &= \int_0^1 t\big[x(1) - z(ty)\big]\,dt = \int_0^1 (tx - t^2yz)\,dt = \frac{1}{2}x - \frac{1}{3}yz, \\
>   \alpha_3(x,y,z) &= \int_0^1 t\big[y(ty) - x(-tx)\big]\,dt = \int_0^1 t^2(x^2 + y^2)\,dt = \frac{1}{3}(x^2 + y^2).
>   \end{aligned}$$
>   Kiểm tra lại bằng **Định nghĩa Đạo hàm ngoài (exterior derivative)**:
>   $$\begin{aligned}
>   d\alpha &= \left(\frac{\partial\alpha_3}{\partial y} - \frac{\partial\alpha_2}{\partial z}\right)dy\wedge dz + \left(\frac{\partial\alpha_1}{\partial z} - \frac{\partial\alpha_3}{\partial x}\right)dz\wedge dx + \left(\frac{\partial\alpha_2}{\partial x} - \frac{\partial\alpha_1}{\partial y}\right)dx\wedge dy \\
>   &= \left(\frac{2}{3}y + \frac{1}{3}y\right)dy\wedge dz + \left(-\frac{1}{3}x - \frac{2}{3}x\right)dz\wedge dx + \left(\frac{1}{2} + \frac{1}{2}\right)dx\wedge dy = \omega.
>   \end{aligned}$$
>   Biên có định hướng cảm sinh $\partial S$ của mặt paraboloid $S$ (định hướng hướng lên) là đường tròn đơn vị $x^2 + y^2 = 1$ trong mặt phẳng $z = 0$, định hướng ngược chiều kim đồng hồ, tham số hóa bảo toàn định hướng bởi $\vec\gamma(t) = (\cos t, \sin t, 0)$ với $t \in [0, 2\pi]$. Áp dụng **Định lý Stokes (Stokes' Theorem)**:
>   $$J_1 = \int_S d\alpha = \int_{\partial S} \alpha = \int_0^{2\pi} \vec\gamma^*\alpha.$$
>   Kéo về $\alpha$ qua $\vec\gamma(t) = (\cos t, \sin t, 0)$ (với $\vec\gamma^*dx = -\sin t\,dt$, $\vec\gamma^*dy = \cos t\,dt$, $\vec\gamma^*dz = 0$ và $z = 0$):
>   $$\vec\gamma^*\alpha = \left(-\frac{1}{2}\sin t\right)(-\sin t\,dt) + \left(\frac{1}{2}\cos t\right)(\cos t\,dt) + \frac{1}{3}(0) = \frac{1}{2}(\sin^2 t + \cos^2 t)\,dt = \frac{1}{2}\,dt.$$
>   Suy ra
>   $$J_1 = \int_0^{2\pi} \frac{1}{2}\,dt = \pi.$$
>
> **3. Tính $J_2$ trên mặt đóng $\Sigma$**
> * *Cách 1 (Cộng trực tiếp từng mảnh mặt):*
>   Phân tách mặt đóng $\Sigma$ thành hai mảnh định hướng $\Sigma = S \cup (-D_0)$. Sử dụng kết quả đã tính ở ý 2:
>   $$J_2 = \int_S \omega - \int_{D_0}\omega = \pi - \pi = 0.$$
> * *Cách 2 (Dùng Định lý Stokes trên khối $\Omega$):*
>   Vì $\Sigma = \partial\Omega$ là biên định hướng cảm sinh của khối compact $\Omega \subset \mathbb R^3$, áp dụng **Định lý Stokes (Stokes' Theorem)** với $d\omega = 0$:
>   $$J_2 = \int_{\partial\Omega}\omega = \int_\Omega d\omega = \int_\Omega 0 = 0.$$
> * *Cách 3 (Dùng dạng thế $\alpha$ và Định lý Stokes trên mặt không biên):*
>   Vì $\Sigma$ là mặt đóng ($\partial\Sigma = \varnothing$), thay $\omega = d\alpha$ với $1$-dạng thế $\alpha$ đã tìm ở ý 2 và áp dụng **Định lý Stokes (Stokes' Theorem)**:
>   $$J_2 = \int_\Sigma d\alpha = \int_{\partial\Sigma} \alpha = 0.$$