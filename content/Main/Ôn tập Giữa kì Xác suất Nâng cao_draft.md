

# CHEATSHEET — XÁC SUẤT THEO LÝ THUYẾT ĐỘ ĐO
## Sáu dạng chứng minh trọng tâm giữa kỳ

**Phạm vi:** σ-đại số, tính đo được, độ đo và xác suất, tính độc lập, kỳ vọng, tính chất hầu khắp nơi.

**Công cụ:** Good Sets, tiêu chuẩn họ sinh, định lý π–λ, Standard Machine, hàm chỉ thị, MCT, Fatou và DCT.

## PHẦN 0. BỘ CÔNG CỤ CHUNG

### 0.1. Các định nghĩa nền tảng

**σ-đại số.** Một họ $\mathcal A\subseteq2^\Omega$ là σ-đại số nếu:

1. $\Omega\in\mathcal A$.
2. $A\in\mathcal A\Rightarrow A^c\in\mathcal A$.
3. $A_n\in\mathcal A$ với mọi $n\Rightarrow\bigcup_{n\ge1}A_n\in\mathcal A$.

**Độ đo.** Ánh xạ $\mu:\mathcal A\to[0,\infty]$ là độ đo nếu:

$$
\mu(\varnothing)=0,\qquad
\mu\left(\bigsqcup_{n\ge1}A_n\right)
=\sum_{n\ge1}\mu(A_n).
$$

Độ đo xác suất thỏa mãn thêm $\mathbb P(\Omega)=1$.

**Tính đo được.** Ánh xạ $f:(E,\mathcal E)\to(F,\mathcal F)$ đo được nếu:

$$
f^{-1}(B)\in\mathcal E,\qquad\forall B\in\mathcal F.
$$

**Biến ngẫu nhiên.** $X:\Omega\to\mathbb R$ là biến ngẫu nhiên nếu $X$ đo được từ $(\Omega,\mathcal A)$ vào $(\mathbb R,\mathcal B(\mathbb R))$.

**Phân phối.** Với $X:\Omega\to E$ đo được:

$$
\mathbb P^X(B)=\mathbb P(X^{-1}(B)),\qquad B\in\mathcal E.
$$

### 0.2. Đại số hàm chỉ thị

Với $A,B\in\mathcal A$:

$$
\begin{aligned}
\mathbf1_{A^c}&=1-\mathbf1_A,\\
\mathbf1_{A\cap B}&=\mathbf1_A\mathbf1_B,\\
\mathbf1_{A\cup B}&=\mathbf1_A+\mathbf1_B-\mathbf1_{A\cap B},\\
\mathbf1_{A\setminus B}&=\mathbf1_A-\mathbf1_{A\cap B}.
\end{aligned}
$$

Nếu $A_n$ rời nhau đôi một:

$$
\mathbf1_{\bigcup_{n\ge1}A_n}
=\sum_{n\ge1}\mathbf1_{A_n}.
$$

Nếu $A_n\uparrow A$:

$$
\mathbf1_{A_n}\uparrow\mathbf1_A.
$$

Nếu $A_n\downarrow A$:

$$
\mathbf1_{A_n}\downarrow\mathbf1_A.
$$

Với $X:\Omega\to E$ và $B\subseteq E$:

$$
\boxed{\mathbf1_B(X(\omega))
=\mathbf1_{X^{-1}(B)}(\omega).}
$$

### 0.3. Các định lý hội tụ thường sử dụng

**MCT — Hội tụ đơn điệu.** Nếu $f_n\ge0$ đo được và $f_n\uparrow f$ hầu khắp nơi, thì:

$$
\int f_n\,d\mu\uparrow\int f\,d\mu.
$$

Không yêu cầu $\int f<\infty$.

**Fatou.** Nếu $f_n\ge0$ đo được:

$$
\int\liminf_{n\to\infty}f_n\,d\mu
\le\liminf_{n\to\infty}\int f_n\,d\mu.
$$

**DCT — Hội tụ bị chặn bởi hàm khả tích.** Nếu $f_n\to f$ hầu khắp nơi và tồn tại $g\in L^1(\mu)$ sao cho $|f_n|\le g$ hầu khắp nơi, với mọi $n$, thì:

$$
\int|f_n-f|\,d\mu\to0,
\qquad
\int f_n\,d\mu\to\int f\,d\mu.
$$

**Tính liên tục của độ đo.**

$$
A_n\uparrow A\Rightarrow\mu(A_n)\uparrow\mu(A).
$$

$$
A_n\downarrow A,\quad\mu(A_1)<\infty
\Rightarrow\mu(A_n)\downarrow\mu(A).
$$

**Cách lựa chọn:**

- Dãy không âm tăng: MCT.
- Dãy không âm bất kỳ, cần bất đẳng thức liminf: Fatou.
- Hội tụ điểm và có hàm chặn khả tích: DCT.
- Dãy tập tăng: chuyển sang hàm chỉ thị và MCT.
- Dãy tập giảm: xét phần bù trong một tập có độ đo hữu hạn.

## DẠNG 1. CHỨNG MINH MỘT HỌ LÀ σ-ĐẠI SỐ

### 1.1. Phương pháp

Cho $\mathcal G\subseteq2^\Omega$. Cần chứng minh:

**Bước 1.** $\Omega\in\mathcal G$.

**Bước 2.** Với $A\in\mathcal G$, chứng minh $A^c\in\mathcal G$.

**Bước 3.** Với $A_n\in\mathcal G$ cho mọi $n$, chứng minh $\bigcup_nA_n\in\mathcal G$.

Khi họ được định nghĩa qua một tính chất, phải chứng minh tính chất đó được bảo toàn qua ba phép toán trên.

### 1.2. Ví dụ — σ-đại số sinh bởi một ánh xạ

Cho $(E,\mathcal E)$ là không gian đo và $X:\Omega\to E$ là một ánh xạ. Đặt:

$$
\mathcal G=\{X^{-1}(B):B\in\mathcal E\}.
$$

Chứng minh $\mathcal G$ là σ-đại số trên $\Omega$.

**Giải.**

**Bước 1.** Vì $E\in\mathcal E$ và $X^{-1}(E)=\Omega$, suy ra $\Omega\in\mathcal G$.

**Bước 2.** Lấy $A\in\mathcal G$. Tồn tại $B\in\mathcal E$ sao cho $A=X^{-1}(B)$.

Vì $\mathcal E$ là σ-đại số nên $B^c\in\mathcal E$. Do đó:

$$
A^c=(X^{-1}(B))^c=X^{-1}(B^c)\in\mathcal G.
$$

**Bước 3.** Cho $A_n\in\mathcal G$. Với mỗi $n$, tồn tại $B_n\in\mathcal E$ sao cho $A_n=X^{-1}(B_n)$.

Ta có:

$$
\begin{aligned}
\bigcup_{n\ge1}A_n
&=\bigcup_{n\ge1}X^{-1}(B_n)\\
&=X^{-1}\left(\bigcup_{n\ge1}B_n\right).
\end{aligned}
$$

Do $\bigcup_nB_n\in\mathcal E$, suy ra $\bigcup_nA_n\in\mathcal G$.

Vậy $\mathcal G$ là σ-đại số.

Ta ký hiệu $\mathcal G=\sigma(X)$.

**Hệ quả:**

$$
\boxed{
X:(\Omega,\mathcal A)\to(E,\mathcal E)
\text{ đo được}
\iff \sigma(X)\subseteq\mathcal A.
}
$$

### 1.3. Các biến thể

**Giao các σ-đại số.** Nếu $(\mathcal A_i)_{i\in I}$ là họ các σ-đại số trên cùng $\Omega$, thì $\bigcap_{i\in I}\mathcal A_i$ là σ-đại số.

**Hợp các σ-đại số.** Không nhất thiết là σ-đại số. Muốn bác bỏ, tìm hai tập thuộc hợp nhưng hợp của chúng không thuộc hợp.

**σ-đại số sinh bởi họ $\mathcal C$.**

$$
\sigma(\mathcal C)
=\bigcap_{\mathcal A\supseteq\mathcal C,\ \mathcal A\text{ là σ-đại số}}\mathcal A.
$$

Để chứng minh $\sigma(\mathcal C)=\mathcal F$, cần chứng minh hai chiều bao hàm.

**Lưu ý:** Đóng với hợp hữu hạn không đủ để kết luận là σ-đại số.

## DẠNG 2. CHỨNG MINH TÍNH ĐO ĐƯỢC — GOOD SETS

### 2.1. Định nghĩa và tiêu chuẩn họ sinh

Cho $f:(E,\mathcal E)\to(F,\mathcal F)$.

Theo định nghĩa:

$$
f\text{ đo được}
\iff
f^{-1}(B)\in\mathcal E,\quad\forall B\in\mathcal F.
$$

Nếu $\mathcal F=\sigma(\mathcal C)$, chỉ cần kiểm tra:

$$
f^{-1}(C)\in\mathcal E,\quad\forall C\in\mathcal C.
$$

**Khung Good Sets:**

Đặt:

$$
\mathcal G=
\{B\in\mathcal F:f^{-1}(B)\in\mathcal E\}.
$$

Chứng minh $\mathcal G$ là σ-đại số bằng tính chất ảnh ngược:

$$
\begin{aligned}
f^{-1}(F)&=E,\\
f^{-1}(B^c)&=(f^{-1}(B))^c,\\
f^{-1}\left(\bigcup_nB_n\right)
&=\bigcup_nf^{-1}(B_n).
\end{aligned}
$$

Nếu $\mathcal C\subseteq\mathcal G$, thì:

$$
\mathcal F=\sigma(\mathcal C)\subseteq\mathcal G.
$$

Suy ra $f$ đo được.

### 2.2. Các họ sinh Borel cần nhớ

$$
\begin{aligned}
\mathcal B(\mathbb R)
&=\sigma\{(-\infty,a]:a\in\mathbb R\}\\
&=\sigma\{(-\infty,a):a\in\mathbb R\}\\
&=\sigma\{(a,\infty):a\in\mathbb R\}\\
&=\sigma\{[a,\infty):a\in\mathbb R\}.
\end{aligned}
$$

Vì vậy, với hàm thực $f$, một trong các điều kiện sau là đủ:

$$
\{f\le a\}\in\mathcal E,\quad\forall a,
$$

hoặc $\{f<a\}$, $\{f>a\}$, $\{f\ge a\}$ đo được với mọi $a$.

### 2.3. Ví dụ — Giới hạn tăng của hàm đo được

Cho $f_n:E\to[0,\infty]$ đo được và $f_n(x)\uparrow f(x)$ với mọi $x\in E$.

Chứng minh $f$ đo được bằng Good Sets.

**Giải.**

**Bước 1.** Chọn họ sinh của $\mathcal B([0,\infty])$:

$$
\mathcal C=\{(a,\infty]:a\ge0\}.
$$

**Bước 2.** Đặt:

$$
\mathcal G=
\{B\in\mathcal B([0,\infty]):f^{-1}(B)\in\mathcal E\}.
$$

Do ảnh ngược bảo toàn phần bù và hợp đếm được, $\mathcal G$ là σ-đại số.

**Bước 3.** Lấy $a\ge0$. Vì $f_n\uparrow f$:

$$
\begin{aligned}
f^{-1}((a,\infty])
&=\{x:f(x)>a\}\\
&=\bigcup_{n\ge1}\{x:f_n(x)>a\}\\
&=\bigcup_{n\ge1}f_n^{-1}((a,\infty]).
\end{aligned}
$$

Mỗi $f_n$ đo được nên từng tập trong hợp thuộc $\mathcal E$. Suy ra:

$$
f^{-1}((a,\infty])\in\mathcal E.
$$

Vậy $\mathcal C\subseteq\mathcal G$.

Theo tiêu chuẩn họ sinh:

$$
\mathcal B([0,\infty])
=\sigma(\mathcal C)\subseteq\mathcal G.
$$

Kết luận $f$ đo được.

### 2.4. Các công thức nhận diện

Nếu $f_n\uparrow f$:

$$
\{f>a\}=\bigcup_n\{f_n>a\}.
$$

Nếu $f_n\downarrow f$:

$$
\{f<a\}=\bigcup_n\{f_n<a\}.
$$

Nếu $f_n\to f$ là các hàm thực hữu hạn:

$$
\{f>a\}
=
\bigcup_{k\ge1}\bigcup_{N\ge1}
\bigcap_{n\ge N}\{f_n>a+1/k\}.
$$

Do đó giới hạn điểm của các hàm thực đo được vẫn đo được.

**Hàm hợp.** Nếu $X:\Omega\to E$ và $g:E\to F$ đo được:

$$
(g\circ X)^{-1}(B)
=X^{-1}(g^{-1}(B)).
$$

Suy ra $g\circ X$ đo được.

**Vector ngẫu nhiên.** Để chứng minh $(X,Y)$ đo được, kiểm tra trước trên hình chữ nhật:

$$
(X,Y)^{-1}(A\times B)
=X^{-1}(A)\cap Y^{-1}(B).
$$

Các hình chữ nhật Borel sinh ra $\mathcal B(\mathbb R^2)$.

## DẠNG 3. CHỨNG MINH LÀ ĐỘ ĐO HOẶC XÁC SUẤT

### 3.1. Khung phương pháp

Cho $\nu:\mathcal E\to[0,\infty]$.

**Bước 0.** Kiểm tra $\nu$ xác định với mọi $A\in\mathcal E$.

**Bước 1.** Chứng minh $\nu(A)\ge0$ và $\nu(\varnothing)=0$.

**Bước 2.** Cho $(A_n)$ rời nhau đôi một. Chứng minh:

$$
\nu\left(\bigcup_nA_n\right)=\sum_n\nu(A_n).
$$

**Bước 3.** Nếu cần chứng minh là xác suất, kiểm tra thêm:

$$
\nu(E)=1.
$$

Nếu $\nu$ được định nghĩa bằng tích phân, dùng:

$$
\mathbf1_{\cup_nA_n}
=\sum_n\mathbf1_{A_n}
$$

và MCT.

### 3.2. Ví dụ — Độ đo trọng số

Cho $(E,\mathcal E,\mu)$ là không gian đo, $w:E\to[0,\infty]$ đo được.

Định nghĩa:

$$
\nu(A)=\int_Aw\,d\mu,\qquad A\in\mathcal E.
$$

Chứng minh $\nu$ là độ đo. Khi nào $\nu$ là xác suất?

**Giải.**

**Bước 0.** Vì $w$ và $\mathbf1_A$ đo được, không âm, nên:

$$
\nu(A)=\int_Ew\mathbf1_A\,d\mu
$$

xác định trong $[0,\infty]$.

**Bước 1.** Ta có $\nu(A)\ge0$ và:

$$
\nu(\varnothing)
=\int_Ew\mathbf1_\varnothing\,d\mu=0.
$$

**Bước 2.** Cho $A_n$ rời nhau đôi một và $A=\bigcup_{n\ge1}A_n$.

Khi đó:

$$
\mathbf1_A=\sum_{n\ge1}\mathbf1_{A_n}.
$$

Đặt:

$$
s_N=\sum_{n=1}^Nw\mathbf1_{A_n}.
$$

Ta có $s_N$ đo được, không âm và:

$$
s_N\uparrow w\mathbf1_A.
$$

Theo MCT:

$$
\begin{aligned}
\nu(A)
&=\int_Ew\mathbf1_A\,d\mu\\
&=\lim_{N\to\infty}\int_Es_N\,d\mu\\
&=\lim_{N\to\infty}\sum_{n=1}^N
\int_Ew\mathbf1_{A_n}\,d\mu\\
&=\sum_{n\ge1}\nu(A_n).
\end{aligned}
$$

Vậy $\nu$ là độ đo.

**Bước 3.** Ta có:

$$
\nu(E)=\int_Ew\,d\mu.
$$

Do đó:

$$
\boxed{
\nu\text{ là xác suất}
\iff \int_Ew\,d\mu=1.
}
$$

### 3.3. Biến thể — Phân phối của biến ngẫu nhiên

Cho $X:(\Omega,\mathcal A,\mathbb P)\to(E,\mathcal E)$ đo được. Đặt:

$$
\nu(B)=\mathbb P(X^{-1}(B)).
$$

Tính đo được của $X$ bảo đảm $\nu$ xác định.

Ta có:

$$
\nu(\varnothing)=0,\qquad \nu(E)=1.
$$

Với $B_n$ rời nhau đôi một, các ảnh ngược $X^{-1}(B_n)$ cũng rời nhau đôi một. Vì thế:

$$
\begin{aligned}
\nu\left(\bigcup_nB_n\right)
&=\mathbb P\left(\bigcup_nX^{-1}(B_n)\right)\\
&=\sum_n\mathbb P(X^{-1}(B_n))\\
&=\sum_n\nu(B_n).
\end{aligned}
$$

Vậy $\nu=\mathbb P^X$ là độ đo xác suất.

### 3.4. Biến thể — Độ đo trọng số qua ánh xạ

Cho $X:\Omega\to E$ đo được, $W:\Omega\to[0,\infty]$ đo được, $\mathbb E[W]=1$.

Đặt:

$$
\nu(B)=\mathbb E[W\mathbf1_{X^{-1}(B)}].
$$

Với $B_n$ rời nhau đôi một:

$$
W\mathbf1_{X^{-1}(\cup_nB_n)}
=\sum_nW\mathbf1_{X^{-1}(B_n)}.
$$

Dùng MCT suy ra σ-cộng tính. Ngoài ra:

$$
\nu(E)=\mathbb E[W]=1.
$$

Vậy $\nu$ là xác suất.

**Điểm cần nhớ:** Chứng minh độ đo mới không cần Machine đầy đủ. Thường chỉ cần hàm chỉ thị và MCT để xử lý σ-cộng tính.

## DẠNG 4. CHỨNG MINH TÍNH ĐỘC LẬP

### 4.1. Các định nghĩa

**Hai biến cố.** $A,B$ độc lập nếu:

$$
\mathbb P(A\cap B)=\mathbb P(A)\mathbb P(B).
$$

**Một họ biến cố.** $(A_i)_{i\in I}$ độc lập toàn phần nếu với mọi tập chỉ số hữu hạn khác rỗng $J\subseteq I$:

$$
\mathbb P\left(\bigcap_{j\in J}A_j\right)
=\prod_{j\in J}\mathbb P(A_j).
$$

Độc lập từng đôi không suy ra độc lập toàn phần.

**Hai σ-đại số.** $\mathcal F,\mathcal G$ độc lập nếu:

$$
\mathbb P(A\cap B)=\mathbb P(A)\mathbb P(B)
$$

với mọi $A\in\mathcal F$, $B\in\mathcal G$.

**Hai biến ngẫu nhiên.** $X,Y$ độc lập nếu $\sigma(X)$ và $\sigma(Y)$ độc lập.

Tương đương:

$$
\mathbb P(X\in A,Y\in B)
=\mathbb P(X\in A)\mathbb P(Y\in B)
$$

với mọi tập Borel $A,B$.

### 4.2. Định lý π–λ

Một π-system là họ tập đóng với giao hữu hạn.

Một λ-system $\mathcal L$ trên $\Omega$ thỏa mãn:

1. $\Omega\in\mathcal L$.
2. $A,B\in\mathcal L$, $A\subseteq B\Rightarrow B\setminus A\in\mathcal L$.
3. $A_n\in\mathcal L$, $A_n\uparrow A\Rightarrow A\in\mathcal L$.

Nếu $\mathcal C$ là π-system, $\mathcal L$ là λ-system và $\mathcal C\subseteq\mathcal L$, thì:

$$
\boxed{\sigma(\mathcal C)\subseteq\mathcal L.}
$$

### 4.3. Ví dụ — Độc lập từ hàm phân phối

Cho $X,Y$ là hai biến ngẫu nhiên thực. Giả sử:

$$
\mathbb P(X\le x,Y\le y)
=F_X(x)F_Y(y)
$$

với mọi $x,y\in\mathbb R$.

Chứng minh $X,Y$ độc lập.

**Giải.**

Đặt:

$$
\mathcal C=\{(-\infty,x]:x\in\mathbb R\}.
$$

Họ $\mathcal C$ là π-system và $\sigma(\mathcal C)=\mathcal B(\mathbb R)$.

**Lượt 1.** Cố định $y\in\mathbb R$, đặt $D_y=\{Y\le y\}$.

Xét:

$$
\mathcal L_y=
\{A\in\mathcal B(\mathbb R):
\mathbb P(X\in A,D_y)
=\mathbb P(X\in A)\mathbb P(D_y)\}.
$$

Ta chứng minh $\mathcal L_y$ là λ-system.

- $\mathbb R\in\mathcal L_y$ vì hai vế đều bằng $\mathbb P(D_y)$.
- Nếu $A\subseteq B$, $A,B\in\mathcal L_y$, lấy hiệu hai đẳng thức xác suất để suy ra $B\setminus A\in\mathcal L_y$.
- Nếu $A_n\uparrow A$, $A_n\in\mathcal L_y$, thì $\{X\in A_n\}\uparrow\{X\in A\}$. Dùng tính liên tục từ dưới của xác suất để suy ra $A\in\mathcal L_y$.

Vậy $\mathcal L_y$ là λ-system.

Theo giả thiết, với mọi $x$:

$$
\begin{aligned}
\mathbb P(X\le x,D_y)
&=F_X(x)F_Y(y)\\
&=\mathbb P(X\le x)\mathbb P(D_y).
\end{aligned}
$$

Do đó $\mathcal C\subseteq\mathcal L_y$.

Theo π–λ:

$$
\mathcal B(\mathbb R)=\sigma(\mathcal C)\subseteq\mathcal L_y.
$$

Suy ra với mọi $A\in\mathcal B(\mathbb R)$ và mọi $y$:

$$
\mathbb P(X\in A,Y\le y)
=\mathbb P(X\in A)\mathbb P(Y\le y).
$$

**Lượt 2.** Cố định $A\in\mathcal B(\mathbb R)$, đặt:

$$
\mathcal K_A=
\{B\in\mathcal B(\mathbb R):
\mathbb P(X\in A,Y\in B)
=\mathbb P(X\in A)\mathbb P(Y\in B)\}.
$$

Tương tự, $\mathcal K_A$ là λ-system.

Từ lượt 1, $\mathcal C\subseteq\mathcal K_A$. Theo π–λ:

$$
\mathcal B(\mathbb R)\subseteq\mathcal K_A.
$$

Vậy với mọi $A,B\in\mathcal B(\mathbb R)$:

$$
\mathbb P(X\in A,Y\in B)
=\mathbb P(X\in A)\mathbb P(Y\in B).
$$

Theo định nghĩa, $X,Y$ độc lập.

### 4.4. Biến thể — Hàm của hai biến độc lập

Nếu $X,Y$ độc lập và $f,g$ đo được, thì $f(X)$ và $g(Y)$ độc lập.

Với mọi tập đo được $A,B$ ở hai không gian đích:

$$
\begin{aligned}
&\mathbb P(f(X)\in A,g(Y)\in B)\\
&=\mathbb P(X\in f^{-1}(A),Y\in g^{-1}(B))\\
&=\mathbb P(X\in f^{-1}(A))
  \mathbb P(Y\in g^{-1}(B))\\
&=\mathbb P(f(X)\in A)\mathbb P(g(Y)\in B).
\end{aligned}
$$

Vậy $f(X)$ và $g(Y)$ độc lập.

**Ghi nhớ:** Good Sets + π–λ dùng khi chỉ biết độc lập trên họ sinh. Nếu giả thiết đã cho độc lập trên mọi tập đo được, có thể dùng định nghĩa trực tiếp.

## DẠNG 5. CHỨNG MINH ĐẲNG THỨC KỲ VỌNG — STANDARD MACHINE

### 5.1. Khung Machine

Muốn chứng minh một đẳng thức tích phân đúng cho mọi hàm đo được, thường làm theo bốn tầng:

1. Hàm chỉ thị $\mathbf1_B$.
2. Hàm đơn giản không âm $\sum a_k\mathbf1_{B_k}$.
3. Hàm đo được không âm, xấp xỉ bởi hàm đơn giản tăng và dùng MCT.
4. Hàm khả tích có dấu, tách phần dương và âm.

Trước khi chạy Machine, phải kiểm tra các hàm hợp cần tích phân là đo được.

### 5.2. Ví dụ — Công thức kỳ vọng theo phân phối

Cho $X:(\Omega,\mathcal A,\mathbb P)\to(E,\mathcal E)$ đo được, $\mu=\mathbb P^X$.

Chứng minh với mọi $h:E\to[0,\infty]$ đo được:

$$
\boxed{\int_Eh\,d\mu=\mathbb E[h(X)].}
$$

**Giải.**

**Bước 0.** Vì $h$ và $X$ đo được nên $h\circ X$ đo được.

**Tầng 1.** Cho $h=\mathbf1_B$, $B\in\mathcal E$:

$$
\begin{aligned}
\int_E\mathbf1_B\,d\mu
&=\mu(B)\\
&=\mathbb P(X^{-1}(B))\\
&=\mathbb E[\mathbf1_{X^{-1}(B)}]\\
&=\mathbb E[\mathbf1_B(X)].
\end{aligned}
$$

**Tầng 2.** Cho:

$$
h=\sum_{k=1}^ma_k\mathbf1_{B_k},
\qquad a_k\ge0.
$$

Bằng tuyến tính hữu hạn và tầng 1:

$$
\begin{aligned}
\int_Eh\,d\mu
&=\sum_{k=1}^ma_k\mu(B_k)\\
&=\sum_{k=1}^ma_k\mathbb E[\mathbf1_{B_k}(X)]\\
&=\mathbb E[h(X)].
\end{aligned}
$$

**Tầng 3.** Cho $h\ge0$ đo được.

Theo định lý xấp xỉ hàm đơn giản, tồn tại $s_n\ge0$ đơn giản sao cho $s_n\uparrow h$.

Khi đó $s_n(X)\uparrow h(X)$.

Áp dụng MCT trên $E$:

$$
\int_Eh\,d\mu
=\lim_n\int_Es_n\,d\mu.
$$

Theo tầng 2:

$$
\int_Es_n\,d\mu=\mathbb E[s_n(X)].
$$

Áp dụng MCT trên $\Omega$:

$$
\lim_n\mathbb E[s_n(X)]
=\mathbb E[h(X)].
$$

Vậy công thức đúng với mọi $h\ge0$ đo được.

**Tầng 4.** Giả sử $h$ khả tích đối với $\mu$.

Áp dụng tầng 3 cho $|h|$:

$$
\mathbb E[|h(X)|]=\int_E|h|\,d\mu<\infty.
$$

Do đó $h(X)$ khả tích.

Vì $h=h^+-h^-$, ta có:

$$
\begin{aligned}
\int_Eh\,d\mu
&=\int_Eh^+\,d\mu-\int_Eh^-\,d\mu\\
&=\mathbb E[h^+(X)]-\mathbb E[h^-(X)]\\
&=\mathbb E[h(X)].
\end{aligned}
$$

Vậy công thức đúng cho mọi $h\in L^1(\mu)$.

### 5.3. Biến thể — Tích kỳ vọng của hai biến độc lập

Cho $X,Y$ độc lập, $f,g\ge0$ đo được.

Chứng minh:

$$
\boxed{
\mathbb E[f(X)g(Y)]
=\mathbb E[f(X)]\mathbb E[g(Y)].
}
$$

**Tầng 1.** Với $f=\mathbf1_A$, $g=\mathbf1_B$:

$$
\begin{aligned}
\mathbb E[\mathbf1_A(X)\mathbf1_B(Y)]
&=\mathbb P(X\in A,Y\in B)\\
&=\mathbb P(X\in A)\mathbb P(Y\in B)\\
&=\mathbb E[\mathbf1_A(X)]
  \mathbb E[\mathbf1_B(Y)].
\end{aligned}
$$

**Tầng 2.** Cho:

$$
f=\sum_i a_i\mathbf1_{A_i},
\qquad
g=\sum_j b_j\mathbf1_{B_j},
$$

với các hệ số không âm.

Khai triển tích và dùng tầng 1:

$$
\begin{aligned}
\mathbb E[f(X)g(Y)]
&=\sum_i\sum_j a_ib_j
\mathbb E[\mathbf1_{A_i}(X)\mathbf1_{B_j}(Y)]\\
&=\sum_i\sum_j a_ib_j
\mathbb P(X\in A_i)\mathbb P(Y\in B_j)\\
&=\mathbb E[f(X)]\mathbb E[g(Y)].
\end{aligned}
$$

**Tầng 3.** Chọn các hàm đơn giản không âm $f_n\uparrow f$, $g_n\uparrow g$.

Khi đó:

$$
f_n(X)g_n(Y)\uparrow f(X)g(Y).
$$

Theo MCT và tầng 2:

$$
\begin{aligned}
\mathbb E[f(X)g(Y)]
&=\lim_n\mathbb E[f_n(X)g_n(Y)]\\
&=\lim_n\mathbb E[f_n(X)]\mathbb E[g_n(Y)]\\
&=\mathbb E[f(X)]\mathbb E[g(Y)].
\end{aligned}
$$

Đẳng thức đúng trong $[0,\infty]$.

**Tầng 4.** Nếu $f(X)$ và $g(Y)$ khả tích, áp dụng tầng 3 cho $|f|,|g|$:

$$
\mathbb E[|f(X)g(Y)|]
=\mathbb E[|f(X)|]\mathbb E[|g(Y)|]<\infty.
$$

Tách $f=f^+-f^-$, $g=g^+-g^-$ rồi khai triển bốn tích không âm. Do mọi tích đều khả tích, ta được:

$$
\mathbb E[f(X)g(Y)]
=\mathbb E[f(X)]\mathbb E[g(Y)].
$$

**Hệ quả:** Nếu $X,Y$ độc lập và khả tích:

$$
\mathbb E[XY]=\mathbb E[X]\mathbb E[Y].
$$

### 5.4. Biến thể — Giới hạn trên dãy tập

Cho $B_n\uparrow B$ và $f_n\uparrow f$, với $f_n\ge0$ đo được.

Đặt:

$$
h_n=f_n\mathbf1_{B_n},
\qquad
h=f\mathbf1_B.
$$

Ta có $h_n\uparrow h$.

Theo Machine:

$$
\mathbb E[f_n(X)\mathbf1_{X^{-1}(B_n)}]
=\int_Eh_n\,d\mathbb P^X.
$$

Theo MCT:

$$
\lim_n\int_Eh_n\,d\mathbb P^X
=\int_Eh\,d\mathbb P^X.
$$

Vậy:

$$
\boxed{
\lim_n\mathbb E[f_n(X)\mathbf1_{X^{-1}(B_n)}]
=\int_Bf\,d\mathbb P^X.
}
$$

## DẠNG 6. CHỨNG MINH TÍNH CHẤT HẦU KHẮP NƠI

### 6.1. Định nghĩa

Cho $(E,\mathcal E,\mu)$ là không gian đo.

Một tính chất $P(x)$ đúng $\mu$-hầu khắp nơi nếu tồn tại $N\in\mathcal E$, $\mu(N)=0$, sao cho $P(x)$ đúng với mọi $x\in E\setminus N$.

Nếu tập nơi tính chất sai là đo được, điều này tương đương:

$$
\boxed{
\mu(\{x:P(x)\text{ sai}\})=0.
}
$$

Hai hàm đo được $f,g$ bằng nhau hầu khắp nơi nếu:

$$
\mu(\{f\ne g\})=0.
$$

Dãy $f_n$ hội tụ đến $f$ hầu khắp nơi nếu tồn tại tập không $N$ sao cho:

$$
f_n(x)\to f(x),\qquad\forall x\notin N.
$$

### 6.2. Phương pháp nhận diện

**Phương pháp A — Tập ngoại lệ.**

Đặt $N=\{x:P(x)\text{ sai}\}$. Chứng minh $N$ đo được và $\mu(N)=0$.

**Phương pháp B — Hàm chỉ thị.**

Với tập ngoại lệ đo được $N$:

$$
\mu(N)=\int_E\mathbf1_N\,d\mu.
$$

Nếu chứng minh được tích phân này bằng $0$, suy ra $P$ đúng hầu khắp nơi.

**Phương pháp C — Tích phân của hàm không âm bằng 0.**

Nếu $f\ge0$ đo được và:

$$
\int_Ef\,d\mu=0,
$$

thì $f=0$ hầu khắp nơi.

**Phương pháp D — Hợp đếm được các tập không.**

Nếu $\mu(N_n)=0$ với mọi $n$, thì:

$$
\mu\left(\bigcup_nN_n\right)=0.
$$

Vì vậy, giao đếm được các tính chất đúng hầu khắp nơi vẫn đúng hầu khắp nơi.

### 6.3. Ví dụ — Tích phân bằng 0 suy ra bằng 0 hầu khắp nơi

Cho $f:E\to[0,\infty]$ đo được và:

$$
\int_Ef\,d\mu=0.
$$

Chứng minh $f=0$ $\mu$-hầu khắp nơi.

**Giải.**

Đặt:

$$
N=\{x:f(x)>0\}.
$$

Vì $f$ đo được, $N\in\mathcal E$.

Với mỗi $n\ge1$, đặt:

$$
N_n=\left\{x:f(x)>\frac1n\right\}.
$$

Ta có:

$$
N=\bigcup_{n\ge1}N_n.
$$

Trên $N_n$, $f>1/n$, nên:

$$
\frac1n\mathbf1_{N_n}\le f.
$$

Lấy tích phân:

$$
\frac1n\mu(N_n)
=\int_E\frac1n\mathbf1_{N_n}\,d\mu
\le\int_Ef\,d\mu=0.
$$

Do đó $\mu(N_n)=0$ với mọi $n$.

Theo tính dưới cộng tính:

$$
\mu(N)
\le\sum_{n\ge1}\mu(N_n)=0.
$$

Vậy $\mu(N)=0$, tức là:

$$
\boxed{f=0\quad\mu\text{-hầu khắp nơi}.}
$$

**Chiều đảo.** Nếu $f\ge0$ đo được và $f=0$ hầu khắp nơi, thì $\int_Ef\,d\mu=0$ vì tích phân Lebesgue không thay đổi khi sửa hàm trên một tập có độ đo bằng $0$.

### 6.4. Biến thể — Hai hàm bằng nhau hầu khắp nơi

Giả sử $f,g$ là các hàm thực đo được và:

$$
\int_E|f-g|\,d\mu=0.
$$

Đặt $h=|f-g|\ge0$.

Theo kết quả trên, $h=0$ hầu khắp nơi, nghĩa là:

$$
\boxed{f=g\quad\mu\text{-hầu khắp nơi}.}
$$

Nếu $f,g$ khả tích, chiều đảo cũng đúng.

### 6.5. Biến thể — Từ kỳ vọng bằng 0 đến biến ngẫu nhiên bằng 0

Nếu $X\ge0$ hầu chắc chắn và $\mathbb E[X]=0$, thì:

$$
\boxed{X=0\quad\text{hầu chắc chắn}.}
$$

Thật vậy, với mọi $n\ge1$:

$$
\frac1n\mathbf1_{\{X>1/n\}}\le X
$$

ngoài một tập không nếu $X$ chỉ không âm hầu chắc chắn.

Suy ra:

$$
\frac1n\mathbb P(X>1/n)\le\mathbb E[X]=0.
$$

Do đó $\mathbb P(X>1/n)=0$.

Vì:

$$
\{X>0\}=\bigcup_{n\ge1}\{X>1/n\},
$$

suy ra $\mathbb P(X>0)=0$. Kết hợp $X\ge0$ hầu chắc chắn, ta được $\mathbb P(X=0)=1$.

### 6.6. Biến thể — Hội tụ hầu khắp nơi từ tổng xác suất

Cho các biến cố $A_n$ thỏa mãn:

$$
\sum_{n\ge1}\mathbb P(A_n)<\infty.
$$

Chứng minh chỉ có hữu hạn $A_n$ xảy ra hầu chắc chắn.

Đặt:

$$
B_m=\bigcup_{n\ge m}A_n.
$$

Khi đó $B_m\downarrow\limsup_nA_n$.

Theo tính dưới cộng tính:

$$
\mathbb P(B_m)\le\sum_{n\ge m}\mathbb P(A_n)\to0.
$$

Vì $\mathbb P$ hữu hạn, tính liên tục từ trên cho:

$$
\mathbb P(\limsup_nA_n)
=\lim_m\mathbb P(B_m)=0.
$$

Do $\limsup_nA_n$ là biến cố xảy ra vô hạn lần, suy ra chỉ hữu hạn $A_n$ xảy ra hầu chắc chắn.

Đây là bổ đề Borel–Cantelli thứ nhất; không cần giả thiết độc lập.

## PHẦN CUỐI. CHIẾN THUẬT CHỌN PHƯƠNG PHÁP

### 1. Nhìn kết luận để chọn điểm xuất phát

| Kết luận cần chứng minh | Điểm xuất phát | Công cụ |
|---|---|---|
| $\mathcal G$ là σ-đại số | $\Omega$, phần bù, hợp đếm được | Ba tiên đề |
| $f$ đo được | $f^{-1}(B)$ | Good Sets + họ sinh |
| $\nu$ là độ đo | $\nu(\varnothing)$, σ-cộng tính | Hàm chỉ thị + MCT |
| $\nu$ là xác suất | Các tiên đề độ đo và $\nu(E)=1$ | Định nghĩa |
| $X,Y$ độc lập | $\mathbb P(X\in A,Y\in B)$ | π–λ hai lượt |
| Đẳng thức kỳ vọng | $f=\mathbf1_A$ | Machine |
| $f=0$ hầu khắp nơi | $\{f>1/n\}$ | Hàm chỉ thị + tích phân |
| Giới hạn tích phân | $f_n\mathbf1_{A_n}$ | MCT/Fatou/DCT |

### 2. Ba khung chứng minh cần thuộc nguyên vẹn

**GOOD SETS**

$$
\boxed{
\text{Đặt lớp tập tốt}
\to
\text{chứng minh tính đóng}
\to
\text{chứa họ sinh}
\to
\text{mở rộng}.
}
$$

Phải xác định đúng lớp tập tốt là σ-đại số hay λ-system.

**STANDARD MACHINE**

$$
\boxed{
\mathbf1_A
\to
\sum_ka_k\mathbf1_{A_k}
\to
f\ge0
\to
f\in L^1.
}
$$

Tầng không âm dùng MCT; tầng có dấu dùng phần dương, phần âm và kiểm tra khả tích.

**HẦU KHẮP NƠI**

$$
\boxed{
\text{Tập ngoại lệ}
\to
\text{chứng minh đo được}
\to
\text{chứng minh độ đo bằng 0}.
}
$$

Khi có tích phân của hàm không âm bằng 0, dùng các tập mức $\{f>1/n\}$.

### 3. Những lỗi cần tránh

1. Chứng minh đóng với hợp hữu hạn rồi kết luận là σ-đại số.
2. Không kiểm tra tính đo được của hàm hoặc ảnh ngược trước khi tích phân.
3. Cho rằng mọi lớp Good Sets đều là σ-đại số.
4. Dùng π–λ khi họ sinh chưa được kiểm tra là π-system.
5. Chứng minh độ đo nhưng quên σ-cộng tính.
6. Chứng minh xác suất nhưng quên điều kiện tổng khối lượng bằng $1$.
7. Áp dụng MCT cho dãy không tăng hoặc không âm.
8. Lấy hiệu hai tích phân đều bằng $+\infty$.
9. Chỉ kiểm tra độc lập từng đôi rồi kết luận độc lập toàn phần.
10. Chứng minh một tính chất đúng ngoài một tập nhỏ nhưng chưa chỉ ra tập ngoại lệ có độ đo bằng $0$.

### 4. Thứ tự ôn tập đề đóng

**Ưu tiên 1 — Định nghĩa:** σ-đại số, độ đo, đo được, độc lập, hầu khắp nơi.

**Ưu tiên 2 — Phương pháp:** Good Sets, π–λ hai lượt, Machine bốn tầng.

**Ưu tiên 3 — Công cụ:** Ảnh ngược, hàm chỉ thị, MCT, Fatou, DCT.

**Ưu tiên 4 — Tự chứng minh:** Làm lại sáu ví dụ chính mà không nhìn lời giải.

**Nguyên tắc chung:** Bắt đầu từ định nghĩa của đối tượng cần chứng minh. Dùng hàm chỉ thị để chuyển tập thành hàm, Good Sets để mở rộng từ họ sinh, Machine để mở rộng từ hàm chỉ thị và các định lý hội tụ để xử lý giới hạn.

