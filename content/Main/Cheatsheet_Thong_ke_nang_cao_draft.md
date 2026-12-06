
# MODULE 0: KẾT QUẢ THAM CHIẾU (gọi bằng mã KQ-x trong các chứng minh)

> [!obs] Ký hiệu thống nhất
> - $T$: thống kê đủ tự nhiên; $S=\sum X_i$; $Q=\sum X_i^2$; $X_{(1)},X_{(n)}$: min, max.
> - $B(\eta)$: hàm log-chuẩn hóa của họ hàm mũ. $U_n$: score toàn mẫu; $I_n$: Fisher toàn mẫu.
> - Gamma$(a,\lambda)$: shape $a$, **rate** $\lambda$. Exp$(\lambda)$: rate. $N(\mu,v)$: $v$ là phương sai.

> [!thm] KQ-1. Fisher–Neyman và phân phối có điều kiện
> $T$ đủ $\iff f(\mathbf x\mid\theta)=g_\theta(T(\mathbf x))h(\mathbf x)$ (giữ nguyên indicator của miền giá).
> Khi đó, với $T(\mathbf x)=t$ (rời rạc):
> $$P(\mathbf X=\mathbf x\mid T=t)=\frac{h(\mathbf x)}{\sum_{\mathbf y:T(\mathbf y)=t}h(\mathbf y)}$$
> **Dùng để:** tính $E(W\mid T)$ tường minh. Bernoulli cho $1/\binom nt$; mẫu iid liên tục với thống kê thứ tự cho $1/n!$.
> **Hệ quả:** $T$ đủ $\iff$ $E[\varphi(\mathbf X)\mid T]$ không chứa $\theta$ với mọi $\varphi$ khả tích
> **Phản ví dụ**: $T$ đủ không suy ra $r(T)$ đủ; chiều ngược của phép bảo toàn tính đủ qua biến đổi không đúng.  

> [!thm] KQ-2. Tiêu chuẩn đủ tối tiểu (tỉ số likelihood)
> $T$ đủ tối tiểu $\iff$ [$T(\mathbf x)=T(\mathbf y)\iff \dfrac{L(\theta;\mathbf x)}{L(\theta;\mathbf y)}$ không phụ thuộc $\theta$].
> **Quy trình:**
> 1. Nếu miền giá phụ thuộc $\theta$: hai likelihood tỉ lệ chỉ khi $\Theta^+_{\mathbf x}=\Theta^+_{\mathbf y}$, với $\Theta^+_{\mathbf x}=\{\theta:L(\theta;\mathbf x)>0\}$. Đây là điều kiện lên các thống kê min/max.
> 2. Trên miền dương chung, lấy tỉ số rồi suy ra $T(\mathbf x)=T(\mathbf y)$ bằng **một trong ba công cụ**:
>    - *Song ánh:* $e^a=e^b\iff a=b$; $\ln a=\ln b\iff a=b$ ($a,b>0$); $a^r=b^r\iff a=b$ ($a,b>0,r\neq0$).
>    - *Đạo hàm theo tham số:* $\partial_\theta\ln\dfrac{L(\theta;\mathbf x)}{L(\theta;\mathbf y)}=U(\mathbf x;\theta)-U(\mathbf y;\theta)\equiv0$.
>    - *Điểm gãy:* hai hàm tuyến tính từng đoạn sai khác một hằng số thì có cùng tập điểm không khả vi (kèm bội). Dùng cho $\sum|x_i-\mu|$: suy ra $(x_{(1)},\dots,x_{(n)})=(y_{(1)},\dots,y_{(n)})$.
> 3. Duy nhất sai khác một song ánh: nếu $T_1,T_2$ cùng đủ tối tiểu thì $T_2=\psi(T_1)$ với $\psi$ song ánh.
> 4. Thống kê đủ không nhất thiết đủ tối tiểu; đủ tối tiểu không suy ra đầy đủ.  

> [!theorem] KQ-3. Họ hàm mũ chính quy (REF)
>
> Với $f(x\mid\theta)=h(x)\exp\{\eta(\theta)^\top t(x)-B(\eta(\theta))\}$, **miền giá cố định**, mẫu iid; đặt $T=\sum_{i=1}^nt(X_i)$, $\mathcal N=\{\eta(\theta):\theta\in\Theta\}\subseteq\mathbb R^k$ ($\mathcal N^\circ$: phần trong của $\mathcal N$).
>
> 1. **Đủ (KQ-1):** $L(\theta;\mathbf x)=\left[\prod_i h(x_i)\right]\exp\{\eta(\theta)^\top T-nB(\eta(\theta))\}$ $\Rightarrow T$ **đủ** theo Fisher–Neyman. Nếu không iid hoặc miền giá phụ thuộc $\theta$, phải phân tích lại likelihood đầy đủ; $T$ không tự động đủ.
> 2. **Đầy đủ:** $\mathcal N^\circ\ne\varnothing\Rightarrow T$ **đầy đủ**. Nếu $\mathcal N^\circ=\varnothing$, chưa kết luận; kiểm tra bằng **KQ-4**.
> 3. **Đủ tối tiểu (KQ-2):** Nếu $\{1,\eta_1,\ldots,\eta_k\}$ độc lập tuyến tính trên $\Theta$ thì $T$ **đủ tối tiểu**. Kiểm tra: $\sum_j\eta_j(\theta)[T_j(\mathbf x)-T_j(\mathbf y)]=c\ \forall\theta\Rightarrow T(\mathbf x)=T(\mathbf y)$.
> 4. **Moment:** $E[t(X)]=\nabla B$, $\operatorname{Cov}[t(X)]=\nabla^2B$; do iid, $ET=n\nabla B$, $\operatorname{Cov}(T)=n\nabla^2B$. Chỉ suy ra trực tiếp $EX,\operatorname{Var}(X)$ khi $t(X)=X$ (hoặc biến đổi được từ $t(X)$).
> 5. **MLE:** Giải $\nabla B(\hat\eta)=T/n$; $\nabla^2_\eta\ell=-n\nabla^2B\preceq0$. Kiểm tra nghiệm nội tại, miền tham số và biên; với họ cong phải tối ưu trên $\eta(\Theta)$.
> 6. **Score–Fisher:** $U_n(\eta)=T-n\nabla B$, $I_n(\eta)=n\nabla^2B$. Đổi tham số $\eta=\eta(\theta)$: $U_n(\theta)=J^\top U_n(\eta)$, $I_n(\theta)=J^\top I_n(\eta)J$, $J=\partial\eta/\partial\theta$.
> 7. **Họ hàm mũ cong:** $\dim\theta<k$, $\mathcal N^\circ=\varnothing$: $T$ vẫn **đủ**, nhưng phải kiểm tra riêng **đầy đủ** (KQ-4), **đủ tối tiểu** (KQ-2) và MLE có ràng buộc.
> 8. **Giới hạn:** Không iid hoặc support phụ thuộc tham số $\Rightarrow$ không áp dụng máy móc các kết luận trên; quay về likelihood (KQ-1). Theo Pitman–Koopman–Darmois, dưới điều kiện chính quy và support cố định, thống kê đủ chiều hữu hạn không tăng theo $n$ dẫn đến họ hàm mũ.


> [!thm] KQ-4. Phương pháp chứng minh tính đầy đủ
> Cần: $E_\theta g(T)=0\ \forall\theta\Rightarrow g(T)=0$ h.c.c.
> - **(A) Chuỗi lũy thừa (rời rạc):** quy về $\sum_t a_t z^t=0$ trên một khoảng mở $\Rightarrow a_t=0$. Đặt $z=e^\eta$ hoặc $z=\lambda$.
> - **(B) Biến đổi Laplace (liên tục):** quy về $\int_0^\infty g(s)w(s)e^{-\lambda s}ds=0$ với $\lambda$ trong một khoảng mở $\Rightarrow g\,w=0$ h.k.n. Với $S\sim\operatorname{Gamma}(a,\lambda)$ thì $w(s)=s^{a-1}>0$.
> - **(C) Đạo hàm theo cận:** quy về $\int_0^\theta g(t)w(t)dt=0\ \forall\theta\Rightarrow g(\theta)w(\theta)=0$ h.k.n. Dùng cho Uniform$(0,\theta)$, $w(t)=t^{n-1}$.
> - **Bảng đưa về Gamma (để dùng B):**
>
> $$
> \begin{array}{l|l|l}
> \hline
> \textbf{Mô hình} & \textbf{Biến đổi} & \textbf{Đưa về} \\
> \hline
> \text{Beta}(\theta,1) & -\ln X\sim\operatorname{Exp}(\theta) & -\sum\ln X_i\sim\operatorname{Gamma}(n,\theta) \\
> \text{Inverse Gamma}(a,b) & 1/X\sim\operatorname{Gamma}(a,b) & \sum 1/X_i\sim\operatorname{Gamma}(na,b) \\
> \begin{array}{@{}l@{}}\text{Laplace}(\mu,b), \\ \mu\text{ biết}\end{array} & \lvert X-\mu\rvert\sim\operatorname{Exp}(1/b) & \begin{array}{@{}l@{}}\sum\lvert X_i-\mu\rvert\sim \\ \operatorname{Gamma}(n,1/b)\end{array} \\
> \begin{array}{@{}l@{}}\text{Weibull}(k,s), \\ k\text{ biết}\end{array} & X^k\sim\operatorname{Exp}(s^{-k}) & \begin{array}{@{}l@{}}\sum X_i^k\sim \\ \operatorname{Gamma}(n,s^{-k})\end{array} \\
> \text{Rayleigh}(\sigma) & \begin{array}{@{}l@{}}X^2\sim \\ \operatorname{Exp}(1/(2\sigma^2))\end{array} & \begin{array}{@{}l@{}}\sum X_i^2\sim \\ \operatorname{Gamma}(n,1/(2\sigma^2))\end{array} \\
> \text{Pareto}(\theta,\alpha) & \ln(X/\theta)\sim\operatorname{Exp}(\alpha) & \begin{array}{@{}l@{}}\sum\ln(X_i/\theta)\sim \\ \operatorname{Gamma}(n,\alpha)\end{array} \\
> \text{Power}(\alpha,\beta) & \ln(\beta/X)\sim\operatorname{Exp}(\alpha) & \begin{array}{@{}l@{}}\sum\ln(\beta/X_i)\sim \\ \operatorname{Gamma}(n,\alpha)\end{array} \\
> \hline
> \end{array}
> $$
>
> - **Tính chất truyền:** $T$ đầy đủ $\Rightarrow r(T)$ đầy đủ (chiều ngược sai). Nếu $r(T)$ là thống kê phụ không hằng thì $T$ **không** đầy đủ (lấy $g=r(T)-E\,r(T)$).
> - **Bahadur (KQ-4b):** Nếu \(T\) vừa **đủ** vừa **đầy đủ**, thì \(T\) cũng là **thống kê đủ tối tiểu**. Chiều ngược sai.

> [!thm] KQ-5. Thống kê phụ và Basu
> - Mô hình $X_i=\mu+\sigma Z_i$ ($Z_i$ có phân phối không chứa $\mu,\sigma$). Nếu $M(\cdot)$, $S(\cdot)>0$ đẳng biến ($M(cX+d)=cM+d$, $S(cX+d)=cS$) thì $W=(X-M\mathbf 1)/S$ là thống kê phụ. Chứng minh: $W(X)=W(Z)$.
> - Cụ thể: $\mu$ chưa biết $\Rightarrow$ $X_i-\bar X$, $S^2$, $X_{(n)}-X_{(1)}$ phụ; $\sigma$ chưa biết ($\mu=0$) $\Rightarrow$ $X_i/S$, $X_{(1)}/X_{(n)}$ phụ.
> - **Basu:** $T$ đủ-đầy đủ, $A$ phụ $\Rightarrow T\perp A$.
> - **Dùng để:** (i) $\bar X\perp S^2$ trong Normal; (ii) $E[\varphi(X_1)\mid T]=E[\varphi(T\cdot A_1)]$ với $A_1=X_1/T$ phụ; (iii) $E[AT^r]=E[A]E[T^r]$.


> [!thm] Theorem 4. KQ-6. Rao–Blackwell, Lehmann–Scheffé, UMVUE
>
> **Rao–Blackwell:** $W$ không chệch, phương sai hữu hạn; $T$ đủ. Đặt $\phi(T)=E(W\mid T)$, khi đó
> $$
> E_\theta\phi(T)=g(\theta),\qquad
> \operatorname{Var}(\phi)=\operatorname{Var}(W)-E[\operatorname{Var}(W\mid T)]\le\operatorname{Var}(W).
> $$
> Dấu bằng $\Leftrightarrow W=\phi(T)$ h.c.c. **Chỉ có tính đủ chưa bảo đảm UMVUE.**
>
> **Lehmann–Scheffé:** $T$ **đủ–đầy đủ**, $\phi(T)$ không chệch của $g(\theta)$, phương sai hữu hạn $\Rightarrow\phi(T)$ là **UMVUE duy nhất (h.c.c.)**.
> - **REF:** Suy ra $T$ đủ–đầy đủ theo KQ-3 khi thỏa điều kiện.
> - **Non-regular:** Vẫn áp dụng nếu chứng minh $T$ đủ (KQ-1), đầy đủ (KQ-4); không yêu cầu REF hay chính quy.
>
> **Hai cách tìm $\phi(T)$:**
> 1. Giải $E_\theta\phi(T)=g(\theta)$ bằng moment, chuỗi lũy thừa hoặc tích phân theo cận. Với $U(0,\theta)$: $\phi(t)=g(t)+\frac tn g'(t)$ (khi đủ điều kiện).
> 2. Rao–Blackwell hóa $W_0$ không chệch: $\phi(T)=E(W_0\mid T)$; nếu $T$ đủ–đầy đủ thì kết luận bằng Lehmann–Scheffé.
>
> **Tiêu chuẩn hiệp phương sai (không cần đầy đủ):** Với $W$ không chệch, phương sai hữu hạn,
> $$
> W\text{ là UMVUE}\iff
> \operatorname{Cov}_\theta(W,V)=0
> $$
> với mọi $V$ không chệch của $0$, phương sai hữu hạn, và mọi $\theta$. Chỉ cần một $V$ có $\operatorname{Cov}_\theta(W,V)\ne0$ để bác bỏ UMVUE.
>
> **Đạt CRLB:** $W$ không chệch và đạt CRLB với mọi $\theta$ (đủ điều kiện chính quy) $\Rightarrow W$ là UMVUE (KQ-7), không cần thống kê đủ–đầy đủ.
>
> **Duy nhất:** Hai UMVUE của cùng $g(\theta)$ bằng nhau h.c.c., không cần giả thiết đầy đủ.
>
> **Không tồn tại ước lượng không chệch:** Với $\operatorname{Binomial}(m,p)$, $E_pW$ là đa thức bậc $\le m$ theo $p$; không thể ước lượng không chệch $1/p$.


> [!thm] KQ-7. Score, Fisher, CRLB
> **Điều kiện chính quy:** (R0) miền giá và $\Theta$ mở, không phụ thuộc $\theta$; (R1) đổi đạo hàm–tích phân với $\int f=1$; (R2) tương tự cho đạo hàm bậc hai. **Luôn kiểm tra R0 trước.**
> 1. $E_\theta U_n=0$; $I_n=\operatorname{Var}(U_n)=E[U_n^2]=-E[\partial^2_\theta\ell]$ (cần R2); iid: $I_n=nI_1$.
> 2. **Score identity:** $\dfrac d{d\theta}E_\theta T=\operatorname{Cov}_\theta(T,U_n)$ hay $\partial_\theta E_\theta T=E_\theta(TU_n)$
> 3. **CRLB:** $E_\theta W=\tau(\theta)\Rightarrow\operatorname{Var}W\ge\dfrac{[\tau'(\theta)]^2}{I_n(\theta)}$. Có chệch $b(\theta)$: $\operatorname{Var}W\ge\dfrac{[1+b']^2}{I_n}$, $\ \operatorname{MSE}\ge\dfrac{[1+b']^2}{I_n}+b^2$.
> 4. **Đạt CRLB** $\iff W-\tau(\theta)=\dfrac{\tau'(\theta)}{I_n(\theta)}U_n$ h.c.c.
> 5. **Score tuyến tính:** nếu $U_n=a(\theta)[T-m(\theta)]$ thì $E T=m$, $\operatorname{Var}T=m'/a$, $I_n=a\,m'=a^2\operatorname{Var}T$. Các hàm $\tau$ có ước lượng không chệch đạt CRLB (vô hướng) chính xác là $\tau=c_0+c_1m(\theta)$, ước lượng $c_0+c_1T$.
> 6. **Đổi tham số** $\tau=g(\theta)$: $I_n(\tau)=I_n(\theta)/[g'(\theta)]^2$.
> 7. **Fisher DPI:** $T=T(X)$ thì $I_T\le I_X$, $I_X-I_T=E[\operatorname{Var}(U_X\mid T)]$. $T$ đủ $\Rightarrow$ $I_T=I_X$. Nên tính $I_n$ qua phân phối của $T$ cho gọn.
> 8. **Nhiều tham số:** $\operatorname{Var}W\ge\nabla g^\top\mathbf I_n^{-1}\nabla g$.
> 9. Đạt CRLB (với mọi $\theta$) $\Rightarrow$ UMVUE. Chiều ngược sai.

> [!thm] KQ-8. Công cụ MLE, MOM, Gamma
> - **MLE:** (1) xác định miền khả thi; (2) giải $U=0$ trong miền; (3) kiểm tra lõm/biên; (4) tham số cận $\to$ xét min/max. Bất đẳng thức $\ln t\le t-1$ để chứng minh cực đại toàn cục. Bất biến: MLE của $g(\theta)$ là $g(\hat\theta)$ (likelihood cảm sinh $\sup_{g(\theta)=\tau}L$).
> - **MOM:** giải $m_k(\theta)=\frac1n\sum X_i^k$; vững nếu ánh xạ moment đơn ánh và ngược liên tục.
> - **Vững:** (i) MSE $\to0$ $\Rightarrow$ vững; (ii) LLN + ánh xạ liên tục; (iii) trực tiếp qua phân phối của min/max.
> - **Moment Gamma:** $S\sim\operatorname{Gamma}(a,\lambda)$: $E S^r=\lambda^{-r}\Gamma(a+r)/\Gamma(a)$ ($r>-a$). Do đó $ES^{-1}=\frac\lambda{a-1}$ ($a>1$), $ES^{-2}=\frac{\lambda^2}{(a-1)(a-2)}$ ($a>2$).
> - **Họ liên hợp của REF:** tiên nghiệm $\propto\exp\{\eta^\top\tau_0-n_0B(\eta)\}$ $\Rightarrow$ hậu nghiệm $\tau_n=\tau_0+T$, $n_n=n_0+n$.
>
> - **Thống kê thứ tự:** Với $X_1,\ldots,X_n$ iid có CDF liên tục $F_\theta$ và PDF $f_\theta$, đặt
>   $$X_{(1)}\le X_{(2)}\le\cdots\le X_{(n)}.$$
>   Với $1\le k\le n$:
>   $$P_\theta(X_{(k)}\le t)
>   =\sum_{j=k}^n\binom nj F_\theta(t)^j[1-F_\theta(t)]^{n-j}.$$
>   PDF:
>   $$f_{X_{(k)}}(t)
>   =\frac{n!}{(k-1)!(n-k)!}
>   F_\theta(t)^{k-1}[1-F_\theta(t)]^{n-k}f_\theta(t).$$
>   Đặc biệt:
>   $$F_{X_{(n)}}(t)=F_\theta(t)^n,\qquad
>   F_{X_{(1)}}(t)=1-[1-F_\theta(t)]^n.$$
>   Nếu $F_\theta$ liên tục:
>   $$F_\theta(X_{(k)})\sim\operatorname{Beta}(k,n-k+1).$$
> - **Moment:** Nếu tồn tại,
>   $$E_\theta[X_{(k)}^r]
>   =\int t^r f_{X_{(k)}}(t)\,dt.$$
>   Nếu $F_\theta$ liên tục và tăng nghiêm ngặt trên miền giá:
>   $$E_\theta[X_{(k)}^r]
>   =\frac{n!}{(k-1)!(n-k)!}
>   \int_0^1[F_\theta^{-1}(u)]^r
>   u^{k-1}(1-u)^{n-k}\,du.$$
> - **Tính vững tại biên:** Nếu $b_\theta$ là cận trên hữu hạn của phân phối và $F_\theta(b_\theta-\varepsilon)<1$ với mọi $\varepsilon>0$, thì
>   $$P_\theta(|X_{(n)}-b_\theta|>\varepsilon)
>   =F_\theta(b_\theta-\varepsilon)^n\to0.$$
>   Tương tự, nếu $a_\theta$ là cận dưới hữu hạn và $F_\theta(a_\theta+\varepsilon)>0$, thì
>   $$P_\theta(|X_{(1)}-a_\theta|>\varepsilon)
>   =[1-F_\theta(a_\theta+\varepsilon)]^n\to0.$$
> - **Phân biệt:** Công thức thống kê thứ tự chỉ xác định phân phối và moment; tính đủ dùng KQ-1, tính đủ tối tiểu dùng KQ-2, tính đầy đủ dùng KQ-3 hoặc KQ-4.


## Bảng tra nhanh — Phân phối và ước lượng

**Ký hiệu:** $S=\sum_{i=1}^nX_i$, $Q=\sum_{i=1}^nX_i^2$, $m=X_{(1)}$, $M=X_{(n)}$, $S_X^2=\frac1{n-1}\sum(X_i-\bar X)^2$. Gamma và Exponential dùng **rate**; Weibull dùng **scale** $s$.

### Phần 1: Họ hàm mũ chính quy 1 tham số (REF)

$$
\scriptsize
\begin{array}{l|l|l|l|l|l|l|l|l}
\hline
\textbf{Mô hình}
&\textbf{Họ}
&\mathbf{E}(X)
&\mathbf{V}(X)
&\mathbf{T}
&\textbf{MLE}
&\mathbf{I}_n
&\begin{array}{@{}l@{}}\textbf{UMVUE}\\\textbf{(hàm mục tiêu)}\end{array}
&\begin{array}{@{}l@{}}\textbf{Đạt}\\\textbf{CRLB}\end{array}\\
\hline
\operatorname{Bern}(p)
&\text{REF}&p&p(1-p)&S&\bar X
&\frac n{p(1-p)}&\bar X\ (p)&\text{Có}\\
\hline
\operatorname{Bin}(r,p)
&\text{REF}&rp&rp(1-p)&S&\frac S{nr}
&\frac{nr}{p(1-p)}&\frac S{nr}\ (p)&\text{Có}\\
\hline
\operatorname{Pois}(\lambda)
&\text{REF}&\lambda&\lambda&S&\bar X
&\frac n\lambda&\bar X\ (\lambda)&\text{Có}\\
\hline
\operatorname{NB}(r,p)
&\text{REF}
&\frac{r(1-p)}p&\frac{r(1-p)}{p^2}
&S&\frac{nr}{nr+S}
&\frac{nr}{p^2(1-p)}
&\begin{array}{@{}l@{}}\frac{nr-1}{nr+S-1}\\(p;\ nr>1)\end{array}
&\text{Không}\\
\hline
\operatorname{Geom}(p)
&\text{REF}
&\frac{1-p}p&\frac{1-p}{p^2}
&S&\frac n{n+S}
&\frac n{p^2(1-p)}
&\begin{array}{@{}l@{}}\frac{n-1}{n+S-1}\\(p;\ n>1)\end{array}
&\text{Không}\\
\hline
\operatorname{Exp}(\lambda)
&\text{REF}&\frac1\lambda&\frac1{\lambda^2}
&S&\frac nS&\frac n{\lambda^2}
&\begin{array}{@{}l@{}}\frac{n-1}{S}\ (\lambda)\\\frac Sn\ (1/\lambda)\end{array}
&\begin{array}{@{}l@{}}\lambda:\text{ Không}\\1/\lambda:\text{ Có}\end{array}\\
\hline
\begin{array}{@{}l@{}}\operatorname{Gamma}(a,\lambda)\\a\text{ biết}\end{array}
&\text{REF}&\frac a\lambda&\frac a{\lambda^2}
&S&\frac{na}{S}&\frac{na}{\lambda^2}
&\begin{array}{@{}l@{}}\frac{na-1}{S}\ (\lambda)\\\frac S{na}\ (1/\lambda)\end{array}
&\begin{array}{@{}l@{}}\lambda:\text{ Không}\\1/\lambda:\text{ Có}\end{array}\\
\hline
\operatorname{Beta}(\theta,1)
&\text{REF}
&\frac{\theta}{\theta+1}
&\frac{\theta}{(\theta+1)^2(\theta+2)}
&-\sum\ln X_i
&\frac nT&\frac n{\theta^2}
&\begin{array}{@{}l@{}}\frac{n-1}{T}\ (\theta)\\\frac Tn\ (1/\theta)\end{array}
&\begin{array}{@{}l@{}}\theta:\text{ Không}\\1/\theta:\text{ Có}\end{array}\\
\hline
\begin{array}{@{}l@{}}\operatorname{Weibull}(k,s)\\k\text{ biết}\end{array}
&\text{REF}
&s\Gamma(1+1/k)
&\begin{array}{@{}l@{}}s^2[\Gamma(1+2/k)\\-\Gamma(1+1/k)^2]\end{array}
&\sum X_i^k
&(T/n)^{1/k}
&\frac{nk^2}{s^2}
&T/n\ (s^k)
&\text{Có}\\
\hline
\operatorname{Rayleigh}(\sigma)
&\text{REF}
&\sigma\sqrt{\pi/2}
&\frac{4-\pi}{2}\sigma^2
&Q&\sqrt{Q/(2n)}
&\frac{4n}{\sigma^2}
&Q/(2n)\ (\sigma^2)
&\text{Có}\\
\hline
\begin{array}{@{}l@{}}N(\mu,v_0)\\v_0\text{ biết}\end{array}
&\text{REF}
&\mu&v_0&S&\bar X&n/v_0
&\bar X\ (\mu)&\text{Có}\\
\hline
\begin{array}{@{}l@{}}N(\mu_0,v)\\\mu_0\text{ biết}\end{array}
&\text{REF}
&\mu_0&v
&\sum(X_i-\mu_0)^2
&T/n&n/(2v^2)
&T/n\ (v)&\text{Có}\\
\hline
\begin{array}{@{}l@{}}\operatorname{InvGamma}(a,b)\\a\text{ biết}\end{array}
&\text{REF}
&\frac b{a-1}
&\frac{b^2}{(a-1)^2(a-2)}
&\sum1/X_i
&\frac{na}{T}&\frac{na}{b^2}
&\begin{array}{@{}l@{}}\frac{na-1}{T}\ (b)\\\frac T{na}\ (1/b)\end{array}
&\begin{array}{@{}l@{}}b:\text{ Không}\\1/b:\text{ Có}\end{array}\\
\hline
\begin{array}{@{}l@{}}\operatorname{Pareto}(\alpha,x_0)\\x_0\text{ biết}\end{array}
&\text{REF}
&\frac{\alpha x_0}{\alpha-1}
&\frac{\alpha x_0^2}{(\alpha-1)^2(\alpha-2)}
&D=\sum\ln(X_i/x_0)
&n/D&n/\alpha^2
&\frac{n-1}{D}\ (\alpha)
&\text{Không}\\
\hline
\begin{array}{@{}l@{}}\operatorname{Power}(\alpha,\beta)\\\beta\text{ biết}\end{array}
&\text{REF}
&\frac{\alpha\beta}{\alpha+1}
&\frac{\alpha\beta^2}{(\alpha+1)^2(\alpha+2)}
&D=\sum\ln(\beta/X_i)
&n/D&n/\alpha^2
&\frac{n-1}{D}\ (\alpha)
&\text{Không}\\
\hline
\end{array}
$$

### Phần 2: Họ đa tham số (REF 2) & Họ không chính quy (Non-regular)

$$
\scriptsize
\begin{array}{l|l|l|l|l|l|l|l|l}
\hline
\textbf{Mô hình}
&\textbf{Họ}
&\mathbf{E}(X)
&\mathbf{V}(X)
&\mathbf{T}
&\textbf{MLE}
&\mathbf{I}_n
&\begin{array}{@{}l@{}}\textbf{UMVUE}\\\textbf{(hàm mục tiêu)}\end{array}
&\begin{array}{@{}l@{}}\textbf{Đạt}\\\textbf{CRLB}\end{array}\\
\hline
N(\mu,v)
&\text{REF 2}
&\mu&v&(S,Q)
&\begin{array}{@{}l@{}}\hat\mu=\bar X\\\hat v=\frac{n-1}{n}S_X^2\end{array}
&\begin{array}{@{}l@{}}\operatorname{diag}(n/v,\\n/(2v^2))\end{array}
&\begin{array}{@{}l@{}}\bar X\ (\mu)\\S_X^2\ (v)\end{array}
&\begin{array}{@{}l@{}}\mu:\text{ Có}\\v:\text{ Không}\end{array}\\
\hline
\operatorname{Beta}(a,b)
&\text{REF 2}
&\frac a{a+b}
&\frac{ab}{(a+b)^2(a+b+1)}
&\begin{array}{@{}l@{}}\sum\ln X_i\\\sum\ln(1-X_i)\end{array}
&\begin{array}{@{}l@{}}\text{Giải hệ}\\\text{digamma}\end{array}
&\text{Ma trận}
&\text{Theo }g(a,b)
&\text{Theo }g\\
\hline
\begin{array}{@{}l@{}}\operatorname{Gamma}(a,\lambda)\\a,\lambda\text{ chưa biết}\end{array}
&\text{REF 2}
&\frac a\lambda&\frac a{\lambda^2}
&\begin{array}{@{}l@{}}S\\\sum\ln X_i\end{array}
&\begin{array}{@{}l@{}}\hat\lambda=\hat a/\bar X\\\hat a:\text{ digamma}\end{array}
&\text{Ma trận}
&\text{Theo }g(a,\lambda)
&\text{Theo }g\\
\hline
\operatorname{IG}(\mu,\lambda)
&\text{REF 2}
&\mu&\mu^3/\lambda
&\begin{array}{@{}l@{}}S\\\sum1/X_i\end{array}
&\begin{array}{@{}l@{}}\hat\mu=\bar X\\\hat\lambda=\frac n{\sum(1/X_i-1/\bar X)}\end{array}
&\begin{array}{@{}l@{}}\operatorname{diag}(n\lambda/\mu^3,\\n/(2\lambda^2))\end{array}
&\bar X\ (\mu)
&\text{Có cho }\mu\\
\hline
\operatorname{Laplace}(\mu,b)
&\begin{array}{@{}l@{}}\text{Không trơn}\\\text{theo }\mu\end{array}
&\mu&2b^2
&\begin{array}{@{}l@{}}\text{Thống kê}\\\text{thứ tự}\end{array}
&\begin{array}{@{}l@{}}\hat\mu=\operatorname{median}\\\hat b=\frac1n\sum|X_i-\hat\mu|\end{array}
&\begin{array}{@{}l@{}}\text{Cần xét}\\\text{chính quy}\end{array}
&\text{Theo mục tiêu}
&\text{Xét riêng}\\
\hline
U(0,\theta)
&\text{Non-regular}
&\theta/2&\theta^2/12&M&M&\text{—}
&\frac{n+1}{n}M\ (\theta)
&\text{Không áp dụng}\\
\hline
U(\theta,\theta+c)
&\text{Non-regular}
&\theta+c/2&c^2/12&(m,M)
&\begin{array}{@{}l@{}}\text{Không duy nhất}\\\theta\in[M-c,m]\end{array}
&\text{—}
&\begin{array}{@{}l@{}}\frac{m+M-c}{2}\\\text{không chệch}\end{array}
&\text{Không áp dụng}\\
\hline
U(a,b)
&\text{Non-regular}
&(a+b)/2&(b-a)^2/12&(m,M)
&(m,M)&\text{—}
&\begin{array}{@{}l@{}}\text{Không suy ra}\\\text{từ LS}\end{array}
&\text{Không áp dụng}\\
\hline
\begin{array}{@{}l@{}}\operatorname{Pareto}(\alpha,x_0)\\\alpha\text{ biết}\end{array}
&\text{Non-regular}
&\frac{\alpha x_0}{\alpha-1}
&\frac{\alpha x_0^2}{(\alpha-1)^2(\alpha-2)}
&m&m&\text{—}
&\frac{n\alpha-1}{n\alpha}m\ (x_0)
&\text{Không áp dụng}\\
\hline
\begin{array}{@{}l@{}}\operatorname{Power}(\alpha,\beta)\\\alpha\text{ biết}\end{array}
&\text{Non-regular}
&\frac{\alpha\beta}{\alpha+1}
&\frac{\alpha\beta^2}{(\alpha+1)^2(\alpha+2)}
&M&M&\text{—}
&\frac{n\alpha+1}{n\alpha}M\ (\beta)
&\text{Không áp dụng}\\
\hline
\begin{array}{@{}l@{}}\theta+\operatorname{Exp}(\lambda)\\\lambda\text{ biết}\end{array}
&\text{Non-regular}
&\theta+1/\lambda&1/\lambda^2&m&m&\text{—}
&m-\frac1{n\lambda}\ (\theta)
&\text{Không áp dụng}\\
\hline
\end{array}
$$

**Điều kiện:** Các công thức nghịch đảo Gamma yêu cầu shape tổng $>1$ để kỳ vọng tồn tại và $>2$ để phương sai hữu hạn. Với Pareto, $E(X)$ yêu cầu $\alpha>1$, $V(X)$ yêu cầu $\alpha>2$; với InvGamma tương ứng $a>1$, $a>2$. Các mô hình có tham số biên dùng MLE theo quy ước lấy biên/supremum nếu support mở.

**Lưu ý:** REF 2 là họ hàm mũ hai tham số. Với các dòng nhiều tham số, Fisher dạng ma trận và UMVUE phụ thuộc hàm mục tiêu; không có một công thức vô hướng chung. Các ô ghi “không chệch” không mặc nhiên khẳng định UMVUE.

**Nhận diện từ kernel:** $x^{a-1}e^{-\lambda x}\to$ Gamma; $\theta x^{\theta-1}\ (0<x<1)\to$ Beta$(\theta,1)$ ($-\ln X\sim$ Exp); $x^{-a-1}e^{-b/x}\to$ InvGamma ($1/X\sim$ Gamma); $x^{-\alpha-1},x\ge\theta\to$ Pareto; $e^{-|x-\mu|/b}\to$ Laplace; $x^{k-1}e^{-(x/s)^k}\to$ Weibull; $1/\theta$ trên $(0,\theta)\to$ Uniform.



# PHƯƠNG PHÁP GIẢI — CHƯƠNG ƯỚC LƯỢNG ĐIỂM

## 1. Nhận dạng mô hình và thống kê

Xác định $\theta\in\Theta$, support $\mathcal X_\theta$, hàm mục tiêu $g(\theta)$ và likelihood $L(\theta;\mathbf x)$.

### 1.1. Họ REF — KQ-3

Viết

$$
f(x\mid\theta)=h(x)\exp\{\boldsymbol\eta(\theta)^\top\mathbf t(x)-B(\boldsymbol\eta)\}.
$$

Đặt $\mathbf T=\sum_i\mathbf t(X_i)$:

$$
L(\theta;\mathbf x)
=\left[\prod_i h(x_i)\right]
e^{\boldsymbol\eta^\top\mathbf T-nB(\boldsymbol\eta)}.
$$

- **Đủ (KQ-1):** Theo định lý tách Fisher–Neyman
- **Đầy đủ (KQ-3):** Nếu $\mathcal N=\boldsymbol\eta(\Theta)$ chứa tập mở trong $\mathbb R^k$, tính duy nhất của biến đổi Laplace cho $E_\theta q(\mathbf T)=0\ \forall\theta\Rightarrow q(\mathbf T)=0$ h.c.c.
- **Đủ tối tiểu (KQ-2):** Kiểm tra tỷ số likelihood; trong REF đầy hạng, $\mathbf T$ đủ tối tiểu.

**Moment:**

$$
\begin{aligned}
E[\mathbf t(X)]&=\nabla B,&
\operatorname{Cov}[\mathbf t(X)]&=\nabla^2B,\\
E\mathbf T&=n\nabla B,&
\operatorname{Cov}(\mathbf T)&=n\nabla^2B.
\end{aligned}
$$

*Derive:* Lấy đạo hàm theo $\boldsymbol\eta$ của $\int f(x\mid\boldsymbol\eta)\,dx=1$.

**Lưu ý:** REF cong hoặc $\mathcal N^\circ=\varnothing$ không tự động đầy đủ; kiểm tra riêng bằng KQ-4.

### 1.2. Họ phụ thuộc support — KQ-1, KQ-4, KQ-8

Giữ hàm chỉ thị trong likelihood; xác định miền khả thi bằng $m=X_{(1)}$, $M=X_{(n)}$.

$$
\begin{array}{c|c}
\text{Support}&\text{Thống kê ứng viên}\\ \hline
(0,\theta)&M\\
(\theta,\infty)&m\\
(\theta,\theta+c),\ (a,b)&(m,M)
\end{array}
$$

- **Đủ (KQ-1):** Tách $L(\theta;\mathbf x)=g_\theta(T(\mathbf x))h(\mathbf x)$.
- **Đủ tối tiểu (KQ-2):** Xét tỷ số likelihood độc lập $\theta$ khi và chỉ khi $T(\mathbf x)=T(\mathbf y)$, dưới điều kiện áp dụng của định lý.
- **Đầy đủ (KQ-4):** Tìm phân phối của $T$; chứng minh $E_\theta q(T)=0\ \forall\theta\Rightarrow q(T)=0$ h.c.c. Có thể dùng tích phân theo cận và đạo hàm.

**Thống kê thứ tự (KQ-8):**

$$
\begin{aligned}
F_M(t)&=F(t)^n,&f_M(t)&=nF(t)^{n-1}f(t),\\
F_m(t)&=1-[1-F(t)]^n,&
f_m(t)&=n[1-F(t)]^{n-1}f(t).
\end{aligned}
$$

**Lưu ý:** Thống kê đủ từ min/max không tự động đầy đủ.

### 1.3. Ngoài REF, support cố định

Dùng KQ-1 tìm thống kê đủ, KQ-2 kiểm tra đủ tối tiểu, KQ-4 xét đầy đủ. Không áp dụng trực tiếp moment $B',B''$ của REF; kiểm tra chính quy riêng nếu dùng CRLB.

---

## 2. MLE, MOM và tính vững

### 2.1. MLE

**REF một tham số — KQ-3:**

$$
\ell(\eta)=\eta T-nB(\eta)+C(\mathbf x),
\qquad U_n(\eta)=T-nB'(\eta).
$$

Giải

$$
B'(\hat\eta)=T/n,\qquad
\hat\theta=\eta^{-1}(\hat\eta).
$$

Vì $\ell''(\eta)=-nB''(\eta)\le0$, nghiệm nội tại là cực đại; duy nhất khi $B''>0$ trên miền tự nhiên dạng khoảng. Nếu không có nghiệm nội tại, xét biên và supremum.

**REF nhiều tham số:** Giải $\nabla B(\hat{\boldsymbol\eta})=\mathbf T/n$; kiểm tra Hessian và ràng buộc tham số.

**Ngoài REF:** Giải $\nabla_\theta\ell=0$ tại các điểm khả vi; kiểm tra cực đại toàn cục và biên.

**Support phụ thuộc tham số:** Xác định $\Theta(\mathbf x)=\{\theta:L(\theta;\mathbf x)>0\}$ trước khi tối ưu; xét tính đơn điệu, min/max và supremum.

### 2.2. MOM

Giải hệ phương trình moment:

$$
E_\theta(X^r)=\frac1n\sum_{i=1}^nX_i^r.
$$

Với nhiều tham số, cần đủ phương trình độc lập; kiểm tra nghiệm thuộc $\Theta$.

Trong REF, có thể dùng $E_\theta[t(X)]=B'(\eta)$ khi chọn $t(X)$ làm hàm moment.

### 2.3. Tính vững

$$
\begin{array}{c|l}
\text{Dạng}&\text{Công cụ}\\ \hline
\text{Hàm của moment mẫu}&\text{LLN + ánh xạ liên tục}\\
\text{MLE REF}&T/n\xrightarrow{P}B'(\eta),\ \text{lấy hàm ngược}\\
\text{Biết bias, variance}&\operatorname{Bias}(W_n)\to0,\ \operatorname{Var}(W_n)\to0\\
\text{Min/max}&\text{CDF thống kê thứ tự (KQ-8)}
\end{array}
$$

---

## 3. Không chệch và UMVUE — KQ-6

### 3.1. Kiểm tra không chệch

Tính $E_\theta W$ bằng moment REF, phân phối của $T$ hoặc KQ-8.

- Nếu $E_\theta W=g(\theta)$: $W$ không chệch.
- Nếu $E_\theta W=a_ng(\theta)+b_n$, với $a_n\ne0$ và $a_n,b_n$ không phụ thuộc $\theta$, chọn $W^*=(W-b_n)/a_n$.
- Nếu không hiệu chỉnh tuyến tính được, tìm $\phi(T)$ thỏa $E_\theta\phi(T)=g(\theta)$.

### 3.2. Lehmann–Scheffé

Nếu $T$ **đủ–đầy đủ** và $\phi(T)$ không chệch của $g(\theta)$, có phương sai hữu hạn, thì $\phi(T)$ là **UMVUE duy nhất h.c.c.**

**Tìm $\phi(T)$:**

1. Tra bảng UMVUE đúng hàm mục tiêu.
2. Giải $E_\theta\phi(T)=g(\theta)$ bằng moment hoặc tích phân.
3. Rao–Blackwell hóa $W_0$ không chệch nếu cần:
   $$
   \phi(T)=E_\theta(W_0\mid T).
   $$

**Derive Rao–Blackwell:**

$$
\begin{aligned}
E_\theta\phi(T)&=g(\theta),\\
\operatorname{Var}(W_0)
&=\operatorname{Var}(\phi(T))
+E[\operatorname{Var}(W_0\mid T)].
\end{aligned}
$$

Vậy $\operatorname{Var}(\phi)\le\operatorname{Var}(W_0)$. Tính đầy đủ bảo đảm các hàm không chệch theo $T$ của cùng $g$ trùng nhau h.c.c.; kết hợp Rao–Blackwell suy ra UMVUE.

### 3.3. Hai hướng khác

**Đạt CRLB:** Nếu $W$ không chệch và đạt CRLB với mọi $\theta$ trong mô hình chính quy, thì $W$ là UMVUE; không cần thống kê đủ–đầy đủ.

**Tiêu chuẩn hiệp phương sai:** Với $W$ không chệch, phương sai hữu hạn,

$$
W\text{ là UMVUE}
\iff
\operatorname{Cov}_\theta(W,V)=0
$$

với mọi $V$ không chệch của $0$, phương sai hữu hạn và mọi $\theta$.

*Derive:* Vì $W+cV$ không chệch,

$$
\operatorname{Var}(W+cV)
=\operatorname{Var}(W)+2c\operatorname{Cov}(W,V)+c^2\operatorname{Var}(V).
$$

Để $c=0$ tối ưu với mọi $V$, cần và đủ hiệp phương sai bằng $0$.

**Lưu ý:** Chỉ có tính đủ chưa bảo đảm UMVUE; không đạt CRLB vẫn có thể là UMVUE. UMVUE không có tính bất biến phi tuyến như MLE.

---

## 4. CRLB và lớp hàm đạt CRLB — KQ-7

### 4.1. Điều kiện chính quy và Fisher

Kiểm tra điều kiện đổi đạo hàm–tích phân; đặt $U_n(\theta)=\partial_\theta\ell(\theta)$, yêu cầu $E_\theta U_n=0$.

**Đồng nhất thức score:** Với $H(\mathbf X)$ không phụ thuộc $\theta$ và thỏa điều kiện khả tích,

$$
\frac{d}{d\theta}E_\theta H
=E_\theta(HU_n)
=\operatorname{Cov}_\theta(H,U_n).
$$

*Derive:* Đổi đạo hàm vào tích phân, dùng $\partial_\theta f_n=f_nU_n$.

**Fisher tổng quát:**

$$
I_n(\theta)=E_\theta(U_n^2)
=-E_\theta(\ell'')
$$

(đẳng thức cuối cần chính quy bậc hai). Với mẫu iid chính quy, $I_n=nI_1$.

**REF một tham số:** Với $\eta=\eta(\theta)$, $T=\sum_i t(X_i)$,

$$
\begin{aligned}
U_n(\theta)&=\eta'(\theta)[T-nB'(\eta)],\\
I_n(\theta)&=n[\eta'(\theta)]^2B''(\eta).
\end{aligned}
$$

**REF nhiều tham số:** Với $J=\partial\boldsymbol\eta/\partial\boldsymbol\theta$,

$$
\begin{aligned}
\mathbf U_n&=J^\top[\mathbf T-n\nabla B(\boldsymbol\eta)],\\
\mathbf I_n&=nJ^\top\nabla^2B(\boldsymbol\eta)J.
\end{aligned}
$$

**Ngoài REF:** Tính score trực tiếp; không yêu cầu thống kê đủ hay đầy đủ.

### 4.2. Kiểm tra đạt CRLB

Với $E_\theta W=g(\theta)$:

$$
\operatorname{Var}_\theta(W)
\ge\frac{[g'(\theta)]^2}{I_n(\theta)}.
$$

*Derive:* $g'(\theta)=\operatorname{Cov}(W,U_n)$; áp dụng Cauchy–Schwarz và $\operatorname{Var}(U_n)=I_n$.

**Dấu bằng tương đương:**

$$
W-g(\theta)
=\frac{g'(\theta)}{I_n(\theta)}U_n(\theta)
\quad\text{h.c.c.}
$$

Kiểm tra bằng so sánh phương sai hoặc thay trực tiếp score.

Nếu $W$ có bias $b(\theta)=E_\theta W-g(\theta)$, thay tử số bằng $[g'(\theta)+b'(\theta)]^2$; không dùng cận không chệch cho ước lượng có chệch.

### 4.3. Tìm tất cả hàm đạt CRLB đồng thời

Giả sử mô hình chính quy một tham số, $I_n>0$, score có dạng

$$
U_n(\theta)=a(\theta)[T-m(\theta)],
\qquad m(\theta)=E_\theta T,
$$

với $a(\theta)\ne0$, $T$ không phụ thuộc $\theta$, không suy biến.

**Bước 1. Derive moment và Fisher:**

$$
\begin{aligned}
m'(\theta)
&=E_\theta(TU_n)
=a(\theta)\operatorname{Var}_\theta(T),\\
I_n(\theta)
&=a(\theta)^2\operatorname{Var}_\theta(T)
=a(\theta)m'(\theta).
\end{aligned}
$$

**Bước 2. Điều kiện dấu bằng:**

$$
\begin{aligned}
W-g(\theta)
&=\frac{g'(\theta)}{I_n(\theta)}U_n(\theta)\\
&=\frac{g'(\theta)}{m'(\theta)}[T-m(\theta)].
\end{aligned}
$$

Suy ra

$$
W=\frac{g'}{m'}T+
\left(g-\frac{g'}{m'}m\right).
$$

**Bước 3. Xác định lớp hàm:**

Nếu $\Theta$ liên thông và các phân phối tương đương nhau, vì $W,T$ không phụ thuộc $\theta$ và $T$ không suy biến, các hệ số phải là hằng số:

$$
\frac{g'(\theta)}{m'(\theta)}=c_1
\Rightarrow
g(\theta)=c_0+c_1m(\theta).
$$

**Bước 4. Chiều đủ:** Chọn $W=c_0+c_1T$. Khi đó

$$
EW=g(\theta),\qquad
\operatorname{Var}(W)
=c_1^2\frac{m'}a
=\frac{[g'(\theta)]^2}{I_n(\theta)}.
$$

**Kết luận:**

$$
\boxed{
g(\theta)=c_0+c_1m(\theta),
\qquad W=c_0+c_1T.
}
$$

Với REF một tham số: $m(\theta)=nB'(\eta(\theta))$.

### 4.4. Chứng minh không tồn tại ước lượng đạt CRLB đồng thời

- **Theo lớp hàm:** Nếu score có dạng mục 4.3 nhưng $g\notin\operatorname{span}\{1,m\}$, không tồn tại ước lượng không chệch đạt CRLB đồng thời.
- **Tổng quát:** Giả sử tồn tại $W$, thay vào
  $$
  W=g(\theta)+\frac{g'(\theta)}{I_n(\theta)}U_n(\theta)
  $$
  rồi chỉ ra vế phải không thể là cùng một thống kê độc lập $\theta$.

**Nhiều tham số:** Nếu $\mathbf I_n$ khả nghịch,

$$
\operatorname{Var}(W)\ge
\nabla g^\top\mathbf I_n^{-1}\nabla g,
$$

với dấu bằng khi

$$
W-g(\boldsymbol\theta)
=\nabla g^\top\mathbf I_n^{-1}\mathbf U_n
\quad\text{h.c.c.}
$$

---

## 5. So sánh và tối ưu ước lượng

1. Xác định các ước lượng cùng hàm mục tiêu $g(\theta)$.
2. **Đều không chệch:** So sánh phương sai.
3. **Có chệch:** So sánh
   $$
   \operatorname{MSE}(W)
   =\operatorname{Var}(W)+\operatorname{Bias}(W)^2.
   $$
4. **Tối ưu tuyến tính:** Lập ràng buộc không chệch; cực tiểu phương sai bằng Cauchy–Schwarz, Lagrange hoặc hoàn thành bình phương.
5. **Kết luận:** Nêu rõ lớp ước lượng và tiêu chuẩn tối ưu; tối ưu tuyến tính không đồng nghĩa UMVUE.


---

# MODULE 1: HỒ SƠ HỌ HÀM MŨ CHÍNH QUY (REGULAR EXPONENTIAL FAMILY)

> [!obs] Cấu trúc tổng quát & Cơ chế suy diễn
> Một họ phân phối thuộc **Họ hàm mũ chính quy (REF)** nếu hàm mật độ (hoặc hàm khối xác suất) của một quan sát viết được dưới dạng:
> $$f(x \mid \theta) = h(x) \exp\left\{ \sum_{j=1}^k \eta_j(\theta) t_j(x) - B(\eta(\theta)) \right\}, \quad x \in \mathcal{X}$$
> trong đó miền giá $\mathcal{X}$ không phụ thuộc vào $\theta$, và không gian tham số tự nhiên $\mathcal{N} = \{\eta(\theta) : \theta \in \Theta\} \subset \mathbb{R}^k$ chứa ít nhất một tập mở $k$-chiều ($\mathcal{N}^\circ \ne \emptyset$), đồng thời hệ $\{1, \eta_1, \dots, \eta_k\}$ độc lập affine.
>
> **Cơ chế kết luận tự động cho mẫu i.i.d. $X_1, \dots, X_n$:**
> 1. **Mật độ đồng thời:** $f_n(\mathbf{x} \mid \theta) = \left(\prod_{i=1}^n h(x_i)\right) \exp\left\{ \sum_{j=1}^k \eta_j(\theta) T_j(\mathbf{x}) - nB(\eta) \right\}$ với $T_j(\mathbf{X}) = \sum_{i=1}^n t_j(X_i)$.
> 2. **Tính đủ:** Thỏa mãn trực tiếp định lý tách Fisher–Neyman (KQ-1) với $g_\theta(T(\mathbf{x})) = \exp\{\eta^\top T(\mathbf{x}) - nB(\eta)\}$ và $H(\mathbf{x}) = \prod_{i=1}^n h(x_i)$.
> 3. **Tính đầy đủ:** Vì $\mathcal{N}^\circ \ne \emptyset$, $T(\mathbf{X}) = (T_1(\mathbf{X}), \dots, T_k(\mathbf{X}))$ là thống kê **đầy đủ** (KQ-3).
> 4. **Tính đủ tối tiểu:** Theo KQ-3 (độc lập affine của $\{1,\eta_1,\dots,\eta_k\}$), $T(\mathbf{X})$ là thống kê **đủ tối tiểu**. (Hệ đủ + đầy đủ cũng cho kết luận này qua KQ-4b.)
> 5. **Moment qua hàm log-chuẩn hóa $B(\eta)$:** $\mathbb{E}_\eta[t(X)] = \nabla B(\eta)$ và $\operatorname{Cov}_\eta(t(X)) = \nabla^2 B(\eta)$.
> 6. **Đạt CRLB:** Với mô hình 1 tham số $\eta$, hàm điểm $U_n(\eta) = T(\mathbf{X}) - nB'(\eta) = n[\bar{T} - B'(\eta)]$ có dạng tuyến tính theo $\bar{T} - m(\eta)$ với $a(\eta) = n$, nên $\bar{T}$ luôn là UMVUE và **đạt CRLB** cho $m(\eta) = B'(\eta)$ (KQ-7 mục 5).

---

## 1.1. NHÓM PHÂN PHỐI RỜI RẠC

### 1.1.1. Phân phối $\operatorname{Bernoulli}(p)$, $p \in (0, 1)$

**1. Đặc trưng cơ bản & Moment**
* **PMF:** $P(X = x \mid p) = p^x (1 - p)^{1 - x} \mathbf{1}_{\{0, 1\}}(x)$.
* **Moment:** $\mathbb{E}[X] = 0(1-p) + 1(p) = p$; $\mathbb{E}[X^2] = p \implies \operatorname{Var}(X) = p - p^2 = p(1 - p)$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$P(X = x \mid p) = \exp\big\{ x \ln p + (1 - x)\ln(1 - p) \big\} \mathbf{1}_{\{0, 1\}}(x) = \mathbf{1}_{\{0, 1\}}(x) \exp\left\{ x \ln\left(\frac{p}{1 - p}\right) + \ln(1 - p) \right\}$$
* **Tham số hóa:** $t(x) = x$, $\eta(p) = \ln\frac{p}{1 - p}$, $B(\eta) = -\ln(1 - p) = \ln(1 + e^\eta)$, $h(x) = \mathbf{1}_{\{0, 1\}}(x)$.
* **Kiểm tra điều kiện REF:** Khi $p \in (0, 1)$, ánh xạ $\eta(p) = \ln\frac{p}{1-p}$ song ánh lên $\mathcal{N} = \mathbb{R}$ (chứa tập mở).
* **Kết luận thống kê:** $T(\mathbf{X}) = S = \sum_{i=1}^n X_i$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3). Phân phối mẫu: $S \sim \operatorname{Binomial}(n, p)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(p) = S \ln p + (n - S)\ln(1 - p)$.
* **Score:**
  $$U_n(p) = \frac{\partial \ell(p)}{\partial p} = \frac{S}{p} - \frac{n - S}{1 - p} = \frac{S(1 - p) - p(n - S)}{p(1 - p)} = \frac{S - np}{p(1 - p)} = \frac{n}{p(1 - p)}(\bar{X} - p)$$
* **Fisher Information:**
  $$\frac{\partial^2 \ell(p)}{\partial p^2} = -\frac{S}{p^2} - \frac{n - S}{(1 - p)^2} \implies I_n(p) = -\mathbb{E}_p\left[\frac{\partial^2 \ell(p)}{\partial p^2}\right] = \frac{np}{p^2} + \frac{n - np}{(1 - p)^2} = \frac{n}{p} + \frac{n}{1 - p} = \frac{n}{p(1 - p)}$$

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** Giải $U_n(p) = 0 \iff S - np = 0 \iff \hat{p}_{\text{MLE}} = \frac{S}{n} = \bar{X}$. Vì $\ell''(p) < 0$ với mọi $p \in (0, 1)$, $\bar{X}$ là cực đại toàn cục duy nhất.
* **MOM:** $\mathbb{E}[X] = \bar{X} \implies \hat{p}_{\text{MOM}} = \bar{X}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(p) = p$:**
  * Tính không chệch: $\mathbb{E}_p[\bar{X}] = \frac{1}{n}\mathbb{E}_p[S] = \frac{np}{n} = p$.
  * Vì $\bar{X} = S/n$ là hàm của thống kê đủ–đầy đủ $S$, theo KQ-6, $\bar{X}$ là UMVUE duy nhất của $p$.
  * Kiểm tra CRLB: $U_n(p) = a(p)[\bar{X} - p]$ với $a(p) = \frac{n}{p(1-p)}$. Theo KQ-7 mục 5, $\bar{X}$ **đạt CRLB**: $\operatorname{Var}_p(\bar{X}) = \frac{p(1-p)}{n} = \frac{1}{I_n(p)}$.
* **Ước lượng $g_2(p) = p(1 - p)$ (với $n \ge 2$):**
  * Khai triển kỳ vọng của $S^2$: $\mathbb{E}_p[S^2] = \operatorname{Var}_p(S) + (\mathbb{E}_p[S])^2 = np(1 - p) + n^2 p^2$.
  * Tìm tổ hợp tuyến tính của $S$ và $S^2$:
    $$\mathbb{E}_p[nS - S^2] = n(np) - \big[np(1 - p) + n^2 p^2\big] = n^2 p - np + np^2 - n^2 p^2 = n(n - 1)p(1 - p)$$
  * Chia hai vế cho $n(n-1)$: $\mathbb{E}_p\left[\frac{S(n - S)}{n(n - 1)}\right] = p(1 - p)$.
  * Vì $W = \frac{S(n - S)}{n(n - 1)} = \frac{n}{n-1}\bar{X}(1 - \bar{X})$ là hàm của thống kê đủ–đầy đủ $S$ và không chệch, theo KQ-6, $W$ là UMVUE duy nhất của $p(1 - p)$.
  * Kiểm tra CRLB: $g_2'(p) = 1 - 2p \implies \operatorname{CRLB} = \frac{(1 - 2p)^2}{n / [p(1-p)]} = \frac{p(1 - p)(1 - 2p)^2}{n}$. Điều kiện đạt CRLB đòi hỏi $W - p(1-p) = c(p)(S - np)$ (bậc nhất theo $S$), trong khi $W$ là đa thức bậc hai theo $S$. Do đó $W$ **không đạt CRLB** với mọi $p\in(0,1)$ (tại $p=1/2$ CRLB $=0$ nhưng $\operatorname{Var}(W)>0$).
* **Biên / không tồn tại:** nếu $S=0$ hoặc $S=n$ (Bernoulli/Binomial), supremum của likelihood nằm ở biên ($\hat p\in\{0,1\}$) **không thuộc $\Theta$**: MLE không tồn tại trong $\Theta$ mở. Tổng quát (KQ-3, mục 5): cần $T/n\in\operatorname{int}\{\nabla B\}$.

---

### 1.1.2. Phân phối $\operatorname{Poisson}(\lambda)$, $\lambda \in (0, \infty)$

**1. Đặc trưng cơ bản & Moment**
* **PMF:** $P(X = x \mid \lambda) = \frac{e^{-\lambda}\lambda^x}{x!} \mathbf{1}_{\mathbb{N}}(x)$.
* **Moment:** $\mathbb{E}[X] = \sum_{x=1}^\infty x \frac{e^{-\lambda}\lambda^x}{x!} = \lambda e^{-\lambda} \sum_{x=1}^\infty \frac{\lambda^{x-1}}{(x-1)!} = \lambda$. Tương tự $\mathbb{E}[X(X-1)] = \lambda^2 \implies \operatorname{Var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$P(X = x \mid \lambda) = \frac{1}{x!} \mathbf{1}_{\mathbb{N}}(x) \exp\{ x \ln\lambda - \lambda \}$$
* **Tham số hóa:** $t(x) = x$, $\eta(\lambda) = \ln\lambda$, $B(\eta) = \lambda = e^\eta$, $h(x) = \frac{1}{x!}\mathbf{1}_{\mathbb{N}}(x)$.
* **Kiểm tra điều kiện REF:** Với $\lambda \in (0, \infty)$, $\eta(\lambda) = \ln\lambda$ nhận giá trị trên toàn bộ $\mathcal{N} = \mathbb{R}$ (tập mở).
* **Kết luận thống kê:** $T(\mathbf{X}) = S = \sum_{i=1}^n X_i$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3). Phân phối mẫu: $S \sim \operatorname{Poisson}(n\lambda)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(\lambda) = S\ln\lambda - n\lambda - \sum_{i=1}^n \ln(X_i!)$.
* **Score:**
  $$U_n(\lambda) = \frac{\partial \ell(\lambda)}{\partial \lambda} = \frac{S}{\lambda} - n = \frac{n}{\lambda}(\bar{X} - \lambda)$$
* **Fisher Information:**
  $$\frac{\partial^2 \ell(\lambda)}{\partial \lambda^2} = -\frac{S}{\lambda^2} \implies I_n(\lambda) = -\mathbb{E}_\lambda\left[-\frac{S}{\lambda^2}\right] = \frac{n\lambda}{\lambda^2} = \frac{n}{\lambda}$$

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** $U_n(\lambda) = 0 \iff \frac{S}{\lambda} - n = 0 \iff \hat{\lambda}_{\text{MLE}} = \frac{S}{n} = \bar{X}$. Vì $\ell''(\lambda) = -S/\lambda^2 \le 0$ (và $<0$ khi $S>0$), $\bar{X}$ cực đại hóa hàm hợp lý.
* **MOM:** $\mathbb{E}[X] = \bar{X} \implies \hat{\lambda}_{\text{MOM}} = \bar{X}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(\lambda) = \lambda$:**
  * $\mathbb{E}_\lambda[\bar{X}] = \lambda$, $\bar{X}$ là hàm của thống kê đủ–đầy đủ $S \implies \bar{X}$ là UMVUE (KQ-6).
  * Kiểm tra CRLB: $U_n(\lambda) = \frac{n}{\lambda}(\bar{X} - \lambda)$, nên $\bar{X}$ **đạt CRLB**: $\operatorname{Var}_\lambda(\bar{X}) = \frac{\lambda}{n} = \frac{1}{I_n(\lambda)}$.
* **Ước lượng $g_2(\lambda) = e^{-\lambda} = P_\lambda(X_1 = 0)$:**
  * **Bước 1 (Ước lượng thô):** Đặt $W = \mathbf{1}_{\{X_1 = 0\}}$. Ta có $\mathbb{E}_\lambda[W] = P_\lambda(X_1 = 0) = e^{-\lambda}$.
  * **Bước 2 (Rao–Blackwell hóa theo $S$):** Tính $\phi(s) = \mathbb{E}[W \mid S = s] = P(X_1 = 0 \mid S = s)$. Vì $X_1 \sim \operatorname{Pois}(\lambda)$ độc lập với $S_{-1} = \sum_{i=2}^n X_i \sim \operatorname{Pois}((n-1)\lambda)$:
    $$\phi(s) = \frac{P_\lambda(X_1 = 0) \cdot P_\lambda(S_{-1} = s)}{P_\lambda(S = s)} = \frac{e^{-\lambda} \cdot e^{-(n-1)\lambda} \frac{[(n-1)\lambda]^s}{s!}}{e^{-n\lambda} \frac{(n\lambda)^s}{s!}} = \left(\frac{n-1}{n}\right)^s = \left(1 - \frac{1}{n}\right)^s$$
  * **Kết luận UMVUE:** Vì $S$ đủ–đầy đủ và $\phi(S) = \left(1 - \frac{1}{n}\right)^S$ không chệch cho $e^{-\lambda}$, theo KQ-6, $\phi(S)$ là UMVUE duy nhất của $e^{-\lambda}$.
  * **Kiểm tra CRLB:** $\phi(S)$ là hàm mũ của $S$, không tuyến tính theo $S$ (trong khi $U_n(\lambda)$ tuyến tính theo $S$), do đó $\phi(S)$ **không đạt CRLB**. *(Kiểm chứng phương sai: $\mathbb{E}[\phi(S)^2] = \mathbb{E}\left[\left(1 - \frac{1}{n}\right)^{2S}\right] = M_S\left(2\ln\left(1 - \frac{1}{n}\right)\right) = \exp\left\{n\lambda\left[\left(1 - \frac{1}{n}\right)^2 - 1\right]\right\} = e^{-2\lambda + \lambda/n} \implies \operatorname{Var}(\phi(S)) = e^{-2\lambda}(e^{\lambda/n} - 1) > \frac{\lambda e^{-2\lambda}}{n} = \operatorname{CRLB}$ với mọi $\lambda > 0$).*
* **Biên / không tồn tại:** nếu $S=0$, supremum nằm tại $\hat\lambda=0\notin(0,\infty)$: MLE không tồn tại trong $\Theta$ mở.

---

### 1.1.3. Phân phối $\operatorname{NegativeBinomial}(r, p)$ — $r > 0$ biết, $p \in (0, 1)$ chưa biết

*(Quy ước: $X$ là số phép thử thất bại trước khi đạt $r$ thành công).*

**1. Đặc trưng cơ bản & Moment**
* **PMF:** $P(X = x \mid p) = \binom{r + x - 1}{x} p^r (1 - p)^x \mathbf{1}_{\mathbb{N}}(x)$.
* **Moment:** $\mathbb{E}[X] = \frac{r(1 - p)}{p}$, $\operatorname{Var}(X) = \frac{r(1 - p)}{p^2}$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$P(X = x \mid p) = \binom{r + x - 1}{x} \mathbf{1}_{\mathbb{N}}(x) \exp\big\{ x \ln(1 - p) + r \ln p \big\}$$
* **Tham số hóa:** $t(x) = x$, $\eta(p) = \ln(1 - p)$, $B(\eta) = -r\ln p = -r\ln(1 - e^\eta)$, $h(x) = \binom{r+x-1}{x}\mathbf{1}_{\mathbb{N}}(x)$.
* **Kiểm tra điều kiện REF:** Với $p \in (0, 1)$, $\eta(p) = \ln(1 - p)$ song ánh lên $\mathcal{N} = (-\infty, 0)$, là một tập mở trong $\mathbb{R}$.
* **Kết luận thống kê:** $T(\mathbf{X}) = S = \sum_{i=1}^n X_i$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3). Phân phối mẫu: $S \sim \operatorname{NegativeBinomial}(nr, p)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(p) = nr \ln p + S \ln(1 - p) + \sum_{i=1}^n \ln\binom{r + X_i - 1}{X_i}$.
* **Score:**
  $$U_n(p) = \frac{\partial \ell(p)}{\partial p} = \frac{nr}{p} - \frac{S}{1 - p} = \frac{nr(1 - p) - pS}{p(1 - p)} = \frac{n}{1 - p} \left[ \frac{r(1 - p)}{p} - \bar{X} \right]$$
* **Fisher Information:**
  $$\frac{\partial^2 \ell(p)}{\partial p^2} = -\frac{nr}{p^2} - \frac{S}{(1 - p)^2} \implies I_n(p) = \frac{nr}{p^2} + \frac{\mathbb{E}_p[S]}{(1 - p)^2} = \frac{nr}{p^2} + \frac{nr(1 - p)}{p(1 - p)^2} = \frac{nr(1 - p) + nrp}{p^2(1 - p)} = \frac{nr}{p^2(1 - p)}$$

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** $U_n(p) = 0 \iff nr(1 - p) = pS \iff nr = p(nr + S) \iff \hat{p}_{\text{MLE}} = \frac{nr}{nr + S} = \frac{r}{r + \bar{X}}$.
* **MOM:** $\mathbb{E}[X] = \bar{X} \iff \frac{r(1 - p)}{p} = \bar{X} \iff r - rp = p\bar{X} \iff \hat{p}_{\text{MOM}} = \frac{r}{r + \bar{X}}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(p) = \mathbb{E}_p[X] = \frac{r(1 - p)}{p}$:**
  * $\bar{X}$ không chệch và là hàm của thống kê đủ–đầy đủ $S \implies \bar{X}$ là UMVUE (KQ-6).
  * Kiểm tra CRLB: $U_n(p) = -\frac{n}{1 - p}[\bar{X} - g_1(p)]$, có dạng tuyến tính theo $\bar{X} - g_1(p)$, nên $\bar{X}$ **đạt CRLB**:
    $$\operatorname{CRLB} = \frac{[g_1'(p)]^2}{I_n(p)} = \frac{(-r/p^2)^2}{nr / [p^2(1 - p)]} = \frac{r(1 - p)}{n p^2} = \operatorname{Var}_p(\bar{X})$$
* **Ước lượng $g_2(p) = p$ (với $nr > 1$):**
  * Tìm $\phi(S)$ sao cho $E_p\phi(S)=p$ với $S\sim\operatorname{NB}(nr,p)$ (KQ-6, cách giải trực tiếp, KQ-4A):
    $$\sum_{s=0}^\infty \phi(s) \binom{nr+s-1}{s} (1-p)^s = p^{-(nr-1)} = (1 - (1-p))^{-(nr-1)} = \sum_{s=0}^\infty \binom{nr + s - 2}{s} (1-p)^s$$
  * Đồng nhất hệ số chuỗi lũy thừa theo $(1-p)^s$:
    $$\phi(s) \binom{nr+s-1}{s} = \binom{nr+s-2}{s} \iff \phi(s) = \frac{(nr+s-2)!}{s!(nr-2)!} \cdot \frac{s!(nr-1)!}{(nr+s-1)!} = \frac{nr - 1}{nr + s - 1}$$
  * **Kết luận UMVUE:** $\hat{p}_{\text{UMVUE}} = \frac{nr - 1}{nr + S - 1}$ là UMVUE duy nhất của $p$ (khi $nr > 1$). Vì phi tuyến theo $S$, ước lượng này **không đạt CRLB**.

---

## 1.2. NHÓM PHÂN PHỐI LIÊN TỤC (1 THAM SỐ)

### 1.2.1. Phân phối $\operatorname{Gamma}(a, \lambda)$ — Shape $a > 0$ biết, Rate $\lambda \in (0, \infty)$ chưa biết

*(Bao gồm trường hợp riêng $\operatorname{Exponential}(\lambda)$ khi $a = 1$).*

**1. Đặc trưng cơ bản & Moment**
* **PDF:** $f(x \mid \lambda) = \frac{\lambda^a}{\Gamma(a)} x^{a-1} e^{-\lambda x} \mathbf{1}_{(0, \infty)}(x)$.
* **Moment của $X$:** $\mathbb{E}[X] = \frac{a}{\lambda}$, $\operatorname{Var}(X) = \frac{a}{\lambda^2}$.
* **Phân phối & Moment của $S = \sum_{i=1}^n X_i$:** $S \sim \operatorname{Gamma}(na, \lambda)$. Với mọi $r > -na$:
  $$\mathbb{E}_\lambda[S^r] = \int_0^\infty s^r \frac{\lambda^{na}}{\Gamma(na)} s^{na-1} e^{-\lambda s} \, ds = \frac{\lambda^{na}}{\Gamma(na)} \frac{\Gamma(na + r)}{\lambda^{na + r}} = \lambda^{-r} \frac{\Gamma(na + r)}{\Gamma(na)}$$
  Đặc biệt (moment âm):
  $$\mathbb{E}_\lambda[S^{-1}] = \frac{\lambda}{na - 1} \quad (na > 1), \qquad \mathbb{E}_\lambda[S^{-2}] = \frac{\lambda^2}{(na - 1)(na - 2)} \quad (na > 2)$$

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$f(x \mid \lambda) = \frac{x^{a-1}}{\Gamma(a)} \mathbf{1}_{(0, \infty)}(x) \exp\big\{ -\lambda x + a\ln\lambda \big\}$$
* **Tham số hóa:** $t(x) = x$, $\eta(\lambda) = -\lambda$, $B(\eta) = -a\ln\lambda = -a\ln(-\eta)$, $h(x) = \frac{x^{a-1}}{\Gamma(a)}\mathbf{1}_{(0, \infty)}(x)$.
* **Kiểm tra điều kiện REF:** Với $\lambda \in (0, \infty)$, $\eta(\lambda) = -\lambda$ song ánh lên $\mathcal{N} = (-\infty, 0)$, là một tập mở trong $\mathbb{R}$.
* **Kết luận thống kê:** $T(\mathbf{X}) = S = \sum_{i=1}^n X_i$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3).
* **Thống kê phụ (Ancillary):** Biểu diễn $X_i = \frac{1}{\lambda} Z_i$ với $Z_i \overset{\text{iid}}{\sim} \operatorname{Gamma}(a, 1)$ (mô hình tỉ lệ thuần túy). Mọi tỉ số bất biến tỉ lệ như $A_i = \frac{X_i}{S} = \frac{Z_i}{\sum Z_j}$ có phân phối không phụ thuộc $\lambda$ (cụ thể $A_i \sim \operatorname{Beta}(a, (n-1)a)$). Theo KQ-5, $S \perp\!\!\!\perp \left(\frac{X_1}{S}, \dots, \frac{X_n}{S}\right)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(\lambda) = na\ln\lambda - \lambda S + (a - 1)\sum_{i=1}^n \ln X_i - n\ln\Gamma(a)$.
* **Score:**
  $$U_n(\lambda) = \frac{\partial \ell(\lambda)}{\partial \lambda} = \frac{na}{\lambda} - S = na\left(\frac{1}{\lambda} - \frac{S}{na}\right)$$
* **Fisher Information:**
  $$\frac{\partial^2 \ell(\lambda)}{\partial \lambda^2} = -\frac{na}{\lambda^2} \implies I_n(\lambda) = -\mathbb{E}_\lambda\left[-\frac{na}{\lambda^2}\right] = \frac{na}{\lambda^2}$$

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** $U_n(\lambda) = 0 \iff \frac{na}{\lambda} - S = 0 \iff \hat{\lambda}_{\text{MLE}} = \frac{na}{S} = \frac{a}{\bar{X}}$. Vì $\ell''(\lambda) = -na/\lambda^2 < 0$, $\hat{\lambda}_{\text{MLE}}$ là cực đại toàn cục duy nhất.
* **MOM:** $\mathbb{E}[X] = \bar{X} \iff \frac{a}{\lambda} = \bar{X} \iff \hat{\lambda}_{\text{MOM}} = \frac{a}{\bar{X}}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(\lambda) = \frac{1}{\lambda}$ (tham số tỉ lệ):**
  * Đặt $W_1 = \frac{S}{na}$. Ta có $\mathbb{E}_\lambda[W_1] = \frac{1}{na}\left(\frac{na}{\lambda}\right) = \frac{1}{\lambda}$.
  * Vì $W_1$ là hàm của thống kê đủ–đầy đủ $S$, theo KQ-6, $W_1 = \frac{S}{na}$ là UMVUE duy nhất của $\frac{1}{\lambda}$.
  * Kiểm tra CRLB: $U_n(\lambda) = -na\left(W_1 - \frac{1}{\lambda}\right)$ tuyến tính theo $W_1 - g_1(\lambda)$, nên $W_1$ **đạt CRLB**:
    $$\operatorname{CRLB} = \frac{[g_1'(\lambda)]^2}{I_n(\lambda)} = \frac{(-1/\lambda^2)^2}{na/\lambda^2} = \frac{1}{na\lambda^2} = \operatorname{Var}_\lambda\left(\frac{S}{na}\right)$$
* **Ước lượng $g_2(\lambda) = \lambda$ (với $na > 1$):**
  * Dùng công thức moment âm: $\mathbb{E}_\lambda[S^{-1}] = \frac{\lambda}{na - 1} \implies \mathbb{E}_\lambda\left[\frac{na - 1}{S}\right] = \lambda$.
  * Vì $W_2 = \frac{na - 1}{S}$ là hàm của thống kê đủ–đầy đủ $S$, theo KQ-6, $W_2 = \frac{na - 1}{S}$ là UMVUE duy nhất của $\lambda$.
  * Kiểm tra CRLB (với $na > 2$):
    $$\operatorname{Var}_\lambda(W_2) = (na - 1)^2 \Big(\mathbb{E}_\lambda[S^{-2}] - \big(\mathbb{E}_\lambda[S^{-1}]\big)^2\Big) = (na - 1)^2 \left[ \frac{\lambda^2}{(na - 1)(na - 2)} - \frac{\lambda^2}{(na - 1)^2} \right] = \frac{\lambda^2}{na - 2}$$
    Trong khi đó, $\operatorname{CRLB} = \frac{1}{I_n(\lambda)} = \frac{\lambda^2}{na}$. Vì $\frac{\lambda^2}{na - 2} > \frac{\lambda^2}{na}$ với mọi $\lambda > 0$, $W_2$ **không đạt CRLB**.
* **Ước lượng $g_3(\lambda) = \lambda^r$ tổng quát (với $na > r$):**
  * Từ $\mathbb{E}_\lambda[S^{-r}] = \lambda^r \frac{\Gamma(na - r)}{\Gamma(na)}$, suy ra UMVUE là $\widehat{\lambda^r}_{\text{UMVUE}} = \frac{\Gamma(na)}{\Gamma(na - r)} S^{-r}$.

#### Khối so sánh $c/S$ (dùng chung)

Nếu $S\sim\operatorname{Gamma}(a,\lambda)$ ($a=na$ trong Gamma, $=n$ trong Exp/Beta$(\theta,1)$/Laplace) và $W_c=c/S$:
$$E W_c=\frac{c\lambda}{a-1},\quad \operatorname{Var}W_c=\frac{c^2\lambda^2}{(a-1)^2(a-2)},\quad
\operatorname{MSE}=\lambda^2\Big[\frac{c^2}{(a-1)(a-2)}-\frac{2c}{a-1}+1\Big].$$

$$
\begin{array}{l|l|l|l}
\hline
\textbf{Ước lượng} & c & \textbf{Bias} & \textbf{MSE} \\
\hline
\text{MLE} & a & \dfrac{\lambda}{a-1} & \dfrac{(a+2)\lambda^2}{(a-1)(a-2)} \\
\text{UMVUE} & a-1 & 0 & \dfrac{\lambda^2}{a-2} \\
\text{MSE tối thiểu} & a-2 & -\dfrac{\lambda}{a-1} & \dfrac{\lambda^2}{a-1} \\
\hline
\end{array}
$$

(điều kiện $a>2$). Thứ tự MSE: MLE $>$ UMVUE $>$ $c=a-2$.

---

### 1.2.2. Phân phối $\operatorname{InverseGamma}(a, b)$ — Shape $a > 0$ biết, Scale $b \in (0, \infty)$ chưa biết

**1. Đặc trưng cơ bản & Moment**
* **PDF:** $f(x \mid b) = \frac{b^a}{\Gamma(a)} x^{-(a+1)} e^{-b/x} \mathbf{1}_{(0, \infty)}(x)$.
* **Liên hệ biến đổi:** Đặt $Y = 1/X$. Với $y > 0$, Jacobian $\left|\frac{dx}{dy}\right| = \frac{1}{y^2} \implies f_Y(y \mid b) = \frac{b^a}{\Gamma(a)} y^{a+1} e^{-by} \frac{1}{y^2} = \frac{b^a}{\Gamma(a)} y^{a-1} e^{-by}$, tức là $Y = \frac{1}{X} \sim \operatorname{Gamma}(a, b)$ (với $b$ là rate của $Y$).
* **Moment:** $\mathbb{E}[X] = \mathbb{E}[Y^{-1}] = \frac{b}{a - 1}$ ($a > 1$); $\operatorname{Var}(X) = \frac{b^2}{(a - 1)^2(a - 2)}$ ($a > 2$).

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$f(x \mid b) = \frac{x^{-(a+1)}}{\Gamma(a)} \mathbf{1}_{(0, \infty)}(x) \exp\left\{ -b \left(\frac{1}{x}\right) + a\ln b \right\}$$
* **Tham số hóa:** $t(x) = \frac{1}{x}$, $\eta(b) = -b$, $B(\eta) = -a\ln b = -a\ln(-\eta)$, $h(x) = \frac{x^{-(a+1)}}{\Gamma(a)}\mathbf{1}_{(0, \infty)}(x)$.
* **Kiểm tra điều kiện REF:** $\mathcal{N} = (-\infty, 0)$ là tập mở trong $\mathbb{R}$.
* **Kết luận thống kê:** $T(\mathbf{X}) = \sum_{i=1}^n \frac{1}{X_i}$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3). Phân phối mẫu: $T \sim \operatorname{Gamma}(na, b)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(b) = na\ln b - bT - (a+1)\sum_{i=1}^n \ln X_i - n\ln\Gamma(a)$.
* **Score:** $U_n(b) = \frac{na}{b} - T$.
* **Fisher Information:** $I_n(b) = -\mathbb{E}_b\left[-\frac{na}{b^2}\right] = \frac{na}{b^2}$.

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** $U_n(b) = 0 \iff \hat{b}_{\text{MLE}} = \frac{na}{T} = \frac{na}{\sum_{i=1}^n (1/X_i)}$.
* **MOM (với $a > 1$):** $\mathbb{E}[X] = \bar{X} \iff \frac{b}{a - 1} = \bar{X} \iff \hat{b}_{\text{MOM}} = (a - 1)\bar{X}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(b) = \frac{1}{b}$:** $\widehat{(1/b)}_{\text{UMVUE}} = \frac{T}{na}$, **đạt CRLB** $\left(\operatorname{Var} = \frac{1}{nab^2}\right)$.
* **Ước lượng $g_2(b) = b$ (với $na > 1$):** Vì $T \sim \operatorname{Gamma}(na, b) \implies \mathbb{E}_b[T^{-1}] = \frac{b}{na - 1}$. Theo KQ-6, $\hat{b}_{\text{UMVUE}} = \frac{na - 1}{T}$. Phương sai $\frac{b^2}{na - 2} > \frac{b^2}{na} = \operatorname{CRLB}$, nên **không đạt CRLB**.

---

### 1.2.3. Phân phối $\operatorname{Beta}(\theta, 1)$, $\theta \in (0, \infty)$

**1. Đặc trưng cơ bản & Moment**
* **PDF:** $f(x \mid \theta) = \theta x^{\theta - 1} \mathbf{1}_{(0, 1)}(x)$.
* **Moment:** $\mathbb{E}[X^r] = \int_0^1 \theta x^{\theta + r - 1} \, dx = \frac{\theta}{\theta + r}$ ($r > -\theta$). Đặc biệt: $\mathbb{E}[X] = \frac{\theta}{\theta + 1}$, $\operatorname{Var}(X) = \frac{\theta}{(\theta + 1)^2(\theta + 2)}$.
* **Liên hệ biến đổi:** Đặt $Y = -\ln X$. Với $y > 0$, $P(Y > y) = P(X < e^{-y}) = (e^{-y})^\theta = e^{-\theta y} \implies Y = -\ln X \sim \operatorname{Exponential}(\theta)$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$f(x \mid \theta) = x^{-1} \mathbf{1}_{(0, 1)}(x) \exp\{ \theta \ln x + \ln\theta \}$$
* **Tham số hóa:** $t(x) = \ln x$, $\eta(\theta) = \theta$, $B(\eta) = -\ln\theta = -\ln\eta$, $h(x) = x^{-1}\mathbf{1}_{(0, 1)}(x)$.
* **Kiểm tra điều kiện REF:** Với $\theta \in (0, \infty)$, $\mathcal{N} = (0, \infty)$ là tập mở trong $\mathbb{R}$.
* **Kết luận thống kê:** $\sum_{i=1}^n \ln X_i$ (tương đương qua song ánh $T(\mathbf{X}) = -\sum_{i=1}^n \ln X_i$) là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3). Phân phối mẫu: $T = -\sum_{i=1}^n \ln X_i \sim \operatorname{Gamma}(n, \theta)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(\theta) = n\ln\theta + (\theta - 1)\sum_{i=1}^n \ln X_i = n\ln\theta - \theta T - \sum_{i=1}^n \ln X_i$.
* **Score:**
  $$U_n(\theta) = \frac{\partial \ell(\theta)}{\partial \theta} = \frac{n}{\theta} - T = n\left(\frac{1}{\theta} - \frac{T}{n}\right)$$
* **Fisher Information:**
  $$\frac{\partial^2 \ell(\theta)}{\partial \theta^2} = -\frac{n}{\theta^2} \implies I_n(\theta) = \frac{n}{\theta^2}$$

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** $U_n(\theta) = 0 \iff \hat{\theta}_{\text{MLE}} = \frac{n}{T} = \frac{-n}{\sum_{i=1}^n \ln X_i}$.
* **MOM:** $\mathbb{E}[X] = \bar{X} \iff \frac{\theta}{\theta + 1} = \bar{X} \iff \theta = \bar{X}\theta + \bar{X} \iff \hat{\theta}_{\text{MOM}} = \frac{\bar{X}}{1 - \bar{X}}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(\theta) = \frac{1}{\theta}$:** $\widehat{(1/\theta)}_{\text{UMVUE}} = \frac{T}{n} = -\frac{1}{n}\sum_{i=1}^n \ln X_i$. Do $U_n(\theta) = -n\left(\frac{T}{n} - \frac{1}{\theta}\right)$, ước lượng này **đạt CRLB** $\left(\operatorname{Var} = \frac{1}{n\theta^2}\right)$.
* **Ước lượng $g_2(\theta) = \theta$ (với $n > 1$):** Vì $T \sim \operatorname{Gamma}(n, \theta) \implies \mathbb{E}_\theta[T^{-1}] = \frac{\theta}{n - 1}$. Theo KQ-6, $\hat{\theta}_{\text{UMVUE}} = \frac{n - 1}{T}$. Phương sai $\frac{\theta^2}{n - 2} > \frac{\theta^2}{n} = \operatorname{CRLB}$ ($n > 2$), nên **không đạt CRLB**.

---

### 1.2.4. Phân phối $\operatorname{Weibull}(k, s)$ — Shape $k > 0$ biết, Scale $s \in (0, \infty)$ chưa biết

**1. Đặc trưng cơ bản & Moment**
* **PDF:** $f(x \mid s) = \frac{k}{s}\left(\frac{x}{s}\right)^{k-1} e^{-(x/s)^k} \mathbf{1}_{(0, \infty)}(x) = \frac{k}{s^k} x^{k-1} e^{-x^k / s^k} \mathbf{1}_{(0, \infty)}(x)$.
* **Liên hệ biến đổi:** Đặt $Y = X^k$. Với $y > 0$, $P(Y > y) = P(X > y^{1/k}) = \exp\{-(y^{1/k}/s)^k\} = e^{-y/s^k} \implies Y = X^k \sim \operatorname{Exponential}(\text{rate } \lambda = s^{-k})$.
* **Moment:** $\mathbb{E}[X^r] = s^r \Gamma\left(1 + \frac{r}{k}\right)$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$f(x \mid s) = k x^{k-1} \mathbf{1}_{(0, \infty)}(x) \exp\left\{ -\frac{1}{s^k} x^k - k\ln s \right\}$$
* **Tham số hóa:** $t(x) = x^k$, $\eta(s) = -s^{-k}$, $B(\eta) = k\ln s = -\ln(-\eta)$, $h(x) = k x^{k-1}\mathbf{1}_{(0, \infty)}(x)$.
* **Kiểm tra điều kiện REF:** Khi $s \in (0, \infty)$ và $k > 0$ cố định, $\eta(s) = -s^{-k}$ song ánh lên $\mathcal{N} = (-\infty, 0)$ (tập mở).
* **Kết luận thống kê:** $T(\mathbf{X}) = \sum_{i=1}^n X_i^k$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3). Phân phối mẫu: $T \sim \operatorname{Gamma}(n, \text{rate } = s^{-k})$, tức $\frac{T}{s^k} \sim \operatorname{Gamma}(n, 1)$.

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(s) = n\ln k - nk\ln s + (k - 1)\sum_{i=1}^n \ln X_i - \frac{T}{s^k}$.
* **Score:**
  $$U_n(s) = \frac{\partial \ell(s)}{\partial s} = -\frac{nk}{s} + \frac{k T}{s^{k+1}} = \frac{nk}{s^{k+1}} \left( \frac{T}{n} - s^k \right)$$
* **Fisher Information:**
  $$\frac{\partial^2 \ell(s)}{\partial s^2} = \frac{nk}{s^2} - \frac{k(k+1)T}{s^{k+2}} \implies I_n(s) = -\frac{nk}{s^2} + \frac{k(k+1)(ns^k)}{s^{k+2}} = \frac{nk^2}{s^2}$$

**4. Ước lượng Điểm (MLE)**
* **MLE:** $U_n(s) = 0 \iff \frac{T}{n} - s^k = 0 \iff \hat{s}_{\text{MLE}} = \left(\frac{1}{n}\sum_{i=1}^n X_i^k\right)^{1/k}$.

**5. UMVUE & Kiểm tra CRLB**
* **Ước lượng $g_1(s) = s^k$:**
  * Đặt $W_1 = \frac{T}{n}$. Ta có $\mathbb{E}_s[W_1] = \frac{1}{n}(ns^k) = s^k$.
  * Vì $W_1$ là hàm của thống kê đủ–đầy đủ $T$, theo KQ-6, $W_1 = \frac{1}{n}\sum_{i=1}^n X_i^k$ là UMVUE duy nhất của $s^k$.
  * Kiểm tra CRLB: $U_n(s) = \frac{nk}{s^{k+1}}(W_1 - s^k)$ tuyến tính theo $W_1 - g_1(s)$, nên $W_1$ **đạt CRLB**:
    $$\operatorname{CRLB} = \frac{(ks^{k-1})^2}{nk^2/s^2} = \frac{s^{2k}}{n} = \operatorname{Var}_s\left(\frac{T}{n}\right)$$
* **Ước lượng $g_2(s) = s$:**
  * Vì $\frac{T}{s^k} \sim \operatorname{Gamma}(n, 1) \implies \mathbb{E}_s\left[\left(\frac{T}{s^k}\right)^{1/k}\right] = \frac{\Gamma(n + 1/k)}{\Gamma(n)} \implies \mathbb{E}_s[T^{1/k}] = s \frac{\Gamma(n + 1/k)}{\Gamma(n)}$.
  * Theo KQ-6, $\hat{s}_{\text{UMVUE}} = \frac{\Gamma(n)}{\Gamma(n + 1/k)} T^{1/k}$. Vì phi tuyến theo $T$ (khi $k \ne 1$), ước lượng này **không đạt CRLB**.

---

### 1.2.5. Phân phối $N(\mu,v)$ — chỉ một tham số chưa biết

**(a) $v$ biết, $\mu$ chưa biết.** REF: $t(x)=x$, $\eta=\mu/v$, $B=\mu^2/(2v)$. $T=S$ đủ-đầy đủ-đủ tối tiểu (KQ-3).
$U_n=\frac nv(\bar X-\mu)$, $I_n=\frac nv$, $\hat\mu=\bar X$, UMVUE, **đạt CRLB** ($\operatorname{Var}=v/n$). UMVUE của $\mu^2$: $\bar X^2-v/n$, $\operatorname{Var}=\frac{4\mu^2v}{n}+\frac{2v^2}{n^2}>\operatorname{CRLB}=\frac{4\mu^2v}{n}$ (không đạt).

**(b) $\mu$ biết, $v$ chưa biết.** REF: $t(x)=(x-\mu)^2$, $\eta=-\frac1{2v}$, $B=\frac12\ln v$. $Q_\mu=\sum(X_i-\mu)^2$ đủ-đầy đủ-đủ tối tiểu; $Q_\mu/v\sim\chi^2_n$ (Gamma$(n/2,1/2)$).
$U_n=\frac{n}{2v^2}\Big(\frac{Q_\mu}{n}-v\Big)$, $I_n=\frac n{2v^2}$, $\hat v_{\rm MLE}=Q_\mu/n$ không chệch, $\operatorname{Var}=\frac{2v^2}n=\frac1{I_n}$: UMVUE và **đạt CRLB**.
Với $c/Q$ ($Q=Q_\mu$): $E(Q^{-1})=\frac1{v(n-2)}$ ($n>2$), nên UMVUE của $1/v$ là $\frac{n-2}{Q_\mu}$.

### 1.2.6. Phân phối $\operatorname{Rayleigh}(\sigma)$, $v=\sigma^2$

REF: $t(x)=x^2$, $\eta=-\frac1{2v}$, $h(x)=x$, $B=\ln v$. $T=\sum X_i^2\sim\operatorname{Gamma}(n,\frac1{2v})$ (KQ-4). $U_n=-\frac nv+\frac T{2v^2}$, $I_n=\frac n{v^2}$.
$\hat v_{\rm MLE}=\frac T{2n}$, $E=v$, $\operatorname{Var}=\frac{v^2}n=\frac1{I_n}$: UMVUE và **đạt CRLB**.

---

# MODULE 2: HỌ ĐA THAM SỐ, HỌ PHỤ THUỘC MIỀN GIÁ & KỸ THUẬT BIẾN ĐỔI

---

## 2.1. NHÓM PHÂN PHỐI ĐA THAM SỐ (MULTI-PARAMETER EXPONENTIAL FAMILY)

### 2.1.1. Phân phối $\operatorname{Normal}(\mu, v)$ với $\mu \in \mathbb{R}$ và $v = \sigma^2 \in (0, \infty)$

**1. Đặc trưng cơ bản & Phân phối mẫu**
* **PDF:** $f(x \mid \mu, v) = \frac{1}{\sqrt{2\pi v}} \exp\left\{ -\frac{(x - \mu)^2}{2v} \right\}$, $x \in \mathbb{R}$.
* **Moment:** $\mathbb{E}[X] = \mu$, $\operatorname{Var}(X) = v$, $\mathbb{E}[X^2] = \mu^2 + v$.
* **Định lý Fisher (phân phối mẫu cho $n \ge 2$):** Đặt $\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$ và $S^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2$. Khi đó:
  1. $\bar{X} \sim N\left(\mu, \frac{v}{n}\right)$
  2. $\frac{(n - 1)S^2}{v} \sim \chi^2_{n-1} \equiv \operatorname{Gamma}\left(\frac{n-1}{2}, \text{rate} = \frac{1}{2}\right) \implies \mathbb{E}[S^2] = v$, $\operatorname{Var}(S^2) = \frac{2v^2}{n - 1}$.
  3. $\bar{X} \perp\!\!\!\perp S^2$ (KQ-5).

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$f(x \mid \mu, v) = \frac{1}{\sqrt{2\pi}} \exp\left\{ \frac{\mu}{v} x - \frac{1}{2v} x^2 - \left( \frac{\mu^2}{2v} + \frac{1}{2}\ln v \right) \right\}$$
* **Tham số hóa:** $\mathbf{t}(x) = (x, x^2)^\top$, $\eta_1 = \frac{\mu}{v}$, $\eta_2 = -\frac{1}{2v}$, $B(\eta) = \frac{\mu^2}{2v} + \frac{1}{2}\ln v$, $h(x) = \frac{1}{\sqrt{2\pi}}$.
* **Kiểm tra điều kiện REF:** Khi $(\mu, v) \in \mathbb{R} \times (0, \infty)$, ánh xạ $(\mu, v) \mapsto (\eta_1, \eta_2)$ là song ánh lên $\mathcal{N} = \mathbb{R} \times (-\infty, 0)$, là một tập mở 2-chiều trong $\mathbb{R}^2$.
* **Kết luận thống kê:** $\mathbf{T}(\mathbf{X}) = \left(\sum_{i=1}^n X_i, \sum_{i=1}^n X_i^2\right)$ là thống kê **đủ, đầy đủ và đủ tối tiểu** cho $(\mu, v)$ (KQ-3). Vì $(\bar{X}, S^2)$ là song ánh của $\mathbf{T}(\mathbf{X})$ (với $\sum X_i = n\bar{X}$ và $\sum X_i^2 = (n-1)S^2 + n\bar{X}^2$), cặp $(\bar{X}, S^2)$ cũng là thống kê **đủ, đầy đủ và đủ tối tiểu**.

**3. Hợp lý, Score Vector & Ma trận Fisher**
* **Log-likelihood:** $\ell(\mu, v) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln v - \frac{1}{2v}\sum_{i=1}^n (X_i - \mu)^2$.
* **Score Vector:**
  $$U_\mu = \frac{\partial \ell}{\partial \mu} = \frac{1}{v}\sum_{i=1}^n (X_i - \mu) = \frac{n}{v}(\bar{X} - \mu), \qquad U_v = \frac{\partial \ell}{\partial v} = -\frac{n}{2v} + \frac{1}{2v^2}\sum_{i=1}^n (X_i - \mu)^2$$
* **Ma trận Fisher $\mathbf{I}_n(\mu, v) = -\mathbb{E}[\nabla^2 \ell(\mu, v)]$:**
  $$\frac{\partial^2 \ell}{\partial \mu^2} = -\frac{n}{v}, \qquad \frac{\partial^2 \ell}{\partial \mu \partial v} = -\frac{1}{v^2}\sum_{i=1}^n (X_i - \mu), \qquad \frac{\partial^2 \ell}{\partial v^2} = \frac{n}{2v^2} - \frac{1}{v^3}\sum_{i=1}^n (X_i - \mu)^2$$
  Lấy kỳ vọng với $\mathbb{E}[X_i - \mu] = 0$ và $\mathbb{E}[(X_i - \mu)^2] = v$:
  $$\mathbf{I}_n(\mu, v) = \begin{pmatrix} \frac{n}{v} & 0 \\ 0 & \frac{n}{2v^2} \end{pmatrix} \implies \mathbf{I}_n(\mu, v)^{-1} = \begin{pmatrix} \frac{v}{n} & 0 \\ 0 & \frac{2v^2}{n} \end{pmatrix}$$

**4. Ước lượng Điểm (MLE & MOM)**
* **MLE:** Giải hệ $U_\mu = 0, U_v = 0 \implies \hat{\mu}_{\text{MLE}} = \bar{X}$ và $\hat{v}_{\text{MLE}} = \frac{1}{n}\sum_{i=1}^n (X_i - \bar{X})^2 = \frac{n-1}{n}S^2$.
* **MOM:** Đồng nhất $\mathbb{E}[X] = m_1'$ và $\mathbb{E}[X^2] = m_2' \implies \hat{\mu}_{\text{MOM}} = \bar{X}$ và $\hat{v}_{\text{MOM}} = \frac{1}{n}\sum_{i=1}^n X_i^2 - \bar{X}^2 = \hat{v}_{\text{MLE}}$.

**5. UMVUE & Kiểm tra CRLB nhiều tham số**
* **Ước lượng $g_1(\mu, v) = \mu$:**
  * $\bar{X}$ không chệch và là hàm của thống kê đủ–đầy đủ $(\bar{X}, S^2) \implies \hat{\mu}_{\text{UMVUE}} = \bar{X}$ (KQ-6).
  * Kiểm tra CRLB: $\nabla g_1 = (1, 0)^\top \implies \operatorname{CRLB} = \nabla g_1^\top \mathbf{I}_n^{-1} \nabla g_1 = \frac{v}{n} = \operatorname{Var}(\bar{X})$. Ước lượng **đạt CRLB**.
* **Ước lượng $g_2(\mu, v) = v = \sigma^2$ (với $n \ge 2$):**
  * $\mathbb{E}[S^2] = v$, $S^2$ là hàm của thống kê đủ–đầy đủ $(\bar{X}, S^2) \implies \hat{v}_{\text{UMVUE}} = S^2$ (KQ-6).
  * Kiểm tra CRLB: $\nabla g_2 = (0, 1)^\top \implies \operatorname{CRLB} = \nabla g_2^\top \mathbf{I}_n^{-1} \nabla g_2 = \frac{2v^2}{n}$. Vì $\operatorname{Var}(S^2) = \frac{2v^2}{n - 1} > \frac{2v^2}{n}$, $S^2$ **không đạt CRLB**.
* **Ước lượng $g_3(\mu, v) = \mu^2$ (với $n \ge 2$):**
  * Ta có $\mathbb{E}[\bar{X}^2] = \operatorname{Var}(\bar{X}) + (\mathbb{E}[\bar{X}])^2 = \frac{v}{n} + \mu^2$, và $\mathbb{E}[S^2] = v$.
  * Suy ra $\mathbb{E}\left[\bar{X}^2 - \frac{S^2}{n}\right] = \left(\mu^2 + \frac{v}{n}\right) - \frac{v}{n} = \mu^2$.
  * Vì $W_3 = \bar{X}^2 - \frac{S^2}{n}$ không chệch và là hàm của thống kê đủ–đầy đủ $(\bar{X}, S^2)$, theo KQ-6, $W_3 = \bar{X}^2 - \frac{S^2}{n}$ là UMVUE duy nhất của $\mu^2$.
  * Kiểm tra CRLB: $\nabla g_3 = (2\mu, 0)^\top \implies \operatorname{CRLB} = (2\mu)^2 \frac{v}{n} = \frac{4\mu^2 v}{n}$. Mặt khác, do $\bar{X} \perp\!\!\!\perp S^2$:
    $$\operatorname{Var}(W_3) = \operatorname{Var}(\bar{X}^2) + \frac{1}{n^2}\operatorname{Var}(S^2) = \left(\frac{2v^2}{n^2} + \frac{4\mu^2 v}{n}\right) + \frac{2v^2}{n^2(n - 1)} = \frac{4\mu^2 v}{n} + \frac{2v^2}{n(n - 1)} > \operatorname{CRLB}$$
    Do đó $W_3$ **không đạt CRLB**.
* **Biên / không tồn tại:** $n=1$ với cả $\mu,v$ chưa biết: $\mu=x_1$, $v\downarrow0$ làm likelihood $\to\infty$: không tồn tại MLE hữu hạn.

---

### 2.1.2. Phân phối $\operatorname{InverseGaussian}(\mu, \lambda)$ — $\mu > 0, \lambda > 0$

**1. Đặc trưng cơ bản & Moment**
* **PDF:** $f(x \mid \mu, \lambda) = \left(\frac{\lambda}{2\pi x^3}\right)^{1/2} \exp\left\{ -\frac{\lambda(x - \mu)^2}{2\mu^2 x} \right\} \mathbf{1}_{(0, \infty)}(x)$.
* **Moment:** $\mathbb{E}[X] = \mu$, $\operatorname{Var}(X) = \frac{\mu^3}{\lambda}$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:** Khai triển $-\frac{\lambda(x - \mu)^2}{2\mu^2 x} = -\frac{\lambda}{2\mu^2} x + \frac{\lambda}{\mu} - \frac{\lambda}{2}\left(\frac{1}{x}\right)$:
  $$f(x \mid \mu, \lambda) = \frac{1}{\sqrt{2\pi x^3}} \mathbf{1}_{(0, \infty)}(x) \exp\left\{ -\frac{\lambda}{2\mu^2} x - \frac{\lambda}{2} \left(\frac{1}{x}\right) + \frac{\lambda}{\mu} + \frac{1}{2}\ln\lambda \right\}$$
* **Tham số hóa:** $\mathbf{t}(x) = (x, 1/x)^\top$, $\eta_1 = -\frac{\lambda}{2\mu^2}$, $\eta_2 = -\frac{\lambda}{2}$, $B(\eta) = -\frac{\lambda}{\mu} - \frac{1}{2}\ln\lambda$.
* **Kiểm tra điều kiện REF:** Với $(\mu, \lambda) \in (0, \infty)^2$, $\mathcal{N} = (-\infty, 0) \times (-\infty, 0)$ là tập mở 2-chiều trong $\mathbb{R}^2$.
* **Kết luận thống kê:** $\mathbf{T}(\mathbf{X}) = \left(\sum_{i=1}^n X_i, \sum_{i=1}^n \frac{1}{X_i}\right)$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3).

**3. Hợp lý, Score & Ma trận Fisher**
* **Log-likelihood:** $\ell(\mu, \lambda) = \frac{n}{2}\ln\lambda - \frac{\lambda}{2\mu^2}\sum_{i=1}^n X_i + \frac{n\lambda}{\mu} - \frac{\lambda}{2}\sum_{i=1}^n \frac{1}{X_i} + C$.
* **Score:**
  $$U_\mu = \lambda\left(\frac{\sum X_i}{\mu^3} - \frac{n}{\mu^2}\right), \qquad U_\lambda = \frac{n}{2\lambda} - \frac{1}{2}\sum_{i=1}^n \frac{(X_i - \mu)^2}{\mu^2 X_i}$$
* **Ma trận Fisher:** $\mathbf{I}_n(\mu, \lambda) = \operatorname{diag}\left(\frac{n\lambda}{\mu^3}, \, \frac{n}{2\lambda^2}\right)$.

**4. Ước lượng Điểm (MLE) & UMVUE**
* **MLE:** Giải $U_\mu = 0 \implies \hat{\mu}_{\text{MLE}} = \bar{X}$. Thay vào $U_\lambda = 0 \implies \hat{\lambda}_{\text{MLE}} = \frac{n}{\sum_{i=1}^n \left(\frac{1}{X_i} - \frac{1}{\bar{X}}\right)}$.
* **UMVUE cho $\mu$:** Vì $\mathbb{E}[\bar{X}] = \mu$ và $\bar{X}$ là hàm của thống kê đủ–đầy đủ $\mathbf{T}(\mathbf{X})$, theo KQ-6, $\hat{\mu}_{\text{UMVUE}} = \bar{X}$.
* **Kiểm tra CRLB cho $\mu$:** $\operatorname{Var}(\bar{X}) = \frac{\mu^3}{n\lambda} = [\mathbf{I}_n^{-1}]_{11}$, nên $\bar{X}$ **đạt CRLB**.

---

## 2.2. HỌ PHỤ THUỘC MIỀN GIÁ (NON-REGULAR / SUPPORT-DEPENDENT FAMILIES)

> [!rem] Nguyên tắc giải tích cho Họ Non-regular
> 1. Miền giá $\operatorname{supp}(f_\theta)$ phụ thuộc tham số $\theta \implies$ Vi phạm điều kiện chính quy (R0)–(R1) $\implies$ **Không sử dụng công thức Score/Fisher/CRLB**.
> 2. Mọi biến đổi likelihood bắt buộc phải giữ nguyên hàm chỉ thị $\mathbf{1}$ của toàn bộ mẫu: $\prod_{i=1}^n \mathbf{1}_{\{a(\theta) \le x_i \le b(\theta)\}} = \mathbf{1}_{\{a(\theta) \le x_{(1)}\}} \mathbf{1}_{\{x_{(n)} \le b(\theta)\}}$.
> 3. Tính đầy đủ không dùng họ mũ mà chứng minh bằng **tính duy nhất của phép lấy đạo hàm tích phân theo cận** (KQ-4C).

### 2.2.1. Phân phối $\operatorname{Uniform}(0, \theta)$, $\theta \in (0, \infty)$

**1. Đặc trưng cơ bản & Phân phối Thống kê thứ tự**
* **PDF & CDF:** $f(x \mid \theta) = \frac{1}{\theta} \mathbf{1}_{(0, \theta)}(x)$; $F(x \mid \theta) = \frac{x}{\theta}$ với $x \in (0, \theta)$.
* **Moment:** $\mathbb{E}[X] = \frac{\theta}{2}$, $\operatorname{Var}(X) = \frac{\theta^2}{12}$.
* **Phân phối của $T = X_{(n)} = \max_i X_i$:**
  $$F_T(t \mid \theta) = [F(t \mid \theta)]^n = \left(\frac{t}{\theta}\right)^n \implies f_T(t \mid \theta) = \frac{nt^{n-1}}{\theta^n} \mathbf{1}_{(0, \theta)}(t)$$
  Moment của $T$: $\mathbb{E}_\theta[T^r] = \int_0^\theta t^r \frac{nt^{n-1}}{\theta^n} \, dt = \frac{n}{n + r}\theta^r$ ($r > -n$). Cụ thể: $\mathbb{E}_\theta[T] = \frac{n}{n+1}\theta$, $\operatorname{Var}_\theta(T) = \frac{n\theta^2}{(n+1)^2(n+2)}$.

**2. Hệ Thống kê (Đủ, Tối tiểu, Đầy đủ, Phụ)**
* **Hàm hợp lý:**
  $$L(\theta \mid \mathbf{x}) = \prod_{i=1}^n \frac{1}{\theta} \mathbf{1}_{(0, \theta)}(x_i) = \frac{1}{\theta^n} \mathbf{1}_{\{x_{(n)} < \theta\}} \mathbf{1}_{\{x_{(1)} > 0\}}$$
* **Tính đủ:** Theo KQ-1 với $g_\theta(x_{(n)}) = \theta^{-n}\mathbf{1}_{\{x_{(n)} < \theta\}}$ và $h(\mathbf{x}) = \mathbf{1}_{\{x_{(1)} > 0\}}$, $T(\mathbf{X}) = X_{(n)}$ là **thống kê đủ**.
* **Tính đủ tối tiểu:** Xét hai mẫu $\mathbf{x}, \mathbf{y} \in (0, \infty)^n$. Tỉ số hợp lý:
  $$\frac{L(\theta \mid \mathbf{x})}{L(\theta \mid \mathbf{y})} = \frac{\theta^{-n}\mathbf{1}_{\{\theta > x_{(n)}\}}}{\theta^{-n}\mathbf{1}_{\{\theta > y_{(n)}\}}} = \frac{\mathbf{1}_{\{\theta > x_{(n)}\}}}{\mathbf{1}_{\{\theta > y_{(n)}\}}}$$
  Tỉ số này xác định và độc lập với $\theta$ trên toàn miền $\theta > 0$ khi và chỉ khi hai miền hỗ trợ theo $\theta$ trùng nhau: $(x_{(n)}, \infty) = (y_{(n)}, \infty) \iff x_{(n)} = y_{(n)}$. Theo KQ-2, $T(\mathbf{X}) = X_{(n)}$ là **thống kê đủ tối tiểu**.
* **Tính đầy đủ:** Giả sử $\mathbb{E}_\theta[g(T)] = 0$ với mọi $\theta > 0$:
  $$\int_0^\theta g(t) \frac{nt^{n-1}}{\theta^n} \, dt = 0, \quad \forall \theta > 0 \iff \int_0^\theta g(t) t^{n-1} \, dt = 0, \quad \forall \theta > 0$$
  Lấy đạo hàm hai vế theo cận trên $\theta$ (hầu khắp nơi theo định lý vi tích phân Lebesgue; KQ-4C):
  $$g(\theta)\theta^{n-1} = 0 \quad \text{a.e. trên } (0, \infty)$$
  Vì $\theta^{n-1} > 0$ trên $(0, \infty)$, suy ra $g(\theta) = 0$ hầu khắp nơi $\implies P_\theta(g(T) = 0) = 1$ với mọi $\theta > 0$. Vậy $T = X_{(n)}$ là **thống kê đầy đủ**.
* **Thống kê phụ (Ancillary):** Biểu diễn $X_i = \theta U_i$ với $U_i \overset{\text{iid}}{\sim} U(0, 1)$. Mọi tỉ số như $A = \frac{X_{(1)}}{X_{(n)}} = \frac{U_{(1)}}{U_{(n)}}$ hoặc $\frac{X_1}{S} = \frac{U_1}{\sum U_i}$ không phụ thuộc $\theta$. Theo KQ-5, $X_{(n)} \perp\!\!\!\perp \frac{X_{(1)}}{X_{(n)}}$.

**3. Ước lượng Điểm (MLE & MOM)**
* **MLE (với quy ước miền đóng $(0, \theta]$ để đạt cực đại biên):** Trên miền khả thi $\theta \ge x_{(n)}$, hàm $L(\theta) = \theta^{-n}$ nghịch biến nghiêm ngặt theo $\theta$, nên đạt cực đại tại biên trái: $\hat{\theta}_{\text{MLE}} = X_{(n)}$.
* **MOM:** $\mathbb{E}[X] = \bar{X} \iff \frac{\theta}{2} = \bar{X} \iff \hat{\theta}_{\text{MOM}} = 2\bar{X}$.

**4. UMVUE cho hàm tổng quát $g(\theta)$**
* **Thiết lập phương trình tích phân:** Tìm $\phi(T)$ sao cho $\mathbb{E}_\theta[\phi(T)] = g(\theta)$ với mọi $\theta > 0$:
  $$\int_0^\theta \phi(t) \frac{nt^{n-1}}{\theta^n} \, dt = g(\theta) \iff n \int_0^\theta \phi(t) t^{n-1} \, dt = \theta^n g(\theta)$$
* **Lấy đạo hàm hai vế theo $\theta$ (với $g$ khả vi):**
  $$n \phi(\theta) \theta^{n-1} = n \theta^{n-1} g(\theta) + \theta^n g'(\theta) \iff \phi(\theta) = g(\theta) + \frac{\theta}{n} g'(\theta)$$
* **Kết luận UMVUE:** Vì $T = X_{(n)}$ đủ–đầy đủ và $\phi(T) = g(X_{(n)}) + \frac{X_{(n)}}{n}g'(X_{(n)})$ không chệch (khi $\lim_{\theta \to 0^+} \theta^n g(\theta) = 0$), theo KQ-6, $\phi(X_{(n)})$ là UMVUE duy nhất của $g(\theta)$.
  * *Hệ quả 1 ($g(\theta) = \theta$):* $\hat{\theta}_{\text{UMVUE}} = X_{(n)} + \frac{X_{(n)}}{n}(1) = \frac{n+1}{n}X_{(n)}$, với $\operatorname{Var}(\hat{\theta}_{\text{UMVUE}}) = \frac{\theta^2}{n(n+2)}$ (tốc độ hội tụ $O(n^{-2})$, nhanh hơn tốc độ $O(n^{-1})$ của mô hình chính quy).
  * *Hệ quả 2 ($g(\theta) = \theta^r$):* $\widehat{\theta^r}_{\text{UMVUE}} = \left(1 + \frac{r}{n}\right) X_{(n)}^r = \frac{n+r}{n} X_{(n)}^r$.

**So sánh ước lượng cho $\theta$** ($M=X_{(n)}$):

$$
\begin{array}{l|l|l|l}
\hline
\textbf{Ước lượng} & E & \operatorname{Var} & \textbf{MSE} \\
\hline
\text{MOM } 2\bar X & \theta & \dfrac{\theta^2}{3n} & \dfrac{\theta^2}{3n} \\
\text{MLE } M & \dfrac{n\theta}{n+1} & \dfrac{n\theta^2}{(n+1)^2(n+2)} & \dfrac{2\theta^2}{(n+1)(n+2)} \\
\text{UMVUE } \frac{n+1}n M & \theta & \dfrac{\theta^2}{n(n+2)} & \dfrac{\theta^2}{n(n+2)} \\
\begin{array}{@{}l@{}}\text{MSE tối thiểu} \\ \frac{n+2}{n+1}M\end{array} & \dfrac{n(n+2)}{(n+1)^2}\theta & \text{—} & \dfrac{\theta^2}{(n+1)^2} \\
\hline
\end{array}
$$

Tốc độ: $O(n^{-2})$ cho các ước lượng theo $M$, so với $O(n^{-1})$ của MOM. Vững: $P(|M-\theta|\ge\varepsilon)=(1-\varepsilon/\theta)^n\to0$.

---

### 2.2.2. Phân phối $\operatorname{Uniform}(\theta, \theta + c)$ — $c > 0$ biết, $\theta \in \mathbb{R}$ chưa biết

**1. Đặc trưng cơ bản**
* **PDF:** $f(x \mid \theta) = \frac{1}{c} \mathbf{1}_{(\theta, \theta + c)}(x)$.
* **Mô hình vị trí:** $X_i = \theta + Z_i$ với $Z_i \overset{\text{iid}}{\sim} U(0, c)$. Do phép tịnh tiến bảo toàn thứ tự: $X_{(1)} = \theta + Z_{(1)}$ và $X_{(n)} = \theta + Z_{(n)}$.

**2. Hệ Thống kê (Đủ, Tối tiểu, Phụ, Không đầy đủ)**
* **Hàm hợp lý:**
  $$L(\theta \mid \mathbf{x}) = \frac{1}{c^n} \prod_{i=1}^n \mathbf{1}_{\{\theta < x_i < \theta + c\}} = \frac{1}{c^n} \mathbf{1}_{\{x_{(n)} - c < \theta < x_{(1)}\}}$$
* **Tính đủ:** Theo KQ-1, $T(\mathbf{X}) = (X_{(1)}, X_{(n)})$ là **thống kê đủ**.
* **Tính đủ tối tiểu:** Xét hai mẫu $\mathbf{x}, \mathbf{y}$. Tỉ số hợp lý $\frac{L(\theta \mid \mathbf{x})}{L(\theta \mid \mathbf{y})} = \frac{\mathbf{1}_{\{x_{(n)} - c < \theta < x_{(1)}\}}}{\mathbf{1}_{\{y_{(n)} - c < \theta < y_{(1)}\}}}$ độc lập với $\theta$ khi và chỉ khi hai khoảng khả thi của $\theta$ trùng nhau:
  $$(x_{(n)} - c, \, x_{(1)}) = (y_{(n)} - c, \, y_{(1)}) \iff \begin{cases} x_{(n)} - c = y_{(n)} - c \\ x_{(1)} = y_{(1)} \end{cases} \iff (x_{(1)}, x_{(n)}) = (y_{(1)}, y_{(n)})$$
  Theo KQ-2, $T(\mathbf{X}) = (X_{(1)}, X_{(n)})$ là **thống kê đủ tối tiểu**.
* **Thống kê phụ (Ancillary):** Xét khoảng biến thiên $R = X_{(n)} - X_{(1)} = (\theta + Z_{(n)}) - (\theta + Z_{(1)}) = Z_{(n)} - Z_{(1)}$. Phân phối của $R$ chỉ phụ thuộc vào $Z_i \sim U(0, c)$, hoàn toàn độc lập với $\theta \implies R$ là **thống kê phụ**.
* **Chứng minh $T = (X_{(1)}, X_{(n)})$ KHÔNG đầy đủ:**
  * Xét hàm $g(T) = (X_{(n)} - X_{(1)}) - \mathbb{E}_\theta[R] = R - \frac{n-1}{n+1}c$.
  * Rõ ràng $\mathbb{E}_\theta[g(T)] = 0$ với mọi $\theta \in \mathbb{R}$, nhưng $P_\theta(g(T) = 0) = P\left(R = \frac{n-1}{n+1}c\right) = 0 \ne 1$ (vì $R$ là biến liên tục). Vậy $T$ **không đầy đủ**.

**3. Ước lượng Điểm (MLE & MOM)**
* **MLE:** Trên khoảng khả thi $\theta \in (x_{(n)} - c, x_{(1)})$, hàm hợp lý là hằng số $c^{-n}$. Do đó **MLE không duy nhất**: mọi giá trị $\hat{\theta}_{\text{MLE}} \in (X_{(n)} - c, X_{(1)})$ (hoặc điểm giữa $\frac{X_{(1)} + X_{(n)} - c}{2}$) đều là MLE.
* **MOM:** $\mathbb{E}[X] = \theta + \frac{c}{2} = \bar{X} \implies \hat{\theta}_{\text{MOM}} = \bar{X} - \frac{c}{2}$.

---

### 2.2.3. Phân phối $\operatorname{Pareto}(\theta, \alpha)$ — Cận dưới $\theta > 0$, Shape $\alpha > 0$

**1. Đặc trưng cơ bản & Biến đổi**
* **PDF & CDF:** $f(x \mid \theta, \alpha) = \frac{\alpha \theta^\alpha}{x^{\alpha + 1}} \mathbf{1}_{[\theta, \infty)}(x)$; $F(x \mid \theta, \alpha) = 1 - \left(\frac{\theta}{x}\right)^\alpha$ ($x \ge \theta$).
* **Liên hệ biến đổi & Phân phối mẫu:**
  1. $Y_i = \ln\left(\frac{X_i}{\theta}\right) \overset{\text{iid}}{\sim} \operatorname{Exponential}(\alpha)$.
  2. $X_{(1)} = \min_i X_i$ có hàm phân phối $1 - [1 - F(x)]^n = 1 - \left(\frac{\theta}{x}\right)^{n\alpha} \implies X_{(1)} \sim \operatorname{Pareto}(\theta, n\alpha)$, suy ra $\mathbb{E}[X_{(1)}] = \frac{n\alpha\theta}{n\alpha - 1}$ ($n\alpha > 1$).
  3. Theo tính chất khoảng cách thống kê thứ tự của phân phối mũ: $D = \sum_{i=1}^n \ln\left(\frac{X_i}{X_{(1)}}\right) = \sum_{i=1}^n (Y_i - Y_{(1)}) \sim \operatorname{Gamma}(n - 1, \alpha)$, đồng thời $X_{(1)} \perp\!\!\!\perp D$.

**2. Hệ Thống kê (Đủ, Tối tiểu, Đầy đủ)**
* **Hàm hợp lý:**
  $$L(\theta, \alpha \mid \mathbf{x}) = \alpha^n \theta^{n\alpha} \left(\prod_{i=1}^n x_i\right)^{-\alpha - 1} \mathbf{1}_{\{\theta \le x_{(1)}\}} = \left(\prod_{i=1}^n x_i^{-1}\right) \exp\left\{ n\ln\alpha + n\alpha\ln\theta - \alpha \sum_{i=1}^n \ln x_i \right\} \mathbf{1}_{\{\theta \le x_{(1)}\}}$$
* **Tính đủ:** Theo KQ-1, $\mathbf{T}(\mathbf{X}) = \left(X_{(1)}, \sum_{i=1}^n \ln X_i\right)$ là **thống kê đủ**.
* **Tính đủ tối tiểu:** Xét tỉ số $\frac{L(\theta, \alpha \mid \mathbf{x})}{L(\theta, \alpha \mid \mathbf{y})}$. Điều kiện hai miền hỗ trợ trùng nhau là $(0, x_{(1)}] = (0, y_{(1)}] \iff x_{(1)} = y_{(1)}$. Trên miền chung, tỉ số bằng $\left(\prod \frac{y_i}{x_i}\right) \exp\left\{-\alpha \left(\sum \ln x_i - \sum \ln y_i\right)\right\}$, độc lập với $\alpha > 0 \iff \sum \ln x_i = \sum \ln y_i$. Theo KQ-2, $\mathbf{T}(\mathbf{X}) = \left(X_{(1)}, \sum_{i=1}^n \ln X_i\right)$ là **thống kê đủ tối tiểu**.
* **Tính đầy đủ:** Đặt $U = X_{(1)}$ và $D = \sum_{i=1}^n \ln(X_i / X_{(1)})$. Vì $(U, D)$ là song ánh của $\mathbf{T}(\mathbf{X})$ và $U \perp\!\!\!\perp D$, giả sử $\mathbb{E}_{\theta, \alpha}[g(U, D)] = 0$ với mọi $\theta, \alpha > 0$.
  **Bước (i), cố định $\alpha$, dùng KQ-4C:** viết $G(u;\alpha)=E_\alpha[g(u,D)]$. Vì $D\perp X_{(1)}$ và $X_{(1)}$ có mật độ $n\alpha\theta^{n\alpha}u^{-n\alpha-1}$ trên $[\theta,\infty)$:
  $$\int_\theta^\infty G(u;\alpha)\,u^{-n\alpha-1}\,du=0\quad\forall\theta>0\ \Rightarrow\ G(\theta;\alpha)=0\ \text{h.k.n. }\theta.$$
  **Bước (ii), KQ-4B:** với $u$ cố định, $G(u;\alpha)=\int_0^\infty g(u,d)\frac{\alpha^{n-1}}{\Gamma(n-1)}d^{n-2}e^{-\alpha d}\,dd=0$ với mọi $\alpha>0$, là biến đổi Laplace của $g(u,d)d^{n-2}$. Theo tính duy nhất, $g(u,d)=0$ h.k.n. Vậy $\mathbf T$ **đầy đủ**.

**3. Ước lượng Điểm (Profile MLE) & UMVUE**
* **MLE:** Với mọi $\alpha > 0$, $\theta^{n\alpha}$ đồng biến theo $\theta$ trên $(0, x_{(1)}] \implies \hat{\theta}_{\text{MLE}} = X_{(1)}$. Thay vào log-likelihood:
  $$\ell_p(\alpha) = n\ln\alpha + n\alpha\ln X_{(1)} - (\alpha + 1)\sum_{i=1}^n \ln X_i \implies \ell_p'(\alpha) = \frac{n}{\alpha} - \sum_{i=1}^n \ln\left(\frac{X_i}{X_{(1)}}\right) = 0 \implies \hat{\alpha}_{\text{MLE}} = \frac{n}{D}$$
* **UMVUE cho $\alpha$ (với $n > 2$):** Vì $D \sim \operatorname{Gamma}(n - 1, \alpha) \implies \mathbb{E}[D^{-1}] = \frac{\alpha}{n - 2}$. Do $D$ là hàm của thống kê đủ–đầy đủ $\mathbf{T}$, theo KQ-6, $\hat{\alpha}_{\text{UMVUE}} = \frac{n - 2}{D}$.
* **UMVUE cho $\theta$:** chỉ xét khi giới hạn $\alpha>1/n$ (nếu $n\alpha\le1$ thì $E X_{(1)}=\infty$, không tồn tại ước lượng không chệch dựa trên $X_{(1)}$). Với $\alpha>1/n$, từ $\mathbb{E}[X_{(1)}] = \frac{n\alpha}{n\alpha - 1}\theta$ và $X_{(1)} \perp\!\!\!\perp D$:
  $$\mathbb{E}\left[ \left(1 - \frac{D}{n(n - 1)}\right) X_{(1)} \right] = \left(1 - \frac{\mathbb{E}[D]}{n(n - 1)}\right)\mathbb{E}[X_{(1)}] = \left(1 - \frac{(n - 1)/\alpha}{n(n - 1)}\right) \frac{n\alpha}{n\alpha - 1}\theta = \left(\frac{n\alpha - 1}{n\alpha}\right)\frac{n\alpha}{n\alpha - 1}\theta = \theta$$
  Theo KQ-6, $\hat{\theta}_{\text{UMVUE}} = \left(1 - \frac{D}{n(n - 1)}\right) X_{(1)}$ là UMVUE duy nhất của $\theta$.

---

### 2.2.4. Phân phối $\operatorname{Power}(\alpha, \beta)$ — Shape $\alpha > 0$, Cận trên $\beta > 0$

**1. Đặc trưng cơ bản & Biến đổi**
* **PDF & CDF:** $f(x \mid \alpha, \beta) = \frac{\alpha x^{\alpha - 1}}{\beta^\alpha} \mathbf{1}_{(0, \beta]}(x)$; $F(x \mid \alpha, \beta) = \left(\frac{x}{\beta}\right)^\alpha$ ($0 < x \le \beta$).
* **Liên hệ biến đổi:** $Y_i = \ln\left(\frac{\beta}{X_i}\right) \overset{\text{iid}}{\sim} \operatorname{Exponential}(\alpha)$. Suy ra $D = \sum_{i=1}^n \ln\left(\frac{X_{(n)}}{X_i}\right) \sim \operatorname{Gamma}(n - 1, \alpha)$, và $X_{(n)} \perp\!\!\!\perp D$.

**2. Hệ Thống kê & Ước lượng**
* **Hàm hợp lý:**
  $$L(\alpha, \beta \mid \mathbf{x}) = \alpha^n \beta^{-n\alpha} \exp\left\{ (\alpha - 1)\sum_{i=1}^n \ln x_i \right\} \mathbf{1}_{\{x_{(n)} \le \beta\}} \mathbf{1}_{\{x_{(1)} > 0\}}$$
* **Hệ thống kê:** $\mathbf{T}(\mathbf{X}) = \left(X_{(n)}, \sum_{i=1}^n \ln X_i\right)$ là thống kê **đủ, đủ tối tiểu và đầy đủ** (đủ: KQ-1; tối tiểu: KQ-2 bước 1 cho $X_{(n)}$ rồi hàm mũ đơn ánh cho $\sum\ln x_i$; đầy đủ: KQ-4C theo $\beta$ rồi KQ-4B theo $\alpha$, giống Pareto).
* **MLE:** Trên miền $\beta \ge x_{(n)}$, $\beta^{-n\alpha}$ nghịch biến theo $\beta \implies \hat{\beta}_{\text{MLE}} = X_{(n)}$. Thay vào profile likelihood suy ra $\hat{\alpha}_{\text{MLE}} = \frac{n}{D} = \frac{n}{\sum_{i=1}^n \ln(X_{(n)} / X_i)}$.
* **UMVUE:**
  * $\hat{\alpha}_{\text{UMVUE}} = \frac{n - 2}{D}$ ($n > 2$).
  * Vì $\mathbb{E}[X_{(n)}] = \frac{n\alpha}{n\alpha + 1}\beta$ và $X_{(n)} \perp\!\!\!\perp D \implies \mathbb{E}\left[\left(1 + \frac{D}{n(n-1)}\right)X_{(n)}\right] = \left(1 + \frac{1}{n\alpha}\right)\frac{n\alpha}{n\alpha + 1}\beta = \beta \implies \hat{\beta}_{\text{UMVUE}} = \left(1 + \frac{D}{n(n - 1)}\right)X_{(n)}$.

---

### 2.2.5. Phân phối $\operatorname{Exponential}(\theta, \lambda)$ Dịch chuyển — Cận dưới $\theta \in \mathbb{R}$, Rate $\lambda > 0$

**1. Đặc trưng & Hệ thống kê**
* **PDF:** $f(x \mid \theta, \lambda) = \lambda e^{-\lambda(x - \theta)} \mathbf{1}_{[\theta, \infty)}(x)$.
* **Hàm hợp lý:**
  $$L(\theta, \lambda \mid \mathbf{x}) = \lambda^n \exp\left\{ -\lambda \sum_{i=1}^n x_i + n\lambda\theta \right\} \mathbf{1}_{\{\theta \le x_{(1)}\}}$$
* **Hệ thống kê:** $\mathbf{T}(\mathbf{X}) = \left(X_{(1)}, \sum_{i=1}^n X_i\right)$ là thống kê **đủ, đủ tối tiểu và đầy đủ** (tương đương qua phép lấy logarit với $\operatorname{Pareto}(e^\theta, \lambda)$).
* **Phân phối thành phần:** $X_{(1)} \sim \operatorname{Exponential}(\theta, n\lambda)$ có $\mathbb{E}[X_{(1)}] = \theta + \frac{1}{n\lambda}$; $D = \sum_{i=1}^n (X_i - X_{(1)}) \sim \operatorname{Gamma}(n - 1, \lambda)$ và $X_{(1)} \perp\!\!\!\perp D$.

**2. Ước lượng Điểm (MLE) & UMVUE**
* **MLE:** Với mọi $\lambda > 0$, $e^{n\lambda\theta}$ đồng biến theo $\theta$ trên $(-\infty, x_{(1)}] \implies \hat{\theta}_{\text{MLE}} = X_{(1)}$. Thay vào suy ra $\hat{\lambda}_{\text{MLE}} = \frac{n}{\sum_{i=1}^n (X_i - X_{(1)})} = \frac{n}{D}$.
* **UMVUE:**
  * Cho $\lambda$ ($n > 2$): $\hat{\lambda}_{\text{UMVUE}} = \frac{n - 2}{D}$.
  * Cho $\theta$ ($n \ge 2$): $\mathbb{E}\left[X_{(1)} - \frac{D}{n(n - 1)}\right] = \left(\theta + \frac{1}{n\lambda}\right) - \frac{(n - 1)/\lambda}{n(n - 1)} = \theta \implies \hat{\theta}_{\text{UMVUE}} = X_{(1)} - \frac{D}{n(n - 1)}$.

---

## 2.3. HỌ VỊ TRÍ - TỈ LỆ & KỸ THUẬT RÚT GỌN NÂNG CAO

### 2.3.1. Phân phối $\operatorname{Laplace}(\mu, b)$ — Location $\mu \in \mathbb{R}$, Scale $b > 0$

* **PDF:** $f(x \mid \mu, b) = \frac{1}{2b} \exp\left\{-\frac{|x - \mu|}{b}\right\}$, $x \in \mathbb{R}$.
* **Trường hợp 1: $\mu$ đã biết, $b > 0$ chưa biết (Quy về Họ hàm mũ chính quy):**
  * Vì $Y_i = |X_i - \mu| \overset{\text{iid}}{\sim} \operatorname{Exponential}(\text{rate } = 1/b)$, ta có $T = \sum_{i=1}^n |X_i - \mu| \sim \operatorname{Gamma}(n, 1/b)$ là thống kê **đủ, đầy đủ và đủ tối tiểu**.
  * **Score & Fisher:** $U_n(b) = -\frac{n}{b} + \frac{T}{b^2}$, $I_n(b) = \frac{n}{b^2}$.
  * **MLE & UMVUE:** $\hat{b}_{\text{MLE}} = \frac{T}{n}$ (UMVUE và **đạt CRLB** cho $b$, vì $\operatorname{Var}(T/n) = \frac{b^2}{n} = \frac{1}{I_n(b)}$). Với tham số $b^2 = \frac{1}{2}\operatorname{Var}(X)$, $\mathbb{E}[T^2] = n(n+1)b^2 \implies \widehat{b^2}_{\text{UMVUE}} = \frac{T^2}{n(n+1)}$ (**không đạt CRLB**).
  * **Đổi tham số $\theta=b^2$ (KQ-7 mục 6):** $I_n(\theta)=I_n(b)/(2b)^2=\frac{n}{4\theta^2}$.
* **Trường hợp 2: $b$ đã biết, $\mu \in \mathbb{R}$ chưa biết (Không thuộc họ hàm mũ):**
  * **Thống kê đủ tối tiểu:** Xét tỉ số $\frac{f(\mathbf{x} \mid \mu)}{f(\mathbf{y} \mid \mu)} = \exp\left\{\frac{1}{b}\left(\sum |y_{(i)} - \mu| - \sum |x_{(i)} - \mu|\right)\right\}$. Tỉ số này độc lập với $\mu \in \mathbb{R}$ khi và chỉ khi hai hàm tuyến tính từng đoạn $\sum |x_{(i)} - \mu|$ và $\sum |y_{(i)} - \mu|$ có cùng tập hợp các điểm gãy (điểm không khả vi) kèm bội số (KQ-2, công cụ điểm gãy), tức $(x_{(1)}, \dots, x_{(n)}) = (y_{(1)}, \dots, y_{(n)})$. Vậy vector thống kê thứ tự $\mathbf{T}(\mathbf{X}) = (X_{(1)}, \dots, X_{(n)})$ là **thống kê đủ tối tiểu** (không giảm được số chiều, KQ-3 mục 8).
  * **Thống kê phụ:** Vì $X_i = \mu + b Z_i$ với $Z_i \sim \operatorname{Laplace}(0, 1)$, mọi sai lệch $X_i - \bar{X}$ hoặc $X_{(n)} - X_{(1)}$ đều là **thống kê phụ** đối với $\mu \implies \mathbf{T}(\mathbf{X})$ **không đầy đủ** (KQ-4).
  * **MLE:** Cực tiểu hóa $\sum_{i=1}^n |X_i - \mu| \implies \hat{\mu}_{\text{MLE}} = \operatorname{Median}(X_1, \dots, X_n)$.

### 2.3.2. Cấu trúc Bất biến Vị trí – Tỉ lệ (Location-Scale Invariance)

Cho mô hình $X_i = \mu + \sigma Z_i$ ($i = 1, \dots, n$) với $Z_1, \dots, Z_n \overset{\text{iid}}{\sim} f_0(z)$ hoàn toàn không chứa $(\mu, \sigma)$.

$$
\begin{array}{l|l|l|l}
\hline
\textbf{Mô hình} & \begin{array}{@{}l@{}}\textbf{Phép biến đổi} \\ \textbf{chuẩn hóa}\end{array} & \begin{array}{@{}l@{}}\textbf{Hệ thống kê phụ} \\ \textbf{(Ancillary)}\end{array} & \begin{array}{@{}l@{}}\textbf{Cơ sở triệt tiêu} \\ \textbf{tham số}\end{array} \\
\hline
\textbf{Vị trí (}\boldsymbol{\sigma}\textbf{ biết)} & X_i = \mu + \sigma Z_i & \begin{array}{@{}l@{}}(X_1 - \bar{X}, \dots, X_n - \bar{X}), \\ S^2,\; R = X_{(n)} - X_{(1)}\end{array} & \begin{array}{@{}l@{}}(X_i - \bar{X}) = \sigma(Z_i - \bar{Z}) \\ \text{triệt tiêu }\mu.\end{array} \\
\hline
\textbf{Tỉ lệ (}\boldsymbol{\mu = 0}\textbf{)} & \begin{array}{@{}l@{}}X_i = \sigma Z_i \\ (Z_i > 0)\end{array} & \begin{array}{@{}l@{}}\left(\frac{X_1}{S}, \dots, \frac{X_n}{S}\right), \\ \frac{X_{(1)}}{X_{(n)}}\end{array} & \begin{array}{@{}l@{}}\frac{X_i}{S} = \frac{\sigma Z_i}{\sigma \sum Z_j} = \frac{Z_i}{\sum Z_j} \\ \text{triệt tiêu }\sigma.\end{array} \\
\hline
\textbf{Vị trí – Tỉ lệ} & X_i = \mu + \sigma Z_i & \begin{array}{@{}l@{}}\mathbf{W} = \left(\frac{X_1 - \bar{X}}{S}, \dots, \frac{X_n - \bar{X}}{S}\right), \\ \frac{X_{(n)} - X_{(1)}}{S}\end{array} & \begin{array}{@{}l@{}}W_i = \frac{\sigma(Z_i - \bar{Z})}{\sigma S_Z} = \frac{Z_i - \bar{Z}}{S_Z} \\ \text{triệt tiêu cả }\mu, \sigma.\end{array} \\
\hline
\end{array}
$$

* **Hệ quả từ Basu (KQ-5):** Nếu mô hình sở hữu một thống kê đủ–đầy đủ $T(\mathbf{X})$ (ví dụ: $\bar{X}$ cho $\mu$ trong $N(\mu,\sigma^2)$; $S = \sum X_i$ cho $\lambda$ trong $\operatorname{Gamma}(a, \lambda)$; $X_{(n)}$ cho $\theta$ trong $U(0, \theta)$), thì $T(\mathbf{X})$ **độc lập ngẫu nhiên tuyệt đối** với toàn bộ vector thống kê phụ tương ứng ở bảng trên.

### 2.3.3. Quy trình Giải tích UMVUE cho Hàm Xác suất & Kỳ vọng Cục bộ

Để tìm UMVUE cho $g(\theta) = \mathbb{E}_\theta[h(X_1)]$ (đặc biệt là xác suất $g(\theta) = P_\theta(X_1 \in A)$) khi đã biết thống kê đủ–đầy đủ $T(\mathbf{X})$:

1. **Khởi tạo ước lượng thô:** Đặt $W = h(X_1)$ (hoặc $W = \mathbf{1}_{\{X_1 \in A\}}$). Rõ ràng $\mathbb{E}_\theta[W] = g(\theta)$.
2. **Chiếu Rao–Blackwell:** Theo KQ-6, UMVUE duy nhất là $\phi(T) = \mathbb{E}[W \mid T]$.
3. **Kỹ thuật tính $\mathbb{E}[h(X_1) \mid T = t]$:**
   * **Cách A (Biến đổi Basu — dùng cho họ Tỉ lệ/Vị trí liên tục):** Biểu diễn $X_1$ qua $T$ và một thống kê phụ $A$ (ví dụ $X_1 = T \cdot \frac{X_1}{T}$ trong Gamma/Uniform, hoặc $X_1 = \bar{X} + S \cdot \frac{X_1 - \bar{X}}{S}$ trong Normal). Vì $T \perp\!\!\!\perp A$ theo KQ-5:
     $$\mathbb{E}[h(X_1) \mid T = t] = \mathbb{E}[h(\psi(t, A)) \mid T = t] = \mathbb{E}[h(\psi(t, A))]$$
     *(Ví dụ: Với $X_i \sim \operatorname{Exp}(\lambda)$, ước lượng $P(X_1 > c) = e^{-\lambda c}$. Ta có $T = \sum X_i$ đủ–đầy đủ, $A = \frac{X_1}{T} \sim \operatorname{Beta}(1, n-1)$ là thống kê phụ nên $T \perp\!\!\!\perp A$. Do đó $\phi(t) = P(t A > c \mid T = t) = P(A > c/t) = \left(1 - \frac{c}{t}\right)^{n-1} \mathbf{1}_{\{t > c\}}$).*
   * **Cách B (Phân phối có điều kiện rời rạc, KQ-1):** Với $T = \sum_{i=1}^n X_i$, dùng tính chất cộng tính của các phân phối độc lập ($S_{-1} = \sum_{i=2}^n X_i$):
     $$P(X_1 = x_1 \mid T = t) = \frac{P_\theta(X_1 = x_1) \cdot P_\theta(S_{-1} = t - x_1)}{P_\theta(T = t)}$$
     *(Ví dụ: Với $X_i \sim \operatorname{Binomial}(m, p)$, ước lượng $P(X_1 = k) = \binom{m}{k}p^k(1-p)^{m-k}$. Thống kê đủ–đầy đủ $T = \sum_{i=1}^n X_i \sim \operatorname{Binomial}(nm, p)$ và $S_{-1} \sim \operatorname{Binomial}((n-1)m, p)$, suy ra phân phối siêu bội: $\phi(T) = P(X_1 = k \mid T) = \frac{\binom{m}{k}\binom{(n-1)m}{T - k}}{\binom{nm}{T}}$).*

---

# MODULE 3: CÁC MÔ HÌNH ĐẶC BIỆT, TÍNH CHẤT TIỆM CẬN & KỸ THUẬT GIẢI TÍCH BỔ SUNG

> [!obs] Phạm vi Mô-đun
> Mô-đun này hoàn thiện các mô hình phân phối, kỹ thuật ước lượng và công cụ đánh giá chưa xuất hiện ở Module 1 và Module 2:
> 1. Các phân phối còn lại: $\operatorname{Binomial}(m, p)$, $\operatorname{Beta}(a, b)$, $\operatorname{Gamma}(a, \lambda)$ khi chưa biết $a$ hoặc chưa biết cả $(a, \lambda)$, $\operatorname{Weibull}(k, s)$ hai tham số, $\operatorname{Poisson}$ bị cắt tại $0$, $\operatorname{Rayleigh}(\sigma)$, $\operatorname{LogNormal}(\mu, \sigma^2)$, $\operatorname{Geometric}(p)$.
> 2. Mô hình Hồi quy tuyến tính chuẩn qua gốc tọa độ & Mô hình Competing Exponentials.
> 3. Ước lượng Bayes và Họ tiên nghiệm liên hợp (Conjugate Priors).
> 4. Tính vững (Consistency), Phương pháp Delta (Delta Method), Ước lượng tuyến tính không chệch tối ưu (BLUE), bảng UMVUE và MOM.
> 5. Họ rời rạc trị tuyệt đối & Đồng nhất thức Poisson tổng quát.

---

## 3.1. CÁC PHÂN PHỐI VÀ TRƯỜNG HỢP THAM SỐ BỔ SUNG

### 3.1.1. Phân phối $\operatorname{Binomial}(m, p)$ — Số phép thử $m \in \mathbb{N}^*$ biết, $p \in (0, 1)$ chưa biết

**1. Đặc trưng cơ bản & Moment**
* **PMF:** $P(X = x \mid p) = \binom{m}{x} p^x (1 - p)^{m - x} \mathbf{1}_{\{0, 1, \dots, m\}}(x)$.
* **Moment:** $\mathbb{E}[X] = mp$, $\operatorname{Var}(X) = mp(1 - p)$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$P(X = x \mid p) = \binom{m}{x} \mathbf{1}_{\{0, \dots, m\}}(x) \exp\left\{ x \ln\left(\frac{p}{1 - p}\right) + m\ln(1 - p) \right\}$$
* **Tham số hóa:** $t(x) = x$, $\eta(p) = \ln\frac{p}{1 - p}$, $B(\eta) = m\ln(1 + e^\eta)$, $h(x) = \binom{m}{x}\mathbf{1}_{\{0, \dots, m\}}(x)$.
* **Kết luận thống kê:** Với $p \in (0, 1)$, $\mathcal{N} = \mathbb{R}$ (tập mở), nên $T(\mathbf{X}) = S = \sum_{i=1}^n X_i \sim \operatorname{Binomial}(nm, p)$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3).

**3. Hợp lý, Score & Lượng tin Fisher**
* **Log-likelihood:** $\ell(p) = S\ln p + (nm - S)\ln(1 - p) + \sum_{i=1}^n \ln\binom{m}{X_i}$.
* **Score:** $U_n(p) = \frac{S}{p} - \frac{nm - S}{1 - p} = \frac{S - nmp}{p(1 - p)} = \frac{nm}{p(1 - p)}\left(\frac{\bar{X}}{m} - p\right)$.
* **Fisher Information:** $I_n(p) = \frac{nm}{p(1 - p)}$.

**4. Ước lượng Điểm, UMVUE & Kiểm tra CRLB**
* **MLE & MOM:** $\hat{p}_{\text{MLE}} = \hat{p}_{\text{MOM}} = \frac{S}{nm} = \frac{\bar{X}}{m}$.
* **UMVUE cho $p$:** $\hat{p}_{\text{UMVUE}} = \frac{S}{nm}$, phương sai $\frac{p(1 - p)}{nm} = \frac{1}{I_n(p)}$, **đạt CRLB**.
* **UMVUE cho xác suất cục bộ $g(p) = P_p(X_1 = k) = \binom{m}{k} p^k (1 - p)^{m - k}$ (với $0 \le k \le m$):**
  * Đặt ước lượng thô $W = \mathbf{1}_{\{X_1 = k\}}$, có $\mathbb{E}_p[W] = g(p)$.
  * Chiếu Rao–Blackwell qua thống kê đủ–đầy đủ $S$: vì $X_1 \sim \operatorname{Bin}(m, p)$ độc lập với $S_{-1} = \sum_{i=2}^n X_i \sim \operatorname{Bin}((n-1)m, p)$, phân phối có điều kiện là phân phối Siêu bội (Hypergeometric):
    $$\phi(S) = P(X_1 = k \mid S) = \frac{\binom{m}{k} \binom{(n - 1)m}{S - k}}{\binom{nm}{S}}$$
    *(quy ước $\binom{a}{b} = 0$ nếu $b < 0$ hoặc $b > a$)*.
  * Theo KQ-6, $\phi(S)$ là UMVUE duy nhất của $P_p(X_1 = k)$. Vì phi tuyến theo $S$ (khi $m \ge 2$), ước lượng này **không đạt CRLB**.

---

### 3.1.2. Phân phối $\operatorname{Beta}(a, b)$ — Hai tham số $a > 0, b > 0$ chưa biết

**1. Đặc trưng cơ bản & Moment**
* **PDF:** $f(x \mid a, b) = \frac{x^{a - 1}(1 - x)^{b - 1}}{B(a, b)} \mathbf{1}_{(0, 1)}(x)$, với $B(a, b) = \frac{\Gamma(a)\Gamma(b)}{\Gamma(a + b)}$.
* **Moment:** $\mathbb{E}[X^r] = \frac{B(a + r, b)}{B(a, b)}$ ($r > -a$). Đặc biệt: $\mathbb{E}[X] = \frac{a}{a + b}$, $\operatorname{Var}(X) = \frac{ab}{(a + b)^2(a + b + 1)}$.

**2. Định dạng Họ & Hệ Thống kê**
* **Biến đổi chính tắc:**
  $$f(x \mid a, b) = \mathbf{1}_{(0, 1)}(x) \exp\big\{ (a - 1)\ln x + (b - 1)\ln(1 - x) - \ln B(a, b) \big\}$$
* **Tham số hóa:** $\mathbf{t}(x) = (\ln x, \ln(1 - x))^\top$, $\eta_1 = a - 1$, $\eta_2 = b - 1$, $B(\eta) = \ln B(a, b)$ (hàm Beta), $h(x) = \mathbf{1}_{(0, 1)}(x)$.
* **Kết luận thống kê:** Khi $(a, b) \in (0, \infty)^2$, $\mathcal{N} = (-1, \infty)^2$ là tập mở 2-chiều trong $\mathbb{R}^2$. Do đó $\mathbf{T}(\mathbf{X}) = \left(\sum_{i=1}^n \ln X_i, \, \sum_{i=1}^n \ln(1 - X_i)\right)$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3).

**3. Hợp lý, Score Vector & Phương trình MLE**
* Đặt $T_1 = \sum_{i=1}^n \ln X_i$, $T_2 = \sum_{i=1}^n \ln(1 - X_i)$, hàm digamma $\psi(z) = \frac{d}{dz}\ln\Gamma(z)$ và trigamma $\psi_1(z) = \psi'(z)$.
* **Log-likelihood:** $\ell(a, b) = (a - 1)T_1 + (b - 1)T_2 - n\ln\Gamma(a) - n\ln\Gamma(b) + n\ln\Gamma(a + b)$.
* **Score Vector & Hệ phương trình MLE:**
  $$\begin{cases} U_a = T_1 - n[\psi(a) - \psi(a + b)] = 0 \\ U_b = T_2 - n[\psi(b) - \psi(a + b)] = 0 \end{cases} \iff \begin{cases} \psi(\hat{a}) - \psi(\hat{a} + \hat{b}) = \frac{1}{n}\sum_{i=1}^n \ln X_i \\ \psi(\hat{b}) - \psi(\hat{a} + \hat{b}) = \frac{1}{n}\sum_{i=1}^n \ln(1 - X_i) \end{cases}$$
* **Ma trận Fisher:**
  $$\mathbf{I}_n(a, b) = n \begin{pmatrix} \psi_1(a) - \psi_1(a + b) & -\psi_1(a + b) \\ -\psi_1(a + b) & \psi_1(b) - \psi_1(a + b) \end{pmatrix}$$

---

### 3.1.3. Phân phối $\operatorname{Gamma}(a, \lambda)$ — Các trường hợp mở rộng

**1. Trường hợp $\lambda > 0$ biết, Shape $a > 0$ chưa biết (REF 1 tham số)**
* **Dạng mũ:** $f(x\mid a)=\dfrac{e^{-\lambda x}}{x}\mathbf 1_{(0,\infty)}(x)\exp\{a\ln x-[\ln\Gamma(a)-a\ln\lambda]\}$; $t(x)=\ln x$, $\eta=a\in(0,\infty)$, $B(a)=\ln\Gamma(a)-a\ln\lambda$, $h(x)=e^{-\lambda x}/x$.
* **Thống kê:** $T(\mathbf{X}) = \sum_{i=1}^n \ln X_i$ là thống kê **đủ, đầy đủ và đủ tối tiểu** (KQ-3).
* **Score, Fisher & MLE:**
  $$U_n(a) = n\ln\lambda - n\psi(a) + \sum_{i=1}^n \ln X_i, \qquad I_n(a) = n\psi_1(a) > 0, \qquad \psi(\hat{a}_{\text{MLE}}) = \ln\lambda + \frac{1}{n}\sum_{i=1}^n \ln X_i$$
  Vì $\ell''(a) = -n\psi_1(a) < 0$, $\hat{a}_{\text{MLE}}$ là cực đại toàn cục duy nhất.

**2. Trường hợp cả $a > 0, \lambda > 0$ đều chưa biết (REF 2 tham số)**
* **Dạng mũ:** $f(x \mid a, \lambda) = \frac{1}{x}\mathbf{1}_{(0, \infty)}(x) \exp\{ a\ln x - \lambda x - [\ln\Gamma(a) - a\ln\lambda] \}$.
* **Thống kê:** $\mathbf{T}(\mathbf{X}) = \left(\sum_{i=1}^n \ln X_i, \, \sum_{i=1}^n X_i\right)$ là thống kê **đủ, đầy đủ và đủ tối tiểu** vì $\mathcal{N} = (0, \infty) \times (-\infty, 0)$ mở trong $\mathbb{R}^2$ (KQ-3).
* **Profile MLE:** Từ $U_\lambda = \frac{na}{\lambda} - S = 0 \implies \hat{\lambda}(a) = \frac{a}{\bar{X}}$. Thay vào $U_a = 0$ thu được phương trình 1 biến:
  $$\ln\hat{a}_{\text{MLE}} - \psi(\hat{a}_{\text{MLE}}) = \ln\bar{X} - \frac{1}{n}\sum_{i=1}^n \ln X_i, \qquad \hat{\lambda}_{\text{MLE}} = \frac{\hat{a}_{\text{MLE}}}{\bar{X}}$$
* **Ma trận Fisher:**
  $$\mathbf{I}_n(a, \lambda) = n \begin{pmatrix} \psi_1(a) & -1/\lambda \\ -1/\lambda & a/\lambda^2 \end{pmatrix}$$

---

### 3.1.4. Phân phối $\operatorname{Weibull}(k, s)$ — Cả $k > 0, s > 0$ chưa biết & Thống kê phụ

* **Không thuộc Họ hàm mũ:** Khi $k$ chưa biết, số hạng $x^k$ chứa tích tương tác phi tuyến giữa tham số $k$ và dữ liệu $x$, không tách được thành dạng $\sum \eta_j(k,s) t_j(x)$.
* **Profile MLE:** Từ $U_s = 0 \implies \hat{s}(k) = \left(\frac{1}{n}\sum_{i=1}^n X_i^k\right)^{1/k}$. Thay vào $U_k = 0$:
  $$\frac{1}{\hat{k}_{\text{MLE}}} + \frac{1}{n}\sum_{i=1}^n \ln X_i - \frac{\sum_{i=1}^n X_i^{\hat{k}_{\text{MLE}}} \ln X_i}{\sum_{i=1}^n X_i^{\hat{k}_{\text{MLE}}}} = 0$$
* **Cấu trúc Thống kê phụ (Ancillary):** Đặt $Z_i = (X_i / s)^k \overset{\text{iid}}{\sim} \operatorname{Exp}(1)$. Khi đó:
  $$Y_i = \ln X_i = \ln s + \frac{1}{k}\ln Z_i = \mu + \sigma W_i$$
  với $\mu = \ln s \in \mathbb{R}$, $\sigma = \frac{1}{k} > 0$, và $W_i = \ln Z_i$ có phân phối giá trị cực trị chuẩn (không chứa $k, s$). Do đó $(Y_1, \dots, Y_n)$ là **mô hình vị trí – tỉ lệ chuẩn tắc**:
  * Khi $k$ biết ($\sigma=1/k$ biết, $\mu=\ln s$ chưa biết): $Y_i-\bar Y=\ln\!\big(X_i/\tilde X_g\big)$ ($\tilde X_g$ là trung bình hình học) và $Y_i-Y_n=\ln(X_i/X_n)$ là thống kê phụ đối với $s$.
  * Khi cả $k,s$ chưa biết: $\dfrac{Y_i-\bar Y}{S_Y}$ và $\dfrac{Y_{(n)}-Y_{(1)}}{S_Y}$ là thống kê phụ đối với $(k,s)$ (KQ-5).

---

### 3.1.5. Phân phối $\operatorname{Poisson}(\lambda)$ bị cắt tại $0$ (Zero-Truncated Poisson)

* **PMF:** $P(Y = y \mid \lambda) = \frac{e^{-\lambda}\lambda^y / y!}{1 - e^{-\lambda}} \mathbf{1}_{\{1, 2, \dots\}}(y) = \frac{1}{y!}\mathbf{1}_{\mathbb{N}^*}(y) \exp\big\{ y\ln\lambda - [\lambda + \ln(1 - e^{-\lambda})] \big\}$, $\lambda > 0$.
* **Moment:**
  $$\mathbb{E}[Y] = \sum_{y=1}^\infty y \frac{e^{-\lambda}\lambda^y / y!}{1 - e^{-\lambda}} = \frac{\lambda}{1 - e^{-\lambda}}, \qquad \mathbb{E}[Y^2] = \frac{\lambda + \lambda^2}{1 - e^{-\lambda}}, \qquad \operatorname{Var}(Y) = \frac{\lambda(1 - e^{-\lambda} - \lambda e^{-\lambda})}{(1 - e^{-\lambda})^2}$$
* **Hệ thống kê:** Thuộc REF 1 tham số với $\eta(\lambda) = \ln\lambda \in \mathbb{R}$. Thống kê $S = \sum_{i=1}^n Y_i$ là **đủ, đầy đủ và đủ tối tiểu** (KQ-3).
* **MLE & MOM:** Giải $\frac{\hat{\lambda}}{1 - e^{-\hat{\lambda}}} = \bar{Y}$ (với $\bar{Y} > 1$, nghiệm tồn tại duy nhất vì hàm $h(\lambda) = \frac{\lambda}{1 - e^{-\lambda}}$ đồng biến nghiêm ngặt từ $1$ đến $\infty$).

---

### 3.1.6. Bảng Tổng Hợp Các Phân Phối Phụ Trợ (Auxiliary Distributions)

$$
\begin{array}{l|l|l|l}
\hline
\textbf{Phân phối} & \begin{array}{@{}l@{}}\textbf{Mật độ /} \\ \textbf{Khối xác suất}\end{array} & \begin{array}{@{}l@{}}\textbf{Moment} \\ (\mathbb{E}[X], \operatorname{Var}(X))\end{array} & \begin{array}{@{}l@{}}\textbf{Phép biến đổi \&} \\ \textbf{Hệ thống kê đủ–đầy đủ}\end{array} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\chi^2_\nu} \\ (\nu > 0)\end{array} & \begin{array}{@{}l@{}}\frac{1}{2^{\nu/2}\Gamma(\nu/2)} x^{\nu/2 - 1} e^{-x/2} \\ \cdot \mathbf{1}_{(0,\infty)}(x)\end{array} & \begin{array}{@{}l@{}}\mathbb{E}[X] = \nu, \\ \operatorname{Var}(X) = 2\nu\end{array} & \begin{array}{@{}l@{}}\text{Là trường hợp riêng} \\ \operatorname{Gamma}(\nu/2, \text{rate} = 1/2).\end{array} \\
\hline
\boldsymbol{\operatorname{LogNormal}(\mu, v)} & \begin{array}{@{}l@{}}\frac{1}{x\sqrt{2\pi v}} \exp\left\{-\frac{(\ln x - \mu)^2}{2v}\right\} \\ \cdot \mathbf{1}_{(0,\infty)}(x)\end{array} & \begin{array}{@{}l@{}}\mathbb{E}[X^r] = e^{r\mu + r^2 v / 2}; \\ \mathbb{E}[X] = e^{\mu + v/2}, \\ \operatorname{Var}(X) = (e^v - 1)e^{2\mu + v}\end{array} & \begin{array}{@{}l@{}}Y = \ln X \sim N(\mu, v). \\ \text{Thống kê đủ–đầy đủ:} \\ \left(\sum \ln X_i, \sum (\ln X_i)^2\right).\end{array} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Rayleigh}(\sigma)} \\ (\sigma > 0)\end{array} & \begin{array}{@{}l@{}}\frac{x}{\sigma^2} e^{-x^2 / (2\sigma^2)} \\ \cdot \mathbf{1}_{(0,\infty)}(x)\end{array} & \begin{array}{@{}l@{}}\mathbb{E}[X] = \sigma\sqrt{\frac{\pi}{2}}, \\ \operatorname{Var}(X) = \frac{4 - \pi}{2}\sigma^2\end{array} & \begin{array}{@{}l@{}}Y = X^2 \sim \operatorname{Exp}(\text{rate} = \frac{1}{2\sigma^2}). \\ \text{Thống kê đủ–đầy đủ: } T = \sum X_i^2. \\ \hat{\sigma}^2_{\text{MLE}} = \frac{T}{2n}\text{ (UMVUE, đạt CRLB)}.\end{array} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Geometric}(p)} \\ (x \ge 1)\end{array} & \begin{array}{@{}l@{}}p(1 - p)^{x - 1} \\ \cdot \mathbf{1}_{\{1, 2, \dots\}}(x)\end{array} & \begin{array}{@{}l@{}}\mathbb{E}[X] = \frac{1}{p}, \\ \operatorname{Var}(X) = \frac{1 - p}{p^2}\end{array} & \begin{array}{@{}l@{}}S = \sum X_i \sim \operatorname{NB}(n, p)\text{ trên }\{n, n+1, \dots\}. \\ \hat{p}_{\text{MLE}} = \frac{n}{S}; \\ \hat{p}_{\text{UMVUE}} = \frac{n - 1}{S - 1}\ (n > 1).\end{array} \\
\hline
\boldsymbol{\operatorname{Cauchy}(x_0, \gamma)} & \begin{array}{@{}l@{}}\frac{1}{\pi \gamma \left[1 + \left(\frac{x - x_0}{\gamma}\right)^2\right]}, \\ x \in \mathbb{R}\end{array} & \begin{array}{@{}l@{}}\text{Không tồn tại} \\ \mathbb{E}[X]\text{ và }\operatorname{Var}(X)\end{array} & \begin{array}{@{}l@{}}\text{Thống kê đủ tối tiểu là thống kê thứ tự} \\ (X_{(1)}, \dots, X_{(n)}); \\ \text{không đầy đủ (họ vị trí – tỉ lệ)}.\end{array} \\
\hline
\end{array}
$$

---

## 3.2. CÁC MÔ HÌNH CẤU TRÚC ĐẶC BIỆT

### 3.2.1. Hồi quy Tuyến tính Chuẩn qua Gốc Tọa độ

**1. Mô hình & Phân phối**
* $Y_i = \beta x_i + \varepsilon_i$ ($i = 1, \dots, n$), với $\varepsilon_i \overset{\text{iid}}{\sim} N(0, \sigma^2)$, $x_i$ là hằng số đã biết thỏa $C = \sum_{i=1}^n x_i^2 > 0$.
* Đặt $A = \sum_{i=1}^n x_i Y_i$, $B = \sum_{i=1}^n Y_i^2$, $C = \sum_{i=1}^n x_i^2$, $v = \sigma^2$.

**2. Định dạng Họ & Hệ Thống kê**
* **Hàm mật độ đồng thời:**
  $$f(\mathbf{y} \mid \beta, v) = (2\pi v)^{-n/2} \exp\left\{ -\frac{1}{2v}\sum_{i=1}^n (y_i - \beta x_i)^2 \right\} = (2\pi)^{-n/2} \exp\left\{ \frac{\beta}{v}\sum_{i=1}^n x_i y_i - \frac{1}{2v}\sum_{i=1}^n y_i^2 - \left(\frac{\beta^2 C}{2v} + \frac{n}{2}\ln v\right) \right\}$$
* **Kết luận thống kê:** Thuộc Họ hàm mũ chính quy 2 tham số với $\eta_1 = \frac{\beta}{v}$, $\eta_2 = -\frac{1}{2v}$ trên miền mở $\mathbb{R} \times (-\infty, 0)$. Thống kê $\mathbf{T}(\mathbf{Y}) = \left(\sum_{i=1}^n x_i Y_i, \, \sum_{i=1}^n Y_i^2\right) = (A, B)$ là **đủ, đầy đủ và đủ tối tiểu** (KQ-3).

**3. Hợp lý, Score & Ma trận Fisher**
* **Log-likelihood:** $\ell(\beta, v) = -\frac{n}{2}\ln(2\pi) - \frac{n}{2}\ln v - \frac{1}{2v}(B - 2\beta A + \beta^2 C)$.
* **Score:** $U_\beta = \frac{1}{v}(A - \beta C)$, $U_v = -\frac{n}{2v} + \frac{1}{2v^2}(B - 2\beta A + \beta^2 C)$.
* **Ma trận Fisher:**
  $$\mathbf{I}_n(\beta, v) = \begin{pmatrix} \frac{C}{v} & 0 \\ 0 & \frac{n}{2v^2} \end{pmatrix}$$

**4. Ước lượng Điểm (MLE), Phân phối Mẫu, UMVUE & CRLB**
* **MLE:** $\hat{\beta}_{\text{MLE}} = \frac{A}{C} = \frac{\sum_{i=1}^n x_i Y_i}{\sum_{i=1}^n x_i^2}$; $\hat{v}_{\text{MLE}} = \frac{1}{n}\sum_{i=1}^n (Y_i - \hat{\beta} x_i)^2$.
* **Phân phối mẫu chính xác:**
  1. $\hat{\beta} = \beta + \frac{\sum_{i=1}^n x_i \varepsilon_i}{C} \sim N\left(\beta, \frac{v}{C}\right)$.
  2. Với $n \ge 2$: $\frac{\mathrm{RSS}}{v} = \frac{\sum_{i=1}^n (Y_i - \hat{\beta}x_i)^2}{v} \sim \chi^2_{n-1}$ và $\hat{\beta} \perp\!\!\!\perp \mathrm{RSS}$.
* **UMVUE & CRLB:**
  * Cho $\beta$: $\hat{\beta}_{\text{UMVUE}} = \frac{\sum x_i Y_i}{\sum x_i^2}$, có $\operatorname{Var}(\hat{\beta}) = \frac{v}{C} = [\mathbf{I}_n^{-1}]_{11} \implies$ **đạt CRLB**.
  * Cho $v = \sigma^2$ ($n \ge 2$): $\hat{v}_{\text{UMVUE}} = \frac{\mathrm{RSS}}{n - 1} = \frac{1}{n - 1}\sum_{i=1}^n (Y_i - \hat{\beta}x_i)^2$, có $\operatorname{Var}(\hat{v}_{\text{UMVUE}}) = \frac{2v^2}{n - 1} > \frac{2v^2}{n} = \operatorname{CRLB} \implies$ **không đạt CRLB**.

---

### 3.2.2. Mô hình Rủi ro Cạnh tranh (Competing Exponentials)

**1. Mô hình & Phân phối đồng thời**
* Cho $X \sim \operatorname{Exp}(\lambda)$ độc lập với $Y \sim \operatorname{Exp}(\mu)$ ($\lambda, \mu > 0$). Quan sát cặp $(Z, W)$ với $Z = \min(X, Y)$ và $W = \mathbf{1}_{\{X < Y\}}$.
* **Phân phối:**
  1. $Z \sim \operatorname{Exp}(\lambda + \mu)$.
  2. $P(W = 1) = \int_0^\infty \lambda e^{-\lambda x} P(Y > x) \, dx = \int_0^\infty \lambda e^{-(\lambda + \mu)x} \, dx = \frac{\lambda}{\lambda + \mu}$, $P(W = 0) = \frac{\mu}{\lambda + \mu}$.
  3. $Z \perp\!\!\!\perp W$, nên mật độ/khối đồng thời là:
     $$f_{Z, W}(z, w \mid \lambda, \mu) = \lambda^w \mu^{1 - w} e^{-(\lambda + \mu)z} \mathbf{1}_{(0, \infty)}(z) \mathbf{1}_{\{0, 1\}}(w)$$

**2. Hệ Thống kê & MLE cho mẫu i.i.d. $(Z_1, W_1), \dots, (Z_n, W_n)$**
* Đặt $S_W = \sum_{i=1}^n W_i$ và $S_Z = \sum_{i=1}^n Z_i$.
* **Dạng mũ:** $f_n(\mathbf{z}, \mathbf{w} \mid \lambda, \mu) = \exp\big\{ S_W \ln\lambda + (n - S_W)\ln\mu - (\lambda + \mu)S_Z \big\} = \exp\big\{ S_W \ln(\lambda/\mu) - (\lambda + \mu)S_Z + n\ln\mu \big\}$.
* **Hệ thống kê:** $\mathbf{T} = (S_W, S_Z)$ là thống kê **đủ, đầy đủ và đủ tối tiểu** vì ánh xạ $(\lambda, \mu) \mapsto (\ln(\lambda/\mu), -(\lambda+\mu))$ song ánh lên tập mở $\mathbb{R} \times (-\infty, 0)$ (KQ-3).
* **Score & MLE:**
  $$\ell(\lambda, \mu) = S_W\ln\lambda + (n - S_W)\ln\mu - (\lambda + \mu)S_Z \implies \begin{cases} U_\lambda = \frac{S_W}{\lambda} - S_Z = 0 \\ U_\mu = \frac{n - S_W}{\mu} - S_Z = 0 \end{cases} \implies \hat{\lambda}_{\text{MLE}} = \frac{S_W}{S_Z}, \quad \hat{\mu}_{\text{MLE}} = \frac{n - S_W}{S_Z}$$
  *(Điều kiện tồn tại nghiệm nội tại dương: $0 < S_W < n$).*
* **Biên / không tồn tại:** nếu $S_W\in\{0,n\}$ một trong hai rate có supremum tại $0$: MLE không đạt trong $\Theta=(0,\infty)^2$.

---

### 3.2.3. Họ Rời rạc Phụ thuộc Trị tuyệt đối

* **PMF:** $P_\theta(X = k) = \left(\frac{\theta}{2}\right)^{|k|} (1 - \theta)^{1 - |k|}$ với $k \in \{-1, 0, 1\}$, $\theta \in (0, 1)$ (tức $P(X=0) = 1-\theta$, $P(X=\pm 1) = \theta/2$).
* **Rút gọn dữ liệu:** Đặt $T = |X|$. Ta có $T \sim \operatorname{Bernoulli}(\theta)$. Vì $P_\theta(X = k) = \left(\frac{1}{2}\right)^{|k|} \theta^{|k|} (1 - \theta)^{1 - |k|}$, theo KQ-1 và tính đầy đủ của Bernoulli, $T = |X|$ (hoặc $\sum_{i=1}^n |X_i|$ cho mẫu cỡ $n$) là thống kê **đủ, đầy đủ và đủ tối tiểu**.
* **Rao–Blackwell hóa:** Xét ước lượng không chệch bất đối xứng $W = 2\mathbf{1}_{\{X = 1\}}$ ($\mathbb{E}_\theta[W] = 2(\theta/2) = \theta$). Chiếu lên $T = |X|$:
  $$\mathbb{E}[W \mid T = 0] = 0, \qquad \mathbb{E}[W \mid T = 1] = 2 P(X = 1 \mid |X| = 1) = 2 \cdot \frac{\theta/2}{\theta} = 1 \implies \mathbb{E}[W \mid T] = T = |X|$$
  Do đó $\hat{\theta}_{\text{UMVUE}} = |X|$ (và $\frac{1}{n}\sum_{i=1}^n |X_i|$ cho mẫu cỡ $n$), với phương sai giảm từ $\theta(2 - \theta)$ xuống $\theta(1 - \theta)$.

---

## 3.3. ƯỚC LƯỢNG BAYES & HỌ TIÊN NGHIỆM LIÊN HỢP

> [!def] Quy tắc Cập nhật Posterior & Ước lượng Tối ưu
> * **Posterior:** $\pi(\theta \mid \mathbf{x}) \propto L(\theta \mid \mathbf{x}) \pi(\theta)$.
> * **Hàm tổn thất & Ước lượng Bayes $\hat{\theta}_B$:**
>   1. Tổn thất bình phương $L(\theta, a) = (\theta - a)^2 \implies \hat{\theta}_B = \mathbb{E}[\theta \mid \mathbf{X}]$ (Kỳ vọng hậu nghiệm).
>   2. Tổn thất tuyệt đối $L(\theta, a) = |\theta - a| \implies \hat{\theta}_B = \operatorname{Median}(\theta \mid \mathbf{X})$ (Trung vị hậu nghiệm).
>   3. Tổn thất $0\text{--}1 \implies \hat{\theta}_B = \operatorname{Mode}(\theta \mid \mathbf{X})$ (MAP).
> * **Họ liên hợp của Họ hàm mũ (KQ-8):** Với $f(x \mid \eta) = h(x)\exp\{\eta^\top t(x) - B(\eta)\}$ và tiên nghiệm $\pi(\eta \mid \tau_0, n_0) \propto \exp\{\eta^\top \tau_0 - n_0 B(\eta)\}$, hậu nghiệm cập nhật thành $\tau_n = \tau_0 + \sum_{i=1}^n t(x_i)$ và $n_n = n_0 + n$.

$$
\begin{array}{l|l|l|l}
\hline
\begin{array}{@{}l@{}}\textbf{Mô hình dữ liệu} \\ X_1, \dots, X_n\end{array} & \begin{array}{@{}l@{}}\textbf{Phân phối} \\ \textbf{tiên nghiệm }\pi(\theta)\end{array} & \begin{array}{@{}l@{}}\textbf{Phân phối} \\ \textbf{hậu nghiệm }\pi(\theta \mid \mathbf{X})\end{array} & \begin{array}{@{}l@{}}\textbf{Ước lượng Bayes} \\ \textbf{(Tổn thất bình phương)}\end{array} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Bernoulli}(p)} \\ (S = \sum X_i)\end{array} & p \sim \operatorname{Beta}(a, b) & \begin{array}{@{}l@{}}p \mid \mathbf{X} \sim \\ \operatorname{Beta}(a + S, \, b + n - S)\end{array} & \begin{array}{@{}l@{}}\frac{a + S}{a + b + n} = \\ w \bar{X} + (1 - w)\frac{a}{a+b}\end{array} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Binomial}(m, p)} \\ (S = \sum X_i)\end{array} & p \sim \operatorname{Beta}(a, b) & \begin{array}{@{}l@{}}p \mid \mathbf{X} \sim \\ \operatorname{Beta}(a + S, \, b + nm - S)\end{array} & \frac{a + S}{a + b + nm} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Poisson}(\lambda)} \\ (S = \sum X_i)\end{array} & \begin{array}{@{}l@{}}\lambda \sim \operatorname{Gamma}(a, b) \\ (\text{rate } b)\end{array} & \begin{array}{@{}l@{}}\lambda \mid \mathbf{X} \sim \\ \operatorname{Gamma}(a + S, \, b + n)\end{array} & \frac{a + S}{b + n} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Exp}(\lambda)} \\ (S = \sum X_i)\end{array} & \begin{array}{@{}l@{}}\lambda \sim \operatorname{Gamma}(a, b) \\ (\text{rate } b)\end{array} & \begin{array}{@{}l@{}}\lambda \mid \mathbf{X} \sim \\ \operatorname{Gamma}(a + n, \, b + S)\end{array} & \frac{a + n}{b + S} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{\operatorname{Gamma}(\alpha, \lambda)} \\ (\alpha\text{ biết})\end{array} & \begin{array}{@{}l@{}}\lambda \sim \operatorname{Gamma}(a, b) \\ (\text{rate } b)\end{array} & \begin{array}{@{}l@{}}\lambda \mid \mathbf{X} \sim \\ \operatorname{Gamma}(a + n\alpha, \, b + S)\end{array} & \frac{a + n\alpha}{b + S} \\
\hline
\begin{array}{@{}l@{}}\boldsymbol{N(\mu, v)} \\ (v = \sigma^2\text{ biết})\end{array} & \mu \sim N(\mu_0, v_0) & \begin{array}{@{}l@{}}\mu \mid \mathbf{X} \sim N\Bigg( \frac{\frac{\mu_0}{v_0} + \frac{n\bar{X}}{v}}{\frac{1}{v_0} + \frac{n}{v}}, \\ \qquad \left(\frac{1}{v_0} + \frac{n}{v}\right)^{-1} \Bigg)\end{array} & \frac{v \mu_0 + n v_0 \bar{X}}{v + n v_0} \\
\hline
\end{array}
$$

---

## 3.4. ĐÁNH GIÁ ƯỚC LƯỢNG, TÍNH VỮNG & CÁC CÔNG CỤ ĐẠI SỐ

### 3.4.1. Phân rã MSE & Tính Vững (Consistency)

* **Định lý phân rã MSE:** $\operatorname{MSE}_\theta(W_n) = \mathbb{E}_\theta[(W_n - \tau(\theta))^2] = \operatorname{Var}_\theta(W_n) + \big[\operatorname{Bias}_\theta(W_n)\big]^2$, với $\operatorname{Bias}_\theta(W_n) = \mathbb{E}_\theta[W_n] - \tau(\theta)$.
* **Tiêu chuẩn chứng minh tính vững ($W_n \xrightarrow{P} \tau(\theta)$ khi $n \to \infty$):**
  1. **Tiêu chuẩn MSE (Chebyshev):** Nếu $\lim_{n \to \infty} \operatorname{Bias}_\theta(W_n) = 0$ và $\lim_{n \to \infty} \operatorname{Var}_\theta(W_n) = 0 \implies \lim_{n \to \infty} \operatorname{MSE}_\theta(W_n) = 0 \implies W_n \xrightarrow{P} \tau(\theta)$.
  2. **Luật số lớn (LLN) & Định lý ánh xạ liên tục (CMT):** Nếu $W_n = g\left(\frac{1}{n}\sum_{i=1}^n h(X_i)\right)$ với $\mathbb{E}|h(X_1)| < \infty$ và $g$ liên tục tại $\mu_h = \mathbb{E}[h(X_1)]$, thì $W_n \xrightarrow{P} g(\mu_h)$.
  3. **Hội tụ trực tiếp bằng hàm phân phối (cho Thống kê thứ tự):** Ví dụ với $X_i \sim U(0, \theta)$, xét $\varepsilon \in (0, \theta)$:
     $$P(|X_{(n)} - \theta| \ge \varepsilon) = P(X_{(n)} \le \theta - \varepsilon) = \left(\frac{\theta - \varepsilon}{\theta}\right)^n = \left(1 - \frac{\varepsilon}{\theta}\right)^n \xrightarrow{n \to \infty} 0 \implies X_{(n)} \xrightarrow{P} \theta$$
* **Phương pháp Delta (Delta Method):** Nếu $\sqrt{n}(W_n - \theta) \xrightarrow{d} N(0, \sigma^2)$ và hàm $g$ khả vi tại $\theta$ với $g'(\theta) \ne 0$, thì:
  $$\sqrt{n}\big(g(W_n) - g(\theta)\big) \xrightarrow{d} N\big(0, \, [g'(\theta)]^2 \sigma^2\big)$$

### 3.4.2. Ước lượng Tuyến tính Không chệch Tốt nhất (BLUE — Cauchy–Schwarz)

* **Bài toán tổng quát:** Cho $Y_1, \dots, Y_n$ độc lập có $\mathbb{E}[Y_i] = \beta x_i$ và $\operatorname{Var}(Y_i) = \sigma^2$ ($x_i$ đã biết, $\sum_{i=1}^n x_i^2 > 0$). Xét lớp ước lượng tuyến tính $W = \sum_{i=1}^n a_i Y_i$.
* **Điều kiện không chệch:** $\mathbb{E}[W] = \beta \sum_{i=1}^n a_i x_i = \beta \iff \sum_{i=1}^n a_i x_i = 1$.
* **Cực tiểu hóa phương sai:** $\operatorname{Var}(W) = \sigma^2 \sum_{i=1}^n a_i^2$. Áp dụng bất đẳng thức Cauchy–Schwarz:
  $$1 = \left(\sum_{i=1}^n a_i x_i\right)^2 \le \left(\sum_{i=1}^n a_i^2\right) \left(\sum_{i=1}^n x_i^2\right) \implies \operatorname{Var}(W) = \sigma^2 \sum_{i=1}^n a_i^2 \ge \frac{\sigma^2}{\sum_{i=1}^n x_i^2}$$
* **Điều kiện dấu bằng:** $a_i = c x_i$. Thay vào $\sum a_i x_i = 1 \implies c = \frac{1}{\sum_{j=1}^n x_j^2} \implies a_i = \frac{x_i}{\sum_{j=1}^n x_j^2}$, cho ta $W_{\text{BLUE}} = \frac{\sum_{i=1}^n x_i Y_i}{\sum_{i=1}^n x_i^2}$. *(Trường hợp ước lượng trung bình $\mu$: đặt $x_i = 1 \implies a_i = \frac{1}{n} \implies W_{\text{BLUE}} = \bar{Y}$ với phương sai $\frac{\sigma^2}{n}$).*

### 3.4.3. Đồng nhất thức Poisson & Công thức Kiểm tra Cực trị

* **Đồng nhất thức Poisson (Poisson Identity):** Với $X \sim \operatorname{Poisson}(\lambda)$ và mọi hàm $g$ thỏa $\mathbb{E}_\lambda[|X g(X - 1)|] < \infty$:
  $$\mathbb{E}_\lambda[X g(X - 1)] = \sum_{x=1}^\infty x g(x - 1) e^{-\lambda}\frac{\lambda^x}{x!} = \lambda \sum_{y=0}^\infty g(y) e^{-\lambda}\frac{\lambda^y}{y!} = \lambda \mathbb{E}_\lambda[g(X)]$$
  *(Ứng dụng: Chứng minh nhanh tính không chệch cho các đa thức hoặc tìm UMVUE cho $\lambda^k$ từ $S \sim \operatorname{Pois}(n\lambda)$: áp dụng lặp $k$ lần thu được $\mathbb{E}_\lambda[S(S - 1)\cdots(S - k + 1)] = (n\lambda)^k \implies \widehat{\lambda^k}_{\text{UMVUE}} = \frac{S(S - 1)\cdots(S - k + 1)}{n^k}$).*
* **Công cụ kiểm tra cực đại toàn cục của MLE:**
  1. **Bất đẳng thức logarit cơ bản:** $\ln t \le t - 1$ với mọi $t > 0$, dấu bằng khi và chỉ khi $t = 1$. Dùng để chứng minh $\ell(\theta) - \ell(\hat{\theta}) \le 0$ trên toàn miền tham số.
  2. **Kiểm tra Hessian 2 chiều:** Tại điểm dừng $\nabla \ell(\hat{\theta}_1, \hat{\theta}_2) = \mathbf{0}$, điều kiện đủ cho cực đại địa phương nghiêm ngặt là $\ell_{11} < 0$ và $\det H = \ell_{11}\ell_{22} - \ell_{12}^2 > 0$. Nếu bất đẳng thức nghiệm đúng trên toàn miền tham số lồi, điểm dừng là cực đại toàn cục duy nhất.

### 3.4.4. Tính vững theo mô hình

$$
\begin{array}{l|l|l}
\hline
\textbf{Mô hình} & \textbf{Ước lượng} & \textbf{Lập luận} \\
\hline
\text{Bernoulli, Poisson} & \bar X & \text{LLN} \\
\begin{array}{@{}l@{}}\text{Exp, Gamma,} \\ \text{Beta}(\theta,1)\text{, InvGamma}\end{array} & c/S & \begin{array}{@{}l@{}}\text{LLN cho }S/n\to\text{ hằng }\neq 0, \\ \text{rồi ánh xạ liên tục}\end{array} \\
\text{Gamma, Beta, Weibull} & \text{MOM} & \begin{array}{@{}l@{}}\text{LLN cho moment} \\ \text{rồi ánh xạ liên tục}\end{array} \\
\begin{array}{@{}l@{}}\text{Uniform}(0,\theta), \\ \text{Power}\end{array} & X_{(n)} & \begin{array}{@{}l@{}}\text{trực tiếp: } \\ (1-\varepsilon/\theta)^n\to 0\end{array} \\
\text{Pareto, Exp dịch} & X_{(1)} & P(X_{(1)}>\theta+\varepsilon)\to 0 \\
\text{Normal} & \hat v,\; S^2 & \operatorname{MSE}\to 0 \\
\text{Cauchy} & \bar X & \begin{array}{@{}l@{}}\textbf{không vững} \\ (\bar X\sim\text{ Cauchy với mọi }n)\end{array} \\
\hline
\end{array}
$$

### 3.4.5. MOM cho mô hình hai tham số

Đặt $\hat\sigma^2=\frac1n\sum(X_i-\bar X)^2$.
- Gamma$(a,\lambda)$: $\tilde a=\bar X^2/\hat\sigma^2$, $\tilde\lambda=\bar X/\hat\sigma^2$.
- Beta$(a,b)$: $\tilde a=\bar X\Big[\dfrac{\bar X(1-\bar X)}{\hat\sigma^2}-1\Big]$, $\tilde b=(1-\bar X)\Big[\dfrac{\bar X(1-\bar X)}{\hat\sigma^2}-1\Big]$.
- $N(\mu,v)$: $\tilde\mu=\bar X$, $\tilde v=\hat\sigma^2$ (trùng MLE).
- Uniform$(\theta,\theta+c)$: $\bar X-c/2$.

---

## Bảng đối chiếu bài tập

$$
\begin{array}{l|l|l}
\hline
\textbf{Bài} & \textbf{Nội dung} & \textbf{Mục tra cứu} \\
\hline
\text{1.x} & \begin{array}{@{}l@{}}\text{Beta, Pareto, NB, Exp scale,} \\ \text{Poisson, tỉ số min/max}\end{array} & \text{1.1.3, 1.2.3, 2.2.1, 2.2.3, KQ-5} \\
\hline
\text{2.x} & \begin{array}{@{}l@{}}\text{Đủ, tối tiểu, phụ, Basu,} \\ \text{Inverse Gaussian, Weibull}\end{array} & \text{KQ-1}\dots\text{KQ-5, 2.1.2, 3.1.4} \\
\hline
\text{3.1–3.3} & \text{Likelihood, cực trị, duy nhất} & \text{KQ-8} \\
\hline
\text{3.4} & \begin{array}{@{}l@{}}\text{Beta}(\theta,1)\text{, moment Gamma,} \\ \text{vững}\end{array} & \text{1.2.3, khối so sánh } c/S\text{, 3.4.5} \\
\hline
\text{3.5} & \text{Power hai tham số} & \text{2.2.4} \\
\hline
\text{3.6, 3.20} & \text{Hồi quy qua gốc} & \text{3.2.1} \\
\hline
\text{3.7, 3.10} & \begin{array}{@{}l@{}}\text{Ước lượng tuyến tính,} \\ \text{Cauchy–Schwarz}\end{array} & \text{3.4.2} \\
\hline
\text{3.8, 3.18} & \text{Điều kiện đạt CRLB} & \text{KQ-7 mục 4–5} \\
\hline
\text{3.9} & \text{Competing exponentials} & \text{3.2.2} \\
\hline
\text{3.11} & \text{Rời rạc, Rao–Blackwell} & \text{3.2.3} \\
\hline
\text{3.12, 3.17} & \text{Gamma kernel, CRLB} & \text{1.2.1} \\
\hline
\text{3.13} & \text{Laplace} & \text{2.3.1} \\
\hline
\text{3.14} & \text{Inverse Gamma} & \text{1.2.2} \\
\hline
\text{3.15} & \text{Uniform, UMVUE } g(\theta) & \text{2.2.1} \\
\hline
\text{3.16} & \text{Binomial, xác suất} & \text{3.1.1} \\
\hline
\text{3.19} & N(\theta,1),\; \theta^2 & \text{1.2.5(a)} \\
\hline
\end{array}
$$

---

# PHẢN VÍ DỤ

> [!rem] Cách đọc
> Mỗi mục: **Mô hình → Khẳng định → Chứng minh ngắn.** Mã KQ-x tham chiếu Module 0.

## P1. Đủ tối tiểu nhưng không đầy đủ
**Mô hình:** $X_i\overset{iid}{\sim}U(\theta-\tfrac12,\theta+\tfrac12)$, $T=(X_{(1)},X_{(n)})$.
**Chứng minh:** $T$ đủ tối tiểu (KQ-1, KQ-2 bước 1: miền khả thi $[x_{(n)}-\tfrac12,x_{(1)}+\tfrac12]$). Nhưng $R=X_{(n)}-X_{(1)}=Z_{(n)}-Z_{(1)}$ ($Z_i\sim U(-\tfrac12,\tfrac12)$) là thống kê phụ, $ER=\frac{n-1}{n+1}$. Đặt $g(T)=R-\frac{n-1}{n+1}$: $E_\theta g=0\ \forall\theta$ nhưng $P(g=0)=0$. Không đầy đủ.

## P2. Đủ nhưng không tối tiểu
**Mô hình:** Bernoulli$(p)$, $n\ge2$. $T=(X_1,\dots,X_n)$ và $T'=(S,X_1)$ đều đủ (KQ-1 với $h\equiv1$ và $g_p=p^S(1-p)^{n-S}$) nhưng $S=\varphi(T')$ còn $T'\neq\psi(S)$: $(S,X_1)$ phân biệt các mẫu có cùng $S$ nhưng khác $X_1$. Tỉ số likelihood của hai mẫu cùng $S$ bằng $1$ (không phụ thuộc $p$) nên theo KQ-2 chúng phải cùng giá trị thống kê tối tiểu.

## P3. Không phải thống kê đủ
**Mô hình:** Bernoulli, $n=2$, $T=X_1$.
**Chứng minh:** $P(\mathbf X=(1,0)\mid X_1=1)=\dfrac{p(1-p)}{p}=1-p$ phụ thuộc $p$. Không đủ.

## P4. $r(T)$ đầy đủ nhưng $T$ không
**Mô hình:** Bernoulli, $n=2$. $T=(X_1,X_2)$: $g=X_1-X_2$ có $E_p g=0$, $P(g=0)=p^2+(1-p)^2<1$: $T$ không đầy đủ. Nhưng $r(T)=X_1+X_2\sim\operatorname{Bin}(2,p)$ đầy đủ (KQ-4A: đa thức bậc 2 đồng nhất $0$ trên $(0,1)$).

## P5. Không độc lập (Basu thất bại hoặc không áp dụng)
- **$T$ không đầy đủ:** trong P1, $R$ phụ và là hàm không hằng của $T$, nên $R\not\perp T$ (vì $R=\varphi(T)$).
- **Không phụ:** $X_1$ và $\bar X$ trong $N(\mu,v)$: $\operatorname{Cov}(X_1,\bar X)=v/n\neq0$. $X_1$ không phụ vì phân phối chứa $\mu$.
- $X_{(1)}$ và $X_{(n)}$ trong $U(0,\theta)$ không độc lập vì $X_{(1)}\le X_{(n)}$ (miền giá đồng thời không phải hình chữ nhật). Thống kê phụ đúng là $X_{(1)}/X_{(n)}$ (độc lập với $X_{(n)}$ theo KQ-5).

## P6. UMVUE nhưng không đạt CRLB

$$
\begin{array}{l|l|l|l}
\hline
\textbf{Mô hình} & \textbf{UMVUE của} & \operatorname{Var} & \textbf{CRLB} \\
\hline
N(\theta,1) & \theta^2:\; \bar X^2-\frac 1n & \frac{4\theta^2}n+\frac 2{n^2} & \frac{4\theta^2}n \\
\text{Poisson} & e^{-\lambda}:\; (1-\frac 1n)^S & \begin{array}{@{}l@{}}e^{-2\lambda} \\ \cdot (e^{\lambda/n}-1)\end{array} & \frac{\lambda e^{-2\lambda}}n \\
\text{Exp}(\lambda) & \lambda:\; \frac{n-1}S & \frac{\lambda^2}{n-2} & \frac{\lambda^2}n \\
N(\mu,v) & v:\; S^2 & \frac{2v^2}{n-1} & \frac{2v^2}n \\
\hline
\end{array}
$$
**Lý do chung:** UMVUE phi tuyến theo $T$, trong khi score tuyến tính (KQ-7 mục 5) chỉ cho phép đạt CRLB với $\tau=c_0+c_1m(\theta)$.

## P7. CRLB không áp dụng được (vi phạm R0)
**Mô hình:** $U(0,\theta)$. Công thức hình thức: $U_n=-n/\theta$, $E U_n\neq0$, $I_n^{\rm hình\ thức}=n/\theta^2$, "CRLB" $=\theta^2/n$. Nhưng UMVUE $\frac{n+1}nX_{(n)}$ có $\operatorname{Var}=\frac{\theta^2}{n(n+2)}<\frac{\theta^2}n$: **dưới "CRLB"**. R0 bị vi phạm.

## P8. MLE không duy nhất hoặc không tồn tại
- **Không duy nhất:** $U(\theta,\theta+c)$: likelihood $=c^{-n}$ trên cả khoảng $(x_{(n)}-c,x_{(1)})$.
- **Không tồn tại (biên):** Bernoulli với $S=0$: $L(p)=(1-p)^n$ tăng khi $p\downarrow0$, supremum tại $p=0\notin(0,1)$.
- **Không tồn tại (không bị chặn):** $N(\mu,v)$, $n=1$: $L\to\infty$ khi $\mu=x_1$, $v\downarrow0$.
- **Phụ thuộc phiên bản mật độ:** $U(0,\theta)$ với mật độ chỉ dương khi $x<\theta$ (mở): supremum $\theta^{-n}$ tại $\theta=x_{(n)}$ không đạt.

## P9. MLE chệch

$$
\begin{array}{l|l|l}
\hline
\textbf{Mô hình} & \textbf{MLE} & \textbf{Bias} \\
\hline
N(\mu,v) & \frac{n-1}n S^2 & -v/n \\
\text{Exp} & 1/\bar X & \frac{\lambda}{n-1} \\
U(0,\theta) & X_{(n)} & -\frac{\theta}{n+1} \\
\begin{array}{@{}l@{}}\text{Poisson, ước lượng} \\ e^{-\lambda}\end{array} & e^{-\bar X} & \neq 0\text{ (Jensen)} \\
\hline
\end{array}
$$

## P10. Không tồn tại ước lượng không chệch
**Mô hình:** Bin$(m,p)$, mục tiêu $1/p$. Mọi thống kê $W(X)$ có $E_pW=\sum_x W(x)\binom mx p^x(1-p)^{m-x}$ là đa thức bậc $\le m$ theo $p$, không thể bằng $1/p$ trên $(0,1)$.

## P11. Họ hàm mũ cong: đủ tối tiểu, không đầy đủ
**Mô hình:** $N(\theta,\theta^2)$, $\theta>0$. $\eta=(1/\theta,-1/(2\theta^2))$ nằm trên một parabol (không nằm trong đường thẳng) nên $T=(S,Q)$ đủ tối tiểu. Nhưng $E\bar X^2=\theta^2\frac{n+1}n$, $E S^2=\theta^2$, nên
$$g=\tfrac n{n+1}\bar X^2-S^2$$
có $E_\theta g=0\ \forall\theta$ mà $g\not\equiv0$. Không đầy đủ (KQ-3 mục 7).

## P12. Không thuộc họ hàm mũ
$U(0,\theta)$, Pareto, Power, Exp dịch: miền giá phụ thuộc tham số, vi phạm điều kiện của REF (KQ-3 mục 8). Hệ quả: score/Fisher/CRLB chính quy không áp dụng, nhưng tính đủ-đầy đủ vẫn chứng minh được bằng KQ-4C.

## P13. Vững nhưng không không chệch, và ngược lại
- Vững, chệch: MLE $1/\bar X$ của Exp.
- Không chệch, không vững: $W=X_1$ cho $\mu$ trong $N(\mu,1)$: $E=\mu$ nhưng $\operatorname{Var}=1\not\to0$.
- Cauchy: $\bar X\sim$ Cauchy với mọi $n$, không hội tụ.

## P14. MSE nhỏ hơn UMVUE
Trong khối so sánh $c/S$ ($a>2$): $c=a-2$ có MSE $\frac{\lambda^2}{a-1}<\frac{\lambda^2}{a-2}$ (UMVUE). Trong $U(0,\theta)$: $\frac{n+2}{n+1}X_{(n)}$ có MSE $\frac{\theta^2}{(n+1)^2}<\frac{\theta^2}{n(n+2)}$. UMVUE tối ưu chỉ trong lớp không chệch.

## P15. UMVUE nằm ngoài miền giá trị tham số
**Mô hình:** Poisson, $n=1$, mục tiêu $e^{-2\lambda}$: UMVUE là $(-1)^X$ ($E=\sum_x(-1)^x e^{-\lambda}\lambda^x/x!=e^{-2\lambda}$) nhận giá trị $\pm1$ trong khi đại lượng cần ước lượng thuộc $(0,1)$. Không chệch và tối ưu theo phương sai nhưng có thể nằm ngoài miền giá trị tham số.