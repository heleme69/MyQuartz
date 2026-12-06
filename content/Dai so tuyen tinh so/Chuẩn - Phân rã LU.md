
# Số dấu phẩy động

> [!def] Dãy số dấu phẩy động
> Các số dương biểu diễn được trong dấu phẩy động nhị phân gồm hai nhóm. Nhóm **dưới chuẩn** (subnormal) trải trên $[0,\mathrm{UFL}]$ cách đều nhau với khoảng cách $\Delta_{\mathrm{sub}}$. Nhóm **chuẩn** bắt đầu từ mức tràn dưới $\mathrm{UFL}$ (số chuẩn dương nhỏ nhất) với cùng khoảng cách $\Delta_{\mathrm{sub}}$, và khoảng cách nhân đôi mỗi khi số mũ tăng thêm $1$: trong $[2^e,2^{e+1})$ khoảng cách giữa hai số liền kề là $2^e\varepsilon_{\mathrm{mach}}$, trong đó $\varepsilon_{\mathrm{mach}}$ là khoảng cách ngay sau $1$. Mức tràn trên $\mathrm{OFL}$ là số hữu hạn dương lớn nhất. Các số âm đối xứng.

> [!prp] Sai số làm tròn
> Với phép làm tròn đến số gần nhất, đặt $u=\varepsilon_{\mathrm{mach}}/2$. Nếu $z\neq0$ được làm tròn thành số chuẩn và không tràn thì
> $$\frac{|\mathrm{fl}(z)-z|}{|z|}\le u,\quad\text{tức }\ \mathrm{fl}(z)=z(1+\delta),\ |\delta|\le u.$$
> Trong miền dưới chuẩn, chỉ có cận sai số tuyệt đối $|\mathrm{fl}(z)-z|\le\frac12\Delta_{\mathrm{sub}}$, và không tồn tại cận tương đối đều.

> [!prf]
> Giả sử $2^e\le|z|<2^{e+1}$. Khoảng cách giữa hai số liền kề quanh $z$ là $2^e\varepsilon_{\mathrm{mach}}$, và làm tròn đến số gần nhất sai lệch không quá nửa khoảng cách đó:
> $$|\mathrm{fl}(z)-z|\le\tfrac12\,2^e\varepsilon_{\mathrm{mach}}\le\tfrac12\varepsilon_{\mathrm{mach}}|z|=u|z|.$$
> Trong miền dưới chuẩn các số cách nhau $\Delta_{\mathrm{sub}}$, nên sai số tuyệt đối không quá $\frac12\Delta_{\mathrm{sub}}$. Cận tương đối không đều: $z=\Delta_{\mathrm{sub}}/4$ làm tròn về $0$ với sai số tương đối bằng $1$.

# Chuẩn vector và chuẩn ma trận

> [!def] Chuẩn vector
> **Chuẩn vector** là hàm $\|\cdot\|:\mathbb R^n\to\mathbb R$ thỏa, với mọi $x,y\in\mathbb R^n$ và $\alpha\in\mathbb R$:
> $$\|x\|\ge0,\qquad\|x\|=0\iff x=0,\qquad\|\alpha x\|=|\alpha|\,\|x\|,\qquad\|x+y\|\le\|x\|+\|y\|.$$
> Tính chất cuối là **bất đẳng thức tam giác**. Với $1\le p<\infty$, **$p$-chuẩn** là $\|x\|_p=\big(\sum_i|x_i|^p\big)^{1/p}$; các trường hợp thường dùng là
> $$\|x\|_1=\sum_i|x_i|,\qquad\|x\|_2=\Big(\sum_i|x_i|^2\Big)^{1/2},\qquad\|x\|_\infty=\max_i|x_i|.$$

> [!prp] Bất đẳng thức Cauchy–Schwarz
> $|x^Ty|\le\|x\|_2\|y\|_2$ với mọi $x,y\in\mathbb R^n$.

> [!prf]
> Nếu $y=0$ thì hiển nhiên. Với $y\neq0$ và mọi $t\in\mathbb R$,
> $$0\le\|x-ty\|_2^2=\|x\|_2^2-2t\,x^Ty+t^2\|y\|_2^2.$$
> Chọn $t=x^Ty/\|y\|_2^2$:
> $$0\le\|x\|_2^2-\frac{(x^Ty)^2}{\|y\|_2^2}\ \Longrightarrow\ (x^Ty)^2\le\|x\|_2^2\|y\|_2^2.$$

> [!prp] Các chuẩn thường dùng
> $\|\cdot\|_1$, $\|\cdot\|_2$ và $\|\cdot\|_\infty$ là chuẩn.

> [!prf]
> Ba tính chất đầu (không âm, xác định, thuần nhất) đọc trực tiếp từ định nghĩa. Với bất đẳng thức tam giác: $\sum_i|x_i+y_i|\le\sum_i|x_i|+\sum_i|y_i|$ cho $\|\cdot\|_1$, và $\max_i|x_i+y_i|\le\max_i|x_i|+\max_i|y_i|$ cho $\|\cdot\|_\infty$. Với $\|\cdot\|_2$, dùng **Bất đẳng thức Cauchy–Schwarz**:
> $$\|x+y\|_2^2=\|x\|_2^2+2x^Ty+\|y\|_2^2\le\|x\|_2^2+2\|x\|_2\|y\|_2+\|y\|_2^2=(\|x\|_2+\|y\|_2)^2.$$

> [!rem] $p$-chuẩn tổng quát
> Với mọi $1\le p<\infty$, $\|\cdot\|_p$ là chuẩn (bất đẳng thức tam giác khi đó là bất đẳng thức Minkowski). Ta chỉ chứng minh ba trường hợp trên.

> [!def] Hình cầu và mặt cầu đơn vị
> **Mặt cầu đơn vị** là $S_p=\{x:\|x\|_p=1\}$. **Hình cầu đơn vị mở** là $\{x:\|x\|_p<1\}$ và **hình cầu đơn vị đóng** là $S_p\cup\{x:\|x\|_p<1\}=\{x:\|x\|_p\le1\}$.

> [!prp] Tính lồi của hình cầu đơn vị
> Hình cầu đơn vị đóng và hình cầu đơn vị mở đều là tập lồi, còn mặt cầu $S_p$ nói chung không lồi.

> [!prf]
> Cho $t\in[0,1]$. Nếu $\|x\|\le1$, $\|y\|\le1$ thì
> $$\|tx+(1-t)y\|\le t\|x\|+(1-t)\|y\|\le t+(1-t)=1.$$
> Nếu $\|x\|<1$, $\|y\|<1$ thì vế giữa $t\|x\|+(1-t)\|y\|<t+(1-t)=1$ (ít nhất một trong hai trọng số dương), nên bất đẳng thức cuối cùng là chặt.
>
> Mặt cầu không lồi: nếu $x\in S_p$ thì $-x\in S_p$, nhưng trung điểm của chúng là $0$ có $\|0\|=0<1$, không thuộc $S_p$.

> [!def] Chuẩn ma trận và chuẩn Frobenius
> **Chuẩn trên $\mathbb R^{m\times n}$** thỏa bốn tính chất giống chuẩn vector. Ví dụ là **chuẩn Frobenius**
> $$\|A\|_F=\Big(\sum_{i,j}a_{ij}^2\Big)^{1/2}=\|\mathrm{vec}(A)\|_2,$$
> với $\mathrm{vec}(A)$ xếp các cột của $A$ thành một vector. Nó là chuẩn vì $\mathrm{vec}$ là ánh xạ tuyến tính song ánh và $\|\cdot\|_2$ là chuẩn.

> [!def] Chuẩn cảm sinh
> Một vector $p$-chuẩn cảm sinh **chuẩn ma trận**
> $$\|A\|_p=\max_{x\in S_p}\|Ax\|_p=\max_{x\neq0}\frac{\|Ax\|_p}{\|x\|_p}.$$
> Giá trị max đạt được vì $S_p$ compact và $x\mapsto\|Ax\|_p$ liên tục; vậy luôn tồn tại $x_\star\in S_p$ với $\|Ax_\star\|_p=\|A\|_p$.

> [!prp] Tính chất của chuẩn cảm sinh
> $\|\cdot\|_p$ cảm sinh là một chuẩn trên $\mathbb R^{m\times n}$, và với mọi $x$ và mọi $A,B$ nhân được:
> $$\|Ax\|_p\le\|A\|_p\|x\|_p,\qquad\|AB\|_p\le\|A\|_p\|B\|_p.$$

> [!prf]
> Với $x\neq0$, $x/\|x\|_p\in S_p$ nên $\|A(x/\|x\|_p)\|_p\le\|A\|_p$, tức $\|Ax\|_p\le\|A\|_p\|x\|_p$ (và hiển nhiên khi $x=0$). Do đó $\|ABx\|_p\le\|A\|_p\|Bx\|_p\le\|A\|_p\|B\|_p\|x\|_p$; lấy max trên $S_p$ cho $\|AB\|_p\le\|A\|_p\|B\|_p$.
>
> Chuẩn: $\|A\|_p\ge0$, và $\|A\|_p=0$ khi và chỉ khi $Ax=0$ với mọi $x$, tức $A=0$. $\|\alpha A\|_p=|\alpha|\|A\|_p$ hiển nhiên. Với tổng: $\|(A+B)x\|_p\le\|Ax\|_p+\|Bx\|_p\le(\|A\|_p+\|B\|_p)\|x\|_p$ với $x\in S_p$.

> [!prp] Chuẩn một và chuẩn vô cùng đọc từ phần tử
> $$\|A\|_1=\max_j\sum_i|a_{ij}|\ \ (\text{tổng cột lớn nhất}),\qquad\|A\|_\infty=\max_i\sum_j|a_{ij}|\ \ (\text{tổng hàng lớn nhất}).$$

> [!prf]
> Chuẩn một: đặt $c_j=\sum_i|a_{ij}|$. Với mọi $x$,
> $$\|Ax\|_1=\sum_i\Big|\sum_ja_{ij}x_j\Big|\le\sum_j|x_j|\sum_i|a_{ij}|=\sum_jc_j|x_j|\le\big(\max_jc_j\big)\|x\|_1.$$
> Nếu $j^\ast$ đạt cực đại thì $x=e_{j^\ast}$ cho $\|Ax\|_1=c_{j^\ast}\|x\|_1$, nên $\|A\|_1=\max_jc_j$.
>
> Chuẩn vô cùng: đặt $r_i=\sum_j|a_{ij}|$. Với mọi $x$, $|(Ax)_i|\le\sum_j|a_{ij}||x_j|\le r_i\|x\|_\infty$, nên $\|Ax\|_\infty\le(\max_ir_i)\|x\|_\infty$. Nếu $i^\ast$ đạt cực đại, chọn $x_j=\mathrm{sgn}(a_{i^\ast j})$ (với $\|x\|_\infty=1$), khi đó $(Ax)_{i^\ast}=r_{i^\ast}$, nên dấu bằng xảy ra.

> [!obs] Chuẩn Frobenius khác chuẩn hai cảm sinh
> Với $A=I_n$: $\|I\|_F=\sqrt n$ còn $\|I\|_2=\max_{\|x\|_2=1}\|x\|_2=1$. Vậy chuẩn Frobenius nói chung khác chuẩn hai cảm sinh.

# Số điều kiện của hàm vector

> [!def] Số điều kiện tương đối
> Cho $F:\mathbb R^n\to\mathbb R^m$ và $x\neq0$ với $F(x)\neq0$. **Số điều kiện tương đối** của $F$ tại $x$ (theo chuẩn hai) là mức khuếch đại tối đa, ở bậc nhất, của nhiễu tương đối đầu vào:
> $$\kappa_{\mathrm{rel}}(F,x)=\lim_{\epsilon\to0^+}\ \sup_{0<\|\delta x\|_2\le\epsilon\|x\|_2}\frac{\|F(x+\delta x)-F(x)\|_2/\|F(x)\|_2}{\|\delta x\|_2/\|x\|_2}.$$
> **Ma trận Jacobi** của $F$ là $J_F(x)=\big(\partial F_i/\partial x_j(x)\big)_{ij}\in\mathbb R^{m\times n}$. Nếu $F$ khả vi thì $F(x+\delta x)-F(x)=J_F(x)\delta x+o(\|\delta x\|_2)$.

> [!prp] Số điều kiện qua ma trận Jacobi
> Nếu $F$ khả vi tại $x$ thì
> $$\kappa_{\mathrm{rel}}(F,x)=\|J_F(x)\|_2\,\frac{\|x\|_2}{\|F(x)\|_2}.$$
> Đây là dạng vector của $|f'(x)|\,|x|/|f(x)|$ cho hàm một biến.

> [!prf]
> Viết $F(x+\delta x)-F(x)=J\delta x+r(\delta x)$ với $J=J_F(x)$. Với $\|\delta x\|_2\le\epsilon\|x\|_2$, ta có $\|r(\delta x)\|_2/\|\delta x\|_2\le\eta(\epsilon)$ với $\eta(\epsilon)\to0$ khi $\epsilon\to0$ (định nghĩa của $o(\|\delta x\|_2)$). Do đó
> $$\Big|\frac{\|F(x+\delta x)-F(x)\|_2}{\|\delta x\|_2}-\frac{\|J\delta x\|_2}{\|\delta x\|_2}\Big|\le\eta(\epsilon).$$
> Tỉ số $\|J\delta x\|_2/\|\delta x\|_2$ không đổi khi nhân $\delta x$ với một số dương, nên $\sup_{0<\|\delta x\|_2\le\epsilon\|x\|_2}$ của nó đúng bằng $\|J\|_2$ với mọi $\epsilon$. Vậy $\sup\|F(x+\delta x)-F(x)\|_2/\|\delta x\|_2$ nằm trong $[\|J\|_2-\eta(\epsilon),\|J\|_2+\eta(\epsilon)]$ và tiến tới $\|J\|_2$ khi $\epsilon\to0$. Nhân với $\|x\|_2/\|F(x)\|_2$.

> [!prp] Độ nhạy của ánh xạ tuyến tính
> Với $F(x)=Ax$, $A\in\mathbb R^{m\times n}$: $J_F\equiv A$ và, **chính xác** (không có số hạng bậc cao),
> $$\kappa_{\mathrm{rel}}(F,x)=\|A\|_2\frac{\|x\|_2}{\|Ax\|_2}.$$
> Trường hợp xấu nhất theo $x\neq0$ là
> $$\sup_{x\neq0}\kappa_{\mathrm{rel}}(F,x)=\|A\|_2\Big(\min_{x\neq0}\frac{\|Ax\|_2}{\|x\|_2}\Big)^{-1}.$$
> Nếu $A$ thiếu hạng thì gain nhỏ nhất bằng $0$ và số điều kiện xấu nhất là $+\infty$. Nếu $A$ vuông khả nghịch thì gain nhỏ nhất bằng $1/\|A^{-1}\|_2$.

> [!prf]
> Vì $F_i(x)=\sum_ja_{ij}x_j$ nên $\partial F_i/\partial x_j=a_{ij}$, tức $J_F=A$. Do $F$ tuyến tính, nhiễu đầu ra là $A\delta x$ đúng, không có phần dư, và công thức suy từ **Số điều kiện qua ma trận Jacobi**. Lấy sup theo $x\neq0$:
> $$\sup_x\|A\|_2\frac{\|x\|_2}{\|Ax\|_2}=\|A\|_2\Big(\inf_{x\neq0}\frac{\|Ax\|_2}{\|x\|_2}\Big)^{-1}.$$
> Nếu $A$ thiếu hạng, có $x\neq0$ với $Ax=0$ nên inf bằng $0$. Nếu $A$ khả nghịch, đặt $y=Ax$, $x=A^{-1}y$:
> $$\min_{x\neq0}\frac{\|Ax\|_2}{\|x\|_2}=\min_{y\neq0}\frac{\|y\|_2}{\|A^{-1}y\|_2}=\Big(\max_{y\neq0}\frac{\|A^{-1}y\|_2}{\|y\|_2}\Big)^{-1}=\frac1{\|A^{-1}\|_2}.$$

> [!def] Số điều kiện của ma trận
> Với $A$ vuông khả nghịch, **số điều kiện** là $\kappa(A)=\kappa_2(A)=\|A\|_2\|A^{-1}\|_2$; với $A$ suy biến đặt $\kappa(A)=+\infty$. Đây là số điều kiện xấu nhất của ánh xạ $x\mapsto Ax$.

> [!prp] Cận độ nhạy của phép nhân ma trận
> Cho $A$ khả nghịch, $y=Ax$ và $y+\delta y=A(x+\delta x)$ với $x\neq0$. Khi đó
> $$\frac{\|\delta y\|_2}{\|y\|_2}\le\kappa(A)\frac{\|\delta x\|_2}{\|x\|_2},$$
> và tồn tại $x,\delta x$ để dấu bằng xảy ra.

> [!prf]
> Do tuyến tính, $\delta y=A\delta x$ và $y=Ax$, nên $\dfrac{\|\delta y\|_2}{\|y\|_2}=\dfrac{\|A\delta x\|_2}{\|Ax\|_2}\le\|A\|_2\dfrac{\|\delta x\|_2}{\|Ax\|_2}$. Từ $x=A^{-1}y$ ta có $\|x\|_2\le\|A^{-1}\|_2\|y\|_2$, tức $\|Ax\|_2=\|y\|_2\ge\|x\|_2/\|A^{-1}\|_2$. Kết hợp:
> $$\frac{\|\delta y\|_2}{\|y\|_2}\le\|A\|_2\|A^{-1}\|_2\frac{\|\delta x\|_2}{\|x\|_2}.$$
> Dấu bằng: hai bất đẳng thức dùng đều đạt được. Tồn tại $\delta x$ với $\|A\delta x\|_2=\|A\|_2\|\delta x\|_2$ (max của chuẩn cảm sinh đạt được), và tồn tại $\tilde y$ với $\|A^{-1}\tilde y\|_2=\|A^{-1}\|_2\|\tilde y\|_2$; đặt $x=A^{-1}\tilde y$ thì $\|Ax\|_2=\|x\|_2/\|A^{-1}\|_2$. Hai lựa chọn $x$ và $\delta x$ độc lập nhau nên cả hai cận cùng chặt.

# Ma trận trực giao

> [!def] Ma trận trực giao
> $Q\in\mathbb R^{n\times n}$ là **trực giao** nếu $Q^TQ=QQ^T=I$, tức $Q^{-1}=Q^T$. Các cột $q_1,\dots,q_n$ của $Q$ tạo cơ sở trực chuẩn: $q_i^Tq_j=1$ nếu $i=j$ và $0$ nếu $i\neq j$.

> [!prp] Tính chất của ma trận trực giao
> Nếu $Q$ trực giao thì $\|Qx\|_2=\|x\|_2$ với mọi $x$, $\|Q\|_2=\|Q^{-1}\|_2=1$ (nên $\kappa(Q)=1$), và $Q^T$ cũng như tích hai ma trận trực giao đều trực giao.

> [!prf]
> $\|Qx\|_2^2=x^TQ^TQx=x^Tx$. Từ đó $\|Q\|_2=1$, và $Q^{-1}=Q^T$ trực giao nên $\|Q^{-1}\|_2=1$. $(Q^T)^TQ^T=QQ^T=I$, và $(PQ)^T(PQ)=Q^TP^TPQ=Q^TQ=I$ (tương tự $PQ(PQ)^T=I$).

# Phân rã giá trị kỳ dị

> [!def] Phân rã giá trị kỳ dị
> Mọi $A\in\mathbb R^{n\times n}$ có **SVD** $A=USV^T=\sum_{i=1}^n\sigma_iu_iv_i^T$ với $U=[u_1\cdots u_n]$, $V=[v_1\cdots v_n]$ trực giao và $S=\mathrm{diag}(\sigma_1,\dots,\sigma_n)$, $\sigma_1\ge\cdots\ge\sigma_n\ge0$. Các $\sigma_i$ là **giá trị kỳ dị**, các $v_i$ ($u_i$) là vector kỳ dị phải (trái). Từ $AV=US$, $Av_i=\sigma_iu_i$.

> [!thm] Tồn tại SVD
> Mọi $A\in\mathbb R^{n\times n}$ đều có SVD.

> [!prf]
> Quy nạp theo $n$. Nếu $A=0$, lấy $S=0$, $U=V=I$ (kể cả $n=1$). Giả sử $A\neq0$.
>
> Chọn $v_1\in S_2$ với $\|Av_1\|_2=\|A\|_2=:\sigma_1>0$ (max đạt được) và đặt $u_1=Av_1/\sigma_1$.
>
> **Bước chính**: với mọi $w\perp v_1$ thì $u_1^TAw=0$. Thật vậy, với $t\in\mathbb R$, $\|v_1+tw\|_2^2=1+t^2\|w\|_2^2$ nên $\|A(v_1+tw)\|_2^2\le\sigma_1^2(1+t^2\|w\|_2^2)$. Khai triển vế trái với $g=(Av_1)^TAw$:
> $$\sigma_1^2+2tg+t^2\|Aw\|_2^2\le\sigma_1^2+\sigma_1^2t^2\|w\|_2^2\ \Longrightarrow\ 2tg\le t^2\big(\sigma_1^2\|w\|_2^2-\|Aw\|_2^2\big).$$
> Chia cho $t>0$ rồi cho $t\to0^+$ được $g\le0$; chia cho $t<0$ (đổi chiều) rồi cho $t\to0^-$ được $g\ge0$. Vậy $g=0$, và $u_1^TAw=g/\sigma_1=0$.
>
> Mở rộng $v_1$ thành cơ sở trực chuẩn $V_1=[v_1\ \tilde V]$ và $u_1$ thành $U_1=[u_1\ \tilde U]$ (trực giao). Khi đó
> $$U_1^TAV_1=\begin{bmatrix}u_1^TAv_1&u_1^TA\tilde V\\\tilde U^TAv_1&\tilde U^TA\tilde V\end{bmatrix}=\begin{bmatrix}\sigma_1&0\\0&A_1\end{bmatrix},\qquad A_1=\tilde U^TA\tilde V\in\mathbb R^{(n-1)\times(n-1)}.$$
> (Phần tử $(1,1)$: $u_1^TAv_1=u_1^T\sigma_1u_1=\sigma_1$; hàng thứ nhất còn lại bằng $0$ theo bước chính vì các cột của $\tilde V$ vuông góc $v_1$; cột thứ nhất còn lại bằng $\sigma_1\tilde U^Tu_1=0$.)
>
> Theo giả thiết quy nạp, $A_1=U_2S_2V_2^T$. Khi đó
> $$A=U_1\begin{bmatrix}1&0\\0&U_2\end{bmatrix}\begin{bmatrix}\sigma_1&0\\0&S_2\end{bmatrix}\begin{bmatrix}1&0\\0&V_2\end{bmatrix}^TV_1^T=USV^T$$
> với $U=U_1\mathrm{diag}(1,U_2)$, $V=V_1\mathrm{diag}(1,V_2)$ trực giao và $S=\mathrm{diag}(\sigma_1,S_2)$. Thứ tự giảm dần: với $y\in\mathbb R^{n-1}$, $\|A_1y\|_2=\|U_1^TAV_1(0,y)^T\|_2=\|AV_1(0,y)^T\|_2\le\|A\|_2\|y\|_2$, nên mọi giá trị kỳ dị của $A_1$ không vượt quá $\|A_1\|_2\le\sigma_1$.

> [!prp] Chuẩn hai và gain nhỏ nhất qua SVD
> Với $A=USV^T$ và $x=\sum_i\alpha_iv_i$ ($\alpha_i=v_i^Tx$):
> $$\|x\|_2^2=\sum_i\alpha_i^2,\qquad Ax=\sum_i\sigma_i\alpha_iu_i,\qquad\|Ax\|_2^2=\sum_i\sigma_i^2\alpha_i^2.$$
> Do đó $\sigma_n\|x\|_2\le\|Ax\|_2\le\sigma_1\|x\|_2$, đạt tại $x=v_n$ và $x=v_1$:
> $$\|A\|_2=\sigma_1,\qquad\min_{\|x\|_2=1}\|Ax\|_2=\sigma_n.$$

> [!prf]
> Vì $v_i$ trực chuẩn, $\|x\|_2^2=\sum\alpha_i^2$. Từ $Av_i=\sigma_iu_i$ ta có $Ax=\sum\sigma_i\alpha_iu_i$, và vì $u_i$ trực chuẩn, $\|Ax\|_2^2=\sum\sigma_i^2\alpha_i^2$. Với $\sigma_n\le\sigma_i\le\sigma_1$:
> $$\sigma_n^2\sum\alpha_i^2\le\sum\sigma_i^2\alpha_i^2\le\sigma_1^2\sum\alpha_i^2.$$
> Dấu bằng ở cận trên khi $x=v_1$ ($\alpha_1=1$, các $\alpha_i$ khác bằng $0$), ở cận dưới khi $x=v_n$.

> [!prp] Số điều kiện qua giá trị kỳ dị
> $$\kappa(A)=\begin{cases}\sigma_1/\sigma_n,&A\text{ khả nghịch},\\+\infty,&A\text{ suy biến}.\end{cases}$$
> Ngoài ra $\kappa(A)\ge1$, và $\kappa(A)=1$ khi và chỉ khi $A$ là bội số khác $0$ của một ma trận trực giao.

> [!prf]
> $|\det A|=|\det U|\,\det S\,|\det V|=\prod_i\sigma_i$, nên $A$ khả nghịch khi và chỉ khi $\sigma_n>0$. Khi đó $\|A^{-1}\|_2=1/\min_{\|x\|_2=1}\|Ax\|_2=1/\sigma_n$ (đã chứng minh trong **Độ nhạy của ánh xạ tuyến tính**), nên $\kappa(A)=\sigma_1/\sigma_n$. Nếu $\sigma_n=0$ thì $A$ suy biến và $\kappa=+\infty$.
>
> $\sigma_1\ge\sigma_n$ cho $\kappa\ge1$. Dấu bằng $\iff\sigma_1=\sigma_n=:\sigma>0\iff S=\sigma I\iff A=\sigma UV^T$, bội của ma trận trực giao $UV^T$.

> [!obs] Hình học của SVD
> Viết $Ax=USV^Tx$ từ phải sang trái: $\gamma=V^Tx$ là hệ số của $x$ theo cơ sở $v_i$, $z=S\gamma$ co giãn từng hệ số, và $Ax=Uz$ biểu diễn kết quả theo cơ sở $u_i$. Ảnh của mặt cầu đơn vị $S_2$ qua $A$ là một ellipsoid có các bán trục $\sigma_iu_i$. Vì vậy $\kappa(A)$ là tỉ số giữa độ co giãn lớn nhất và nhỏ nhất.

> [!prp] Giá trị kỳ dị là duy nhất, vector kỳ dị thì không
> Các giá trị kỳ dị của $A$ được xác định duy nhất. SVD còn tự do về dấu: thay $(u_i,v_i)$ bằng $(-u_i,-v_i)$ không đổi $\sigma_iu_iv_i^T$. Nếu $\sigma_i=\cdots=\sigma_j$ thì thay $[v_i\cdots v_j]$ bởi $[v_i\cdots v_j]Q$ và $[u_i\cdots u_j]$ bởi $[u_i\cdots u_j]Q$ với $Q$ trực giao bất kỳ cùng cỡ vẫn cho một SVD của $A$. Ví dụ $A=I$ có $A=VIV^T$ với mọi $V$ trực giao.

> [!prf]
> Giá trị kỳ dị: $A^TA=VS^TU^TUSV^T=VS^2V^T$ đồng dạng với $S^2$ nên $\det(tI-A^TA)=\prod_i(t-\sigma_i^2)$, do đó $\{\sigma_i^2\}$ (với bội) được xác định bởi $A$, và $\sigma_i\ge0$ là căn của chúng.
>
> Tự do về dấu: $(-u_i)(-v_i)^T=u_iv_i^T$. Tự do trên khối: nếu $\sigma_i=\cdots=\sigma_j=\sigma$, tổng các số hạng tương ứng là $\sigma\sum_{k=i}^ju_kv_k^T=\sigma U_{\mathrm{blk}}V_{\mathrm{blk}}^T$, và thay bằng $\sigma(U_{\mathrm{blk}}Q)(V_{\mathrm{blk}}Q)^T=\sigma U_{\mathrm{blk}}QQ^TV_{\mathrm{blk}}^T=\sigma U_{\mathrm{blk}}V_{\mathrm{blk}}^T$ không đổi.

# Hệ phương trình tuyến tính và độ nhạy

> [!def] Hệ phương trình tuyến tính
> Cho $A\in\mathbb R^{n\times n}$ với $\mathrm{rank}(A)=n$ và $b\in\mathbb R^n$, bài toán là tìm $x$ với $Ax=b$. Hạng đầy đủ cần cho tính đặt đúng đắn, và khi đó $x=A^{-1}b$.

> [!prp] Độ nhạy theo vế phải
> Nếu $A(x+\delta x)=b+\delta b$ thì với $b\neq0$,
> $$\frac{\|\delta x\|_2}{\|x\|_2}\le\|A^{-1}\|_2\frac{\|b\|_2}{\|A^{-1}b\|_2}\cdot\frac{\|\delta b\|_2}{\|b\|_2}\le\kappa(A)\frac{\|\delta b\|_2}{\|b\|_2}.$$
> Thừa số giữa có thể nhỏ hơn nhiều $\kappa(A)$ với một vế phải $b$ cụ thể; $\kappa(A)$ là giá trị xấu nhất theo $b$.

> [!prf]
> Từ $A\delta x=\delta b$ và $Ax=b$: $\delta x=A^{-1}\delta b$, $x=A^{-1}b$, nên
> $$\frac{\|\delta x\|_2}{\|x\|_2}=\frac{\|A^{-1}\delta b\|_2}{\|A^{-1}b\|_2}\le\|A^{-1}\|_2\frac{\|\delta b\|_2}{\|A^{-1}b\|_2}=\|A^{-1}\|_2\frac{\|b\|_2}{\|A^{-1}b\|_2}\cdot\frac{\|\delta b\|_2}{\|b\|_2}.$$
> Với trường hợp xấu nhất theo $b$, ước lượng gain nhỏ nhất của $A^{-1}$ (có giá trị kỳ dị nhỏ nhất $1/\sigma_1=1/\|A\|_2$): $\|A^{-1}b\|_2\ge\|b\|_2/\|A\|_2$, tức $\|b\|_2/\|A^{-1}b\|_2\le\|A\|_2$, cho thừa số $\|A^{-1}\|_2\|A\|_2=\kappa(A)$.

> [!prp] Phần dư và sai số nghiệm
> Cho nghiệm xấp xỉ $\hat x$ và phần dư $r=b-A\hat x$. Khi đó $A\hat x=b-r$ (tức $\hat x$ là nghiệm đúng của hệ nhiễu $\delta b=-r$, $\delta x=\hat x-x$) và
> $$\frac1{\kappa(A)}\frac{\|r\|_2}{\|b\|_2}\le\frac{\|\hat x-x\|_2}{\|x\|_2}\le\kappa(A)\frac{\|r\|_2}{\|b\|_2}.$$

> [!prf]
> Cận trên là **Độ nhạy theo vế phải** với $\delta b=-r$. Cận dưới: $r=b-A\hat x=A(x-\hat x)$ nên $\|r\|_2\le\|A\|_2\|x-\hat x\|_2$, và $x=A^{-1}b$ nên $\|x\|_2\le\|A^{-1}\|_2\|b\|_2$. Chia vế với vế:
> $$\frac{\|r\|_2}{\|b\|_2}\le\frac{\|A\|_2\|x-\hat x\|_2}{\|x\|_2/\|A^{-1}\|_2}=\kappa(A)\frac{\|\hat x-x\|_2}{\|x\|_2}.$$

> [!obs] Phần dư là chỉ báo tính được
> Sai số $\hat x-x$ không tính được vì chưa biết $x$, nhưng phần dư $r$ luôn tính được. Phần dư tương đối là ước lượng của sai số tương đối với độ lệch nhiều nhất một thừa số $\kappa(A)$ ở cả hai phía. Nếu $A$ điều kiện tốt, phần dư nhỏ đảm bảo sai số nhỏ; nếu $A$ điều kiện xấu thì không. Các thuật toán dưới đây được đánh giá qua việc chúng cho phần dư nhỏ hay không, còn mức chính xác của nghiệm do $\kappa(A)$ quyết định.

# Hệ đường chéo và hệ tam giác

> [!prp] Hệ đường chéo
> Với $D$ đường chéo có mọi $d_{ii}\neq0$, nghiệm của $Dx=b$ là $x_i=b_i/d_{ii}$, chi phí $n$ phép tính.

> [!prf]
> Hàng $i$ của $Dx=b$ là $d_{ii}x_i=b_i$.

> [!prp] Phép thế tiến
> Cho $L$ tam giác dưới. Khi mọi $\ell_{ii}\neq0$, $L$ khả nghịch và $Lx=b$ có nghiệm duy nhất
> $$x_i=\Big(b_i-\sum_{j=1}^{i-1}\ell_{ij}x_j\Big)\Big/\ell_{ii},\qquad i=1,\dots,n,$$
> với chi phí $n^2$ phép tính (tính đến số hạng bậc cao nhất). Ngược lại, nếu có $\ell_{ii}=0$ thì $L$ suy biến. Với ma trận tam giác trên, thay phép thế tiến bằng **phép thế lùi** bắt đầu từ hàng cuối (tương đương đảo thứ tự các thành phần của $x$ và $b$).

> [!prf]
> Hàng $i$ của $Lx=b$ là $\sum_{j\le i}\ell_{ij}x_j=b_i$, chỉ chứa $x_1,\dots,x_i$. Giải lần lượt $i=1,2,\dots$ cho công thức trên, duy nhất khi $\ell_{ii}\neq0$; vậy $Lx=0$ chỉ có nghiệm $0$ và $L$ khả nghịch. Với $\det L=\prod_i\ell_{ii}$: nếu có $\ell_{ii}=0$ thì $\det L=0$.
>
> Chi phí: hàng $i$ cần $i-1$ phép nhân, $i-1$ phép cộng/trừ và một phép chia, tổng $2(i-1)+1=2i-1$. Cộng lại $\sum_{i=1}^n(2i-1)=n^2$.

> [!prp] Nghịch đảo của ma trận tam giác dưới
> Nếu $L=\begin{bmatrix}L_{11}&0\\L_{21}&L_{22}\end{bmatrix}$ khả nghịch với các khối tam giác dưới thì
> $$L^{-1}=\begin{bmatrix}L_{11}^{-1}&0\\-L_{22}^{-1}L_{21}L_{11}^{-1}&L_{22}^{-1}\end{bmatrix}.$$
> Do đó nghịch đảo của ma trận tam giác dưới là tam giác dưới.

> [!prf]
> Nhân trực tiếp:
> $$\begin{bmatrix}L_{11}&0\\L_{21}&L_{22}\end{bmatrix}\begin{bmatrix}L_{11}^{-1}&0\\-L_{22}^{-1}L_{21}L_{11}^{-1}&L_{22}^{-1}\end{bmatrix}=\begin{bmatrix}I&0\\L_{21}L_{11}^{-1}-L_{21}L_{11}^{-1}&I\end{bmatrix}=I.$$
> Nghịch đảo là tam giác dưới theo quy nạp theo cỡ: khối $L_{11}^{-1},L_{22}^{-1}$ tam giác dưới (cỡ nhỏ hơn) và khối trên phải bằng $0$.

# Phân rã LU

> [!def] Phân rã LU
> **Phân rã LU** của $A\in\mathbb R^{n\times n}$ là $A=LU$ với $L$ tam giác dưới có đường chéo bằng $1$ và $U$ tam giác trên. Nó gọi là **hạng đầy đủ** nếu $U$ khả nghịch.

> [!prp] Giải hệ qua LU
> Nếu $A=LU$ thì $\mathrm{rank}(L)=n$, $\mathrm{rank}(A)=\mathrm{rank}(U)$, $A^{-1}=U^{-1}L^{-1}$ (khi $U$ khả nghịch), và $Ax=b$ được giải bằng hai hệ tam giác $Ly=b$, $Ux=y$ với chi phí $O(n^2)$.

> [!prf]
> $\det L=\prod\ell_{ii}=1\neq0$ nên $L$ khả nghịch, và $\mathrm{rank}(A)=\mathrm{rank}(LU)=\mathrm{rank}(U)$. Khi $U$ khả nghịch, $(LU)^{-1}=U^{-1}L^{-1}$. Nếu $Ly=b$ và $Ux=y$ thì $Ax=LUx=Ly=b$. Mỗi hệ tam giác tốn $n^2$ phép tính.

> [!def] Phần bù Schur
> Với $A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}$ và $A_{11}$ khả nghịch, **phần bù Schur** của $A_{11}$ là $S=A_{22}-A_{21}A_{11}^{-1}A_{12}$.

> [!prp] Phần bù Schur trong LU
> Chia $A=\begin{bmatrix}a_{11}&a_{12}\\a_{21}&A_{22}\end{bmatrix}=\begin{bmatrix}1&0\\\ell_{21}&L_{22}\end{bmatrix}\begin{bmatrix}u_{11}&u_{12}\\0&U_{22}\end{bmatrix}$. Khi $a_{11}\neq0$:
> $$u_{11}=a_{11},\quad u_{12}=a_{12},\quad\ell_{21}=a_{21}/u_{11},\quad L_{22}U_{22}=A_{22}-\ell_{21}u_{12}.$$
> Vế phải của đẳng thức cuối là phần bù Schur $S=A_{22}-a_{21}a_{11}^{-1}a_{12}$. Do đó hàng đầu của $U$ và cột đầu của $L$ có sẵn, còn các nhân tử còn lại là phân rã LU của $S$ (cỡ $n-1$), tính bằng cùng thủ tục.

> [!prf]
> Nhân khối: $\begin{bmatrix}1&0\\\ell_{21}&L_{22}\end{bmatrix}\begin{bmatrix}u_{11}&u_{12}\\0&U_{22}\end{bmatrix}=\begin{bmatrix}u_{11}&u_{12}\\\ell_{21}u_{11}&\ell_{21}u_{12}+L_{22}U_{22}\end{bmatrix}$. So với $A$ theo từng khối cho $u_{11}=a_{11}$, $u_{12}=a_{12}$, $\ell_{21}u_{11}=a_{21}$ và $\ell_{21}u_{12}+L_{22}U_{22}=A_{22}$. Thay $\ell_{21}=a_{21}/a_{11}$ vào đẳng thức cuối: $L_{22}U_{22}=A_{22}-a_{21}a_{11}^{-1}a_{12}=S$.

> [!prp] Chi phí phân rã LU
> Phân rã LU tốn $\tfrac23n^3+O(n^2)$ phép tính.

> [!prf]
> Mỗi bước tính một cột của $L$ ($O(n)$), một hàng của $U$ (chỉ sao chép) và cập nhật hạng một $S=A_{22}-\ell_{21}u_{12}$ trên khối cỡ $m\times m$ ($m=n-k$) tốn $2m^2$ phép tính (một nhân, một trừ cho mỗi phần tử). Tổng
> $$\sum_{k=1}^n\big[2(n-k)^2+O(n)\big]=2\sum_{m=0}^{n-1}m^2+O(n^2)=\frac{2(n-1)n(2n-1)}6+O(n^2)=\tfrac23n^3+O(n^2).$$

> [!thm] Tồn tại và duy nhất của LU không hoán vị
> $A\in\mathbb R^{n\times n}$ có phân rã LU hạng đầy đủ khi và chỉ khi mọi khối chính đầu $A^{(m)}\in\mathbb R^{m\times m}$, $m=1,\dots,n$, đều khả nghịch ($\det A^{(m)}\neq0$). Khi tồn tại, phân rã là duy nhất.

> [!prf]
> **Điều kiện cần.** Cho $A=LU$ hạng đầy đủ. Chia theo khối $m\times m$ đầu: $A^{(m)}=L^{(m)}U^{(m)}$ (các khối tam giác trên/dưới đầu). Vì $\det L^{(m)}=1$ và $\prod_{i=1}^nu_{ii}=\det U\neq0$ nên các $u_{ii}\neq0$, và $\det A^{(m)}=\prod_{i\le m}u_{ii}\neq0$.
>
> **Điều kiện đủ.** Quy nạp theo $n$. $n=1$: $[a_{11}]=[1][a_{11}]$ với $a_{11}\neq0$. Giả sử đúng cho cỡ $n-1$. $A=\begin{bmatrix}A_{11}&a_{12}\\a_{21}&a_{22}\end{bmatrix}$ với $A_{11}\in\mathbb R^{(n-1)\times(n-1)}$ có mọi khối chính đầu khả nghịch, nên $A_{11}=L_{11}U_{11}$ hạng đầy đủ. Đặt
> $$L=\begin{bmatrix}L_{11}&0\\a_{21}U_{11}^{-1}&1\end{bmatrix},\qquad U=\begin{bmatrix}U_{11}&L_{11}^{-1}a_{12}\\0&a_{22}-a_{21}A_{11}^{-1}a_{12}\end{bmatrix}.$$
> Nhân: $LU$ có khối $(1,1)$ là $L_{11}U_{11}=A_{11}$, khối $(1,2)$ là $L_{11}L_{11}^{-1}a_{12}=a_{12}$, khối $(2,1)$ là $a_{21}U_{11}^{-1}U_{11}=a_{21}$, khối $(2,2)$ là $a_{21}U_{11}^{-1}L_{11}^{-1}a_{12}+a_{22}-a_{21}A_{11}^{-1}a_{12}=a_{22}$ (vì $U_{11}^{-1}L_{11}^{-1}=(L_{11}U_{11})^{-1}=A_{11}^{-1}$). Định thức của ma trận khối: $\det A=\det A_{11}\,(a_{22}-a_{21}A_{11}^{-1}a_{12})\neq0$, nên phần tử $u_{nn}=a_{22}-a_{21}A_{11}^{-1}a_{12}\neq0$ và $U$ khả nghịch.
>
> **Duy nhất.** Nếu $A=LU=L'U'$ với $U,U'$ khả nghịch thì $L'^{-1}L=U'U^{-1}$. Vế trái là tam giác dưới có đường chéo $1$ (tích và nghịch đảo của các ma trận loại này), vế phải là tam giác trên. Ma trận vừa tam giác dưới vừa tam giác trên là đường chéo, nên bằng $I$. Vậy $L=L'$, $U=U'$.

> [!obs] Minor nhỏ là pivot nhỏ
> Vì $L$ có đường chéo $1$, $\det A^{(m)}=\prod_{i\le m}u_{ii}$, nên $u_{mm}=\det A^{(m)}/\det A^{(m-1)}$: điều kiện minor khác $0$ chính là điều kiện pivot khác $0$. Từ **Phần bù Schur trong LU**, nếu $a_{11}\approx0$ thì $\ell_{21}=a_{21}/a_{11}$ rất lớn và lan sang mọi bước sau. Vì thế minor nhỏ đồng nghĩa pivot nhỏ và nhân tử lớn trong $L$. Ngoài ra, điều kiện minor khó xác định trước, và không phải lúc nào cũng thỏa (ví dụ $a_{11}=0$).

> [!prp] Phần bù Schur và đại số khối
> Nếu $A_{11}$ khả nghịch với phân rã LU $A_{11}=L_{11}U_{11}$ thì $L_{22}U_{22}=A_{22}-L_{21}U_{12}=S$ (phần bù Schur), và $\det A=\det A_{11}\det S$. Do đó với $A_{11}$ khả nghịch, $S$ khả nghịch khi và chỉ khi $A$ khả nghịch.

> [!prf]
> Từ $A_{12}=L_{11}U_{12}$ và $A_{21}=L_{21}U_{11}$ suy $L_{21}U_{12}=A_{21}U_{11}^{-1}L_{11}^{-1}A_{12}=A_{21}A_{11}^{-1}A_{12}$, nên $L_{22}U_{22}=A_{22}-L_{21}U_{12}=S$. Với định thức: phân tích khối $A=\begin{bmatrix}I&0\\A_{21}A_{11}^{-1}&I\end{bmatrix}\begin{bmatrix}A_{11}&A_{12}\\0&S\end{bmatrix}$ (nhân ra cho khối $(2,2)$ là $A_{21}A_{11}^{-1}A_{12}+S=A_{22}$), nên $\det A=\det A_{11}\det S$.

> [!prp] Phép biến đổi pivot chính
> Nếu $A_{11}$ khả nghịch thì
> $$\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}b_1\\b_2\end{bmatrix}\ \Longrightarrow\ \begin{bmatrix}A_{11}^{-1}&-A_{11}^{-1}A_{12}\\A_{21}A_{11}^{-1}&S\end{bmatrix}\begin{bmatrix}b_1\\x_2\end{bmatrix}=\begin{bmatrix}x_1\\b_2\end{bmatrix},$$
> tức phép biến đổi đổi chỗ khối đầu vào $x_1$ với khối đầu ra $b_1$.

> [!prf]
> Nhân hàng khối thứ nhất $A_{11}x_1+A_{12}x_2=b_1$ với $A_{11}^{-1}$: $x_1=A_{11}^{-1}b_1-A_{11}^{-1}A_{12}x_2$, hàng thứ nhất của kết luận. Thế $x_1$ vào hàng thứ hai $A_{21}x_1+A_{22}x_2=b_2$:
> $$A_{21}A_{11}^{-1}b_1+\big(A_{22}-A_{21}A_{11}^{-1}A_{12}\big)x_2=b_2,$$
> tức hàng thứ hai của kết luận.

> [!prp] Công thức nghịch đảo theo khối
> Nếu $A_{11}$ và $S$ khả nghịch thì $A$ khả nghịch và
> $$A^{-1}=\begin{bmatrix}A_{11}^{-1}+A_{11}^{-1}A_{12}S^{-1}A_{21}A_{11}^{-1}&-A_{11}^{-1}A_{12}S^{-1}\\-S^{-1}A_{21}A_{11}^{-1}&S^{-1}\end{bmatrix}.$$
> Đây là dạng khối của công thức nghịch đảo Gauss–Jordan.

> [!prf]
> $\det A=\det A_{11}\det S\neq0$ nên $A$ khả nghịch. Từ hàng thứ hai của **Phép biến đổi pivot chính**: $x_2=S^{-1}(b_2-A_{21}A_{11}^{-1}b_1)$. Thế vào $x_1=A_{11}^{-1}b_1-A_{11}^{-1}A_{12}x_2$:
> $$x_1=\big(A_{11}^{-1}+A_{11}^{-1}A_{12}S^{-1}A_{21}A_{11}^{-1}\big)b_1-A_{11}^{-1}A_{12}S^{-1}b_2.$$
> Vì $x=A^{-1}b$ với mọi $b$, các hệ số của $b_1,b_2$ cho các khối của $A^{-1}$.

> [!rem] LU hạng thấp
> Nếu $\mathrm{rank}(A)=r<n$ ta có thể mong một LU hạng thấp $A=LU$ với $L\in\mathbb R^{n\times r}$ thang dưới (đường chéo $1$) và $U\in\mathbb R^{r\times n}$ thang trên. Điều kiện tồn tại là $\det A^{(m)}\neq0$ với $m\le\mathrm{rank}(A)$, khó xác định trước. Ở trường hợp hạng thấp cần thêm hoán vị cột.

# Hoán vị trụ

> [!def] Ma trận hoán vị
> $P\in\{0,1\}^{n\times n}$ là **ma trận hoán vị** nếu mỗi cột của $P$ là một cột phân biệt của $I$. Phép đổi chỗ hai thành phần $j,k$ có ma trận $P=I-(e_j-e_k)(e_j-e_k)^T$.

> [!prp] Tính chất của ma trận hoán vị
> $P^TP=I$ (tức $P^{-1}=P^T$), $\|P\|_m=1$ với $m=1,2,\infty$, $\kappa(P)=1$, và $Px$ tính bằng cách sắp xếp lại, chi phí $O(n)$ và không có phép tính số học. Với $P=I-(e_j-e_k)(e_j-e_k)^T$, $Px$ giữ nguyên $x$ trừ việc đổi chỗ $x_j$ và $x_k$.

> [!prf]
> Các cột của $P$ là các cột phân biệt, đôi một trực chuẩn của $I$ nên $P^TP=I$, và $P^{-1}=P^T$ cũng là ma trận hoán vị. $Px$ chỉ sắp xếp lại các thành phần của $x$, nên $\|Px\|_m=\|x\|_m$ và $\|P\|_m=1$, cùng với $\|P^{-1}\|_m=1$ cho $\kappa(P)=1$. Với phép đổi chỗ: $Px=x-(e_j-e_k)(x_j-x_k)$ có $(Px)_j=x_j-(x_j-x_k)=x_k$ và $(Px)_k=x_k+(x_j-x_k)=x_j$, các thành phần khác không đổi.

> [!def] LU có hoán vị trụ từng phần
> **LU có hoán vị hàng** là $PA=LU$ với $P$ hoán vị, $L$ tam giác dưới đường chéo $1$, $U$ tam giác trên. **Hoán vị trụ từng phần** tạo $P=P_{n-1}\cdots P_1$ ($P_1$ áp dụng đầu tiên) với mỗi $P_k$ đổi chỗ hàng $k$ với một hàng $j\ge k$, chọn sao cho pivot $|u_{kk}|$ lớn nhất trong các hàng còn lại; mỗi lần đổi chỗ cũng sắp xếp lại các cột nhân tử đã tính của $L$.
>
> **Khử Gauss có hoán vị trụ từng phần (GEPP)** $[L,U,P]=\mathrm{GEPP}(A,n)$ đệ quy:
> 1. Nếu $n=1$: trả về $L=[1]$, $U=[a_{11}]$, $P=[1]$.
> 2. Tìm $i$ sao cho $|a_{i1}|$ lớn nhất, đặt $P_1=I-(e_1-e_i)(e_1-e_i)^T$ và $B=P_1A$.
> 3. $u_{11}=b_{11}$, $u_{12}=b_{12}$, $\ell_{21}=b_{21}/b_{11}$.
> 4. $[L_{22},U_{22},P_2]=\mathrm{GEPP}\big(B_{22}-b_{21}b_{11}^{-1}b_{12},\,n-1\big)$.
> 5. Trả về $L=\begin{bmatrix}1&0\\P_2\ell_{21}&L_{22}\end{bmatrix}$, $U=\begin{bmatrix}b_{11}&b_{12}\\0&U_{22}\end{bmatrix}$, $P=\begin{bmatrix}1&0\\0&P_2\end{bmatrix}P_1$.

> [!thm] GEPP cho mọi ma trận khả nghịch
> Với mọi $A$ khả nghịch, GEPP chạy được và cho $PA=LU$ với $|\ell_{ij}|\le1$.

> [!prf]
> Quy nạp theo $n$ ($n=1$ hiển nhiên). Cột đầu của $A$ không thể bằng $0$ (nếu không $A$ suy biến), nên pivot lớn nhất $b_{11}\neq0$. $\det B=\pm\det A\neq0$ và, như trong **Phần bù Schur và đại số khối**, $\det B=b_{11}\det S$ với $S=B_{22}-b_{21}b_{11}^{-1}b_{12}$, suy ra $S$ khả nghịch; quy nạp cho $P_2S=L_{22}U_{22}$.
>
> Kiểm tra $PA=LU$: $PA=\mathrm{diag}(1,P_2)B=\begin{bmatrix}b_{11}&b_{12}\\P_2b_{21}&P_2B_{22}\end{bmatrix}$ và
> $$LU=\begin{bmatrix}b_{11}&b_{12}\\P_2\ell_{21}b_{11}&P_2\ell_{21}b_{12}+L_{22}U_{22}\end{bmatrix}.$$
> Vì $\ell_{21}b_{11}=b_{21}$ nên khối $(2,1)$ khớp. Khối $(2,2)$: $L_{22}U_{22}=P_2S=P_2B_{22}-P_2\ell_{21}b_{12}$ (dùng $b_{21}b_{11}^{-1}=\ell_{21}$), do đó $P_2\ell_{21}b_{12}+L_{22}U_{22}=P_2B_{22}$.
>
> Cận nhân tử: mỗi nhân tử là $\ell=b_{i1}/b_{11}$ với $|b_{11}|\ge|b_{i1}|$, nên $|\ell|\le1$; các hoán vị về sau chỉ sắp xếp lại các nhân tử.

> [!prp] Giải hệ với hoán vị trụ
> $Ax=b\iff PAx=Pb\iff L(Ux)=Pb$. Giải $Ly=Pb$ bằng phép thế tiến rồi $Ux=y$ bằng phép thế lùi.

> [!prf]
> $P$ khả nghịch, nên nhân hai vế của $Ax=b$ với $P$ là phép biến đổi tương đương, và $PA=LU$.

> [!obs] Ví dụ GEPP
> Với
> $$A=\begin{bmatrix}0&2&6&0\\1&1&0&1\\3&0&3&-3\\-1&3&2&-2\end{bmatrix}$$
> pivot lớn nhất của cột đầu là $3$ (hàng $3$), nên $P_1$ đổi chỗ hàng $1$ và $3$. Phần bù Schur đầu tiên là $S^{(1)}=\begin{bmatrix}1&-1&2\\2&6&0\\3&3&-3\end{bmatrix}$; pivot lớn nhất là $3$ ở hàng cuối nên $P_2$ đổi chỗ hàng $1$ và $3$ của nó; phần bù Schur tiếp theo là $S^{(2)}=\begin{bmatrix}4&2\\-2&3\end{bmatrix}$ đã có pivot lớn nhất, $\begin{bmatrix}4&2\\-2&3\end{bmatrix}=\begin{bmatrix}1&0\\-\frac12&1\end{bmatrix}\begin{bmatrix}4&2\\0&4\end{bmatrix}$. Gộp lại (mỗi hoán vị sắp xếp lại các cột nhân tử đã tính):
> $$U=\begin{bmatrix}3&0&3&-3\\0&3&3&-3\\0&0&4&2\\0&0&0&4\end{bmatrix},\ L=\begin{bmatrix}1&0&0&0\\-\frac13&1&0&0\\0&\frac23&1&0\\\frac13&\frac13&-\frac12&1\end{bmatrix},\ P=\begin{bmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{bmatrix}.$$
> Kiểm tra: $PA$ có các hàng là hàng $3,4,1,2$ của $A$, và nhân $LU$ cho đúng các hàng này (ví dụ hàng $2$ của $LU$: $-\tfrac13(3,0,3,-3)+(0,3,3,-3)=(-1,3,2,-2)$). $P$ ứng với hai chuyển vị rời nhau nên $\det P=1$, do đó $\det A=\det U=3\cdot3\cdot4\cdot4=144$.

# Ổn định của phân rã LU

> [!obs] Ví dụ LU không hoán vị bị mất ổn định
> Xét $A=\begin{bmatrix}\epsilon&1\\1&1\end{bmatrix}$ với $0<\epsilon\le\varepsilon_{\mathrm{mach}}/4$. $A$ điều kiện tốt: khi $\epsilon\to0$, $A\to\begin{bmatrix}0&1\\1&1\end{bmatrix}$ có $A^TA=\begin{bmatrix}1&1\\1&2\end{bmatrix}$ với các trị riêng $\frac{3\pm\sqrt5}2=\varphi^{\pm2}$ ($\varphi$ là tỉ lệ vàng), nên $\sigma_1/\sigma_2=\varphi^2\approx2.6$.
>
> LU không hoán vị cho cột đầu của $L$ là $(1,1/\epsilon)^T$, hàng đầu của $U$ là $(\epsilon,1)$, và phần bù Schur $S=1-\frac1\epsilon$ được làm tròn thành $\mathrm{fl}(S)=-\frac1\epsilon$ (vì $1/\epsilon\ge4/\varepsilon_{\mathrm{mach}}$ nên $1$ nhỏ hơn nửa khoảng cách giữa hai số liền kề). Nhân tử tính được
> $$\hat L=\begin{bmatrix}1&0\\\frac1\epsilon&1\end{bmatrix},\ \hat U=\begin{bmatrix}\epsilon&1\\0&-\frac1\epsilon\end{bmatrix},\qquad A-\hat L\hat U=\begin{bmatrix}0&0\\0&1\end{bmatrix},$$
> và $\|A-\hat L\hat U\|_2=1$ ngang với chính $\|A\|_2$: sai số ngược tương đối rất lớn.

> [!prp] Sai số ngược qua nhân tử L
> Nếu $A+\delta A=L(U+\delta U)$ thì $\delta A=L\,\delta U$ và
> $$\frac{\|\delta A\|_2}{\|A\|_2}\le\kappa(L)\frac{\|\delta U\|_2}{\|U\|_2}.$$

> [!prf]
> $\|\delta A\|_2\le\|L\|_2\|\delta U\|_2$. Từ $U=L^{-1}A$ ta có $\|U\|_2\le\|L^{-1}\|_2\|A\|_2$, tức $\|A\|_2\ge\|U\|_2/\|L^{-1}\|_2$. Chia:
> $$\frac{\|\delta A\|_2}{\|A\|_2}\le\frac{\|L\|_2\|\delta U\|_2}{\|U\|_2/\|L^{-1}\|_2}=\kappa(L)\frac{\|\delta U\|_2}{\|U\|_2}.$$

> [!prp] Nhân tử lớn làm L điều kiện xấu
> Với $L$ tam giác dưới có đường chéo $1$: $\kappa(L)\ge\max_{i,j}|\ell_{ij}|$.

> [!prf]
> Với mỗi $j$: $\|L\|_2\ge\|Le_j\|_2/\|e_j\|_2\ge\max_i|\ell_{ij}|$. Mặt khác cột cuối của $L$ là $Le_n=e_n$ (đường chéo $1$ và không có gì phía dưới), nên $\|L^{-1}\|_2\ge\|L^{-1}Le_n\|_2/\|Le_n\|_2=\|e_n\|_2/\|e_n\|_2=1$. Vậy $\kappa(L)=\|L\|_2\|L^{-1}\|_2\ge\max_{i,j}|\ell_{ij}|$.

> [!obs] Hoán vị trụ chặn nhân tử nhưng không chặn tăng trưởng
> Theo **Nhân tử lớn làm L điều kiện xấu** và **Sai số ngược qua nhân tử L**, nhân tử lớn biến LU thành vật mang sai số làm tròn điều kiện xấu. Hoán vị trụ từng phần đảm bảo $|\ell_{ij}|\le1$ (mỗi nhân tử là $m_{ij}/m_{jj}$ với pivot chọn sao cho $|m_{jj}|\ge|m_{ij}|$).
>
> Với ví dụ trên, đổi chỗ hàng trước: $PA=\begin{bmatrix}1&1\\\epsilon&1\end{bmatrix}$ cho $\hat L=\begin{bmatrix}1&0\\\epsilon&1\end{bmatrix}$ và $\hat U=\mathrm{fl}\begin{bmatrix}1&1\\0&1-\epsilon\end{bmatrix}=\begin{bmatrix}1&1\\0&1\end{bmatrix}$, nên $\hat L\hat U-PA=\begin{bmatrix}0&0\\0&\epsilon\end{bmatrix}$ có chuẩn $\epsilon$: sai số ngược cỡ $\varepsilon_{\mathrm{mach}}$.
>
> Tuy vậy hoán vị trụ từng phần chỉ chặn nhân tử, không chặn độ lớn của các phần bù Schur liên tiếp (và do đó các hàng của $U$), vẫn có thể bị khuếch đại so với $A$, và sai số ngược tăng theo sự khuếch đại đó. Hoán vị trụ hoàn toàn chọn pivot lớn nhất trong toàn bộ khối còn lại (hoán vị cả hàng lẫn cột) xử lý phần lớn vấn đề này; nhưng hoán vị trụ từng phần rẻ và thực tế thường ổn định.

# Ma trận có cấu trúc

> [!def] Ma trận chéo trội cột
> $A$ **chéo trội cột nghiêm ngặt** nếu $|a_{jj}|>\sum_{i\neq j}|a_{ij}|$ với mọi $j$ (chéo trội hàng là tính chất tương ứng của $A^T$).

> [!thm] Ma trận chéo trội cột không cần hoán vị
> Nếu $A$ chéo trội cột nghiêm ngặt thì GEPP cho $P=I$.

> [!prf]
> Pivot đầu tiên là $a_{11}$: $|a_{11}|>\sum_{i\ge2}|a_{i1}|\ge\max_{i\ge2}|a_{i1}|$. Ta chứng minh phần bù Schur $S=A_{22}-a_{21}a_{11}^{-1}a_{12}$, với $s_{ij}=a_{ij}-a_{i1}a_{1j}/a_{11}$ ($i,j\ge2$), cũng chéo trội cột; khi đó quy nạp cho mọi bước.
>
> Với $j\ge2$, dùng $|x-y|\ge|x|-|y|$ cho phần tử đường chéo và $|x-y|\le|x|+|y|$ cho các phần tử còn lại:
> $$\begin{aligned}|s_{jj}|-\sum_{i\ne1,j}|s_{ij}|&\ge|a_{jj}|-\frac{|a_{j1}||a_{1j}|}{|a_{11}|}-\sum_{i\ne1,j}|a_{ij}|-\frac{|a_{1j}|}{|a_{11}|}\sum_{i\ne1,j}|a_{i1}|\\&=|a_{jj}|-\sum_{i\ne1,j}|a_{ij}|-\frac{|a_{1j}|}{|a_{11}|}\sum_{i\ne1}|a_{i1}|\\&\ge|a_{jj}|-\sum_{i\ne1,j}|a_{ij}|-|a_{1j}|=|a_{jj}|-\sum_{i\ne j}|a_{ij}|>0,\end{aligned}$$
> ở đó bước thứ hai gộp hai số hạng chứa $|a_{j1}|$ và $\sum_{i\neq1,j}|a_{i1}|$ thành $\sum_{i\ne1}|a_{i1}|$, bước thứ ba dùng $\sum_{i\neq1}|a_{i1}|<|a_{11}|$, và bất đẳng thức cuối là tính chéo trội của cột $j$ của $A$. Vậy $S$ chéo trội cột, và các bước tiếp theo cũng không đổi chỗ.

> [!def] Ma trận đối xứng xác định dương
> $A\in\mathbb R^{n\times n}$ là **đối xứng xác định dương (SPD)** nếu $A^T=A$ và $x^TAx>0$ với mọi $x\neq0$.

> [!prp] Trị riêng của ma trận SPD dương
> Nếu $A$ là SPD và $Ax=\lambda x$, $x\neq0$ thì $\lambda>0$. Ngoài ra mọi ma trận con chính đầu $A_{11}$ là SPD (nên khả nghịch).

> [!prf]
> $0<x^TAx=\lambda x^Tx=\lambda\|x\|_2^2$ nên $\lambda>0$. Với $x_1\neq0$: $\begin{bmatrix}x_1\\0\end{bmatrix}^TA\begin{bmatrix}x_1\\0\end{bmatrix}=x_1^TA_{11}x_1>0$, và $A_{11}^T=A_{11}$. $A_{11}$ khả nghịch vì $A_{11}x_1=0$ kéo theo $x_1^TA_{11}x_1=0$, tức $x_1=0$.

> [!rem] Chiều ngược lại
> Ngược lại, ma trận đối xứng có mọi trị riêng dương thì xác định dương (đây là điều kiện tương đương thường dùng). Chiều này cần phân rã phổ của ma trận đối xứng, ta không chứng minh ở đây.

> [!prp] Phần bù Schur của ma trận SPD là SPD
> Nếu $A=\begin{bmatrix}A_{11}&A_{12}\\A_{21}&A_{22}\end{bmatrix}$ là SPD thì phần bù Schur $S=A_{22}-A_{21}A_{11}^{-1}A_{12}$ cũng là SPD.

> [!prf]
> $A_{21}=A_{12}^T$ và $A_{11}^T=A_{11}$ cho $S^T=S$. Với $x_2\neq0$, đặt $x_1=-A_{11}^{-1}A_{12}x_2$ và $y=\begin{bmatrix}x_1\\x_2\end{bmatrix}\neq0$. Khai triển (dùng $x_1^TA_{12}x_2=x_2^TA_{21}x_1$):
> $$y^TAy=x_1^TA_{11}x_1+2x_2^TA_{21}x_1+x_2^TA_{22}x_2.$$
> Thay $x_1$: $x_1^TA_{11}x_1=x_2^TA_{21}A_{11}^{-1}A_{11}A_{11}^{-1}A_{12}x_2=x_2^TA_{21}A_{11}^{-1}A_{12}x_2$ và $2x_2^TA_{21}x_1=-2x_2^TA_{21}A_{11}^{-1}A_{12}x_2$. Cộng lại:
> $$y^TAy=x_2^T\big(A_{22}-A_{21}A_{11}^{-1}A_{12}\big)x_2=x_2^TSx_2,$$
> nên $x_2^TSx_2=y^TAy>0$.

> [!thm] Phân rã Cholesky
> Mọi ma trận SPD $A$ có phân rã $A=LL^T$ với $L$ tam giác dưới có đường chéo dương, và không cần hoán vị trụ.

> [!prf]
> Quy nạp theo $n$. $n=1$: $a_{11}=e_1^TAe_1>0$, $L=[\sqrt{a_{11}}]$. Với $n>1$: $a_{11}>0$ như trên, đặt $\ell_{11}=\sqrt{a_{11}}$ và $\ell_{21}=a_{21}/\ell_{11}$. Phần bù Schur $S=A_{22}-a_{21}a_{11}^{-1}a_{12}=A_{22}-\ell_{21}\ell_{21}^T$ (vì $a_{12}=a_{21}^T$) là SPD theo **Phần bù Schur của ma trận SPD là SPD**, nên $S=L_{22}L_{22}^T$ theo giả thiết quy nạp. Khi đó
> $$\begin{bmatrix}\ell_{11}&0\\\ell_{21}&L_{22}\end{bmatrix}\begin{bmatrix}\ell_{11}&\ell_{21}^T\\0&L_{22}^T\end{bmatrix}=\begin{bmatrix}\ell_{11}^2&\ell_{11}\ell_{21}^T\\\ell_{21}\ell_{11}&\ell_{21}\ell_{21}^T+L_{22}L_{22}^T\end{bmatrix}=\begin{bmatrix}a_{11}&a_{12}\\a_{21}&A_{22}\end{bmatrix}.$$

> [!obs] Chi phí Cholesky
> Cholesky chỉ cần một nửa bộ nhớ và số phép tính của LU (tận dụng đối xứng) và không cần hoán vị trụ, vì các pivot $a_{11}>0$ ở mọi bước (mọi phần bù Schur đều là SPD).

> [!obs] Ma trận đối xứng không xác định
> Với $A$ đối xứng không xác định dương cần hoán vị trụ, và ta muốn giữ tính đối xứng: $P^TAP=LDL^T$ với $L$ tam giác dưới đường chéo $1$ và $D$ chéo khối với các khối $1\times1$ và $2\times2$ (khối $2\times2$ dạng $\begin{bmatrix}0&d_{i+1,i}\\d_{i+1,i}&0\end{bmatrix}$ chẳng hạn). Các khối $2\times2$ cần thiết, ví dụ $A=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ không có phân rã $LL^T$: nếu $A=LL^T$ thì $0=a_{11}=\ell_{11}^2$ kéo theo $\ell_{11}=0$ và $a_{12}=\ell_{11}\ell_{21}=0\neq1$, mâu thuẫn. Hoán vị đối xứng cũng không giúp được vì với $P=\begin{bmatrix}0&1\\1&0\end{bmatrix}$ ta có $P^TAP=A$. Phân rã có $\approx n^2/2$ bậc tự do, khớp với tính đối xứng của $A$, và $D$ cho thêm thông tin về quán tính của $A$ (dấu của các trị riêng); ta không chứng minh khẳng định cuối ở đây.

> [!def] Ma trận băng
> $A$ có **độ rộng băng** $b$ nếu $a_{ij}=0$ khi $|j-i|>b$.

> [!prp] LU của ma trận băng
> LU không hoán vị giữ nguyên cấu trúc băng: $L$ và $U$ thừa hưởng độ rộng băng $b$ của $A$, nên có $O(nb)$ phần tử khác $0$, và phân rã tốn $O(nb^2)$. Với hoán vị trụ từng phần, băng của $U$ có thể mở rộng tới tối đa $2b$ còn $L$ có tối đa $b+1$ phần tử khác $0$ mỗi cột, chi phí vẫn $O(nb^2)$. Với ma trận tam đường chéo ($b=1$), phân rã và các phép thế tốn $O(n)$.

> [!prf]
> Không hoán vị: ở mỗi bước, $a_{21}$ và $a_{12}$ chỉ có $b$ phần tử đầu khác $0$, nên $\ell_{21}=a_{21}/a_{11}$ và $u_{12}=a_{12}$ cũng vậy. Do đó $\ell_{21}u_{12}$ chỉ khác $0$ trong khối $b\times b$ phía trên bên trái của khối còn lại, vị trí $(i,j)$ có $|i-j|\le b-1\le b$ nằm trong băng. Vậy phần bù Schur $S=A_{22}-\ell_{21}u_{12}$ vẫn có độ rộng băng $b$, và mỗi bước tốn $O(b)$ phép chia và $O(b^2)$ phép cập nhật; $n$ bước cho $O(nb^2)$.
>
> Hoán vị trụ: các ứng viên pivot ở cột hiện tại chỉ nằm trong $b+1$ hàng đầu; đổi chỗ hàng $1$ với hàng $j\le b+1$ đưa lên đầu một hàng có phần tử khác $0$ tới cột $j+b\le2b+1$, nên băng trên của $U$ mở rộng tối đa tới $2b$; còn cột của $L$ chỉ có tối đa $b$ phần tử dưới đường chéo. Mỗi bước vẫn tốn $O(b^2)$, tổng $O(nb^2)$.

# Nhiều hệ phương trình và công thức Sherman–Morrison–Woodbury

> [!prp] Nhiều vế phải
> Để giải $AX=B$ với $X,B\in\mathbb R^{n\times k}$, phân rã $PA=LU$ một lần ($O(n^3)$), rồi giải $LY=PB$ và $UX=Y$ bằng các phép giải tam giác nhiều vế phải ($O(n^2k)$). Tổng chi phí là $O(n^3+n^2k)$.

> [!prf]
> $AX=B\iff PAX=PB\iff L(UX)=PB$. Đặt $Y=UX$. Mỗi cột của $Y$ và $X$ là một hệ tam giác tốn $n^2$ phép tính, nên $k$ cột tốn $O(n^2k)$; phân rã tốn $O(n^3)$ và chỉ làm một lần.

> [!obs] Giải hệ chứ không nghịch đảo
> Lập $A^{-1}$ tường minh (Gauss–Jordan) tốn $\approx2n^3$, gấp khoảng ba lần LU ($\tfrac23n^3$), và giải $x=A^{-1}b$ không chính xác hơn dùng các nhân tử. Vì vậy ta giải hệ bằng các nhân tử thay vì lập $A^{-1}$. Ta không chứng minh ước lượng chi phí của Gauss–Jordan.

> [!thm] Sherman–Morrison
> Nếu $A$ khả nghịch và $\alpha=v^TA^{-1}u\neq1$ thì $A-uv^T$ khả nghịch và
> $$(A-uv^T)^{-1}=A^{-1}+\frac{A^{-1}u\,v^TA^{-1}}{1-v^TA^{-1}u}.$$
> Nếu $u\neq0$ và $\alpha=1$ thì $A-uv^T$ suy biến.

> [!prf]
> Nhân $A-uv^T$ với vế phải:
> $$(A-uv^T)\Big(A^{-1}+\frac{A^{-1}uv^TA^{-1}}{1-\alpha}\Big)=I+\frac{uv^TA^{-1}}{1-\alpha}-uv^TA^{-1}-\frac{u(v^TA^{-1}u)v^TA^{-1}}{1-\alpha}.$$
> Gom các số hạng chứa $uv^TA^{-1}$ với $v^TA^{-1}u=\alpha$:
> $$I+uv^TA^{-1}\Big[\frac1{1-\alpha}-1-\frac{\alpha}{1-\alpha}\Big]=I+uv^TA^{-1}\cdot\frac{1-(1-\alpha)-\alpha}{1-\alpha}=I.$$
> Nếu $\alpha=1$: $(A-uv^T)A^{-1}u=u-u\alpha=0$ với $A^{-1}u\neq0$ (vì $u\neq0$), nên $A-uv^T$ suy biến.

> [!obs] Giải hệ nhiễu hạng một trong $O(n^2)$
> Giả sử đã có phân rã $PA=LU$ (hoặc $LL^T$, $LDL^T$) tốn $O(n^3)$. Từ **Sherman–Morrison**, nghiệm của $(A-uv^T)x=b$ là
> $$x=A^{-1}b+A^{-1}u\,\frac{v^T(A^{-1}b)}{1-v^TA^{-1}u},$$
> với hai phép áp dụng $A^{-1}$ (cho $b$ và cho $u$) bằng các nhân tử có sẵn, mỗi phép $O(n^2)$, cộng phần còn lại $O(n)$. Vậy cả $x$ tốn $O(n^2)$. Nhiễu hạng một dùng để thêm hoặc bớt một hàng hoặc một cột, v.v.

> [!thm] Woodbury
> Nếu $A$ khả nghịch và $M=I_k-V^TA^{-1}U$ khả nghịch ($U,V\in\mathbb R^{n\times k}$) thì
> $$(A-UV^T)^{-1}=A^{-1}+A^{-1}U\big(I-V^TA^{-1}U\big)^{-1}V^TA^{-1}.$$
> Với các nhân tử của $A$ có sẵn, $x=(A-UV^T)^{-1}b$ tính được với chi phí $O(n^2k+k^3)$.

> [!prf]
> Nhân $A-UV^T$ với vế phải:
> $$\begin{aligned}&(A-UV^T)\big(A^{-1}+A^{-1}UM^{-1}V^TA^{-1}\big)\\&=I+UM^{-1}V^TA^{-1}-UV^TA^{-1}-UV^TA^{-1}UM^{-1}V^TA^{-1}\\&=I+U\big[(I-V^TA^{-1}U)M^{-1}-I\big]V^TA^{-1}=I+U[MM^{-1}-I]V^TA^{-1}=I.\end{aligned}$$
> Chi phí: $A^{-1}b$ và $A^{-1}U$ (tức $k$ cột) bằng nhân tử có sẵn tốn $O(n^2)+O(n^2k)$; $V^T(A^{-1}U)$ tốn $O(nk^2)$; giải hệ $k\times k$ với $M$ tốn $O(k^3)$; phần còn lại (nhân với $A^{-1}U$, $V^T$) tốn $O(nk)$.

> [!rem] Chi phí nhân ma trận và phương pháp lặp
> Ta đã giả sử phép nhân $Z=XY$ với $X,Y\in\mathbb R^{n\times n}$ tốn $O(n^3)$, vì $z_{ij}=\sum_kx_{ik}y_{kj}$. Về lý thuyết có các thuật toán $O(n^\omega)$ với $\omega\approx2.37$; việc $\omega$ có thể gần $2$ tùy ý hay không vẫn là bài toán mở. Ta cũng mới tập trung vào phân rã trực tiếp $A$ để giải $Ax=b$; các phương pháp lặp tránh phân rã này sẽ được bàn sau.

# Chuyển sang bài toán thiếu hạng

> [!obs] Khi $A$ thiếu hạng
> Nếu $A$ vuông thiếu hạng thì tồn tại $x\neq0$ với $Ax=0$, và tồn tại $b$ để không có $x$ nào thỏa $Ax=b$ (vì $Ax$ luôn nằm trong $\mathrm{colspan}(A)\neq\mathbb R^n$). Khi đó bài toán được phát biểu lại: tìm $x$ cực tiểu hóa $\|Ax-b\|_2$, và trong các nghiệm cực tiểu, chọn nghiệm có $\|x\|_2$ nhỏ nhất.