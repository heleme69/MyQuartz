
> [!def] (Hàm lồi và miền xác định)
> Đặt $\overline{\mathbb{R}} := \mathbb{R} \cup \{+\infty\}$. Cho $S \subset \mathbb{R}^n$ và $f : S \to \overline{\mathbb{R}}$. Miền xác định của $f$, ký hiệu $\operatorname{dom} f$, được xác định bởi:
> $$\operatorname{dom} f := \{x \in S \mid f(x) < +\infty\}.$$
> 1. Hàm $f$ được gọi là chính thường (proper) nếu $\operatorname{dom} f \neq \emptyset$.
> 2. Hàm $f$ được gọi là lồi trên $S$ nếu với mọi $a, b \in S$ và với mọi $\lambda \in [0, 1]$:
>    $$f(\lambda a + (1 - \lambda)b) \le \lambda f(a) + (1 - \lambda)f(b).$$
>    Nếu bất đẳng thức trên xảy ra với dấu "$<$" khi $a \neq b$ và $\lambda \in (0, 1)$ thì $f$ được gọi là lồi chặt.
> 3. Hàm $f$ được gọi là lõm nếu $-f$ là hàm lồi.

> [!def] (Đồ thị, trên đồ thị và tập mức dưới)
> Cho $S \subset \mathbb{R}^n$ và $f : S \to \overline{\mathbb{R}}$.
> 1. Đồ thị của $f$ được xác định bởi:
>    $$G_f := \{(x, f(x)) \mid x \in \operatorname{dom} f\}.$$
> 2. Trên đồ thị (epigraph) của $f$ được xác định bởi:
>    $$\operatorname{epi} f := \{(x, \gamma) \in S \times \mathbb{R} \mid f(x) \le \gamma\}.$$
> 3. Tập mức dưới (sublevel set) của $f$ (với mức $\lambda \in \mathbb{R}$) được xác định bởi:
>    $$L_f(\lambda) := \{x \in S \mid f(x) \le \lambda\} = \{x \in S \mid (x, \lambda) \in \operatorname{epi} f\}.$$

> [!def] (Hàm tựa lồi và hàm tựa lõm)
> Cho $S \subset \mathbb{R}^n$ là tập lồi và $f : S \to \mathbb{R}$.
> 1. Hàm $f$ được gọi là tựa lồi (quasi-convex) trên $S$ nếu với mọi $x, y \in S$ và $\lambda \in [0, 1]$:
>    $$f(\lambda x + (1 - \lambda)y) \le \max\{f(x), f(y)\}.$$
> 2. Hàm $f$ được gọi là tựa lõm (quasi-concave) nếu $-f$ là hàm tựa lồi, tương đương:
>    $$f(\lambda x + (1 - \lambda)y) \ge \min\{f(x), f(y)\}.$$
>
> Khác với tính lồi thông thường, tính tựa lồi chỉ yêu cầu giá trị hàm tại một điểm trên đoạn thẳng không vượt quá giá trị lớn nhất tại hai đầu mút.

> [!prp] (Đặc trưng hàm tựa lồi qua tập mức dưới)
> Cho $S \subset \mathbb{R}^n$ là tập lồi và $f : S \to \mathbb{R}$. Khi đó:
> $$f \text{ tựa lồi} \iff L_f(\alpha) = \{x \in S \mid f(x) \le \alpha\} \text{ lồi}, \quad \forall \alpha \in \mathbb{R}.$$
> Tương tự, $f$ tựa lõm khi và chỉ khi mọi tập mức trên
> $$U_f(\alpha) = \{x \in S \mid f(x) \ge \alpha\}$$
> đều lồi.

> [!prf]
> $(\Longrightarrow)$ Giả sử $f$ tựa lồi theo **(Hàm tựa lồi và hàm tựa lõm)**. Với $\alpha \in \mathbb{R}$ bất kỳ, lấy $x, y \in L_f(\alpha)$ và $\lambda \in [0, 1]$.
> Theo **(Đồ thị, trên đồ thị và tập mức dưới)**, ta có $f(x) \le \alpha$ và $f(y) \le \alpha$.
> Do $f$ tựa lồi:
> $$f(\lambda x + (1 - \lambda)y) \le \max\{f(x), f(y)\} \le \alpha.$$
> Suy ra $\lambda x + (1 - \lambda)y \in L_f(\alpha)$. Vậy $L_f(\alpha)$ lồi.
>
> $(\Longleftarrow)$ Giả sử $L_f(\alpha)$ lồi với mọi $\alpha \in \mathbb{R}$.
> Lấy $x, y \in S$ và $\lambda \in [0, 1]$. Đặt $\alpha = \max\{f(x), f(y)\}$.
> Khi đó $f(x), f(y) \le \alpha$, nên $x, y \in L_f(\alpha)$.
> Do $L_f(\alpha)$ lồi nên $\lambda x + (1 - \lambda)y \in L_f(\alpha)$, tức là:
> $$f(\lambda x + (1 - \lambda)y) \le \alpha = \max\{f(x), f(y)\}.$$
> Vậy $f$ tựa lồi.
>
> Đối với hàm tựa lõm, áp dụng kết quả trên cho $-f$, đồng thời nhận xét:
> $$L_{-f}(-\alpha) = \{x \in S \mid f(x) \ge \alpha\} = U_f(\alpha).$$
> Do đó $f$ tựa lõm khi và chỉ khi mọi tập mức trên của $f$ đều lồi.

> [!prp] (Quan hệ giữa hàm lồi và hàm tựa lồi)
> Cho $S \subset \mathbb{R}^n$ là tập lồi và $f : S \to \mathbb{R}$. Khi đó:
> 1. Nếu $f$ lồi thì $f$ tựa lồi. Chiều ngược lại không nhất thiết đúng.
> 2. Nếu $f$ lõm thì $f$ tựa lõm. Chiều ngược lại không nhất thiết đúng.

> [!prf]
> 1. Giả sử $f$ lồi theo **(Hàm lồi và miền xác định)**. Với mọi $x, y \in S$ và $\lambda \in [0, 1]$:
>    $$f(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda)f(y).$$
>    Vì $\lambda, 1 - \lambda \ge 0$ và $\lambda + (1 - \lambda) = 1$, ta có:
>    $$\lambda f(x) + (1 - \lambda)f(y) \le \max\{f(x), f(y)\}.$$
>    Kết hợp lại ta được $f(\lambda x + (1 - \lambda)y) \le \max\{f(x), f(y)\}$, vậy $f$ tựa lồi theo **(Hàm tựa lồi và hàm tựa lõm)**.
>    Phản ví dụ cho chiều ngược lại: xét $f(x) = x^3$ trên $\mathbb{R}$. Vì $f$ đơn điệu tăng trên $\mathbb{R}$, với mọi $x, y \in \mathbb{R}$ và $\lambda \in [0, 1]$ ta có $\min\{x, y\} \le \lambda x + (1 - \lambda)y \le \max\{x, y\}$, suy ra $f(\lambda x + (1 - \lambda)y) \le \max\{f(x), f(y)\}$ nên $f$ tựa lồi. Tuy nhiên $f''(x) = 6x < 0$ với $x < 0$, nên $f$ không lồi trên $\mathbb{R}$.
>
> 2. Nếu $f$ lõm thì $-f$ lồi theo **(Hàm lồi và miền xác định)**. Theo phần 1, $-f$ tựa lồi, nên $f$ tựa lõm theo **(Hàm tựa lồi và hàm tựa lõm)**.
>    Chiều ngược lại cũng sai: hàm $f(x) = x^3$ vừa tựa lồi vừa tựa lõm do đơn điệu tăng, nhưng không lõm trên toàn $\mathbb{R}$ vì $f''(x) > 0$ khi $x > 0$.

> [!prp] (Tập nghiệm cực tiểu của hàm tựa lồi)
> Cho $S \subset \mathbb{R}^n$ là tập lồi và $f : S \to \mathbb{R}$ là hàm tựa lồi. Nếu $f$ đạt giá trị nhỏ nhất $m$ trên $S$, thì tập nghiệm cực tiểu toàn cục
> $$M = \operatorname{argmin}_{x \in S} f(x) = \{x \in S \mid f(x) = m\}$$
> là tập lồi.

> [!prf]
> Vì $m = \min_{x \in S} f(x)$, ta có $f(x) \ge m$ với mọi $x \in S$.
> Do đó:
> $$M = \{x \in S \mid f(x) \le m\} = L_f(m).$$
> Vì $f$ tựa lồi, theo **(Đặc trưng hàm tựa lồi qua tập mức dưới)**, tập $L_f(m)$ lồi. Suy ra $M$ lồi.

> [!rem] (Điểm cực biên)
> Cho $S \subset \mathbb{R}^n$ là một tập lồi. Điểm $x^* \in S$ được gọi là điểm cực biên (extreme point) của $S$ nếu nó không thể biểu diễn thành tổ hợp lồi chặt của hai điểm phân biệt thuộc $S$; tức là nếu tồn tại $a, b \in S$ và $\lambda \in (0, 1)$ sao cho $x^* = \lambda a + (1 - \lambda)b$ thì bắt buộc $a = b = x^*$.

> [!prp] (Điểm cực đại của hàm tựa lồi trên tập lồi)
> Cho $S \subset \mathbb{R}^n$ là một tập lồi và $f : S \to \mathbb{R}$ là một hàm tựa lồi trên $S$.
> 1. Nếu $f$ đạt cực đại toàn cục trên $S$ tại một điểm trong tương đối $a \in \operatorname{ri}(S)$ thì $f$ là hàm hằng trên $S$.
> 2. Nếu $S$ là tập lồi compact khác rỗng và $f$ đạt cực đại toàn cục trên $S$ tại một điểm $x^* \in S$, thì $f$ đạt cực đại tại ít nhất một điểm cực biên của $S$ (nếu cực đại là duy nhất thì $x^*$ bắt buộc phải là điểm cực biên của $S$).

> [!prf]
> 1. Giả sử $f$ đạt cực đại trên $S$ tại điểm trong tương đối $a \in \operatorname{ri}(S)$, tức là $f(z) \le f(a)$ với mọi $z \in S$.
>    Lấy một điểm $x \in S$ bất kỳ. Vì $a \in \operatorname{ri}(S)$, theo đặc trưng của phần trong tương đối, tồn tại $y \in S$ và $\lambda \in (0, 1)$ sao cho $a = \lambda x + (1 - \lambda)y$.
>    Do $a$ là điểm cực đại nên $f(x) \le f(a)$ và $f(y) \le f(a)$.
>    Giả sử phản chứng $f(x) < f(a)$. Khi đó có thể chọn số thực $\alpha$ sao cho $\max\{f(x), f(y)\} \le \alpha < f(a)$.
>    Điều này suy ra $x, y \in L_f(\alpha)$. Vì $f$ là hàm tựa lồi, theo **(Đặc trưng hàm tựa lồi qua tập mức dưới)**, tập mức dưới $L_f(\alpha)$ là tập lồi, kéo theo:
>    $$a = \lambda x + (1 - \lambda)y \in L_f(\alpha) \implies f(a) \le \alpha < f(a),$$
>    vô lý. Do đó phải có $f(x) = f(a)$ với mọi $x \in S$, tức $f$ là hàm hằng trên $S$.
>
> 2. Ta chứng minh bằng quy nạp theo số chiều $d = \dim(S) \ge 0$ của tập lồi compact khác rỗng $S$:
>    - Với $d = 0$: Tập $S$ chỉ gồm duy nhất một điểm $\{x^*\}$, điểm này hiển nhiên là điểm cực biên của $S$ theo **(Điểm cực biên)** và đạt cực đại.
>    - Giả sử mệnh đề đúng với mọi tập lồi compact khác rỗng có số chiều nhỏ hơn $d$ ($d \ge 1$). Xét tập $S$ có $\dim(S) = d$ và $x^* \in S$ là điểm đạt cực đại toàn cục của $f$ trên $S$.
>    - Trường hợp 1: Nếu $x^* \in \operatorname{ri}(S)$, theo ý 1 thì $f$ là hàm hằng trên $S$. Vì $S$ là tập lồi compact khác rỗng trong $\mathbb{R}^n$, tập điểm cực biên $\operatorname{ext}(S) \neq \emptyset$. Chọn bất kỳ $e \in \operatorname{ext}(S)$, ta có $f(e) = f(x^*)$.
>    - Trường hợp 2: Nếu $x^* \notin \operatorname{ri}(S)$, tức là $x^*$ nằm trên biên tương đối của $S$. Theo định lý siêu phẳng tựa, tồn tại một siêu phẳng tựa $H$ của $S$ đi qua $x^*$ sao cho $S \not\subset H$.
>      Đặt $F := S \cap H$. Khi đó $F$ là tập con lồi compact khác rỗng của $S$ (do $x^* \in F$) và $\dim(F) \le d - 1$.
>      Hơn nữa, hạn chế của $f$ lên $F$ vẫn là hàm tựa lồi và đạt cực đại toàn cục trên $F$ tại $x^*$. Áp dụng giả thiết quy nạp cho $F$, tồn tại một điểm cực biên $e$ của $F$ sao cho $f(e) = f(x^*)$.
>      Ta kiểm tra $e$ cũng là điểm cực biên của $S$: giả sử $e = \lambda a + (1 - \lambda)b$ với $a, b \in S$ và $\lambda \in (0, 1)$. Vì $H$ là siêu phẳng tựa của $S$ (giả sử $S$ nằm trong nửa không gian đóng $\{\langle c, z \rangle \le \beta\}$ và $H = \{\langle c, z \rangle = \beta\}$), ta có $\langle c, a \rangle \le \beta$, $\langle c, b \rangle \le \beta$ và:
>      $$\beta = \langle c, e \rangle = \lambda \langle c, a \rangle + (1 - \lambda)\langle c, b \rangle.$$
>      Do $\lambda, 1 - \lambda > 0$, điều này buộc $\langle c, a \rangle = \langle c, b \rangle = \beta$, tức $a, b \in S \cap H = F$. Vì $e$ là điểm cực biên của $F$ nên $a = b = e$. Theo **(Điểm cực biên)**, $e$ là điểm cực biên của $S$.
>    - Đặc biệt, nếu $x^*$ là điểm cực đại duy nhất của $f$ trên $S$, thì $e$ phải trùng với $x^*$, suy ra $x^*$ là điểm cực biên của $S$.

> [!prp] (Đặc trưng tính lồi qua trên đồ thị)
> Hàm $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là lồi nếu và chỉ nếu $\operatorname{epi} f$ là một tập con lồi của không gian tích $\mathbb{R}^n \times \mathbb{R}$.

> [!prf]
> $(\Longrightarrow)$ Giả sử $f$ là hàm lồi theo **(Hàm lồi và miền xác định)**. Lấy hai điểm bất kỳ $(x_1, \gamma_1), (x_2, \gamma_2) \in \operatorname{epi} f$ và $\lambda \in [0, 1]$.
> Theo **(Đồ thị, trên đồ thị và tập mức dưới)**, ta có $f(x_1) \le \gamma_1$ và $f(x_2) \le \gamma_2$.
> Xét tổ hợp lồi:
> $$\lambda (x_1, \gamma_1) + (1 - \lambda)(x_2, \gamma_2) = (\lambda x_1 + (1 - \lambda)x_2, \lambda \gamma_1 + (1 - \lambda)\gamma_2).$$
> Do $f$ lồi, ta có:
> $$f(\lambda x_1 + (1 - \lambda)x_2) \le \lambda f(x_1) + (1 - \lambda)f(x_2) \le \lambda \gamma_1 + (1 - \lambda)\gamma_2.$$
> Điều này suy ra $(\lambda x_1 + (1 - \lambda)x_2, \lambda \gamma_1 + (1 - \lambda)\gamma_2) \in \operatorname{epi} f$. Vậy $\operatorname{epi} f$ là tập lồi.
> 
> $(\Longleftarrow)$ Giả sử $\operatorname{epi} f$ là tập lồi. Lấy $x_1, x_2 \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> Nếu $f(x_1) = +\infty$ hoặc $f(x_2) = +\infty$, bất đẳng thức tính lồi hiển nhiên đúng với $\lambda \in (0, 1)$ vì vế phải bằng $+\infty$ (còn $\lambda = 0, 1$ là đẳng thức).
> Nếu $x_1, x_2 \in \operatorname{dom} f$, thì $(x_1, f(x_1)), (x_2, f(x_2)) \in \operatorname{epi} f$.
> Vì $\operatorname{epi} f$ lồi, với mọi $\lambda \in [0, 1]$:
> $$(\lambda x_1 + (1 - \lambda)x_2, \lambda f(x_1) + (1 - \lambda)f(x_2)) \in \operatorname{epi} f.$$
> Theo **(Đồ thị, trên đồ thị và tập mức dưới)**:
> $$f(\lambda x_1 + (1 - \lambda)x_2) \le \lambda f(x_1) + (1 - \lambda)f(x_2).$$
> Vậy $f$ là hàm lồi.

> [!prp] (Bất đẳng thức Jensen)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$. Khi đó $f$ là lồi nếu và chỉ nếu với mọi $m \in \mathbb{N}$, mọi $x_i \in \mathbb{R}^n$ và mọi $\lambda_i \ge 0$ thỏa mãn $\sum_{i=1}^m \lambda_i = 1$, ta luôn có:
> $$f\left(\sum_{i=1}^m \lambda_i x_i\right) \le \sum_{i=1}^m \lambda_i f(x_i).$$

> [!prf]
> $(\Longleftarrow)$ Khi chọn $m = 2$, bất đẳng thức trở thành $f(\lambda_1 x_1 + \lambda_2 x_2) \le \lambda_1 f(x_1) + \lambda_2 f(x_2)$ với $\lambda_1 + \lambda_2 = 1$, chính là định nghĩa hàm lồi trong **(Hàm lồi và miền xác định)**.
> 
> $(\Longrightarrow)$ Nếu có hệ số $\lambda_i = 0$, ta có thể bỏ số hạng tương ứng khỏi tổng (với quy ước $0 \cdot (+\infty) = 0$). Nếu tồn tại $i$ sao cho $\lambda_i > 0$ và $f(x_i) = +\infty$, vế phải bằng $+\infty$ nên bất đẳng thức hiển nhiên đúng. Do đó chỉ cần xét $f(x_i) < +\infty$ với mọi $i$. Ta chứng minh bằng quy nạp theo $m$:
> - Với $m = 1$: Bất đẳng thức trở thành $f(x_1) \le f(x_1)$ (đúng).
> - Với $m = 2$: Đúng do giả thiết $f$ là hàm lồi.
> - Giả sử mệnh đề đúng với $m = k \ge 2$. Ta cần chứng minh đúng với $m = k + 1$.
> 
> Xét $x_1, \dots, x_{k+1} \in \mathbb{R}^n$ và $\lambda_1, \dots, \lambda_{k+1} \ge 0$ sao cho $\sum_{i=1}^{k+1} \lambda_i = 1$.
> Nếu $\lambda_{k+1} = 1$ thì $\lambda_i = 0$ với mọi $i = 1, \dots, k$, bất đẳng thức đúng một cách tầm thường.
> Nếu $\lambda_{k+1} < 1$, ta thấy:
> $$\sum_{i=1}^k \frac{\lambda_i}{1 - \lambda_{k+1}} = 1.$$
> Khi đó ta có:
> $$f\left(\sum_{i=1}^{k+1} \lambda_i x_i\right) = f\left((1 - \lambda_{k+1})\sum_{i=1}^k \frac{\lambda_i}{1 - \lambda_{k+1}}x_i + \lambda_{k+1} x_{k+1}\right).$$
> Do $f$ lồi (trường hợp $m = 2$), ta suy ra:
> $$f\left(\sum_{i=1}^{k+1} \lambda_i x_i\right) \le (1 - \lambda_{k+1})f\left(\sum_{i=1}^k \frac{\lambda_i}{1 - \lambda_{k+1}} x_i\right) + \lambda_{k+1} f(x_{k+1}).$$
> Áp dụng giả thiết quy nạp cho $k$ số hạng bên trong $f$, ta có:
> $$f\left(\sum_{i=1}^{k+1} \lambda_i x_i\right) \le (1 - \lambda_{k+1})\sum_{i=1}^k \frac{\lambda_i}{1 - \lambda_{k+1}} f(x_i) + \lambda_{k+1} f(x_{k+1}) = \sum_{i=1}^{k+1} \lambda_i f(x_i).$$
> Vậy khẳng định đúng với $m = k + 1$. Theo nguyên lý quy nạp, bất đẳng thức đúng với mọi $m \in \mathbb{N}$.

> [!prp] (Đặc trưng tính lồi qua hạn chế trên đoạn thẳng)
> Cho $C \subset \mathbb{R}^n$ là một tập lồi và $f : C \to \overline{\mathbb{R}}$. Khi đó $f$ là hàm lồi trên $C$ khi và chỉ khi với mọi $x, y \in C$ cố định, hàm một biến $\varphi : [0, 1] \to \overline{\mathbb{R}}$ xác định bởi:
> $$\varphi(t) := f(tx + (1 - t)y)$$
> là hàm lồi trên đoạn $[0, 1]$.

> [!prf]
> $(\Longleftarrow)$ Giả sử với mọi $x, y \in C$, hàm $\varphi(t) := f(tx + (1 - t)y)$ là hàm lồi trên $[0, 1]$.
> Lấy bất kỳ $x, y \in C$ và $\lambda \in [0, 1]$. Nhận thấy $\varphi(1) = f(x)$ và $\varphi(0) = f(y)$.
> Áp dụng tính lồi của $\varphi$ theo **(Hàm lồi và miền xác định)** cho hai điểm $t_1 = 1, t_2 = 0 \in [0, 1]$ với trọng số $\lambda$:
> $$\begin{aligned}
> f(\lambda x + (1 - \lambda)y) &= \varphi(\lambda) \\
> &= \varphi(\lambda \cdot 1 + (1 - \lambda) \cdot 0) \\
> &\le \lambda \varphi(1) + (1 - \lambda)\varphi(0) \\
> &= \lambda f(x) + (1 - \lambda)f(y).
> \end{aligned}$$
> Do đó $f$ là hàm lồi trên $C$.
> 
> $(\Longrightarrow)$ Ngược lại, giả sử $f$ là hàm lồi trên $C$. Lấy bất kỳ $x, y \in C$ cố định, và lấy $t_1, t_2 \in [0, 1]$, $\lambda \in [0, 1]$.
> Đặt $u := t_1 x + (1 - t_1)y \in C$ và $v := t_2 x + (1 - t_2)y \in C$ (do $C$ là tập lồi).
> Ta biểu diễn tổ hợp lồi của $t_1$ và $t_2$ dưới dạng tổ hợp lồi của $u$ và $v$:
> $$\begin{aligned}
> \big(\lambda t_1 + (1 - \lambda)t_2\big)x + \big(1 - \lambda t_1 - (1 - \lambda)t_2\big)y &= \lambda\big(t_1 x + (1 - t_1)y\big) + (1 - \lambda)\big(t_2 x + (1 - t_2)y\big) \\
> &= \lambda u + (1 - \lambda)v.
> \end{aligned}$$
> Áp dụng tính lồi của $f$ theo **(Hàm lồi và miền xác định)** tại hai điểm $u, v \in C$:
> $$\begin{aligned}
> \varphi(\lambda t_1 + (1 - \lambda)t_2) &= f(\lambda u + (1 - \lambda)v) \\
> &\le \lambda f(u) + (1 - \lambda)f(v) \\
> &= \lambda \varphi(t_1) + (1 - \lambda)\varphi(t_2).
> \end{aligned}$$
> Vậy $\varphi$ là hàm lồi trên $[0, 1]$.

> [!prp] (Phép nhân vô hướng không âm và tổng hữu hạn các hàm lồi)
> Cho $f_1, \dots, f_m : \mathbb{R}^n \to \overline{\mathbb{R}}$ là các hàm lồi và $\alpha_1, \dots, \alpha_m \ge 0$ là các số thực không âm. Khi đó:
> 1. $\alpha_i f_i$ là hàm lồi với mọi $i = 1, \dots, m$ (với quy ước $0 \cdot (+\infty) = 0$).
> 2. Hàm tổng $\sum_{i=1}^m f_i$ là hàm lồi.
> 3. Tổ hợp tuyến tính không âm $\sum_{i=1}^m \alpha_i f_i$ là hàm lồi.

> [!prf]
> Lấy bất kỳ $x, y \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> 
> 1. Xét hàm $h(x) = \alpha_i f_i(x)$ với $\alpha_i \ge 0$.
>    Vì $f_i$ là hàm lồi theo **(Hàm lồi và miền xác định)**, ta có:
>    $$f_i(\lambda x + (1 - \lambda)y) \le \lambda f_i(x) + (1 - \lambda)f_i(y).$$
>    Nhân hai vế bất đẳng thức với $\alpha_i \ge 0$, ta được:
>    $$\alpha_i f_i(\lambda x + (1 - \lambda)y) \le \lambda (\alpha_i f_i(x)) + (1 - \lambda)(\alpha_i f_i(y)),$$
>    tức là $h(\lambda x + (1 - \lambda)y) \le \lambda h(x) + (1 - \lambda)h(y)$. Vậy $\alpha_i f_i$ là hàm lồi.
> 
> 2. Xét hàm $S(x) = \sum_{i=1}^m f_i(x)$.
>    Do mỗi $f_i$ lồi nên với mọi $i = 1, \dots, m$:
>    $$f_i(\lambda x + (1 - \lambda)y) \le \lambda f_i(x) + (1 - \lambda)f_i(y).$$
>    Cộng vế theo vế $m$ bất đẳng thức trên:
>    $$\sum_{i=1}^m f_i(\lambda x + (1 - \lambda)y) \le \sum_{i=1}^m \big(\lambda f_i(x) + (1 - \lambda)f_i(y)\big) = \lambda \sum_{i=1}^m f_i(x) + (1 - \lambda)\sum_{i=1}^m f_i(y),$$
>    suy ra $S(\lambda x + (1 - \lambda)y) \le \lambda S(x) + (1 - \lambda)S(y)$. Vậy $\sum_{i=1}^m f_i$ là hàm lồi.
> 
> 3. Theo ý 1, với mỗi $i = 1, \dots, m$, hàm $g_i := \alpha_i f_i$ là hàm lồi vì $\alpha_i \ge 0$.
>    Áp dụng ý 2 cho họ $m$ hàm lồi $g_1, \dots, g_m$, ta suy ra hàm tổng $\sum_{i=1}^m g_i = \sum_{i=1}^m \alpha_i f_i$ là hàm lồi.

> [!prp] (Supremum của họ các hàm lồi)
> Cho $\{f_i\}_{i \in I}$ là một họ tùy ý các hàm lồi $f_i : \mathbb{R}^n \to \overline{\mathbb{R}}$ ($I$ là tập chỉ số bất kỳ, hữu hạn hoặc vô hạn). Khi đó hàm cận trên đúng từng điểm:
> $$f(x) := \sup_{i \in I} f_i(x)$$
> là một hàm lồi trên $\mathbb{R}^n$. (Đặc biệt, khi $I = \{1, \dots, m\}$, hàm $g(x) := \max_{1 \le i \le m} f_i(x)$ là hàm lồi).

> [!prf]
> Cách 1 (Chứng minh hình học qua trên đồ thị):
> Vì mỗi $f_i$ ($i \in I$) là hàm lồi nên theo **(Đặc trưng tính lồi qua trên đồ thị)**, các tập trên đồ thị $\operatorname{epi} f_i$ đều là tập con lồi của $\mathbb{R}^n \times \mathbb{R}$.
> Mặt khác, với mọi $(x, \gamma) \in \mathbb{R}^n \times \mathbb{R}$, ta có:
> $$(x, \gamma) \in \operatorname{epi} f \iff \sup_{i \in I} f_i(x) \le \gamma \iff f_i(x) \le \gamma, \; \forall i \in I \iff (x, \gamma) \in \bigcap_{i \in I} \operatorname{epi} f_i.$$
> Do đó $\operatorname{epi} f = \bigcap_{i \in I} \operatorname{epi} f_i$. Vì giao của một họ tùy ý các tập lồi là một tập lồi nên $\operatorname{epi} f$ là tập lồi. Áp dụng chiều ngược lại của **(Đặc trưng tính lồi qua trên đồ thị)**, ta kết luận $f$ là hàm lồi.
> 
> Cách 2 (Chứng minh giải tích trực tiếp):
> Lấy bất kỳ $x, y \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> Với mỗi chỉ số $i \in I$, vì $f_i$ lồi theo **(Hàm lồi và miền xác định)** và $f_i(u) \le f(u)$ với mọi $u \in \mathbb{R}^n$, ta có:
> $$f_i(\lambda x + (1 - \lambda)y) \le \lambda f_i(x) + (1 - \lambda)f_i(y) \le \lambda f(x) + (1 - \lambda)f(y).$$
> Vì vế phải không phụ thuộc vào $i$, lấy cận trên đúng theo mọi $i \in I$ ở vế trái ta được:
> $$f(\lambda x + (1 - \lambda)y) = \sup_{i \in I} f_i(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda)f(y).$$
> Vậy $f$ là hàm lồi trên $\mathbb{R}^n$.

> [!def] (Hàm thuần nhất dương bậc 1)
> Hàm số $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ được gọi là thuần nhất dương bậc 1 (positively homogeneous of degree 1) nếu với mọi $x \in \mathbb{R}^n$ và mọi $\alpha > 0$:
> $$f(\alpha x) = \alpha f(x).$$
> (Nếu $f(0) = 0$, đẳng thức trên đúng với mọi $\alpha \ge 0$).

> [!prp] (Tính lồi của ánh xạ affine)
> Nếu $f : \mathbb{R}^n \to \mathbb{R}$ là một ánh xạ affine, tức là có dạng $f(x) = \langle a, x \rangle + b$ với $a \in \mathbb{R}^n$ và $b \in \mathbb{R}$ (hoặc tổng quát $f(x) = Ax + b$), thì $f$ là một hàm lồi (và cũng là hàm lõm).

> [!prf]
> Lấy bất kỳ $x, y \in \mathbb{R}^n$ và $\lambda \in [0, 1]$. Ta có:
> $$\begin{aligned}
> f(\lambda x + (1 - \lambda)y) &= \langle a, \lambda x + (1 - \lambda)y \rangle + b \\
> &= \lambda \langle a, x \rangle + (1 - \lambda)\langle a, y \rangle + \lambda b + (1 - \lambda)b \\
> &= \lambda (\langle a, x \rangle + b) + (1 - \lambda)(\langle a, y \rangle + b) \\
> &= \lambda f(x) + (1 - \lambda)f(y).
> \end{aligned}$$
> Theo **(Hàm lồi và miền xác định)**, bất đẳng thức tính lồi thỏa mãn với dấu bằng, do đó $f$ vừa là hàm lồi vừa là hàm lõm.

> [!prp] (Tính lồi của tập mức dưới)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và $\alpha \in \mathbb{R}$ là một số thực tùy ý. Khi đó:
> 1. Tập mức dưới $L_f(\alpha) := \{x \in \mathbb{R}^n \mid f(x) \le \alpha\}$ là tập lồi.
> 2. Tập mức dưới ngặt $L_f^<(\alpha) := \{x \in \mathbb{R}^n \mid f(x) < \alpha\}$ là tập lồi.

> [!prf]
> 1. Vì $f$ là hàm lồi nên theo **(Quan hệ giữa hàm lồi và hàm tựa lồi)**, $f$ cũng là hàm tựa lồi (khi xét trên $\operatorname{dom} f$). Áp dụng **(Đặc trưng hàm tựa lồi qua tập mức dưới)**, tập mức dưới $L_f(\alpha)$ là tập lồi với mọi $\alpha \in \mathbb{R}$.
> 
> 2. Lấy bất kỳ $x, y \in L_f^<(\alpha)$ và $\lambda \in [0, 1]$. Khi đó $f(x) < \alpha$ và $f(y) < \alpha$.
>    Vì $\lambda + (1 - \lambda) = 1$ với $\lambda, 1 - \lambda \ge 0$ nên ít nhất một trong hai số $\lambda$ hoặc $1 - \lambda$ phải dương hẳn. Do đó, theo **(Hàm lồi và miền xác định)**:
>    $$f(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda)f(y) < \lambda \alpha + (1 - \lambda)\alpha = \alpha.$$
>    Suy ra $\lambda x + (1 - \lambda)y \in L_f^<(\alpha)$. Vậy $L_f^<(\alpha)$ là tập lồi.

> [!prp] (Hàm sinh bởi tập lồi)
> Cho $A \subset \mathbb{R}^n \times \mathbb{R}$ là một tập lồi. Xét hàm số $f_A : \mathbb{R}^n \to \overline{\mathbb{R}}$ xác định bởi:
> $$f_A(x) = \inf\{\alpha \in \mathbb{R} \mid (x, \alpha) \in A\},$$
> (với quy ước $\inf \emptyset = +\infty$). Giả sử $f_A(x) > -\infty$ với mọi $x \in \mathbb{R}^n$. Khi đó $f_A$ là một hàm lồi trên $\mathbb{R}^n$.

> [!prf]
> Lấy bất kỳ $x, y \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> - Nếu $f_A(x) = +\infty$ hoặc $f_A(y) = +\infty$, bất đẳng thức $f_A(\lambda x + (1 - \lambda)y) \le \lambda f_A(x) + (1 - \lambda)f_A(y)$ hiển nhiên đúng.
> - Giả sử $f_A(x)$ và $f_A(y)$ đều hữu hạn. Theo định nghĩa cận dưới đúng (infimum), tồn tại các dãy số thực $\{\alpha_i\}$ và $\{\beta_i\}$ hội tụ giảm về $f_A(x)$ và $f_A(y)$ ($\alpha_i \downarrow f_A(x)$, $\beta_i \downarrow f_A(y)$) sao cho $(x, \alpha_i) \in A$ và $(y, \beta_i) \in A$ với mọi $i$.
>   Vì $A$ là tập lồi, tổ hợp lồi của hai điểm này cũng thuộc $A$:
>   $$\lambda (x, \alpha_i) + (1 - \lambda)(y, \beta_i) = \big(\lambda x + (1 - \lambda)y, \, \lambda \alpha_i + (1 - \lambda)\beta_i\big) \in A.$$
>   Theo định nghĩa của $f_A$, giá trị của hàm tại $\lambda x + (1 - \lambda)y$ không vượt quá $\lambda \alpha_i + (1 - \lambda)\beta_i$:
>   $$f_A(\lambda x + (1 - \lambda)y) \le \lambda \alpha_i + (1 - \lambda)\beta_i, \quad \forall i.$$
>   Cho $i \to \infty$, vì $\alpha_i \to f_A(x)$ và $\beta_i \to f_A(y)$, ta thu được:
>   $$f_A(\lambda x + (1 - \lambda)y) \le \lambda f_A(x) + (1 - \lambda)f_A(y).$$
>   Vậy $f_A$ là hàm lồi trên $\mathbb{R}^n$.

> [!prp] (Đặc trưng tính lồi của hàm thuần nhất dương)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm thuần nhất dương bậc 1 theo **(Hàm thuần nhất dương bậc 1)** và thỏa mãn $f(0) = 0$. Khi đó $f$ là hàm lồi khi và chỉ khi $f$ có tính cộng tính dưới (subadditive), tức là:
> $$f(x + y) \le f(x) + f(y), \quad \forall x, y \in \mathbb{R}^n.$$

> [!prf]
> $(\Longrightarrow)$ Giả sử $f$ là hàm lồi. Lấy bất kỳ $x, y \in \mathbb{R}^n$.
> Áp dụng tính thuần nhất dương bậc 1 với $\alpha = 2 > 0$ và tính lồi của $f$ theo **(Hàm lồi và miền xác định)** với $\lambda = \frac{1}{2}$:
> $$f(x + y) = f\left(2 \cdot \frac{x + y}{2}\right) = 2 f\left(\frac{1}{2}x + \frac{1}{2}y\right) \le 2\left(\frac{1}{2}f(x) + \frac{1}{2}f(y)\right) = f(x) + f(y).$$
> 
> $(\Longleftarrow)$ Giả sử $f(x + y) \le f(x) + f(y)$ với mọi $x, y \in \mathbb{R}^n$. Lấy bất kỳ $x, y \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> - Nếu $\lambda = 0$ hoặc $\lambda = 1$, bất đẳng thức tính lồi hiển nhiên đúng.
> - Nếu $\lambda \in (0, 1)$, ta có $\lambda > 0$ và $1 - \lambda > 0$. Áp dụng tính cộng tính dưới rồi dùng tính thuần nhất dương bậc 1 theo **(Hàm thuần nhất dương bậc 1)**:
>   $$f(\lambda x + (1 - \lambda)y) \le f(\lambda x) + f((1 - \lambda)y) = \lambda f(x) + (1 - \lambda)f(y).$$
> Vậy $f$ là hàm lồi.

> [!prp] (Quy tắc hợp thành bảo toàn tính lồi)
> Cho $f : \mathbb{R}^n \to I$ là hàm lồi, với $I \subseteq \mathbb{R}$ là một khoảng. Giả sử $\varphi : I \to \mathbb{R}$ là hàm lồi và không giảm trên $I$. Khi đó hàm hợp
> $$g = \varphi \circ f, \qquad g(x) = \varphi(f(x))$$
> là hàm lồi trên $\mathbb{R}^n$.

> [!prf]
> Lấy $x, y \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> Vì $f$ lồi theo **(Hàm lồi và miền xác định)**, ta có:
> $$f(\lambda x + (1 - \lambda)y) \le \lambda f(x) + (1 - \lambda)f(y).$$
> Do $\varphi$ không giảm trên $I$, áp dụng $\varphi$ vào hai vế vẫn giữ chiều bất đẳng thức:
> $$\varphi(f(\lambda x + (1 - \lambda)y)) \le \varphi(\lambda f(x) + (1 - \lambda)f(y)).$$
> Mặt khác, vì $\varphi$ lồi nên:
> $$\varphi(\lambda f(x) + (1 - \lambda)f(y)) \le \lambda \varphi(f(x)) + (1 - \lambda)\varphi(f(y)).$$
> Kết hợp hai bất đẳng thức trên:
> $$\begin{aligned}
> g(\lambda x + (1 - \lambda)y) &\le \varphi(\lambda f(x) + (1 - \lambda)f(y)) \\
> &\le \lambda g(x) + (1 - \lambda)g(y).
> \end{aligned}$$
> Vậy $g = \varphi \circ f$ là hàm lồi.

> [!def] (Hàm tựa của một tập hợp)
> Cho $S \subset \mathbb{R}^n$ là tập khác rỗng (không nhất thiết lồi). Hàm tựa (support function) của tập $S$ được định nghĩa bởi:
> $$\sigma_S(x) = \sup_{y \in S} \langle x, y \rangle, \quad x \in \mathbb{R}^n.$$

> [!lem] (Tính chất của hàm tựa)
> Cho $S, S_1, S_2 \subset \mathbb{R}^n$ là các tập con khác rỗng. Khi đó:
> 1. Với bất kỳ tập $S \subset \mathbb{R}^n$, hàm tựa $\sigma_S$ là hàm lồi, đóng, chính thường và thuần nhất dương bậc 1 (tức $\sigma_S(\lambda x) = \lambda \sigma_S(x)$ với mọi $\lambda > 0$).
> 2. Với bất kỳ $x \in \mathbb{R}^n$, ta có:
>    $$\sigma_{S_1 \cup S_2}(x) = \max\{\sigma_{S_1}(x), \sigma_{S_2}(x)\}.$$

> [!prf]
> 1. Với mỗi $y \in S$ cố định, xét hàm tuyến tính $f_y(x) = \langle x, y \rangle$.
>    - Hàm $f_y$ là hàm lồi theo **(Tính lồi của ánh xạ affine)** và liên tục trên $\mathbb{R}^n$.
>    - Theo **(Hàm tựa của một tập hợp)**, $\sigma_S(x) = \sup_{y \in S} f_y(x)$. Do $\sigma_S$ là supremum của một họ các hàm lồi, theo **(Supremum của họ các hàm lồi)**, $\sigma_S$ là hàm lồi.
>    - Vì mỗi $f_y$ liên tục nên trên đồ thị $\operatorname{epi} f_y$ là tập đóng trong $\mathbb{R}^n \times \mathbb{R}$. Mặt khác:
>      $$\operatorname{epi} \sigma_S = \bigcap_{y \in S} \operatorname{epi} f_y.$$
>      Giao của một họ tùy ý các tập đóng là tập đóng, do đó $\operatorname{epi} \sigma_S$ đóng. Theo định nghĩa, $\sigma_S$ là hàm đóng.
>    - Vì $S \neq \emptyset$, chọn $y_0 \in S$ cố định, ta có $\sigma_S(x) \ge \langle x, y_0 \rangle > -\infty$ với mọi $x$, và $\sigma_S(0) = \sup_{y \in S} \langle 0, y \rangle = 0 < +\infty$, do đó $\operatorname{dom} \sigma_S \neq \emptyset$. Vậy $\sigma_S$ là chính thường.
>    - Với mọi $\lambda > 0$ và $x \in \mathbb{R}^n$:
>      $$\sigma_S(\lambda x) = \sup_{y \in S} \langle \lambda x, y \rangle = \sup_{y \in S} \lambda \langle x, y \rangle = \lambda \sup_{y \in S} \langle x, y \rangle = \lambda \sigma_S(x).$$
>      Do đó $\sigma_S$ là thuần nhất dương bậc 1 theo **(Hàm thuần nhất dương bậc 1)**.
> 
> 2. Với bất kỳ $x \in \mathbb{R}^n$:
>    $$\sigma_{S_1 \cup S_2}(x) = \sup_{y \in S_1 \cup S_2} \langle x, y \rangle = \max \left\{ \sup_{y \in S_1} \langle x, y \rangle, \sup_{y \in S_2} \langle x, y \rangle \right\} = \max\{\sigma_{S_1}(x), \sigma_{S_2}(x)\}.$$

> [!def] (Hàm chỉ của một tập hợp)
> Cho tập $S \subset \mathbb{R}^n$. Ta gọi hàm chỉ (indicator function) của tập $S$ là hàm $\delta_S : \mathbb{R}^n \to \overline{\mathbb{R}}$ xác định bởi:
> $$\delta_S(x) = \begin{cases} 0, & x \in S, \\ +\infty, & x \notin S. \end{cases}$$

> [!lem] (Đặc trưng tính lồi của tập qua hàm chỉ)
> Cho tập $S \subset \mathbb{R}^n$. Hàm chỉ $\delta_S$ là lồi khi và chỉ khi tập $S$ là lồi.

> [!prf]
> $(\Longrightarrow)$ Giả sử $\delta_S$ là hàm lồi theo **(Hàm lồi và miền xác định)**. Lấy bất kỳ $x_1, x_2 \in S$ và $\lambda \in [0, 1]$.
> Khi đó $\delta_S(x_1) = 0$ và $\delta_S(x_2) = 0$. Áp dụng tính lồi của $\delta_S$:
> $$\delta_S(\lambda x_1 + (1 - \lambda)x_2) \le \lambda \delta_S(x_1) + (1 - \lambda)\delta_S(x_2) = \lambda \cdot 0 + (1 - \lambda) \cdot 0 = 0.$$
> Vì $\delta_S$ chỉ nhận các giá trị $0$ hoặc $+\infty$, ta bắt buộc phải có $\delta_S(\lambda x_1 + (1 - \lambda)x_2) = 0$, nghĩa là $\lambda x_1 + (1 - \lambda)x_2 \in S$. Vậy $S$ là tập lồi.
> 
> $(\Longleftarrow)$ Giả sử $S$ là tập lồi. Lấy $x_1, x_2 \in \mathbb{R}^n$ và $\lambda \in [0, 1]$.
> - Nếu ít nhất một trong hai điểm không thuộc $S$ (chẳng hạn $x_1 \notin S$), thì $\delta_S(x_1) = +\infty$, kéo theo vế phải $\lambda \delta_S(x_1) + (1 - \lambda)\delta_S(x_2) = +\infty$, bất đẳng thức tính lồi luôn thỏa mãn.
> - Nếu $x_1, x_2 \in S$, vì $S$ lồi nên tổ hợp lồi $\lambda x_1 + (1 - \lambda)x_2 \in S$. Khi đó:
>   $$\delta_S(\lambda x_1 + (1 - \lambda)x_2) = 0 \le 0 = \lambda \delta_S(x_1) + (1 - \lambda)\delta_S(x_2).$$
> Vậy $\delta_S$ là hàm lồi.

> [!def] (Hàm liên hợp Fenchel)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ (không nhất thiết lồi). Ta gọi hàm liên hợp Fenchel (Fenchel conjugate) của $f$ là hàm $f^* : \mathbb{R}^n \to \overline{\mathbb{R}}$ được xác định bởi:
> $$f^*(v) = \sup_{x \in \mathbb{R}^n} \{\langle v, x \rangle - f(x)\}.$$

> [!prp] (Tính chất cơ bản của hàm liên hợp và Bất đẳng thức Young)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ (không nhất thiết lồi) sao cho $\operatorname{dom} f \neq \emptyset$. Khi đó:
> 1. $f^*(v) + f(x) \ge \langle v, x \rangle$ với mọi $v, x \in \mathbb{R}^n$ (Bất đẳng thức Young-Fenchel).
> 2. $f^{**}(x) \le f(x)$ với mọi $x \in \mathbb{R}^n$, trong đó $f^{**} = (f^*)^*$ là liên hợp cấp hai của $f$.
> 3. $f^*$ là một hàm lồi.

> [!prf]
> 1. Theo **(Hàm liên hợp Fenchel)**, với mọi $v \in \mathbb{R}^n$:
>    $$f^*(v) = \sup_{u \in \mathbb{R}^n} \{\langle v, u \rangle - f(u)\} \ge \langle v, x \rangle - f(x), \quad \forall x \in \mathbb{R}^n.$$
>    Chuyển vế $f(x)$, ta được bất đẳng thức Young:
>    $$f^*(v) + f(x) \ge \langle v, x \rangle.$$
> 
> 2. Từ bất đẳng thức ở ý 1, với mọi $x, v \in \mathbb{R}^n$, ta có:
>    $$\langle v, x \rangle - f^*(v) \le f(x).$$
>    Lấy cận trên đúng (supremum) theo $v \in \mathbb{R}^n$ ở vế trái:
>    $$f^{**}(x) = \sup_{v \in \mathbb{R}^n} \{\langle v, x \rangle - f^*(v)\} \le f(x).$$
> 
> 3. Với mỗi $x \in \operatorname{dom} f$ cố định, hàm số $h_x(v) := \langle v, x \rangle - f(x)$ là một hàm affine theo biến $v$, do đó theo **(Tính lồi của ánh xạ affine)**, $h_x$ là hàm lồi.
>    Ta biểu diễn:
>    $$f^*(v) = \sup_{x \in \operatorname{dom} f} \{\langle v, x \rangle - f(x)\} = \sup_{x \in \operatorname{dom} f} h_x(v).$$
>    Do $f^*$ là supremum của một họ các hàm lồi $h_x$, theo **(Supremum của họ các hàm lồi)**, $f^*$ là hàm lồi.

> [!def] (Tính liên tục Lipschitz và liên tục Lipschitz địa phương)
> 1. Hàm $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ được gọi là liên tục Lipschitz trên tập $S \subset \operatorname{dom} f$ nếu tồn tại hằng số $\ell \ge 0$ sao cho:
>    $$|f(x) - f(y)| \le \ell \|x - y\|, \quad \forall x, y \in S.$$
> 2. Ta nói $f$ là liên tục Lipschitz địa phương quanh điểm $x_0 \in \operatorname{dom} f$ nếu tồn tại hằng số $\ell \ge 0$ và bán kính $r > 0$ sao cho:
>    $$|f(x) - f(y)| \le \ell \|x - y\|, \quad \forall x, y \in B(x_0, r).$$

> [!prp] (Tính tương đương của tính liên tục Lipschitz địa phương cho hàm lồi)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và $x_0 \in \operatorname{dom} f$. Khi đó các phát biểu sau là tương đương:
> 1. $f$ liên tục tại điểm $x_0$.
> 2. $x_0 \in \operatorname{int}(\operatorname{dom} f)$.
> 3. $f$ liên tục Lipschitz địa phương quanh điểm $x_0$.

> [!prf]
> - $(3 \Longrightarrow 1)$: Hiển nhiên, vì nếu $f$ liên tục Lipschitz địa phương trong hình cầu $B(x_0, r)$ với hằng số $\ell \ge 0$, thì với mọi $\varepsilon > 0$, chọn $\delta = \min\left\{r, \frac{\varepsilon}{\ell + 1}\right\}$, ta có $\|x - x_0\| < \delta \implies |f(x) - f(x_0)| \le \ell \|x - x_0\| < \varepsilon$. Do đó $f$ liên tục tại $x_0$.
> 
> - $(1 \Longrightarrow 2)$: Giả sử $f$ liên tục tại $x_0 \in \operatorname{dom} f$. Khi đó $f(x_0) < +\infty$.
>   Theo định nghĩa tính liên tục, với $\varepsilon = 1$, tồn tại $\delta > 0$ sao cho với mọi $x \in B(x_0, \delta)$ ta có:
>   $$|f(x) - f(x_0)| < 1 \implies f(x) < f(x_0) + 1 < +\infty.$$
>   Theo **(Hàm lồi và miền xác định)**, điều này chứng tỏ $B(x_0, \delta) \subset \operatorname{dom} f$. Vậy $x_0 \in \operatorname{int}(\operatorname{dom} f)$.
> 
> - $(2 \Longrightarrow 3)$: Giả sử $x_0 \in \operatorname{int}(\operatorname{dom} f)$. Tồn tại $\delta > 0$ sao cho bao đóng của hình lập phương chứa $x_0$:
>   $$K = \left\{x_0 + \sum_{i=1}^n \alpha_i e_i \;\middle|\; |\alpha_i| \le \delta\right\} \subset \operatorname{dom} f,$$
>   với $\{e_i\}_{i=1}^n$ là cơ sở chính tắc. Tập đỉnh của $K$ gồm hữu hạn điểm $\{v_1, \dots, v_{2^n}\} \subset \operatorname{dom} f$.
>   Đặt $M = \max_{1 \le j \le 2^n} f(v_j) < +\infty$. Do $f$ lồi, theo **(Bất đẳng thức Jensen)**, $f(x) \le M$ với mọi $x \in K$.
>   Chọn $R > 0$ sao cho hình cầu đóng $\bar{B}(x_0, 2R) \subset K$. Khi đó $f$ bị chặn trên bởi $M$ trên $\bar{B}(x_0, 2R)$.
>   Với mọi $x, y \in B(x_0, R)$ với $x \neq y$, đặt $\alpha = \frac{\|x - y\|}{R} > 0$. Nếu $\alpha < 1$, xét điểm $z = x + \frac{1}{\alpha}(x - y) = x + \frac{R}{\|x - y\|}(x - y)$.
>   Ta có $\|z - x_0\| \le \|z - x\| + \|x - x_0\| = R + R = 2R$, nên $z \in \bar{B}(x_0, 2R)$ và do đó $f(z) \le M$.
>   Vì $x = \frac{\alpha}{1 + \alpha} z + \frac{1}{1 + \alpha} y$, áp dụng tính lồi của $f$:
>   $$f(x) \le \frac{\alpha}{1 + \alpha} f(z) + \frac{1}{1 + \alpha} f(y) \implies f(x) - f(y) \le \alpha (f(z) - f(x)) \le \frac{\|x - y\|}{R} (M - f(x_0)).$$
>   Hoán đổi vai trò của $x$ và $y$, ta thu được $|f(x) - f(y)| \le \ell \|x - y\|$ với $\ell = \frac{M - f(x_0)}{R}$.
>   Vậy $f$ liên tục Lipschitz địa phương quanh điểm $x_0$.

> [!def] (Bao đóng, Hàm đóng và Hàm lồi đóng)
> Cho $f, g : \mathbb{R}^n \to \overline{\mathbb{R}}$. Ta nói:
> 1. Hàm $g$ là bao đóng (closure) của hàm $f$ nếu $\operatorname{epi} g = \overline{\operatorname{epi} f}$.
> 2. Hàm $f$ là đóng (closed) nếu $\operatorname{epi} f = \overline{\operatorname{epi} f}$ (tức $\operatorname{epi} f$ là tập đóng trong $\mathbb{R}^n \times \mathbb{R}$).
> 3. Hàm $f$ được gọi là hàm lồi đóng (closed convex function) nếu $f$ vừa là hàm lồi vừa là hàm đóng, tức là trên đồ thị $\operatorname{epi} f$ là một tập con lồi đóng của $\mathbb{R}^n \times \mathbb{R}$.

> [!prp] (Biểu diễn hàm lồi đóng qua họ các hàm affine)
> Cho $f : \mathbb{R}^n \to \mathbb{R}$ là một hàm lồi đóng (hoặc tổng quát hơn $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi, đóng, chính thường). Khi đó với mọi $x \in \mathbb{R}^n$, ta có:
> $$f(x) = \sup \big\{ h(x) \;\big|\; h : \mathbb{R}^n \to \mathbb{R} \text{ là hàm affine thỏa mãn } h(z) \le f(z), \; \forall z \in \mathbb{R}^n \big\}.$$

> [!prf]
> Đặt $\mathcal{H} := \{ h : \mathbb{R}^n \to \mathbb{R} \text{ affine} \mid h(z) \le f(z), \; \forall z \in \mathbb{R}^n \}$ và gọi $g(x) := \sup_{h \in \mathcal{H}} h(x)$.
> 
> 1. Chứng minh $g(x) \le f(x)$ với mọi $x \in \mathbb{R}^n$:
>    Theo định nghĩa của họ $\mathcal{H}$, với mọi $h \in \mathcal{H}$ và mọi $x \in \mathbb{R}^n$, ta luôn có $h(x) \le f(x)$. Lấy cận trên đúng theo mọi $h \in \mathcal{H}$, ta suy ra $g(x) \le f(x)$.
> 
> 2. Chứng minh $g(x) \ge f(x)$ với mọi $x \in \mathbb{R}^n$:
>    Lấy một điểm $x_0 \in \mathbb{R}^n$ bất kỳ. Ta chỉ cần chứng minh rằng với mọi số thực $\alpha < f(x_0)$, tồn tại một hàm affine $h \in \mathcal{H}$ sao cho $h(x_0) > \alpha$.
>    - Vì $\alpha < f(x_0)$ nên điểm $(x_0, \alpha) \notin \operatorname{epi} f$.
>    - Mặt khác, theo **(Bao đóng, Hàm đóng và Hàm lồi đóng)**, vì $f$ là hàm lồi đóng nên $\operatorname{epi} f$ là một tập con lồi đóng khác rỗng của không gian tích $\mathbb{R}^n \times \mathbb{R}$.
>    - Áp dụng định lý tách chặt hai tập lồi đóng rời nhau cho điểm $(x_0, \alpha)$ và tập lồi đóng $\operatorname{epi} f$, tồn tại vector $(v, \mu) \in \mathbb{R}^n \times \mathbb{R}$ và số thực $\beta \in \mathbb{R}$ sao cho:
>      $$\langle v, x_0 \rangle + \mu \alpha < \beta < \langle v, z \rangle + \mu \gamma, \quad \forall (z, \gamma) \in \operatorname{epi} f.$$
>    - Vì $(z, \gamma) \in \operatorname{epi} f \implies (z, \gamma + t) \in \operatorname{epi} f$ với mọi $t > 0$, nên ta bắt buộc phải có $\mu \ge 0$ (nếu $\mu < 0$, cho $t \to +\infty$ thì vế phải tiến tới $-\infty$, mâu thuẫn).
>    - Hơn nữa, ta chứng minh được $\mu > 0$: giả sử phản chứng $\mu = 0$, khi đó $\langle v, x_0 \rangle < \beta < \langle v, z \rangle$ với mọi $z \in \operatorname{dom} f$. Điều này vô lý vì $x_0 \in \mathbb{R}^n = \operatorname{dom} f$.
>    - Do $\mu > 0$, chia cả hai vế của bất đẳng thức tách cho $\mu$ và chọn $\gamma = f(z)$ (vì $(z, f(z)) \in \operatorname{epi} f$), ta thu được với mọi $z \in \mathbb{R}^n$:
>      $$\left\langle -\frac{v}{\mu}, x_0 \right\rangle - \alpha > -\frac{\beta}{\mu} > \left\langle -\frac{v}{\mu}, z \right\rangle - f(z).$$
>    - Đặt hàm affine $h(z) := \left\langle -\frac{v}{\mu}, z \right\rangle + \frac{\beta}{\mu}$. Từ chuỗi bất đẳng thức trên, ta có:
>      $$h(z) < f(z), \quad \forall z \in \mathbb{R}^n \quad \text{và} \quad h(x_0) > \alpha.$$
>      Như vậy $h \in \mathcal{H}$ và $g(x_0) \ge h(x_0) > \alpha$.
>    - Vì điều này đúng với mọi $\alpha < f(x_0)$, cho $\alpha \uparrow f(x_0)$ ta suy ra $g(x_0) \ge f(x_0)$.
> 
> Kết hợp hai chiều bất đẳng thức, ta kết luận $f(x) = g(x)$ với mọi $x \in \mathbb{R}^n$.

> [!prp] (Biểu diễn hàm lồi qua họ đếm được các hàm affine)
> Cho $f : \mathbb{R}^n \to \mathbb{R}$ là một hàm lồi hữu hạn trên toàn $\mathbb{R}^n$ (đặc biệt khi $n = 1$, $\phi : \mathbb{R} \to \mathbb{R}$ là hàm lồi). Khi đó tồn tại một họ đếm được các cặp $(a_k, b_k) \in \mathbb{R}^n \times \mathbb{R}$ ($k \in \mathbb{N}$) sao cho:
> $$f(x) = \sup_{k \in \mathbb{N}} \big(\langle a_k, x \rangle + b_k\big), \quad \forall x \in \mathbb{R}^n.$$

> [!prf]
> Vì $f : \mathbb{R}^n \to \mathbb{R}$ nhận giá trị hữu hạn trên toàn $\mathbb{R}^n$ nên $\operatorname{dom} f = \mathbb{R}^n$ là tập mở. Theo **(Tính tương đương của tính liên tục Lipschitz địa phương cho hàm lồi)**, $f$ liên tục trên toàn $\mathbb{R}^n$.
> Do $f$ liên tục nên trên đồ thị $\operatorname{epi} f$ là tập đóng trong $\mathbb{R}^n \times \mathbb{R}$, tức $f$ là hàm lồi đóng theo **(Bao đóng, Hàm đóng và Hàm lồi đóng)**.
> 
> Gọi $\mathcal{H} := \{ h : \mathbb{R}^n \to \mathbb{R} \text{ affine} \mid h(z) \le f(z), \; \forall z \in \mathbb{R}^n \}$. Theo **(Biểu diễn hàm lồi đóng qua họ các hàm affine)**, với mọi $x \in \mathbb{R}^n$ ta có:
> $$f(x) = \sup_{h \in \mathcal{H}} h(x).$$
> 
> Xét tập trù mật đếm được $\mathbb{Q}^n \subset \mathbb{R}^n$ (tập các điểm có tọa độ hữu tỷ). Với mỗi cặp $(q, m) \in \mathbb{Q}^n \times \mathbb{N}^*$, từ đẳng thức $f(q) = \sup_{h \in \mathcal{H}} h(q)$ và định nghĩa cận trên đúng, tồn tại một hàm affine $h_{q, m} \in \mathcal{H}$ sao cho:
> $$h_{q, m}(q) > f(q) - \frac{1}{m}.$$
> Vì tập $\mathbb{Q}^n \times \mathbb{N}^*$ là đếm được nên họ $\mathcal{H}_0 := \{h_{q, m} \mid q \in \mathbb{Q}^n, \, m \in \mathbb{N}^*\}$ là một họ con đếm được của $\mathcal{H}$, ta có thể đánh số lại thành $\mathcal{H}_0 = \{h_k\}_{k \in \mathbb{N}}$ với $h_k(x) = \langle a_k, x \rangle + b_k$.
> 
> Ta chứng minh $f(x) = \sup_{k \in \mathbb{N}} h_k(x)$ với mọi $x \in \mathbb{R}^n$:
> 1. Với mọi $x \in \mathbb{R}^n$ và $k \in \mathbb{N}$, vì $h_k \in \mathcal{H}$ nên $h_k(x) \le f(x)$, suy ra:
>    $$\sup_{k \in \mathbb{N}} h_k(x) \le f(x).$$
> 2. Ngược lại, lấy bất kỳ $x \in \mathbb{R}^n$ và $\varepsilon > 0$.
>    - Chọn $m \in \mathbb{N}^*$ đủ lớn sao cho $\frac{1}{m} < \frac{\varepsilon}{3}$.
>    - Do $f$ liên tục tại $x$, tồn tại $\delta_1 > 0$ sao cho $|f(q) - f(x)| < \frac{\varepsilon}{3}$ với mọi $q \in B(x, \delta_1)$.
>    - Chọn một điểm $q \in \mathbb{Q}^n \cap B(x, \delta_1)$ cố định. Vì hàm affine $h_{q, m}$ liên tục tại $q$, tồn tại $\delta_2 \in (0, \delta_1)$ sao cho $|h_{q, m}(x) - h_{q, m}(q)| < \frac{\varepsilon}{3}$ khi $\|x - q\| < \delta_2$ (ta chọn luôn $q \in \mathbb{Q}^n \cap B(x, \delta_2)$).
>    - Khi đó ta có:
>      $$\begin{aligned}
>      h_{q, m}(x) &= \big(h_{q, m}(x) - h_{q, m}(q)\big) + h_{q, m}(q) + \big(f(q) - f(x)\big) + f(x) - f(q) \\
>      &> -\frac{\varepsilon}{3} + \left(f(q) - \frac{1}{m}\right) - \frac{\varepsilon}{3} + f(x) - f(q) \\
>      &> f(x) - \varepsilon.
>      \end{aligned}$$
>    - Suy ra $\sup_{k \in \mathbb{N}} h_k(x) \ge h_{q, m}(x) > f(x) - \varepsilon$. Cho $\varepsilon \to 0^+$, ta nhận được:
>      $$\sup_{k \in \mathbb{N}} h_k(x) \ge f(x).$$
> 
> Kết hợp hai chiều bất đẳng thức, ta kết luận:
> $$f(x) = \sup_{k \in \mathbb{N}} \big(\langle a_k, x \rangle + b_k\big), \quad \forall x \in \mathbb{R}^n.$$

> [!def] (Hàm nửa liên tục dưới)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$.
> 1. Ta nói hàm $f$ là nửa liên tục dưới (lower semicontinuous) tại điểm $x_0 \in \mathbb{R}^n$ nếu:
>    $$\liminf_{x \to x_0} f(x) \ge f(x_0).$$
>    Hay nói cách khác, với mọi $\alpha < f(x_0)$, tồn tại $r > 0$ sao cho:
>    $$\alpha < f(x), \quad \forall x \in B(x_0, r).$$
> 2. Hàm $f$ được gọi là nửa liên tục dưới trên $\mathbb{R}^n$ nếu nó nửa liên tục dưới tại mọi điểm $x \in \mathbb{R}^n$.

> [!prp] (Đặc trưng của hàm nửa liên tục dưới)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$. Khi đó các khẳng định sau là tương đương:
> 1. $f$ là hàm nửa liên tục dưới trên $\mathbb{R}^n$.
> 2. Tập mức dưới $L_f(\alpha) := \{x \in \mathbb{R}^n \mid f(x) \le \alpha\}$ là tập đóng với mọi $\alpha \in \mathbb{R}$.
> 3. $\operatorname{epi} f$ là một tập con đóng trong không gian tích $\mathbb{R}^n \times \mathbb{R}$.

> [!prf]
> - $(1 \Longleftrightarrow 2)$:
>   - Giả sử $f$ nửa liên tục dưới trên $\mathbb{R}^n$. Xét $\alpha \in \mathbb{R}$ tùy ý. Nếu $x_0 \notin L_f(\alpha)$ thì $f(x_0) > \alpha$. Do tính nửa liên tục dưới tại $x_0$, tồn tại $r > 0$ sao cho:
>     $$f(x) > \alpha, \quad \forall x \in B(x_0, r).$$
>     Điều này chứng tỏ $B(x_0, r) \subset \mathbb{R}^n \setminus L_f(\alpha)$. Do đó $\mathbb{R}^n \setminus L_f(\alpha)$ là tập mở, tức $L_f(\alpha)$ là tập đóng.
>   - Ngược lại, giả sử $L_f(\alpha)$ là tập đóng với mọi $\alpha \in \mathbb{R}$. Lấy bất kỳ điểm $x_0 \in \mathbb{R}^n$ và giá trị $\alpha < f(x_0)$.
>     Rõ ràng $x_0 \notin L_f(\alpha)$. Vì $L_f(\alpha)$ đóng nên phần bù $\mathbb{R}^n \setminus L_f(\alpha)$ mở, suy ra tồn tại $r > 0$ sao cho $B(x_0, r) \subset \mathbb{R}^n \setminus L_f(\alpha)$.
>     Khi đó $f(x) > \alpha$ với mọi $x \in B(x_0, r)$. Vậy $f$ nửa liên tục dưới tại điểm $x_0$.
> 
> - $(1 \Longleftrightarrow 3)$:
>   - Giả sử $f$ nửa liên tục dưới trên $\mathbb{R}^n$. Xét dãy điểm bất kỳ $\{(x_k, \gamma_k)\}_{k=1}^\infty \subset \operatorname{epi} f$ hội tụ về $(x_0, \gamma_0)$.
>     Theo **(Đồ thị, trên đồ thị và tập mức dưới)**, ta có $f(x_k) \le \gamma_k$ với mọi $k$.
>     Lấy $\liminf$ hai vế khi $k \to \infty$ và kết hợp tính nửa liên tục dưới:
>     $$f(x_0) \le \liminf_{k \to \infty} f(x_k) \le \lim_{k \to \infty} \gamma_k = \gamma_0.$$
>     Suy ra $(x_0, \gamma_0) \in \operatorname{epi} f$. Vậy $\operatorname{epi} f$ là tập đóng.
>   - Ngược lại, giả sử $\operatorname{epi} f$ là tập đóng trong $\mathbb{R}^n \times \mathbb{R}$. Lấy $x_0 \in \mathbb{R}^n$ và xét dãy bất kỳ $x_k \to x_0$.
>     Nếu $\liminf_{k \to \infty} f(x_k) = +\infty$ thì hiển nhiên $f(x_0) \le \liminf_{k \to \infty} f(x_k)$.
>     Nếu $\liminf_{k \to \infty} f(x_k) = \gamma < +\infty$, trích dãy con $\{x_{k_j}\}$ sao cho $\lim_{j \to \infty} f(x_{k_j}) = \gamma$.
>     Khi đó $(x_{k_j}, f(x_{k_j})) \in \operatorname{epi} f$ và hội tụ về $(x_0, \gamma)$. Vì $\operatorname{epi} f$ đóng nên $(x_0, \gamma) \in \operatorname{epi} f$, suy ra $f(x_0) \le \gamma = \liminf_{k \to \infty} f(x_k)$. Vậy $f$ nửa liên tục dưới trên $\mathbb{R}^n$.

> [!def] (Dưới gradient và Dưới vi phân)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và $\bar{x} \in \operatorname{dom} f$.
> 1. Vector $v \in \mathbb{R}^n$ được gọi là dưới gradient (subgradient) của hàm $f$ tại $\bar{x}$ nếu:
>    $$\langle v, x - \bar{x} \rangle \le f(x) - f(\bar{x}), \quad \forall x \in \mathbb{R}^n.$$
> 2. Tập hợp tất cả các dưới gradient của $f$ tại $\bar{x}$ được gọi là dưới vi phân (subdifferential) của $f$ tại điểm đó, ký hiệu là $\partial f(\bar{x})$.

> [!prp] (Biểu diễn dưới vi phân qua nón pháp tuyến của trên đồ thị)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và $\bar{x} \in \operatorname{dom} f$. Khi đó ta có:
> $$\partial f(\bar{x}) = \{v \in \mathbb{R}^n \mid (v, -1) \in N_{\operatorname{epi} f}(\bar{x}, f(\bar{x}))\},$$
> trong đó $N_{\operatorname{epi} f}(\bar{x}, f(\bar{x}))$ là nón pháp tuyến của tập $\operatorname{epi} f$ tại điểm $(\bar{x}, f(\bar{x}))$.

> [!prf]
> Lấy bất kỳ $v \in \partial f(\bar{x})$ theo **(Dưới gradient và Dưới vi phân)** và một điểm $(x, \lambda) \in \operatorname{epi} f$.
> Theo **(Đồ thị, trên đồ thị và tập mức dưới)**, ta có $f(x) \le \lambda$. Xét tích vô hướng:
> $$\langle (v, -1), (x, \lambda) - (\bar{x}, f(\bar{x})) \rangle = \langle v, x - \bar{x} \rangle - (\lambda - f(\bar{x})) \le \langle v, x - \bar{x} \rangle - (f(x) - f(\bar{x})) \le 0.$$
> Bất đẳng thức này chứng minh rằng $(v, -1) \in N_{\operatorname{epi} f}(\bar{x}, f(\bar{x}))$.
> 
> Ngược lại, lấy bất kỳ $v \in \mathbb{R}^n$ sao cho $(v, -1) \in N_{\operatorname{epi} f}(\bar{x}, f(\bar{x}))$.
> Khi đó với mọi $x \in \operatorname{dom} f$, điểm $(x, f(x)) \in \operatorname{epi} f$. Theo định nghĩa nón pháp tuyến:
> $$\langle (v, -1), (x, f(x)) - (\bar{x}, f(\bar{x})) \rangle \le 0 \iff \langle v, x - \bar{x} \rangle - (f(x) - f(\bar{x})) \le 0.$$
> Hay tương đương:
> $$\langle v, x - \bar{x} \rangle \le f(x) - f(\bar{x}).$$
> Bất đẳng thức trên cũng đúng hiển nhiên với $x \notin \operatorname{dom} f$ vì khi đó $f(x) = +\infty$.
> Do đó $v \in \partial f(\bar{x})$. Ta có điều phải chứng minh.

> [!lem] (Nón pháp tuyến của trên đồ thị hàm chỉ)
> Cho tập $S \subset \mathbb{R}^n$ là tập lồi. Xét hàm chỉ $\delta_S$ xác định theo **(Hàm chỉ của một tập hợp)**:
> $$\delta_S(x) = \begin{cases} 0, & x \in S, \\ +\infty, & x \notin S. \end{cases}$$
> Khi đó trên đồ thị của $\delta_S$ có dạng tích Descartes:
> $$\operatorname{epi} \delta_S = S \times [0, +\infty).$$
> Do đó, với mọi $\bar{x} \in S$, nón pháp tuyến của $\operatorname{epi} \delta_S$ tại $(\bar{x}, \delta_S(\bar{x})) = (\bar{x}, 0)$ được xác định bởi:
> $$N_{\operatorname{epi} \delta_S}(\bar{x}, 0) = N_S(\bar{x}) \times (-\infty, 0].$$

> [!prf]
> 1. Theo **(Đồ thị, trên đồ thị và tập mức dưới)**:
>    $$\operatorname{epi} \delta_S = \{(x, \gamma) \in \mathbb{R}^n \times \mathbb{R} \mid \delta_S(x) \le \gamma\}.$$
>    Vì $\delta_S(x) = 0$ khi $x \in S$ và $\delta_S(x) = +\infty$ khi $x \notin S$, điều kiện $\delta_S(x) \le \gamma$ chỉ thỏa mãn khi $x \in S$ và $0 \le \gamma$. Do đó:
>    $$\operatorname{epi} \delta_S = S \times [0, +\infty).$$
> 
> 2. Sử dụng tính chất nón pháp tuyến của tích Descartes hai tập lồi $S$ và $C = [0, +\infty)$:
>    $$N_{S \times C}(\bar{x}, \bar{\gamma}) = N_S(\bar{x}) \times N_C(\bar{\gamma}).$$
>    Tại $\bar{\gamma} = 0$, nón pháp tuyến của nửa đường thẳng $C = [0, +\infty)$ là:
>    $$N_{[0, +\infty)}(0) = \{\mu \in \mathbb{R} \mid \mu(\gamma - 0) \le 0, \forall \gamma \ge 0\} = (-\infty, 0].$$
>    Từ đó ta suy ra:
>    $$N_{\operatorname{epi} \delta_S}(\bar{x}, 0) = N_S(\bar{x}) \times (-\infty, 0].$$

> [!def] (Cực tiểu địa phương và Cực tiểu toàn cục)
> Cho $S \subset \mathbb{R}^n$, $f : S \to \overline{\mathbb{R}}$ và $\bar{x} \in S$ sao cho $f(\bar{x}) < +\infty$.
> 1. Ta nói $f$ đạt cực tiểu địa phương tại $\bar{x}$ trên $S$ nếu tồn tại $r > 0$ sao cho:
>    $$f(x) \ge f(\bar{x}), \quad \forall x \in B(\bar{x}, r) \cap S.$$
> 2. Ta nói $f$ đạt cực tiểu toàn cục tại $\bar{x}$ trên $S$ nếu:
>    $$f(x) \ge f(\bar{x}), \quad \forall x \in S.$$

> [!prp] (Tính toàn cục của cực tiểu địa phương hàm lồi)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và $\bar{x} \in \mathbb{R}^n$ là điểm cực tiểu địa phương của $f$. Khi đó $\bar{x}$ là điểm cực tiểu toàn cục của $f$.

> [!prf]
> Vì $\bar{x}$ là điểm cực tiểu địa phương của $f$, theo **(Cực tiểu địa phương và Cực tiểu toàn cục)**, tồn tại $r > 0$ sao cho:
> $$f(x) \ge f(\bar{x}), \quad \forall x \in B(\bar{x}, r).$$
> Lấy bất kỳ điểm $x \in \mathbb{R}^n$ (nếu $x = \bar{x}$ thì bất đẳng thức hiển nhiên đúng; xét $x \neq \bar{x}$). Xét hàm một biến $\varphi : [0, 1] \to \overline{\mathbb{R}}$ xác định bởi:
> $$\varphi(t) := f(tx + (1 - t)\bar{x}).$$
> Theo **(Đặc trưng tính lồi qua hạn chế trên đoạn thẳng)**, $\varphi$ là hàm lồi trên $[0, 1]$.
> Chọn $\delta \in (0, 1)$ đủ nhỏ sao cho $\delta \|x - \bar{x}\| < r$. Khi đó điểm $\delta x + (1 - \delta)\bar{x} \in B(\bar{x}, r)$, suy ra:
> $$\varphi(\delta) = f(\delta x + (1 - \delta)\bar{x}) \ge f(\bar{x}) = \varphi(0).$$
> Áp dụng tính lồi của $\varphi$ tại $\delta = \delta \cdot 1 + (1 - \delta) \cdot 0$:
> $$\varphi(0) \le \varphi(\delta) \le \delta \varphi(1) + (1 - \delta)\varphi(0).$$
> Rút gọn $(1 - \delta)\varphi(0)$ ở hai vế và chia cho $\delta > 0$, ta thu được:
> $$\varphi(0) \le \varphi(1) \iff f(\bar{x}) \le f(x).$$
> Vì bất đẳng thức này đúng với mọi $x \in \mathbb{R}^n$, theo **(Cực tiểu địa phương và Cực tiểu toàn cục)**, $\bar{x}$ là điểm cực tiểu toàn cục của $f$.

> [!def] (Khả vi Fréchet)
> Ta nói hàm $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là khả vi Fréchet tại $\bar{x} \in \operatorname{int}(\operatorname{dom} f)$ nếu tồn tại phần tử $v \in \mathbb{R}^n$ sao cho:
> $$\lim_{x \to \bar{x}} \frac{f(x) - f(\bar{x}) - \langle v, x - \bar{x} \rangle}{\|x - \bar{x}\|} = 0.$$
> Lúc này $v$ là duy nhất và được gọi là gradient của $f$ tại $\bar{x}$, ký hiệu là $\nabla f(\bar{x}) := v$.

> [!prp] (Điều kiện tối ưu bậc một qua dưới vi phân)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và $\bar{x} \in \operatorname{dom} f$. Khi đó $f$ đạt cực tiểu tại $\bar{x}$ khi và chỉ khi:
> $$0 \in \partial f(\bar{x}).$$

> [!prf]
> Theo **(Dưới gradient và Dưới vi phân)**, vector $0 \in \partial f(\bar{x})$ khi và chỉ khi:
> $$\langle 0, x - \bar{x} \rangle \le f(x) - f(\bar{x}), \quad \forall x \in \mathbb{R}^n.$$
> Điều này tương đương với:
> $$0 \le f(x) - f(\bar{x}) \iff f(x) \ge f(\bar{x}), \quad \forall x \in \mathbb{R}^n.$$
> Theo **(Cực tiểu địa phương và Cực tiểu toàn cục)**, điều này chính là $f$ đạt cực tiểu (toàn cục) tại $\bar{x}$.

> [!prp] (Dưới vi phân của hàm lồi khả vi)
> Cho $f : \mathbb{R}^n \to \overline{\mathbb{R}}$ là hàm lồi và khả vi tại $\bar{x} \in \operatorname{int}(\operatorname{dom} f)$. Khi đó ta có:
> $$\langle \nabla f(\bar{x}), x - \bar{x} \rangle \le f(x) - f(\bar{x}), \quad \forall x \in \mathbb{R}^n,$$
> và dưới vi phân tại $\bar{x}$ là tập đơn tử:
> $$\partial f(\bar{x}) = \{\nabla f(\bar{x})\}.$$

> [!prf]
> 1. Ta chứng minh $\nabla f(\bar{x}) \in \partial f(\bar{x})$.
>    Theo **(Khả vi Fréchet)**, với mọi $\varepsilon > 0$, tồn tại $\delta > 0$ sao cho với mọi $x$ thỏa mãn $\|x - \bar{x}\| < \delta$:
>    $$-\varepsilon \|x - \bar{x}\| \le f(x) - f(\bar{x}) - \langle \nabla f(\bar{x}), x - \bar{x} \rangle \le \varepsilon \|x - \bar{x}\|.$$
>    Xét hàm số:
>    $$\phi(x) := f(x) - f(\bar{x}) - \langle \nabla f(\bar{x}), x - \bar{x} \rangle + \varepsilon \|x - \bar{x}\|, \quad x \in \mathbb{R}^n.$$
>    - Hàm $\phi$ là tổng của hàm lồi $f$, hàm affine $-\langle \nabla f(\bar{x}), x - \bar{x} \rangle - f(\bar{x})$ (lồi theo **(Tính lồi của ánh xạ affine)**) và hàm chuẩn lồi $\varepsilon \|x - \bar{x}\|$, nên theo **(Phép nhân vô hướng không âm và tổng hữu hạn các hàm lồi)**, $\phi$ là một hàm lồi.
>    - Mặt khác, với mọi $x \in B(\bar{x}, \delta)$, ta có $\phi(x) \ge 0 = \phi(\bar{x})$. Do đó $\bar{x}$ là điểm cực tiểu địa phương của $\phi$.
>    - Áp dụng **(Tính toàn cục của cực tiểu địa phương hàm lồi)**, $\bar{x}$ cũng là điểm cực tiểu toàn cục của $\phi$, nghĩa là:
>      $$\phi(x) \ge \phi(\bar{x}) = 0, \quad \forall x \in \mathbb{R}^n.$$
>      Tức là:
>      $$\langle \nabla f(\bar{x}), x - \bar{x} \rangle - \varepsilon \|x - \bar{x}\| \le f(x) - f(\bar{x}), \quad \forall x \in \mathbb{R}^n.$$
>    - Cho $\varepsilon \to 0^+$, ta nhận được:
>      $$\langle \nabla f(\bar{x}), x - \bar{x} \rangle \le f(x) - f(\bar{x}), \quad \forall x \in \mathbb{R}^n.$$
>    Theo **(Dưới gradient và Dưới vi phân)**, bất đẳng thức này chứng tỏ $\nabla f(\bar{x}) \in \partial f(\bar{x})$.
> 
> 2. Ta chứng minh $\partial f(\bar{x})$ chỉ chứa duy nhất một phần tử $\nabla f(\bar{x})$.
>    Giả sử $v \in \partial f(\bar{x})$. Khi đó:
>    $$\langle v, x - \bar{x} \rangle \le f(x) - f(\bar{x}), \quad \forall x \in \mathbb{R}^n.$$
>    Mặt khác, từ khai triển của hàm khả vi theo **(Khả vi Fréchet)**:
>    $$f(x) - f(\bar{x}) = \langle \nabla f(\bar{x}), x - \bar{x} \rangle + o(\|x - \bar{x}\|).$$
>    Kết hợp hai điều trên, ta có:
>    $$\langle v - \nabla f(\bar{x}), x - \bar{x} \rangle \le o(\|x - \bar{x}\|).$$
>    Với mỗi vector đơn vị $d \in \mathbb{R}^n$ bất kỳ, thay $x = \bar{x} + t d$ với $t > 0$:
>    $$t \langle v - \nabla f(\bar{x}), d \rangle \le o(t).$$
>    Chia hai vế cho $t > 0$ rồi cho $t \to 0^+$:
>    $$\langle v - \nabla f(\bar{x}), d \rangle \le 0, \quad \forall d \in \mathbb{R}^n, \|d\| = 1.$$
>    Chọn $d = \frac{v - \nabla f(\bar{x})}{\|v - \nabla f(\bar{x})\|}$ nếu $v \neq \nabla f(\bar{x})$, ta có $\|v - \nabla f(\bar{x})\| \le 0$, suy ra $v = \nabla f(\bar{x})$.
>    Vậy $\partial f(\bar{x}) = \{\nabla f(\bar{x})\}$.