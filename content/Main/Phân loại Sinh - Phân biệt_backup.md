
# Cơ sở Toán học của Các Mô hình Phân loại Sinh và Phân biệt

Trong học máy có giám sát, bài toán phân loại được xây dựng từ các quan sát đặc trưng $X$ và nhãn lớp $Y$. Hai hướng mô hình hóa cơ bản là **phân loại sinh** (*generative classification*), trong đó phân phối đồng thời $p(x,y)$ được xác định thông qua $p(y)$ và $p(x\mid y)$; và **phân loại phân biệt** (*discriminative classification*), trong đó mô hình trực tiếp xác định phân phối $p(y\mid x)$ hoặc một hàm điểm phục vụ quyết định phân loại. Hai hướng tiếp cận không đối lập về biểu thức quyết định cuối cùng, nhưng khác nhau về các giả định thống kê và đại lượng được tối ưu khi học tham số.

**Quy ước ký hiệu.** Dữ liệu có nhãn là $\mathcal D=\{(x^{(i)},y^{(i)})\}_{i=1}^m$ với $m\ge1$. Tập nhãn hữu hạn $\mathcal Y=\{1,\dots,k\}$, trừ các mục nhị phân dùng $\mathcal Y=\{0,1\}$ hoặc $\{-1,+1\}$ khi được chỉ rõ. Ký hiệu $p$ được dùng chung cho hàm khối hoặc hàm mật độ trong những biểu thức không gây nhầm lẫn; đối với biến liên tục, xác suất tại một điểm **không** được đồng nhất với giá trị mật độ. Mọi logarit là logarit tự nhiên. Dấu $\hat\theta$ biểu thị ước lượng tham số, còn $\hat y$ biểu thị nhãn dự đoán. Các phát biểu về logarit giả định đối số dương; khi cần xét biên, sử dụng quy ước $0\log0=0$ theo giới hạn.

# I. Nền tảng Xác suất, Thống kê và Giải tích

## Không gian Mẫu, Biến cố và Tiên đề Xác suất

> [!def] (Không gian Mẫu và Độ đo Xác suất)
> Cho không gian mẫu $\mathcal S$, $\sigma$-đại số $\mathcal F$ các biến cố trên $\mathcal S$ (có thể hiểu là họ các tập mà ta được phép hỏi xác suất) và ánh xạ $P:\mathcal F\to[0,1]$. Bộ ba $(\mathcal S,\mathcal F,P)$ là không gian xác suất nếu thỏa mãn:
> 
> 1. $P(A)\ge0$ với mọi $A\in\mathcal F$.
> 2. $P(\mathcal S)=1$.
> 3. Nếu $A_i\cap A_j=\varnothing$ với $i\ne j$, thì
> $$
> P\!\left(\bigcup_{i=1}^{\infty}A_i\right)=\sum_{i=1}^{\infty}P(A_i).
> $$

> [!prp] (Các Tính chất Cơ bản của Xác suất)
> Với hai biến cố $A,B\in\mathcal F$:
> $$
> P(\varnothing)=0,\qquad P(A^c)=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B).
> $$

> [!def] (Xác suất Có Điều kiện và Quy tắc Chuỗi)
> Với $P(B)>0$, định nghĩa $P(A\mid B)=P(A\cap B)/P(B)$. Nếu các xác suất điều kiện đều được xác định, đối với $A_1,\dots,A_r$:
> $$
> P(A_1\cap\cdots\cap A_r)=P(A_1)\prod_{j=2}^r P(A_j\mid A_1\cap\cdots\cap A_{j-1}).
> $$

## Biến Ngẫu nhiên, Phân phối Đồng thời và Độc lập Điều kiện

Mô hình phân loại làm việc với cặp $(X,Y)$, nên ta cần phân phối đồng thời, phân phối lề và khái niệm độc lập có điều kiện. Định lý Bayes là công cụ đảo chiều $p(x\mid y)\leftrightarrow p(y\mid x)$.

> [!def] (Biến Ngẫu nhiên và Phân phối)
> Biến ngẫu nhiên $X$ là một ánh xạ đo được từ $\mathcal S$ vào không gian giá trị. Khi $X$ rời rạc, hàm khối xác suất $p_X(x)=P(X=x)$ thỏa mãn $\sum_x p_X(x)=1$. Khi $X$ liên tục và có mật độ $f_X$, ta có $f_X(x)\ge0$, $\int f_X(x)\,dx=1$ và $P(X\in A)=\int_Af_X(x)\,dx$ cho những tập đo được $A$.
> 
> Phân phối đồng thời của hai biến rời rạc $X,Y$ là $p_{X,Y}(x,y)$, các phân phối lề thỏa mãn:
> $$
> p_X(x)=\sum_y p_{X,Y}(x,y),\qquad p_Y(y)=\sum_x p_{X,Y}(x,y).
> $$
> Nếu $X$ liên tục, $Y$ rời rạc, $p_Y(y)f_{X\mid Y=y}(x)$ là mật độ hỗn hợp đối với phép lấy tổng theo $y$ và tích phân theo $x$.

> [!def] (Độc lập và Độc lập Có Điều kiện)
> Các biến $X_1,\dots,X_n$ độc lập nếu phân phối đồng thời phân tích thành $\prod_{j=1}^n p_j(x_j)$. Chúng **độc lập có điều kiện khi biết $Y$** nếu với mọi lớp $y$ có xác suất dương:
> $$
> p(x_1,\dots,x_n\mid y)=\prod_{j=1}^n p_j(x_j\mid y).
> $$
> Độc lập có điều kiện không kéo theo độc lập không điều kiện: khi bỏ điều kiện trên $Y$, hỗn hợp $\sum_y p(y)\prod_jp_j(x_j\mid y)$ nói chung không phân rã thành tích các phân phối lề.

> [!thm] (Quy tắc Xác suất Toàn phần và Định lý Bayes)
> Cho $\{H_j\}_{j=1}^k$ là phân hoạch của $\mathcal S$ với $P(H_j)>0$, và $P(E)>0$. Khi đó
> $$
> P(E)=\sum_{j=1}^kP(E\mid H_j)P(H_j),\qquad
> P(H_y\mid E)=\frac{P(E\mid H_y)P(H_y)}{\sum_{j=1}^kP(E\mid H_j)P(H_j)}.
> $$
> Với $X$ liên tục và nhãn rời rạc $Y$, tại các $x$ mà $f_X(x)>0$:
> $$
> P(Y=y\mid X=x)=\frac{f_{X\mid Y=y}(x)P(Y=y)}{\sum_{c=1}^k f_{X\mid Y=c}(x)P(Y=c)}.
> $$
> Đây là công thức về **mật độ**, không phải phép chia bởi $P(X=x)$.

> [!prp] (Dạng Mật độ của Bayes đối với Tham số Liên tục)
> Cho tham số ngẫu nhiên $\Theta$ có mật độ tiên nghiệm $p_\Theta(\theta)$ và dữ liệu $D$ có likelihood $p(D\mid\theta)$. Nếu bằng chứng $p(D)=\int p(D\mid\vartheta)p_\Theta(\vartheta)\,d\vartheta$ hữu hạn và dương, thì mật độ hậu nghiệm của tham số là
> $$
> p(\theta\mid D)=\frac{p(D\mid\theta)p_\Theta(\theta)}{\int p(D\mid\vartheta)p_\Theta(\vartheta)\,d\vartheta}.
> $$

## Quy tắc Quyết định Hậu nghiệm Cực đại

Khi đã có hậu nghiệm $P(Y=y\mid x)$, ta cần một quy tắc chọn nhãn. Mục này chứng minh rằng chọn nhãn có hậu nghiệm lớn nhất là tối ưu theo nghĩa giảm tối đa xác suất sai, và viết hậu nghiệm nhị phân dưới dạng sigmoid.

> [!def] (Quy tắc MAP cho Nhãn và Hàm Mất mát 0–1)
> Một quy tắc phân loại $\delta$ ánh xạ quan sát $x$ thành nhãn dự đoán $\delta(x)$. Hàm mất mát 0–1 là $L(\delta(x),y)=\mathbb{1}\{\delta(x)\ne y\}$. Quy tắc quyết định hậu nghiệm cực đại (Maximum A Posteriori cho **nhãn**) là:
> $$
> \delta_{\mathrm{MAP}}(x)\in\arg\max_{y\in\mathcal Y}P(Y=y\mid X=x).
> $$
> Nếu phân phối sinh đã biết, có thể sử dụng $\arg\max_y p(y)p(x\mid y)$ thay cho hậu nghiệm, với điều kiện bằng chứng $p(x)>0$.

> [!thm] (Tính Tối ưu Bayes của Quy tắc MAP Dưới Mất mát 0–1)
> Với mọi $x$ mà hậu nghiệm được xác định, quy tắc MAP cực tiểu hóa rủi ro có điều kiện $R(a\mid x)=\mathbb E[L(a,Y)\mid X=x]$; vì vậy cũng cực tiểu hóa rủi ro trung bình $R(\delta)=\mathbb E[L(\delta(X),Y)]$ trong lớp mọi quy tắc quyết định đo được.

> [!prf]
> Với một quyết định $a$:
> $$
> \begin{aligned}
> R(a\mid x)&=\sum_y\mathbb{1}\{a\ne y\}P(Y=y\mid x)\\
> &=\sum_yP(Y=y\mid x)-P(Y=a\mid x)\\
> &=1-P(Y=a\mid x).
> \end{aligned}
> $$
> Do đó $\arg\min_aR(a\mid x)=\arg\max_aP(Y=a\mid x)$, tức $\delta_{\mathrm{MAP}}(x)$ cực tiểu $R(\cdot\mid x)$. Với quy tắc $\delta$ bất kỳ:
> $$
> R(\delta)=\mathbb E\big[R(\delta(X)\mid X)\big]\ \ge\ \mathbb E\Big[\min_aR(a\mid X)\Big]=\mathbb E\big[R(\delta_{\mathrm{MAP}}(X)\mid X)\big]=R(\delta_{\mathrm{MAP}}).
> $$
> Nếu nhiều lớp cùng đạt cực đại, mọi cách chọn trong tập đó đều tối ưu.

> [!prp] (Dạng Sigmoid của Hậu nghiệm Nhị phân)
> Với $Y\in\{0,1\}$ và $a_y(x)=p(y)p(x\mid y)>0$, đặt $g(x)=\log[a_1(x)/a_0(x)]$. Khi đó
> $$
> P(Y=1\mid x)=\sigma(g(x)),\qquad \sigma(z)=\frac1{1+e^{-z}}.
> $$

> [!prf]
> Theo **Định lý Bayes**:
> $$
> P(Y=1\mid x)=\frac{a_1}{a_0+a_1}=\frac1{1+a_0/a_1},\qquad
> \frac{a_0}{a_1}=\exp\!\Big(-\log\frac{a_1}{a_0}\Big)=e^{-g(x)}.
> $$
> Thay $a_0/a_1=e^{-g(x)}$ vào biểu thức đầu thu được $\sigma(g(x))$.

## Hàm Hợp lý, Ước lượng MLE và Quy ước Thống kê

Để học tham số từ dữ liệu, ta chọn tham số làm cho dữ liệu quan sát "có khả năng xảy ra nhất". Mục này định nghĩa hàm hợp lý, MLE và phân biệt hai ý nghĩa của chữ MAP.

> [!def] (Hàm Hợp lý và Hợp lý Cực đại)
> Giả sử $Z^{(1)},\dots,Z^{(m)}$ độc lập cùng phân phối theo họ $p(z;\theta)$. Hàm hợp lý đối với bộ dữ liệu $\mathcal D$ là
> $$
> \mathcal L(\theta;\mathcal D)=\prod_{i=1}^m p(z^{(i)};\theta),\qquad
> \ell(\theta)=\sum_{i=1}^m\log p(z^{(i)};\theta).
> $$
> Ước lượng hợp lý cực đại $\hat\theta_{\mathrm{MLE}}\in\arg\max_{\theta\in\Theta}\ell(\theta)$. Trong học phân loại sinh, $z^{(i)}=(x^{(i)},y^{(i)})$; trong học phân loại phân biệt bằng hợp lý có điều kiện, mục tiêu là $\sum_i\log p(y^{(i)}\mid x^{(i)};\theta)$ với $x^{(i)}$ được xem là đã quan sát.

> [!rem] (Phân biệt Hai Ý nghĩa của MAP)
> **MAP cho nhãn** tối đa hóa $P(Y=y\mid X=x)$ và đã được chứng minh là tối ưu dưới mất mát 0–1. **MAP cho tham số** tối đa hóa $p(\theta\mid\mathcal D)\propto p(\mathcal D\mid\theta)p(\theta)$ khi tham số được mô hình hóa theo phân phối tiên nghiệm. Hai bài toán dùng chung định lý Bayes nhưng khác đối tượng tối ưu; không được đồng nhất công thức làm mịn tần suất với nghiệm MLE nếu không có lập luận riêng.

## Hàm Chỉ thị và Đơn hình Xác suất

Các log-likelihood của mô hình có nhãn là tổng theo mẫu $i$ của những số hạng phụ thuộc nhãn $y^{(i)}$. Ta cần một công cụ để đổi thành tổng theo lớp $y$ với các số đếm, và một ngôn ngữ để nói về tập mọi phân phối rời rạc (miền của các tham số $\pi,\vartheta,\phi,\dots$).

> [!lem] (Hàm Chỉ thị và Bổ đề Gom nhóm)
> Với $y^{(i)}\in\{1,\dots,k\}$, định nghĩa $\mathbb{1}\{A\}=1$ nếu $A$ đúng và $0$ nếu $A$ sai. Với mọi họ hàm $f_i$ trên tập nhãn:
> $$
> \sum_{i=1}^m f_i(y^{(i)})=\sum_{y=1}^k\sum_{i=1}^m\mathbb{1}\{y^{(i)}=y\}f_i(y).
> $$
> Đặc biệt, nếu $f_i=f$ không phụ thuộc $i$: $\sum_{i}f(y^{(i)})=\sum_y\operatorname{count}(y)f(y)$ với $\operatorname{count}(y)=\sum_i\mathbb{1}\{y^{(i)}=y\}$.

> [!prf]
> Với mỗi $i$, đúng một chỉ số $y$ có $\mathbb{1}\{y^{(i)}=y\}=1$, nên $\sum_{y}\mathbb{1}\{y^{(i)}=y\}f_i(y)=f_i(y^{(i)})$. Lấy tổng theo $i$ rồi đổi thứ tự hai tổng hữu hạn:
> $$
> \sum_{i=1}^mf_i(y^{(i)})=\sum_{i=1}^m\sum_{y=1}^k\mathbb{1}\{y^{(i)}=y\}f_i(y)=\sum_{y=1}^k\sum_{i=1}^m\mathbb{1}\{y^{(i)}=y\}f_i(y).
> $$

> [!def] (Đơn hình Xác suất)
> Với $r\ge2$, đơn hình xác suất là
> $$
> \Delta_r=\Big\{q\in\mathbb R^r:\ q_j\ge0,\ \sum_{j=1}^rq_j=1\Big\}.
> $$
> Mỗi điểm của $\Delta_r$ là một phân phối rời rạc trên $r$ giá trị. $\Delta_2$ là đoạn thẳng nối $(1,0)$ và $(0,1)$; $\Delta_3$ là tam giác có ba đỉnh $e_1,e_2,e_3$ là các phân phối tất định. **Phần trong** gồm các $q$ có mọi $q_j>0$; **biên** gồm các $q$ có ít nhất một $q_j=0$. Với $r=2$, điểm $(1-\rho,\rho)\in\Delta_2$ tương ứng $\rho\in[0,1]$, nên tham số Bernoulli là một điểm của $\Delta_2$.

## Phân kỳ Kullback–Leibler và Bất đẳng thức Gibbs

Ta cần đo mức "lệch" giữa hai phân phối rời rạc. Đại lượng này có hai công dụng: cho phép tìm nghiệm cực đại trên đơn hình mà không dùng nhân tử Lagrange, và cho phép xây dựng thuật toán EM ở phần V.

> [!def] (Phân kỳ Kullback–Leibler và Cross-Entropy Rời rạc)
> Cho hai phân phối xác suất $Q=(Q_z)$ và $P=(P_z)$ trên tập hữu hạn $\mathcal Z$. Đặt
> $$
> \mathrm{KL}(Q\|P)=\sum_{z:Q_z>0}Q_z\log\frac{Q_z}{P_z},
> $$
> với quy ước $\mathrm{KL}(Q\|P)=+\infty$ nếu tồn tại $z$ có $Q_z>0$ nhưng $P_z=0$. Cross-entropy của $Q$ đối với $P$ là $H(Q,P)=-\sum_zQ_z\log P_z$.

> [!thm] (Ý nghĩa của KL)
> Đại lượng $-\log P_z$ là "độ bất ngờ" khi tin vào $P$ và quan sát $z$. Khi $z$ thực sự được sinh theo $Q$, bất ngờ trung bình của người tin $P$ là $H(Q,P)$, còn của người tin đúng $Q$ là $H(Q,Q)$. Khi KL hữu hạn:
> $$
> \mathrm{KL}(Q\|P)=H(Q,P)-H(Q,Q),
> $$
> tức KL là phần bất ngờ **dư ra** do tin sai phân phối. KL không đối xứng và không phải khoảng cách.

> [!prf] 
> Từ định nghĩa Phân kỳ Kullback-Leibler và Cross-Entropy, ta có:
> $$
> \text{KL}(Q \| P) = \sum_{z: Q_z > 0} Q_z \log \frac{Q_z}{P_z}
> $$
> Áp dụng tính chất logarit $(\log \frac{a}{b} = \log a - \log b)$, ta khai triển biểu thức:
> $$
> \text{KL}(Q \| P) = \sum_{z: Q_z > 0} Q_z (\log Q_z - \log P_z)
> $$
> Tách tổng thành hai phần riêng biệt:
> $$
> \text{KL}(Q \| P) = \sum_{z: Q_z > 0} Q_z \log Q_z - \sum_{z: Q_z > 0} Q_z \log P_z
> $$
> Theo định nghĩa, Entropy của phân phối $Q$ là $H(Q, Q) = -\sum_{z} Q_z \log Q_z$. Do đó, số hạng thứ nhất chính là $-H(Q, Q)$. Số hạng thứ hai chính là Cross-Entropy $H(Q, P) = -\sum_{z} Q_z \log P_z$, nhưng mang dấu cộng (tức là $+H(Q, P)$). Thay vào ta được:
> $$
> \text{KL}(Q \| P) = -H(Q, Q) + H(Q, P)
> $$
> Sắp xếp lại các số hạng, ta thu được đồng nhất thức cần chứng minh:
> $$
> \text{KL}(Q \| P) = H(Q, P) - H(Q, Q)
> $$
> **Ý nghĩa:** Đại lượng $H(Q, P)$ là độ bất ngờ trung bình khi dùng phân phối dự đoán $P$ để quan sát dữ liệu thực tế sinh ra từ $Q$. $H(Q, Q)$ là độ bất ngờ tối thiểu (khi dự đoán đúng hoàn toàn). Hiệu số của chúng (KL) chính là phần bất ngờ **dư ra** do mô hình tin vào phân phối sai lệch $P$.

> [!thm] (Bất đẳng thức Gibbs: KL Không âm)
> Với hai phân phối rời rạc $Q,P$, ta có $\mathrm{KL}(Q\|P)\ge0$. Đẳng thức xảy ra khi và chỉ khi $Q=P$.

> [!prf]
> Nếu có $Q_z>0$, $P_z=0$ thì KL bằng $+\infty$, không có gì cần chứng minh. Ngược lại $P_z>0$ trên hỗ trợ của $Q$. Dùng bất đẳng thức cơ bản $\log t\le t-1$ với $t>0$ (đẳng thức khi và chỉ khi $t=1$, vì $t-1-\log t$ có đạo hàm $1-1/t$ và cực tiểu $0$ tại $t=1$):
> $$
> -\mathrm{KL}(Q\|P)=\sum_{z:Q_z>0}Q_z\log\frac{P_z}{Q_z}\ \le\ \sum_{z:Q_z>0}Q_z\Big(\frac{P_z}{Q_z}-1\Big)=\sum_{z:Q_z>0}P_z-1\ \le\ 0.
> $$
> Đẳng thức đòi hỏi $P_z/Q_z=1$ với mọi $z$ thuộc hỗ trợ của $Q$ và $\sum_{z:Q_z>0}P_z=1$, tức $P=Q$.

> [!prp] (MLE Là Cực tiểu Phân kỳ KL)
> Cho $z^{(1)},\dots,z^{(m)}$ nhận giá trị trong tập hữu hạn $\mathcal Z$, $\hat p(z)=\frac1m\sum_i\mathbb{1}\{z^{(i)}=z\}$ là tần suất thực nghiệm, và $p_\theta(z)>0$ trên hỗ trợ của $\hat p$. Khi đó
> $$
> \frac1m\ell(\theta)=-H(\hat p,p_\theta)=-H(\hat p,\hat p)-\mathrm{KL}(\hat p\,\|\,p_\theta).
> $$
> Vì $H(\hat p,\hat p)$ không phụ thuộc $\theta$, cực đại hóa $\ell$ tương đương cực tiểu hóa $\mathrm{KL}(\hat p\|p_\theta)$.

> [!prf]
> Theo **Hàm Chỉ thị và Bổ đề Gom nhóm** với $f_i(z)=\log p_\theta(z)$:
> $$
> \frac1m\ell(\theta)=\frac1m\sum_{z}\Big(\sum_i\mathbb{1}\{z^{(i)}=z\}\Big)\log p_\theta(z)=\sum_z\hat p(z)\log p_\theta(z)=-H(\hat p,p_\theta).
> $$
> Từ **Phân kỳ Kullback–Leibler và Cross-Entropy Rời rạc**, $H(\hat p,p_\theta)=H(\hat p,\hat p)+\mathrm{KL}(\hat p\|p_\theta)$, thay vào biểu thức trên.

## Nghiệm Cực đại trên Đơn hình Xác suất

Gần như mọi bước MLE rời rạc trong note đều có dạng "cực đại $\sum_jc_j\log q_j$ khi $q$ là một phân phối". Bổ đề dưới đây giải bài toán này một lần cho tất cả, bằng Gibbs thay vì Lagrange.

> [!lem] (Nghiệm Cực đại trên Đơn hình Xác suất)
> Cho $c_1,\dots,c_r\ge0$, $N=\sum_jc_j>0$. Hàm $F(q)=\sum_{j}c_j\log q_j$ trên $\Delta_r$ (số hạng có $c_j=0$ được coi bằng $0$) đạt giá trị lớn nhất **duy nhất** tại $\hat q_j=c_j/N$. Nếu $c_j=0$ thì $\hat q_j=0$ (nghiệm nằm trên biên).

> [!prf]
> Nếu có $j$ với $c_j>0$ và $q_j=0$ thì $F(q)=-\infty<F(\hat q)$. Ngược lại, hỗ trợ của $\hat q$ nằm trong hỗ trợ của $q$, và
> $$
> \begin{aligned}
> F(q)-F(\hat q)&=\sum_{j:c_j>0}c_j\log\frac{q_j}{\hat q_j}
> =-N\sum_{j:\hat q_j>0}\hat q_j\log\frac{\hat q_j}{q_j}\\
> &=-N\,\mathrm{KL}(\hat q\,\|\,q)\ \le\ 0,
> \end{aligned}
> $$
> với bước cuối theo **Bất đẳng thức Gibbs**. Đẳng thức xảy ra khi và chỉ khi $q=\hat q$, nên nghiệm duy nhất.

## Các Phân phối Rời rạc Cơ bản

Dữ liệu rời rạc (nhãn, từ trong văn bản) được mô hình hóa bởi ba phân phối sau. Điểm cần nắm là phân biệt xác suất của một **chuỗi có thứ tự** với xác suất của **vector đếm**.

> [!def] (Bernoulli, Categorical và Multinomial)
> 1. $B\sim\mathrm{Bernoulli}(\rho)$ nhận giá trị trong $\{0,1\}$ với $P(B=b)=\rho^b(1-\rho)^{1-b}$, $0\le\rho\le1$.
> 2. $T\sim\mathrm{Categorical}(\vartheta)$ nhận giá trị $1,\dots,v$, với $P(T=t)=\vartheta_t$, $\vartheta\in\Delta_v$.
> 3. Nếu $T_1,\dots,T_L$ độc lập cùng phân phối $\mathrm{Categorical}(\vartheta)$ và $C_t=\sum_{j=1}^L\mathbb{1}\{T_j=t\}$, thì vector đếm $C=(C_1,\dots,C_v)$ tuân theo phân phối đa thức $\mathrm{Multinomial}(L,\vartheta)$:
> $$
> P(C=c\mid L)=\frac{L!}{\prod_{t=1}^vc_t!}\prod_{t=1}^v\vartheta_t^{c_t},\quad c_t\in\mathbb N_0,\quad \sum_tc_t=L.
> $$

> [!prf]
> Một chuỗi cố định $(t_1,\dots,t_L)$ có đúng $c_t$ vị trí mang giá trị $t$ nên, do độc lập,
> $$
> P(T_1=t_1,\dots,T_L=t_L)=\prod_{j=1}^L\vartheta_{t_j}=\prod_{t=1}^v\vartheta_t^{c_t}.
> $$
> Số chuỗi có vector đếm $c$: chọn $c_1$ vị trí cho giá trị $1$ trong $L$ vị trí, rồi $c_2$ vị trí cho giá trị $2$ trong $L-c_1$ vị trí còn lại, v.v.
> $$
> \prod_{s=1}^v\binom{L-\sum_{u<s}c_u}{c_s}=\prod_{s=1}^v\frac{(L-\sum_{u<s}c_u)!}{c_s!\,(L-\sum_{u\le s}c_u)!}=\frac{L!}{\prod_sc_s!},
> $$
> vì tử số của thừa số $s$ triệt tiêu với mẫu số của thừa số $s-1$ (còn lại $L!$ ở tử và $0!=1$ ở cuối). Các chuỗi này là các biến cố rời nhau cùng xác suất $\prod_t\vartheta_t^{c_t}$, nhân số chuỗi với xác suất mỗi chuỗi cho công thức đa thức.

## Vi phân, Đại số Ma trận và Tính Lồi

Ước lượng tham số của mô hình liên tục (GDA, GMM, Logistic, Softmax) cần đạo hàm theo vector và ma trận, và tính lồi để biết điểm dừng là cực trị toàn cục. Mục này gom các công cụ đó.

> [!def] (Gradient, Hessian và Ma trận Xác định Dương)
> Với hàm khả vi $f:\mathbb R^d\to\mathbb R$, gradient $\nabla f(\theta)$ được xác định qua vi phân $df=(\nabla f)^\top d\theta$. Nếu $f$ khả vi hai lần, Hessian là ma trận $\nabla^2 f$ có phần tử $(i,j)$ bằng $\partial^2f/(\partial\theta_i\partial\theta_j)$. Ma trận đối xứng $A$ nửa xác định dương, ký hiệu $A\succeq0$, nếu $u^\top Au\ge0$ với mọi $u$; xác định dương nếu bất đẳng thức nghiêm với mọi $u\ne0$.

> [!lem] (Vi phân Dạng Toàn phương và Hàm Vết)
> Với $A=A^\top$ và $u=x-\mu$:
> $$
> \nabla_\mu\!\left[-\frac12u^\top Au\right]=Au.
> $$
> Với các ma trận có kích thước tương thích:
> $$
> \operatorname{tr}(AB)=\operatorname{tr}(BA),\qquad u^\top Ku=\operatorname{tr}(Kuu^\top),\qquad
> \nabla_K\operatorname{tr}(KS)=S^\top.
> $$

> [!prf]
> Vi phân của dạng toàn phương, dùng $A=A^\top$ và $du=-d\mu$:
> $$
> d(u^\top Au)=(du)^\top Au+u^\top A\,du=2u^\top A\,du=-2u^\top A\,d\mu
> \ \Rightarrow\ d\Big(-\tfrac12u^\top Au\Big)=(Au)^\top d\mu,
> $$
> nên gradient theo $\mu$ là $Au$. Với vết: $\operatorname{tr}(AB)=\sum_{a,b}A_{ab}B_{ba}=\sum_{b,a}B_{ba}A_{ab}=\operatorname{tr}(BA)$. Áp dụng với $A=u^\top$ (hàng) và $B=Ku$: $u^\top Ku=\operatorname{tr}(u^\top(Ku))=\operatorname{tr}((Ku)u^\top)=\operatorname{tr}(Kuu^\top)$. Cuối cùng $\operatorname{tr}(KS)=\sum_{a,b}K_{ab}S_{ba}$ nên $\partial\operatorname{tr}(KS)/\partial K_{ab}=S_{ba}$, tức gradient là $S^\top$.

> [!lem] (Đạo hàm Logarit Định thức)
> Cho $K$ đối xứng xác định dương và $H$ đối xứng. Khi đó:
> 1. $d\log|K|=\operatorname{tr}(K^{-1}dK)$, nên $\nabla_K\log|K|=K^{-1}$.
> 2. $d(K^{-1})=-K^{-1}(dK)K^{-1}$.
> 3. Nếu $H\ne0$ thì $\dfrac{d^2}{dt^2}\log|K+tH|=-\operatorname{tr}\big((K+tH)^{-1}H(K+tH)^{-1}H\big)<0$ tại mọi $t$ mà $K+tH\succ0$; vì vậy $\log|K|$ lõm nghiêm ngặt trên tập ma trận xác định dương.

> [!prf]
> (1) Đặt $M=K^{-1/2}HK^{-1/2}$, đối xứng với trị riêng $\lambda_1,\dots,\lambda_d$. Vì $K^{-1}H=K^{-1/2}MK^{1/2}$ đồng dạng với $M$:
> $$
> |K+H|=|K|\,|I+K^{-1}H|=|K|\,|I+M|=|K|\prod_i(1+\lambda_i)=|K|\Big(1+\sum_i\lambda_i+O(\|H\|^2)\Big).
> $$
> Mà $\sum_i\lambda_i=\operatorname{tr}M=\operatorname{tr}(K^{-1/2}HK^{-1/2})=\operatorname{tr}(K^{-1}H)$ (**Vi phân Dạng Toàn phương và Hàm Vết**). Lấy logarit: $\log|K+H|-\log|K|=\operatorname{tr}(K^{-1}H)+O(\|H\|^2)$, cho $d\log|K|=\operatorname{tr}(K^{-1}dK)$. So với $df=\operatorname{tr}((\nabla_Kf)^\top dK)$ và $K^{-1}$ đối xứng suy ra gradient.
> 
> (2) Từ $KK^{-1}=I$: $0=d(KK^{-1})=(dK)K^{-1}+K\,d(K^{-1})$, nhân trái với $K^{-1}$.
> 
> (3) Đặt $\varphi(t)=\log|K+tH|$. Theo (1) tại $K+tH$: $\varphi'(t)=\operatorname{tr}((K+tH)^{-1}H)$. Theo (2) với $dK=H\,dt$: $\frac{d}{dt}(K+tH)^{-1}=-(K+tH)^{-1}H(K+tH)^{-1}$, nên
> $$
> \varphi''(t)=-\operatorname{tr}\big((K+tH)^{-1}H(K+tH)^{-1}H\big).
> $$
> Tại $t=0$, với $M$ như trên: $\operatorname{tr}(K^{-1}HK^{-1}H)=\operatorname{tr}(K^{-1/2}HK^{-1/2}\,K^{-1/2}HK^{-1/2})=\operatorname{tr}(M^2)=\|M\|_F^2>0$ vì $M\ne0$ khi $H\ne0$. Lập luận như nhau tại mọi $t$ trong khoảng, nên $\varphi''<0$ và $\log|\cdot|$ lõm nghiêm ngặt dọc mọi đường thẳng trong tập xác định dương.

> [!def] (Tập Lồi và Hàm Lồi)
> Tập $C\subseteq\mathbb R^d$ là lồi nếu $\lambda x+(1-\lambda)y\in C$ với mọi $x,y\in C$ và $\lambda\in[0,1]$. Hàm $f:C\to\mathbb R$ là lồi nếu
> $$
> f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y).
> $$
> Hàm lõm là hàm có đối $-f$ lồi; tính lồi nghiêm ngặt đòi hỏi dấu $<$ khi $x\ne y$ và $0<\lambda<1$.

> [!thm] (Tiêu chuẩn Gradient và Hessian của Tính Lồi)
> Trên miền mở lồi $C$, nếu $f$ khả vi thì $f$ lồi khi và chỉ khi
> $$
> f(y)\ge f(x)+\nabla f(x)^\top(y-x),\quad \forall x,y\in C.
> $$
> Nếu $f$ khả vi liên tục cấp hai thì $f$ lồi khi và chỉ khi $\nabla^2f(x)\succeq0$ với mọi $x\in C$; nếu $\nabla^2f(x)\succ0$ với mọi $x$ thì $f$ lồi nghiêm ngặt.

> [!lem] (Bất đẳng thức Jensen Hữu hạn)
> Nếu $f$ lồi trên một khoảng và các trọng số $a_j\ge0$, $\sum_ja_j=1$, thì
> $$
> f\!\left(\sum_{j=1}^r a_jx_j\right)\le\sum_{j=1}^ra_j f(x_j).
> $$
> Đối với hàm lõm, chiều bất đẳng thức đảo lại.

> [!prp] (Tính Lõm Nghiêm ngặt của Logarit)
> Hàm $\log t$ lõm nghiêm ngặt trên $(0,\infty)$ vì $(\log t)''=-1/t^2<0$. Do đó, theo **Bất đẳng thức Jensen Hữu hạn**, với $a_j\ge0$, $\sum_ja_j=1$, $b_j>0$:
> $$
> \log\Big(\sum_ja_jb_j\Big)\ge\sum_ja_j\log b_j.
> $$

> [!lem] (Đạo hàm và Tính Lồi của Log-Sum-Exp)
> Với $z=(z_1,\dots,z_k)\in\mathbb R^k$, đặt
> $$
> A(z)=\log\sum_{j=1}^k e^{z_j},\quad q_j=\frac{e^{z_j}}{\sum_l e^{z_l}}.
> $$
> Khi đó $\partial A/\partial z_j=q_j$, $\ \partial q_a/\partial z_b=q_a(\mathbb{1}\{a=b\}-q_b)$ và
> $$
> \nabla^2A(z)=\operatorname{diag}(q)-qq^\top\succeq0.
> $$
> Vì vậy $A$ là hàm lồi.

> [!prf]
> Đạo hàm trực tiếp: $\partial A/\partial z_j=e^{z_j}/\sum_le^{z_l}=q_j$. Với $S=\sum_le^{z_l}$, quy tắc thương cho
> $$
> \frac{\partial q_a}{\partial z_b}=\frac{\mathbb{1}\{a=b\}e^{z_a}S-e^{z_a}e^{z_b}}{S^2}=q_a(\mathbb{1}\{a=b\}-q_b),
> $$
> tức $\nabla^2A=\operatorname{diag}(q)-qq^\top$. Với mọi $u\in\mathbb R^k$, đặt $\bar u=\sum_jq_ju_j$ và dùng $\sum_jq_j=1$:
> $$
> u^\top\nabla^2A\,u=\sum_jq_ju_j^2-\bar u^2=\sum_jq_j(u_j-\bar u)^2\ge0,
> $$
> (vì $\sum_jq_j(u_j-\bar u)^2=\sum_jq_ju_j^2-2\bar u\sum_jq_ju_j+\bar u^2=\sum_jq_ju_j^2-\bar u^2$). Theo **Tiêu chuẩn Gradient và Hessian của Tính Lồi**, $A$ lồi.

# II. Các Mô hình Phân loại Sinh

Mô hình sinh mô tả cách dữ liệu được tạo ra: chọn lớp theo $p(y)$ rồi sinh đặc trưng theo $p(x\mid y)$. Tham số được học bằng MLE đồng thời trên $(x,y)$, và nhãn của quan sát mới được suy ra bằng Bayes và MAP. Phần này lần lượt xét bốn mô hình: GDA cho đặc trưng liên tục (với ma trận hiệp phương sai đầy đủ), Naive Bayes Bernoulli và Multinomial cho đặc trưng rời rạc, và Gaussian Naive Bayes cho đặc trưng liên tục (với ma trận hiệp phương sai đường chéo).

## Nguyên lý Phân rã Phân phối Đồng thời

Vấn đề trung tâm của mô hình sinh là $p(x\mid y)$ có thể có quá nhiều tham số. Mục này nêu mô hình tổng quát và chỉ ra vì sao phải đưa vào giả định cấu trúc.

> [!def] (Mô hình Phân loại Sinh)
> Mô hình sinh với tham số $\theta$ xác định phân phối đồng thời của $(X,Y)$ theo
> $$
> p(x,y;\theta)=p(y;\theta)p(x\mid y;\theta).
> $$
> Suy diễn hậu nghiệm bằng Bayes và quyết định bằng MAP. Khi tối đa hóa hàm hợp lý đồng thời trên dữ liệu có nhãn, mục tiêu là $\sum_i[\log p(y^{(i)};\theta)+\log p(x^{(i)}\mid y^{(i)};\theta)]$.

> [!obs] (Vai trò của Giả định Phân phối)
> Nếu $X$ gồm $n$ đặc trưng rời rạc, mỗi chiều nhận $r$ trạng thái, phân phối rời rạc tổng quát cho $X\mid Y=y$ cần đến $r^n-1$ tham số tự do ở mỗi lớp (có $r^n$ cấu hình và một ràng buộc tổng bằng 1). Ngược lại, ma trận hiệp phương sai đối xứng $n\times n$ của một phân phối Gauss có $n(n+1)/2$ phần tử tự do, tăng **theo bậc hai**, không theo hàm mũ. Việc lựa chọn cấu trúc phân phối vì thế quyết định số lượng tham số cần học.

## Phân phối Chuẩn Đa chiều và Phân tích Biệt thức Gauss

Với đặc trưng liên tục, ta giả định mỗi lớp là một phân phối Gauss. Ta sẽ (i) tìm MLE của các tham số, và (ii) chỉ ra khi hai lớp chung hiệp phương sai thì hậu nghiệm có dạng sigmoid của một hàm tuyến tính.

> [!def] (Phân phối Chuẩn Đa chiều)
> Vector $X\in\mathbb R^d$ tuân theo $\mathcal N(\mu,\Sigma)$, với $\mu\in\mathbb R^d$, $\Sigma=\Sigma^\top\succ0$, nếu có mật độ
> $$
> f(x;\mu,\Sigma)=\frac{1}{(2\pi)^{d/2}|\Sigma|^{1/2}}\exp\!\left[-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)\right].
> $$
> Đại lượng $(x-\mu)^\top\Sigma^{-1}(x-\mu)$ là khoảng cách Mahalanobis bình phương. Việc $f$ có tích phân bằng 1 là kiến thức nền, không chứng minh ở đây.

> [!def] (Mô hình GDA Hai Lớp với Hiệp phương sai Chung)
> Cho $Y\in\{0,1\}$ và $X\in\mathbb R^d$. Phân tích biệt thức Gauss (*Gaussian Discriminant Analysis*, GDA) giả định
> $$
> P(Y=1)=\psi,\qquad X\mid(Y=y)\sim\mathcal N(\mu_y,\Sigma),\quad y\in\{0,1\},
> $$
> trong đó $0<\psi<1$, $\Sigma\succ0$ và hai lớp có **cùng** $\Sigma$.

> [!thm] (Ước lượng MLE cho GDA với Hiệp phương sai Chung)
> Giả sử dữ liệu quan sát độc lập, mỗi lớp có ít nhất một mẫu và ma trận tán xạ nội lớp
> $$
> S=\sum_{i=1}^m (x^{(i)}-\bar x_{y^{(i)}})(x^{(i)}-\bar x_{y^{(i)}})^\top
> $$
> xác định dương, với $\bar x_y$ là trung bình mẫu của lớp $y$. Khi đó nghiệm MLE duy nhất trong miền tham số nói trên là
> $$
> \hat\psi=\frac{N_1}{m},\qquad
> \hat\mu_y=\frac{\sum_i\mathbb{1}\{y^{(i)}=y\}x^{(i)}}{N_y},\qquad
> \hat\Sigma=\frac{S}{m},
> $$
> trong đó $N_y=\sum_i\mathbb{1}\{y^{(i)}=y\}$.

> [!prf]
> Mật độ đồng thời của một mẫu là $p(x,y)=\psi^y(1-\psi)^{1-y}f(x;\mu_y,\Sigma)$. Lấy log, cộng theo $i$ và dùng $\sum_iy^{(i)}=N_1$, $\sum_i(1-y^{(i)})=N_0$:
> $$
> \ell=N_1\log\psi+N_0\log(1-\psi)-\frac m2\log|\Sigma|-\frac12\sum_{i=1}^m(x^{(i)}-\mu_{y^{(i)}})^\top\Sigma^{-1}(x^{(i)}-\mu_{y^{(i)}})-\frac{md}2\log2\pi.
> $$
> **Tham số $\psi$.** Điểm $(1-\psi,\psi)\in\Delta_2$. Áp dụng **Nghiệm Cực đại trên Đơn hình Xác suất** với $c=(N_0,N_1)$, $N=m$:
> $$
> \hat\psi=\frac{N_1}{N_0+N_1}=\frac{N_1}{m}.
> $$
> **Tham số $\mu_y$.** Phần của $\ell$ chứa $\mu_y$ là $-\frac12\sum_{i:y^{(i)}=y}(x^{(i)}-\mu_y)^\top\Sigma^{-1}(x^{(i)}-\mu_y)$. Theo **Vi phân Dạng Toàn phương và Hàm Vết** với $A=\Sigma^{-1}$:
> $$
> \nabla_{\mu_y}\ell=\Sigma^{-1}\sum_{i:y^{(i)}=y}(x^{(i)}-\mu_y)=\Sigma^{-1}\Big(\sum_{i:y^{(i)}=y}x^{(i)}-N_y\mu_y\Big)=0
> \ \Rightarrow\ \hat\mu_y=\bar x_y,
> $$
> vì $\Sigma^{-1}$ khả nghịch. Hessian theo $\mu_y$ là $-N_y\Sigma^{-1}\prec0$, nên đây là cực đại duy nhất; và $\hat\mu_y$ không phụ thuộc $\Sigma$.
> 
> **Tham số $\Sigma$.** Thay $\mu_y=\hat\mu_y$, đặt $K=\Sigma^{-1}$ (song ánh trên tập ma trận xác định dương), $-\frac m2\log|\Sigma|=\frac m2\log|K|$. Theo $u^\top Ku=\operatorname{tr}(Kuu^\top)$ trong **Vi phân Dạng Toàn phương và Hàm Vết**:
> $$
> \sum_i(x^{(i)}-\hat\mu_{y^{(i)}})^\top K(x^{(i)}-\hat\mu_{y^{(i)}})=\operatorname{tr}\Big(K\sum_i(x^{(i)}-\hat\mu_{y^{(i)}})(x^{(i)}-\hat\mu_{y^{(i)}})^\top\Big)=\operatorname{tr}(KS),
> $$
> nên phần phụ thuộc $K$ là $g(K)=\frac m2\log|K|-\frac12\operatorname{tr}(KS)$. Theo **Đạo hàm Logarit Định thức** (1) và **Vi phân Dạng Toàn phương và Hàm Vết** ($S$ đối xứng):
> $$
> \nabla_Kg=\frac m2K^{-1}-\frac12S=0\ \Rightarrow\ K^{-1}=\frac Sm=\hat\Sigma.
> $$
> Nghiệm này đối xứng nên thỏa ràng buộc đối xứng của $K$. Theo **Đạo hàm Logarit Định thức** (3), $\log|K|$ lõm nghiêm ngặt, còn $\operatorname{tr}(KS)$ tuyến tính theo $K$, nên $g$ lõm nghiêm ngặt và nghiệm dừng là cực đại duy nhất, tồn tại trong miền khi $S\succ0$. Nếu $S$ suy biến, ước lượng xác định dương không tồn tại hữu hạn, nên công thức nghịch đảo không được áp dụng hình thức.

> [!thm] (Tính Tuyến tính của Log-Tỷ số Hậu nghiệm GDA)
> Trong GDA hai lớp với $0<\psi<1$ và $\Sigma\succ0$, xác suất hậu nghiệm có dạng
> $$
> P(Y=1\mid X=x)=\sigma(w^\top x+b),
> $$
> trong đó
> $$
> w=\Sigma^{-1}(\mu_1-\mu_0),\quad
> b=\frac12\left(\mu_0^\top\Sigma^{-1}\mu_0-\mu_1^\top\Sigma^{-1}\mu_1\right)+\log\frac{\psi}{1-\psi}.
> $$
> Do đó ranh giới $P(Y=1\mid x)=1/2$ là siêu phẳng $w^\top x+b=0$ nếu $w\ne0$.

> [!prf]
> Theo **Dạng Sigmoid của Hậu nghiệm Nhị phân** với $a_y=p(y)f(x;\mu_y,\Sigma)$, cần tính $g(x)=\log(a_1/a_0)$. Hai hệ số chuẩn hóa Gauss bằng nhau nên triệt tiêu:
> $$
> g(x)=\log\frac\psi{1-\psi}-\frac12(x-\mu_1)^\top\Sigma^{-1}(x-\mu_1)+\frac12(x-\mu_0)^\top\Sigma^{-1}(x-\mu_0).
> $$
> Vì $\Sigma^{-1}$ đối xứng, $(x-\mu_y)^\top\Sigma^{-1}(x-\mu_y)=x^\top\Sigma^{-1}x-2\mu_y^\top\Sigma^{-1}x+\mu_y^\top\Sigma^{-1}\mu_y$. Thay vào, số hạng $x^\top\Sigma^{-1}x$ triệt tiêu:
> $$
> g(x)=\log\frac\psi{1-\psi}+(\mu_1-\mu_0)^\top\Sigma^{-1}x+\frac12\big(\mu_0^\top\Sigma^{-1}\mu_0-\mu_1^\top\Sigma^{-1}\mu_1\big)=w^\top x+b,
> $$
> với $(\mu_1-\mu_0)^\top\Sigma^{-1}=w^\top$ do $\Sigma^{-1}$ đối xứng. Hậu nghiệm là $\sigma(w^\top x+b)$. Do $\sigma$ tăng nghiêm ngặt và $\sigma(0)=1/2$, ranh giới ngưỡng $1/2$ là $\{w^\top x+b=0\}$.

> [!rem] (Vai trò của Giả định Hiệp phương sai Chung)
> Nếu thay $\Sigma$ chung bằng $\Sigma_0$ và $\Sigma_1$ khác nhau, hai dạng toàn phương không triệt tiêu và log-tỷ số có thêm số hạng $-\tfrac12x^\top(\Sigma_1^{-1}-\Sigma_0^{-1})x$ cùng hệ số định thức $-\tfrac12\log(|\Sigma_1|/|\Sigma_0|)$; biên quyết định nhìn chung là bậc hai. Tính tuyến tính của GDA xuất phát từ giả định hiệp phương sai chung, không phải từ bản thân định lý Bayes.

## Giả định Độc lập Có Điều kiện và Naive Bayes Bernoulli

Với $n$ đặc trưng rời rạc, số tham số của $p(x\mid y)$ tăng theo hàm mũ. Naive Bayes giả định các đặc trưng độc lập có điều kiện theo lớp để giảm xuống tuyến tính theo $n$. Ta bắt đầu với đặc trưng nhị phân.

> [!def] (Phân rã Naive Bayes)
> Với $X=(X_1,\dots,X_n)$, giả định $X_j$ độc lập có điều kiện khi biết nhãn $Y$ dẫn tới
> $$
> p(x,y)=\pi_y\prod_{j=1}^np_j(x_j\mid y),\quad \pi_y=P(Y=y),\quad\sum_y\pi_y=1.
> $$
> Đây là **giả định cấu trúc của mô hình**, không phải định lý khẳng định mọi dữ liệu có cấu trúc độc lập như vậy.

> [!def] (Naive Bayes Bernoulli)
> Với đặc trưng nhị phân $X_j\in\{0,1\}$, đặt $\rho_{jy}=P(X_j=1\mid Y=y)$, $0\le\rho_{jy}\le1$. Hàm khả năng theo lớp là
> $$
> p(x\mid y)=\prod_{j=1}^n \rho_{jy}^{x_j}(1-\rho_{jy})^{1-x_j}.
> $$
> Một đặc trưng bằng 0 vẫn đóng góp thừa số $(1-\rho_{jy})$; mô hình phân biệt rõ sự **có mặt** và **vắng mặt** của thuộc tính.

> [!thm] (MLE cho Naive Bayes Bernoulli)
> Đặt
> $$
> N_y=\sum_{i=1}^m\mathbb{1}\{y^{(i)}=y\},\qquad
> N_{jy}^{(1)}=\sum_{i=1}^m\mathbb{1}\{y^{(i)}=y\}x_j^{(i)}.
> $$
> Khi $N_y>0$, nghiệm MLE là
> $$
> \hat\pi_y=\frac{N_y}{m},\qquad \hat\rho_{jy}=\frac{N_{jy}^{(1)}}{N_y}.
> $$
> Với $N_y=0$, dữ liệu không xác định tham số điều kiện $\rho_{jy}$ của lớp đó.

> [!prf]
> Từ độc lập các quan sát và phân rã Naive Bayes:
> $$
> \ell=\sum_{i=1}^m\Big[\log\pi_{y^{(i)}}+\sum_{j=1}^n\big(x_j^{(i)}\log\rho_{j,y^{(i)}}+(1-x_j^{(i)})\log(1-\rho_{j,y^{(i)}})\big)\Big].
> $$
> Theo **Hàm Chỉ thị và Bổ đề Gom nhóm** với $f_i(y)=\log\pi_y+\sum_j[x_j^{(i)}\log\rho_{jy}+(1-x_j^{(i)})\log(1-\rho_{jy})]$:
> $$
> \ell=\sum_{y=1}^kN_y\log\pi_y+\sum_{y=1}^k\sum_{j=1}^n\ell_{jy}(\rho_{jy}),\qquad
> \ell_{jy}(\rho)=N_{jy}^{(1)}\log\rho+(N_y-N_{jy}^{(1)})\log(1-\rho),
> $$
> vì $\sum_i\mathbb{1}\{y^{(i)}=y\}(1-x_j^{(i)})=N_y-N_{jy}^{(1)}$. Các nhóm tham số $\pi$ và $\rho_{jy}$ tách rời nhau.
> 
> **Tham số $\pi$.** Áp dụng **Nghiệm Cực đại trên Đơn hình Xác suất** với $c_y=N_y$, $N=\sum_yN_y=m$: $\hat\pi_y=N_y/m$.
> 
> **Tham số $\rho_{jy}$.** Điểm $(1-\rho,\rho)\in\Delta_2$. Áp dụng cùng bổ đề với $c=(N_y-N_{jy}^{(1)},\,N_{jy}^{(1)})$, $N=N_y$:
> $$
> \hat\rho_{jy}=\frac{N_{jy}^{(1)}}{N_y},
> $$
> bao gồm cả các trường hợp biên $N_{jy}^{(1)}\in\{0,N_y\}$. Nếu $N_y=0$ thì $\ell_{jy}\equiv0$ nên không có thông tin xác định $\rho_{jy}$.

## Sự Thưa Dữ liệu và Làm mịn Laplace

Ước lượng tần suất cho xác suất bằng 0 khi một tổ hợp chưa xuất hiện, và một xác suất 0 có thể "phủ quyết" cả lớp. Mục này nêu quy tắc làm mịn và nói rõ nó không phải MLE.

> [!obs] (Hiện tượng Xác suất Bằng Không)
> Ước lượng tần suất có thể cho $\hat p_j(x_j\mid y)=0$ nếu tổ hợp đặc trưng và lớp chưa xuất hiện. Khi đó $p(x\mid y)=0$ nếu trong tích khả năng có ít nhất một thừa số bằng không. Nếu mọi lớp đều cho khả năng bằng không, mẫu số của Bayes bằng không và mô hình không đưa ra hậu nghiệm xác định; nếu chỉ một số lớp bằng không, hậu nghiệm các lớp ấy bằng không nhưng **không nhất thiết** xuất hiện dạng $0/0$.

> [!def] (Làm mịn Cộng Hằng số và Laplace)
> Cho biến rời rạc nhận $r$ giá trị với các đếm $c_1,\dots,c_r$, $N=\sum_jc_j$. Ước lượng cộng hằng số $\alpha>0$ là
> $$
> \widetilde q_j=\frac{c_j+\alpha}{N+r\alpha}.
> $$
> Các $\widetilde q_j$ đều dương và $\sum_j\widetilde q_j=(N+r\alpha)/(N+r\alpha)=1$. Trường hợp $\alpha=1$ là làm mịn Laplace (*add-one smoothing*). Áp dụng cho Bernoulli:
> $$
> \widetilde\rho_{jy}=\frac{N_{jy}^{(1)}+1}{N_y+2};\qquad
> \widetilde\pi_y=\frac{N_y+1}{m+k}.
> $$
> Làm mịn tiền nghiệm lớp là lựa chọn bổ sung, không bắt buộc phải đồng thời thực hiện với làm mịn likelihood.

> [!rem] (Làm mịn Không phải Nghiệm MLE Ban đầu)
> Công thức cộng một không phải nghiệm MLE của hàm hợp lý rời rạc chưa điều chỉnh, vốn bằng $c_j/N$ khi $N>0$ (**Nghiệm Cực đại trên Đơn hình Xác suất**). Nó là một **quy tắc ước lượng được điều chỉnh**. Mục kế tiếp chỉ ra quy tắc này xuất phát từ đâu.

## Diễn giải Bayes của Làm mịn Qua Phân phối Dirichlet

Ta coi vector xác suất $q$ là ngẫu nhiên với một tiên nghiệm. Phân phối Dirichlet là tiên nghiệm tự nhiên trên đơn hình, và kết quả là công thức $(c_j+\alpha)/(N+r\alpha)$ trở thành xác suất dự đoán Bayes.

> [!def] (Hàm Gamma và Phân phối Dirichlet)
> Với $a>0$, định nghĩa hàm Gamma $\Gamma(a)=\int_0^{\infty}t^{a-1}e^{-t}\,dt$; ta dùng $\Gamma(a+1)=a\Gamma(a)$. Với $\alpha=(\alpha_1,\dots,\alpha_r)$, $\alpha_j>0$, đặt $A=\sum_j\alpha_j$ và
> $$
> B(\alpha)=\frac{\prod_{j=1}^r\Gamma(\alpha_j)}{\Gamma(A)}.
> $$
> Trên đơn hình $\Delta_r$, phân phối Dirichlet $\mathrm{Dirichlet}(\alpha)$ có mật độ (đối với $r-1$ tọa độ tự do):
> $$
> p(q;\alpha)=\frac1{B(\alpha)}\prod_{j=1}^rq_j^{\alpha_j-1},\quad q_r=1-\sum_{j=1}^{r-1}q_j.
> $$
> Đẳng thức chuẩn hóa $\int_{\Delta_r}\prod_jq_j^{\alpha_j-1}\,dq=B(\alpha)$ là kiến thức nền, không chứng minh ở đây.

> [!thm] (Tính Liên hợp Dirichlet–Categorical và Hậu nghiệm Dự đoán)
> Giả sử $q\sim\mathrm{Dirichlet}(\alpha_1,\dots,\alpha_r)$ và điều kiện theo $q$, các quan sát Categorical độc lập cho số đếm $c_j\ge0$, $N=\sum_jc_j$. Khi đó
> $$
> q\mid\mathcal D\sim\mathrm{Dirichlet}(\alpha_1+c_1,\dots,\alpha_r+c_r),
> $$
> và xác suất dự đoán một quan sát tiếp theo thuộc giá trị $j$ là
> $$
> P(T_{\mathrm{new}}=j\mid\mathcal D)=\mathbb E[q_j\mid\mathcal D]=\frac{c_j+\alpha_j}{N+A}.
> $$
> Khi $\alpha_j=1$ cho mọi $j$, công thức trùng với làm mịn Laplace cộng một.

> [!prf]
> **Hậu nghiệm.** Likelihood của các quan sát $T_1,\dots,T_N$ là $\prod_{n}q_{T_n}=\prod_jq_j^{c_j}$ (hệ số tổ hợp nếu quan sát vector đếm không phụ thuộc $q$). Theo **Dạng Mật độ của Bayes đối với Tham số Liên tục**:
> $$
> p(q\mid\mathcal D)\propto\prod_jq_j^{c_j}\cdot\prod_jq_j^{\alpha_j-1}=\prod_jq_j^{(\alpha_j+c_j)-1},
> $$
> và theo đẳng thức chuẩn hóa trong **Hàm Gamma và Phân phối Dirichlet** đây là mật độ $\mathrm{Dirichlet}(a)$ với $a=\alpha+c$.
> 
> **Kỳ vọng.** Đặt $S=\sum_ja_j=N+A$ và $e_j$ là vector đơn vị thứ $j$. Áp dụng đẳng thức chuẩn hóa với tham số $a+e_j$ (chỉ số mũ của $q_j$ tăng thêm $1$):
> $$
> \mathbb E[q_j\mid\mathcal D]=\frac1{B(a)}\int_{\Delta_r}q_j\prod_lq_l^{a_l-1}dq=\frac{B(a+e_j)}{B(a)}.
> $$
> Theo $\Gamma(u+1)=u\Gamma(u)$ cho $\Gamma(a_j+1)=a_j\Gamma(a_j)$ và $\Gamma(S+1)=S\Gamma(S)$:
> $$
> \frac{B(a+e_j)}{B(a)}=\frac{\Gamma(a_j+1)}{\Gamma(a_j)}\cdot\frac{\Gamma(S)}{\Gamma(S+1)}=\frac{a_j}{S}=\frac{c_j+\alpha_j}{N+A}.
> $$
> **Dự đoán.** Theo quy tắc xác suất toàn phần, $P(T_{\mathrm{new}}=j\mid\mathcal D)=\int P(T_{\mathrm{new}}=j\mid q)\,p(q\mid\mathcal D)\,dq=\mathbb E[q_j\mid\mathcal D]$. Với $\alpha_j=1$, $A=r$, ta có $(c_j+1)/(N+r)$.

> [!rem] (Không Đồng nhất Posterior Mean, Posterior Mode và MLE)
> Làm mịn Laplace là **trung bình hậu nghiệm** dưới Dirichlet đồng đều, không phải MLE. Mode hậu nghiệm cực đại $\sum_j(c_j+\alpha_j-1)\log q_j$ trên $\Delta_r$; khi mọi $c_j+\alpha_j\ge1$, theo **Nghiệm Cực đại trên Đơn hình Xác suất** với hệ số $c_j+\alpha_j-1$ và tổng $N+A-r$:
> $$
> q_j^{\mathrm{mode}}=\frac{c_j+\alpha_j-1}{N+A-r}.
> $$
> Với $\alpha_j=1$, mode trả về $c_j/N$ (chính MLE), **không phải** công thức cộng một. Vì vậy MAP cho *tham số* không được dùng thay cho posterior mean.

## Naive Bayes Đa thức: Không gian Quan sát và Quá trình Sinh

Mô hình Bernoulli chỉ ghi nhận thuộc tính có hay không. Khi dữ liệu là chuỗi ký hiệu (từ trong văn bản) và số lần lặp lại có ý nghĩa, ta mô hình hóa theo vector đếm trên một từ vựng cố định.

> [!def] (Không gian Từ vựng và Vector Tần suất)
> Cho tập ký hiệu hữu hạn $\mathcal V=\{1,\dots,v\}$, $v\ge2$. Quan sát thứ $i$ có độ dài $L_i\in\mathbb N_0$, chuỗi ký hiệu $T^{(i)}=(T_1^{(i)},\dots,T_{L_i}^{(i)})$ và vector đếm $c^{(i)}=(c_1^{(i)},\dots,c_v^{(i)})$ xác định bởi
> $$
> c_t^{(i)}=\sum_{j=1}^{L_i}\mathbb{1}\{T_j^{(i)}=t\},\qquad \sum_{t=1}^vc_t^{(i)}=L_i.
> $$
> Với mỗi lớp $y$, đặt $\vartheta_{ty}=P(T_j=t\mid Y=y,L)$, $\vartheta_{\cdot y}\in\Delta_v$. Giả định các vị trí $T_j$ độc lập và có cùng phân phối Categorical khi đã biết $Y$ và $L$, với tham số không phụ thuộc vị trí $j$ và độ dài $L$.

> [!rem] (Điều kiện Đối với Độ dài Quan sát)
> Ta mô hình hóa $p(c\mid y,L)$ với $L$ đã quan sát. Để dùng tiền nghiệm $\pi_y=P(Y=y)$ cần giả định thêm $Y\perp L$; tổng quát hơn phải dùng $P(Y=y\mid L)$ hoặc mô hình hóa $p(L\mid y)$. Các công thức MAP dưới đây dùng $Y\perp L$ như một giả định mô hình hóa tường minh, không phải hệ quả của độc lập token.

> [!thm] (Khả năng của Chuỗi và Phân phối Đa thức của Vector Đếm)
> Dưới giả định độc lập theo vị trí, với chuỗi $t=(t_1,\dots,t_L)$ có vector đếm $c$:
> $$
> p(T=t\mid y,L)=\prod_{j=1}^L\vartheta_{t_jy}=\prod_{s=1}^v\vartheta_{sy}^{c_s}.
> $$
> Khi chỉ quan sát vector đếm, ta có
> $$
> p(C=c\mid y,L)=\frac{L!}{\prod_{s=1}^vc_s!}\prod_{s=1}^v\vartheta_{sy}^{c_s}.
> $$

> [!prf]
> Theo độc lập có điều kiện của các vị trí, $p(T=t\mid y,L)=\prod_j\vartheta_{t_jy}$. Đúng $c_s$ vị trí mang giá trị $s$, nên $\prod_j\vartheta_{t_jy}=\prod_s\vartheta_{sy}^{c_s}$. Theo **Bernoulli, Categorical và Multinomial** (3) với $\vartheta:=\vartheta_{\cdot y}$, $C=c$ là hợp rời nhau của $L!/\prod_sc_s!$ chuỗi, mỗi chuỗi có xác suất $\prod_s\vartheta_{sy}^{c_s}$:
> $$
> p(C=c\mid y,L)=\frac{L!}{\prod_sc_s!}\prod_s\vartheta_{sy}^{c_s}.
> $$
> Khi $L=0$, $0!=1$ và tích rỗng bằng 1 nên hai biểu thức đều hợp lệ.

> [!prp] (Hệ số Đa thức Không Ảnh hưởng đến MAP theo Lớp)
> Nếu $L$ đã quan sát, $Y\perp L$ và vector đếm $c$ hợp lệ, quy tắc MAP dùng $\pi_y\,p(c\mid y,L)$ tương đương với
> $$
> \hat y\in\arg\max_y\pi_y\prod_{t=1}^v\vartheta_{ty}^{c_t}.
> $$

> [!prf]
> Với $M(c,L)=L!/\prod_tc_t!>0$, theo **Định lý Bayes**:
> $$
> P(Y=y\mid C=c,L)=\frac{\pi_y\,M(c,L)\prod_t\vartheta_{ty}^{c_t}}{\sum_{a=1}^k\pi_a\,M(c,L)\prod_t\vartheta_{ta}^{c_t}}=\frac{\pi_y\prod_t\vartheta_{ty}^{c_t}}{\sum_{a=1}^k\pi_a\prod_t\vartheta_{ta}^{c_t}}.
> $$
> $M(c,L)$ không phụ thuộc lớp nên triệt tiêu ở tử và mẫu, tập cực đại theo $y$ không đổi.

## Naive Bayes Đa thức: Hàm Hợp lý và MLE

Với dữ liệu có nhãn, ta tính log-likelihood theo số đếm toàn tập dữ liệu và dùng **Nghiệm Cực đại trên Đơn hình Xác suất**, giống như ở Bernoulli.

> [!prp] (Biểu diễn Log-Likelihood Bằng Hàm Chỉ thị)
> Cho dữ liệu có nhãn $\{(c^{(i)},L_i,y^{(i)})\}_{i=1}^m$ độc lập. Khi coi các $L_i$ cố định, log-likelihood của $\pi,\vartheta$ là
> $$
> \ell(\pi,\vartheta)=\sum_{y=1}^kN_y\log\pi_y+\sum_{y=1}^k\sum_{t=1}^vN_{ty}\log\vartheta_{ty}+C,
> $$
> trong đó
> $$
> N_y=\sum_i\mathbb{1}\{y^{(i)}=y\},\qquad
> N_{ty}=\sum_i\mathbb{1}\{y^{(i)}=y\}c_t^{(i)},\qquad
> C=\sum_i\log\frac{L_i!}{\prod_tc_t^{(i)}!}.
> $$

> [!prf]
> Theo **Khả năng của Chuỗi và Phân phối Đa thức của Vector Đếm**:
> $$
> \ell=\sum_{i=1}^m\Big[\log\pi_{y^{(i)}}+\log\frac{L_i!}{\prod_tc_t^{(i)}!}+\sum_{t=1}^vc_t^{(i)}\log\vartheta_{t,y^{(i)}}\Big].
> $$
> Áp dụng **Hàm Chỉ thị và Bổ đề Gom nhóm** với $f_i(y)=\log\pi_y+\sum_tc_t^{(i)}\log\vartheta_{ty}$ (phần $\log\frac{L_i!}{\prod_tc_t^{(i)}!}$ không phụ thuộc $y$ nên cộng thành $C$):
> $$
> \sum_if_i(y^{(i)})=\sum_y\Big(\sum_i\mathbb{1}\{y^{(i)}=y\}\Big)\log\pi_y+\sum_y\sum_t\Big(\sum_i\mathbb{1}\{y^{(i)}=y\}c_t^{(i)}\Big)\log\vartheta_{ty},
> $$
> tức $\sum_yN_y\log\pi_y+\sum_{y,t}N_{ty}\log\vartheta_{ty}$.

> [!thm] (Ước lượng Hợp lý Cực đại của Multinomial Naive Bayes)
> Đặt $N_{\cdot y}=\sum_{t=1}^vN_{ty}=\sum_i\mathbb{1}\{y^{(i)}=y\}L_i$. Nếu $N_y>0$ và $N_{\cdot y}>0$, nghiệm MLE là
> $$
> \hat\pi_y=\frac{N_y}{m},\qquad \hat\vartheta_{ty}=\frac{N_{ty}}{N_{\cdot y}}.
> $$
> Nếu $N_y=0$, phân phối từ của lớp đó không được dữ liệu nhận dạng; nếu $N_y>0$ nhưng $N_{\cdot y}=0$, mọi văn bản của lớp có độ dài 0 và các $\vartheta_{ty}$ cũng không được nhận dạng.

> [!prf]
> Theo **Biểu diễn Log-Likelihood Bằng Hàm Chỉ thị**, bài toán tách thành
> $$
> \max_{\pi\in\Delta_k}\sum_yN_y\log\pi_y,\qquad
> \max_{\vartheta_{\cdot y}\in\Delta_v}\sum_tN_{ty}\log\vartheta_{ty}\quad\text{với từng }y.
> $$
> Áp dụng **Nghiệm Cực đại trên Đơn hình Xác suất** với $c_y=N_y$, $N=\sum_yN_y=m$:
> $$
> \hat\pi_y=\frac{N_y}{m}.
> $$
> Với mỗi $y$, áp dụng cùng bổ đề với $c_t=N_{ty}$, $N=\sum_tN_{ty}=N_{\cdot y}>0$:
> $$
> \hat\vartheta_{ty}=\frac{N_{ty}}{N_{\cdot y}}.
> $$
> Các $N_{ty}=0$ cho nghiệm biên $\hat\vartheta_{ty}=0$. Nếu $N_{\cdot y}=0$, hàm mục tiêu của nhóm $y$ bằng $0$ với mọi $\vartheta_{\cdot y}\in\Delta_v$ nên không có nghiệm duy nhất.

## Naive Bayes Đa thức: Làm mịn và Quy tắc Quyết định

Làm mịn giữ cho mọi tham số dương, khi đó hậu nghiệm có thể tính trong không gian log và có dạng Softmax.

> [!def] (Làm mịn Đa thức và Tiền nghiệm Lớp)
> Với $\alpha>0$, $\beta>0$, định nghĩa tham số làm mịn
> $$
> \widetilde\vartheta_{ty}=\frac{N_{ty}+\alpha}{N_{\cdot y}+v\alpha},\qquad
> \widetilde\pi_y=\frac{N_y+\beta}{m+k\beta}.
> $$
> Làm mịn Laplace sử dụng $\alpha=1$, $\beta=1$ nếu làm mịn cả hai nhóm. Mọi $\widetilde\vartheta_{ty},\widetilde\pi_y$ đều dương, và $\sum_t\widetilde\vartheta_{ty}=\frac{N_{\cdot y}+v\alpha}{N_{\cdot y}+v\alpha}=1$, $\sum_y\widetilde\pi_y=\frac{m+k\beta}{m+k\beta}=1$.

> [!thm] (Phân loại MAP của Multinomial Naive Bayes trong Không gian Logarit)
> Giả sử mọi tham số làm mịn dương và $Y\perp L$. Với vector đếm $c$ có độ dài $L$, đặt hàm điểm
> $$
> s_y(c)=\log\widetilde\pi_y+\sum_{t=1}^vc_t\log\widetilde\vartheta_{ty}.
> $$
> Khi đó
> $$
> \hat y\in\arg\max_{y=1,\dots,k}s_y(c),\qquad
> P(Y=y\mid C=c,L)=\frac{\exp(s_y(c))}{\sum_{a=1}^k\exp(s_a(c))}.
> $$

> [!prf]
> Theo **Hệ số Đa thức Không Ảnh hưởng đến MAP theo Lớp**, hậu nghiệm bằng $\widetilde\pi_y\prod_t\widetilde\vartheta_{ty}^{c_t}\big/\sum_a\widetilde\pi_a\prod_t\widetilde\vartheta_{ta}^{c_t}$. Vì tham số dương, ta viết
> $$
> \widetilde\pi_y\prod_t\widetilde\vartheta_{ty}^{c_t}=\exp\Big(\log\widetilde\pi_y+\sum_tc_t\log\widetilde\vartheta_{ty}\Big)=e^{s_y(c)}.
> $$
> Thay vào ta được công thức hậu nghiệm đã nêu. Vì $\exp$ tăng nghiêm ngặt nên $\arg\max_ye^{s_y}=\arg\max_ys_y$.

> [!prp] (Ranh giới Quyết định Tuyến tính trong Không gian Đếm)
> Với hai lớp $a,b$ và các tham số dương, hiệu điểm là hàm affine theo $c$:
> $$
> s_a(c)-s_b(c)=\log\frac{\widetilde\pi_a}{\widetilde\pi_b}+\sum_{t=1}^vc_t\log\frac{\widetilde\vartheta_{ta}}{\widetilde\vartheta_{tb}}.
> $$
> Tập hòa điểm $s_a(c)=s_b(c)$ nằm trên siêu phẳng trong $\mathbb R^v$ (khi mở rộng miền đếm thành không gian thực; không phải mọi điểm trên siêu phẳng là văn bản hợp lệ).

> [!prf]
> Trừ hai biểu thức $s_a(c)$ và $s_b(c)$ và dùng $\log u-\log w=\log(u/w)$ cho từng số hạng, ta được biểu thức trên. Hệ số của $c_t$ và số hạng tự do không phụ thuộc $c$, nên hiệu là affine. Đẳng thức bằng 0 là siêu phẳng nếu vector hệ số khác 0, và là toàn không gian hoặc tập rỗng trong các trường hợp suy biến.

> [!rem] (Sự Khác biệt của Khả năng Bernoulli và Đa thức)
> Với cùng tập ký hiệu, Bernoulli Naive Bayes dùng $b_t=\mathbb{1}\{c_t>0\}$ và $p(b\mid y)=\prod_t\rho_{ty}^{b_t}(1-\rho_{ty})^{1-b_t}$, còn Multinomial dùng $c_t\in\mathbb N_0$ và $p(c\mid y,L)=\frac{L!}{\prod_tc_t!}\prod_t\vartheta_{ty}^{c_t}$. Trong Bernoulli, đổi $c_t=1$ thành $c_t=2$ không đổi $b_t$ nên khả năng không đổi; ký hiệu vắng mặt đóng góp $(1-\rho_{ty})$. Trong Multinomial, tăng $c_t$ thêm một nhân khả năng với một thừa số $\vartheta_{ty}$ nữa, còn ký hiệu vắng mặt đóng góp $\vartheta_{ty}^0=1$. Hai likelihood mô hình hóa những biến ngẫu nhiên khác nhau, nên không thay thế được cho nhau. Ký hiệu ngoài từ vựng cần một quy tắc xác định trước (ví dụ ánh xạ vào một ký hiệu dự phòng thuộc $\mathcal V$); khi $L=0$, mọi số đếm bằng 0 và quy tắc MAP chỉ còn so sánh tiền nghiệm lớp.

## Gaussian Naive Bayes: Không gian Liên tục và Hiệp phương sai Đường chéo

Khi các đặc trưng nhận giá trị thực liên tục $x\in\mathbb R^d$, mô hình GDA đòi hỏi ước lượng ma trận hiệp phương sai đầy đủ $\Sigma$ ($d(d+1)/2$ tham số). Gaussian Naive Bayes áp đặt giả định độc lập có điều kiện lên các chiều đặc trưng liên tục, quy ma trận hiệp phương sai về dạng đường chéo.

> [!def] (Mô hình Gaussian Naive Bayes)
> Cho vector đặc trưng liên tục $X=[X_1,\dots,X_d]^\top\in\mathbb R^d$ và nhãn rời rạc $Y\in\{1,\dots,k\}$. Mô hình Gaussian Naive Bayes giả định:
> 
> 1. Tiền nghiệm lớp: $P(Y=y)=\pi_y$ với $\pi\in\Delta_k$.
> 2. Các đặc trưng độc lập có điều kiện khi biết nhãn và tuân theo phân phối Gauss một chiều:
> $$
> X_j\mid(Y=y)\sim\mathcal N(\mu_{jy},\sigma_{jy}^2),\quad j\in\{1,\dots,d\},\ y\in\{1,\dots,k\}.
> $$
> Mật độ điều kiện toàn phần phân rã thành tích:
> $$
> f(x\mid y)=\prod_{j=1}^d \frac{1}{\sqrt{2\pi\sigma_{jy}^2}}\exp\!\left[-\frac{(x_j-\mu_{jy})^2}{2\sigma_{jy}^2}\right].
> $$
> Biểu diễn qua ma trận: $X\mid(Y=y)\sim\mathcal N(\mu_y,\Sigma_y)$ với $\Sigma_y=\operatorname{diag}(\sigma_{1y}^2,\dots,\sigma_{dy}^2)$.

> [!thm] (Ước lượng Hợp lý Cực đại MLE cho Gaussian Naive Bayes)
> Với tập dữ liệu $\mathcal D=\{(x^{(i)},y^{(i)})\}_{i=1}^m$, đặt $N_y=\sum_{i=1}^m\mathbb{1}\{y^{(i)}=y\}$. Khi $N_y>0$, nghiệm MLE duy nhất là:
> $$
> \hat\pi_y=\frac{N_y}{m},\qquad
> \hat\mu_{jy}=\frac{1}{N_y}\sum_{i:y^{(i)}=y}x_j^{(i)},\qquad
> \hat\sigma_{jy}^2=\frac{1}{N_y}\sum_{i:y^{(i)}=y}(x_j^{(i)}-\hat\mu_{jy})^2.
> $$

> [!prf]
> Log-likelihood toàn phần trên dữ liệu có nhãn:
> $$
> \ell=\sum_{i=1}^m\Big[\log\pi_{y^{(i)}}+\sum_{j=1}^d\log f_j(x_j^{(i)}\mid y^{(i)};\mu_{j,y^{(i)}},\sigma_{j,y^{(i)}}^2)\Big].
> $$
> Áp dụng **Hàm Chỉ thị và Bổ đề Gom nhóm**:
> $$
> \ell=\sum_{y=1}^kN_y\log\pi_y-\frac12\sum_{y=1}^k\sum_{j=1}^d\sum_{i:y^{(i)}=y}\left[\log(2\pi)+\log\sigma_{jy}^2+\frac{(x_j^{(i)}-\mu_{jy})^2}{\sigma_{jy}^2}\right].
> $$
> Nghiệm $\hat\pi_y=N_y/m$ suy ra từ **Nghiệm Cực đại trên Đơn hình Xác suất**.
> 
> Với từng cặp $(j,y)$, phần phụ thuộc $\mu_{jy},\sigma_{jy}^2$ tách biệt hoàn toàn. Đạo hàm theo $\mu_{jy}$:
> $$
> \frac{\partial\ell}{\partial\mu_{jy}}=\frac{1}{\sigma_{jy}^2}\sum_{i:y^{(i)}=y}(x_j^{(i)}-\mu_{jy})=0\ \implies\ \hat\mu_{jy}=\frac{1}{N_y}\sum_{i:y^{(i)}=y}x_j^{(i)}.
> $$
> Đặt $v_{jy}=\sigma_{jy}^2>0$, đạo hàm theo $v_{jy}$:
> $$
> \frac{\partial\ell}{\partial v_{jy}}=-\frac{N_y}{2v_{jy}}+\frac{1}{2v_{jy}^2}\sum_{i:y^{(i)}=y}(x_j^{(i)}-\hat\mu_{jy})^2=0\ \implies\ \hat\sigma_{jy}^2=\frac{1}{N_y}\sum_{i:y^{(i)}=y}(x_j^{(i)}-\hat\mu_{jy})^2.
> $$
> Hàm mục tiêu lõm theo từng tham số nên nghiệm dừng là cực đại toàn cục duy nhất khi phương sai mẫu dương.

> [!obs] (Hiện tượng Phương sai Triệt tiêu và Kỹ thuật Làm mịn Phương sai)
> Nếu trong lớp $y$, đặc trưng $j$ nhận giá trị gần như hằng số (ví dụ: các pixel biên của ảnh MNIST luôn mang giá trị 0), thì phương sai mẫu $\hat\sigma_{jy}^2\to0$. Khi đó $\log\hat\sigma_{jy}^2\to-\infty$ và mẫu số chia cho 0, làm suy biến hàm mật độ xác suất.
> 
> Tương tự vai trò của làm mịn Laplace trong không gian đếm, kỹ thuật **làm mịn phương sai** (*variance smoothing*) cộng thêm một hằng số nhỏ $\epsilon>0$ vào phương sai mẫu:
> $$
> \widetilde\sigma_{jy}^2=\hat\sigma_{jy}^2+\epsilon.
> $$
> Thông thường $\epsilon$ được chọn theo tỷ lệ của phương sai lớn nhất: $\epsilon=10^{-9}\max_{j}\hat\sigma_j^2$.

> [!thm] (Phân loại MAP của Gaussian Naive Bayes trong Không gian Logarit)
> Với tham số phương sai dương $\widetilde\sigma_{jy}^2>0$, điểm log-hậu nghiệm cho mẫu kiểm thử $x\in\mathbb R^d$ là:
> $$
> s_y(x)=\log\hat\pi_y-\frac12\sum_{j=1}^d\log(2\pi\widetilde\sigma_{jy}^2)-\frac12\sum_{j=1}^d\frac{(x_j-\hat\mu_{jy})^2}{\widetilde\sigma_{jy}^2}.
> $$
> Quy tắc quyết định MAP là $\hat y=\arg\max_{y\in\{1,\dots,k\}}s_y(x)$.

> [!prf]
> Áp dụng định lý Bayes và bỏ qua mẫu số $f(x)$:
> $$
> P(Y=y\mid X=x)\propto\hat\pi_y\prod_{j=1}^d\frac{1}{\sqrt{2\pi\widetilde\sigma_{jy}^2}}\exp\!\left[-\frac{(x_j-\hat\mu_{jy})^2}{2\widetilde\sigma_{jy}^2}\right].
> $$
> Lấy logarit tự nhiên của tử số thu được chính xác biểu thức $s_y(x)$. Do hàm $\log$ tăng nghiêm ngặt, việc tìm nhãn cực đại hóa hậu nghiệm tương đương cực đại hóa $s_y(x)$.

> [!prp] (Gaussian Naive Bayes như Trường hợp Riêng của GDA)
> Khi các phương sai được giả định bằng nhau giữa các lớp ($\widetilde\sigma_{jy}^2=\widetilde\sigma_j^2$ với mọi $y$), ma trận hiệp phương sai chung là $\Sigma=\operatorname{diag}(\widetilde\sigma_1^2,\dots,\widetilde\sigma_d^2)$. Khi đó Gaussian Naive Bayes là một trường hợp riêng của GDA với hiệp phương sai đường chéo, và ranh giới quyết định giữa hai lớp bất kỳ là một siêu phẳng affine (tuyến tính). Nếu phương sai phụ thuộc lớp $y$, ranh giới quyết định có dạng bậc hai.

> [!prf]
> Khi $\widetilde\sigma_{jy}^2=\widetilde\sigma_j^2$, số hạng bậc hai $x_j^2/\widetilde\sigma_j^2$ trong khai triển $(x_j-\hat\mu_{jy})^2/\widetilde\sigma_j^2$ triệt tiêu khi xét hiệu điểm $s_a(x)-s_b(x)$:
> $$
> s_a(x)-s_b(x)=\log\frac{\hat\pi_a}{\hat\pi_b}+\sum_{j=1}^d\frac{\hat\mu_{ja}-\hat\mu_{jb}}{\widetilde\sigma_j^2}x_j+\frac12\sum_{j=1}^d\frac{\hat\mu_{jb}^2-\hat\mu_{ja}^2}{\widetilde\sigma_j^2}=w^\top x+b,
> $$
> với $w_j=(\hat\mu_{ja}-\hat\mu_{jb})/\widetilde\sigma_j^2$. Biểu thức là affine theo $x$, chứng minh tính tuyến tính.

# III. Các Mô hình Phân loại Phân biệt

Mô hình phân biệt bỏ qua việc mô hình hóa $p(x)$ và học thẳng $p(y\mid x)$. Phần này xây dựng Logistic Regression (hai lớp) và Softmax Regression (nhiều lớp), xuất phát từ MLE có điều kiện, rồi tính gradient, Hessian và tính lồi để biết điểm dừng là cực tiểu toàn cục.

## Nguyên lý Học Phân phối Có Điều kiện

> [!def] (Mô hình Phân loại Phân biệt)
> Mô hình phân biệt học trực tiếp quy tắc ánh xạ từ $X$ sang nhãn hoặc điểm quyết định. Trong lớp mô hình xác suất có điều kiện, nó xác định $p(y\mid x;\theta)$ mà không cần xác định $p(x;\theta)$. MLE có điều kiện tối đa hóa
> $$
> \ell_{\mathrm{cond}}(\theta)=\sum_{i=1}^m\log p(y^{(i)}\mid x^{(i)};\theta).
> $$
> Các mô hình phân biệt khác có thể tối ưu một hàm mất mát trực tiếp thay vì log-likelihood. Do đó không được đồng nhất khái niệm *phân biệt* với sự tồn tại của đầu ra xác suất.

## Logistic Regression Nhị phân và Hàm Sigmoid

Ta giả định log-odds của hậu nghiệm là hàm affine của đặc trưng. Sigmoid là hàm biến log-odds thành xác suất.

> [!def] (Logistic Regression Nhị phân)
> Với $Y\in\{0,1\}$, $x\in\mathbb R^d$, $w\in\mathbb R^d$ và $b\in\mathbb R$, đặt $z=w^\top x+b$ và
> $$
> P(Y=1\mid X=x;w,b)=\sigma(z)=\frac1{1+e^{-z}},\quad
> P(Y=0\mid X=x;w,b)=1-\sigma(z).
> $$
> Mô hình giả định **log-odds hậu nghiệm** là một hàm affine của đặc trưng. Đây là giả định trực tiếp trên $p(y\mid x)$, khác với giả định phân phối Gauss của GDA.

> [!prp] (Log-Odds Tuyến tính và Tính Chất của Sigmoid)
> Với $q(x)=\sigma(w^\top x+b)$, ta có
> $$
> \log\frac{q(x)}{1-q(x)}=w^\top x+b,\qquad \sigma'(z)=\sigma(z)(1-\sigma(z))>0.
> $$
> Với ngưỡng hậu nghiệm $1/2$, quyết định lớp 1 tương đương với $w^\top x+b\ge0$ (các điểm bằng nhau được gán theo quy ước hòa).

> [!prf]
> Từ $\sigma(z)=e^z/(1+e^z)$ ta có $1-\sigma(z)=1/(1+e^z)$, nên
> $$
> \frac{\sigma(z)}{1-\sigma(z)}=e^z\ \Rightarrow\ \log\frac{\sigma(z)}{1-\sigma(z)}=z.
> $$
> Đạo hàm bằng quy tắc thương:
> $$
> \sigma'(z)=\frac{e^z(1+e^z)-e^z\cdot e^z}{(1+e^z)^2}=\frac{e^z}{(1+e^z)^2}=\sigma(z)(1-\sigma(z)).
> $$
> Vì $0<\sigma(z)<1$, đạo hàm dương; với $\sigma(0)=1/2$ và $\sigma$ tăng nghiêm ngặt, $\sigma(z)\ge1/2\Leftrightarrow z\ge0$.

## Conditional MLE và Hàm Mất mát Cross-Entropy Nhị phân

Cực đại hóa log-likelihood có điều kiện của logistic cho ra hàm mất mát quen thuộc. Tên "cross-entropy" xuất phát từ liên hệ MLE–KL đã nêu ở phần I.

> [!thm] (Từ Conditional MLE đến Binary Cross-Entropy)
> Giả sử các nhãn $y^{(i)}\in\{0,1\}$ độc lập có điều kiện theo các đặc trưng đã quan sát, và $q_i=\sigma(w^\top x^{(i)}+b)$. Tối đa hóa hợp lý có điều kiện tương đương tối thiểu hóa hàm mất mát trung bình Binary Cross-Entropy:
> $$
> J(w,b)=-\frac1m\sum_{i=1}^m\left[y^{(i)}\log q_i+(1-y^{(i)})\log(1-q_i)\right].
> $$
> Ngoài ra, với $z_i=w^\top x^{(i)}+b$:
> $$
> J(w,b)=\frac1m\sum_{i=1}^m\left[\log(1+e^{z_i})-y^{(i)}z_i\right].
> $$

> [!prf]
> Theo Bernoulli, $P(Y=y^{(i)}\mid x^{(i)})=q_i^{y^{(i)}}(1-q_i)^{1-y^{(i)}}$. Do độc lập có điều kiện:
> $$
> \ell_{\mathrm{cond}}=\sum_i\log\big[q_i^{y^{(i)}}(1-q_i)^{1-y^{(i)}}\big]=\sum_i\big[y^{(i)}\log q_i+(1-y^{(i)})\log(1-q_i)\big]=-mJ,
> $$
> nên $\arg\max\ell_{\mathrm{cond}}=\arg\min J$. Với dạng thứ hai, từ $\sigma(z)=e^z/(1+e^z)$ và $1-\sigma(z)=1/(1+e^z)$:
> $$
> \log\sigma(z)=z-\log(1+e^z),\qquad \log(1-\sigma(z))=-\log(1+e^z).
> $$
> Do đó, với $y\in\{0,1\}$:
> $$
> -y\log\sigma(z)-(1-y)\log(1-\sigma(z))=-yz+y\log(1+e^z)+(1-y)\log(1+e^z)=\log(1+e^z)-yz.
> $$

> [!obs] (Nhãn thực nghiệm và Hàm Mất mát dưới góc nhìn Xác suất)
> Thông thường, ta coi nhãn $y^{(i)}$ là một con số đơn thuần. Tuy nhiên, dưới góc nhìn xác suất, nhãn thực nghiệm có thể được biểu diễn dưới dạng một **phân phối tất định** $\hat{p}_i$. Ví dụ, nếu $y^{(i)}=1$, phân phối này gán xác suất $100\%$ cho lớp 1 và $0\%$ cho các lớp còn lại (tương ứng với hàm chỉ thị $\mathbb{1}\{y^{(i)}=z\}$).
> 
> Nhìn nhận bài toán theo cách này, ta có hai phân phối: $\hat{p}_i$ (phân phối thực nghiệm của nhãn) và $P_i$ (phân phối dự đoán của mô hình). Mục tiêu huấn luyện là kéo $P_i$ lại gần $\hat{p}_i$. 
> 
> Theo định nghĩa, khoảng cách giữa hai phân phối được đo bằng độ lệch KL: $\text{KL}(\hat{p}_i \| P_i) = H(\hat{p}_i, P_i) - H(\hat{p}_i, \hat{p}_i)$. Vì $\hat{p}_i$ là phân phối tất định (chỉ tập trung tại một điểm), Entropy của chính nó là $H(\hat{p}_i, \hat{p}_i) = 0$. Do đó, việc tối thiểu hóa khoảng cách KL thực chất là tối thiểu hóa Cross-Entropy $H(\hat{p}_i, P_i)$.

> [!prp] (Liên hệ Cross-Entropy và hàm Mất mát)
> Trong bài toán phân loại nhị phân, gọi $\hat{p}_i = (1 - y^{(i)}, y^{(i)})$ là phân phối thực nghiệm của nhãn thứ $i$ và $P_i = (1 - q_i, q_i)$ là phân phối dự đoán của mô hình. Khi đó, số hạng thứ $i$ của hàm mất mát $J$ chính là Cross-Entropy $H(\hat{p}_i, P_i)$. 
> 
> Theo tính chất của Phân kỳ KL, việc cực tiểu hóa $J$ tương đương với việc cực tiểu hóa độ lệch KL trung bình giữa nhãn thật và dự đoán của mô hình.

> [!prf]
> **1. Chứng minh số hạng thứ $i$ của $J$ là Cross-Entropy:**
> Nhắc lại hàm mất mát Binary Cross-Entropy cho mẫu thứ $i$:
> $$ J_i = - \left[ y^{(i)} \log q_i + (1 - y^{(i)}) \log (1 - q_i) \right] $$
> Ta có phân phối thực nghiệm $\hat{p}_i$ và phân phối dự đoán $P_i$ được định nghĩa như sau:
> $$ \hat{p}_i = (\hat{p}_{i,0}, \hat{p}_{i,1}) = (1 - y^{(i)}, y^{(i)}) $$
> $$ P_i = (P_{i,0}, P_{i,1}) = (1 - q_i, q_i) $$
> Theo định nghĩa Cross-Entropy giữa hai phân phối rời rạc $H(\hat{p}_i, P_i) = -\sum_{z \in \{0,1\}} \hat{p}_{i,z} \log P_{i,z}$, ta khai triển:
> $$ H(\hat{p}_i, P_i) = - \left[ \hat{p}_{i,0} \log P_{i,0} + \hat{p}_{i,1} \log P_{i,1} \right] $$
> Thay các giá trị tương ứng vào:
> $$ H(\hat{p}_i, P_i) = - \left[ (1 - y^{(i)}) \log (1 - q_i) + y^{(i)} \log q_i \right] $$
> Biểu thức này hoàn toàn trùng khớp với $J_i$. Vậy $J_i = H(\hat{p}_i, P_i)$.
> 
> **2. Chứng minh cực tiểu hóa $J$ là cực tiểu hóa độ lệch KL:**
> Theo chứng minh ở Đồng nhất thức KL–Cross-Entropy, ta có:
> $$ \text{KL}(\hat{p}_i \| P_i) = H(\hat{p}_i, P_i) - H(\hat{p}_i, \hat{p}_i) $$
> Do $\hat{p}_i$ là phân phối tất định (một thành phần bằng 1, các thành phần khác bằng 0), Entropy của nó $H(\hat{p}_i, \hat{p}_i) = 0$ (vì không có sự bất ngờ nào khi kết quả đã được biết chắc chắn). 
> Do đó, đẳng thức thu gọn thành:
> $$ \text{KL}(\hat{p}_i \| P_i) = H(\hat{p}_i, P_i) = J_i $$
> 
> Tổng quát cho toàn bộ $m$ mẫu dữ liệu, hàm mất mát trung bình là:
> $$ J = \frac{1}{m} \sum_{i=1}^m J_i = \frac{1}{m} \sum_{i=1}^m \text{KL}(\hat{p}_i \| P_i) $$
> 
> Vì $H(\hat{p}_i, \hat{p}_i) = 0$ là hằng số không phụ thuộc vào tham số mô hình $(w, b)$, việc cực tiểu hóa Cross-Entropy $J$ hoàn toàn tương đương với việc cực tiểu hóa độ lệch KL trung bình giữa nhãn thật $\hat{p}_i$ và dự đoán $P_i$. Chứng minh hoàn tất.

> [!lem] (Đạo hàm của Mất mát Logistic Theo Điểm)
> Đặt $\varphi(z,y)=\log(1+e^z)-yz$, $y\in\{0,1\}$. Khi đó
> $$
> \frac{\partial\varphi}{\partial z}=\sigma(z)-y,\qquad
> \frac{\partial^2\varphi}{\partial z^2}=\sigma(z)(1-\sigma(z))>0.
> $$

> [!prf]
> $\partial_z\log(1+e^z)=e^z/(1+e^z)=\sigma(z)$ và $\partial_z(-yz)=-y$, nên $\partial_z\varphi=\sigma(z)-y$. Đạo hàm tiếp và dùng $\sigma'(z)=\sigma(z)(1-\sigma(z))$ (**Log-Odds Tuyến tính và Tính Chất của Sigmoid**) cho đạo hàm cấp hai, dương với mọi $z$ hữu hạn.

## Gradient, Hessian và Tính Lồi của Logistic Regression

Ta cần gradient để viết điều kiện dừng và Hessian để chứng minh $J$ lồi, từ đó điểm dừng là cực tiểu toàn cục.

> [!thm] (Gradient và Hessian của Binary Cross-Entropy)
> Đặt vector đặc trưng mở rộng $\widetilde x^{(i)}=(1,(x^{(i)})^\top)^\top\in\mathbb R^{d+1}$ và tham số $\beta=(b,w^\top)^\top$. Cho ma trận thiết kế $\widetilde X\in\mathbb R^{m\times(d+1)}$ có hàng thứ $i$ bằng $(\widetilde x^{(i)})^\top$, vector $q_i=\sigma(\beta^\top\widetilde x^{(i)})$, và $D=\operatorname{diag}(q_i(1-q_i))$. Khi đó
> $$
> \nabla_\beta J=\frac1m\widetilde X^\top(q-y),\qquad
> \nabla_\beta^2J=\frac1m\widetilde X^\top D\widetilde X\succeq0.
> $$
> Vì vậy $J$ lồi theo $\beta$. Nếu $\widetilde X$ có hạng cột đầy đủ thì $J$ lồi nghiêm ngặt.

> [!prf]
> Viết $J=\frac1m\sum_i\varphi(z_i,y_i)$ với $z_i=\beta^\top\widetilde x^{(i)}$, $\nabla_\beta z_i=\widetilde x^{(i)}$. Theo **Đạo hàm của Mất mát Logistic Theo Điểm** và quy tắc dây chuyền:
> $$
> \nabla_\beta J=\frac1m\sum_i\frac{\partial\varphi}{\partial z_i}\nabla_\beta z_i=\frac1m\sum_i(q_i-y_i)\widetilde x^{(i)}=\frac1m\widetilde X^\top(q-y).
> $$
> Đạo hàm tiếp: $\nabla_\beta q_i=\sigma'(z_i)\widetilde x^{(i)}=q_i(1-q_i)\widetilde x^{(i)}$, nên
> $$
> \nabla_\beta^2J=\frac1m\sum_i\nabla_\beta\big[(q_i-y_i)\widetilde x^{(i)}\big]=\frac1m\sum_iq_i(1-q_i)\widetilde x^{(i)}(\widetilde x^{(i)})^\top=\frac1m\widetilde X^\top D\widetilde X.
> $$
> Với mọi $u\in\mathbb R^{d+1}$:
> $$
> u^\top\nabla^2J\,u=\frac1m\sum_iq_i(1-q_i)\big(u^\top\widetilde x^{(i)}\big)^2\ge0.
> $$
> Theo **Tiêu chuẩn Gradient và Hessian của Tính Lồi**, $J$ lồi. Nếu $\widetilde X$ có hạng cột đầy đủ và $u\ne0$ thì $\widetilde Xu\ne0$, nên có $i$ với $(u^\top\widetilde x^{(i)})^2>0$; vì $q_i(1-q_i)>0$ khi tham số hữu hạn, dạng toàn phương dương và Hessian xác định dương, cho tính lồi nghiêm ngặt.

> [!rem] (Điều kiện Dừng của Conditional MLE)
> Vì $J$ lồi, một nghiệm hữu hạn $\hat\beta$ là cực tiểu toàn cục khi và chỉ khi $\nabla J(\hat\beta)=0$ (chiều "nếu" suy từ điều kiện cấp một: $J(\beta)\ge J(\hat\beta)+\nabla J(\hat\beta)^\top(\beta-\hat\beta)=J(\hat\beta)$). Do $\widetilde x_0^{(i)}=1$, tọa độ đầu và các tọa độ còn lại của $\widetilde X^\top(q-y)=0$ cho
> $$
> \sum_{i=1}^m(q_i-y_i)=0,\qquad \sum_{i=1}^m(q_i-y_i)x^{(i)}=0.
> $$

> [!prp] (Không Tồn tại Nghiệm Hữu hạn Khi Phân tách Tuyến tính Nghiêm ngặt)
> Giả sử tồn tại $\beta_0$ sao cho $(2y^{(i)}-1)\beta_0^\top\widetilde x^{(i)}>0$ đối với mọi $i$. Khi dữ liệu gồm hữu hạn mẫu, infimum của Binary Cross-Entropy không điều chuẩn bằng 0 nhưng **không đạt được** tại bất kỳ $\beta$ hữu hạn nào.

> [!prf]
> Với $t>0$, đặt $\beta=t\beta_0$ và $z_i=t\beta_0^\top\widetilde x^{(i)}$. Nếu $y_i=1$ thì $z_i\to+\infty$ và $\varphi(z_i,1)=\log(1+e^{z_i})-z_i=\log(1+e^{-z_i})\to0$. Nếu $y_i=0$ thì $z_i\to-\infty$ và $\varphi(z_i,0)=\log(1+e^{z_i})\to0$. Tổng hữu hạn nên $J(t\beta_0)\to0$ khi $t\to\infty$. Mặt khác, với mọi $z$ hữu hạn, $\varphi(z,y)=\log(1+e^{\pm z})>0$, nên $J(\beta)>0$ cho mọi $\beta$ hữu hạn. Vậy infimum bằng 0 không được đạt: tính lồi không đảm bảo MLE tồn tại.

## Điều chuẩn L2 của Logistic Regression

Hiện tượng trên được xử lý bằng cách phạt độ lớn của tham số.

> [!def] (Điều chuẩn L2)
> Với $\lambda>0$, một lựa chọn điều chuẩn là
> $$
> J_\lambda(\beta)=J(\beta)+\frac\lambda2\|w\|_2^2,
> $$
> trong đó thành phần chặn $b$ không bị điều chuẩn. Nếu muốn bảo đảm tính cưỡng bức trên **toàn** bộ vector tham số, dùng $J_\lambda^{\mathrm{full}}(\beta)=J(\beta)+\frac\lambda2\|\beta\|_2^2$. Phát biểu về tính tồn tại phải nêu rõ phiên bản điều chuẩn nào được dùng.

> [!thm] (Gradient, Hessian và Nghiệm của Điều chuẩn L2 Toàn phần)
> Với $J_\lambda^{\mathrm{full}}$ và $\lambda>0$:
> $$
> \nabla J_\lambda^{\mathrm{full}}=\nabla J+\lambda\beta,\qquad
> \nabla^2J_\lambda^{\mathrm{full}}=\nabla^2J+\lambda I\succ0.
> $$
> Hàm $J_\lambda^{\mathrm{full}}$ có nghiệm cực tiểu hữu hạn duy nhất trên $\mathbb R^{d+1}$.

> [!prf]
> $\nabla(\frac\lambda2\beta^\top\beta)=\lambda\beta$ và Hessian của nó là $\lambda I$, cho hai công thức đầu. Theo **Gradient và Hessian của Binary Cross-Entropy**, $\nabla^2J\succeq0$, nên với $u\ne0$:
> $$
> u^\top(\nabla^2J+\lambda I)u\ \ge\ \lambda\|u\|^2>0.
> $$
> Theo **Tiêu chuẩn Gradient và Hessian của Tính Lồi**, $J_\lambda^{\mathrm{full}}$ lồi nghiêm ngặt. **Tồn tại:** vì $J\ge0$, $J_\lambda^{\mathrm{full}}(\beta)\ge\frac\lambda2\|\beta\|^2$, nên tập mức $\{J_\lambda^{\mathrm{full}}\le J_\lambda^{\mathrm{full}}(0)\}$ đóng (do liên tục) và bị chặn, tức compact; hàm liên tục đạt giá trị nhỏ nhất trên tập compact đó, và đó cũng là cực tiểu toàn không gian vì ngoài tập mức giá trị lớn hơn $J_\lambda^{\mathrm{full}}(0)$. **Duy nhất:** nếu $\beta_1\ne\beta_2$ cùng cực tiểu thì, theo tính lồi nghiêm ngặt, $J_\lambda^{\mathrm{full}}(\frac{\beta_1+\beta_2}2)<J_\lambda^{\mathrm{full}}(\beta_1)$, mâu thuẫn.

## Softmax Regression cho Bài toán Nhiều Lớp

Với $k$ lớp, mỗi lớp có một điểm affine; Softmax chuẩn hóa các điểm này thành phân phối trên $\Delta_k$.

> [!def] (Mô hình Softmax Đa lớp)
> Với $Y\in\{1,\dots,k\}$ và $x\in\mathbb R^d$, gán cho mỗi lớp một điểm affine $s_y(x)=w_y^\top x+b_y$. Hậu nghiệm được mô hình hóa bởi
> $$
> p_y(x;W,b)=P(Y=y\mid X=x;W,b)=\frac{e^{s_y(x)}}{\sum_{a=1}^ke^{s_a(x)}}.
> $$
> Các xác suất dương và tổng bằng 1. Để thuận tiện tính toán, dùng $\widetilde x=(1,x^\top)^\top$ và $\beta_y=(b_y,w_y^\top)^\top$, khi đó $s_y(x)=\beta_y^\top\widetilde x$.

> [!prp] (Tính Bất biến và Vấn đề Không Nhận dạng Tham số)
> Nếu cộng cùng một vector $u\in\mathbb R^{d+1}$ vào mọi $\beta_y$, toàn bộ phân phối Softmax không thay đổi. Vì vậy bộ tham số không được nhận dạng duy nhất nếu không đặt điều kiện bổ sung. Có thể chọn lớp tham chiếu $k$ và quy ước $\beta_k=0$ mà không làm mất khả năng biểu diễn các phân phối do Softmax tạo ra.

> [!prf]
> Sau phép biến đổi $\beta_y'=\beta_y+u$, ta có $s_y'=s_y+u^\top\widetilde x$, nên
> $$
> \frac{e^{s_y'}}{\sum_ae^{s_a'}}=\frac{e^{u^\top\widetilde x}e^{s_y}}{e^{u^\top\widetilde x}\sum_ae^{s_a}}=\frac{e^{s_y}}{\sum_ae^{s_a}}.
> $$
> Chọn $u=-\beta_k$ đưa lớp $k$ về tham số $0$ mà giữ nguyên mọi hậu nghiệm.

> [!prp] (Tỷ số Hậu nghiệm giữa Hai Lớp)
> Với hai lớp $a,b$, ta có
> $$
> \log\frac{p_a(x)}{p_b(x)}=(w_a-w_b)^\top x+(b_a-b_b).
> $$
> Tập điểm mà hai lớp có cùng hậu nghiệm là một siêu phẳng affine (hoặc trường hợp suy biến).

> [!prf]
> Mẫu số chung $\sum_le^{s_l}$ triệt tiêu trong $p_a/p_b$, nên $p_a/p_b=e^{s_a-s_b}$. Lấy log và khai triển $s_a-s_b=(w_a-w_b)^\top x+(b_a-b_b)$. Đẳng thức $p_a=p_b$ tương đương $s_a-s_b=0$ do $\exp$ đơn ánh.

## Conditional MLE và Multinomial Cross-Entropy

Cực đại hóa log-likelihood có điều kiện cho Softmax dẫn tới cross-entropy đa lớp. Gradient của nó có dạng "dự đoán trừ nhãn" giống logistic.

> [!thm] (Hàm Mất mát Softmax Từ Hợp lý Có Điều kiện)
> Giả sử nhãn quan sát độc lập có điều kiện theo $x^{(i)}$, đặt $p_{iy}=p_y(x^{(i)})$ và $z_{iy}=\mathbb{1}\{y^{(i)}=y\}$. Khi đó âm log-likelihood trung bình là
> $$
> J(B)=-\frac1m\sum_{i=1}^m\sum_{y=1}^kz_{iy}\log p_{iy}
> =\frac1m\sum_{i=1}^m\left[\log\sum_{y=1}^ke^{\beta_y^\top\widetilde x^{(i)}}-\beta_{y^{(i)}}^\top\widetilde x^{(i)}\right].
> $$
> Ở đây $B=(\beta_1,\dots,\beta_k)$, và cực tiểu $J$ tương đương cực đại conditional likelihood.

> [!prf]
> Vì $\sum_yz_{iy}=1$ với đúng một $z_{iy}=1$, $p_{i,y^{(i)}}=\prod_yp_{iy}^{z_{iy}}$. Lấy log và cộng theo $i$:
> $$
> \ell_{\mathrm{cond}}=\sum_i\log p_{i,y^{(i)}}=\sum_i\sum_yz_{iy}\log p_{iy}=-mJ.
> $$
> Theo định nghĩa Softmax, $\log p_{iy}=\beta_y^\top\widetilde x^{(i)}-\log\sum_ae^{\beta_a^\top\widetilde x^{(i)}}$. Nhân $z_{iy}$ và cộng theo $y$:
> $$
> \sum_yz_{iy}\log p_{iy}=\sum_yz_{iy}\beta_y^\top\widetilde x^{(i)}-\log\sum_ae^{\beta_a^\top\widetilde x^{(i)}}\sum_yz_{iy}=\beta_{y^{(i)}}^\top\widetilde x^{(i)}-\log\sum_ae^{\beta_a^\top\widetilde x^{(i)}}.
> $$
> Đổi dấu và chia $m$ cho dạng log-sum-exp.

> [!thm] (Gradient của Softmax Cross-Entropy)
> Với $J(B)$ như trên, đạo hàm theo vector tham số lớp $a$ là
> $$
> \nabla_{\beta_a}J(B)=\frac1m\sum_{i=1}^m(p_{ia}-z_{ia})\widetilde x^{(i)}.
> $$
> Tương đương $\partial J/\partial w_a=(1/m)\sum_i(p_{ia}-z_{ia})x^{(i)}$ và $\partial J/\partial b_a=(1/m)\sum_i(p_{ia}-z_{ia})$.

> [!prf]
> Đặt $s_{iy}=\beta_y^\top\widetilde x^{(i)}$ và $J_i=A(s_i)-\sum_yz_{iy}s_{iy}$ với $A$ là log-sum-exp. Theo **Đạo hàm và Tính Lồi của Log-Sum-Exp**, $\partial A/\partial s_{ia}=p_{ia}$, nên
> $$
> \frac{\partial J_i}{\partial s_{ia}}=p_{ia}-z_{ia}.
> $$
> Vì $\nabla_{\beta_a}s_{ib}=\mathbb{1}\{a=b\}\widetilde x^{(i)}$, quy tắc dây chuyền cho
> $$
> \nabla_{\beta_a}J_i=\sum_b\frac{\partial J_i}{\partial s_{ib}}\nabla_{\beta_a}s_{ib}=(p_{ia}-z_{ia})\widetilde x^{(i)}.
> $$
> Cộng theo $i$ và chia $m$ cho công thức. Tọa độ đầu của $\widetilde x^{(i)}$ bằng 1 cho $\partial J/\partial b_a$, các tọa độ còn lại cho $\partial J/\partial w_a$.

> [!thm] (Hessian và Tính Lồi của Softmax Cross-Entropy)
> Các khối Hessian theo hai lớp $a,b$ là
> $$
> \frac{\partial^2 J}{\partial\beta_a\partial\beta_b^\top}
> =\frac1m\sum_{i=1}^mp_{ia}(\mathbb{1}\{a=b\}-p_{ib})\widetilde x^{(i)}(\widetilde x^{(i)})^\top.
> $$
> Toàn bộ Hessian nửa xác định dương; vì vậy $J(B)$ lồi theo các tham số Softmax.

> [!prf]
> Đạo hàm $\nabla_{\beta_a}J=\frac1m\sum_i(p_{ia}-z_{ia})\widetilde x^{(i)}$ theo $\beta_b^\top$. Chỉ $p_{ia}$ phụ thuộc $\beta_b$, qua $s_{ic}$ với $\nabla_{\beta_b}s_{ic}=\mathbb{1}\{b=c\}\widetilde x^{(i)}$ và $\partial p_{ia}/\partial s_{ib}=p_{ia}(\mathbb{1}\{a=b\}-p_{ib})$ (**Đạo hàm và Tính Lồi của Log-Sum-Exp**):
> $$
> \frac{\partial p_{ia}}{\partial\beta_b^\top}=p_{ia}(\mathbb{1}\{a=b\}-p_{ib})(\widetilde x^{(i)})^\top,
> $$
> nhân với $\widetilde x^{(i)}$ ở bên trái cho công thức khối. Với hướng $U=(u_1,\dots,u_k)$, $u_a\in\mathbb R^{d+1}$, đặt $r_{ia}=u_a^\top\widetilde x^{(i)}$ và $\bar r_i=\sum_ap_{ia}r_{ia}$:
> $$
> \begin{aligned}
> U^\top\nabla^2J\,U&=\sum_{a,b}u_a^\top\frac{\partial^2J}{\partial\beta_a\partial\beta_b^\top}u_b=\frac1m\sum_i\sum_{a,b}p_{ia}(\mathbb{1}\{a=b\}-p_{ib})r_{ia}r_{ib}\\
> &=\frac1m\sum_i\Big[\sum_ap_{ia}r_{ia}^2-\bar r_i^{\,2}\Big]=\frac1m\sum_i\sum_ap_{ia}(r_{ia}-\bar r_i)^2\ \ge0,
> \end{aligned}
> $$
> với bước cuối giống chứng minh trong **Đạo hàm và Tính Lồi của Log-Sum-Exp**. Theo **Tiêu chuẩn Gradient và Hessian của Tính Lồi**, $J$ lồi. Nếu mọi $u_a=u$ thì $r_{ia}=r_i$ không phụ thuộc $a$, $\bar r_i=r_i$ và dạng toàn phương bằng 0: đây chính là hướng bất biến của **Tính Bất biến và Vấn đề Không Nhận dạng Tham số**, nên Hessian không xác định dương trên không gian tham số đầy đủ.

> [!prp] (Softmax Hai Lớp Quy về Logistic Regression)
> Với $k=2$, đặt $w=w_1-w_2$ và $b=b_1-b_2$. Khi đó
> $$
> P(Y=1\mid x)=\sigma(w^\top x+b).
> $$
> Do đó mô hình Logistic Regression nhị phân là trường hợp hai lớp của Softmax Regression theo các tham số hiệu.

> [!prf]
> Từ định nghĩa, $p_1=e^{s_1}/(e^{s_1}+e^{s_2})=1/(1+e^{-(s_1-s_2)})$, mà $s_1-s_2=(w_1-w_2)^\top x+(b_1-b_2)=w^\top x+b$. Vậy $p_1=\sigma(w^\top x+b)$ và $p_2=1-p_1$ do chuẩn hóa.

> [!rem] (Điều chuẩn cho Softmax)
> Thêm $\tfrac\lambda2\sum_y\|\beta_y\|^2$ với $\lambda>0$ vào $J(B)$ làm Hessian tăng thêm $\lambda I$ nên mục tiêu lồi nghiêm ngặt; lập luận coercive–compact như ở **Gradient, Hessian và Nghiệm của Điều chuẩn L2 Toàn phần** cho nghiệm cực tiểu duy nhất. Điều chuẩn cũng loại bỏ hướng bất biến của mục tiêu chưa điều chuẩn, vì hướng $U=(u,\dots,u)$ làm tăng phạt $\frac\lambda2\sum_y\|\beta_y+tu\|^2$ khi $t$ đủ lớn.

# IV. Mối liên hệ Toán học giữa Mô hình Sinh và Phân biệt

## GDA và Logistic Regression: Cùng Dạng Hậu nghiệm, Khác Bài toán Học

> [!prp] (GDA Là Một Cách Sinh ra Hậu nghiệm Logistic)
> Dưới giả định GDA hai lớp với hiệp phương sai chung, tồn tại $w,b$ cho $P(Y=1\mid x)=\sigma(w^\top x+b)$. Tuy nhiên điều này **không** suy ra ước lượng $(\hat w,\hat b)$ từ GDA trùng với nghiệm conditional MLE của Logistic Regression trên cùng dữ liệu.

> [!prf]
> Dạng hậu nghiệm đã có theo **Tính Tuyến tính của Log-Tỷ số Hậu nghiệm GDA**, trùng dạng **Logistic Regression Nhị phân**. Để so sánh cách học, viết hai mục tiêu:
> $$
> \ell_{\mathrm{GDA}}=\sum_i\log p(y^{(i)};\psi)+\sum_i\log f(x^{(i)}\mid y^{(i)};\mu_{y^{(i)}},\Sigma),\qquad
> \ell_{\mathrm{LR}}(w,b)=\sum_i\log P(Y=y^{(i)}\mid x^{(i)};w,b).
> $$
> Theo Bayes, tại tham số sinh cố định, $\log p(x^{(i)},y^{(i)})=\log p(y^{(i)}\mid x^{(i)})+\log p(x^{(i)})$ với $p(x)=\sum_yp(y)f(x\mid y)$ phụ thuộc tham số sinh. Cộng theo $i$:
> $$
> \ell_{\mathrm{GDA}}=\underbrace{\sum_i\log p(y^{(i)}\mid x^{(i)})}_{\ell_{\mathrm{cond}}\text{ theo }(w,b)\text{ suy ra từ tham số sinh}}+\sum_i\log p(x^{(i)}).
> $$
> Số hạng cuối phụ thuộc tham số sinh nên tối đa hóa $\ell_{\mathrm{GDA}}$ theo $(\psi,\mu_0,\mu_1,\Sigma)$ nói chung không cực đại phần đầu. Sự giống nhau của họ hàm hậu nghiệm vì thế không đồng nhất hai bài toán ước lượng.

## Naive Bayes và Softmax Regression

> [!thm] (Hậu nghiệm Naive Bayes Có Dạng Softmax Affine)
> 1. Với **Multinomial Naive Bayes** ($Y\perp L$, tham số dương): hậu nghiệm theo vector đếm $c$ là Softmax của hàm affine $s_y(c)=w_y^\top c+b_y$ với $w_{ty}=\log\widetilde\vartheta_{ty}$ và $b_y=\log\widetilde\pi_y$.
> 2. Với **Gaussian Naive Bayes** có phương sai chung giữa các lớp ($\sigma_{jy}^2=\sigma_j^2$): hậu nghiệm theo vector thực $x$ là Softmax của hàm affine $s_y(x)=w_y^\top x+b_y$ với $w_{jy}=\hat\mu_{jy}/\sigma_j^2$ và $b_y=\log\hat\pi_y-\frac12\sum_j\hat\mu_{jy}^2/\sigma_j^2$.

> [!prf]
> Đối với Multinomial Naive Bayes, theo **Phân loại MAP của Multinomial Naive Bayes trong Không gian Logarit**, hậu nghiệm bằng $e^{s_y(c)}/\sum_ae^{s_a(c)}$ với $s_y(c)=\log\widetilde\pi_y+\sum_tc_t\log\widetilde\vartheta_{ty}=b_y+w_y^\top c$.
> 
> Đối với Gaussian Naive Bayes với $\sigma_{jy}^2=\sigma_j^2$, điểm log-hậu nghiệm theo **Gaussian Naive Bayes như Trường hợp Riêng của GDA** là:
> $$
> s_y(x)=\log\hat\pi_y-\frac12\sum_{j=1}^d\log(2\pi\sigma_j^2)-\frac12\sum_{j=1}^d\frac{x_j^2-2x_j\hat\mu_{jy}+\hat\mu_{jy}^2}{\sigma_j^2}.
> $$
> Bỏ qua số hạng $-\frac12\sum_j[\log(2\pi\sigma_j^2)+x_j^2/\sigma_j^2]$ vì chung cho mọi lớp $y$, biểu thức còn lại đúng bằng $\sum_j(\hat\mu_{jy}/\sigma_j^2)x_j + [\log\hat\pi_y-\frac12\sum_j\hat\mu_{jy}^2/\sigma_j^2] = w_y^\top x+b_y$. Đưa vào hàm mũ Softmax ta được điều cần chứng minh.

> [!rem] (Giới hạn của Sự Tương ứng Tham số)
> Mặc dù cả GDA, Gaussian Naive Bayes và Multinomial Naive Bayes đều có thể sinh ra hậu nghiệm dạng Softmax affine, các trọng số $(w,b)$ suy ra từ mô hình sinh chịu các ràng buộc phân phối chặt chẽ (thuộc đơn hình hoặc liên hệ mật thiết với phương sai). Softmax Regression tự do không chịu các ràng buộc này.

> [!prp] (Sự Khác biệt giữa Joint MLE và Conditional MLE)
> Multinomial Naive Bayes học tham số qua log xác suất đồng thời có điều kiện trên độ dài:
> $$
> \ell_{\mathrm{joint}}=\sum_i\log\pi_{y^{(i)}}+\sum_i\log p(c^{(i)}\mid y^{(i)},L_i).
> $$
> Softmax Regression học trực tiếp $\ell_{\mathrm{cond}}=\sum_i\log p(y^{(i)}\mid c^{(i)};B)$. Hai bài toán không tương đương về đại lượng tối ưu.

> [!prf]
> Theo Bayes, tại các điểm có xác suất dương, $\log p(y^{(i)},c^{(i)}\mid L_i)=\log p(y^{(i)}\mid c^{(i)},L_i)+\log p(c^{(i)}\mid L_i)$. Cộng theo $i$:
> $$
> \ell_{\mathrm{joint}}=\ell_{\mathrm{cond}}+\sum_i\log p(c^{(i)}\mid L_i),\qquad p(c\mid L)=\sum_y\pi_y\,p(c\mid y,L).
> $$
> Số hạng cuối phụ thuộc $\pi,\vartheta$ nên **không phải hằng số** khi tối ưu tham số sinh, còn mô hình phân biệt không cần số hạng này. Do đó không thể bỏ nó để khẳng định hai ước lượng như nhau.

## Cấu trúc Quyết định và Các Giới hạn Suy luận

> [!obs] (Tuyến tính không Đồng nghĩa với Giả định Phân phối Giống nhau)
> Các mô hình có thể cùng tạo ra ranh giới quyết định tuyến tính (hoặc affine), nhưng tiền đề phân phối và mục tiêu tối ưu hoàn toàn khác nhau.

$$
\begin{array}{|l|l|l|l|l|}
\hline
\text{Tiêu chí} & \text{GDA} & \text{Gaussian NB} & \text{Multinomial NB} & \text{Logistic/Softmax} \\
\hline
\text{Đặc trưng } X & \text{Liên tục } \mathbb R^d & \text{Liên tục } \mathbb R^d & \text{Vector đếm } \mathbb N_0^v & \text{Bất kỳ } \mathbb R^d \\
\hline
\text{Mô hình hóa} & p(y), f(x\mid y) & p(y), \prod_j f_j(x_j\mid y) & p(y), p(c\mid y,L) & p(y\mid x) \\
\hline
\text{Giả định chính} & \text{Gauss, } \Sigma \text{ đầy đủ} & \text{Gauss, } \Sigma \text{ đường chéo} & \text{Token i.i.d.} & \text{Điểm affine} \\
\hline
\text{Mục tiêu học} & \text{Joint MLE} & \text{Joint MLE} & \text{Joint MLE} & \text{Conditional MLE} \\
\hline
\text{Ranh giới lớp} & \text{Tuyến tính (} \Sigma \text{ chung)} & \text{Tuyến tính (} \sigma^2 \text{ chung)} & \text{Tuyến tính (không gian đếm)} & \text{Tuyến tính} \\
\hline
\text{Xử lý suy biến} & \text{Nghịch đảo giả/co} & \text{Làm mịn } \sigma^2+\epsilon & \text{Làm mịn Laplace} & \text{Điều chuẩn } L_2 \\
\hline
\end{array}
$$

# V. Mô hình Biến Ẩn và Thuật toán Kỳ vọng Cực đại

Khi nhãn lớp bị ẩn (không quan sát được), hàm hợp lý biên xuất hiện tổng nằm bên trong logarit, làm mất tính phân rã giải tích trực tiếp. Thuật toán EM sử dụng chặn dưới biến phân (ELBO) để giải quyết bế tắc này.

## Hàm Hợp lý Biên Khi Thiếu Nhãn hoặc Biến Thành phần

> [!obs] (Khó khăn của Logarit trên Tổng Xác suất)
> Với mẫu đã gán nhãn $z^{(i)}$, log-likelihood đồng thời phân rã nhờ nhãn quan sát và hàm chỉ thị:
> $$
> \ell_{\mathrm{full}}(\theta)=\sum_{i=1}^m\log p(x^{(i)},z^{(i)};\theta).
> $$
> Nếu $Z$ là biến ẩn nhận giá trị trong $\mathcal Z$ hữu hạn, xác suất của một quan sát phải cộng trên mọi giá trị $z$:
> $$
> p(x;\theta)=\sum_{z\in\mathcal Z}p(x,z;\theta),\qquad
> \ell(\theta)=\sum_{i=1}^m\log\sum_{z\in\mathcal Z}p(x^{(i)},z;\theta).
> $$
> Đây là **logarit của tổng**, không được thay bằng tổng logarit; các hạng tử theo $z$ nằm bên trong log nên không tách theo tham số được như bổ đề gom nhóm.

## Chặn Dưới Biến phân ELBO

Với mỗi $i$, ta chọn tự do một phân phối $Q_i$ trên biến ẩn $z$ của mẫu đó. $Q_i$ không phải đại lượng của mô hình, mà là công cụ để dựng chặn dưới.

> [!def] (Hàm Chặn Dưới Biến phân)
> Cho mỗi quan sát $x^{(i)}$ một phân phối thử $Q_i$ trên $\mathcal Z$, với $Q_i(z)>0$ chỉ khi $p(x^{(i)},z;\theta)>0$. Đặt
> $$
> \mathcal F(Q,\theta)=\sum_{i=1}^m\sum_{z}Q_i(z)\log\frac{p(x^{(i)},z;\theta)}{Q_i(z)}.
> $$
> Đây là chặn dưới biến phân (*Evidence Lower Bound*, ELBO) của log-likelihood biên. Số hạng $Q_i(z)=0$ được coi bằng $0$.

> [!prp] (Dẫn xuất ELBO Trực tiếp Bằng Jensen)
> Với mọi $Q$ như trên, $\ell(\theta)\ge\mathcal F(Q,\theta)$.

> [!prf]
> Xét một quan sát. Loại bỏ các $z$ có $Q_i(z)=0$ chỉ làm giảm tổng (các hạng tử dương), rồi nhân và chia mỗi hạng tử với $Q_i(z)$:
> $$
> \log\sum_zp(x^{(i)},z;\theta)\ \ge\ \log\sum_{z:Q_i(z)>0}Q_i(z)\frac{p(x^{(i)},z;\theta)}{Q_i(z)}.
> $$
> Các $Q_i(z)$ không âm, tổng bằng 1, và các tỷ số $p/Q_i$ dương. Theo **Tính Lõm Nghiêm ngặt của Logarit** với $a_z=Q_i(z)$, $b_z=p(x^{(i)},z;\theta)/Q_i(z)$:
> $$
> \log\sum_{z:Q_i(z)>0}Q_i(z)\frac{p(x^{(i)},z;\theta)}{Q_i(z)}\ \ge\ \sum_zQ_i(z)\log\frac{p(x^{(i)},z;\theta)}{Q_i(z)}.
> $$
> Ghép hai bất đẳng thức và cộng theo $i$.

> [!thm] (Đồng nhất thức ELBO–KL và Điều kiện Siết chặt)
> Giả sử $p(x^{(i)};\theta)>0$ và hậu nghiệm $P_i(z)=p(z\mid x^{(i)};\theta)$ được xác định. Khi $Q_i$ thỏa điều kiện hỗ trợ ở định nghĩa ELBO:
> $$
> \ell(\theta)=\mathcal F(Q,\theta)+\sum_{i=1}^m\mathrm{KL}\!\left(Q_i\|P_i\right).
> $$
> Do đó $\mathcal F(Q,\theta)\le\ell(\theta)$; đẳng thức xảy ra khi và chỉ khi $Q_i(z)=p(z\mid x^{(i)};\theta)$ với mọi $i,z$.

> [!prf]
> Theo định nghĩa mật độ có điều kiện, $\log P_i(z)=\log p(x^{(i)},z;\theta)-\log p(x^{(i)};\theta)$. Thay vào KL, dùng $\sum_zQ_i(z)=1$:
> $$
> \begin{aligned}
> \mathrm{KL}(Q_i\|P_i)&=\sum_zQ_i(z)\big[\log Q_i(z)-\log p(x^{(i)},z;\theta)+\log p(x^{(i)};\theta)\big]\\
> &=\log p(x^{(i)};\theta)-\sum_zQ_i(z)\log\frac{p(x^{(i)},z;\theta)}{Q_i(z)}.
> \end{aligned}
> $$
> Chuyển vế và cộng theo $i$ cho đồng nhất thức. Theo **Bất đẳng thức Gibbs**, mỗi $\mathrm{KL}(Q_i\|P_i)\ge0$, nên $\ell\ge\mathcal F$, và đẳng thức khi và chỉ khi mọi $\mathrm{KL}(Q_i\|P_i)=0$, tức $Q_i=P_i$.

> [!rem] (Phân rã của ELBO)
> Khai triển $\log\frac pQ=\log p-\log Q$:
> $$
> \mathcal F(Q,\theta)=\sum_i\sum_zQ_i(z)\log p(x^{(i)},z;\theta)\;-\;\sum_i\sum_zQ_i(z)\log Q_i(z).
> $$
> Số hạng đầu là **kỳ vọng của log-likelihood đầy đủ** theo $Q_i$; số hạng sau không chứa $\theta$. Vì vậy khi $Q$ cố định, cực đại hóa $\mathcal F$ theo $\theta$ chỉ cần cực đại số hạng đầu.

## Thuật toán EM và Tính Đơn điệu

EM luân phiên: chọn $Q$ làm chặn dưới sát nhất tại $\theta$ hiện tại, rồi cực đại chặn dưới theo $\theta$.

> [!def] (Thuật toán Expectation–Maximization)
> Với giá trị khởi tạo $\theta^{[0]}$, thuật toán EM thực hiện luân phiên:
> 
> 1. **Bước E (Expectation):** chọn $Q_i^{[s]}(z)=p(z\mid x^{(i)};\theta^{[s]})$. Đây là phân phối siết chặt chặn dưới tại tham số hiện tại.
> 2. **Bước M (Maximization):** chọn $\theta^{[s+1]}\in\arg\max_\theta\mathcal F(Q^{[s]},\theta)$ nếu cực đại tồn tại. Theo **Phân rã của ELBO**, việc này tương đương cực đại kỳ vọng của log-likelihood đầy đủ
> $$
> \sum_{i=1}^m\sum_zQ_i^{[s]}(z)\log p(x^{(i)},z;\theta).
> $$

> [!thm] (Tính Không Giảm của Log-Likelihood trong EM)
> Giả sử bước E được tính đúng hậu nghiệm, ELBO hữu hạn và bước M tìm được tham số với $\mathcal F(Q^{[s]},\theta^{[s+1]})\ge\mathcal F(Q^{[s]},\theta^{[s]})$. Khi đó
> $$
> \ell(\theta^{[s+1]})\ge\ell(\theta^{[s]}).
> $$
> Tính không giảm của giá trị mục tiêu **không** bảo đảm thuật toán tìm được cực đại toàn cục hoặc dãy tham số luôn hội tụ về một điểm hữu hạn.

> [!prf]
> Ở bước E, $Q_i^{[s]}=P_i(\cdot;\theta^{[s]})$ nên mọi KL bằng 0 và theo **Đồng nhất thức ELBO–KL và Điều kiện Siết chặt**: $\ell(\theta^{[s]})=\mathcal F(Q^{[s]},\theta^{[s]})$. Tại $\theta^{[s+1]}$ cũng theo đồng nhất thức đó (KL $\ge0$): $\ell(\theta^{[s+1]})\ge\mathcal F(Q^{[s]},\theta^{[s+1]})$. Ghép với giả thiết bước M:
> $$
> \ell(\theta^{[s+1]})\ \ge\ \mathcal F(Q^{[s]},\theta^{[s+1]})\ \ge\ \mathcal F(Q^{[s]},\theta^{[s]})\ =\ \ell(\theta^{[s]}).
> $$
> Chuỗi chỉ so sánh **giá trị** log-likelihood qua các vòng lặp, nên không đủ để suy ra hội tụ tham số hay tối ưu toàn cục.

## Ứng dụng EM cho Mô hình Hỗn hợp Gauss

Hỗn hợp Gauss là mô hình sinh kiểu GDA nhưng không có nhãn thành phần.

> [!def] (Mô hình Hỗn hợp Gauss (GMM))
> Cho dữ liệu $x^{(1)},\dots,x^{(m)}\in\mathbb R^d$ không có nhãn thành phần. Biến ẩn $Z^{(i)}\in\{1,\dots,k\}$ có $P(Z=j)=\phi_j$, $\phi\in\Delta_k$. Phân phối điều kiện là $X\mid(Z=j)\sim\mathcal N(\mu_j,\Sigma_j)$, với $\Sigma_j\succ0$. Mật độ biên:
> $$
> f(x;\theta)=\sum_{j=1}^k\phi_j f(x;\mu_j,\Sigma_j).
> $$
> Các $\Sigma_j$ ở GMM tổng quát không buộc phải bằng nhau.

> [!prp] (Bước E của GMM và Trách nhiệm Mềm)
> Tại tham số hiện thời, đặt $\omega_j^{(i)}=P(Z^{(i)}=j\mid X^{(i)}=x^{(i)};\theta)$. Khi đó
> $$
> \omega_j^{(i)}=\frac{\phi_j|\Sigma_j|^{-1/2}\exp[-\frac12(x^{(i)}-\mu_j)^\top\Sigma_j^{-1}(x^{(i)}-\mu_j)]}{\sum_{a=1}^k\phi_a|\Sigma_a|^{-1/2}\exp[-\frac12(x^{(i)}-\mu_a)^\top\Sigma_a^{-1}(x^{(i)}-\mu_a)]}.
> $$

> [!prf]
> Theo **Định lý Bayes** cho biến thành phần rời rạc và quan sát liên tục:
> $$
> \omega_j^{(i)}=\frac{\phi_jf(x^{(i)};\mu_j,\Sigma_j)}{\sum_a\phi_af(x^{(i)};\mu_a,\Sigma_a)}.
> $$
> Thay $f=(2\pi)^{-d/2}|\Sigma|^{-1/2}\exp[\cdots]$ vào tử và mẫu; hệ số $(2\pi)^{-d/2}$ chung triệt tiêu, cho công thức trên. Với $\phi_j>0$ và $\Sigma_j\succ0$, mọi $\omega_j^{(i)}>0$ và $\sum_j\omega_j^{(i)}=1$.

> [!obs] (Từ Đếm cứng sang Đếm mềm)
> Nếu nhãn $z^{(i)}$ được quan sát, GMM trở thành GDA nhiều lớp với hiệp phương sai riêng, và MLE dùng số đếm cứng:
> $$
> \hat\phi_j=\frac{\sum_i\mathbb{1}\{z^{(i)}=j\}}{m},\qquad
> \hat\mu_j=\frac{\sum_i\mathbb{1}\{z^{(i)}=j\}x^{(i)}}{\sum_i\mathbb{1}\{z^{(i)}=j\}}.
> $$
> Khi nhãn ẩn, bước M thay $\mathbb{1}\{z^{(i)}=j\}$ bằng trách nhiệm mềm $\omega_j^{(i)}\in(0,1)$ từ bước E. Định lý dưới đây xác nhận đúng như vậy.

> [!thm] (Bước M của GMM)
> Đặt $N_j^{\ast}=\sum_{i=1}^m\omega_j^{(i)}$. Giả sử $N_j^{\ast}>0$ và ma trận tán xạ có trọng số của thành phần $j$ xác định dương. Khi đó bài toán M-step có nghiệm
> $$
> \hat\phi_j=\frac{N_j^{\ast}}{m},\quad
> \hat\mu_j=\frac{\sum_i\omega_j^{(i)}x^{(i)}}{N_j^{\ast}},\quad
> \hat\Sigma_j=\frac{\sum_i\omega_j^{(i)}(x^{(i)}-\hat\mu_j)(x^{(i)}-\hat\mu_j)^\top}{N_j^{\ast}}.
> $$

> [!prf]
> Theo **Phân rã của ELBO**, M-step cực đại $H(\theta)=\sum_{i,j}\omega_j^{(i)}\log[\phi_jf(x^{(i)};\mu_j,\Sigma_j)]$. Khai triển log của mật độ Gauss:
> $$
> H=\sum_jN_j^{\ast}\log\phi_j+\sum_j\Big[-\frac{N_j^{\ast}}2\log|\Sigma_j|-\frac12\sum_i\omega_j^{(i)}(x^{(i)}-\mu_j)^\top\Sigma_j^{-1}(x^{(i)}-\mu_j)\Big]+\text{hằng số}.
> $$
> **Tham số $\phi$.** Vì $\sum_jN_j^{\ast}=\sum_i\sum_j\omega_j^{(i)}=m$, áp dụng **Nghiệm Cực đại trên Đơn hình Xác suất** với $c_j=N_j^{\ast}$, $N=m$: $\hat\phi_j=N_j^{\ast}/m$.
> 
> **Tham số $\mu_j$.** Theo **Vi phân Dạng Toàn phương và Hàm Vết** với $A=\Sigma_j^{-1}$:
> $$
> \nabla_{\mu_j}H=\Sigma_j^{-1}\sum_i\omega_j^{(i)}(x^{(i)}-\mu_j)=0\ \Rightarrow\ \hat\mu_j=\frac{\sum_i\omega_j^{(i)}x^{(i)}}{N_j^{\ast}},
> $$
> và Hessian $-N_j^{\ast}\Sigma_j^{-1}\prec0$ nên đây là cực đại duy nhất, không phụ thuộc $\Sigma_j$.
> 
> **Tham số $\Sigma_j$.** Đặt $K_j=\Sigma_j^{-1}$ và $S_j=\sum_i\omega_j^{(i)}(x^{(i)}-\hat\mu_j)(x^{(i)}-\hat\mu_j)^\top$. Theo $u^\top Ku=\operatorname{tr}(Kuu^\top)$, phần của $H$ theo $K_j$ là
> $$
> H_j(K_j)=\frac{N_j^{\ast}}2\log|K_j|-\frac12\operatorname{tr}(K_jS_j).
> $$
> Theo **Đạo hàm Logarit Định thức** (1) và **Vi phân Dạng Toàn phương và Hàm Vết**:
> $$
> \nabla_{K_j}H_j=\frac{N_j^{\ast}}2K_j^{-1}-\frac12S_j=0\ \Rightarrow\ \hat\Sigma_j=K_j^{-1}=\frac{S_j}{N_j^{\ast}}.
> $$
> Theo **Đạo hàm Logarit Định thức** (3), $H_j$ lõm nghiêm ngặt, nên nghiệm dừng là cực đại duy nhất nếu $S_j\succ0$. Nếu $S_j$ suy biến, công thức có thể nằm ngoài miền $\Sigma_j\succ0$ và không phải nghiệm hợp lệ.

> [!rem] (Suy biến của GMM và Hạn chế của EM)
> Trong GMM không ràng buộc hiệp phương sai, hàm hợp lý có thể không bị chặn trên: một thành phần có thể thu hẹp hiệp phương sai quanh một quan sát, tạo mật độ rất lớn. Vì vậy tính đơn điệu của EM không tự bảo đảm ước lượng cực đại toàn cục tồn tại. Ràng buộc trị riêng hiệp phương sai hay điều chuẩn là cách thay đổi bài toán nhằm kiểm soát suy biến, không phải hệ quả của EM nguyên thủy.

## Ứng dụng EM cho Naive Bayes Bernoulli Khuyết Nhãn

Cùng cơ chế: bước E tính hậu nghiệm của nhãn ẩn, bước M dùng số đếm mềm thay số đếm cứng của **MLE cho Naive Bayes Bernoulli**.

> [!def] (Mô hình Naive Bayes Bernoulli với Nhãn Ẩn)
> Cho $x^{(1)},\dots,x^{(m)}\in\{0,1\}^n$, nhãn $Y^{(i)}\in\{1,\dots,k\}$ chưa quan sát. Mô hình sử dụng $\pi_y=P(Y=y)$ và $\rho_{jy}=P(X_j=1\mid Y=y)$, với likelihood biên
> $$
> \ell(\theta)=\sum_{i=1}^m\log\sum_{y=1}^k\pi_y\prod_{j=1}^n\rho_{jy}^{x_j^{(i)}}(1-\rho_{jy})^{1-x_j^{(i)}}.
> $$

> [!thm] (Các Quy tắc EM cho Bernoulli Naive Bayes Khuyết Nhãn)
> Với tham số hiện thời dương trong miền trong, bước E đặt
> $$
> Q_i(y)=\frac{\pi_y\prod_{j=1}^n\rho_{jy}^{x_j^{(i)}}(1-\rho_{jy})^{1-x_j^{(i)}}}{\sum_{a=1}^k\pi_a\prod_{j=1}^n\rho_{ja}^{x_j^{(i)}}(1-\rho_{ja})^{1-x_j^{(i)}}}.
> $$
> Bước M, khi $M_y=\sum_iQ_i(y)>0$, cho
> $$
> \hat\pi_y=\frac{M_y}{m},\qquad
> \hat\rho_{jy}=\frac{\sum_iQ_i(y)x_j^{(i)}}{M_y}.
> $$

> [!prf]
> **Bước E.** Theo **Đồng nhất thức ELBO–KL và Điều kiện Siết chặt**, $Q_i$ là hậu nghiệm $P(Y=y\mid x^{(i)};\theta)$, tính bằng **Định lý Bayes** với $p(x,y)=\pi_y\prod_j\rho_{jy}^{x_j}(1-\rho_{jy})^{1-x_j}$.
> 
> **Bước M.** Theo **Phân rã của ELBO**, cực đại
> $$
> H=\sum_{i,y}Q_i(y)\Big[\log\pi_y+\sum_j\big(x_j^{(i)}\log\rho_{jy}+(1-x_j^{(i)})\log(1-\rho_{jy})\big)\Big].
> $$
> Đặt $M_y=\sum_iQ_i(y)$ (nên $\sum_yM_y=m$ vì $\sum_yQ_i(y)=1$) và $A_{jy}=\sum_iQ_i(y)x_j^{(i)}$, khi đó $\sum_iQ_i(y)(1-x_j^{(i)})=M_y-A_{jy}$ và
> $$
> H=\sum_yM_y\log\pi_y+\sum_{y,j}\big[A_{jy}\log\rho_{jy}+(M_y-A_{jy})\log(1-\rho_{jy})\big].
> $$
> Áp dụng **Nghiệm Cực đại trên Đơn hình Xác suất** với $c_y=M_y$, $N=m$: $\hat\pi_y=M_y/m$. Với từng $(j,y)$, điểm $(1-\rho,\rho)\in\Delta_2$ và $c=(M_y-A_{jy},A_{jy})$, $N=M_y$: $\hat\rho_{jy}=A_{jy}/M_y$. Nếu $M_y=0$, dữ liệu gán trọng số mềm không cung cấp thông tin về lớp $y$.

## Mở rộng EM cho Multinomial Naive Bayes Khuyết Nhãn

> [!thm] (Các Quy tắc EM cho Multinomial Naive Bayes Khuyết Nhãn)
> Xét các vector đếm $c^{(i)}\in\mathbb N_0^v$ với độ dài $L_i=\sum_tc_t^{(i)}$, nhãn $Y^{(i)}$ ẩn, và giả định $Y\perp L$ như trong mô hình Multinomial Naive Bayes có nhãn. Với $\pi_y>0$ và $\vartheta_{ty}>0$, bước E là
> $$
> Q_i(y)=\frac{\pi_y\prod_{t=1}^v\vartheta_{ty}^{c_t^{(i)}}}{\sum_{a=1}^k\pi_a\prod_{t=1}^v\vartheta_{ta}^{c_t^{(i)}}}.
> $$
> Đặt $M_y=\sum_iQ_i(y)$ và $R_{ty}=\sum_iQ_i(y)c_t^{(i)}$, $R_{\cdot y}=\sum_tR_{ty}=\sum_iQ_i(y)L_i$. Khi $M_y>0$, $R_{\cdot y}>0$, bước M cho
> $$
> \hat\pi_y=\frac{M_y}{m},\qquad \hat\vartheta_{ty}=\frac{R_{ty}}{R_{\cdot y}}.
> $$

> [!prf]
> **Bước E.** Hậu nghiệm theo **Định lý Bayes** có khả năng $M(c^{(i)},L_i)\prod_t\vartheta_{ty}^{c_t^{(i)}}$; theo **Hệ số Đa thức Không Ảnh hưởng đến MAP theo Lớp**, $M(c^{(i)},L_i)$ triệt tiêu ở tử và mẫu, cho công thức $Q_i(y)$.
> 
> **Bước M.** Theo **Phân rã của ELBO**, cực đại
> $$
> H=\sum_{i,y}Q_i(y)\Big[\log\pi_y+\log M(c^{(i)},L_i)+\sum_tc_t^{(i)}\log\vartheta_{ty}\Big]=\sum_yM_y\log\pi_y+\sum_{y,t}R_{ty}\log\vartheta_{ty}+C,
> $$
> trong đó $C=\sum_{i,y}Q_i(y)\log M(c^{(i)},L_i)$ không phụ thuộc $\pi,\vartheta$. Vì $\sum_yM_y=m$, **Nghiệm Cực đại trên Đơn hình Xác suất** với $c_y=M_y$ cho $\hat\pi_y=M_y/m$. Với mỗi $y$ có $R_{\cdot y}>0$, cùng bổ đề với $c_t=R_{ty}$, $N=R_{\cdot y}$:
> $$
> \hat\vartheta_{ty}=\frac{R_{ty}}{R_{\cdot y}},
> $$
> và các $R_{ty}=0$ cho nghiệm biên $0$. Nếu $R_{\cdot y}=0$ thì $\vartheta_{\cdot y}$ không được nhận dạng bởi bước M. Quy tắc làm mịn cộng hằng số có thể áp dụng lên các số đếm mềm, nhưng khi đó không còn là cực đại hóa nguyên trạng cùng hàm mục tiêu vừa chứng minh.

# VI. Tổng kết

Lý thuyết phân loại trong tài liệu được xây dựng theo ba quan hệ kế thừa:

1. **Từ Không gian Xác suất đến Mô hình Sinh:** Tiên đề Kolmogorov, định lý Bayes, quyết định MAP, Gibbs và tối ưu trên đơn hình dẫn đến cấu trúc mô hình sinh và các ước lượng MLE tường minh. Khi các chiều đặc trưng có tương quan đầy đủ, GDA mô hình hóa bằng ma trận $\Sigma$ toàn phần; khi áp đặt giả định độc lập có điều kiện, Naive Bayes phân nhánh thành Bernoulli (đặc trưng nhị phân), Multinomial (vector đếm tần suất) và Gaussian Naive Bayes (đặc trưng liên tục với ma trận hiệp phương sai đường chéo).
2. **Từ Mô hình Sinh đến Mô hình Phân biệt:** Hàm sigmoid, hợp lý có điều kiện, đạo hàm và tính lồi dẫn đến Logistic Regression nhị phân và Softmax Regression đa lớp. Mô hình sinh GDA (với hiệp phương sai chung), Gaussian Naive Bayes (với phương sai chung) và Multinomial Naive Bayes đều sinh ra dạng hậu nghiệm Softmax affine, nhưng mục tiêu học Joint MLE giải thích toàn bộ phân phối dữ liệu đầu vào $X$, khác biệt hoàn toàn với mục tiêu Conditional MLE của mô hình phân biệt.
3. **Từ Dữ liệu Đầy đủ đến Mô hình Biến Ẩn:** Bất đẳng thức Jensen và phân kỳ KL thiết lập chặn dưới biến phân ELBO, tạo nền tảng chứng minh tính không giảm của thuật toán EM khi áp dụng cho các mô hình sinh khuyết nhãn (GMM, Bernoulli Naive Bayes và Multinomial Naive Bayes).