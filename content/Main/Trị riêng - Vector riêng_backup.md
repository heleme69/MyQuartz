
# Trị riêng và vector riêng

> [!def] Cặp riêng
> Cho $A\in\mathbb C^{n\times n}$. Cặp $(\lambda,x)$ với $\lambda\in\mathbb C$, $x\in\mathbb C^n$, $x\neq0$ là **cặp riêng** (phải) nếu $Ax=\lambda x$. Cặp riêng **trái** thỏa $y^HA=\lambda y^H$, $y\neq0$. Với mỗi $\lambda$, **không gian riêng** là $V_\lambda=\{x: Ax=\lambda x\}$ và **bội hình học** của $\lambda$ là $\dim V_\lambda$.

> [!prp] Không gian riêng
> $V_\lambda=\ker(A-\lambda I)$ là không gian con. Do đó nếu $(\lambda,x)$, $(\lambda,z)$ là cặp riêng thì $(\lambda,\alpha x+\beta z)$ cũng là cặp riêng với mọi $\alpha,\beta$ mà $\alpha x+\beta z\neq0$. Ngoài ra $\lambda=0$ là trị riêng khi và chỉ khi $A$ suy biến, và khi đó vector riêng nằm trong $\ker A$.

> [!prf]
> $Ax=\lambda x\iff(A-\lambda I)x=0$, nên $V_\lambda=\ker(A-\lambda I)$, một không gian con. Nếu $x,z\in V_\lambda$ thì $A(\alpha x+\beta z)=\alpha\lambda x+\beta\lambda z=\lambda(\alpha x+\beta z)$.
>
> Với $\lambda=0$: tồn tại $x\neq0$ với $Ax=0$ khi và chỉ khi $\ker A\neq\{0\}$, tức $A$ suy biến.

> [!def] Đa thức đặc trưng
> **Đa thức đặc trưng** của $A$ là $p(t)=\det(tI-A)$, đa thức monic bậc $n$. Trên $\mathbb C$ nó phân tích $p(t)=(t-\lambda_1)\cdots(t-\lambda_n)$. **Bội đại số** của một trị riêng là số lần $(t-\lambda)$ xuất hiện trong phân tích này.

> [!prp] Trị riêng là nghiệm của đa thức đặc trưng
> $\lambda$ là trị riêng của $A$ khi và chỉ khi $p(\lambda)=0$.

> [!prf]
> $\lambda$ là trị riêng $\iff$ tồn tại $x\neq0$ với $(\lambda I-A)x=0$ $\iff$ $\lambda I-A$ suy biến $\iff\det(\lambda I-A)=0$.

> [!prp] Trị riêng phức của ma trận thực đi theo cặp liên hợp
> Nếu $A\in\mathbb R^{n\times n}$ và $\lambda=\alpha+\beta i$ là trị riêng thì $\bar\lambda=\alpha-\beta i$ cũng là trị riêng, với cùng bội đại số. Nếu $Ax=\lambda x$ thì $A\bar x=\bar\lambda\bar x$.

> [!prf]
> Các hệ số của $p(t)=\det(tI-A)$ là thực (đa thức theo các phần tử thực của $A$). Do đó $\overline{p(\lambda)}=p(\bar\lambda)$, nên $p(\lambda)=0\Rightarrow p(\bar\lambda)=0$, và bội của hai nghiệm bằng nhau. Với vector riêng: lấy liên hợp $Ax=\lambda x$ và dùng $\bar A=A$ cho $A\bar x=\bar\lambda\bar x$.

# Phép biến đổi đồng dạng

> [!def] Đồng dạng
> $A,B\in\mathbb C^{n\times n}$ là **đồng dạng** nếu tồn tại $X$ khả nghịch với $XAX^{-1}=B$, tương đương $A=X^{-1}BX$.

> [!prp] Đồng dạng bảo toàn trị riêng
> Nếu $B=XAX^{-1}$ thì $A$ và $B$ có cùng đa thức đặc trưng. Nếu $(\lambda,y)$ là cặp riêng của $A$ thì $(\lambda,Xy)$ là cặp riêng của $B$.

> [!prf]
> $$\det(tI-B)=\det\big(X(tI-A)X^{-1}\big)=\det X\,\det(tI-A)\,\det X^{-1}=\det(tI-A).$$
> Với cặp riêng: $B(Xy)=XAX^{-1}Xy=XAy=\lambda Xy$ và $Xy\neq0$ vì $X$ khả nghịch.

> [!obs] Thuật toán trị riêng là chuỗi đồng dạng
> Theo **Đồng dạng bảo toàn trị riêng**, các thuật toán tính phân rã trị riêng thực hiện một dãy phép đồng dạng
> $$A\to X_1AX_1^{-1}\to X_2X_1AX_1^{-1}X_2^{-1}\to\cdots\to D,$$
> trong đó trị riêng được giữ nguyên ở mỗi bước.

# Chéo hóa và dạng Jordan

> [!def] Chéo hóa
> $A\in\mathbb C^{n\times n}$ là **chéo hóa được** nếu tồn tại $X$ khả nghịch để $D=X^{-1}AX$ là ma trận đường chéo. Khi đó $A=XDX^{-1}$ gọi là **phân rã trị riêng**.

> [!prp] Chéo hóa là có đủ vector riêng
> $A=XDX^{-1}$ với $D=\mathrm{diag}(d_{11},\dots,d_{nn})$ khi và chỉ khi các cột $x_i$ của $X$ độc lập tuyến tính và $(d_{ii},x_i)$ là cặp riêng. Do đó $A$ chéo hóa được khi và chỉ khi có $n$ vector riêng độc lập tuyến tính.

> [!prf]
> $A=XDX^{-1}\iff AX=XD$ ($X$ khả nghịch). Cột thứ $i$ của $AX$ là $Ax_i$ và của $XD$ là $d_{ii}x_i$. Vậy $AX=XD\iff Ax_i=d_{ii}x_i$ với mọi $i$. $X$ khả nghịch khi và chỉ khi các cột độc lập, và cột của $X$ khác $0$ nên là vector riêng.

> [!prp] Vector riêng của các trị riêng khác nhau độc lập
> Nếu $x_1,\dots,x_m$ là các vector riêng ứng với các trị riêng đôi một khác nhau thì chúng độc lập tuyến tính. Do đó, các không gian riêng $V_{\mu_1},\dots,V_{\mu_p}$ (ứng với các trị riêng phân biệt) tạo tổng trực tiếp: nếu $u_1+\cdots+u_p=0$ với $u_j\in V_{\mu_j}$ thì mọi $u_j=0$.

> [!prf]
> Giả sử có quan hệ phụ thuộc $\sum_{i=1}^mc_ix_i=0$ không tầm thường, chọn quan hệ có số hệ số khác $0$ ít nhất; đánh số lại để các hệ số khác $0$ là $c_1,\dots,c_k$. Vì $x_i\neq0$ nên $k\ge2$. Áp dụng $A$: $\sum_{i\le k}c_i\lambda_ix_i=0$. Trừ $\lambda_k$ nhân quan hệ ban đầu:
> $$\sum_{i<k}c_i(\lambda_i-\lambda_k)x_i=0.$$
> Hệ số $c_1(\lambda_1-\lambda_k)\neq0$, nên đây là quan hệ không tầm thường với ít hệ số khác $0$ hơn, mâu thuẫn.
>
> Với tổng trực tiếp: nếu $\sum u_j=0$ mà một số $u_j\neq0$, các $u_j\neq0$ là vector riêng ứng với trị riêng phân biệt và có tổng bằng $0$, mâu thuẫn với phần trên.

> [!prp] Bội hình học không vượt bội đại số
> Với mọi trị riêng $\lambda$: $\dim V_\lambda\le$ bội đại số của $\lambda$.

> [!prf]
> Đặt $g=\dim V_\lambda$. Chọn cơ sở $v_1,\dots,v_g$ của $V_\lambda$, mở rộng thành cơ sở $P=[\,v_1\ \cdots\ v_g\ \ W\,]$ của $\mathbb C^n$. Vì $Av_i=\lambda v_i$,
> $$P^{-1}AP=\begin{bmatrix}\lambda I_g&B\\0&C\end{bmatrix}.$$
> Theo **Đồng dạng bảo toàn trị riêng**, $p(t)=\det(tI-P^{-1}AP)=(t-\lambda)^g\det(tI-C)$. Do đó $(t-\lambda)$ xuất hiện ít nhất $g$ lần.

> [!thm] Tiêu chuẩn chéo hóa
> $A$ chéo hóa được khi và chỉ khi bội đại số bằng bội hình học với mọi trị riêng.

> [!prf]
> Gọi $\mu_1,\dots,\mu_p$ là các trị riêng phân biệt, với bội hình học $g_j$ và bội đại số $a_j$. Vì $p(t)$ có bậc $n$ và phân tích hoàn toàn trên $\mathbb C$, $\sum_ja_j=n$. Theo **Bội hình học không vượt bội đại số**, $g_j\le a_j$.
>
> Theo **Vector riêng của các trị riêng khác nhau độc lập**, tổng $V_{\mu_1}+\cdots+V_{\mu_p}$ là tổng trực tiếp có số chiều $\sum_jg_j\le n$.
>
> ($\Rightarrow$) Nếu $A$ chéo hóa được, theo **Chéo hóa là có đủ vector riêng** có $n$ vector riêng độc lập; chúng nằm trong tổng trên nên $\sum g_j\ge n$. Kết hợp, $\sum g_j=n=\sum a_j$ và $g_j\le a_j$ cho $g_j=a_j$ với mọi $j$.
>
> ($\Leftarrow$) Nếu $g_j=a_j$ với mọi $j$ thì $\sum g_j=n$. Hợp các cơ sở của $V_{\mu_j}$ là $n$ vector độc lập (do tổng trực tiếp), tức $n$ vector riêng độc lập; theo **Chéo hóa là có đủ vector riêng**, $A$ chéo hóa được.

> [!def] Dạng Jordan
> Mọi $A\in\mathbb C^{n\times n}$ có **dạng Jordan** $A=XJX^{-1}$, trong đó $J=\mathrm{diag}(J_1,\dots,J_k)$ và mỗi khối $J_i$ có $\lambda_i$ trên đường chéo, $1$ trên đường chéo phụ phía trên và $0$ ở nơi khác. Ta dùng sự tồn tại này như một kết quả nền tảng.

> [!rem] Độ nhạy của dạng Jordan
> Dạng Jordan và đa thức đặc trưng rất nhạy với nhiễu nhỏ của $A$. Vì vậy các thuật toán dưới đây tránh chúng và đi theo các phép biến đổi trực giao.

# Dạng Schur

> [!def] Ma trận unita
> $U\in\mathbb C^{n\times n}$ là **unita** nếu $U^HU=I$ (với ma trận thực, $U$ **trực giao**: $U^TU=I$). Khi đó $U^{-1}=U^H$.

> [!prp] Tính chất của ma trận unita
> Nếu $U$ unita thì $\|Uv\|_2=\|v\|_2$, $\|U\|_2=\|U^{-1}\|_2=1$ và tích của hai ma trận unita là unita.

> [!prf]
> $\|Uv\|_2^2=v^HU^HUv=v^Hv$. Do đó $\|U\|_2=\max_{\|v\|=1}\|Uv\|=1$ và, vì $U^{-1}=U^H$ cũng unita, $\|U^{-1}\|_2=1$. Nếu $U,W$ unita: $(UW)^H(UW)=W^HU^HUW=W^HW=I$.

> [!prp] Trị riêng của ma trận tam giác
> Trị riêng của ma trận tam giác $T$ chính là các phần tử đường chéo $t_{ii}$, với bội đại số bằng số lần xuất hiện.

> [!prf]
> $tI-T$ là tam giác, nên $\det(tI-T)=\prod_i(t-t_{ii})$ (định thức ma trận tam giác bằng tích đường chéo). Theo **Trị riêng là nghiệm của đa thức đặc trưng**, trị riêng là các $t_{ii}$.

> [!thm] Dạng Schur
> Với mọi $A\in\mathbb C^{n\times n}$ tồn tại $U$ unita và $T$ tam giác trên sao cho $A=UTU^H$. Do đó các trị riêng của $A$ là các phần tử đường chéo của $T$.

> [!prf]
> Quy nạp theo $n$. Với $n=1$ hiển nhiên. Với $n>1$: đa thức đặc trưng có nghiệm phức nên $A$ có cặp riêng $(\lambda,x)$ với $\|x\|_2=1$. Mở rộng $x$ thành cơ sở trực chuẩn và đặt $U_1=[\,x\ \ \tilde U\,]$, unita. Vì $Ax=\lambda x$ và $\tilde U^Hx=0$,
> $$U_1^HAU_1=\begin{bmatrix}x^H\\\tilde U^H\end{bmatrix}[\,\lambda x\ \ A\tilde U\,]=\begin{bmatrix}\lambda&x^HA\tilde U\\0&\tilde U^HA\tilde U\end{bmatrix}.$$
> Theo giả thiết quy nạp, $\tilde U^HA\tilde U=U_2T_2U_2^H$ với $U_2$ unita, $T_2$ tam giác trên. Đặt $U=U_1\begin{bmatrix}1&0\\0&U_2\end{bmatrix}$ (unita, theo **Tính chất của ma trận unita**). Khi đó
> $$U^HAU=\begin{bmatrix}\lambda&x^HA\tilde UU_2\\0&T_2\end{bmatrix}=:T,$$
> tam giác trên. Cuối cùng, theo **Trị riêng của ma trận tam giác** và **Đồng dạng bảo toàn trị riêng**, trị riêng của $A$ là đường chéo của $T$.

> [!obs] Dạng Schur từ dạng Jordan
> Nếu $A=XJX^{-1}$ và $X=QR$ (với $Q$ unita, $R$ tam giác trên khả nghịch) thì $A=Q(RJR^{-1})Q^H$. Ma trận $RJR^{-1}$ là tích của các ma trận tam giác trên nên tam giác trên, cho một dạng Schur khác của $A$.

# Ma trận Hermite và ma trận chuẩn tắc

> [!def] Ma trận Hermite và chuẩn tắc
> $A$ là **Hermite** nếu $A^H=A$ (với ma trận thực: **đối xứng**, $A^T=A$). $A$ là **chuẩn tắc** nếu $AA^H=A^HA$.

> [!prp] Hermite là chuẩn tắc
> Mọi ma trận Hermite là chuẩn tắc.

> [!prf]
> $AA^H=A\cdot A=A^H\cdot A$.

> [!prp] Trị riêng của ma trận Hermite là thực
> Nếu $A^H=A$ và $Ax=\lambda x$, $x\neq0$ thì $\lambda\in\mathbb R$.

> [!prf]
> Đặt $s=x^HAx$. Vì $Ax=\lambda x$, $s=\lambda x^Hx$. Mặt khác $\bar s=(x^HAx)^H=x^HA^Hx=x^HAx=s$, nên $s$ thực. Vì $x^Hx>0$ thực, $\lambda=s/x^Hx$ thực.

> [!thm] Chuẩn tắc tương đương chéo hóa unita
> $A$ chuẩn tắc khi và chỉ khi $A=QDQ^H$ với $Q$ unita và $D$ đường chéo (phức). Khi đó các cột của $Q$ là các vector riêng trực chuẩn.

> [!prf]
> ($\Leftarrow$) $AA^H=QDQ^HQD^HQ^H=QDD^HQ^H$ và $A^HA=QD^HDQ^H$. Vì $D$ đường chéo, $DD^H=D^HD$, nên $AA^H=A^HA$.
>
> ($\Rightarrow$) Theo **Dạng Schur**, $A=UTU^H$ với $T$ tam giác trên. Khi đó $AA^H=UTT^HU^H$ và $A^HA=UT^HTU^H$, nên $TT^H=T^HT$. Ta chứng minh $T$ đường chéo: giả sử các phần tử ngoài đường chéo của các hàng $1,\dots,k-1$ bằng $0$. Phần tử $(k,k)$ của $T^HT$ là $\sum_{i\le k}|t_{ik}|^2=|t_{kk}|^2+\sum_{i<k}|t_{ik}|^2=|t_{kk}|^2$ (vì $t_{ik}$ với $i<k$ là phần tử ngoài đường chéo của hàng $i<k$). Phần tử $(k,k)$ của $TT^H$ là $\sum_{j\ge k}|t_{kj}|^2$. Cân bằng cho $\sum_{j>k}|t_{kj}|^2=0$, nên hàng $k$ cũng không có phần tử ngoài đường chéo. Quy nạp từ $k=1$ cho $T$ đường chéo.
>
> Từ $A=UTU^H$, $AU=UT$ cho các cột của $U$ là vector riêng, trực chuẩn.

> [!thm] Phân rã phổ
> Nếu $A$ Hermite thì $A=QDQ^H$ với $Q$ unita và $D$ **thực**. Nếu $A$ đối xứng thực thì có thể chọn $Q$ trực giao thực: $A=QDQ^T$. Đặc biệt
> $$A=\sum_{i=1}^n\lambda_iq_iq_i^H.$$

> [!prf]
> Theo **Hermite là chuẩn tắc** và **Chuẩn tắc tương đương chéo hóa unita**, $A=QDQ^H$ với $D$ đường chéo; theo **Trị riêng của ma trận Hermite là thực**, $D$ thực.
>
> Trường hợp đối xứng thực: lặp lại chứng minh **Dạng Schur** trên $\mathbb R$. Vì mọi trị riêng thực, $\ker(A-\lambda I)$ (nhân của ma trận thực) có vector $x$ thực khác $0$, ta chuẩn hóa $\|x\|_2=1$ và mở rộng thành cơ sở trực chuẩn thực $[\,x\ \ \tilde U\,]$. Khi đó $U_1^TAU_1=\begin{bmatrix}\lambda&x^TA\tilde U\\0&\tilde U^TA\tilde U\end{bmatrix}$, ma trận này đối xứng (vì $U_1^TAU_1$ đối xứng), nên $x^TA\tilde U=0$ và $\tilde U^TA\tilde U$ đối xứng thực. Quy nạp cho $Q$ thực trực giao.
>
> Dạng tổng: $QDQ^H=\sum_i\lambda_iq_iq_i^H$ do nhân khối (cột $i$ của $QD$ là $\lambda_iq_i$).

# Thương Rayleigh và chuẩn hai

> [!def] Thương Rayleigh
> Với $A\in\mathbb C^{n\times n}$ và $x\neq0$, **thương Rayleigh** là
> $$\rho(A,x)=\frac{x^HAx}{x^Hx}.$$
> Nếu $(\lambda,x)$ là cặp riêng thì $\rho(A,x)=\lambda x^Hx/x^Hx=\lambda$.

> [!prp] Cực trị của thương Rayleigh
> Nếu $A$ Hermite với trị riêng $\lambda_{\min}\le\cdots\le\lambda_{\max}$ thì với mọi $x\neq0$, $\rho(A,x)\in[\lambda_{\min},\lambda_{\max}]$. Hai cận được đạt tại các vector riêng tương ứng. Do đó
> $$\min_{x\neq0}\rho(A,x)=\lambda_{\min},\qquad\max_{x\neq0}\rho(A,x)=\lambda_{\max},\qquad\max_{x\neq0}|\rho(A,x)|=\max_i|\lambda_i|.$$

> [!prf]
> Theo **Phân rã phổ**, $A=QDQ^H$. Đặt $y=Q^Hx$; vì $Q$ unita, $y^Hy=x^Hx$ và $x^HAx=y^HDy=\sum_i\lambda_i|y_i|^2$. Vậy
> $$\rho(A,x)=\sum_i\lambda_i\frac{|y_i|^2}{\sum_j|y_j|^2},$$
> trung bình có trọng số (không âm, tổng bằng $1$) của các $\lambda_i$, nên nằm giữa $\lambda_{\min}$ và $\lambda_{\max}$. Tại $x=q_i$ ta có $\rho=\lambda_i$, nên các cận đạt được. Vì $\rho\in[\lambda_{\min},\lambda_{\max}]$, $|\rho|\le\max(|\lambda_{\min}|,|\lambda_{\max}|)=\max_i|\lambda_i|$, đạt được tại vector riêng ứng với trị riêng có môđun lớn nhất.

> [!prp] Dấu của trị riêng và tính xác định
> Với $A$ Hermite: $A$ nửa xác định dương ($x^HAx\ge0$ với mọi $x$) khi và chỉ khi mọi trị riêng $\ge0$; $A$ xác định dương ($x^HAx>0$ với mọi $x\neq0$) khi và chỉ khi mọi trị riêng $>0$.

> [!prf]
> Theo **Cực trị của thương Rayleigh**, $x^HAx=\rho(A,x)\,x^Hx$ với $x^Hx>0$ và $\rho\in[\lambda_{\min},\lambda_{\max}]$. Nếu $\lambda_{\min}\ge0$ (hoặc $>0$) thì $x^HAx\ge0$ (hoặc $>0$). Ngược lại, tại vector riêng $q$ ứng với $\lambda_{\min}$, $q^HAq=\lambda_{\min}q^Hq$ nên $\lambda_{\min}\ge0$ (hoặc $>0$) nếu $A$ nửa xác định dương (hoặc xác định dương).

> [!def] Phân rã giá trị kỳ dị
> Mọi $A\in\mathbb R^{m\times n}$ có $A=USV^T$ với $U,V$ trực giao và $S$ đường chéo không âm, các phần tử $\sigma_1\ge\sigma_2\ge\cdots\ge0$ là **giá trị kỳ dị**. Ta dùng sự tồn tại này như kết quả nền tảng.

> [!prp] Phân rã trị riêng từ SVD
> Với $A=USV^T$: $A^TA=V(S^TS)V^T$ và $AA^T=U(SS^T)U^T$ đều là phân rã trị riêng. Do đó trị riêng khác $0$ của $A^TA$ và của $AA^T$ là $\sigma_i^2$, và các cột của $V$ (của $U$) là vector riêng của $A^TA$ (của $AA^T$).

> [!prf]
> $A^TA=VS^TU^T\,USV^T=VS^TSV^T$ vì $U^TU=I$, và $S^TS$ đường chéo có phần tử $\sigma_i^2$. Tương tự $AA^T=USV^T\,VS^TU^T=USS^TU^T$. Vì $V,U$ trực giao nên đây là phân rã trị riêng.

> [!prp] Chuẩn hai qua trị riêng
> Với mọi $A\in\mathbb C^{m\times n}$:
> $$\max_{x\neq0}\frac{\|Ax\|_2}{\|x\|_2}=\sqrt{\lambda_{\max}(A^HA)},\qquad\min_{x\neq0}\frac{\|Ax\|_2}{\|x\|_2}=\sqrt{\lambda_{\min}(A^HA)}.$$
> Nếu $A$ Hermite thì $\|A\|_2=\max_i|\lambda_i|$, và nếu thêm $A$ khả nghịch thì $\|A^{-1}\|_2=1/\min_i|\lambda_i|$.

> [!prf]
> $\|Ax\|_2^2/\|x\|_2^2=x^HA^HAx/x^Hx=\rho(A^HA,x)$, mà $A^HA$ là Hermite nên theo **Cực trị của thương Rayleigh**, max và min của nó là $\lambda_{\max},\lambda_{\min}$ của $A^HA$ (đều $\ge0$ vì $\rho=\|Ax\|^2/\|x\|^2\ge0$). Lấy căn bậc hai.
>
> Nếu $A=QDQ^H$ Hermite thì $A^HA=A^2=QD^2Q^H$ có trị riêng $\lambda_i^2$, nên $\|A\|_2=\max_i|\lambda_i|$. Nếu $A$ khả nghịch, mọi $\lambda_i\neq0$, $A^{-1}=QD^{-1}Q^H$ Hermite với trị riêng $1/\lambda_i$, nên $\|A^{-1}\|_2=\max_i1/|\lambda_i|=1/\min_i|\lambda_i|$.

> [!obs] Quy hoạch toàn phương
> Khi $A$ xác định dương, bài toán $\min_{x\neq0}x^TAx/x^Tx$ và $\max_{x\neq0}x^TAx/x^Tx$ là các bài toán tối ưu toàn phương mà **Cực trị của thương Rayleigh** quy về bài toán trị riêng.

> [!obs] Bảng phân loại ma trận
> Loại ma trận quyết định loại phép đồng dạng và loại trị riêng thu được:
> $$\begin{array}{lll}\text{Loại ma trận}&\text{Phép đồng dạng}&\text{Loại trị riêng}\\\hline\text{xác định dương (đối xứng)}&\text{trực giao}&\text{dương}\\\text{nửa xác định dương (đối xứng)}&\text{trực giao}&\text{không âm}\\\text{đối xứng thực}&\text{trực giao}&\text{thực}\\\text{Hermite}&\text{unita}&\text{thực}\\\text{chuẩn tắc}&\text{unita}&\text{phức}\\\text{chéo hóa được}&\text{khả nghịch}&\text{phức}\\\text{bất kỳ}&\text{khả nghịch}&\text{dạng Jordan}\end{array}$$
> Các dòng lần lượt theo **Dấu của trị riêng và tính xác định**, **Phân rã phổ**, **Chuẩn tắc tương đương chéo hóa unita**, **Chéo hóa là có đủ vector riêng** và **Dạng Jordan**.

# Lũy thừa ma trận và động lực học

> [!prp] Lũy thừa qua phân rã trị riêng
> Nếu $A=XDX^{-1}$ thì $A^k=XD^kX^{-1}$ với mọi $k\ge0$. Nếu $y_0=\sum_ic_ix_i$ (khai triển theo các cột của $X$) thì
> $$A^ky_0=\sum_{i=1}^n\lambda_i^kc_ix_i.$$

> [!prf]
> Quy nạp: $A^{k+1}=A^kA=XD^kX^{-1}XDX^{-1}=XD^{k+1}X^{-1}$. Với khai triển, $Ax_i=\lambda_ix_i$ nên $A^kx_i=\lambda_i^kx_i$, và tuyến tính cho tổng.

> [!prp] Hội tụ hướng về vector riêng trội
> Cho $A=XDX^{-1}$ với $|\lambda_1|>|\lambda_j|$ ($j\ge2$) và $c_1\neq0$ trong khai triển $y_0=\sum c_ix_i$. Khi đó vector đơn vị $u_k=A^ky_0/\|A^ky_0\|_2$ thỏa
> $$u_k=e^{i\varphi_k}\,\frac{c_1x_1+\varepsilon_k}{\|c_1x_1+\varepsilon_k\|_2},\quad\varepsilon_k\to0,\quad e^{i\varphi_k}=\frac{\lambda_1^k}{|\lambda_1|^k},$$
> nên $u_k\to$ hướng của $x_1$ (sai khác thừa số pha).

> [!prf]
> Theo **Lũy thừa qua phân rã trị riêng**, $A^ky_0=\lambda_1^k\big(c_1x_1+\varepsilon_k\big)$ với $\varepsilon_k=\sum_{j\ge2}(\lambda_j/\lambda_1)^kc_jx_j$. Vì $|\lambda_j/\lambda_1|<1$ nên $\varepsilon_k\to0$. Chuẩn hóa:
> $$u_k=\frac{\lambda_1^k(c_1x_1+\varepsilon_k)}{|\lambda_1|^k\|c_1x_1+\varepsilon_k\|_2}=e^{i\varphi_k}\frac{c_1x_1+\varepsilon_k}{\|c_1x_1+\varepsilon_k\|_2}.$$
> Vì $c_1x_1\neq0$ và $v\mapsto v/\|v\|_2$ liên tục tại $c_1x_1$, thương cuối hội tụ về $c_1x_1/\|c_1x_1\|_2$.

> [!obs] Ý nghĩa của hệ động lực
> Hệ $y_{k+1}=Ay_k$ cho $y_k=A^ky_0$. Nó mô tả các ODE $\dot y=f(y)$ sau tuyến tính hóa và rời rạc hóa, cũng như các hệ động lực rời rạc. **Hội tụ hướng về vector riêng trội** cho thấy hành vi dài hạn bị chi phối bởi trị riêng có môđun lớn nhất, với $y_0$ điển hình ($c_1\neq0$).

# Đồ thị và ma trận ngẫu nhiên

> [!def] Ma trận kề và ma trận ngẫu nhiên
> Cho đồ thị có hướng $G=(V,E)$, $|V|=n$, trọng số $w:E\to\mathbb R$. **Ma trận kề** $A\in\mathbb R^{n\times n}$ có $a_{ij}=w(e)$ nếu $e=(v_i,v_j)\in E$ và $a_{ij}=0$ nếu ngược lại. $A$ là **ngẫu nhiên** nếu $A\ge0$ (mọi phần tử không âm) và $A\mathbf 1=\mathbf 1$ (tổng mỗi hàng bằng $1$). Khi đó $a_{ij}$ là xác suất chuyển $i\to j$ của một xích Markov.

> [!prp] Trị riêng trội của ma trận ngẫu nhiên
> Nếu $A$ ngẫu nhiên thì $1$ là trị riêng của $A$ (vector riêng $\mathbf 1$) và mọi trị riêng $\lambda$ thỏa $|\lambda|\le1$. Do đó $\lambda_{\max}(A)=1$.

> [!prf]
> $A\mathbf 1=\mathbf 1$ cho cặp riêng $(1,\mathbf 1)$. Với chuẩn $\|v\|_\infty=\max_i|v_i|$ và $\|A\|_\infty=\max_i\sum_j|a_{ij}|=1$: nếu $Ax=\lambda x$, $x\neq0$ thì
> $$|\lambda|\,\|x\|_\infty=\|Ax\|_\infty=\max_i\Big|\sum_ja_{ij}x_j\Big|\le\max_i\sum_ja_{ij}|x_j|\le\|x\|_\infty,$$
> nên $|\lambda|\le1$.

> [!prp] Phân phối dừng
> Gọi $p^{(t)}$ là vector hàng phân phối xác suất ($p\ge0$, $p\mathbf 1=1$) và $p^{(t+1)}=p^{(t)}A$. Với $A$ ngẫu nhiên, $p^{(t+1)}$ cũng là phân phối xác suất. $A$ có vector riêng trái ứng với trị riêng $1$, tức $x^TA=x^T$ với $x\neq0$ thực. Nếu $x\ge0$ và $\sum_ix_i=1$ thì $x$ là phân phối dừng: nếu $p^{(t)}=x^T$ thì $p^{(t+1)}=x^T$.

> [!prf]
> $p^{(t+1)}=p^{(t)}A\ge0$ vì tích các số không âm, và $p^{(t+1)}\mathbf 1=p^{(t)}A\mathbf 1=p^{(t)}\mathbf 1=1$.
>
> Vì $\det(tI-A^T)=\det((tI-A)^T)=\det(tI-A)$, $A^T$ có cùng trị riêng với $A$ nên $1$ là trị riêng của $A^T$ với vector riêng thực $x$ (nhân của $A^T-I$ là ma trận thực, khác $\{0\}$), tức $x^TA=x^T$. Phần dừng: $p^{(t+1)}=x^TA=x^T$.

> [!rem] Định lý Perron–Frobenius
> Nếu đồ thị liên thông (mạnh) thì trị riêng $1$ đơn, vector riêng trái $x$ có thể chọn $x\ge0$ và chuẩn hóa $\sum x_i=1$, và phân phối của xích Markov hội tụ về $x$ khi $t\to\infty$ (trong điều kiện tuần hoàn thích hợp). Ta dùng kết quả này như một nhận xét, không chứng minh ở đây.

> [!obs] PageRank
> Cho các trang web $V=\{v_1,\dots,v_n\}$ và các liên kết $E$, gán trọng số đồng đều trên mỗi hàng của $A$ (xác suất $1/$số liên kết ra), hoặc theo tỉ lệ chuyển quan sát được; khi đó $A$ ngẫu nhiên. Thứ hạng trang web được lấy theo vector riêng trái ứng với trị riêng lớn nhất, tức **Phân phối dừng**.

> [!obs] Bài toán trị riêng phi tuyến
> Trong vật lý lượng tử, phương trình Schrödinger không phụ thuộc thời gian $H\psi=E\psi$ (với $\psi:\mathbb R^3\to\mathbb C$, $H$ là toán tử vi phân mã hóa thế năng, $E\in\mathbb R$) là bài toán trị riêng của toán tử tuyến tính. Khi $H$ phụ thuộc vào chính $\psi$ (các mô hình trường trung bình như Hartree–Fock, lý thuyết hàm mật độ) thì trở thành bài toán trị riêng phi tuyến.

# Độ nhạy của trị riêng

> [!thm] Đĩa Gershgorin
> Mọi trị riêng của $A\in\mathbb C^{n\times n}$ nằm trong hợp các đĩa $\{z:|z-a_{ii}|\le\sum_{j\neq i}|a_{ij}|\}$.

> [!prf]
> Cho $Ax=\lambda x$, $x\neq0$. Chọn $i$ sao cho $|x_i|=\max_j|x_j|>0$. Hàng $i$ của $Ax=\lambda x$ cho $\sum_ja_{ij}x_j=\lambda x_i$, tức $(\lambda-a_{ii})x_i=\sum_{j\neq i}a_{ij}x_j$. Lấy môđun và dùng $|x_j|\le|x_i|$:
> $$|\lambda-a_{ii}|\,|x_i|\le\sum_{j\neq i}|a_{ij}||x_j|\le|x_i|\sum_{j\neq i}|a_{ij}|.$$
> Chia cho $|x_i|$.

> [!thm] Bauer–Fike
> Cho $A=XDX^{-1}$ chéo hóa được với $D=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$ và $\delta A$ bất kỳ. Với mọi trị riêng $\mu$ của $A+\delta A$,
> $$\min_i|\mu-\lambda_i|\le\kappa(X)\,\|\delta A\|_2,\qquad\kappa(X)=\|X\|_2\|X^{-1}\|_2.$$

> [!prf]
> Nếu $\mu$ là một trong các $\lambda_i$ thì vế trái bằng $0$, xong. Giả sử $\mu\notin\{\lambda_i\}$, nên $D-\mu I$ khả nghịch. Cho $(A+\delta A)v=\mu v$, $v\neq0$. Khi đó $(A-\mu I)v=-\delta Av$, tức $X(D-\mu I)X^{-1}v=-\delta Av$. Đặt $w=X^{-1}v\neq0$ và nhân bên trái với $X^{-1}$:
> $$(D-\mu I)w=-X^{-1}\delta A\,Xw\ \Longrightarrow\ w=-(D-\mu I)^{-1}X^{-1}\delta AX\,w.$$
> Lấy chuẩn hai và chia cho $\|w\|_2$:
> $$1\le\|(D-\mu I)^{-1}\|_2\,\|X^{-1}\|_2\,\|\delta A\|_2\,\|X\|_2.$$
> $(D-\mu I)^{-1}$ là đường chéo nên chuẩn hai của nó là $\max_i1/|\lambda_i-\mu|=1/\min_i|\lambda_i-\mu|$. Nhân hai vế với $\min_i|\lambda_i-\mu|$.

> [!prp] Ma trận chuẩn tắc có bài toán trị riêng điều kiện tốt
> Nếu $A$ chuẩn tắc thì có thể chọn $X$ unita, nên $\kappa(X)=1$ và mọi trị riêng $\mu$ của $A+\delta A$ thỏa $\min_i|\mu-\lambda_i|\le\|\delta A\|_2$.

> [!prf]
> Theo **Chuẩn tắc tương đương chéo hóa unita**, $A=QDQ^H$ với $Q$ unita. Theo **Tính chất của ma trận unita**, $\|Q\|_2=\|Q^{-1}\|_2=1$, nên $\kappa(Q)=1$. Áp dụng **Bauer–Fike** với $X=Q$.

> [!obs] Độ nhạy tuyệt đối
> **Bauer–Fike** cho thấy độ nhạy (tuyệt đối) của bài toán trị riêng của ma trận chéo hóa được là $\kappa(X)$. Với ma trận chuẩn tắc (kể cả Hermite) bài toán điều kiện tốt, còn khi $X$ gần suy biến, trị riêng có thể rất nhạy với nhiễu.

# Lặp lũy thừa

> [!def] Lặp lũy thừa
> Với $x^{(0)}\neq0$ (thường chọn ngẫu nhiên), lặp
> $$y=Ax^{(k)},\qquad x^{(k+1)}=y/\|y\|_2.$$

> [!prp] Lặp lũy thừa là lũy thừa chuẩn hóa
> Nếu mọi $A^kx^{(0)}\neq0$ thì $x^{(k)}=A^kx^{(0)}/\|A^kx^{(0)}\|_2$.

> [!prf]
> Quy nạp. $k=0$ hiển nhiên. Giả sử đúng cho $k$. Khi đó $Ax^{(k)}=A^{k+1}x^{(0)}/\|A^kx^{(0)}\|_2$ và
> $$x^{(k+1)}=\frac{Ax^{(k)}}{\|Ax^{(k)}\|_2}=\frac{A^{k+1}x^{(0)}/\|A^kx^{(0)}\|_2}{\|A^{k+1}x^{(0)}\|_2/\|A^kx^{(0)}\|_2}=\frac{A^{k+1}x^{(0)}}{\|A^{k+1}x^{(0)}\|_2}.$$

> [!thm] Hội tụ tuyến tính của lặp lũy thừa
> Cho $A=QDQ^T$ đối xứng thực với $|\lambda_1|>|\lambda_2|\ge\cdots\ge|\lambda_n|$ và $x^{(0)}=\sum z_iq_i$ với $z_1\neq0$. Gọi $\theta_k$ là góc giữa $x^{(k)}$ và đường thẳng $\mathrm{span}\{q_1\}$. Khi đó
> $$\tan\theta_k\le\Big|\frac{\lambda_2}{\lambda_1}\Big|^k\tan\theta_0.$$
> Tức hướng của $x^{(k)}$ hội tụ về $q_1$ với hệ số $C=|\lambda_2|/|\lambda_1|$.

> [!prf]
> Theo **Lặp lũy thừa là lũy thừa chuẩn hóa**, $x^{(k)}$ cùng phương với $A^kx^{(0)}=\sum_i\lambda_i^kz_iq_i$; $\tan\theta$ không đổi khi nhân vector với một số thực khác $0$. Vì $q_i$ trực chuẩn, thành phần theo $q_1$ có độ dài $|\lambda_1|^k|z_1|$ và phần vuông góc có độ dài $\big(\sum_{i\ge2}\lambda_i^{2k}z_i^2\big)^{1/2}$. Do đó
> $$\tan\theta_k=\frac{\big(\sum_{i\ge2}\lambda_i^{2k}z_i^2\big)^{1/2}}{|\lambda_1|^k|z_1|}\le\frac{|\lambda_2|^k\big(\sum_{i\ge2}z_i^2\big)^{1/2}}{|\lambda_1|^k|z_1|}=\Big|\frac{\lambda_2}{\lambda_1}\Big|^k\tan\theta_0.$$

> [!rem] Trường hợp tổng quát
> Với $A$ không đối xứng, hướng của $x^{(k)}$ hội tụ về vector riêng trội nếu trị riêng có môđun lớn nhất là đơn (bội đại số $1$) và $x^{(0)}$ có thành phần khác $0$ theo vector riêng đó trong cơ sở Jordan; điều này đúng với xác suất $1$ với $x^{(0)}$ ngẫu nhiên. Trường hợp chéo hóa được đã được chứng minh trong **Hội tụ hướng về vector riêng trội**.

> [!def] Bậc hội tụ
> Dãy sai số dương $\alpha_k\to0$ hội tụ ít nhất **bậc $r\ge1$** nếu $\alpha_{k+1}\le C\alpha_k^r$ với hằng số $C>0$ (asymptotically). Với $r=1$ cần $C<1$ (hội tụ **tuyến tính**); $r=2$: **bình phương**; $r=3$: **bậc ba**.

> [!prp] Số vòng lặp theo bậc hội tụ
> Giả sử $\alpha_{k+1}\le C\alpha_k^r$ với mọi $k$ và sai số mục tiêu $\varepsilon\in(0,\alpha_0)$. Nếu $r=1$, $C<1$ thì $\alpha_k\le\varepsilon$ khi $k\ge\log(\alpha_0/\varepsilon)/\log(1/C)$, tức $k=O(\log_{1/C}(1/\varepsilon))$. Nếu $r>1$ và $C^{1/(r-1)}\alpha_0<1$ thì $k=O(\log_r\log(1/\varepsilon))$ vòng lặp là đủ.

> [!prf]
> $r=1$: quy nạp $\alpha_k\le C^k\alpha_0$, và $C^k\alpha_0\le\varepsilon\iff k\log(1/C)\ge\log(\alpha_0/\varepsilon)$.
>
> $r>1$: đặt $\beta_k=C^{1/(r-1)}\alpha_k$. Khi đó
> $$\beta_{k+1}=C^{\frac1{r-1}}\alpha_{k+1}\le C^{\frac1{r-1}+1}\alpha_k^r=C^{\frac r{r-1}}\alpha_k^r=\big(C^{\frac1{r-1}}\alpha_k\big)^r=\beta_k^r.$$
> Quy nạp cho $\beta_k\le\beta_0^{r^k}$ với $\beta_0<1$. Do đó $\alpha_k\le C^{-1/(r-1)}\beta_0^{r^k}\le\varepsilon$ khi $r^k\ge\log(C^{-1/(r-1)}/\varepsilon)/\log(1/\beta_0)$, tức $k=O(\log_r\log(1/\varepsilon))$.

> [!obs] Hằng số quan trọng với hội tụ tuyến tính
> Với $r>1$, số chữ số đúng nhân lên xấp xỉ $r$ lần mỗi vòng. Với $r=1$, hằng số $C$ cho hệ số giảm sai số tiệm cận mỗi vòng: lặp lũy thừa hội tụ tuyến tính với $C=|\lambda_2|/|\lambda_1|$ theo **Hội tụ tuyến tính của lặp lũy thừa**.

# Lặp nghịch đảo, dịch chuyển và thương Rayleigh

> [!prp] Phổ của ma trận nghịch đảo và ma trận dịch chuyển
> Nếu $Ax=\lambda x$ thì $(A-\sigma I)x=(\lambda-\sigma)x$. Nếu $\sigma\notin\{\lambda_i\}$ thì $A-\sigma I$ khả nghịch và $(A-\sigma I)^{-1}x=\dfrac1{\lambda-\sigma}x$. Đặc biệt ($\sigma=0$) $A^{-1}x=\lambda^{-1}x$.

> [!prf]
> $(A-\sigma I)x=\lambda x-\sigma x$. Nhân hai vế với $(A-\sigma I)^{-1}$: $x=(\lambda-\sigma)(A-\sigma I)^{-1}x$ và $\lambda-\sigma\neq0$.

> [!def] Lặp nghịch đảo và lặp nghịch đảo dịch chuyển
> **Lặp nghịch đảo**: $y=A^{-1}x^{(k)}$ (giải $Ay=x^{(k)}$), $x^{(k+1)}=y/\|y\|_2$. **Lặp nghịch đảo dịch chuyển** với dịch chuyển $\sigma$: $y=(A-\sigma I)^{-1}x^{(k)}$, $x^{(k+1)}=y/\|y\|_2$. Đây là **Lặp lũy thừa** áp dụng cho $A^{-1}$ và $(A-\sigma I)^{-1}$.

> [!prp] Lặp nghịch đảo dịch chuyển hội tụ về trị riêng gần $\sigma$ nhất
> Cho $A$ đối xứng thực với các trị riêng thỏa $|\lambda^*-\sigma|<|\lambda^{**}-\sigma|\le|\lambda_j-\sigma|$ với mọi trị riêng $\lambda_j\neq\lambda^*$ ($\lambda^*$ gần $\sigma$ nhất, $\lambda^{**}$ gần thứ hai), và $x^{(0)}$ có thành phần khác $0$ theo vector riêng của $\lambda^*$. Khi đó $x^{(k)}$ hội tụ hướng về vector riêng của $\lambda^*$ với hằng số $C=|\lambda^*-\sigma|/|\lambda^{**}-\sigma|$. Với $\sigma=0$, ta được vector riêng của trị riêng có môđun nhỏ nhất với $C=|\lambda_n|/|\lambda_{n-1}|$.

> [!prf]
> $B=(A-\sigma I)^{-1}$ đối xứng, và theo **Phổ của ma trận nghịch đảo và ma trận dịch chuyển** có các trị riêng $\mu_j=1/(\lambda_j-\sigma)$ với cùng vector riêng. Trị riêng có môđun lớn nhất của $B$ là $1/(\lambda^*-\sigma)$ (đơn), trị tiếp theo có môđun $1/|\lambda^{**}-\sigma|$. Áp dụng **Hội tụ tuyến tính của lặp lũy thừa** cho $B$:
> $$C=\frac{1/|\lambda^{**}-\sigma|}{1/|\lambda^*-\sigma|}=\frac{|\lambda^*-\sigma|}{|\lambda^{**}-\sigma|}.$$

> [!obs] Chi phí lặp nghịch đảo
> $A-\sigma I$ không đổi, nên phân rã LU một lần ($O(n^3)$) rồi mỗi vòng chỉ giải hai hệ tam giác ($O(n^2)$): $k$ vòng tốn $O(n^3+kn^2)$. Dịch chuyển $\sigma$ chọn trị riêng mà phương pháp hội tụ tới.

> [!prp] Thương Rayleigh là ước lượng bình phương tối thiểu
> Với $A\in\mathbb R^{n\times n}$ và $y\neq0$ thực, $\lambda=\rho(A,y)=y^TAy/y^Ty$ là nghiệm duy nhất của $\min_\lambda\|Ay-\lambda y\|_2$.

> [!prf]
> $f(\lambda)=\|Ay-\lambda y\|_2^2=\|Ay\|_2^2-2\lambda\,y^TAy+\lambda^2y^Ty$ là tam thức bậc hai theo $\lambda$ với hệ số bậc hai $y^Ty>0$. $f'(\lambda)=-2y^TAy+2\lambda y^Ty=0$ cho $\lambda=y^TAy/y^Ty$, là điểm cực tiểu duy nhất. (Đây chính là phương trình chuẩn của bài toán $y\lambda\cong Ay$.)

> [!prp] Thương Rayleigh chính xác bậc hai
> Cho $A$ đối xứng thực, $(\lambda_1,q_1)$ là cặp riêng với $\|q_1\|=1$, và $x=\cos\theta\,q_1+\sin\theta\,w$ đơn vị với $w\perp q_1$, $\|w\|=1$. Khi đó
> $$\rho(A,x)-\lambda_1=\sin^2\theta\,\big(w^TAw-\lambda_1\big),\qquad|\rho(A,x)-\lambda_1|\le(\lambda_{\max}-\lambda_{\min})\sin^2\theta.$$

> [!prf]
> $x^TAx=\cos^2\theta\,q_1^TAq_1+2\sin\theta\cos\theta\,q_1^TAw+\sin^2\theta\,w^TAw$. Vì $Aq_1=\lambda_1q_1$: $q_1^TAq_1=\lambda_1$ và $q_1^TAw=\lambda_1q_1^Tw=0$. Do $x^Tx=1$,
> $$\rho=\cos^2\theta\,\lambda_1+\sin^2\theta\,w^TAw=\lambda_1+\sin^2\theta\,(w^TAw-\lambda_1).$$
> Theo **Cực trị của thương Rayleigh**, $w^TAw\in[\lambda_{\min},\lambda_{\max}]$ và $\lambda_1\in[\lambda_{\min},\lambda_{\max}]$, nên $|w^TAw-\lambda_1|\le\lambda_{\max}-\lambda_{\min}$.

> [!prp] Phần dư của cặp riêng xấp xỉ
> Cho $A$ Hermite, $x$ đơn vị, $\rho=\rho(A,x)$ và $r=Ax-\rho x$. Khi đó tồn tại trị riêng $\lambda_i$ của $A$ với $|\lambda_i-\rho|\le\|r\|_2$.

> [!prf]
> Theo **Phân rã phổ**, $A=QDQ^H$; đặt $c=Q^Hx$ ($\|c\|_2=1$). Khi đó $Q^Hr=(D-\rho I)c$ và, vì $Q$ unita,
> $$\|r\|_2^2=\sum_i|\lambda_i-\rho|^2|c_i|^2\ge\min_i|\lambda_i-\rho|^2\sum_i|c_i|^2=\min_i|\lambda_i-\rho|^2.$$

> [!obs] Tiêu chuẩn dừng
> Theo **Phần dư của cặp riêng xấp xỉ**, ta dừng lặp khi $\|Ax^{(k)}-\rho_kx^{(k)}\|_2\le\tau$ với ngưỡng tuyệt đối $\tau>0$ (với ngưỡng tương đối thì nhân $\tau$ với một ước lượng chuẩn của $A$). Chỉ theo dõi sự thay đổi nhỏ của $\rho_k$ là không đủ để đảm bảo cặp riêng chính xác.

> [!def] Lặp thương Rayleigh
> **Lặp thương Rayleigh**: dịch chuyển thay đổi theo mỗi bước bằng thương Rayleigh hiện tại,
> $$y=\big(A-\rho(A,x^{(k)})I\big)^{-1}x^{(k)},\qquad x^{(k+1)}=y/\|y\|_2.$$

> [!rem] Tốc độ và ổn định của lặp thương Rayleigh
> Với $A$ đối xứng, phương pháp hội tụ cục bộ bậc ba gần một cặp riêng đơn (giả sử các hệ dịch chuyển giải được); cặp riêng đạt tới phụ thuộc vào vector khởi tạo. Vì dịch chuyển đổi ở mỗi bước nên phải phân rã LU lại mỗi bước: $O(n^3k)$ cho $k$ vòng. Khi dịch chuyển tiến tới trị riêng, hệ dịch chuyển trở nên điều kiện xấu; điều này không nhất thiết làm hỏng vector riêng chuẩn hóa vì sai số khuếch đại lớn nhất có thể nằm dọc theo hướng riêng mong muốn. Nên dùng LU có hoán vị và theo dõi phần dư $\|Ax^{(k)}-\rho_kx^{(k)}\|_2$ (xem **Tiêu chuẩn dừng**), dừng trước khi giải thêm một hệ, vì ma trận dịch chuyển suy biến tại cặp riêng đúng. Các phát biểu này là nhận xét, không chứng minh ở đây.

# Khử trị riêng

> [!prp] Khử trị riêng đối xứng
> Cho $A$ đối xứng thực với $A=\sum_i\lambda_ix_ix_i^T$ ($x_i$ trực chuẩn) và $\|x_1\|_2=1$. Ma trận
> $$\tilde A=A-\lambda_1x_1x_1^T=\sum_{i\ge2}\lambda_ix_ix_i^T$$
> có các cặp riêng $(0,x_1)$ và $(\lambda_i,x_i)$ với $i\ge2$. Tức trị riêng $\lambda_1$ được thay bằng $0$, các trị riêng còn lại giữ nguyên.

> [!prf]
> Đẳng thức thứ hai suy từ **Phân rã phổ**. Với $x_1$: $\tilde Ax_1=\lambda_1x_1-\lambda_1x_1(x_1^Tx_1)=0$. Với $j\ge2$: $\tilde Ax_j=\lambda_jx_j-\lambda_1x_1(x_1^Tx_j)=\lambda_jx_j$ vì $x_1^Tx_j=0$.

> [!prp] Khử trị riêng tổng quát
> Cho $A=XDX^{-1}$ chéo hóa được, $Y^H=X^{-1}$ với các cột $y_i$ (vậy $y_i^Hx_j=\delta_{ij}$). Khi đó $y_i^HA=\lambda_iy_i^H$ (các $y_i$ là vector riêng trái), $A=\sum_i\lambda_ix_iy_i^H$ và
> $$\tilde A=A-\lambda_1x_1y_1^H=\sum_{i\ge2}\lambda_ix_iy_i^H.$$
> Các trị riêng của $\tilde A$ là $0,\lambda_2,\dots,\lambda_n$.

> [!prf]
> $y_i^H$ là hàng $i$ của $X^{-1}$ nên $y_i^HA=e_i^TX^{-1}XDX^{-1}=\lambda_ie_i^TX^{-1}=\lambda_iy_i^H$. Nhân khối $A=XDX^{-1}=\sum_i\lambda_ix_i\,(e_i^TX^{-1})=\sum_i\lambda_ix_iy_i^H$. Từ đó $\tilde A=\sum_{i\ge2}\lambda_ix_iy_i^H$ và $\tilde Ax_1=0$, $\tilde Ax_j=\lambda_jx_j$ với $j\ge2$ (dùng $y_i^Hx_j=\delta_{ij}$).

> [!obs] Giới hạn của khử trị riêng
> Khử trị riêng kết hợp với lặp lũy thừa hoặc lặp nghịch đảo phù hợp để tính một vài trị riêng cực biên, nhưng quá đắt để tính toàn bộ phân rã trị riêng. Các mục sau xây dựng thuật toán trực tiếp.

# Lặp trực giao

> [!def] Phân rã QR
> Với $Y\in\mathbb R^{n\times k}$ có hạng cột đầy đủ, **phân rã QR** thu gọn là $Y=QR$ với $Q\in\mathbb R^{n\times k}$ có các cột trực chuẩn và $R\in\mathbb R^{k\times k}$ tam giác trên với $r_{ii}>0$ (nhân tử $Q$ khi đó giữ nguyên chiều cột). Cột đầu: $q_1=y_1/\|y_1\|_2$, và với mỗi $j$, $\mathrm{span}\{q_1,\dots,q_j\}=\mathrm{span}\{y_1,\dots,y_j\}$ (do $R$ tam giác trên khả nghịch: $[\,y_1\cdots y_j\,]=[\,q_1\cdots q_j\,]R_{jj}$ với $R_{jj}$ khả nghịch).

> [!def] Lặp trực giao
> Với $X^{(0)}\in\mathbb R^{n\times k}$ có các cột trực chuẩn, với $i=0,1,\dots$:
> $$Y=AX^{(i)},\qquad Y=QR\ (\text{phân rã QR}),\qquad X^{(i+1)}=Q.$$
> Ta giả sử $Y$ luôn có hạng cột đầy đủ.

> [!prp] Lặp trực giao là lặp lũy thừa trên các không gian con
> Với mỗi $j\le k$, các cột đầu $j$ của $X^{(i+1)}$ sinh ra $A\cdot\mathrm{span}\{x_1^{(i)},\dots,x_j^{(i)}\}$. Do đó $\mathrm{span}\{x_1^{(i)},\dots,x_j^{(i)}\}=A^i\,\mathrm{span}\{x_1^{(0)},\dots,x_j^{(0)}\}$. Cột đầu $x_1^{(i)}=A^ix_1^{(0)}/\|A^ix_1^{(0)}\|_2$, tức đúng là **Lặp lũy thừa**.

> [!prf]
> Theo **Phân rã QR**, $\mathrm{span}\{q_1,\dots,q_j\}=\mathrm{span}\{y_1,\dots,y_j\}$ và các $y_1,\dots,y_j$ là $A$ nhân các cột đầu $j$ của $X^{(i)}$; vậy các cột đầu $j$ của $X^{(i+1)}$ sinh ra $A\,\mathrm{span}\{x_1^{(i)},\dots,x_j^{(i)}\}$. Quy nạp cho phần lũy thừa $A^i$. Với $j=1$: $x_1^{(i+1)}=y_1/\|y_1\|_2=Ax_1^{(i)}/\|Ax_1^{(i)}\|_2$ (do $r_{11}=\|y_1\|_2>0$), trùng với bước **Lặp lũy thừa**, và theo **Lặp lũy thừa là lũy thừa chuẩn hóa** ta có công thức trên.

> [!obs] Chi phí và dùng ma trận ẩn
> Mỗi vòng: tính $AX^{(i)}$ tốn $O(n^2k)$, phân rã QR của $Y$ tốn $O(nk^2)$. $A$ chỉ xuất hiện trong phép nhân ma trận, nên ta chỉ cần cách nhân với $A$ mà không cần các phần tử tường minh. Ví dụ, để tính các vector kỳ dị trái/phải trội của $B$, ta chạy lặp trực giao với $A=B^TB$ mà không lập $A$: áp dụng $B^T(BX^{(i)})$. Điều này phù hợp khi $B$ thưa.

> [!prp] Cơ sở Schur là điểm cố định
> Nếu $AQ=QT$ với $Q$ có cột trực chuẩn và $T$ tam giác trên (nghĩa là $A=QTQ^T$ trên không gian sinh bởi $Q$, ví dụ cơ sở Schur) thì $X^{(i)}=Q$ cho $Y=AQ=QT$, đã là một phân rã QR (sai khác dấu các cột), nên $X^{(i+1)}=Q$ (sai khác dấu).

> [!prf]
> $Y=AX^{(i)}=AQ=QT$ với $Q$ trực chuẩn và $T$ tam giác trên, đúng dạng QR; nhân tử $Q$ là $Q$ (sai khác dấu cột để $r_{ii}>0$).

> [!obs] Điểm cố định khi các môđun trùng nhau
> Nếu $A=I$ thì $AX=X=X\cdot I$ là một phân rã QR của $Y$ với mọi $X$ có cột trực chuẩn, nên mọi ma trận trực giao là điểm cố định của lặp trực giao. Tổng quát hơn, khi $|\lambda_j|=|\lambda_{j+1}|$, lặp trực giao hội tụ về dạng tam giác khối, với các trị riêng cùng môđun nhóm trong cùng một khối đường chéo (và có thể dao động bên trong khối).

> [!rem] Hội tụ về dạng Schur
> Giả sử các trị riêng của $A$ thỏa $|\lambda_1|>\cdots>|\lambda_n|$ (khi đó với $A$ thực, mọi trị riêng thực vì trị riêng phức đi theo cặp liên hợp cùng môđun). Khi $k=n$ và khởi tạo thích hợp, lặp trực giao hội tụ về dạng Schur $A=QTQ^T$; cột $j$ hội tụ về vector Schur thứ $j$ (với $A$ đối xứng, về vector riêng ứng với $\lambda_j$) với tốc độ $\max\{|\lambda_j|/|\lambda_{j-1}|,\ |\lambda_{j+1}|/|\lambda_j|\}$. Khi $k<n$ và $|\lambda_k|>|\lambda_{k+1}|$, không gian sinh bởi các cột hội tụ về không gian bất biến trội $k$ chiều. Với $A$ không đối xứng, từng cột riêng lẻ không nhất thiết hội tụ về vector riêng. Các phát biểu hội tụ này là nhận xét, không chứng minh ở đây.

# Lặp QR

> [!def] Lặp QR
> Phân rã $A^{(0)}=A=Q^{(0)}R^{(0)}$, và với $i=0,1,\dots$ đặt
> $$A^{(i+1)}=R^{(i)}Q^{(i)},\qquad A^{(i+1)}=Q^{(i+1)}R^{(i+1)}.$$
> Ta đặt $X^{(i)}=Q^{(0)}Q^{(1)}\cdots Q^{(i)}$ và $X^{(-1)}=I$.

> [!thm] Lặp QR tương đương lặp trực giao
> Với mọi $i\ge0$: (a) $A^{(i)}=(X^{(i-1)})^TAX^{(i-1)}$, đồng dạng với $A$; (b) $AX^{(i-1)}=X^{(i)}R^{(i)}$. Do đó $X^{(0)},X^{(1)},\dots$ là dãy **Lặp trực giao** với $k=n$ bắt đầu từ $X^{(0)}=Q^{(0)}$, và $A^{(i+1)}=(X^{(i)})^TAX^{(i)}$.

> [!prf]
> (a) Quy nạp. $i=0$: $A^{(0)}=A=I^TAI$. Giả sử đúng cho $i$. Vì $R^{(i)}=Q^{(i)T}A^{(i)}$ (từ $A^{(i)}=Q^{(i)}R^{(i)}$ và $Q^{(i)}$ trực giao),
> $$A^{(i+1)}=R^{(i)}Q^{(i)}=Q^{(i)T}A^{(i)}Q^{(i)}=Q^{(i)T}X^{(i-1)T}AX^{(i-1)}Q^{(i)}=X^{(i)T}AX^{(i)}.$$
>
> (b) Từ (a): $AX^{(i-1)}=X^{(i-1)}(X^{(i-1)T}AX^{(i-1)})=X^{(i-1)}A^{(i)}=X^{(i-1)}Q^{(i)}R^{(i)}=X^{(i)}R^{(i)}$, với $X^{(i)}$ trực giao (tích các ma trận trực giao) và $R^{(i)}$ tam giác trên. Đây là một phân rã QR của $AX^{(i-1)}$ với nhân tử $Q=X^{(i)}$, đúng là bước **Lặp trực giao** $X^{(i-1)}\mapsto X^{(i)}$.

> [!obs] Chi phí lặp QR
> Mỗi vòng cần một phân rã QR và một phép nhân $R^{(i)}Q^{(i)}$, mỗi cái $O(n^3)$ với ma trận đầy. Lợi ích là $R^{(i)}Q^{(i)}$ có thể đã gần tam giác hơn $A$. Để giảm chi phí, ta rút gọn $A$ về dạng Hessenberg trước.

# Dạng Hessenberg

> [!def] Hessenberg trên
> $H\in\mathbb R^{n\times n}$ là **Hessenberg trên** nếu $h_{ij}=0$ với mọi $i>j+1$ (chỉ có một đường chéo phụ dưới khác $0$).

> [!def] Phản xạ Householder
> Với $u\in\mathbb R^m$, $\|u\|_2=1$, **phản xạ Householder** là $H=I-2uu^T$.

> [!prp] Phản xạ Householder đưa vector về trục
> $H=I-2uu^T$ đối xứng và trực giao. Với $a\neq0$, đặt $s=-\mathrm{sgn}(a_1)$ ($\mathrm{sgn}(a_1)=1$ nếu $a_1\ge0$, $-1$ nếu $a_1<0$), $v=a-s\|a\|_2e_1$ và $u=v/\|v\|_2$. Khi đó $v\neq0$ và $Ha=s\|a\|_2e_1$.

> [!prf]
> $H^T=H$ và $H^2=I-4uu^T+4u(u^Tu)u^T=I$, nên $H^TH=I$.
>
> Tính $v^Tv=\|a\|^2-2s\|a\|a_1+\|a\|^2=2\|a\|(\|a\|-sa_1)$ và $v^Ta=\|a\|^2-s\|a\|a_1=\|a\|(\|a\|-sa_1)$. Với $s=-\mathrm{sgn}(a_1)$, $\|a\|-sa_1=\|a\|+|a_1|>0$, nên $v^Tv>0$, tức $v\neq0$. Khi đó
> $$Ha=a-\frac{2v(v^Ta)}{v^Tv}=a-\frac{2v\|a\|(\|a\|-sa_1)}{2\|a\|(\|a\|-sa_1)}=a-v=s\|a\|e_1.$$
> Chọn dấu như vậy cộng hai số cùng dấu trong $v_1=a_1+\mathrm{sgn}(a_1)\|a\|$, tránh triệt tiêu số học.

> [!def] Phép quay Givens
> **Phép quay Givens** trên các chỉ số kề nhau $k,k+1$ là ma trận bằng $I$ ngoại trừ khối $\begin{bmatrix}c&s\\-s&c\end{bmatrix}$ ($c^2+s^2=1$) tại các hàng/cột $k,k+1$. Nó chỉ thay đổi hai hàng $k,k+1$ khi nhân bên trái và hai cột $k,k+1$ khi nhân bên phải (với chuyển vị).

> [!prp] Phép quay Givens triệt tiêu một phần tử
> Cho $(x,y)\neq(0,0)$, $\rho=\sqrt{x^2+y^2}$, $c=x/\rho$, $s=y/\rho$. Khi đó $G=\begin{bmatrix}c&s\\-s&c\end{bmatrix}$ trực giao và $G\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}\rho\\0\end{bmatrix}$.

> [!prf]
> $c^2+s^2=1$ và $G^TG=\begin{bmatrix}c^2+s^2&cs-sc\\sc-cs&s^2+c^2\end{bmatrix}=I$. Và $G\begin{bmatrix}x\\y\end{bmatrix}=\frac1\rho\begin{bmatrix}x^2+y^2\\-yx+xy\end{bmatrix}=\begin{bmatrix}\rho\\0\end{bmatrix}$.

> [!thm] Rút gọn Hessenberg bằng Householder
> Với mọi $A\in\mathbb R^{n\times n}$ tồn tại $Q=Q_1\cdots Q_{n-2}$ (tích của $n-2$ phản xạ Householder, trực giao) sao cho $Q^TAQ=H$ là Hessenberg trên, với chi phí $O(n^3)$. Nếu $A$ đối xứng thì $H$ **tam đường chéo**.

> [!prf]
> Đặt $H_0=A$. Ở bước $i$ ($1\le i\le n-2$), gọi $a\in\mathbb R^{n-i}$ là vector các phần tử $(i+1,\dots,n)$ của cột $i$ của $H_{i-1}$. Chọn $\tilde H_i$ phản xạ Householder (hoặc $I$ nếu $a=0$) với $\tilde H_ia=\alpha e_1$ (theo **Phản xạ Householder đưa vector về trục**), đặt $Q_i=\mathrm{diag}(I_i,\tilde H_i)$ và $H_i=Q_i^TH_{i-1}Q_i$.
>
> Nhân trái $Q_i^T$ chỉ trộn các hàng $i+1,\dots,n$ và triệt tiêu các phần tử $(i+2,\dots,n;\ i)$. Với cột $j<i$, theo giả thiết quy nạp các phần tử hàng $\ge j+2$ đã bằng $0$; vì $j+2\le i+1$, mọi phần tử hàng $i+1,\dots,n$ của cột $j$ bằng $0$ và phép trộn các hàng đó giữ chúng bằng $0$. Nhân phải $Q_i$ chỉ trộn các cột $i+1,\dots,n$ nên không động tới các cột $1,\dots,i$, bảo toàn các số $0$ đã có. Sau $n-2$ bước, mọi phần tử $(i,j)$ với $i>j+1$ bằng $0$.
>
> Chi phí: bước $i$ nhân các ma trận kích thước $(n-i)\times n$ với một phản xạ, $O(n(n-i))=O(n^2)$; $n$ bước cho $O(n^3)$.
>
> Nếu $A$ đối xứng, $H=Q^TAQ$ đối xứng, và Hessenberg đối xứng có các phần tử trên đường chéo trên cùng bằng $0$ (qua phần tử $h_{ij}=h_{ji}=0$ với $j>i+1$), tức tam đường chéo.

> [!prp] Tích của ma trận tam giác và ma trận Hessenberg
> Tích của ma trận tam giác trên $R$ với Hessenberg trên $H$ (theo cả hai thứ tự) là Hessenberg trên.

> [!prf]
> $(RH)_{ij}=\sum_kr_{ik}h_{kj}$, với $r_{ik}\neq0$ chỉ khi $k\ge i$ và $h_{kj}\neq0$ chỉ khi $k\le j+1$. Nếu $i>j+1$ thì không có $k$ nào thỏa $i\le k\le j+1$, nên $(RH)_{ij}=0$. Tương tự $(HR)_{ij}=\sum_kh_{ik}r_{kj}$ với $h_{ik}\neq0$ khi $k\ge i-1$ và $r_{kj}\neq0$ khi $k\le j$; nếu $i>j+1$ thì $k\ge i-1>j\ge k$ mâu thuẫn, nên bằng $0$.

> [!prp] Lặp QR bảo toàn dạng Hessenberg
> Nếu $A$ Hessenberg trên và $A=QR$ được tính bằng $n-1$ phép quay Givens thì $Q$ Hessenberg trên và $RQ$ Hessenberg trên. Nếu $A$ đối xứng thì $RQ$ cũng đối xứng, nên tam đường chéo khi $A$ tam đường chéo.

> [!prf]
> Triệt tiêu các phần tử dưới đường chéo $(k+1,k)$, $k=1,\dots,n-1$, bằng phép quay $G_k$ trên hai hàng $k,k+1$ (**Phép quay Givens triệt tiêu một phần tử**): $G_{n-1}\cdots G_1A=R$ tam giác trên, nên $Q=G_1^T\cdots G_{n-1}^T$.
>
> $Q$ Hessenberg: đặt $M_k=G_1^T\cdots G_k^T$. $M_1=G_1^T$ là Hessenberg trong khối $2\times2$ đầu và $I$ ở nơi khác. $M_{k+1}=M_kG_{k+1}^T$ chỉ trộn các cột $k+1,k+2$ của $M_k$; cột $k+1$ của $M_k$ có phần tử khác $0$ ở các hàng $\le k+1$ và cột $k+2$ là $e_{k+2}$, nên sau trộn các cột này có phần tử khác $0$ ở các hàng $\le k+2$. Do đó $M_{k+1}$ vẫn Hessenberg; $Q=M_{n-1}$ Hessenberg.
>
> $RQ$ là tích tam giác trên nhân Hessenberg, Hessenberg theo **Tích của ma trận tam giác và ma trận Hessenberg**. Nếu $A$ đối xứng, $RQ=Q^TAQ$ đối xứng; đối xứng và Hessenberg thì tam đường chéo.

> [!obs] Chi phí lặp QR sau rút gọn Hessenberg
> Sau khi rút gọn (chi phí một lần $O(n^3)$, không lặp), mỗi vòng lặp QR trên ma trận Hessenberg dùng $n-1$ phép quay Givens, mỗi phép $O(n)$: phân rã tốn $O(n^2)$, và tính $RQ$ bằng cách áp dụng các phép quay lên phải cũng tốn $O(n^2)$. Với ma trận tam đường chéo, mỗi phép quay chỉ động tới $O(1)$ phần tử khác $0$, nên chi phí mỗi vòng là $O(n)$.

# Lặp QR dịch chuyển

> [!def] Lặp QR dịch chuyển
> Với dịch chuyển $\sigma_i$:
> $$A^{(i)}-\sigma_iI=Q^{(i+1)}R^{(i+1)},\qquad A^{(i+1)}=R^{(i+1)}Q^{(i+1)}+\sigma_iI.$$

> [!prp] Lặp QR dịch chuyển giữ đồng dạng
> $A^{(i+1)}=Q^{(i+1)T}A^{(i)}Q^{(i+1)}$, nên mọi $A^{(i)}$ đồng dạng với $A$ và có cùng trị riêng.

> [!prf]
> $R^{(i+1)}=Q^{(i+1)T}(A^{(i)}-\sigma_iI)$, do đó
> $$A^{(i+1)}=Q^{(i+1)T}(A^{(i)}-\sigma_iI)Q^{(i+1)}+\sigma_iI=Q^{(i+1)T}A^{(i)}Q^{(i+1)}-\sigma_iI+\sigma_iI=Q^{(i+1)T}A^{(i)}Q^{(i+1)}.$$
> Kết luận theo **Đồng dạng bảo toàn trị riêng**.

> [!prp] Dịch chuyển chính xác khử một trị riêng
> Cho $A$ Hessenberg trên với mọi phần tử dưới đường chéo $h_{k+1,k}\neq0$, và dịch chuyển $\sigma$ là một trị riêng của $A$. Nếu $A-\sigma I=QR$ thì $r_{nn}=0$ và hàng cuối của $A_{\mathrm{new}}=RQ+\sigma I$ bằng $\sigma e_n^T$. Tức một trị riêng được khử hoàn toàn.

> [!prf]
> $n-1$ cột đầu của $A-\sigma I$ độc lập: các hàng $2,\dots,n$ của chúng tạo ma trận tam giác trên với đường chéo $h_{k+1,k}\neq0$. Từ $A-\sigma I=QR$, $n-1$ cột đầu là $Q_{:,1:n-1}R_{1:n-1,1:n-1}$; độc lập nên $R_{1:n-1,1:n-1}$ khả nghịch, tức $r_{11},\dots,r_{n-1,n-1}\neq0$. Vì $\sigma$ là trị riêng, $A-\sigma I$ suy biến, nên $0=\det(A-\sigma I)=\det Q\prod_ir_{ii}$, suy ra $r_{nn}=0$.
>
> Hàng cuối của $R$ là $(0,\dots,0,r_{nn})=0$, nên hàng cuối của $RQ$ bằng $0$ và hàng cuối của $RQ+\sigma I$ là $\sigma e_n^T$.

> [!def] Dịch chuyển Rayleigh và Wilkinson
> **Dịch chuyển thương Rayleigh**: $\sigma^{(i)}=a^{(i)}_{nn}$. **Dịch chuyển Wilkinson**: $\sigma^{(i)}$ là trị riêng của khối $2\times2$ cuối $\begin{bmatrix}a^{(i)}_{n-1,n-1}&a^{(i)}_{n-1,n}\\a^{(i)}_{n,n-1}&a^{(i)}_{n,n}\end{bmatrix}$ gần $a^{(i)}_{nn}$ nhất.

> [!rem] Tốc độ hội tụ và giới hạn
> **Dịch chuyển chính xác khử một trị riêng** là lý do chọn dịch chuyển gần trị riêng: khi phần tử dưới đường chéo cuối đủ nhỏ ta tách bài toán (khử) và tiếp tục với khối nhỏ hơn. Dịch chuyển Wilkinson bền vững hơn dịch chuyển Rayleigh; với ma trận tam đường chéo đối xứng, lặp QR dịch chuyển Wilkinson được chứng minh hội tụ, với hội tụ bậc ba cục bộ, và thực tế cần $O(1)$ vòng cho mỗi trị riêng, tổng cộng $O(n)$ vòng và $O(n^3)$ công việc kể cả bước rút gọn ban đầu (đây là ước lượng thực tiễn, không phải cận vô điều kiện). Gần đây, "pseudospectral shattering" cho phép chứng minh hội tụ của lặp QR với sai số ngược bị chặn, bằng cách đẩy các trị riêng ra xa nhau (theo môđun) nhờ nhiễu ngẫu nhiên và dùng chiến lược dịch chuyển nâng cao hơn. Ta không chứng minh các kết quả này ở đây.
>
> Không thể tránh thuật toán lặp: theo định lý Abel–Ruffini (1824), không có công thức căn thức cho nghiệm của đa thức tổng quát bậc $n\ge5$, trong đó có đa thức đặc trưng. Ngay cả việc rút ra mọi trị riêng từ ma trận tam đường chéo cũng phức tạp, và có một số lựa chọn thay thế cho lặp QR.
>
> Với dạng Schur phức $A=QTQ^H$ thu được, các vector Schur là vector riêng nếu $A$ chuẩn tắc (theo **Chuẩn tắc tương đương chéo hóa unita**); nếu không, giải $(T-\lambda I)y=0$ cho $y\neq0$ bằng cấu trúc tam giác rồi lấy $x=Qy$.

# Không gian Krylov

> [!def] Không gian Krylov
> Với $A\in\mathbb R^{n\times n}$, $x_0\in\mathbb R^n$ và $s\ge1$,
> $$\mathrm{Kr}(A,x_0,s)=\mathrm{span}\{x_0,Ax_0,\dots,A^{s-1}x_0\},\qquad K_s=[\,x_0\ \ Ax_0\ \cdots\ A^{s-1}x_0\,].$$
> Ta giả sử $K_n$ hạng đầy đủ (nếu không, thuật toán thường dừng sớm: "sụp đổ may mắn").

> [!obs] Ý tưởng Krylov
> **Lặp lũy thừa** chỉ dùng vector cuối $A^kx_0$ và bỏ đi các vector trước. Phương pháp Krylov tìm xấp xỉ tối ưu trong toàn bộ $\mathrm{Kr}(A,x_0,s)$ cho vector riêng ứng với trị riêng lớn nhất/nhỏ nhất. Điều này dùng được cả các vector của lặp nghịch đảo khi $A$ khả nghịch: tập $\{x_0,\dots,A^{s-1}x_0\}$ với $y=A^{s-1}x_0$ chứa $\{A^{-(s-1)}y,\dots,A^{-1}y,y\}$ nên chúng sinh cùng không gian.

> [!prp] Ma trận bạn đồng hành
> Nếu $K_n$ khả nghịch và $v=K_n^{-1}A^nx_0$ thì
> $$K_n^{-1}AK_n=C_n=\begin{bmatrix}0&&&v_1\\1&0&&v_2\\&\ddots&\ddots&\vdots\\&&1&v_n\end{bmatrix}$$
> (các phần tử $1$ trên đường chéo phụ dưới, cột cuối là $v$). $C_n$ là Hessenberg trên.

> [!prf]
> $AK_n=[\,Ax_0\ \ A^2x_0\ \cdots\ A^{n-1}x_0\ \ A^nx_0\,]$. Cột $j$ ($j<n$) của $AK_n$ là $A^jx_0=K_ne_{j+1}$, và cột cuối là $A^nx_0=K_nv$. Do đó $AK_n=K_n[\,e_2\ \cdots\ e_n\ \ v\,]=K_nC_n$ với $C_n$ như trên. Nhân bên trái với $K_n^{-1}$.

> [!prp] Hessenberg trực giao từ Krylov
> Nếu $K_n=Q_nR_n$ là phân rã QR (với $R_n$ khả nghịch) thì
> $$A=Q_n\,H_n\,Q_n^T,\qquad H_n=R_nC_nR_n^{-1}=Q_n^TAQ_n,$$
> và $H_n$ là Hessenberg trên. Nếu $A$ đối xứng thì $H_n$ tam đường chéo. Với $s\le n$, $s$ cột đầu $Q_s$ của $Q_n$ có cột trực chuẩn và $\mathrm{span}(Q_s)=\mathrm{Kr}(A,x_0,s)$; $H_s:=Q_s^TAQ_s$ là khối $s\times s$ đầu của $H_n$.

> [!prf]
> Theo **Ma trận bạn đồng hành**, $A=K_nC_nK_n^{-1}=Q_nR_nC_nR_n^{-1}Q_n^T$, và $Q_n$ trực giao nên $H_n=Q_n^TAQ_n=R_nC_nR_n^{-1}$. $H_n$ là Hessenberg theo **Tích của ma trận tam giác và ma trận Hessenberg** (áp dụng hai lần: $R_nC_n$ Hessenberg, rồi nhân với $R_n^{-1}$ tam giác trên). Nếu $A$ đối xứng, $H_n=Q_n^TAQ_n$ đối xứng, và đối xứng cùng Hessenberg cho tam đường chéo (như trong **Rút gọn Hessenberg bằng Householder**).
>
> Với $s\le n$: $s$ cột đầu của $K_n=Q_nR_n$ cho $K_s=Q_s(R_n)_{1:s,1:s}$. Vì các cột của $K_s$ độc lập nên $(R_n)_{1:s,1:s}$ khả nghịch, và $\mathrm{span}(Q_s)=\mathrm{span}(K_s)$. Khối $s\times s$ đầu của $Q_n^TAQ_n$ là $Q_s^TAQ_s$.

> [!obs] Điều kiện xấu của ma trận Krylov
> Theo **Hội tụ hướng về vector riêng trội**, các cột $A^jx_0$ của $K_n$ có hướng tiến tới vector riêng trội, nên $K_n$ rất xấu điều kiện. Vì vậy ta làm việc với cơ sở trực chuẩn $Q_s$ thay vì với chính $K_n$.

> [!prp] Giá trị Ritz
> Cho $A$ đối xứng thực và $H_s=Q_s^TAQ_s$ với $\mathrm{span}(Q_s)=\mathrm{Kr}(A,x_0,s)$. Khi đó
> $$\min_{x\in\mathrm{Kr}(A,x_0,s),\ \|x\|_2=1}x^TAx=\lambda_{\min}(H_s),\qquad\max_{x\in\mathrm{Kr}(A,x_0,s),\ x\neq0}|\rho(A,x)|=\max_j|\lambda_j(H_s)|.$$
> Nếu $y$ là vector riêng đơn vị của $H_s$ ứng với $\lambda_{\min}(H_s)$ thì $Q_sy$ đạt cực tiểu thứ nhất.

> [!prf]
> Mọi $x\in\mathrm{Kr}(A,x_0,s)$ có dạng $x=Q_sy$ với $y\in\mathbb R^s$ duy nhất, và $\|x\|_2=\|y\|_2$ vì $Q_s^TQ_s=I$. Khi đó $x^TAx=y^TQ_s^TAQ_sy=y^TH_sy$ và $\rho(A,x)=y^TH_sy/y^Ty=\rho(H_s,y)$. $H_s$ đối xứng (vì $A$ đối xứng), nên theo **Cực trị của thương Rayleigh** áp dụng cho $H_s$: $\min_{\|y\|=1}y^TH_sy=\lambda_{\min}(H_s)$, đạt tại vector riêng, và $\max_{y\neq0}|\rho(H_s,y)|=\max_j|\lambda_j(H_s)|$.

> [!obs] Tối ưu hóa trên cả không gian
> Các iterate của lặp lũy thừa (và của lặp nghịch đảo) là các lựa chọn riêng $x=Q_sy$. Do đó tối ưu hóa $|\rho(A,x)|$ trên toàn bộ không gian Krylov (**Giá trị Ritz**) ít nhất tốt bằng chúng, và đôi khi bằng nhau. Các trị riêng của $H_s$ gọi là **giá trị Ritz** và $Q_sy$ là **vector Ritz**: chúng là các xấp xỉ tốt nhất của trị riêng và vector riêng của $A$ có thể lấy được từ $\mathrm{Kr}(A,x_0,s)$.

# Arnoldi và Lanczos

> [!def] Lặp Arnoldi
> **Arnoldi**$(A,x_0,s)$ tính $Q_s=[\,q_1\ \cdots\ q_s\,]$ và $H_s$:
> 1. $q_1=x_0/\|x_0\|_2$.
> 2. Với $i=1,\dots,s$:
>    - $y=Aq_i$;
>    - $H_{j,i}=\langle q_j,y\rangle=q_j^Ty$ với $j=1,\dots,i$ (cột $i$ của $H_s$);
>    - nếu $i<s$: $w=y-q_1H_{1,i}-\cdots-q_iH_{i,i}$, $H_{i+1,i}=\|w\|_2$, $q_{i+1}=w/H_{i+1,i}$.
>
> (Với ma trận phức, thay chuyển vị bằng liên hợp chuyển vị.) Bước cuối $i=s$ chỉ điền cột cuối của $H_s$.

> [!thm] Arnoldi sinh ra cơ sở trực chuẩn và ma trận Hessenberg
> Giả sử $H_{i+1,i}\neq0$ với mọi $i<s$ (không sụp đổ). Khi đó $q_1,\dots,q_s$ trực chuẩn, $\mathrm{span}\{q_1,\dots,q_i\}=\mathrm{Kr}(A,x_0,i)$ với mọi $i\le s$ và $H_s=Q_s^TAQ_s$ là Hessenberg trên.

> [!prf]
> Trực chuẩn: giả sử $q_1,\dots,q_i$ trực chuẩn. Vì $H_{j,i}=q_j^Ty$, với $k\le i$:
> $$q_k^Tw=q_k^Ty-\sum_{j\le i}H_{j,i}\,q_k^Tq_j=H_{k,i}-H_{k,i}=0.$$
> Do $w\neq0$ ($H_{i+1,i}\neq0$), $q_{i+1}=w/\|w\|_2$ là vector đơn vị trực giao với $q_1,\dots,q_i$.
>
> Không gian Krylov: quy nạp. $\mathrm{span}\{q_1\}=\mathrm{Kr}(A,x_0,1)$. Nếu $\mathrm{span}\{q_1,\dots,q_i\}=\mathrm{Kr}(A,x_0,i)$ thì $q_i\in\mathrm{Kr}(A,x_0,i)$ nên $Aq_i\in\mathrm{Kr}(A,x_0,i+1)$, và $q_{i+1}\in\mathrm{span}\{q_1,\dots,q_i,Aq_i\}\subseteq\mathrm{Kr}(A,x_0,i+1)$. Vì $q_1,\dots,q_{i+1}$ trực chuẩn nên độc lập (là $i+1$ vector trong không gian $\le(i+1)$-chiều), do đó chúng sinh ra cả $\mathrm{Kr}(A,x_0,i+1)$.
>
> Hessenberg: từ thuật toán, $Aq_i=y=\sum_{j\le i}H_{j,i}q_j+w=\sum_{j\le i+1}H_{j,i}q_j$. Nhân với $q_k^T$: $q_k^TAq_i=H_{k,i}$ với $k\le i+1$, và $q_k^TAq_i=0$ với $k>i+1$ (vì $Aq_i\in\mathrm{span}\{q_1,\dots,q_{i+1}\}\perp q_k$). Vậy $(Q_s^TAQ_s)_{k,i}=H_{k,i}$, bằng $0$ khi $k>i+1$.

> [!def] Lặp Lanczos
> Khi $A$ đối xứng, **Lanczos** là **Lặp Arnoldi** trong đó mỗi bước chỉ trực giao hóa với $q_{i-1}$ và $q_i$ (hệ thức ba số hạng).

> [!prp] Hệ thức ba số hạng
> Nếu $A$ đối xứng thì $H_s$ tam đường chéo, nên $H_{j,i}=q_j^TAq_i=0$ với $j<i-1$. Do đó trong Arnoldi, $w=Aq_i-q_{i-1}H_{i-1,i}-q_iH_{i,i}$ (và $H_{i-1,i}=H_{i,i-1}$).

> [!prf]
> Theo **Arnoldi sinh ra cơ sở trực chuẩn và ma trận Hessenberg**, $H_s=Q_s^TAQ_s$ Hessenberg và đối xứng (vì $A$ đối xứng), nên tam đường chéo như trong **Rút gọn Hessenberg bằng Householder**: $H_{j,i}=0$ với $j<i-1$. Đẳng thức $H_{i-1,i}=H_{i,i-1}$ là tính đối xứng của $H_s$.

> [!obs] Chi phí Arnoldi và Lanczos
> Mỗi vòng cần một phép nhân ma trận–vector: $O(n^2)$ với $A$ đầy, $O(n)$ nếu $A$ thưa (ví dụ toán tử sai phân hữu hạn có $O(1)$ phần tử khác $0$ mỗi hàng). Chi phí trực giao hóa ở vòng $k$ là $O(nk)$ cho Arnoldi và $O(n)$ cho Lanczos; chi phí này có thể trội hơn khi phép nhân ma trận–vector rẻ. Với $s=n$ các phương pháp này đạt phép rút gọn tương tự rút gọn trực tiếp (**Rút gọn Hessenberg bằng Householder**); chúng thích hợp hơn khi $s\ll n$ để lấy xấp xỉ tốt các trị riêng cực biên.

> [!rem] Số học hữu hạn của Lanczos
> Trong số học dấu phẩy động, các vector Lanczos có thể mất tính trực giao, dẫn tới các xấp xỉ lặp lại của các trị riêng đã hội tụ. Có thể cần trực giao hóa lại, làm tăng công việc so với hệ thức ba số hạng lý tưởng. Chi phí $O(n)$ nói trên chưa tính công việc bổ sung này.

# Bài toán trị riêng suy rộng

> [!def] Cặp riêng suy rộng
> Cho $A,B\in\mathbb R^{n\times n}$, cặp $(\lambda,x)$ với $x\neq0$ là **cặp riêng suy rộng** nếu $Ax=\lambda Bx$ ("bó ma trận"). Bài toán này xuất hiện tự nhiên trong các ứng dụng.

> [!prp] Quy về dạng chuẩn khi $B$ khả nghịch
> Nếu $B$ khả nghịch thì $Ax=\lambda Bx\iff B^{-1}Ax=\lambda x$.

> [!prf]
> Nhân hai vế của $Ax=\lambda Bx$ với $B^{-1}$ (và ngược lại với $B$).

> [!obs] Hạn chế của $B^{-1}A$
> $B^{-1}A$ có thể đầy (không thưa) và không đối xứng ngay cả khi $A$ và $B$ đối xứng. Áp dụng $B^{-1}A$ ẩn đòi hỏi một lần giải hệ với $B$ cho mỗi phép nhân, và $B$ xấp xỉ điều kiện xấu có thể khuếch đại sai số.

> [!def] Phân rã Cholesky
> Với $B$ đối xứng xác định dương, tồn tại $L$ tam giác dưới khả nghịch với $B=LL^T$ (phân rã Cholesky). Ta dùng sự tồn tại này như kết quả nền tảng.

> [!prp] Rút gọn Cholesky
> Nếu $B=LL^T$ là phân rã Cholesky và $y=L^Tx$ thì
> $$Ax=\lambda Bx\iff\big(L^{-1}AL^{-T}\big)y=\lambda y.$$
> Nếu $A$ đối xứng thì $L^{-1}AL^{-T}$ đối xứng.

> [!prf]
> $Ax=\lambda LL^Tx$ và $x=L^{-T}y$ cho $AL^{-T}y=\lambda Ly$. Nhân hai vế với $L^{-1}$ ($L$ khả nghịch): $L^{-1}AL^{-T}y=\lambda y$. Các bước đảo ngược được, nên đây là tương đương (với $y\neq0\iff x\neq0$). Đối xứng: $(L^{-1}AL^{-T})^T=L^{-1}A^TL^{-T}=L^{-1}AL^{-T}$ khi $A^T=A$.

> [!obs] Hạn chế của rút gọn Cholesky
> **Rút gọn Cholesky** đòi hỏi $B$ đối xứng xác định dương. Ngay cả khi đó, lập tường minh $L^{-1}AL^{-T}$ có thể phá vỡ tính thưa của $A$.

# Xấp xỉ hạng thấp và SVD

> [!rem] Xấp xỉ hạng thấp tốt nhất
> Với $A=\sum_{i=1}^n\sigma_iu_iv_i^T$ và $\sigma_i\ge\sigma_{i+1}$, nghiệm của $\min_{B:\,\mathrm{rank}(B)\le r}\|A-B\|_2$ đạt tại $B=\sum_{i=1}^r\sigma_iu_iv_i^T$ (cũng đúng với chuẩn Frobenius), đây là định lý Eckart–Young–Mirsky. Ta dùng kết quả này như nền tảng, không chứng minh ở đây.

> [!obs] Lưu trữ dạng nhân tử
> Lưu $B=U_r\Sigma_rV_r^T$ ở dạng nhân tử tốn $O(nr)$ bộ nhớ và nhân $B$ với một vector tốn $O(nr)$, trong khi bản thân $B$ có thể đầy.

> [!obs] Tính SVD qua bài toán trị riêng
> Để tính xấp xỉ hạng thấp, ta có các lựa chọn:
> - lặp trực giao trên $AA^T$ (hoặc $A^TA$), dùng **Phân rã trị riêng từ SVD** để các vector riêng trội là các vector kỳ dị trội, và theo **Chi phí và dùng ma trận ẩn** không cần lập $AA^T$;
> - phân rã trị riêng của $A^TA$, rồi $\sigma_i=\sqrt{\lambda_i(A^TA)}$ theo **Phân rã trị riêng từ SVD**;
> - "song đường chéo hóa" (bidiagonalization): thuật toán SVD tổng quát ổn định, tương tự rút gọn tam đường chéo của $A^TA$.