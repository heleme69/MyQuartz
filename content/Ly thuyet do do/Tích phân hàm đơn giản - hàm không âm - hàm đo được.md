# 1. Tích phân hàm đơn giản

> [!def] (Hàm đơn giản)  
> Cho một không gian độ đo $(X, \mathfrak{A}, \mu)$. Một hàm $\varphi$ được gọi là hàm đơn giản nếu thỏa các điều kiện sau:  
> 
> (i) Miền xác định $\mathfrak{D}(\varphi) \in \mathfrak{A}$, 
> 
> (ii) $\varphi$ là $\mathfrak{A}$-đo được trên $\mathfrak{D}(\varphi)$, 
> 
> (iii) $\varphi$ chỉ nhận hữu hạn giá trị thực, tức là $\mathfrak{R}(\varphi)$ là một tập con hữu hạn của $\mathbb{R}$.  
> 
> (Lưu ý rằng có thể $\mu(\mathfrak{D}(\varphi)) = \infty$, nhưng các giá trị $\infty$ và $-\infty$ không được phép là giá trị của một hàm đơn giản $\varphi$.)

> [!def] (Biểu diễn chuẩn tắc)  
> Cho $\varphi$ là một hàm đơn giản trên tập $D \in \mathcal{A}$ trong không gian đo $(X, \mathfrak{A}, \mu)$.  
> 
> Gọi $\{a_i : i = 1, \ldots, n\}$ là tập các giá trị khác nhau mà $\varphi$ nhận trên $D$ và đặt  
> $D_i = \{x \in D : \varphi(x) = a_i\}$ với $i = 1, \ldots, n$.  
> 
> Khi đó $\{D_i : i = 1, \ldots, n\}$ là một họ rời nhau trong $\mathcal{A}$ và $\bigcup_{i=1}^{n} D_i = D$.  
> 
> Biểu thức $\varphi(x) = \sum_{i=1}^{n} a_i 1_{D_i}(x)$ với $x \in D$ được gọi là biểu diễn chuẩn tắc của $\varphi$.  
>  
> Lưu ý rằng nếu $D_i \in \mathfrak{A}$ và $a_i \in \mathbb{R}$ với $i = 1, \ldots, n$, và nếu ta đặt $D = \bigcup_{i=1}^{n} D_i$ rồi định nghĩa $\varphi = \sum_{i=1}^{n} a_i 1_{D_i}$ trên $D$, thì $\varphi$ là một hàm đơn giản trên $D$.  
> 
> Tuy nhiên, $\sum_{i=1}^{n} a_i 1_{D_i}$ có thể không phải là biểu diễn chuẩn tắc của $\varphi$, bởi vì $\{D_i : i = 1, \ldots, n\}$ có thể không phải là một họ rời nhau và $\{a_i : i = 1, \ldots, n\}$ có thể không phải là tập các số thực phân biệt.

> [!def] (Tích phân Lebesgue cho hàm đơn giản)  
> Cho $\varphi = \sum_{i=1}^{n} a_i 1_{D_i}$ là biểu diễn chuẩn tắc của một hàm đơn giản trên tập $D \in \mathcal{A}$ trong không gian độ đo $(X, \mathcal{A}, \mu)$.  
> 
> Tích phân Lebesgue của $\varphi$ trên $D$ theo $\mu$ được định nghĩa bởi  
> $$\int_D \varphi(x)\,\mu(dx) = \sum_{i=1}^{n} a_i \mu(D_i),$$  
> với điều kiện tổng này tồn tại trong $\overline{\mathbb{R}}$.  
>  
> Lưu ý: Ta xét $\int_D \varphi(x)\,\mu(dx)$ là một số thực khi nói $\varphi$ là Lebesgue khả tích trên $D$ theo $\mu$. Ký hiệu: $\int_D \varphi \, d\mu$.


> [!thm] (Tính chất cơ bản trên miền $D$)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$ và $\varphi \ge 0$ là một hàm đơn giản xác định trên tập $D \in \mathfrak{A}$ có biểu diễn chuẩn tắc $\varphi = \sum_{i=1}^m \alpha_i \chi_{D_i}$. Khi đó ta có các tính chất sau:
> 
> 1. Tính đơn điệu:
> Nếu $E \subset D$ và $E \in \mathfrak{A}$, thì:
> $$\int_E \varphi d\mu \le \int_D \varphi d\mu$$
> 
> 2. Tính cộng tính hữu hạn:
> Cho $D = \bigcup_{j=1}^n E_j$ là hợp của các tập hợp $E_j \in \mathfrak{A}$ rời nhau đôi một. Khi đó:
> $$\int_D \varphi d\mu = \sum_{j=1}^n \int_{E_j} \varphi d\mu$$

> [!prf]
> 3. Tính đơn điệu:
> Khi xét trên tập $E \subset D$, ta thu hẹp hàm $\varphi$ trên $E$:
> $$\varphi|_E = \sum_{i=1}^m \alpha_i \chi_{D_i \cap E}$$
> Hàm số này được định nghĩa trên tập nền $E = \bigcup_{i=1}^m (D_i \cap E)$ (trong đó các tập $D_i \cap E$ rời nhau đôi một).
> Theo định nghĩa tích phân của hàm đơn giản trên tập $E$:
> $$\int_E \varphi d\mu = \sum_{i=1}^m \alpha_i \mu(D_i \cap E)$$
> Vì $E \subset D$ nên $(D_i \cap E) \subset D_i$. Áp dụng tính đơn điệu của độ đo $\mu$, ta có $\mu(D_i \cap E) \le \mu(D_i)$. Dẫn tới:
> $$\int_E \varphi d\mu \le \sum_{i=1}^m \alpha_i \mu(D_i) = \int_D \varphi d\mu$$
>
> 4. Tính cộng tính hữu hạn:
> Ta phân hoạch mỗi tập $D_i$ theo các tập $E_j$:
> $$D_i = D_i \cap D = D_i \cap \left( \bigcup_{j=1}^n E_j \right) = \bigcup_{j=1}^n (D_i \cap E_j)$$
> Do các tập $E_j$ rời nhau, nên các tập con $(D_i \cap E_j)$ cũng rời nhau đối với mọi $j \in \{1, \dots, n\}$. Áp dụng tính cộng tính hữu hạn của độ đo $\mu$:
> $$\mu(D_i) = \sum_{j=1}^n \mu(D_i \cap E_j)$$
> Thay vào định nghĩa tích phân ban đầu trên tập $D$:
> $$\int_D \varphi d\mu = \sum_{i=1}^m \alpha_i \mu(D_i) = \sum_{i=1}^m \alpha_i \left( \sum_{j=1}^n \mu(D_i \cap E_j) \right)$$
> Vì đây là các tổng hữu hạn, ta có thể tự do đổi thứ tự lấy tổng:
> $$\int_D \varphi d\mu = \sum_{j=1}^n \left( \sum_{i=1}^m \alpha_i \mu(D_i \cap E_j) \right)$$
> Nhận xét rằng phần tổng bên trong dấu ngoặc tròn chính là định nghĩa tích phân của hàm đơn giản $\varphi$ trên tập con $E_j$:
> $$\int_{E_j} \varphi d\mu = \sum_{i=1}^m \alpha_i \mu(D_i \cap E_j)$$
> Từ đó suy ra:
> $$\int_D \varphi d\mu = \sum_{j=1}^n \int_{E_j} \varphi d\mu$$

> [!prp] (Bổ đề 7.7: Tính chất cơ bản của tích phân hàm đơn giản)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$ và các hàm đơn giản $\varphi, \varphi_1, \varphi_2$ xác định trên tập $D \in \mathfrak{A}$. Ta có các tính chất sau:
> 
> 5. Bằng nhau hầu khắp nơi (a.e.): Nếu $\varphi_1 = \varphi_2$ a.e. trên $D$ thì $\int_D \varphi_1 d\mu = \int_D \varphi_2 d\mu$.
>    
> 6. Tính đơn điệu: Nếu $\varphi_1 \le \varphi_2$ trên $D$ thì $\int_D \varphi_1 d\mu \le \int_D \varphi_2 d\mu$.
>    
> 7. Tính bị chặn: Nếu $\varphi \in [M_1, M_2]$ trên $D$ thì $M_1 \mu(D) \le \int_D \varphi d\mu \le M_2 \mu(D)$.
>    
> 8. Tính thuần nhất: Nếu $\varphi$ khả tích và $c$ là hằng số thì $c\varphi$ cũng khả tích và $\int_D c\varphi d\mu = c \int_D \varphi d\mu$.
>    
> 9. Tính tuyến tính (Cộng tính): Nếu $\varphi_1, \varphi_2$ khả tích trên $D$ thì $\varphi_1 + \varphi_2$ khả tích trên $D$ và:
> $$\int_D (\varphi_1 + \varphi_2) d\mu = \int_D \varphi_1 d\mu + \int_D \varphi_2 d\mu$$

> [!prf] 
> 
> 10. Bằng nhau hầu khắp nơi:
> Gọi $N \subset D$ là tập hợp có độ đo không ($\mu(N) = 0$) sao cho $\varphi_1 = \varphi_2$ trên tập $D \setminus N$.
> Áp dụng tính cộng tính theo tập hợp, ta phân tích tích phân trên $D$:
> $$\int_D \varphi_1 d\mu = \int_{D \setminus N} \varphi_1 d\mu + \int_N \varphi_1 d\mu$$
> Vì $\mu(N) = 0$ nên theo định nghĩa, tích phân của bất kỳ hàm đơn giản nào trên $N$ cũng bằng $0$. Trên miền $D \setminus N$, do $\varphi_1 = \varphi_2$ nên:
> $$\int_{D \setminus N} \varphi_1 d\mu + 0 = \int_{D \setminus N} \varphi_2 d\mu + \int_N \varphi_2 d\mu = \int_D \varphi_2 d\mu$$
> 
> 11. Tính đơn điệu:
> Giả sử $\varphi_1$ và $\varphi_2$ có biểu diễn chuẩn tắc là $\varphi_1 = \sum_{i=1}^n \alpha_i \chi_{D_i}$ và $\varphi_2 = \sum_{j=1}^m \beta_j \chi_{E_j}$.
> Xét họ các tập hợp giao nhau $D_i \cap E_j$. Trên mỗi tập $D_i \cap E_j$, hàm $\varphi_1$ có giá trị $\alpha_i$ và $\varphi_2$ có giá trị $\beta_j$. 
> Vì $\varphi_1 \le \varphi_2$ trên $D$, ta suy ra $\alpha_i \le \beta_j$ với mọi cặp $(i,j)$ sao cho $D_i \cap E_j \neq \emptyset$.
> Do đó:
> $$\int_D \varphi_1 d\mu = \sum_{i=1}^n \sum_{j=1}^m \alpha_i \mu(D_i \cap E_j) \le \sum_{i=1}^n \sum_{j=1}^m \beta_j \mu(D_i \cap E_j) = \int_D \varphi_2 d\mu$$
> 
> 12. Tính bị chặn:
> Xét các hàm đơn giản hằng số $\psi_1 = M_1 \chi_D$ và $\psi_2 = M_2 \chi_D$. Theo định nghĩa, ta có $\int_D \psi_1 d\mu = M_1 \mu(D)$ và $\int_D \psi_2 d\mu = M_2 \mu(D)$.
> Vì $M_1 \le \varphi \le M_2$ trên toàn bộ $D$, tức là $\psi_1 \le \varphi \le \psi_2$. Áp dụng tính đơn điệu (đã chứng minh ở ý 2), ta thu được:
> $$\int_D \psi_1 d\mu \le \int_D \varphi d\mu \le \int_D \psi_2 d\mu \implies M_1 \mu(D) \le \int_D \varphi d\mu \le M_2 \mu(D)$$
> 
> 13. Tính thuần nhất:
> Giả sử $\varphi = \sum_{i=1}^n \alpha_i \chi_{D_i}$. Khi nhân với hằng số $c$, hàm $c\varphi$ sẽ có biểu diễn là $c\varphi = \sum_{i=1}^n (c\alpha_i) \chi_{D_i}$.
> Theo định nghĩa tích phân của hàm đơn giản:
> $$\int_D c\varphi d\mu = \sum_{i=1}^n (c\alpha_i) \mu(D_i) = c \sum_{i=1}^n \alpha_i \mu(D_i) = c \int_D \varphi d\mu$$
> 
> 14. Tính tuyến tính (Cộng tính):
> Sử dụng lại phân hoạch chung $D_i \cap E_j$ như ở ý 2. Các tập $D_i \cap E_j$ rời nhau đôi một và có hợp bằng $D$.
> Trên mỗi tập $D_i \cap E_j$, hàm tổng $\varphi_1 + \varphi_2$ có giá trị không đổi là $\alpha_i + \beta_j$.
> Áp dụng định nghĩa tích phân cho hàm $\varphi_1 + \varphi_2$:
> $$\int_D (\varphi_1 + \varphi_2) d\mu = \sum_{i=1}^n \sum_{j=1}^m (\alpha_i + \beta_j) \mu(D_i \cap E_j)$$
> Tách tổng này ra làm hai phần:
> $$
> \begin{align}
> &=  \sum_{i=1}^n \sum_{j=1}^m \alpha_i \mu(D_i \cap E_j) + \sum_{i=1}^n \sum_{j=1}^m \beta_j \mu(D_i \cap E_j) \\
> &= \sum_{i=1}^n \alpha_i \left( \sum_{j=1}^m \mu(D_i \cap E_j) \right) + \sum_{j=1}^m \beta_j \left( \sum_{i=1}^n \mu(D_i \cap E_j) \right) \\
> &= \sum_{i=1}^n \alpha_i \mu(D_i) + \sum_{j=1}^m \beta_j \mu(E_j) = \int_D \varphi_1 d\mu + \int_D \varphi_2 d\mu
> \end{align}
> $$

> [!thm] (Obs 7.5: Tiêu chuẩn khả tích cho hàm đơn)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$ và $D \in \mathfrak{A}$. Giả sử $\varphi$ là một hàm đơn giản xác định trên tập $D$. Khi đó, hàm đơn giản $\varphi$ khả tích-$\mu$ trên $D$ khi và chỉ khi độ đo của tập giá trị khác $0$ của nó là hữu hạn, nghĩa là:
> $$\mu(\{x \in D : \varphi(x) \neq 0\}) < \infty$$

> [!prf]
> Giả sử biểu diễn chính tắc của $\varphi$ trên tập $D$ là:
> $$\varphi = \sum_{i=1}^n a_i \chi_{D_i}$$
> với các $D_i \in \mathfrak{A}$ rời nhau đôi một và $\bigcup_{i=1}^n D_i = D$. 
> 
> Gọi $I = \{i \in \{1, \dots, n\} : a_i \neq 0\}$ là tập các chỉ số ứng với các hệ số khác $0$. 
> Khi đó, tập các điểm mà $\varphi(x) \neq 0$ chính là $\bigcup_{i \in I} D_i$. Do các tập $D_i$ rời nhau, độ đo của tập này là:
> $$\mu(\{x \in D : \varphi(x) \neq 0\}) = \sum_{i \in I} \mu(D_i) \tag{1}$$
> 
> Mặt khác, theo định nghĩa tích phân của hàm đơn giản và quy ước $0 \cdot \infty = 0$, các số hạng có $a_i = 0$ sẽ triệt tiêu. Do đó:
> $$\int_D \varphi \, d\mu = \sum_{i=1}^n a_i \mu(D_i) = \sum_{i \in I} a_i \mu(D_i) \tag{2}$$
> 
> Từ $(1)$ và $(2)$, vì các hệ số $a_i$ ($i \in I$) đều là số thực khác $0$, ta có chuỗi suy luận tương đương sau:
> $$
> \begin{align}
> \varphi \text{ khả tích trên} D
> &\iff \int_D \varphi \, d\mu \in \mathbb{R} \\
> &\iff \sum_{i \in I} a_i \mu(D_i) \in \mathbb{R} \\
> &\iff \mu(D_i) < \infty \text{ với mọi } i \in I \\
> &\iff \sum_{i \in I} \mu(D_i) < \infty \\
> &\iff \mu(\{x \in D : \varphi(x) \neq 0\}) < \infty
> \end{align}
> $$

> [!thm] (Obs 7.5: Tiêu chuẩn tích phân bằng 0 của hàm đơn)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$ và $D \in \mathfrak{A}$. Giả sử $\varphi$ là một hàm đơn giản không âm ($\varphi \ge 0$) trên $D$. Khi đó, $\int_D \varphi \, d\mu = 0$ khi và chỉ khi:
> $$\mu(\{x \in D : \varphi(x) \neq 0\}) = 0$$

> [!prf] 
> Giả sử biểu diễn chính tắc của hàm đơn giản không âm $\varphi$ trên tập $D$ là:
> $$\varphi = \sum_{i=1}^n a_i \chi_{D_i}$$
> với các $D_i \in \mathfrak{A}$ rời nhau đôi một, $\bigcup_{i=1}^n D_i = D$, và vì $\varphi \ge 0$ nên tất cả các hệ số $a_i \ge 0$.
> 
> Gọi $I = \{i \in \{1, \dots, n\} : a_i > 0\}$ là tập các chỉ số ứng với các hệ số thực sự dương.
> Khi đó, tập các điểm mà $\varphi(x) \neq 0$ chính là $\bigcup_{i \in I} D_i$. Do các tập $D_i$ rời nhau, độ đo của tập này là:
>   $$\mu(\{x \in D : \varphi(x) \neq 0\}) = \sum_{i \in I} \mu(D_i) \tag{1}$$
> Mặt khác, theo định nghĩa tích phân của hàm đơn giản và quy ước $0 \cdot \infty = 0$, các số hạng có $a_i = 0$ sẽ triệt tiêu. Do đó:
>   $$\int_D \varphi \, d\mu = \sum_{i \in I} a_i \mu(D_i) \tag{2}$$
> 
> Từ $(1)$ và $(2)$, vì mọi hệ số $a_i$ ($i \in I$) đều là các số thực dương ($a_i > 0$), và các độ đo $\mu(D_i) \ge 0$, ta có chuỗi lập luận tương đương:
> $$\int_D \varphi \, d\mu = 0 \iff \sum_{i \in I} a_i \mu(D_i) = 0$$
> Vì đây là tổng các đại lượng không âm, một tổng bằng $0$ khi và chỉ khi từng số hạng bằng $0$. Do $a_i > 0$, điều này tương đương với:
> $$
> \begin{align}
> &\iff \mu(D_i) = 0 \text{ với mọi } i \in I \\
> &\iff \sum_{i \in I} \mu(D_i) = 0 \\
> &\iff \mu(\{x \in D : \varphi(x) \neq 0\}) = 0
> \end{align}
> $$

# 2. Tích phân hàm không âm

> [!def] (Tích phân Lebesgue cho hàm đo được không âm)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$. Giả sử $f$ là một hàm đo được, không âm, nhận giá trị thực mở rộng trên tập $D \in \mathfrak{A}$ (tức là $f: D \to [0, \infty]$).
> 
> Tích phân Lebesgue của $f$ trên $D$ theo $\mu$ được định nghĩa bằng cận trên đúng (supremum):
> $$\int_D f d\mu = \sup_{0 \le \varphi \le f} \int_D \varphi d\mu \in [0, \infty]$$
> trong đó supremum được lấy trên tập hợp tất cả các hàm đơn giản không âm $\varphi$ xác định trên $D$ thỏa mãn điều kiện: $0 \le \varphi \le f$.
> 
> Lưu ý thuật ngữ:
> - Vì $f \ge 0$, supremum này luôn tồn tại và nhận giá trị trong đoạn $[0, \infty]$. Ta nói $f$ là bán khả tích Lebesgue (semi-integrable) trên $D$.
> - Ta nói $f$ là khả tích Lebesgue (integrable) trên $D$ khi và chỉ khi tích phân của nó là một số thực hữu hạn, tức là: $\int_D f d\mu < \infty$

> [!rem]
> Hàm thực không âm có các tính chất khác so với hàm đơn giản ở chỗ nó có thể nhận giá trị vô cùng ($+\infty$):
> 1. Ta quy ước $0 \cdot \infty = 0$, nên một hàm có thể nhận giá trị vô cùng ở một tập có độ đo không, thì nó vẫn mang giá trị không (Tính chất bằng không a.e và các hệ quả).
> 2. Các hàm đơn giản theo định nghĩa phải có giá trị nhỏ hơn vô cùng, ta mất đi khả năng xấp xỉ hàm $f$ từ bên trên bằng hàm đơn giản.

> [!prp] (Bổ đề 8.2: Tính a.e của tích phân hàm đo được không âm)
> Cho $(X, \mathfrak{A}, \mu)$ là một không gian độ đo. Giả sử $f$ là một hàm đo được, không âm, nhận giá trị thực mở rộng trên tập $D \in \mathfrak{A}$ (tức là $f: D \to [0, \infty]$). Khi đó:
> 
> (a) Nếu $\int_D f d\mu < \infty$, thì $f < \infty$ hầu khắp nơi (a.e.) trên $D$.
> 
> (b) Nếu $\int_D f d\mu = 0$, thì $f = 0$ hầu khắp nơi (a.e.) trên $D$.
> 
> (d) Nếu $f > 0$ a.e. trên $D$ và $\int_D f d\mu = 0$, thì $\mu(D) = 0$.
> 
> (f) Nếu $f_1 = f_2$ a.e. trên $D$, thì $\int_D f_1 d\mu = \int_D f_2 d\mu$.

> [!prf]
> _(a) Chứng minh $f < \infty$ a.e. trên $D$:_
> Giả sử phản chứng $\mu(\{x \in D : f(x) = \infty\}) > 0$. Đặt $E = \{x \in D : f(x) = \infty\}$.
> Với mọi số nguyên dương $n \in \mathbb{N}^*$, ta luôn có $E \subset D$ và tại mọi $x \in E$ thì $f(x) = \infty \ge n$. 
> Áp dụng tính đơn điệu và tính cộng tính miền của tích phân Lebesgue:
> $$\int_D f \, d\mu \ge \int_E f \, d\mu \ge \int_E n \, d\mu = n \mu(E)$$
> Bất đẳng thức $\int_D f \, d\mu \ge n \mu(E)$ đúng với mọi $n \in \mathbb{N}^*$. Vì $\mu(E) > 0$ là hằng số dương, khi cho $n \to \infty$, ta thu được:
> $$\lim_{n \to \infty} n \mu(E) = \infty \implies \int_D f \, d\mu = \infty$$
> Điều này mâu thuẫn trực tiếp với giả thiết $\int_D f \, d\mu < \infty$. Vậy giả sử phản chứng sai, tức là $f < \infty$ a.e. trên $D$.
> 
> _(b) Chứng minh $f = 0$ a.e. trên $D$:_
> Giả sử phản chứng $\mu(\{x \in D : f(x) > 0\}) > 0$. 
> Với mỗi $n \in \mathbb{N}^*$, định nghĩa dãy tập hợp tăng dần: $D_n = \{x \in D : f(x) \ge \frac{1}{n}\}$. 
> Ta có $\bigcup_{n=1}^\infty D_n = \{x \in D : f(x) > 0\}$. Theo tính $\sigma$-dưới cộng tính của độ đo:
> $$0 < \mu(\{x \in D : f(x) > 0\}) \le \sum_{n=1}^\infty \mu(D_n)$$
> Do tổng chuỗi dương, bắt buộc phải tồn tại một chỉ số $n_0 \in \mathbb{N}^*$ sao cho $\mu(D_{n_0}) > 0$. 
> Do $D_{n_0} \subset D$ và $f(x) \ge \frac{1}{n_0}$ trên $D_{n_0}$, áp dụng cùng phương pháp đánh giá chặn dưới như ý (a):
> $$\int_D f \, d\mu \ge \int_{D_{n_0}} f \, d\mu \ge \int_{D_{n_0}} \frac{1}{n_0} \, d\mu = \frac{1}{n_0} \mu(D_{n_0}) > 0$$
> Suy ra $\int_D f \, d\mu > 0$, mâu thuẫn trực tiếp với giả thiết $\int_D f \, d\mu = 0$. Vậy $f = 0$ a.e. trên $D$.
> 
> _(d) Chứng minh $\mu(D) = 0$:_
> Giả thiết cho $\int_D f \, d\mu = 0$, áp dụng ngay kết quả từ ý (b), ta suy ra $f = 0$ a.e. trên $D$. 
> Định nghĩa hai tập trên $D$:
> - Tập $A = \{x \in D : f(x) > 0\}$, theo giả thiết $f > 0$ a.e. nên tập bù của nó có độ đo không, tức là $\mu(D \setminus A) = 0$.
> - Tập $B = \{x \in D : f(x) \neq 0\}$, theo kết quả câu (b) ta vừa có $\mu(B) = 0$.
> 
> Nhận xét rằng vì $f \ge 0$, tập $B$ chính là tập $A$ ($B = \{x \in D : f(x) > 0\} = A$).
> Từ đó, toàn bộ miền $D$ được phân rã thành:
> $$D = A \cup (D \setminus A) = B \cup (D \setminus A)$$
> Áp dụng tính bán cộng tính của độ đo:
> $$\mu(D) \le \mu(B) + \mu(D \setminus A) = 0 + 0 = 0 \implies \mu(D) = 0$$
> 
> _(f) Chứng minh $\int_D f_1 d\mu = \int_D f_2 d\mu$:_
> Gọi $N = \{x \in D : f_1(x) \neq f_2(x)\}$. Vì $f_1 = f_2$ a.e. nên $\mu(N) = 0$. 
> Tách miền tích phân $D = (D \setminus N) \cup N$. Theo tính cộng tính miền:
> $$\int_D f_1 \, d\mu = \int_{D \setminus N} f_1 \, d\mu + \int_N f_1 \, d\mu$$
> Do $f_1(x) = f_2(x)$ trên $D \setminus N$, ta có $\int_{D \setminus N} f_1 \, d\mu = \int_{D \setminus N} f_2 \, d\mu$.
> Bây giờ ta cần chỉ ra tích phân trên tập có độ đo không bằng $0$. Xét riêng hàm $f_1$ trên $N$, vì $\mu(N) = 0$, ta có tích phân của hàm hằng $0$ trên $N$ là $0 \cdot \mu(N) = 0$. Áp dụng phương pháp đánh giá của ý (b) (hoặc dùng định nghĩa cận trên hàm đơn giản): mọi hàm đơn giản $\varphi \le f_1$ trên $N$ đều có tích phân bằng $0$ vì độ đo của các tập thành phần nằm trong $N$ đều bằng $0$. Do đó:
> $$\int_N f_1 \, d\mu = 0 \quad \text{và tương tự} \quad \int_N f_2 \, d\mu = 0$$
> Ráp lại vào công thức tách miền, ta được:
> $$\int_D f_1 \, d\mu = \int_{D \setminus N} f_2 \, d\mu + 0 = \int_{D \setminus N} f_2 \, d\mu + \int_N f_2 \, d\mu = \int_D f_2 \, d\mu$$

> [!prp] (Tính chất cơ bản của tích phân hàm đo được không âm)
> Cho không gian độ đo $(X, \mathfrak{A}, \mu)$ và các hàm đo được không âm $f, f_1, f_2$ xác định trên tập $D \in \mathfrak{A}$. Ta có các tính chất sau:
> 
> 3. Tính đơn điệu theo hàm số: Nếu $f_1 \le f_2$ trên $D$ thì:
> $$\int_D f_1 d\mu \le \int_D f_2 d\mu$$
> 4. Tính đơn điệu theo tập hợp: Nếu $E \subset D$ và $E \in \mathfrak{A}$, thì:
> $$\int_E f d\mu \le \int_D f d\mu$$
> 5. Tính cộng tính hữu hạn trên miền $D$: Cho $D = \bigcup_{j=1}^n E_j$ là hợp của các tập hợp $E_j \in \mathfrak{A}$ rời nhau đôi một. Khi đó:
> $$\int_D f d\mu = \sum_{j=1}^n \int_{E_j} f d\mu$$
> 6. Tính bị chặn: Nếu $f \in [M_1, M_2]$ trên $D$ thì:
> $$M_1 \mu(D) \le \int_D f d\mu \le M_2 \mu(D)$$
> 7. Tính thuần nhất: Nếu $c > 0$ là một hằng số thực, ta có:
> $$\int_D cf d\mu = c \int_D f d\mu$$
> 
> *(Quy ước: Nếu $c = 0$, thì $cf = 0$ trên $D$, kéo theo $\int_D cf d\mu = 0$ ngay cả khi $\int_D f d\mu = \infty$).*

> [!prf] 
> Nhắc lại định nghĩa: Tích phân của hàm đo được không âm $f$ là cận trên đúng của tích phân các hàm đơn giản $\varphi$ bị chặn trên bởi $f$. Đặt $S(f, D) = \left\{ \varphi \text{ đơn giản} : 0 \le \varphi \le f \text{ trên } D \right\}$. Khi đó $\int_D f d\mu = \sup_{\varphi \in S(f, D)} \int_D \varphi d\mu$.
> 
> 8. Tính đơn điệu theo hàm số:
> Giả sử $0 \le f_1 \le f_2$ trên $D$. Lấy bất kỳ hàm đơn giản $\varphi \in S(f_1, D)$, ta có $0 \le \varphi \le f_1 \le f_2$. 
> Do đó $\varphi$ cũng thuộc $S(f_2, D)$, tức là $S(f_1, D) \subset S(f_2, D)$.
> Lấy supremum hai vế, ta thu được:
> $$\sup_{\varphi \in S(f_1, D)} \int_D \varphi d\mu \le \sup_{\psi \in S(f_2, D)} \int_D \psi d\mu \implies \int_D f_1 d\mu \le \int_D f_2 d\mu$$
> 
> 9. Tính đơn điệu theo tập hợp:
> Ta có thể viết tích phân trên tập con $E$ bằng cách sử dụng hàm chỉ thị: $\int_E f d\mu = \int_D (f \cdot \chi_E) d\mu$.
> Vì $\chi_E \le 1$ trên $D$, ta có $f \cdot \chi_E \le f$ trên $D$. Áp dụng tính đơn điệu theo hàm số (ý 1) cho hai hàm $f \cdot \chi_E$ và $f$, ta có:
> $$\int_E f d\mu = \int_D (f \cdot \chi_E) d\mu \le \int_D f d\mu$$
> 
> 10. Tính cộng tính hữu hạn trên miền $D$:
> Lấy bất kỳ $\varphi \in S(f, D)$. Theo tính cộng tính hữu hạn của tích phân hàm đơn giản (đã chứng minh), ta có:
> $$\int_D \varphi d\mu = \sum_{j=1}^n \int_{E_j} \varphi d\mu$$
> Vì $\varphi \le f$ trên mỗi $E_j$, nên $\int_{E_j} \varphi d\mu \le \int_{E_j} f d\mu$. Do đó $\int_D \varphi d\mu \le \sum_{j=1}^n \int_{E_j} f d\mu$. 
> Lấy supremum theo $\varphi$, ta được vế thứ nhất: $\int_D f d\mu \le \sum_{j=1}^n \int_{E_j} f d\mu$.
> Ngược lại, trên mỗi tập $E_j$, chọn một hàm đơn giản tùy ý $\varphi_j \in S(f, E_j)$. Đặt $\varphi = \sum_{j=1}^n \varphi_j \chi_{E_j}$. Rõ ràng $\varphi$ là hàm đơn giản và $0 \le \varphi \le f$ trên $D$. Khi đó:
> $$\sum_{j=1}^n \int_{E_j} \varphi_j d\mu = \int_D \varphi d\mu \le \int_D f d\mu$$
> Lấy supremum độc lập đối với từng $\varphi_j$ trên mỗi $E_j$, ta được vế thứ hai: $\sum_{j=1}^n \int_{E_j} f d\mu \le \int_D f d\mu$.
> Kết hợp hai chiều bất đẳng thức, ta có dấu bằng xảy ra.
> 
> 11. Tính bị chặn:
> Xét hai hàm hằng số $g_1(x) = M_1$ và $g_2(x) = M_2$ trên $D$. Đây là các hàm đơn giản với $\int_D g_1 d\mu = M_1 \mu(D)$ và $\int_D g_2 d\mu = M_2 \mu(D)$.
> Vì $g_1 \le f \le g_2$ a.e. trên $D$, áp dụng tính đơn điệu theo hàm số (ý 1), ta có:
> $$\int_D g_1 d\mu \le \int_D f d\mu \le \int_D g_2 d\mu \implies M_1 \mu(D) \le \int_D f d\mu \le M_2 \mu(D)$$
> 
> 12. Tính thuần nhất:
> Với $c > 0$, bất đẳng thức $\psi \le cf$ (với $\psi$ đơn giản) tương đương với $\frac{1}{c}\psi \le f$. 
> Đặt $\varphi = \frac{1}{c}\psi$, $\varphi$ cũng là một hàm đơn giản và $0 \le \varphi \le f$. 
> Theo tính thuần nhất của tích phân hàm đơn giản: $\int_D \psi d\mu = c \int_D \varphi d\mu$.
> Do đó:
> $$\int_D cf d\mu = \sup_{\psi \le cf} \int_D \psi d\mu = \sup_{\varphi \le f} \left( c \int_D \varphi d\mu \right) = c \cdot \sup_{\varphi \le f} \int_D \varphi d\mu = c \int_D f d\mu$$

> [!obs]
> Trong tích chất cơ bản tích phân hàm không âm, ta không thấy sự xuất hiện của Tính cộng tính đối với hàm số: 
> $$
> \int_D (f_1 + f_2) d\mu = \int_D f_1 d\mu + \int_D f_2 d\mu
> $$
> 1. Dựa vào định nghĩa supremum:
> Tích phân của hàm không âm được định nghĩa là:
> $$
> \int_D f d\mu = \sup_{\varphi \le f} \int_D \varphi d\mu
> $$
> - Chiều $\le$ dễ: Nếu lấy hai hàm đơn giản bất kỳ $\varphi_1 \le f_1$ và $\varphi_2 \le f_2$, thì tổng của chúng là một hàm đơn giản thỏa mãn $\varphi_1 + \varphi_2 \le f_1 + f_2$.  Sử dụng tích chất sup: $\int_D f_1 d\mu + \int_D f_2 d\mu \le \int_D (f_1 + f_2) d\mu$.
> - Chiều $\ge$ khó: Để chứng minh chiều ngược lại, ta phải tìm một hàm đơn giản $\varphi$ sao cho $\varphi \le f_1 + f_2$. Khó khăn nằm ở chỗ: Ta không có cách đơn giản tách $\varphi = \varphi_1 + \varphi_2$ sao cho $\varphi_1 \le f_1$ và $\varphi_2 \le f_2$ (với điều kiện $\varphi_1, \varphi_2$ đều phải là hàm đơn giản). 
> 
> 2. Lý do ta cần MCT (Monotone Convergence Theorem):
> Thay vì sử dụng supremum đơn thuần, ta sẽ chứng minh rằng luôn có thể xấp xỉ $f_1$ và $f_2$ bằng hai dãy hàm đơn giản tăng dần: $\varphi_n \nearrow f_1$ và $\psi_n \nearrow f_2$.
> Khi đó, dãy tổng $(\varphi_n + \psi_n)$ cũng là dãy hàm đơn giản tăng dần và hội tụ về $f_1 + f_2$.
> - Vì tính cộng tính đã được chứng minh là đúng cho hàm đơn giản, ta có phương trình: 
> $$
> \int_D (\varphi_n + \psi_n) d\mu = \int_D \varphi_n d\mu + \int_D \psi_n d\mu
> $$
> Nhờ MCT cho phép ta đẩy giới hạn vào bên trong dấu tích phân, khi lấy $n \to \infty$ cho cả hai vế, ta thu được: 
> $$
> \int_D (f_1 + f_2) d\mu = \int_D f_1 d\mu + \int_D f_2 d\mu
> $$
> 
> 3. Hệ quả: Tính $\sigma$-cộng tính của dãy hàm
> Nhờ MCT, ta có thể nâng tính cộng tính hữu hạn của dãy hàm, cho $N\to \infty$, khi đó tính chất vẫn đúng và ta được quyền đổi chỗ chuỗi vô hạn với lại tích phân:
> $$
> \int_D \left( \sum_{n=1}^\infty f_n \right) d\mu = \sum_{n=1}^\infty \int_D f_n d\mu
> $$


# 3. Tích phân hàm đo được

> [!obs] (Mở rộng tích phân từ hàm không âm sang hàm có dấu)
> Cho $(X,\mathfrak A,\mu)$ là không gian độ đo và $D\in\mathfrak A$. Với hàm đo được $f:D\to\overline{\mathbb R}$, xét phân rã:
> $$f=f^+-f^-,\qquad f^+=\max(f,0),\quad f^-=\max(-f,0).$$
>
> Tích phân của $f$ được xác định bởi:
> $$\int_D f\,d\mu=\int_D f^+\,d\mu-\int_D f^-\,d\mu,$$
> miễn là hai tích phân ở vế phải không đồng thời bằng $+\infty$. Đặc biệt, $f$ khả tích Lebesgue khi và chỉ khi:
> $$\int_D|f|\,d\mu=\int_Df^+\,d\mu+\int_Df^-\,d\mu<\infty.$$
>
> Sự phân biệt giữa hàm không âm và hàm có dấu thể hiện qua các tính chất:
>
> 1. **Tính xác định:** Với $f\ge0$, tích phân luôn xác định trong $[0,+\infty]$. Với hàm có dấu, phải loại trừ dạng vô định $+\infty-(+\infty)$.
>
> 2. **Tính triệt tiêu:** Nếu $f\ge0$ và $\int_Df\,d\mu=0$, thì $f=0$ a.e. trên $D$ theo **Bổ đề 8.2: Tính a.e. của tích phân hàm đo được không âm**. Kết luận này không còn đúng với hàm có dấu do sự bù trừ giữa $f^+$ và $f^-$.
>
> 3. **Đổi thứ tự tổng và tích phân:** Với $f_n\ge0$, **MCT** cho:
>    $$\int_D\sum_{n=1}^\infty f_n\,d\mu=\sum_{n=1}^\infty\int_Df_n\,d\mu.$$
>    Với hàm có dấu, một điều kiện đủ là:
>    $$\sum_{n=1}^\infty\int_D|f_n|\,d\mu<\infty.$$
>    Khi đó chuỗi $\sum_n f_n$ hội tụ tuyệt đối a.e. và trong $L^1$, nên có thể đổi thứ tự tổng và tích phân.
>
> 4. **Bổ đề Fatou:** Với $f_n\ge0$, bất đẳng thức Fatou áp dụng trực tiếp. Với dãy hàm có dấu, nếu tồn tại $g\in L^1(D,\mu)$ sao cho $f_n\ge g$ a.e. với mọi $n$, thì áp dụng Fatou cho $f_n-g$ để được:
>    $$\int_D\liminf_{n\to\infty}f_n\,d\mu\le\liminf_{n\to\infty}\int_Df_n\,d\mu.$$
>
> Các tính chất đại số của tích phân trên $L^1$ được trình bày trong **Mệnh đề: Các tính chất cơ bản của tích phân Lebesgue trên $L^1$** - *Khả tích Lebesgue*.

> [!thm] (Bổ đề xác định hàm hầu khắp nơi qua tích phân trên mọi tập con)
> Cho $(X,\mathfrak A,\mu)$ là không gian độ đo và $D\in\mathfrak A$.
>
> **1. Tiêu chuẩn không âm.** Nếu $f\in L^1(D,\mu)$, thì:
> $$f\ge0\ \text{a.e. trên }D
> \iff
> \int_Ef\,d\mu\ge0,\quad\forall E\in\mathfrak A,\ E\subseteq D.$$
>
> **2. Tiêu chuẩn so sánh.** Nếu $f,g\in L^1(D,\mu)$, thì:
> $$f\le g\ \text{a.e. trên }D
> \iff
> \int_Ef\,d\mu\le\int_Eg\,d\mu,\quad\forall E\in\mathfrak A,\ E\subseteq D.$$
>
> **3. Tiêu chuẩn bằng nhau hầu khắp nơi.** Nếu $f,g\in L^1(D,\mu)$, thì:
> $$f=g\ \text{a.e. trên }D
> \iff
> \int_Ef\,d\mu=\int_Eg\,d\mu,\quad\forall E\in\mathfrak A,\ E\subseteq D.$$
>
> Các kết quả trên đúng với không gian độ đo bất kỳ, không cần giả thiết $\mu(D)<\infty$ hoặc $\sigma$-hữu hạn.

> [!prf]
> **1. Tiêu chuẩn không âm.**
>
> Chiều thuận suy ra từ tính đơn điệu và tính bất biến a.e. của tích phân Lebesgue.
>
> Chiều đảo, giả sử $\int_Ef\,d\mu\ge0$ với mọi $E\subseteq D$ đo được. Đặt:
> $$A_k=\left\{x\in D:f(x)\le-\frac1k\right\},\qquad k\ge1.$$
>
> Trên $A_k$, ta có $-f\ge1/k$. Do $f\in L^1(D,\mu)$:
> $$0\le\int_{A_k}f\,d\mu
> \le-\frac1k\mu(A_k).$$
>
> Suy ra $\mu(A_k)=0$ với mọi $k$. Vì:
> $$\{x\in D:f(x)<0\}=\bigcup_{k=1}^\infty A_k,$$
> nên $\mu(\{f<0\}\cap D)=0$. Vậy $f\ge0$ a.e. trên $D$.
>
> **2. Tiêu chuẩn so sánh.**
>
> Đặt $h=g-f\in L^1(D,\mu)$. Theo tính tuyến tính:
> $$\int_Eh\,d\mu=\int_Eg\,d\mu-\int_Ef\,d\mu.$$
>
> Do đó:
> $$\int_Ef\,d\mu\le\int_Eg\,d\mu\quad\forall E\subseteq D$$
> tương đương với $\int_Eh\,d\mu\ge0$ trên mọi tập con đo được. Áp dụng phần (1), ta được $h\ge0$ a.e., tức $f\le g$ a.e.
>
> **3. Tiêu chuẩn bằng nhau hầu khắp nơi.**
>
> Nếu $f=g$ a.e., tính bất biến a.e. cho hai tích phân bằng nhau trên mọi $E$.
>
> Ngược lại, giả sử $\int_Ef\,d\mu=\int_Eg\,d\mu$ với mọi $E\subseteq D$ đo được. Áp dụng phần (2) theo cả hai chiều:
> $$f\le g\ \text{a.e.},\qquad g\le f\ \text{a.e.}$$
>
> Suy ra $f=g$ a.e. trên $D$.


> [!rem] (Kỹ thuật tập mức và vai trò của lượng từ mọi tập con)
> Điều kiện tích phân trên **mọi tập con đo được** cho phép chọn miền tích phân để cô lập phần hàm có dấu xác định.
>
> Với $h\in L^1(D,\mu)$, giả sử $\int_Eh\,d\mu=0$ với mọi $E\in\mathfrak A$, $E\subseteq D$. Chọn:
> $$E_k^+=\{h\ge1/k\}\cap D,\qquad E_k^-=\{h\le-1/k\}\cap D.$$
>
> Khi đó:
> $$0=\int_{E_k^+}h\,d\mu\ge\frac{\mu(E_k^+)}k\ge0,$$
> $$0=\int_{E_k^-}h\,d\mu\le-\frac{\mu(E_k^-)}k\le0.$$
>
> Suy ra $\mu(E_k^+)=\mu(E_k^-)=0$ với mọi $k$, nên $h=0$ a.e. trên $D$.
>
> **Hệ quả:** Với $f,g\in L^1(D,\mu)$,
> $$\left(\forall E\in\mathfrak A,\ E\subseteq D:\ \int_Ef\,d\mu=\int_Eg\,d\mu\right)\iff f=g\ \text{a.e. trên }D.$$
>
> Như vậy, tích phân trên mọi tập con đo được xác định duy nhất hàm khả tích đến sai khác trên tập có độ đo bằng $0$; tích phân trên một miền cố định không đủ do có thể xảy ra sự triệt tiêu giữa phần dương và phần âm.

> [!rem] (Phân biệt hội tụ tích phân trên mọi tập con và hội tụ $L^1$)
> Nếu $f_n\to f$ trong $L^1(D,\mu)$, thì:
> $$\sup_{\substack{E\in\mathfrak A\\E\subseteq D}}
> \left|\int_Ef_n\,d\mu-\int_Ef\,d\mu\right|
> \le\|f_n-f\|_1\longrightarrow0.$$
>
> Chiều đảo không đúng nói chung. Chẳng hạn, trên $D=[0,1]$, đặt $f_n(x)=\sin(2\pi nx)$ và $f(x)=0$. Với mọi tập đo được $E\subseteq D$:
> $$\left|\int_Ef_n\,dx\right|\le\frac1\pi,$$
> và thực tế:
> $$\sup_{E\subseteq D}\left|\int_Ef_n\,dx\right|=\frac1\pi,$$
> nên ví dụ này không có hội tụ đều theo tập con.
>
> Để có phản ví dụ đúng, xét $f_n(x)=n\mathbf1_{(0,1/n)}(x)-n\mathbf1_{(1/n,2/n)}(x)$. Khi đó $\int_Df_n\,dx=0$ nhưng $\|f_n\|_1=2$, cho thấy hội tụ tích phân trên một miền cố định không kéo theo hội tụ $L^1$.
>
> Vì vậy, cần phân biệt tính duy nhất của **một hàm cố định** qua tích phân trên mọi tập con với sự hội tụ của **một dãy hàm** trong chuẩn $L^1$.


$\xi$