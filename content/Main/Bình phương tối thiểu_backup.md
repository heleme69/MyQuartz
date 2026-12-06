
# Bình phương tối thiểu tuyến tính

> [!def] Bài toán bình phương tối thiểu
> Cho $A\in\mathbb R^{m\times n}$ với $m>n$ và $b\in\mathbb R^m$. Bài toán bình phương tối thiểu tuyến tính là
> $$\min_{x\in\mathbb R^n}\|Ax-b\|_2.$$
> Với mỗi $x$, vector $r=b-Ax$ gọi là **phần dư**. Không gian cột của $A$ là $\mathrm{colspan}(A)=\{Ay: y\in\mathbb R^n\}$. Ta nói $A$ có **hạng cột đầy đủ** nếu $\mathrm{rank}(A)=n$, tức các cột của $A$ độc lập tuyến tính. Khi chưa nói gì thêm, ta mặc định $A$ có hạng cột đầy đủ.

> [!prp] Phần dư trực giao với không gian cột
> Vector $x^*$ là nghiệm của **Bài toán bình phương tối thiểu** khi và chỉ khi $b-Ax^*\perp\mathrm{colspan}(A)$.

> [!prf]
> Đặt $r=b-Ax^*$.
>
> ($\Rightarrow$) Giả sử $x^*$ là nghiệm. Phân tích $r=r_1+r_2$ với $r_1\in\mathrm{colspan}(A)$ và $r_2\perp\mathrm{colspan}(A)$ ($r_1$ là hình chiếu vuông góc của $r$ lên không gian con $\mathrm{colspan}(A)$). Giả sử $r_1\neq 0$. Vì $r_1\in\mathrm{colspan}(A)$ nên tồn tại $z$ với $Az=r_1$. Khi đó
> $$b-A(x^*+z)=b-Ax^*-Az=r-r_1=r_2.$$
> Do $r_1\perp r_2$ nên $\|r\|_2^2=\|r_1\|_2^2+\|r_2\|_2^2>\|r_2\|_2^2$, tức $\|b-A(x^*+z)\|_2<\|b-Ax^*\|_2$, mâu thuẫn với tính tối ưu của $x^*$. Vậy $r_1=0$, tức $r=r_2\perp\mathrm{colspan}(A)$.
>
> ($\Leftarrow$) Giả sử $r\perp\mathrm{colspan}(A)$. Với mọi $y$, ta viết $b-Ay=(b-Ax^*)+A(x^*-y)=r+A(x^*-y)$. Vì $A(x^*-y)\in\mathrm{colspan}(A)$ nên $r^{T}A(x^*-y)=0$, do đó
> $$\|b-Ay\|_2^2=\|r\|_2^2+\|A(x^*-y)\|_2^2\ge\|r\|_2^2=\|b-Ax^*\|_2^2.$$
> Vậy $x^*$ là nghiệm.

> [!obs] Khớp đa thức là bình phương tối thiểu
> Cho dữ liệu $(z_1,f_1),\dots,(z_m,f_m)$, ta muốn tìm đa thức bậc ba $p_x(z)=x_1+x_2z+x_3z^2+x_4z^3$ sao cho $\sum_{i=1}^m|p_x(z_i)-f_i|^2$ nhỏ nhất. Các giá trị mô hình được gom bởi ma trận Vandermonde $V$:
> $$\begin{bmatrix}p_x(z_1)\\ \vdots\\ p_x(z_m)\end{bmatrix}=\underbrace{\begin{bmatrix}1&z_1&z_1^2&z_1^3\\1&z_2&z_2^2&z_2^3\\ \vdots&\vdots&\vdots&\vdots\\1&z_m&z_m^2&z_m^3\end{bmatrix}}_{V}\begin{bmatrix}x_1\\x_2\\x_3\\x_4\end{bmatrix}.$$
> Với $f=(f_1,\dots,f_m)^T$, bài toán khớp chính là $\min_x\|Vx-f\|_2$, một **Bài toán bình phương tối thiểu** với $A=V$.

# Phương trình chuẩn

> [!prp] Phương trình chuẩn
> Vector $x$ là nghiệm của **Bài toán bình phương tối thiểu** khi và chỉ khi
> $$A^TAx=A^Tb.$$

> [!prf]
> Theo **Phần dư trực giao với không gian cột**, $x$ là nghiệm khi và chỉ khi $r=b-Ax$ trực giao với $\mathrm{colspan}(A)$. Không gian cột được sinh bởi các cột $a_1,\dots,a_n$ của $A$, nên điều kiện này tương đương $a_i^Tr=0$ với mọi $i$, tức $A^Tr=0$. Khai triển:
> $$A^T(b-Ax)=0\iff A^TAx=A^Tb.$$

> [!prp] Ma trận Gram xác định dương
> Nếu $A$ có hạng cột đầy đủ thì $A^TA\in\mathbb R^{n\times n}$ đối xứng, xác định dương và khả nghịch. Do đó bài toán có nghiệm duy nhất $x=(A^TA)^{-1}A^Tb$.

> [!prf]
> Đối xứng: $(A^TA)^T=A^T(A^T)^T=A^TA$.
>
> Xác định dương: với $x\neq0$, vì các cột của $A$ độc lập tuyến tính nên $Ax\neq0$. Đặt $y=Ax$, ta có
> $$x^TA^TAx=y^Ty=\|y\|_2^2>0.$$
>
> Khả nghịch: nếu $A^TAx=0$ thì $x^TA^TAx=0$, suy ra $x=0$ theo bất đẳng thức trên. Vậy $\ker(A^TA)=\{0\}$.
>
> Nghiệm duy nhất: theo **Phương trình chuẩn**, $x$ là nghiệm khi và chỉ khi $A^TAx=A^Tb$, và hệ này có đúng một nghiệm vì $A^TA$ khả nghịch.

> [!def] Phân rã Cholesky
> Với ma trận đối xứng xác định dương $B\in\mathbb R^{n\times n}$, tồn tại ma trận tam giác dưới $L$ với đường chéo dương sao cho $B=LL^T$, và việc xây dựng $L$ không cần hoán vị (pivot). Ta dùng đây như một kết quả nền tảng về phân rã. Theo **Ma trận Gram xác định dương**, ta áp dụng được cho $B=A^TA$.

# Giá trị kỳ dị và giả nghịch đảo

> [!def] Phân rã giá trị kỳ dị
> Ma trận $Q$ gọi là **trực giao** nếu $Q^TQ=I$. Với mọi $A\in\mathbb R^{m\times n}$ tồn tại $U\in\mathbb R^{m\times m}$ và $V\in\mathbb R^{n\times n}$ trực giao, cùng ma trận "đường chéo" không âm $S\in\mathbb R^{m\times n}$ (chỉ các phần tử $s_{ii}=\sigma_i$ có thể khác $0$) sao cho
> $$A=USV^T,\qquad \sigma_1\ge\sigma_2\ge\dots\ge\sigma_{\min(m,n)}\ge0.$$
> Các $\sigma_i$ là **giá trị kỳ dị**; $\sigma_{\max}=\sigma_1$ và $\sigma_{\min}=\sigma_{\min(m,n)}$. Ta dùng sự tồn tại này như kết quả nền tảng.
>
> Vì $U,V$ khả nghịch nên $\mathrm{rank}(A)=\mathrm{rank}(S)$ bằng số giá trị kỳ dị khác $0$; ký hiệu là $r$.
>
> Với $m>n$, các $m-n$ cột cuối của $U$ chỉ nhân với các hàng $0$ của $S$. Gọi $U_1\in\mathbb R^{m\times n}$ là $n$ cột đầu của $U$ (các cột trực chuẩn) và $S_1=\mathrm{diag}(\sigma_1,\dots,\sigma_n)$, ta được **SVD thu gọn**
> $$A=U_1S_1V^T.$$

> [!prp] Bất biến trực giao
> Với $Q$ trực giao (có số hàng phù hợp) và $M$ bất kỳ: $\|Qv\|_2=\|v\|_2$, $\|QM\|_F=\|M\|_F$, $\|QM\|_2=\|M\|_2$, $\|MQ\|_2=\|M\|_2$ và $\|MQ\|_F=\|M\|_F$.

> [!prf]
> Vector: $\|Qv\|_2^2=v^TQ^TQv=v^Tv=\|v\|_2^2$.
>
> Chuẩn Frobenius: $\|QM\|_F^2$ là tổng bình phương độ dài các cột $Qm_j$ của $QM$; mỗi cột có $\|Qm_j\|_2=\|m_j\|_2$ nên $\|QM\|_F=\|M\|_F$. Vì $\|MQ\|_F=\|Q^TM^T\|_F$ và $Q^T$ cũng trực giao (khi $Q$ vuông), ta được $\|MQ\|_F=\|M^T\|_F=\|M\|_F$.
>
> Chuẩn hai: $\|QM\|_2=\max_{\|x\|_2=1}\|QMx\|_2=\max_{\|x\|_2=1}\|Mx\|_2=\|M\|_2$. Với $Q$ vuông, $x\mapsto Qx$ là song ánh của mặt cầu đơn vị lên chính nó, nên $\|MQ\|_2=\max_{\|x\|_2=1}\|MQx\|_2=\max_{\|y\|_2=1}\|My\|_2=\|M\|_2$.

> [!prp] Chuẩn hai qua giá trị kỳ dị
> Nếu $D$ là ma trận đường chéo (chữ nhật) với các phần tử $d_{ii}$ thì $\|D\|_2=\max_i|d_{ii}|$. Do đó $\|A\|_2=\sigma_{\max}(A)$ và $\|A\|_F^2=\sum_i\sigma_i^2$.

> [!prf]
> Với mọi $y$: $\|Dy\|_2^2=\sum_i d_{ii}^2y_i^2\le\big(\max_i d_{ii}^2\big)\sum_iy_i^2$, nên $\|D\|_2\le\max_i|d_{ii}|$. Nếu chỉ số $k$ đạt cực đại thì $\|De_k\|_2=|d_{kk}|$, nên dấu bằng xảy ra.
>
> Với $A=USV^T$, theo **Bất biến trực giao** ta có $\|A\|_2=\|S\|_2=\max_i\sigma_i=\sigma_1$ và $\|A\|_F=\|S\|_F=\big(\sum_i\sigma_i^2\big)^{1/2}$.

> [!def] Giả nghịch đảo
> Với $A=USV^T$, **giả nghịch đảo** là
> $$A^+=VS^+U^T\in\mathbb R^{n\times m},$$
> trong đó $S^+\in\mathbb R^{n\times m}$ là ma trận đường chéo với $s^+_{ii}=1/\sigma_i$ nếu $\sigma_i\neq0$ và $s^+_{ii}=0$ nếu $\sigma_i=0$. Định nghĩa này áp dụng cả khi $A$ thiếu hạng.

> [!prp] Chuẩn của giả nghịch đảo
> $\|A^+\|_2=1/\sigma_r$ với $r=\mathrm{rank}(A)$. Khi $A$ có hạng cột đầy đủ, $\|A^+\|_2=1/\sigma_{\min}(A)$.

> [!prf]
> $V$ và $U^T$ trực giao nên theo **Bất biến trực giao**, $\|A^+\|_2=\|S^+\|_2$. Theo **Chuẩn hai qua giá trị kỳ dị** (phần ma trận đường chéo), $\|S^+\|_2=\max_i s^+_{ii}=\max_{i\le r}1/\sigma_i=1/\sigma_r$. Khi $r=n$, $\sigma_r=\sigma_n=\sigma_{\min}$.

> [!prp] Bốn điều kiện Moore–Penrose
> $A^+$ thỏa:
> 1. $AA^+A=A$;
> 2. $A^+AA^+=A^+$;
> 3. $(AA^+)^T=AA^+$;
> 4. $(A^+A)^T=A^+A$.

> [!prf]
> Trước hết, tính trực tiếp trên các phần tử đường chéo: $S^+S$ là ma trận $n\times n$ có đường chéo $s^+_{ii}\sigma_i$, bằng $1$ nếu $\sigma_i\neq0$ và $0$ nếu $\sigma_i=0$. Tức
> $$S^+S=\begin{bmatrix}I_r&0\\0&0\end{bmatrix}\in\mathbb R^{n\times n},\qquad SS^+=\begin{bmatrix}I_r&0\\0&0\end{bmatrix}\in\mathbb R^{m\times m}.$$
> Cả hai đối xứng. Ngoài ra $SS^+S=S$ và $S^+SS^+=S^+$ (nhân từng phần tử đường chéo: $\sigma_i\sigma_i^+\sigma_i=\sigma_i$ và $\sigma_i^+\sigma_i\sigma_i^+=\sigma_i^+$, kể cả khi $\sigma_i=0$).
>
> Dùng $U^TU=I$ và $V^TV=I$:
> $$AA^+A=USV^T\,VS^+U^T\,USV^T=U(SS^+S)V^T=USV^T=A,$$
> $$A^+AA^+=VS^+U^T\,USV^T\,VS^+U^T=V(S^+SS^+)U^T=VS^+U^T=A^+.$$
> Với điều kiện đối xứng:
> $$AA^+=USV^T\,VS^+U^T=U(SS^+)U^T,\qquad A^+A=VS^+U^T\,USV^T=V(S^+S)V^T.$$
> Chuyển vị: $(U(SS^+)U^T)^T=U(SS^+)^TU^T=U(SS^+)U^T$, tương tự cho $A^+A$.

> [!prp] Giả nghịch đảo duy nhất
> Nếu $X,Y\in\mathbb R^{n\times m}$ cùng thỏa bốn điều kiện của **Bốn điều kiện Moore–Penrose** (thay $A^+$ bởi $X$ hoặc $Y$) thì $X=Y$. Do đó $A^+$ không phụ thuộc vào cách chọn SVD, và nếu $A$ khả nghịch thì $A^+=A^{-1}$.

> [!prf]
> Ta chứng minh $X=XAY$. Dùng điều kiện (2), rồi (3) cho $X$, rồi (1) cho $Y$:
> $$X=XAX=X(AX)^T=XX^TA^T=XX^T(AYA)^T=XX^TA^TY^TA^T.$$
> Nhóm lại $X\,(X^TA^T)(Y^TA^T)=X(AX)^T(AY)^T=X(AX)(AY)$ (dùng điều kiện (3) cho $X$ và $Y$), rồi $X(AX)(AY)=(XAX)AY=XAY$.
>
> Đối xứng vai trò, ta chứng minh $Y=XAY$. Dùng (2), rồi (4) cho $Y$, rồi (1) cho $A$:
> $$Y=YAY=(YA)^TY=A^TY^TY=(AXA)^TY^TY=A^TX^TA^TY^TY.$$
> Nhóm $(A^TX^T)(A^TY^T)Y=(XA)^{T\,T}\cdots$; cụ thể $A^TX^T=(XA)^T=XA$ và $A^TY^T=(YA)^T=YA$ theo (4), nên $Y=(XA)(YA)Y=XA(YAY)=XAY$.
>
> Vậy $X=XAY=Y$. Nếu $A$ khả nghịch thì $A^{-1}$ thỏa bốn điều kiện (với $AA^{-1}=I$ đối xứng), nên $A^+=A^{-1}$.

> [!prp] Giả nghịch đảo của ma trận cột đầy đủ
> Nếu $\mathrm{rank}(A)=n$ thì $A^+=(A^TA)^{-1}A^T$. Do đó nghiệm của **Bài toán bình phương tối thiểu** là $x=A^+b$.

> [!prf]
> Dùng SVD thu gọn $A=U_1S_1V^T$ với $S_1=\mathrm{diag}(\sigma_1,\dots,\sigma_n)$, mọi $\sigma_i>0$, và $U_1^TU_1=I$:
> $$A^TA=VS_1U_1^T\,U_1S_1V^T=VS_1^2V^T.$$
> Vì $V$ trực giao vuông nên $V^{-1}=V^T$, do đó $(A^TA)^{-1}=VS_1^{-2}V^T$. Nhân với $A^T=VS_1U_1^T$:
> $$(A^TA)^{-1}A^T=VS_1^{-2}V^T\,VS_1U_1^T=VS_1^{-1}U_1^T.$$
> Mặt khác $S^+=[\,S_1^{-1}\ \ 0\,]$ nên $A^+=VS^+U^T=VS_1^{-1}U_1^T$. Hai biểu thức trùng nhau.
>
> Nghiệm: theo **Ma trận Gram xác định dương**, $x=(A^TA)^{-1}A^Tb=A^+b$.

> [!def] Số điều kiện của ma trận chữ nhật
> Với $A\in\mathbb R^{m\times n}$ có hạng cột đầy đủ, **số điều kiện** là
> $$\kappa(A)=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}=\|A\|_2\,\|A^+\|_2,$$
> đẳng thức thứ hai theo **Chuẩn hai qua giá trị kỳ dị** và **Chuẩn của giả nghịch đảo**.

# Phép chiếu trực giao

> [!def] Phép chiếu trực giao
> Ma trận $P\in\mathbb R^{n\times n}$ là **phép chiếu trực giao** nếu $P^2=P$ và $P^T=P$. Ảnh của nó là $\mathrm{range}(P)=\{Px\}$.

> [!prp] Phần bù của phép chiếu
> Với $P$ là **Phép chiếu trực giao**: (a) $Pz=z$ với mọi $z\in\mathrm{range}(P)$; (b) $I-P$ cũng là phép chiếu trực giao; (c) $(I-P)x\perp\mathrm{range}(P)$ với mọi $x$.

> [!prf]
> (a) Nếu $z=Py$ thì $Pz=P^2y=Py=z$.
>
> (b) $(I-P)^2=I-2P+P^2=I-2P+P=I-P$ và $(I-P)^T=I-P^T=I-P$.
>
> (c) Với $z=Py\in\mathrm{range}(P)$: $z^T(I-P)x=y^TP^T(I-P)x=y^TP(I-P)x=y^T(P-P^2)x=0$.

> [!prp] Hình chiếu là điểm gần nhất
> Với $P$ là phép chiếu trực giao, mọi $x$ và mọi $w\in\mathrm{range}(P)$:
> $$\|x-w\|_2^2=\|x-Px\|_2^2+\|Px-w\|_2^2.$$
> Do đó $Px$ là điểm duy nhất của $\mathrm{range}(P)$ gần $x$ nhất.

> [!prf]
> Viết $x-w=(x-Px)+(Px-w)$. Ta có $x-Px=(I-P)x\perp\mathrm{range}(P)$ theo **Phần bù của phép chiếu** (c), còn $Px-w\in\mathrm{range}(P)$ (vì cả $Px$ và $w$ thuộc $\mathrm{range}(P)$, một không gian con). Hai số hạng trực giao nên định lý Pythagoras cho đẳng thức. Số hạng $\|Px-w\|_2^2\ge0$ bằng $0$ khi và chỉ khi $w=Px$.

> [!prp] Phép chiếu lên span của hệ trực chuẩn
> Cho $Q=[\,q_1\ \cdots\ q_k\,]\in\mathbb R^{n\times k}$ có các cột trực chuẩn ($Q^TQ=I$). Khi đó
> $$P=QQ^T=\sum_{i=1}^kq_iq_i^T$$
> là phép chiếu trực giao với $\mathrm{range}(P)=\mathrm{span}\{q_1,\dots,q_k\}$. Nếu $[\,Q\ \ \bar Q\,]$ là ma trận trực giao vuông thì $I-P=\bar Q\bar Q^T$.

> [!prf]
> $P^2=Q(Q^TQ)Q^T=QQ^T=P$ và $P^T=(Q^T)^TQ^T=QQ^T=P$.
>
> Ảnh: $Px=Q(Q^Tx)\in\mathrm{span}\{q_i\}$. Ngược lại nếu $x=Qc$ thì $Px=QQ^TQc=Qc=x$. Vậy $\mathrm{range}(P)=\mathrm{span}\{q_i\}$.
>
> Phần bù: $[\,Q\ \ \bar Q\,]$ trực giao vuông nên $[\,Q\ \ \bar Q\,][\,Q\ \ \bar Q\,]^T=I$, tức $QQ^T+\bar Q\bar Q^T=I$. Suy ra $I-P=\bar Q\bar Q^T$.

> [!prp] Phép chiếu của giả nghịch đảo
> Gọi $r=\mathrm{rank}(A)$, $U_r,V_r$ là $r$ cột đầu của $U,V$. Khi đó $AA^+=U_rU_r^T$ là phép chiếu trực giao lên $\mathrm{colspan}(A)$, và $A^+A=V_rV_r^T$ là phép chiếu trực giao lên $\mathrm{rowspan}(A)=\mathrm{colspan}(A^T)$.

> [!prf]
> Theo chứng minh của **Bốn điều kiện Moore–Penrose**, $AA^+=U(SS^+)U^T$ với $SS^+=\mathrm{diag}(I_r,0)$, nên $AA^+=U_rU_r^T$. Theo **Phép chiếu lên span của hệ trực chuẩn**, đây là phép chiếu lên $\mathrm{span}(U_r)$.
>
> Ta chỉ ra $\mathrm{colspan}(A)=\mathrm{span}(U_r)$. Mọi $Ay=U(SV^Ty)=U(Sw)$ với $w=V^Ty$, và vì $V$ khả nghịch nên $w$ chạy khắp $\mathbb R^n$. Vector $Sw$ chỉ có $r$ phần tử đầu khác $0$, bằng $\sigma_iw_i$ với $\sigma_i\neq0$, nên chúng nhận mọi giá trị. Do đó $U(Sw)$ chạy khắp $\mathrm{span}(U_r)$.
>
> Tương tự $A^T=VS^TU^T$ nên $\mathrm{colspan}(A^T)=\mathrm{span}(V_r)$, và $A^+A=V(S^+S)V^T=V_rV_r^T$.

# Nghiệm tổng quát của bình phương tối thiểu

> [!obs] Thiếu hạng làm mất tính duy nhất
> Nếu $\mathrm{rank}(A)<n$ thì $\ker(A)\neq\{0\}$: lấy $z\neq0$ với $Az=0$, khi đó $A(x+z)=Ax$ nhưng $x+z\neq x$. Vì thế nghiệm của **Bài toán bình phương tối thiểu** không còn duy nhất, và ta chọn nghiệm có chuẩn nhỏ nhất.

> [!prp] Nghiệm chuẩn tối thiểu
> Với $A$ bất kỳ (kể cả thiếu hạng), tập các nghiệm của $\min_x\|Ax-b\|_2$ chính là $\{x:\ Ax=AA^+b\}=A^+b+\ker(A)$. Trong tập đó, $x=A^+b$ là phần tử duy nhất có chuẩn nhỏ nhất; nó nằm trong $\mathrm{rowspan}(A)$.

> [!prf]
> Đặt $P=AA^+$, là phép chiếu trực giao lên $\mathrm{colspan}(A)$ theo **Phép chiếu của giả nghịch đảo**.
>
> Tập nghiệm: với mọi $x$, $Ax\in\mathrm{colspan}(A)=\mathrm{range}(P)$. Theo **Hình chiếu là điểm gần nhất** với $w=Ax$:
> $$\|b-Ax\|_2^2=\|b-Pb\|_2^2+\|Pb-Ax\|_2^2.$$
> Số hạng đầu không phụ thuộc $x$ và giá trị nhỏ nhất đạt được (tại $x=A^+b$ vì $AA^+b=Pb$). Do đó $x$ là nghiệm khi và chỉ khi $Ax=Pb=AA^+b$. Vì $A(A^+b)=AA^+b$ nên tập nghiệm là $A^+b+\ker(A)$.
>
> Chuẩn tối thiểu: đặt $x_0=A^+b$. Theo điều kiện (2) của **Bốn điều kiện Moore–Penrose**, $x_0=A^+AA^+b=(A^+A)x_0\in\mathrm{range}(A^+A)=\mathrm{rowspan}(A)$. Mọi nghiệm khác có dạng $x'=x_0+z$ với $Az=0$. Vector $z$ trực giao với $\mathrm{rowspan}(A)$: với $w=A^Ty$ ta có $w^Tz=y^TAz=0$. Do đó $x_0^Tz=0$ và
> $$\|x'\|_2^2=\|x_0\|_2^2+\|z\|_2^2\ge\|x_0\|_2^2,$$
> với dấu bằng chỉ khi $z=0$.

# Độ nhạy của bình phương tối thiểu

> [!obs] Góc giữa vế phải và không gian cột
> Cho $x$ là nghiệm và $b\neq0$. Đặt $r=b-Ax$. Theo **Phần dư trực giao với không gian cột**, $r\perp Ax$, nên $\|b\|_2^2=\|Ax\|_2^2+\|r\|_2^2$. Ta định nghĩa góc $\theta\in[0,\pi/2]$ bởi $\cos\theta=\|Ax\|_2/\|b\|_2$, tức $\theta$ là góc giữa $b$ và $\mathrm{colspan}(A)$. Khi đó $\|b\|_2/\|Ax\|_2=1/\cos\theta$, và đại lượng này lớn nhất khi $b$ gần như trực giao với $\mathrm{colspan}(A)$.

> [!prp] Độ nhạy theo vế phải
> Cho $A$ có hạng cột đầy đủ, $x$ là nghiệm ứng với $b$ và $x+\delta x$ là nghiệm ứng với $b+\delta b$. Khi đó
> $$\frac{\|\delta x\|_2}{\|x\|_2}\le\kappa(A)\cdot\frac{\|b\|_2}{\|Ax\|_2}\cdot\frac{\|\delta b\|_2}{\|b\|_2}=\frac{\kappa(A)}{\cos\theta}\cdot\frac{\|\delta b\|_2}{\|b\|_2}.$$

> [!prf]
> Theo **Giả nghịch đảo của ma trận cột đầy đủ**, $x=A^+b$ và $x+\delta x=A^+(b+\delta b)$, nên $\delta x=A^+\delta b$ và
> $$\|\delta x\|_2\le\|A^+\|_2\,\|\delta b\|_2.$$
> Mặt khác $\|Ax\|_2\le\|A\|_2\|x\|_2$, tức $\dfrac1{\|x\|_2}\le\dfrac{\|A\|_2}{\|Ax\|_2}$. Nhân hai bất đẳng thức:
> $$\frac{\|\delta x\|_2}{\|x\|_2}\le\|A^+\|_2\|A\|_2\frac{\|\delta b\|_2}{\|Ax\|_2}=\kappa(A)\frac{\|b\|_2}{\|Ax\|_2}\cdot\frac{\|\delta b\|_2}{\|b\|_2}.$$
> Đẳng thức cuối theo **Góc giữa vế phải và không gian cột**.

# Thuật toán phương trình chuẩn và tính ổn định

> [!def] Thuật toán phương trình chuẩn
> Với $A$ hạng cột đầy đủ, giải **Phương trình chuẩn** $A^TAx=A^Tb$ như sau:
> 1. Tính $B=A^TA$: chi phí $O(mn^2)$.
> 2. Phân rã **Phân rã Cholesky** $B=LL^T$: chi phí $O(n^3)$.
> 3. Tính $y=A^Tb$: chi phí $O(mn)$.
> 4. Giải $LL^Tx=y$ bằng hai hệ tam giác: chi phí $O(n^2)$.
>
> Bước 3 và 4 là phần phụ thuộc $b$; với vế phải mới chỉ cần lặp lại hai bước này.

> [!prp] Độ nhạy của hệ tuyến tính
> Cho $B$ khả nghịch, $Bx=y$ và $B(x+\delta x)=y+\delta y$. Khi đó
> $$\frac{\|\delta x\|_2}{\|x\|_2}\le\|B\|_2\|B^{-1}\|_2\frac{\|\delta y\|_2}{\|y\|_2}.$$

> [!prf]
> Trừ hai hệ: $B\delta x=\delta y$, nên $\delta x=B^{-1}\delta y$ và $\|\delta x\|_2\le\|B^{-1}\|_2\|\delta y\|_2$. Từ $y=Bx$ ta có $\|y\|_2\le\|B\|_2\|x\|_2$, tức $1/\|x\|_2\le\|B\|_2/\|y\|_2$. Nhân hai bất đẳng thức cho kết quả.

> [!prp] Bình phương số điều kiện
> Với $A$ hạng cột đầy đủ và $B=A^TA$:
> $$\sigma_{\max}(B)=\sigma_{\max}(A)^2,\quad\sigma_{\min}(B)=\sigma_{\min}(A)^2,\quad\|B\|_2\|B^{-1}\|_2=\kappa(A)^2.$$

> [!prf]
> Trong chứng minh của **Giả nghịch đảo của ma trận cột đầy đủ** ta có $B=VS_1^2V^T$, với $V$ trực giao và $S_1^2=\mathrm{diag}(\sigma_1^2,\dots,\sigma_n^2)$ đường chéo dương, sắp giảm dần. Đây là một SVD của $B$, nên các giá trị kỳ dị của $B$ là $\sigma_i^2$. Do đó $\sigma_{\max}(B)=\sigma_1^2$ và $\sigma_{\min}(B)=\sigma_n^2$.
>
> Theo **Chuẩn hai qua giá trị kỳ dị**, $\|B\|_2=\sigma_1^2$. Theo **Chuẩn của giả nghịch đảo** với $B^{-1}=B^+$ (**Giả nghịch đảo duy nhất**), $\|B^{-1}\|_2=1/\sigma_n^2$. Vậy $\|B\|_2\|B^{-1}\|_2=\sigma_1^2/\sigma_n^2=\kappa(A)^2$.

> [!obs] Phương trình chuẩn không ổn định
> Giả sử $y=A^Tb$ được tính với sai số tương đối $\|\delta y\|_2/\|y\|_2=O(\varepsilon_{\mathrm{mach}})$. Theo **Độ nhạy của hệ tuyến tính** và **Bình phương số điều kiện**, sai số trong nghiệm của $Bx=y$ có thể lên tới
> $$\frac{\|\delta x\|_2}{\|x\|_2}\le\kappa(A)^2\,O(\varepsilon_{\mathrm{mach}}).$$
> Phương pháp **Thuật toán phương trình chuẩn** bình phương số điều kiện của bài toán.

> [!rem] Chưa tối ưu khi $b\in\mathrm{colspan}(A)$
> Khi $b\in\mathrm{colspan}(A)$ ta có $r=0$, tức $\cos\theta=1$ trong **Độ nhạy theo vế phải**, và độ nhạy thực của bài toán chỉ là $\kappa(A)$. Ta mong muốn sai số $O(\kappa(A)\varepsilon_{\mathrm{mach}})$, nhưng **Phương trình chuẩn không ổn định** cho $\kappa(A)^2$. Nguyên nhân là phép nhân với $A^T$ có thể tạo ra các kết quả trung gian lớn. Cách khắc phục là trực giao hóa các cột của $A$.

# Phân rã QR

> [!def] Phân rã QR
> Cho $A\in\mathbb R^{m\times n}$ với $m\ge n$. **Phân rã QR** là một biểu diễn
> $$A=\tilde Q\begin{bmatrix}R\\0\end{bmatrix}\quad(\text{dạng đầy đủ}),\qquad A=QR\quad(\text{dạng thu gọn}),$$
> với $\tilde Q=[\,Q\ \ \bar Q\,]\in\mathbb R^{m\times m}$ trực giao, $Q\in\mathbb R^{m\times n}$ gồm $n$ cột đầu của $\tilde Q$ (các cột trực chuẩn), và $R\in\mathbb R^{n\times n}$ tam giác trên. Dạng thu gọn suy từ dạng đầy đủ bằng nhân khối: $\tilde Q\begin{bmatrix}R\\0\end{bmatrix}=QR+\bar Q\cdot0=QR$.

> [!prp] QR từ Cholesky
> Nếu $A$ có hạng cột đầy đủ thì $A$ có phân rã QR thu gọn $A=QR$ với $R$ tam giác trên khả nghịch.

> [!prf]
> Theo **Ma trận Gram xác định dương** và **Phân rã Cholesky**, tồn tại $L$ tam giác dưới khả nghịch với $A^TA=LL^T$. Đặt
> $$Q=AL^{-T},\qquad R=L^T.$$
> Khi đó $QR=AL^{-T}L^T=A$, $R$ tam giác trên và khả nghịch, và
> $$Q^TQ=L^{-1}A^TA\,L^{-T}=L^{-1}LL^TL^{-T}=I.$$
> Vậy $Q$ có các cột trực chuẩn.

> [!obs] Cholesky QR kế thừa bất ổn
> Cách xây dựng trong **QR từ Cholesky** đi qua $A^TA$, nên có cùng vấn đề với **Phương trình chuẩn không ổn định**: số điều kiện bị bình phương. Vấn đề này có thể giảm bằng cách lặp lại phép trực giao hóa. Các thuật toán trong các mục sau tránh $A^TA$ hoàn toàn.

> [!prp] Bình phương tối thiểu qua QR
> Cho $A=QR$ là **Phân rã QR** thu gọn với $\mathrm{rank}(A)=n$. Khi đó $x$ là nghiệm của **Bài toán bình phương tối thiểu** khi và chỉ khi
> $$Rx=Q^Tb.$$

> [!prf]
> Vì $A$ hạng cột đầy đủ và $A=QR$ nên $R$ khả nghịch (nếu $Rz=0$ thì $Az=0$, suy ra $z=0$). Theo **Phương trình chuẩn**, $x$ là nghiệm khi và chỉ khi $A^T(b-Ax)=0$. Thay $A^T=R^TQ^T$:
> $$R^TQ^T(b-Ax)=0\iff Q^T(b-Ax)=0,$$
> vì $R^T$ khả nghịch. Khai triển với $Q^TQ=I$:
> $$Q^Tb-Q^TQRx=0\iff Rx=Q^Tb.$$

> [!obs] Chi phí và lý do ổn định
> Tính $Q^Tb$ tốn $O(mn)$ và giải hệ tam giác $Rx=Q^Tb$ tốn $O(n^2)$. Hệ cần giải có kích thước $n\times n$ và không đi qua $A^TA$. Phép nhân với ma trận có cột trực chuẩn không khuếch đại sai số tuyệt đối, vì $\|Q^Tv\|_2\le\|v\|_2$: thật vậy $\|Q^Tv\|_2^2=\|QQ^Tv\|_2^2\le\|v\|_2^2$ do $QQ^T$ là phép chiếu (theo **Phép chiếu lên span của hệ trực chuẩn** và **Hình chiếu là điểm gần nhất** với $w=0$).

# Trực giao hóa Gram–Schmidt

> [!def] Gram–Schmidt cổ điển
> Cho $A=[\,a_1\ \cdots\ a_n\,]$ có hạng cột đầy đủ. Với $j=1,\dots,n$:
> $$r_{ij}=q_i^Ta_j\ (i<j),\qquad \hat q=a_j-\sum_{i=1}^{j-1}r_{ij}q_i,\qquad r_{jj}=\|\hat q\|_2,\qquad q_j=\hat q/r_{jj}.$$
> (Với $j=1$ tổng rỗng nên $\hat q=a_1$.)

> [!def] Gram–Schmidt cải tiến
> Với $j=1,\dots,n$: đặt $\hat q^{(0)}=a_j$; với $k=1,\dots,j-1$,
> $$r_{kj}=q_k^T\hat q^{(k-1)},\qquad \hat q^{(k)}=\hat q^{(k-1)}-r_{kj}q_k;$$
> rồi $r_{jj}=\|\hat q^{(j-1)}\|_2$ và $q_j=\hat q^{(j-1)}/r_{jj}$. Khác với **Gram–Schmidt cổ điển**, tích vô hướng dùng vector đã được trực giao hóa một phần thay vì $a_j$.

> [!prp] Gram–Schmidt cho ra phân rã QR
> Với $A$ hạng cột đầy đủ, **Gram–Schmidt cổ điển** chạy được (mọi $r_{jj}>0$) và với mọi $j$: $q_1,\dots,q_j$ trực chuẩn, $\mathrm{span}\{q_1,\dots,q_j\}=\mathrm{span}\{a_1,\dots,a_j\}$ và $a_j=\sum_{i\le j}r_{ij}q_i$. Do đó $A=QR$ là **Phân rã QR** thu gọn với $r_{jj}>0$.

> [!prf]
> Quy nạp theo $j$. Với $j=1$: $a_1\neq0$ (cột của ma trận hạng cột đầy đủ), $q_1=a_1/\|a_1\|_2$ có chuẩn $1$, và $a_1=r_{11}q_1$.
>
> Giả sử đúng cho $j-1$. Đặt $\hat q=a_j-\sum_{i<j}r_{ij}q_i$. Với $k<j$, dùng $q_k^Tq_i=\delta_{ki}$:
> $$q_k^T\hat q=q_k^Ta_j-\sum_{i<j}r_{ij}q_k^Tq_i=r_{kj}-r_{kj}=0.$$
> Nếu $\hat q=0$ thì $a_j\in\mathrm{span}\{q_1,\dots,q_{j-1}\}=\mathrm{span}\{a_1,\dots,a_{j-1}\}$, mâu thuẫn với tính độc lập của các cột. Vậy $r_{jj}=\|\hat q\|_2>0$, $q_j$ là vector đơn vị và trực giao với $q_1,\dots,q_{j-1}$.
>
> Bao tuyến tính: $q_j\in\mathrm{span}\{a_j,q_1,\dots,q_{j-1}\}\subseteq\mathrm{span}\{a_1,\dots,a_j\}$, và $a_j=\hat q+\sum_{i<j}r_{ij}q_i=r_{jj}q_j+\sum_{i<j}r_{ij}q_i\in\mathrm{span}\{q_1,\dots,q_j\}$. Hai không gian cùng chứa nhau nên bằng nhau.
>
> Cuối cùng, $a_j=\sum_{i\le j}r_{ij}q_i$ nghĩa là $R=(r_{ij})$ (với $r_{ij}=0$ khi $i>j$) tam giác trên và $A=QR$.

> [!prp] Gram–Schmidt cải tiến tương đương trong số học chính xác
> Trong số học chính xác, **Gram–Schmidt cải tiến** và **Gram–Schmidt cổ điển** cho cùng $Q$ và $R$.

> [!prf]
> Quy nạp theo $j$. Giả sử hai thuật toán cho cùng $q_1,\dots,q_{j-1}$, trực chuẩn theo **Gram–Schmidt cho ra phân rã QR**. Ta chứng minh bằng quy nạp theo $k$ rằng $\hat q^{(k)}=a_j-\sum_{i\le k}(q_i^Ta_j)q_i$.
>
> $k=0$: $\hat q^{(0)}=a_j$. Với $k\ge1$, giả sử đúng cho $k-1$. Dùng tính trực chuẩn:
> $$q_k^T\hat q^{(k-1)}=q_k^Ta_j-\sum_{i<k}(q_i^Ta_j)\,q_k^Tq_i=q_k^Ta_j.$$
> Suy ra $r_{kj}$ của hai thuật toán bằng nhau, và $\hat q^{(k)}=\hat q^{(k-1)}-(q_k^Ta_j)q_k=a_j-\sum_{i\le k}(q_i^Ta_j)q_i$.
>
> Tại $k=j-1$ ta được đúng vector $\hat q$ của bản cổ điển, nên $r_{jj}$ và $q_j$ trùng nhau.

> [!obs] Gram–Schmidt là phép chiếu
> Đặt $Q_{j-1}=[\,q_1\ \cdots\ q_{j-1}\,]$ và $P=Q_{j-1}Q_{j-1}^T$, là phép chiếu lên $\mathrm{span}\{q_1,\dots,q_{j-1}\}$ theo **Phép chiếu lên span của hệ trực chuẩn**. Dạng cổ điển là $\hat q=(I-P)a_j$. Dạng cải tiến là
> $$\hat q=(I-q_{j-1}q_{j-1}^T)\cdots(I-q_1q_1^T)\,a_j.$$
> Trong số học chính xác hai dạng bằng nhau vì với $q_i$ trực chuẩn, các tích chéo triệt tiêu: $q_kq_k^Tq_lq_l^T=0$ khi $k\neq l$, nên $\prod_{k<j}(I-q_kq_k^T)=I-\sum_{k<j}q_kq_k^T=I-P$.
>
> Trong số học hữu hạn, các $\hat q_i$ tính được không còn trực giao tuyệt đối và sinh ra không gian hơi lệch. Khi đó $\hat P=\hat Q\hat Q^T$ trong bản cổ điển không còn là phép chiếu trực giao. Mỗi thừa số $I-\hat q_k\hat q_k^T$ trong bản cải tiến vẫn là phép chiếu trực giao khi $\hat q_k$ được chuẩn hóa chính xác, nên tích của chúng xấp xỉ $I-P$ tốt hơn.

> [!obs] Chi phí của Gram–Schmidt
> Cả hai dạng có $O(n^2)$ vòng lặp trong (cụ thể $\sum_j(j-1)\approx n^2/2$), mỗi vòng gồm một tích vô hướng và một phép cộng vector độ dài $m$, tức $O(m)$. Tổng chi phí $O(mn^2)$.

> [!obs] Triệt tiêu khi các cột gần song song
> Cho $q_1\perp q_2$ đơn vị và $A=[\,a_1\ \ a_2\,]=[\,q_1\ \ q_1+\alpha q_2\,]$ với $0<\alpha\ll1$. Gram–Schmidt tính
> $$u=a_2-q_1\langle q_1,a_2\rangle=(q_1+\alpha q_2)-q_1=\alpha q_2.$$
> Phép trừ dấu phẩy động $\hat u=\mathrm{fl}(a_2-q_1)$ gần như trừ hai số bằng nhau: sai số tuyệt đối cỡ $\varepsilon_{\mathrm{mach}}$ trong khi $\|u\|_2=\alpha$, nên sai số tương đối cỡ $\varepsilon_{\mathrm{mach}}/\alpha$.
>
> Số điều kiện: $A=[\,q_1\ \ q_2\,]\begin{bmatrix}1&1\\0&\alpha\end{bmatrix}$ nên $A$ và $R_0=\begin{bmatrix}1&1\\0&\alpha\end{bmatrix}$ có cùng giá trị kỳ dị (vì $[q_1\ q_2]$ có cột trực chuẩn). Ta có $\sigma_1\sigma_2=|\det R_0|=\alpha$ và $\sigma_1^2+\sigma_2^2=\|R_0\|_F^2=2+\alpha^2$, nên $\sigma_1\approx\sqrt2$, $\sigma_2\approx\alpha/\sqrt2$ và $\kappa(A)\approx2/\alpha$. Vậy sai số trên cỡ $\kappa(A)\varepsilon_{\mathrm{mach}}$.

> [!rem] Mức mất trực giao
> Nói chung, độ mất trực giao $\|I-\hat Q^T\hat Q\|_2$ của **Gram–Schmidt cải tiến** cỡ $O(\kappa(A)\varepsilon_{\mathrm{mach}})$, còn **Gram–Schmidt cổ điển** có thể tệ hơn. Phát biểu này chỉ nêu để so sánh, ta không chứng minh ở đây. Để có tính ổn định không phụ thuộc $\kappa(A)$, ta dùng các phép biến đổi trực giao thay cho phép chiếu.

# Phản xạ Householder

> [!def] Phản xạ Householder
> Với $u\in\mathbb R^m$, $\|u\|_2=1$, **phản xạ Householder** là
> $$H=I-2uu^T.$$
> Khi đó $Hv=v-2u\langle u,v\rangle$.

> [!prp] Tính chất của phản xạ Householder
> $H$ đối xứng, trực giao và $H^{-1}=H^T=H$. Hơn nữa $Hu=-u$ và $Hw=w$ với mọi $w\perp u$.

> [!prf]
> Đối xứng: $H^T=I-2(uu^T)^T=I-2uu^T=H$. Khai triển $H^2$ với $u^Tu=1$:
> $$H^2=I-4uu^T+4u(u^Tu)u^T=I-4uu^T+4uu^T=I.$$
> Do đó $H^TH=H^2=I$, và $H^{-1}=H=H^T$. Cuối cùng $Hu=u-2u(u^Tu)=-u$, và nếu $u^Tw=0$ thì $Hw=w-2u(u^Tw)=w$.
>
> Như vậy $Hv$ đổi dấu thành phần của $v$ theo hướng $u$ và giữ nguyên thành phần trong siêu phẳng $u^\perp$, tức $H$ là phép đối xứng qua siêu phẳng $u^\perp$.

> [!prp] Phản xạ đưa vector về trục
> Cho $a\in\mathbb R^m$, $a\neq0$ và $s\in\{+1,-1\}$ sao cho $v=a-s\|a\|_2e_1\neq0$. Đặt $u=v/\|v\|_2$ và $H=I-2uu^T$. Khi đó
> $$Ha=s\|a\|_2\,e_1.$$

> [!prf]
> Tính hai đại lượng cần dùng, với $e_1^Ta=a_1$ và $s^2=1$:
> $$v^Tv=\|a\|_2^2-2s\|a\|_2a_1+\|a\|_2^2=2\|a\|_2(\|a\|_2-sa_1),$$
> $$v^Ta=\|a\|_2^2-s\|a\|_2a_1=\|a\|_2(\|a\|_2-sa_1).$$
> Vì $v\neq0$ nên $v^Tv>0$, do đó $\|a\|_2-sa_1\neq0$. Khi đó
> $$Ha=a-\frac{2v\,(v^Ta)}{v^Tv}=a-\frac{2v\,\|a\|_2(\|a\|_2-sa_1)}{2\|a\|_2(\|a\|_2-sa_1)}=a-v=s\|a\|_2e_1.$$

> [!obs] Chọn dấu để tránh triệt tiêu
> Thành phần đầu của $v=a-s\|a\|_2e_1$ là $a_1-s\|a\|_2$. Nếu $a\approx\|a\|_2e_1$ (tức $a_1\approx\|a\|_2$) và ta chọn $s=+1$, phép trừ này gần như trừ hai số bằng nhau và gây triệt tiêu. Ta chọn $s=-\mathrm{sgn}(a_1)$, với $\mathrm{sgn}(a_1)=1$ nếu $a_1\ge0$ và $-1$ nếu $a_1<0$, để $v_1=a_1+\mathrm{sgn}(a_1)\|a\|_2$ cộng hai số cùng dấu. Khi đó $\|a\|_2-sa_1=\|a\|_2+|a_1|>0$, nên $v\neq0$ với mọi $a\neq0$, và $Ha=-\mathrm{sgn}(a_1)\|a\|_2e_1$.

> [!thm] Householder tạo phân rã QR
> Với mọi $A\in\mathbb R^{m\times n}$, $m\ge n$ (không cần hạng cột đầy đủ), tồn tại ma trận trực giao $\tilde Q\in\mathbb R^{m\times m}$, tích của các **Phản xạ Householder**, và $R\in\mathbb R^{n\times n}$ tam giác trên sao cho
> $$\tilde Q^TA=\begin{bmatrix}R\\0\end{bmatrix}.$$
> Do đó $A$ có **Phân rã QR** đầy đủ và thu gọn.

> [!prf]
> Quy nạp theo $n$. Với $n=0$ không có gì để chứng minh. Giả sử đúng cho mọi ma trận có $n-1$ cột và ít nhất $n-1$ hàng.
>
> Gọi $a$ là cột đầu của $A$. Nếu $a=0$ đặt $H=I$. Nếu $a\neq0$, chọn $H$ theo **Chọn dấu để tránh triệt tiêu**; theo **Phản xạ đưa vector về trục**, $Ha$ có dạng $r_{11}e_1$. Trong cả hai trường hợp, $H$ trực giao và
> $$HA=\begin{bmatrix}r_{11}&r_{12}^T\\0&\hat A_{22}\end{bmatrix},\qquad\hat A_{22}\in\mathbb R^{(m-1)\times(n-1)},\ m-1\ge n-1.$$
> Theo giả thiết quy nạp, tồn tại $\hat Q$ trực giao $(m-1)\times(m-1)$ và $R_{22}$ tam giác trên sao cho $\hat Q^T\hat A_{22}=\begin{bmatrix}R_{22}\\0\end{bmatrix}$. Khi đó
> $$\begin{bmatrix}1&0\\0&\hat Q^T\end{bmatrix}HA=\begin{bmatrix}r_{11}&r_{12}^T\\0&\hat Q^T\hat A_{22}\end{bmatrix}=\begin{bmatrix}r_{11}&r_{12}^T\\0&R_{22}\\0&0\end{bmatrix}=\begin{bmatrix}R\\0\end{bmatrix},\quad R=\begin{bmatrix}r_{11}&r_{12}^T\\0&R_{22}\end{bmatrix}.$$
> Đặt $\tilde Q=H\begin{bmatrix}1&0\\0&\hat Q\end{bmatrix}$; đây là tích của hai ma trận trực giao nên trực giao, và $\tilde Q^T=\begin{bmatrix}1&0\\0&\hat Q^T\end{bmatrix}H$ (do $H^T=H$). Vậy $\tilde Q^TA=\begin{bmatrix}R\\0\end{bmatrix}$.

> [!obs] Thuật toán và chi phí Householder QR
> Thuật toán theo **Householder tạo phân rã QR**: tại mỗi bước lấy $v=a-s\|a\|_2e_1$ từ cột đầu của khối còn lại, $u=v/\|v\|_2$, rồi cập nhật khối còn lại bằng
> $$\tilde A=HA=A-2u\,(u^TA),$$
> tức tính $u^TA$ (một vector hàng) rồi trừ một ma trận hạng một, chi phí $O(mn)$ mỗi bước (không bao giờ lập $H$ tường minh). Sau $n$ bước, tổng chi phí là $O(mn^2)$. Ma trận $Q$ nếu cần được lập bằng cách áp dụng lần lượt các $H$ lên $I$.

# Phép quay Givens

> [!def] Phép quay Givens
> Với $\theta\in\mathbb R$, ma trận quay $2\times2$ là
> $$G=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}.$$
> **Phép quay Givens** trong $\mathbb R^m$ là ma trận bằng $I$ ngoại trừ khối $2\times2$ nói trên đặt tại hai chỉ số hàng/cột kề nhau $k-1,k$. Nó chỉ làm thay đổi hai hàng $k-1,k$ của ma trận mà nó nhân vào.

> [!prp] Một phép quay triệt tiêu một phần tử
> Cho $(x,y)\neq(0,0)$, $\rho=\sqrt{x^2+y^2}$, $c=x/\rho$, $s=y/\rho$. Khi đó $G=\begin{bmatrix}c&s\\-s&c\end{bmatrix}$ trực giao và
> $$G\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}\rho\\0\end{bmatrix}.$$

> [!prf]
> Vì $c^2+s^2=(x^2+y^2)/\rho^2=1$, ta có
> $$G^TG=\begin{bmatrix}c&-s\\s&c\end{bmatrix}\begin{bmatrix}c&s\\-s&c\end{bmatrix}=\begin{bmatrix}c^2+s^2&cs-sc\\sc-cs&s^2+c^2\end{bmatrix}=I.$$
> Và
> $$G\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}cx+sy\\-sx+cy\end{bmatrix}=\frac1\rho\begin{bmatrix}x^2+y^2\\-yx+xy\end{bmatrix}=\begin{bmatrix}\rho\\0\end{bmatrix}.$$
> Phép quay đầy đủ (nhúng vào $I$) vẫn trực giao vì khối còn lại là $I$.

> [!obs] Chi phí của Givens QR
> Mỗi phép quay kết hợp hai hàng, mỗi hàng có $n$ phần tử, nên tốn $O(n)$. Để đưa ma trận về dạng tam giác ta triệt tiêu các phần tử dưới đường chéo của từng cột, từ dưới lên trên, ví dụ với cột thứ nhất:
> $$\begin{array}{cc}\times&\times\\\times&\times\\\times&\times\\\times&\times\\\times&\times\end{array}\ \to\ \begin{array}{cc}\times&\times\\\times&\times\\\times&\times\\\times&\times\\0&\times\end{array}\ \to\ \begin{array}{cc}\times&\times\\\times&\times\\\times&\times\\0&\times\\0&\times\end{array}\ \to\ \cdots$$
> Với ma trận đầy đủ cần $O(mn)$ phép quay (số phần tử dưới đường chéo), mỗi phép $O(n)$, nên tổng $O(mn^2)$. Với ma trận Hessenberg trên ($n\times n$, chỉ có một đường chéo phụ khác $0$) chỉ cần $n-1$ phép quay, mỗi phép $O(n)$, tổng $O(n^2)$. Nhờ **Phép quay Givens** chỉ động tới hai hàng, phương pháp này hiệu quả với ma trận thưa.

> [!rem] Ổn định của QR bằng biến đổi trực giao
> Các thuật toán của **Householder tạo phân rã QR** và **Phép quay Givens** chỉ nhân với ma trận trực giao, mà theo **Bất biến trực giao** các phép này bảo toàn chuẩn nên không khuếch đại sai số. Kết quả điển hình là các nhân tử tính được thỏa $\hat Q\hat R=A+\delta A$ với $\|\delta A\|_2/\|A\|_2=O(\varepsilon_{\mathrm{mach}})$ và $\|\hat Q^T\hat Q-I\|_2=O(\varepsilon_{\mathrm{mach}})$, không phụ thuộc $\kappa(A)$. Ta nêu kết quả này như một nhận xét, không chứng minh phân tích sai số làm tròn đầy đủ.

# QR chọn trụ theo cột

> [!def] QR chọn trụ theo cột
> Với $A\in\mathbb R^{m\times n}$ có thể thiếu hạng, thuật toán **QR chọn trụ theo cột** (QRCP) lặp:
> 1. Trong khối còn lại, chọn cột có chuẩn lớn nhất và hoán vị nó lên vị trí đầu (nhân với ma trận hoán vị $P_k$).
> 2. Áp dụng một **Phản xạ Householder** $H_k$ để triệt tiêu các phần tử dưới của cột đó.
> 3. Lặp lại trên khối còn lại.
> 4. Dừng khi khối còn lại bằng $0$.
>
> Sau $k$ bước, với $P=P_1\cdots P_k$ và $H=H_k\cdots H_1$,
> $$H\,AP=\begin{bmatrix}R_{11}&R_{12}\\0&A^{(k)}\end{bmatrix},$$
> $R_{11}\in\mathbb R^{k\times k}$ tam giác trên, $A^{(k)}$ là khối còn lại.

> [!prp] QRCP tiết lộ hạng
> QRCP dừng sau đúng $r=\mathrm{rank}(A)$ bước và cho
> $$AP=QR,\qquad Q\in\mathbb R^{m\times r}\text{ có cột trực chuẩn},\quad R=[\,R_{11}\ \ R_{12}\,]\in\mathbb R^{r\times n}\text{ tam giác trên (hình thang)},$$
> với $P$ là ma trận hoán vị và $R_{11}$ khả nghịch. Chi phí là $O(mnr)$.

> [!prf]
> Ở mỗi bước, khối còn lại $A^{(k-1)}\neq0$ nên cột có chuẩn lớn nhất là khác $0$. Householder đưa cột này về $-\mathrm{sgn}(\cdot)\|\cdot\|_2e_1$ (theo **Phản xạ đưa vector về trục**), nên phần tử đường chéo mới $r_{kk}\neq0$. Vì vậy $R_{11}$ tam giác trên với đường chéo khác $0$, tức khả nghịch.
>
> Giả sử thuật toán dừng sau $k$ bước, khi $A^{(k)}=0$. Đặt $\tilde Q=H_1\cdots H_k$ (trực giao). Khi đó $AP=\tilde Q\begin{bmatrix}R_{11}&R_{12}\\0&0\end{bmatrix}$, nên $\mathrm{rank}(A)=\mathrm{rank}[\,R_{11}\ \ R_{12}\,]=k$, vì $R_{11}$ khả nghịch cho $k$ hàng độc lập và ma trận chỉ có $k$ hàng khác $0$. Suy ra $k=r$.
>
> Gọi $Q$ là $r$ cột đầu của $\tilde Q$. Khi đó $AP=Q\,[\,R_{11}\ \ R_{12}\,]=QR$ (các hàng $0$ bỏ đi các cột còn lại của $\tilde Q$).
>
> Chi phí: mỗi bước áp dụng một Householder lên khối còn lại, tốn $O(mn)$ (xem **Thuật toán và chi phí Householder QR**), nên $r$ bước tốn $O(mnr)$.

> [!prp] Sai số khi dừng sớm của QRCP
> Dừng QRCP sau $k$ bước và đặt $Q_k$ là $k$ cột đầu của $H_1\cdots H_k$. Khi đó $Q_k[\,R_{11}\ \ R_{12}\,]$ có hạng không quá $k$ và
> $$\|AP-Q_k[\,R_{11}\ \ R_{12}\,]\|_F=\|A^{(k)}\|_F.$$

> [!prf]
> Từ định nghĩa, $AP=H_1\cdots H_k\begin{bmatrix}R_{11}&R_{12}\\0&A^{(k)}\end{bmatrix}$. Tách ma trận khối thành tổng:
> $$AP=Q_k[\,R_{11}\ \ R_{12}\,]+H_1\cdots H_k\begin{bmatrix}0&0\\0&A^{(k)}\end{bmatrix}.$$
> Số hạng đầu có hạng $\le k$ vì nó là tích với một ma trận có $k$ cột. Số hạng sau là ma trận trực giao nhân với $\begin{bmatrix}0&0\\0&A^{(k)}\end{bmatrix}$, nên theo **Bất biến trực giao** chuẩn Frobenius của nó bằng $\|A^{(k)}\|_F$.

> [!obs] QRCP như thuật toán tham lam
> Theo **Sai số khi dừng sớm của QRCP**, ta có thể dừng khi các cột còn lại có chuẩn nhỏ; sai số $\|AP-Q_kR\|_F$ khi đó cũng nhỏ, và ta thu được một xấp xỉ hạng $k$. QRCP chọn tham lam từng cột có chuẩn lớn nhất, nên cho một xấp xỉ hạng thấp trong không gian cột sinh bởi $k$ cột của $A$.

# Xấp xỉ hạng thấp

> [!def] SVD cắt cụt
> Với $A=USV^T$ và $r<\min(m,n)$, **SVD cắt cụt** hạng $r$ là
> $$A_r=XY,\qquad X=[\,u_1\ \cdots\ u_r\,]\in\mathbb R^{m\times r},\quad Y=\begin{bmatrix}\sigma_1&&\\&\ddots&\\&&\sigma_r\end{bmatrix}\begin{bmatrix}v_1^T\\\vdots\\v_r^T\end{bmatrix}\in\mathbb R^{r\times n},$$
> tức $A_r=\sum_{i=1}^r\sigma_iu_iv_i^T$. Rõ ràng $\mathrm{rank}(A_r)\le r$.

> [!prp] Sai số của SVD cắt cụt
> $\|A-A_r\|_2=\sigma_{r+1}$ và $\|A-A_r\|_F=\big(\sum_{i>r}\sigma_i^2\big)^{1/2}$.

> [!prf]
> $A-A_r=\sum_{i>r}\sigma_iu_iv_i^T=U\,S'\,V^T$ với $S'$ là ma trận đường chéo có các phần tử $\sigma_{r+1},\sigma_{r+2},\dots$ ở các vị trí tương ứng và $0$ ở nơi khác. Theo **Bất biến trực giao** và **Chuẩn hai qua giá trị kỳ dị**, $\|A-A_r\|_2=\|S'\|_2=\max_{i>r}\sigma_i=\sigma_{r+1}$ và $\|A-A_r\|_F=\|S'\|_F=\big(\sum_{i>r}\sigma_i^2\big)^{1/2}$.

> [!thm] Eckart–Young–Mirsky
> Cho $A\in\mathbb R^{m\times n}$ và $r<\min(m,n)$. Với mọi $X\in\mathbb R^{m\times r}$, $Y\in\mathbb R^{r\times n}$:
> $$\|A-XY\|_2\ge\|A-A_r\|_2=\sigma_{r+1}.$$
> Tức $A_r$ là xấp xỉ tốt nhất hạng $\le r$ theo chuẩn hai.

> [!prf]
> Đặt $B=XY$, $\mathrm{rank}(B)\le r$. Do $B$ có $n$ cột và hạng $\le r$ nên $\dim\ker(B)\ge n-r$. Xét không gian $W=\mathrm{span}\{v_1,\dots,v_{r+1}\}$ có $\dim W=r+1$. Vì $(n-r)+(r+1)=n+1>n$, hai không gian con $\ker(B)$ và $W$ có giao khác $\{0\}$. Chọn $z$ thuộc giao với $\|z\|_2=1$, viết $z=\sum_{i\le r+1}\zeta_iv_i$ với $\sum_{i\le r+1}\zeta_i^2=1$ (do $v_i$ trực chuẩn).
>
> Vì $Bz=0$, ta có $(A-B)z=Az$. Dùng $Av_i=\sigma_iu_i$ và $u_i$ trực chuẩn:
> $$\|Az\|_2^2=\Big\|\sum_{i\le r+1}\zeta_i\sigma_iu_i\Big\|_2^2=\sum_{i\le r+1}\sigma_i^2\zeta_i^2\ge\sigma_{r+1}^2\sum_{i\le r+1}\zeta_i^2=\sigma_{r+1}^2.$$
> Do đó $\|A-B\|_2\ge\|(A-B)z\|_2=\|Az\|_2\ge\sigma_{r+1}$. Kết hợp với **Sai số của SVD cắt cụt**, $\|A-A_r\|_2=\sigma_{r+1}$, nên $A_r$ đạt cận dưới này.

> [!rem] Chuẩn Frobenius
> Định lý **Eckart–Young–Mirsky** cũng đúng cho chuẩn Frobenius: $A_r$ cực tiểu $\|A-XY\|_F$, với giá trị cực tiểu $\big(\sum_{i>r}\sigma_i^2\big)^{1/2}$ đã được tính trong **Sai số của SVD cắt cụt**. Phần chứng minh tính cực tiểu cần bất đẳng thức Weyl cho giá trị kỳ dị; đây là kết quả lớn hơn nên ta không trình bày ở đây.