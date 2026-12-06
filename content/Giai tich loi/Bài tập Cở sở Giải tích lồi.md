
> [!exr] (1.3)
> (i) Cho $\Omega_i\subset\mathbb R^n$, $i=1,\ldots,m$, là các tập lồi khác rỗng. Chứng minh rằng
> $$x\in\operatorname{co}\left(\bigcup_{i=1}^m\Omega_i\right)$$
> khi và chỉ khi tồn tại $\omega_i\in\Omega_i$ và $\lambda_i\ge0$ thỏa mãn
> $$\sum_{i=1}^m\lambda_i=1,\qquad x=\sum_{i=1}^m\lambda_i\omega_i.$$
>
> (ii) Nếu $\Omega_i$, $i=1,\ldots,m$, là các nón lồi khác rỗng, chứng minh rằng
> $$\sum_{i=1}^m\Omega_i=\operatorname{co}\left(\bigcup_{i=1}^m\Omega_i\right).$$

> [!sol]
> **(i)** Đặt
> $$S=\left\{\sum_{i=1}^m\lambda_i\omega_i\;\middle|\;\omega_i\in\Omega_i,\ \lambda_i\ge0,\ \sum_{i=1}^m\lambda_i=1\right\}.$$
>
> Ta chứng minh $S=\operatorname{co}(\bigcup_{i=1}^m\Omega_i)$ bằng hai chiều bao hàm.
>
> **Chiều $\boldsymbol{S\subseteq\operatorname{co}(\bigcup_i\Omega_i)}$.**
>
> Lấy $x\in S$. Khi đó
> $$x=\sum_{i=1}^m\lambda_i\omega_i,\qquad\lambda_i\ge0,\quad\sum_{i=1}^m\lambda_i=1.$$
>
> Vì $\omega_i\in\Omega_i\subseteq\bigcup_{j=1}^m\Omega_j$, nên $x$ là tổ hợp lồi của các điểm thuộc $\bigcup_i\Omega_i$. Theo định nghĩa bao lồi,
> $$x\in\operatorname{co}\left(\bigcup_{i=1}^m\Omega_i\right).$$
>
> **Chiều $\boldsymbol{\operatorname{co}(\bigcup_i\Omega_i)\subseteq S}$.**
>
> Lấy $x\in\operatorname{co}(\bigcup_i\Omega_i)$. Theo đặc trưng bao lồi, tồn tại $k\ge1$, các điểm $u_j\in\bigcup_i\Omega_i$ và $\alpha_j\ge0$ sao cho
> $$x=\sum_{j=1}^k\alpha_ju_j,\qquad\sum_{j=1}^k\alpha_j=1.$$
>
> Với mỗi $j$, chọn một chỉ số $i$ sao cho $u_j\in\Omega_i$ và gom các chỉ số $j$ thành những nhóm $I_i$ tương ứng.
>
> Đặt
> $$\lambda_i=\sum_{j\in I_i}\alpha_j.$$
>
> Khi $\lambda_i>0$, đặt
> $$\omega_i=\sum_{j\in I_i}\frac{\alpha_j}{\lambda_i}u_j.$$
>
> Vì $\Omega_i$ lồi và
> $$\sum_{j\in I_i}\frac{\alpha_j}{\lambda_i}=1,$$
> nên $\omega_i\in\Omega_i$.
>
> Nếu $\lambda_i=0$, chọn tùy ý $\omega_i\in\Omega_i$, điều này thực hiện được vì $\Omega_i\ne\emptyset$.
>
> Khi đó
> $$\sum_{i=1}^m\lambda_i=\sum_{j=1}^k\alpha_j=1,$$
> và
> $$\sum_{i=1}^m\lambda_i\omega_i=\sum_{j=1}^k\alpha_ju_j=x.$$
>
> Suy ra $x\in S$. Vậy
> $$\boxed{\operatorname{co}\left(\bigcup_{i=1}^m\Omega_i\right)=S.}$$
>
> **(ii)** Vì mỗi $\Omega_i$ là nón lồi khác rỗng nên $0\in\Omega_i$.
>
> Đặt $C=\sum_{i=1}^m\Omega_i$. Tổng Minkowski của hữu hạn tập lồi là tập lồi. Hơn nữa, với mọi $\omega_i\in\Omega_i$,
> $$\omega_i=\omega_i+\sum_{j\ne i}0\in C.$$
>
> Do đó $\bigcup_i\Omega_i\subseteq C$. Vì $C$ lồi,
> $$\operatorname{co}\left(\bigcup_i\Omega_i\right)\subseteq C.$$
>
> Ngược lại, lấy $x\in C$. Khi đó
> $$x=\sum_{i=1}^m\omega_i,\qquad\omega_i\in\Omega_i.$$
>
> Do $\Omega_i$ là nón, ta có $m\omega_i\in\Omega_i$. Vì thế
> $$x=\sum_{i=1}^m\frac1m(m\omega_i).$$
>
> Đây là tổ hợp lồi của các điểm $m\omega_i\in\bigcup_j\Omega_j$. Suy ra
> $$x\in\operatorname{co}\left(\bigcup_i\Omega_i\right).$$
>
> Kết hợp hai chiều bao hàm:
> $$\boxed{\sum_{i=1}^m\Omega_i=\operatorname{co}\left(\bigcup_{i=1}^m\Omega_i\right).}$$

> [!exr] (1.4)
> Chứng minh rằng nếu $\Omega\subset\mathbb R^n$ là tập mở thì $\operatorname{co}\Omega$ cũng mở.
>
> Nếu $F\subset\mathbb R^n$ là tập đóng thì $\operatorname{co}F$ có nhất thiết đóng không?

> [!sol]
> **(i) Chứng minh $\operatorname{co}\Omega$ mở.**
>
> Vì $\Omega$ mở và $\Omega\subseteq\operatorname{co}\Omega$, nên
> $$\Omega\subseteq\operatorname{int}(\operatorname{co}\Omega).$$
>
> Theo tính chất phần trong của tập lồi, $\operatorname{int}(\operatorname{co}\Omega)$ là tập lồi.
>
> Vì đây là một tập lồi chứa $\Omega$, theo tính nhỏ nhất của bao lồi,
> $$\operatorname{co}\Omega\subseteq\operatorname{int}(\operatorname{co}\Omega).$$
>
> Mặt khác, luôn có
> $$\operatorname{int}(\operatorname{co}\Omega)\subseteq\operatorname{co}\Omega.$$
>
> Do đó
> $$\boxed{\operatorname{co}\Omega=\operatorname{int}(\operatorname{co}\Omega).}$$
>
> Vậy $\operatorname{co}\Omega$ là tập mở.
>
> **(ii) Bao lồi của tập đóng không nhất thiết đóng.**
>
> Xét tập
> $$F=\left\{(x,y)\in\mathbb R^2\;\middle|\;x\ne0,\ y\ge\frac1{|x|}\right\}.$$
>
> Ta chứng minh $F$ đóng. Nếu $(x_k,y_k)\in F$ và $(x_k,y_k)\to(x,y)$, thì không thể có $x=0$, vì khi đó $|x_k|\to0$ kéo theo
> $$y_k\ge\frac1{|x_k|}\to+\infty,$$
> trái với $y_k\to y\in\mathbb R$.
>
> Do đó $x\ne0$. Lấy giới hạn trong $y_k\ge1/|x_k|$ cho
> $$y\ge\frac1{|x|},$$
> nên $(x,y)\in F$. Vậy $F$ đóng.
>
> Tiếp theo, với mọi $t>0$, chọn $a\ge1/t$. Khi đó
> $$(a,t),(-a,t)\in F,$$
> nên
> $$(0,t)=\frac12(a,t)+\frac12(-a,t)\in\operatorname{co}F.$$
>
> Cho $t\to0^+$, suy ra
> $$(0,0)\in\overline{\operatorname{co}F}.$$
>
> Tuy nhiên, mọi điểm $(x,y)\in F$ đều có $y>0$. Vì mọi tổ hợp lồi hữu hạn của các số dương vẫn dương, không thể có $(0,0)\in\operatorname{co}F$.
>
> Vậy
> $$\boxed{\operatorname{co}F\text{ không đóng mặc dù }F\text{ đóng}.}$$

> [!exr] (1.5)
> Cho $\Omega_1\subseteq\mathbb R^n$ và $\Omega_2\subseteq\mathbb R^p$. Chứng minh rằng
> $$\operatorname{co}(\Omega_1\times\Omega_2)=\operatorname{co}\Omega_1\times\operatorname{co}\Omega_2.$$

> [!sol]
> Ta chứng minh bằng hai chiều bao hàm.
>
> **Chiều $\boldsymbol{\subseteq}$.**
>
> Lấy $(x,y)\in\operatorname{co}(\Omega_1\times\Omega_2)$. Khi đó tồn tại $(x_i,y_i)\in\Omega_1\times\Omega_2$ và $\lambda_i\ge0$, $\sum_i\lambda_i=1$, sao cho
> $$(x,y)=\sum_{i=1}^m\lambda_i(x_i,y_i).$$
>
> Suy ra
> $$x=\sum_{i=1}^m\lambda_ix_i\in\operatorname{co}\Omega_1,$$
> $$y=\sum_{i=1}^m\lambda_iy_i\in\operatorname{co}\Omega_2.$$
>
> Do đó
> $$(x,y)\in\operatorname{co}\Omega_1\times\operatorname{co}\Omega_2.$$
>
> **Chiều $\boldsymbol{\supseteq}$.**
>
> Lấy $(x,y)\in\operatorname{co}\Omega_1\times\operatorname{co}\Omega_2$.
>
> Tồn tại các biểu diễn
> $$x=\sum_{i=1}^m\lambda_ix_i,\qquad x_i\in\Omega_1,$$
> $$y=\sum_{j=1}^k\mu_jy_j,\qquad y_j\in\Omega_2,$$
> trong đó
> $$\lambda_i,\mu_j\ge0,\qquad\sum_i\lambda_i=\sum_j\mu_j=1.$$
>
> Xét
> $$(x,y)=\sum_{i=1}^m\sum_{j=1}^k\lambda_i\mu_j(x_i,y_j).$$
>
> Vì $(x_i,y_j)\in\Omega_1\times\Omega_2$ và
> $$\sum_{i=1}^m\sum_{j=1}^k\lambda_i\mu_j=\left(\sum_i\lambda_i\right)\left(\sum_j\mu_j\right)=1,$$
> nên đây là một tổ hợp lồi của các điểm thuộc $\Omega_1\times\Omega_2$.
>
> Suy ra
> $$(x,y)\in\operatorname{co}(\Omega_1\times\Omega_2).$$
>
> Kết luận:
> $$\boxed{\operatorname{co}(\Omega_1\times\Omega_2)=\operatorname{co}\Omega_1\times\operatorname{co}\Omega_2.}$$
>
> Trường hợp một trong hai tập rỗng, hai vế đều rỗng nên đẳng thức vẫn đúng.

> [!exr] (1.6)
> Chứng minh các hàm sau lồi trên miền đã cho:
>
> (i) $f(x)=e^{ax}$, $x\in\mathbb R$, với $a\in\mathbb R$.
>
> (ii) $f(x)=x^q$, $x\in[0,+\infty)$, với $q\ge1$.
>
> (iii) $f(x)=-\ln x$, $x\in(0,+\infty)$.
>
> (iv) $f(x)=x\ln x$, $x\in(0,+\infty)$.

> [!sol]
> Sử dụng tiêu chuẩn đạo hàm bậc hai: nếu $f$ khả vi hai lần trên một khoảng mở và $f''(x)\ge0$ thì $f$ lồi trên khoảng đó.
>
> **(i)** Với $f(x)=e^{ax}$:
> $$f'(x)=ae^{ax},\qquad f''(x)=a^2e^{ax}\ge0,\quad\forall x\in\mathbb R.$$
>
> Vậy $f$ lồi trên $\mathbb R$. Nếu $a\ne0$ thì $f''(x)>0$, nên $f$ lồi chặt.
>
> **(ii)** Với $f(x)=x^q$, $q\ge1$:
>
> Nếu $q=1$, $f(x)=x$ là hàm affine nên lồi.
>
> Nếu $q>1$, trên $(0,+\infty)$:
> $$f'(x)=qx^{q-1},$$
> $$f''(x)=q(q-1)x^{q-2}\ge0.$$
>
> Do đó $f$ lồi trên $(0,+\infty)$. Vì $f$ liên tục tại $0$, tính lồi được mở rộng lên $[0,+\infty)$.
>
> **(iii)** Với $f(x)=-\ln x$:
> $$f'(x)=-\frac1x,\qquad f''(x)=\frac1{x^2}>0,\quad x>0.$$
>
> Vậy $f$ lồi chặt trên $(0,+\infty)$.
>
> **(iv)** Với $f(x)=x\ln x$:
> $$f'(x)=\ln x+1,\qquad f''(x)=\frac1x>0,\quad x>0.$$
>
> Vậy $f$ lồi chặt trên $(0,+\infty)$.

> [!exr] (1.7)
> Chứng minh các hàm sau lồi trên $\mathbb R^n$:
>
> (i) $f(x)=\alpha\|x\|$, với $\alpha\ge0$.
>
> (ii) $f(x)=\|x-a\|^2$, với $a\in\mathbb R^n$.
>
> (iii) $f(x)=\|Ax-b\|$, với $A\in\mathbb R^{p\times n}$, $b\in\mathbb R^p$.
>
> (iv) $f(x)=\|x\|^q$, với $q\ge1$.

> [!sol]
> Lấy $x,y\in\mathbb R^n$ và $\lambda\in[0,1]$.
>
> **(i)** Theo bất đẳng thức tam giác và tính thuần nhất của chuẩn:
> $$\begin{aligned}
> f(\lambda x+(1-\lambda)y)
> &=\alpha\|\lambda x+(1-\lambda)y\|\\
> &\le\alpha\lambda\|x\|+\alpha(1-\lambda)\|y\|\\
> &=\lambda f(x)+(1-\lambda)f(y).
> \end{aligned}$$
>
> Vậy $f$ lồi.
>
> **(ii)** Đặt $u=x-a$, $v=y-a$. Ta có
> $$\begin{aligned}
> &\|\lambda u+(1-\lambda)v\|^2\\
> &=\lambda\|u\|^2+(1-\lambda)\|v\|^2-\lambda(1-\lambda)\|u-v\|^2\\
> &\le\lambda\|u\|^2+(1-\lambda)\|v\|^2.
> \end{aligned}$$
>
> Vì
> $$\lambda(x-a)+(1-\lambda)(y-a)=\lambda x+(1-\lambda)y-a,$$
> nên
> $$f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y).$$
>
> Vậy $f$ lồi. Hơn nữa, nếu $x\ne y$ và $0<\lambda<1$ thì $\|x-y\|^2>0$, nên $f$ lồi chặt.
>
> **(iii)** Do $A$ tuyến tính:
> $$A(\lambda x+(1-\lambda)y)-b=\lambda(Ax-b)+(1-\lambda)(Ay-b).$$
>
> Áp dụng bất đẳng thức tam giác:
> $$\begin{aligned}
> f(\lambda x+(1-\lambda)y)
> &\le\lambda\|Ax-b\|+(1-\lambda)\|Ay-b\|\\
> &=\lambda f(x)+(1-\lambda)f(y).
> \end{aligned}$$
>
> Vậy $f$ lồi.
>
> **(iv)** Hàm $g(x)=\|x\|$ lồi trên $\mathbb R^n$ theo (i) với $\alpha=1$.
>
> Hàm $\varphi(t)=t^q$ lồi và không giảm trên $[0,+\infty)$ vì $q\ge1$.
>
> Do $g(x)\ge0$, theo quy tắc hợp thành hàm lồi với hàm lồi không giảm, ta có
> $$f(x)=\varphi(g(x))=\|x\|^q$$
> là hàm lồi trên $\mathbb R^n$.
>
> Có thể kiểm tra trực tiếp:
> $$\begin{aligned}
> \|\lambda x+(1-\lambda)y\|^q
> &\le\big(\lambda\|x\|+(1-\lambda)\|y\|\big)^q\\
> &\le\lambda\|x\|^q+(1-\lambda)\|y\|^q.
> \end{aligned}$$

> [!exr] (1.8)
> (i) Cho ví dụ một hàm $f:\mathbb R^2\to\mathbb R$ lồi theo từng biến riêng rẽ nhưng không lồi đồng thời theo cả hai biến.
>
> (ii) Cho $f_1,f_2:\mathbb R^n\to\mathbb R$ là hai hàm lồi. Hàm
> $$g(x)=\min\{f_1(x),f_2(x)\}$$
> có nhất thiết lồi không?

> [!sol]
> **(i)** Xét hàm
> $$f(x,y)=xy,\qquad(x,y)\in\mathbb R^2.$$
>
> Với $y$ cố định, hàm $x\mapsto xy$ là hàm tuyến tính nên lồi theo $x$.
>
> Tương tự, với $x$ cố định, hàm $y\mapsto xy$ là hàm tuyến tính nên lồi theo $y$.
>
> Tuy nhiên, chọn
> $$u=(1,0),\qquad v=(0,1),\qquad\lambda=\frac12.$$
>
> Ta có
> $$f(u)=f(v)=0,$$
> nhưng
> $$f\left(\frac{u+v}{2}\right)=f\left(\frac12,\frac12\right)=\frac14>0=\frac{f(u)+f(v)}2.$$
>
> Bất đẳng thức tính lồi không thỏa mãn. Vậy $f$ không lồi trên $\mathbb R^2$.
>
> **(ii)** Không nhất thiết.
>
> Xét hai hàm trên $\mathbb R$:
> $$f_1(x)=x,\qquad f_2(x)=-x.$$
>
> Cả hai đều affine nên lồi. Tuy nhiên,
> $$g(x)=\min\{x,-x\}=-|x|.$$
>
> Chọn $x=-1$, $y=1$, $\lambda=\frac12$. Khi đó
> $$g(0)=0,$$
> trong khi
> $$\frac12g(-1)+\frac12g(1)=-1.$$
>
> Vì $0>-1$, bất đẳng thức tính lồi bị vi phạm.
>
> Vậy
> $$\boxed{\min\{f_1,f_2\}\text{ không nhất thiết lồi}.}$$
>
> Ngược lại, phép lấy $\max$ của hữu hạn hàm lồi luôn bảo toàn tính lồi.

> [!exr] (1.9)
> Chứng minh bất đẳng thức Jensen tổng quát trong Theorem 1.43 bằng phương pháp quy nạp.
>
> Cụ thể, nếu $f:\mathbb R^n\to\overline{\mathbb R}$ là hàm lồi, $\lambda_i\ge0$, $\sum_{i=1}^m\lambda_i=1$, thì
> $$f\left(\sum_{i=1}^m\lambda_ix_i\right)\le\sum_{i=1}^m\lambda_if(x_i).$$

> [!sol]
> Ta chứng minh bằng quy nạp theo số điểm $m$.
>
> Nếu một trong các $f(x_i)=+\infty$ với $\lambda_i>0$, vế phải bằng $+\infty$ nên bất đẳng thức hiển nhiên đúng. Vì vậy chỉ cần xét các điểm có hệ số dương và giá trị hàm hữu hạn; các hệ số bằng $0$ có thể bỏ đi.
>
> **Bước 1. Cơ sở quy nạp.**
>
> Với $m=1$, ta có $\lambda_1=1$, nên
> $$f(\lambda_1x_1)=f(x_1)=\lambda_1f(x_1).$$
>
> Với $m=2$, bất đẳng thức trở thành
> $$f(\lambda_1x_1+\lambda_2x_2)\le\lambda_1f(x_1)+\lambda_2f(x_2),$$
> chính là định nghĩa hàm lồi.
>
> **Bước 2. Giả thiết quy nạp.**
>
> Giả sử bất đẳng thức đúng với mọi tổ hợp lồi của $m$ điểm:
> $$f\left(\sum_{i=1}^m\mu_ix_i\right)\le\sum_{i=1}^m\mu_if(x_i),$$
> với $\mu_i\ge0$, $\sum_i\mu_i=1$.
>
> **Bước 3. Bước quy nạp.**
>
> Xét $m+1$ điểm $x_1,\ldots,x_{m+1}$ và các hệ số $\lambda_i\ge0$ có tổng bằng $1$.
>
> Nếu $\lambda_{m+1}=1$, bất đẳng thức hiển nhiên đúng.
>
> Nếu $\lambda_{m+1}<1$, đặt
> $$t=1-\lambda_{m+1}>0,\qquad\mu_i=\frac{\lambda_i}{t},\quad i=1,\ldots,m.$$
>
> Khi đó
> $$\mu_i\ge0,\qquad\sum_{i=1}^m\mu_i=1.$$
>
> Đặt
> $$z=\sum_{i=1}^m\mu_ix_i.$$
>
> Ta có
> $$\sum_{i=1}^{m+1}\lambda_ix_i=tz+\lambda_{m+1}x_{m+1}.$$
>
> Do $f$ lồi:
> $$f(tz+\lambda_{m+1}x_{m+1})\le tf(z)+\lambda_{m+1}f(x_{m+1}).$$
>
> Áp dụng giả thiết quy nạp cho $f(z)$:
> $$f(z)\le\sum_{i=1}^m\mu_if(x_i).$$
>
> Suy ra
> $$\begin{aligned}
> f\left(\sum_{i=1}^{m+1}\lambda_ix_i\right)
> &\le t\sum_{i=1}^m\mu_if(x_i)+\lambda_{m+1}f(x_{m+1})\\
> &=\sum_{i=1}^m\lambda_if(x_i)+\lambda_{m+1}f(x_{m+1})\\
> &=\sum_{i=1}^{m+1}\lambda_if(x_i).
> \end{aligned}$$
>
> Vậy bất đẳng thức đúng với $m+1$ điểm.
>
> Theo nguyên lý quy nạp:
> $$\boxed{f\left(\sum_{i=1}^m\lambda_ix_i\right)\le\sum_{i=1}^m\lambda_if(x_i),\quad\forall m\ge1.}$$

> [!exr] (1.10)
> Cho ví dụ chứng tỏ tích của hai hàm lồi không nhất thiết là hàm lồi.

> [!sol]
> Xét hai hàm trên $\mathbb R$:
> $$f_1(x)=x,\qquad f_2(x)=x^2.$$
>
> Hàm $f_1$ affine nên lồi; hàm $f_2$ lồi vì $f_2''(x)=2>0$.
>
> Tích của chúng là
> $$g(x)=f_1(x)f_2(x)=x^3.$$
>
> Ta có
> $$g''(x)=6x.$$
>
> Với $x<0$, $g''(x)<0$, nên $g$ không lồi trên $\mathbb R$.
>
> Vậy
> $$\boxed{\text{Tích của hai hàm lồi không nhất thiết lồi}.}$$

> [!exr] (1.11)
> Chứng minh tập
> $$C=\{(x,t)\in\mathbb R^n\times\mathbb R\mid t\ge\|x\|\}$$
> là tập đóng và lồi.

> [!sol]
> **(i) Tính đóng.**
>
> Xét hàm
> $$h:\mathbb R^{n+1}\to\mathbb R,\qquad h(x,t)=\|x\|-t.$$
>
> Vì chuẩn Euclid và hàm tọa độ $t$ đều liên tục nên $h$ liên tục.
>
> Ta có
> $$C=h^{-1}((-\infty,0]).$$
>
> Do $(-\infty,0]$ đóng và $h$ liên tục, ảnh ngược của tập đóng là tập đóng. Suy ra $C$ đóng.
>
> **(ii) Tính lồi.**
>
> Lấy $(x_1,t_1),(x_2,t_2)\in C$ và $\lambda\in[0,1]$.
>
> Khi đó
> $$t_1\ge\|x_1\|,\qquad t_2\ge\|x_2\|.$$
>
> Theo bất đẳng thức tam giác:
> $$\begin{aligned}
> \|\lambda x_1+(1-\lambda)x_2\|
> &\le\lambda\|x_1\|+(1-\lambda)\|x_2\|\\
> &\le\lambda t_1+(1-\lambda)t_2.
> \end{aligned}$$
>
> Do đó
> $$\lambda(x_1,t_1)+(1-\lambda)(x_2,t_2)\in C.$$
>
> Vậy $C$ lồi.
>
> Kết luận:
> $$\boxed{C\text{ là tập đóng và lồi}.}$$
>
> Ngoài ra, $C=\operatorname{epi}\|\cdot\|$ nên tính lồi cũng suy ra từ đặc trưng hàm lồi qua epigraph.

> [!exr] (1.12)
> Cho hàm chỉ $\delta(\cdot;\Omega)$ của tập $\Omega\subseteq\mathbb R^n$, xác định bởi
> $$\delta(x;\Omega)=\begin{cases}0,&x\in\Omega,\\+\infty,&x\notin\Omega.\end{cases}$$
>
> (i) Xác định $\delta(\cdot;\Omega)$ khi $\Omega=\emptyset$ và $\Omega=\mathbb R^n$.
>
> (ii) Chứng minh $\Omega$ lồi khi và chỉ khi $\delta(\cdot;\Omega)$ là hàm lồi.

> [!sol]
> **(i)** Theo định nghĩa:
>
> Nếu $\Omega=\emptyset$, không có điểm nào thuộc $\Omega$, nên
> $$\boxed{\delta(x;\emptyset)=+\infty,\quad\forall x\in\mathbb R^n.}$$
>
> Nếu $\Omega=\mathbb R^n$, mọi điểm đều thuộc $\Omega$, nên
> $$\boxed{\delta(x;\mathbb R^n)=0,\quad\forall x\in\mathbb R^n.}$$
>
> **(ii) Chiều $\boldsymbol{\Longrightarrow}$.**
>
> Giả sử $\Omega$ lồi. Ta chứng minh $\delta(\cdot;\Omega)$ lồi.
>
> Lấy $x,y\in\mathbb R^n$ và $\lambda\in(0,1)$.
>
> Nếu $x,y\in\Omega$, do $\Omega$ lồi nên
> $$\lambda x+(1-\lambda)y\in\Omega.$$
>
> Khi đó
> $$\delta(\lambda x+(1-\lambda)y;\Omega)=0=\lambda\delta(x;\Omega)+(1-\lambda)\delta(y;\Omega).$$
>
> Nếu ít nhất một trong hai điểm $x,y$ không thuộc $\Omega$, thì vế phải của bất đẳng thức tính lồi bằng $+\infty$, nên bất đẳng thức luôn đúng.
>
> Với $\lambda=0$ hoặc $\lambda=1$, bất đẳng thức là đẳng thức.
>
> Vậy $\delta(\cdot;\Omega)$ lồi.
>
> **Chiều $\boldsymbol{\Longleftarrow}$.**
>
> Giả sử $\delta(\cdot;\Omega)$ lồi.
>
> Lấy $x,y\in\Omega$ và $\lambda\in[0,1]$. Khi đó
> $$\delta(x;\Omega)=\delta(y;\Omega)=0.$$
>
> Theo tính lồi:
> $$\begin{aligned}
> \delta(\lambda x+(1-\lambda)y;\Omega)
> &\le\lambda\delta(x;\Omega)+(1-\lambda)\delta(y;\Omega)\\
> &=0.
> \end{aligned}$$
>
> Vì hàm chỉ chỉ nhận giá trị $0$ hoặc $+\infty$, bất đẳng thức trên buộc
> $$\delta(\lambda x+(1-\lambda)y;\Omega)=0.$$
>
> Do đó
> $$\lambda x+(1-\lambda)y\in\Omega.$$
>
> Vậy $\Omega$ lồi.
>
> Kết luận:
> $$\boxed{\Omega\text{ lồi}\iff\delta(\cdot;\Omega)\text{ lồi}.}$$
>
> Kết quả vẫn đúng với $\Omega=\emptyset$, vì tập rỗng được quy ước là lồi và hàm đồng nhất $+\infty$ là hàm lồi theo định nghĩa mở rộng (không chính thường).

> [!exr] (1.13)
> Cho $f:\mathbb R^n\to[0,+\infty)$ là hàm lồi. Chứng minh rằng với mọi $q\ge1$, hàm
> $$g(x)=f^q(x)=(f(x))^q$$
> cũng là hàm lồi.

> [!sol]
> Xét hàm
> $$\varphi(t)=t^q,\qquad t\in[0,+\infty),\quad q\ge1.$$
>
> Theo Exercise 1.6(ii), $\varphi$ là hàm lồi trên $[0,+\infty)$.
>
> Hơn nữa, vì
> $$\varphi'(t)=qt^{q-1}\ge0,\qquad t>0,$$
> nên $\varphi$ không giảm trên $[0,+\infty)$.
>
> Vì $f$ lồi và $f(x)\ge0$, ta có thể áp dụng quy tắc hợp thành hàm lồi với hàm lồi không giảm. Khi đó
> $$g=\varphi\circ f$$
> là hàm lồi.
>
> Cụ thể, lấy $x,y\in\mathbb R^n$ và $\lambda\in[0,1]$. Do $f$ lồi:
> $$f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y).$$
>
> Vì $\varphi$ không giảm:
> $$\begin{aligned}
> g(\lambda x+(1-\lambda)y)
> &=\big(f(\lambda x+(1-\lambda)y)\big)^q\\
> &\le\big(\lambda f(x)+(1-\lambda)f(y)\big)^q.
> \end{aligned}$$
>
> Tiếp theo, do $\varphi(t)=t^q$ lồi, áp dụng bất đẳng thức Jensen:
> $$\big(\lambda f(x)+(1-\lambda)f(y)\big)^q\le\lambda(f(x))^q+(1-\lambda)(f(y))^q.$$
>
> Kết hợp hai bất đẳng thức:
> $$g(\lambda x+(1-\lambda)y)\le\lambda g(x)+(1-\lambda)g(y).$$
>
> Vậy
> $$\boxed{f\text{ lồi},\ f\ge0,\ q\ge1\implies f^q\text{ lồi}.}$$


> [!exr] (1.18)
> Hàm $f:\mathbb R^n\to\mathbb R$ được gọi là **tựa lồi (quasi-convex)** nếu
> $$f(\lambda x+(1-\lambda)y)\le\max\{f(x),f(y)\}$$
> với mọi $x,y\in\mathbb R^n$ và $\lambda\in(0,1)$.
>
> (i) Chứng minh $f$ tựa lồi khi và chỉ khi mọi tập mức dưới
> $$L_\alpha(f)=\{x\in\mathbb R^n:f(x)\le\alpha\},\qquad\alpha\in\mathbb R,$$
> đều lồi.
>
> (ii) Chứng minh mọi hàm lồi $f:\mathbb R^n\to\mathbb R$ đều tựa lồi. Cho phản ví dụ chứng tỏ chiều ngược lại không đúng.

> [!sol]
> **(i) Đặc trưng qua tập mức dưới.**
>
> **Chiều $(\Rightarrow)$.** Giả sử $f$ tựa lồi. Với $\alpha\in\mathbb R$ bất kỳ, lấy $x,y\in L_\alpha(f)$ và $\lambda\in[0,1]$.
>
> Theo định nghĩa tập mức dưới:
> $$f(x)\le\alpha,\qquad f(y)\le\alpha.$$
>
> Từ tính tựa lồi:
> $$f(\lambda x+(1-\lambda)y)\le\max\{f(x),f(y)\}\le\alpha.$$
>
> Do đó $\lambda x+(1-\lambda)y\in L_\alpha(f)$. Vậy $L_\alpha(f)$ lồi với mọi $\alpha$.
>
> **Chiều $(\Leftarrow)$.** Giả sử $L_\alpha(f)$ lồi với mọi $\alpha\in\mathbb R$.
>
> Lấy $x,y\in\mathbb R^n$, $\lambda\in(0,1)$ và đặt
> $$\alpha=\max\{f(x),f(y)\}.$$
>
> Khi đó $x,y\in L_\alpha(f)$. Do tập này lồi:
> $$\lambda x+(1-\lambda)y\in L_\alpha(f).$$
>
> Suy ra
> $$f(\lambda x+(1-\lambda)y)\le\alpha=\max\{f(x),f(y)\}.$$
>
> Vậy $f$ tựa lồi.
>
> **(ii) Quan hệ giữa tính lồi và tính tựa lồi.**
>
> Giả sử $f$ lồi. Với mọi $x,y\in\mathbb R^n$ và $\lambda\in(0,1)$:
> $$f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y).$$
>
> Mặt khác, do $\lambda,1-\lambda\ge0$ và tổng bằng $1$:
> $$\lambda f(x)+(1-\lambda)f(y)\le\max\{f(x),f(y)\}.$$
>
> Kết hợp hai bất đẳng thức:
> $$f(\lambda x+(1-\lambda)y)\le\max\{f(x),f(y)\}.$$
>
> Vậy $f$ tựa lồi.
>
> **Phản ví dụ.** Xét $f(x)=x^3$ trên $\mathbb R$.
>
> Do $f$ tăng, với mọi $x,y\in\mathbb R$:
> $$\lambda x+(1-\lambda)y\le\max\{x,y\}$$
> nên
> $$f(\lambda x+(1-\lambda)y)\le\max\{f(x),f(y)\}.$$
>
> Suy ra $f$ tựa lồi. Tuy nhiên:
> $$f''(x)=6x<0,\qquad x<0,$$
> nên $f$ không lồi trên $\mathbb R$.
>
> Kết luận:
> $$\boxed{f\text{ lồi}\Rightarrow f\text{ tựa lồi},\quad\text{chiều ngược lại sai}.}$$

> [!exr] (1.19)
> Cho $g:\mathbb R^n\to[-\infty,+\infty)$ được gọi là **hàm lõm (concave)** nếu $-g:\mathbb R^n\to(-\infty,+\infty]$ là hàm lồi.
>
> Cho một họ không rỗng các hàm lõm $\{g_\alpha\}_{\alpha\in I}$. Chứng minh hàm
> $$g(x)=\inf_{\alpha\in I}g_\alpha(x),\qquad x\in\mathbb R^n,$$
> cũng là hàm lõm.

> [!sol]
> Theo giả thiết, mỗi $g_\alpha$ lõm nên $-g_\alpha$ là hàm lồi.
>
> Với mọi $x\in\mathbb R^n$:
> $$-g(x)=-\inf_{\alpha\in I}g_\alpha(x)=\sup_{\alpha\in I}[-g_\alpha(x)].$$
>
> Vì supremum theo từng điểm của một họ không rỗng các hàm lồi là hàm lồi, suy ra $-g$ lồi.
>
> Theo định nghĩa hàm lõm:
> $$\boxed{g=\inf_{\alpha\in I}g_\alpha\text{ là hàm lõm}.}$$

> [!exr] (1.20)
> Tìm công thức tường minh của **khoảng cách Euclid**
> $$d(x;\Omega)=\inf_{u\in\Omega}\|x-u\|$$
> và **phép chiếu Euclid**
> $$\Pi(x;\Omega)=\operatorname{argmin}_{u\in\Omega}\|x-u\|$$
> trong các trường hợp:
>
> (i) $\Omega=\{u\in\mathbb R^n:\|u\|=1\}$ là mặt cầu đơn vị, $x\in\mathbb R^n$.
>
> (ii) $\Omega=\{(u_1,u_2)\in\mathbb R^2:|u_1|+|u_2|\le1\}$, $x\in\mathbb R^2$.
>
> (iii) $\Omega=[-1,1]\times[-1,1]$, $x\in\mathbb R^2$.

> [!sol]
> **(i) Mặt cầu đơn vị.**
>
> Với $u\in\Omega$, ta có $\|u\|=1$. Khi đó:
> $$\|x-u\|^2=\|x\|^2+1-2\langle x,u\rangle.$$
>
> Theo bất đẳng thức Cauchy–Schwarz:
> $$\langle x,u\rangle\le\|x\|\|u\|=\|x\|.$$
>
> Suy ra:
> $$\|x-u\|^2\ge\|x\|^2+1-2\|x\|=(\|x\|-1)^2.$$
>
> Nếu $x\neq0$, chọn $u=x/\|x\|$. Khi đó $\|u\|=1$ và dấu bằng xảy ra.
>
> Do đó:
> $$\boxed{d(x;\Omega)=\big|\|x\|-1\big|,\qquad x\in\mathbb R^n.}$$
>
> Với $x\neq0$, dấu bằng trong Cauchy–Schwarz chỉ xảy ra tại $u=x/\|x\|$, nên:
> $$\boxed{\Pi(x;\Omega)=\left\{\frac{x}{\|x\|}\right\},\qquad x\neq0.}$$
>
> Nếu $x=0$, mọi $u\in\Omega$ đều thỏa mãn $\|0-u\|=1$. Vì vậy:
> $$\boxed{\Pi(0;\Omega)=\Omega.}$$
>
> **Lưu ý:** Mặt cầu đơn vị không lồi khi $n\ge1$, nên phép chiếu tại gốc tọa độ không duy nhất.
>
> **(ii) Hình thoi $|u_1|+|u_2|\le1$.**
>
> Đặt
> $$a=|x_1|,\qquad b=|x_2|.$$
>
> Do $\Omega$ đối xứng qua hai trục tọa độ, điểm chiếu có thể chọn cùng dấu với từng tọa độ của $x$. Thật vậy, thay $u_i$ bởi $\operatorname{sgn}(x_i)|u_i|$ không làm thay đổi điều kiện $|u_1|+|u_2|\le1$ và không làm tăng khoảng cách.
>
> Vì vậy, bài toán tương đương với việc tìm $(v_1,v_2)$ gần $(a,b)$ nhất dưới các ràng buộc:
> $$v_1\ge0,\quad v_2\ge0,\quad v_1+v_2\le1.$$
>
> **Trường hợp 1: $a+b\le1$.**
>
> Khi đó $x\in\Omega$, nên:
> $$\boxed{\Pi(x;\Omega)=\{x\},\qquad d(x;\Omega)=0.}$$
>
> **Trường hợp 2: $a+b>1$.**
>
> Điểm gần nhất phải nằm trên biên $v_1+v_2=1$ của tam giác ở góc phần tư thứ nhất.
>
> Thật vậy, nếu điểm tối ưu có $v_1+v_2<1$, thì vì $a+b>1$, tồn tại tọa độ $i$ với $v_i<a_i$ (ở đây $(a_1,a_2)=(a,b)$). Tăng nhẹ tọa độ đó vẫn giữ tính khả thi và làm giảm khoảng cách, mâu thuẫn tính tối ưu.
>
> Đặt $v_2=1-v_1$, với $0\le v_1\le1$. Ta cần cực tiểu hóa:
> $$\varphi(v_1)=(a-v_1)^2+(b-1+v_1)^2.$$
>
> Lấy đạo hàm:
> $$\varphi'(v_1)=4v_1-2(a-b+1).$$
>
> Nghiệm không ràng buộc là
> $$v_1^*=\frac{a-b+1}{2},\qquad v_2^*=\frac{b-a+1}{2}.$$
>
> Ta xét vị trí của nghiệm này so với đoạn $[0,1]$.
>
> **Trường hợp 2a: $a-b\ge1$.**
>
> Khi đó $v_1^*\ge1$. Do $\varphi$ lồi nghiêm ngặt, cực tiểu trên $[0,1]$ đạt tại $v_1=1$, $v_2=0$.
>
> Suy ra:
> $$\boxed{\Pi(x;\Omega)=\{(\operatorname{sgn}(x_1),0)\}.}$$
> $$\boxed{d(x;\Omega)=\sqrt{(a-1)^2+b^2}.}$$
>
> **Trường hợp 2b: $b-a\ge1$.**
>
> Tương tự, cực tiểu đạt tại $v_1=0$, $v_2=1$. Do đó:
> $$\boxed{\Pi(x;\Omega)=\{(0,\operatorname{sgn}(x_2))\}.}$$
> $$\boxed{d(x;\Omega)=\sqrt{a^2+(b-1)^2}.}$$
>
> **Trường hợp 2c: $|a-b|<1$.**
>
> Khi đó $0<v_1^*,v_2^*<1$, nên nghiệm tối ưu là:
> $$v_1=\frac{a-b+1}{2},\qquad v_2=\frac{b-a+1}{2}.$$
>
> Đổi lại dấu theo tọa độ của $x$:
> $$\boxed{\Pi(x;\Omega)=\left\{\left(\operatorname{sgn}(x_1)\frac{a-b+1}{2},\operatorname{sgn}(x_2)\frac{b-a+1}{2}\right)\right\}.}$$
>
> Ta có:
> $$a-v_1=b-v_2=\frac{a+b-1}{2}.$$
>
> Do đó:
> $$\begin{aligned}
> d(x;\Omega)^2
> &=(a-v_1)^2+(b-v_2)^2\\
> &=2\left(\frac{a+b-1}{2}\right)^2\\
> &=\frac{(a+b-1)^2}{2}.
> \end{aligned}$$
>
> Suy ra:
> $$\boxed{d(x;\Omega)=\frac{a+b-1}{\sqrt2}.}$$
>
> Như vậy, với $a=|x_1|$, $b=|x_2|$:
> $$\boxed{
> d(x;\Omega)=
> \begin{cases}
> 0,&a+b\le1,\\
> \sqrt{(a-1)^2+b^2},&a-b\ge1,\\
> \sqrt{a^2+(b-1)^2},&b-a\ge1,\\
> \dfrac{a+b-1}{\sqrt2},&a+b>1,\ |a-b|<1.
> \end{cases}
> }$$
>
> Các trường hợp được phân chia đầy đủ; trên biên $|a-b|=1$, công thức tại đỉnh vẫn đúng.
>
> **(iii) Hình vuông $\Omega=[-1,1]^2$.**
>
> Ta cần tìm:
> $$\min_{-1\le u_1,u_2\le1}\big[(x_1-u_1)^2+(x_2-u_2)^2\big].$$
>
> Do hai ràng buộc độc lập, bài toán tách thành hai bài toán một chiều:
> $$\min_{-1\le u_i\le1}(x_i-u_i)^2,\qquad i=1,2.$$
>
> Với mỗi $i$, điểm gần $x_i$ nhất trong $[-1,1]$ là:
> $$u_i^*=
> \begin{cases}
> -1,&x_i<-1,\\
> x_i,&-1\le x_i\le1,\\
> 1,&x_i>1.
> \end{cases}$$
>
> Tương đương:
> $$u_i^*=\max\{-1,\min\{x_i,1\}\}.$$
>
> Vì vậy:
> $$\boxed{\Pi(x;\Omega)=\{(u_1^*,u_2^*)\}.}$$
>
> Mặt khác:
> $$|x_i-u_i^*|=\max\{|x_i|-1,0\}.$$
>
> Suy ra:
> $$\boxed{d(x;\Omega)=\sqrt{\big(\max\{|x_1|-1,0\}\big)^2+\big(\max\{|x_2|-1,0\}\big)^2}.}$$

> [!exr] (1.21)
> Tìm phép chiếu Euclid $\Pi(x;\Omega)$ với $x\in\mathbb R^n$ trong các trường hợp:
>
> (i) $\Omega=\{u\in\mathbb R^n:\langle a,u\rangle=b\}$, trong đó $a\in\mathbb R^n\setminus\{0\}$ và $b\in\mathbb R$.
>
> (ii) $\Omega=\mathbb R_+^n=\{u\in\mathbb R^n:u_i\ge0,\ i=1,\ldots,n\}$.

> [!sol]
> **(i) Phép chiếu lên siêu phẳng.**
>
> Ta cần tìm $u\in\Omega$ sao cho $\|x-u\|$ nhỏ nhất.
>
> Đặt
> $$\boxed{p=x-\frac{\langle a,x\rangle-b}{\|a\|^2}a.}$$
>
> Trước hết, kiểm tra $p\in\Omega$:
> $$\begin{aligned}
> \langle a,p\rangle
> &=\langle a,x\rangle-\frac{\langle a,x\rangle-b}{\|a\|^2}\langle a,a\rangle\\
> &=\langle a,x\rangle-(\langle a,x\rangle-b)\\
> &=b.
> \end{aligned}$$
>
> Vậy $p\in\Omega$.
>
> Với mọi $u\in\Omega$, ta có:
> $$\langle a,u-p\rangle=\langle a,u\rangle-\langle a,p\rangle=b-b=0.$$
>
> Mặt khác:
> $$x-p=\frac{\langle a,x\rangle-b}{\|a\|^2}a,$$
> nên $x-p$ song song với $a$. Do đó:
> $$\langle x-p,u-p\rangle=0.$$
>
> Phân tích:
> $$x-u=(x-p)+(p-u).$$
>
> Theo định lý Pythagoras:
> $$\begin{aligned}
> \|x-u\|^2
> &=\|x-p\|^2+\|p-u\|^2\\
> &\ge\|x-p\|^2.
> \end{aligned}$$
>
> Dấu bằng xảy ra khi và chỉ khi $u=p$. Vì vậy $p$ là điểm chiếu duy nhất:
> $$\boxed{\Pi(x;\Omega)=\left\{x-\frac{\langle a,x\rangle-b}{\|a\|^2}a\right\}.}$$
>
> **(ii) Phép chiếu lên orthant không âm.**
>
> Ta cần giải:
> $$\min_{u_i\ge0,\ i=1,\ldots,n}\|x-u\|^2
> =\min_{u_i\ge0}\sum_{i=1}^n(x_i-u_i)^2.$$
>
> Do các ràng buộc độc lập theo tọa độ, ta giải riêng:
> $$\min_{u_i\ge0}(x_i-u_i)^2.$$
>
> - Nếu $x_i\ge0$, chọn $u_i=x_i$ để đạt giá trị nhỏ nhất bằng $0$.
> - Nếu $x_i<0$, điểm gần $x_i$ nhất trong $[0,+\infty)$ là $u_i=0$.
>
> Vì vậy:
> $$u_i^*=\max\{x_i,0\},\qquad i=1,\ldots,n.$$
>
> Mỗi bài toán một chiều có nghiệm duy nhất, nên phép chiếu là:
> $$\boxed{\Pi(x;\mathbb R_+^n)=\left\{\big(\max\{x_1,0\},\ldots,\max\{x_n,0\}\big)\right\}.}$$
>
> Có thể viết gọn:
> $$\boxed{\Pi(x;\mathbb R_+^n)=\{x^+\},}$$
> trong đó $x^+$ là phần dương theo từng tọa độ.
