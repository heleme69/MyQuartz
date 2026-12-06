
# 1. Cấu trúc đại số cơ bản: Vành và Trường

Trong đại số trừu tượng, việc nghiên cứu các tập hợp được trang bị nhiều phép toán hai ngôi bắt đầu từ cấu trúc vành, trường và đại số trên một trường. Các cấu trúc này cung cấp ngôn ngữ tiên đề hóa để khảo sát tính chất số học của tập hợp và không gian hàm.

> [!def] Vành và Vành giao hoán có đơn vị
> Một tập hợp khác rỗng $R$ cùng với hai phép toán hai ngôi, ký hiệu là phép cộng ($+$) và phép nhân ($\cdot$), được gọi là một **vành** (ký hiệu $(R, +, \cdot)$) nếu thỏa mãn đồng thời các điều kiện sau:
> 1. $(R, +)$ là một nhóm giao hoán với phần tử trung hòa gọi là phần tử không, ký hiệu $0_R$. Phần tử nghịch đảo của $a \in R$ đối với phép cộng được ký hiệu là $-a$.
> 2. Phép nhân có tính kết hợp: $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ với mọi $a, b, c \in R$.
> 3. Phép nhân phân phối hai phía đối với phép cộng: với mọi $a, b, c \in R$,
> $$a \cdot (b + c) = a \cdot b + a \cdot c \quad \text{và} \quad (a + b) \cdot c = a \cdot c + b \cdot c.$$
>
> Nếu phép nhân có tính giao hoán ($a \cdot b = b \cdot a$ với mọi $a, b \in R$), ta gọi $R$ là **vành giao hoán**. Nếu tồn tại phần tử $1_R \in R$ thỏa mãn $1_R \cdot a = a \cdot 1_R = a$ với mọi $a \in R$, ta gọi $R$ là **vành có đơn vị**.

> [!obs] Quy ước ký hiệu và tính chất cơ bản của vành
> Từ các tiên đề của **Vành và Vành giao hoán có đơn vị**, bằng luật giản ước trong nhóm cộng $(R, +)$, ta suy ra $a \cdot 0_R = 0_R \cdot a = 0_R$ và $(-a) \cdot b = a \cdot (-b) = -(a \cdot b)$ với mọi $a, b \in R$. Trong trường hợp $R$ là vành tầm thường ($R = \{0_R\}$), ta có $1_R = 0_R$. Khi xét các vành không tầm thường, ta luôn giả thiết $1_R \neq 0_R$.

Để phân loại sâu hơn các vành giao hoán có đơn vị dựa trên hành vi của phép nhân và cấu trúc cộng tính, ta đưa vào các khái niệm về ước của không, trường và đặc số.

> [!def] Miền nguyên và Trường
> Cho $R$ là một vành giao hoán có đơn vị $1_R \neq 0_R$.
> 1. Một phần tử $a \in R \setminus \{0_R\}$ được gọi là một **ước của không** nếu tồn tại $b \in R \setminus \{0_R\}$ sao cho $a \cdot b = 0_R$. Vành $R$ được gọi là một **miền nguyên** nếu $R$ không chứa ước của không.
> 2. Vành $R$ được gọi là một **trường** nếu mọi phần tử khác không của $R$ đều khả nghịch đối với phép nhân, nghĩa là với mọi $a \in R \setminus \{0_R\}$, tồn tại $a^{-1} \in R$ sao cho $a \cdot a^{-1} = 1_R$.

> [!prp] Mối quan hệ giữa trường và miền nguyên
> Mọi trường đều là một miền nguyên.

> [!prf]
> Giả sử $F$ là một trường và $a, b \in F$ thỏa mãn $a \cdot b = 0_F$. Nếu $a \neq 0_F$, theo định nghĩa **Miền nguyên và Trường**, tồn tại phần tử nghịch đảo $a^{-1} \in F$. Nhân hai vế của đẳng thức với $a^{-1}$ từ bên trái, ta thu được
> $$b = 1_F \cdot b = (a^{-1} \cdot a) \cdot b = a^{-1} \cdot (a \cdot b) = a^{-1} \cdot 0_F = 0_F.$$
> Do đó, $F$ không có ước của không và $F$ là một miền nguyên.

> [!def] Đặc số của vành
> Cho $R$ là một vành có đơn vị $1_R$. **Đặc số** của $R$, ký hiệu $\operatorname{char}(R)$, là số nguyên dương $n$ nhỏ nhất sao cho
> $$\underbrace{1_R + 1_R + \dots + 1_R}_{n \text{ lần}} = 0_R.$$
> Nếu không tồn tại số nguyên dương $n$ như vậy, ta nói $R$ có đặc số bằng $0$ và viết $\operatorname{char}(R) = 0$.

> [!def] Vành con, Iđêan và Vành thương
> Cho $(R, +, \cdot)$ là một vành giao hoán.
> 1. Một tập con khác rỗng $S \subseteq R$ được gọi là một **vành con** của $R$ nếu $S$ đóng với phép trừ và phép nhân, tức là $a - b \in S$ và $a \cdot b \in S$ với mọi $a, b \in S$.
> 2. Một vành con $I \subseteq R$ được gọi là một **iđêan** của $R$ nếu với mọi $r \in R$ và mọi $a \in I$, ta có $r \cdot a \in I$.
> 3. Cho $I$ là một iđêan của $R$. Tập hợp các lớp kề $R/I = \{r + I \mid r \in R\}$ cùng với hai phép toán $(r_1 + I) + (r_2 + I) = (r_1 + r_2) + I$ và $(r_1 + I) \cdot (r_2 + I) = (r_1 \cdot r_2) + I$ lập thành một vành giao hoán gọi là **vành thương** của $R$ theo $I$.

Ngoài cấu trúc vành thuần túy, khi kết hợp một vành với cấu trúc không gian vectơ trên một trường, ta thu được khái niệm đại số kết hợp trên một trường.

> [!def] Đại số kết hợp trên một trường
> Cho $F$ là một trường. Một tập hợp $A$ được gọi là một **đại số kết hợp trên trường $F$** (gọi tắt là $F$-đại số) nếu $A$ đồng thời là một không gian vectơ trên $F$ và là một vành (đối với cùng phép cộng), thỏa mãn tính tương thích với phép nhân vô hướng:
> $$\alpha (x \cdot y) = (\alpha x) \cdot y = x \cdot (\alpha y), \qquad \forall \alpha \in F, \; \forall x, y \in A.$$
> Nếu phép nhân trên $A$ giao hoán, $A$ được gọi là **$F$-đại số giao hoán**. Nếu $A$ có đơn vị $1_A$, $A$ được gọi là **$F$-đại số có đơn vị**.

> [!rem] Sự phân nhánh giữa đại số cổ điển và đại số logic
> Trong hình học đại số và lý thuyết số, đối tượng trung tâm thường là các miền nguyên và trường (nơi tính chất $a \cdot b = 0_R$ kéo theo $a = 0_R$ hoặc $b = 0_R$). Ngược lại, trong đại số phục vụ logic toán học và lý thuyết xác suất, ta lại khảo sát một lớp vành có nhiều ước của không và thỏa mãn tính chất lũy đẳng đối với phép nhân.

# 2. Vành Boolean và Đại số Boolean

Lớp cấu trúc đại số phản ánh trực tiếp các phép toán mệnh đề và phép toán tập hợp là vành Boolean và đại số Boolean.

> [!def] Phần tử lũy đẳng và Vành Boolean
> Cho $R$ là một vành. Một phần tử $a \in R$ được gọi là **phần tử lũy đẳng** nếu $a^2 = a \cdot a = a$. Vành $R$ được gọi là một **vành Boolean** nếu mọi phần tử của $R$ đều là phần tử lũy đẳng.

> [!thm] Tính chất đặc trưng của vành Boolean
> Mọi vành Boolean $R$ đều là vành giao hoán và thỏa mãn $a + a = 0_R$ với mọi $a \in R$. Đặc biệt, nếu $R$ có đơn vị $1_R \neq 0_R$, thì $\operatorname{char}(R) = 2$.

> [!prf]
> Lấy hai phần tử bất kỳ $a, b \in R$. Vì $a + b \in R$ và $R$ là vành Boolean theo định nghĩa **Phần tử lũy đẳng và Vành Boolean**, ta có $(a + b)^2 = a + b$. Khai triển vế trái nhờ luật phân phối của **Vành và Vành giao hoán có đơn vị**, ta được
> $$(a + b)(a + b) = a^2 + a \cdot b + b \cdot a + b^2 = a + a \cdot b + b \cdot a + b.$$
> Đối chiếu hai biểu thức của $(a + b)^2$ và giản ước $a + b$ ở cả hai vế trong nhóm cộng $(R, +)$, ta thu được
> $$a \cdot b + b \cdot a = 0_R. \quad (1)$$
> Thay $b = a$ vào đẳng thức $(1)$, ta có $a^2 + a^2 = 0_R$, hay $a + a = 0_R$ với mọi $a \in R$. Điều này chứng tỏ mọi phần tử $x \in R$ đều bằng chính phần tử đối của nó ($x = -x$). Áp dụng nhận xét này cho $x = b \cdot a$ trong đẳng thức $(1)$, ta suy ra
> $$a \cdot b = -(b \cdot a) = b \cdot a.$$
> Vậy phép nhân trong $R$ có tính giao hoán. Nếu $R$ có đơn vị $1_R \neq 0_R$, chọn $a = 1_R$ ta có $1_R + 1_R = 0_R$, do đó theo định nghĩa **Đặc số của vành**, $\operatorname{char}(R) = 2$.

> [!obs] Cấu trúc trường duy nhất trong lớp vành Boolean
> Nếu một vành Boolean có đơn vị $R$ đồng thời là một trường, thì với mọi $a \in R \setminus \{0_R\}$, từ $a^2 = a$ nhân hai vế với $a^{-1}$ ta được $a = 1_R$. Như vậy, trường duy nhất trong lớp vành Boolean là trường hữu hạn hai phần tử $\mathbb{F}_2 = \{0, 1\}$. Mọi vành Boolean có nhiều hơn hai phần tử đều chứa ước của không.

Bên cạnh cách tiếp cận thông qua cấu trúc vành, các hệ thống logic còn được tiên đề hóa thông qua các phép toán hợp, giao và lấy phần bù, dẫn đến khái niệm đại số Boolean.

> [!def] Đại số Boolean
> Một **đại số Boolean** là một bộ sáu $(B, \vee, \wedge, \neg, 0_B, 1_B)$ gồm một tập hợp $B$ chứa hai phần tử phân biệt $0_B, 1_B$, hai phép toán hai ngôi $\vee$ (phép nối), $\wedge$ (phép gặp) và một phép toán một ngôi $\neg$ (phép bù) thỏa mãn với mọi $a, b, c \in B$:
> 1. Tính giao hoán: $a \vee b = b \vee a$ và $a \wedge b = b \wedge a$.
> 2. Tính kết hợp: $(a \vee b) \vee c = a \vee (b \vee c)$ và $(a \wedge b) \wedge c = a \wedge (b \wedge c)$.
> 3. Tính phân phối: $a \vee (b \wedge c) = (a \vee b) \wedge (a \vee c)$ và $a \wedge (b \vee c) = (a \wedge b) \vee (a \wedge c)$.
> 4. Phần tử trung hòa: $a \vee 0_B = a$ và $a \wedge 1_B = a$.
> 5. Luật phần bù: $a \vee (\neg a) = 1_B$ và $a \wedge (\neg a) = 0_B$.

Hai khái niệm vành Boolean có đơn vị và đại số Boolean thực chất là hai cách biểu diễn tương đương của cùng một cấu trúc đại số.

> [!thm] Sự tương đương giữa vành Boolean có đơn vị và đại số Boolean
> 1. Cho $(B, \vee, \wedge, \neg, 0_B, 1_B)$ là một đại số Boolean. Khi định nghĩa phép cộng $+$ và phép nhân $\cdot$ trên $B$ bởi
> $$a + b = (a \wedge (\neg b)) \vee ((\neg a) \wedge b), \qquad a \cdot b = a \wedge b,$$
> thì $(B, +, \cdot)$ là một vành Boolean có đơn vị $1_B$.
> 2. Ngược lại, cho $(R, +, \cdot)$ là một vành Boolean có đơn vị $1_R$. Khi định nghĩa các phép toán $\vee, \wedge, \neg$ trên $R$ bởi
> $$a \vee b = a + b + a \cdot b, \qquad a \wedge b = a \cdot b, \qquad \neg a = 1_R + a,$$
> thì $(R, \vee, \wedge, \neg, 0_R, 1_R)$ là một đại số Boolean.

> [!prf]
> Ta chứng minh chiều thứ hai của định lý (chiều thứ nhất được kiểm chứng tương tự thông qua các luật phân phối và luật De Morgan của đại số Boolean). Giả sử $(R, +, \cdot)$ là vành Boolean có đơn vị $1_R$. Theo **Tính chất đặc trưng của vành Boolean**, phép nhân giao hoán và $x + x = 0_R$ với mọi $x \in R$.
> * Tính giao hoán của $\vee$ và $\wedge$ suy trực tiếp từ tính giao hoán của $+$ và $\cdot$ trên $R$.
> * Kiểm tra tính kết hợp của $\vee$: với mọi $a, b, c \in R$, ta có
> $$(a \vee b) \vee c = (a + b + ab) + c + (a + b + ab)c = a + b + c + ab + ac + bc + abc.$$
> Biểu thức vế phải hoàn toàn đối xứng đối với $a, b, c$, nên $(a \vee b) \vee c = a \vee (b \vee c)$. Tính kết hợp của $\wedge$ chính là tính kết hợp của phép nhân trong vành.
> * Kiểm tra tính phân phối của $\wedge$ đối với $\vee$: sử dụng tính chất $c^2 = c$ và $2x = 0_R$, ta tính
> $$(a \vee b) \wedge c = (a + b + ab)c = ac + bc + abc = ac + bc + ac \cdot bc = (a \wedge c) \vee (b \wedge c).$$
> Đối với tính phân phối của $\vee$ đối với $\wedge$, ta khai triển vế phải:
> $$(a \wedge b) \vee (a \wedge c) = ab + ac + abac = ab + ac + a^2bc = ab + ac + abc = a(b + c + bc) = a \wedge (b \vee c).$$
> * Kiểm tra phần tử trung hòa: $a \vee 0_R = a + 0_R + a \cdot 0_R = a$ và $a \wedge 1_R = a \cdot 1_R = a$.
> * Kiểm tra luật phần bù: sử dụng $a + a = 0_R$ và $a^2 = a$, ta có
> $$a \vee (\neg a) = a + (1_R + a) + a(1_R + a) = 1_R + (a + a) + (a + a^2) = 1_R + 0_R + 0_R = 1_R,$$
> $$a \wedge (\neg a) = a(1_R + a) = a + a^2 = a + a = 0_R.$$
> Do đó $(R, \vee, \wedge, \neg, 0_R, 1_R)$ thỏa mãn đầy đủ năm tiên đề của **Đại số Boolean**.

Cấu trúc đại số Boolean còn cảm sinh một quan hệ thứ tự tự nhiên, cho phép phân loại đại số Boolean dựa trên sự tồn tại của các phần tử tối tiểu.

> [!def] Thứ tự bộ phận và Phần tử nguyên tử trong đại số Boolean
> Cho $(B, \vee, \wedge, \neg, 0_B, 1_B)$ là một đại số Boolean.
> 1. Quan hệ hai ngôi $a \le b \iff a \wedge b = a$ (tương đương $a \vee b = b$) xác định một quan hệ thứ tự bộ phận trên $B$.
> 2. Một phần tử $a \in B \setminus \{0_B\}$ được gọi là một **nguyên tử** của $B$ nếu không tồn tại phần tử $x \in B$ nào thỏa mãn $0_B < x < a$ (tức là nếu $x \le a$ thì $x = 0_B$ hoặc $x = a$).
> 3. Đại số Boolean $B$ được gọi là **nguyên tử** nếu với mọi $b \in B \setminus \{0_B\}$, tồn tại một nguyên tử $a \in B$ sao cho $a \le b$. Ngược lại, $B$ được gọi là **phi nguyên tử** nếu $B$ không chứa bất kỳ nguyên tử nào.

> [!rem] Ý nghĩa của Định lý biểu diễn Stone
> Định lý biểu diễn Stone trong đại số trừu tượng khẳng định rằng mọi đại số Boolean trừu tượng đều đẳng cấu với một đại số các tập hợp con của một tập hợp nào đó. Kết quả này thiết lập cầu nối trực tiếp từ các cấu trúc vành trừu tượng sang lý thuyết tập hợp.

# 3. Xây dựng Vành tập hợp và Đại số tập hợp

Từ nền tảng của **Sự tương đương giữa vành Boolean có đơn vị và đại số Boolean**, ta cụ thể hóa các phần tử trừu tượng thành các tập hợp con của một không gian mẫu $\Omega$ khác rỗng. Trên tập lũy thừa $\mathcal{P}(\Omega)$, hai phép toán tập hợp tương ứng với cấu trúc vành là phép hiệu đối xứng và phép giao.

> [!def] Phép hiệu đối xứng
> Cho hai tập con $A, B \subseteq \Omega$. **Hiệu đối xứng** của $A$ và $B$, ký hiệu $A \triangle B$, được định nghĩa là
> $$A \triangle B = (A \setminus B) \cup (B \setminus A) = (A \cup B) \setminus (A \cap B).$$

> [!prp] Cấu trúc vành của tập lũy thừa
> Bộ $(\mathcal{P}(\Omega), \triangle, \cap)$ là một vành Boolean có đơn vị, trong đó phần tử không là $\emptyset$ và phần tử đơn vị là $\Omega$.

> [!prf]
> Để chứng minh trực tiếp mà không cần khai triển nhiều trường hợp tập hợp cho tính kết hợp của phép hiệu đối xứng, ta sử dụng đẳng cấu qua không gian hàm đặc trưng. Xét tập hợp $\mathbb{F}_2^\Omega$ gồm tất cả các hàm số $f: \Omega \to \mathbb{F}_2$, được trang bị phép cộng và phép nhân từng điểm trên trường $\mathbb{F}_2 = \{0, 1\}$. Vì $\mathbb{F}_2$ là một vành Boolean có đơn vị nên $\mathbb{F}_2^\Omega$ cũng là một vành Boolean có đơn vị với phần tử không là hàm hằng $0$ và phần tử đơn vị là hàm hằng $1$.
>
> Xét ánh xạ $\Phi: \mathcal{P}(\Omega) \to \mathbb{F}_2^\Omega$ gán mỗi tập $A \subseteq \Omega$ với hàm chỉ thị $\mathbf{1}_A$, xác định bởi $\mathbf{1}_A(\omega) = 1$ nếu $\omega \in A$ và $\mathbf{1}_A(\omega) = 0$ nếu $\omega \notin A$. Ánh xạ $\Phi$ là một song ánh với ánh xạ ngược $\Phi^{-1}(f) = \{\omega \in \Omega \mid f(\omega) = 1\}$. Với mọi $A, B \subseteq \Omega$ và mọi $\omega \in \Omega$, kiểm tra giá trị tại từng điểm $\omega$, ta có:
> 1. $\mathbf{1}_{A \triangle B}(\omega) = (\mathbf{1}_A(\omega) + \mathbf{1}_B(\omega)) \bmod 2$, tức là $\Phi(A \triangle B) = \Phi(A) + \Phi(B)$.
> 2. $\mathbf{1}_{A \cap B}(\omega) = \mathbf{1}_A(\omega) \cdot \mathbf{1}_B(\omega)$, tức là $\Phi(A \cap B) = \Phi(A) \cdot \Phi(B)$.
>
> Vì $\Phi$ là một song ánh bảo toàn cả hai phép toán và ánh xạ $\emptyset$ sang hàm hằng $0$, $\Omega$ sang hàm hằng $1$, nên $\Phi$ là một đẳng cấu vành. Do $\mathbb{F}_2^\Omega$ là vành Boolean có đơn vị, $(\mathcal{P}(\Omega), \triangle, \cap)$ cũng là một vành Boolean có đơn vị.

Từ cấu trúc vành mẹ $(\mathcal{P}(\Omega), \triangle, \cap)$, các họ tập hợp dùng để định nghĩa độ đo và xác suất được xây dựng bằng cách lấy các vành con của nó.

> [!def] Vành tập hợp và Đại số tập hợp
> Cho $\Omega$ là một tập hợp khác rỗng và $\mathcal{R}, \mathcal{A} \subseteq \mathcal{P}(\Omega)$ là các họ tập con khác rỗng của $\Omega$.
> 1. Họ $\mathcal{R}$ được gọi là một **vành tập hợp** trên $\Omega$ nếu với mọi $A, B \in \mathcal{R}$, ta có $A \cup B \in \mathcal{R}$ và $A \setminus B \in \mathcal{R}$.
> 2. Họ $\mathcal{A}$ được gọi là một **đại số tập hợp** (hay trường tập hợp) trên $\Omega$ nếu $\Omega \in \mathcal{A}$, đồng thời với mọi $A, B \in \mathcal{A}$, ta có $A^c = \Omega \setminus A \in \mathcal{A}$ và $A \cup B \in \mathcal{A}$.

> [!thm] Đặc trưng đại số của vành tập hợp và đại số tập hợp
> 1. Một họ $\mathcal{R} \subseteq \mathcal{P}(\Omega)$ là một vành tập hợp khi và chỉ khi $\mathcal{R}$ là một vành con của vành Boolean $(\mathcal{P}(\Omega), \triangle, \cap)$.
> 2. Một họ $\mathcal{A} \subseteq \mathcal{P}(\Omega)$ là một đại số tập hợp khi và chỉ khi $\mathcal{A}$ là một vành con chứa đơn vị $\Omega$ của vành Boolean $(\mathcal{P}(\Omega), \triangle, \cap)$ (tức là $\mathcal{A}$ là một đại số Boolean con của $\mathcal{P}(\Omega)$).

> [!prf]
> Trước hết ta chứng minh mệnh đề 1.
> * Chiều thuận: Giả sử $\mathcal{R}$ là một vành tập hợp. Lấy $A, B \in \mathcal{R}$. Khi đó $A \setminus B \in \mathcal{R}$ và $B \setminus A \in \mathcal{R}$. Vì $\mathcal{R}$ đóng với phép hợp hữu hạn nên $A \triangle B = (A \setminus B) \cup (B \setminus A) \in \mathcal{R}$. Mặt khác, từ đẳng thức tập hợp $A \cap B = A \setminus (A \setminus B)$, ta suy ra $A \cap B \in \mathcal{R}$. Do trong $(\mathcal{P}(\Omega), \triangle, \cap)$ phép trừ trùng với phép cộng ($A \triangle B = A - B$), theo định nghĩa **Vành con, Iđêan và Vành thương**, $\mathcal{R}$ là một vành con của $\mathcal{P}(\Omega)$.
> * Chiều đảo: Giả sử $\mathcal{R}$ là một vành con của $(\mathcal{P}(\Omega), \triangle, \cap)$. Với mọi $A, B \in \mathcal{R}$, ta có $A \triangle B \in \mathcal{R}$ và $A \cap B \in \mathcal{R}$. Sử dụng các đồng nhất thức tập hợp
> $$A \cup B = (A \triangle B) \triangle (A \cap B) \quad \text{và} \quad A \setminus B = A \triangle (A \cap B),$$
> ta thấy ngay $A \cup B \in \mathcal{R}$ và $A \setminus B \in \mathcal{R}$. Vậy $\mathcal{R}$ là một vành tập hợp.
>
> Tiếp theo ta chứng minh mệnh đề 2. Nếu $\mathcal{A}$ là một đại số tập hợp, thì $\Omega \in \mathcal{A}$. Với mọi $A, B \in \mathcal{A}$, ta có $B^c \in \mathcal{A}$, kéo theo $A \setminus B = A \cap B^c = (A^c \cup B)^c \in \mathcal{A}$. Do đó $\mathcal{A}$ là một vành tập hợp chứa $\Omega$, tức là vành con có đơn vị của $\mathcal{P}(\Omega)$ theo mệnh đề 1. Ngược lại, nếu $\mathcal{A}$ là vành con chứa $\Omega$, thì $\mathcal{A}$ là vành tập hợp và với mọi $A \in \mathcal{A}$ ta có $A^c = \Omega \setminus A \in \mathcal{A}$, nên $\mathcal{A}$ là đại số tập hợp.

> [!obs] Ý nghĩa xác suất của các phép toán vành trên đại số tập hợp
> Trong mô hình không gian xác suất, mỗi phần tử $A \in \mathcal{A}$ biểu diễn một biến cố. Dưới cấu trúc vành $(\mathcal{A}, \triangle, \cap)$, biến cố không thể là phần tử không $\emptyset$, biến cố chắc chắn là phần tử đơn vị $\Omega$, biến cố giao (xảy ra đồng thời) là phép nhân $A \cap B$, biến cố đối lập là $\Omega \triangle A$, và phép cộng $A \triangle B$ biểu diễn biến cố chỉ xảy ra đúng một trong hai biến cố $A$ hoặc $B$. Đặc biệt, hai biến cố $A, B$ xung khắc ($A \cap B = \emptyset$) khi và chỉ khi tích của chúng bằng phần tử không trong vành ($A \cdot B = 0$), và khi đó phép hợp trùng với phép cộng vành ($A \cup B = A \triangle B$).

# 4. Mở rộng sang $\sigma$-đại số từ góc nhìn Đại số phổ dụng

Trong lý thuyết xác suất hiện đại (tiên đề Kolmogorov) và lý thuyết độ đo, tính chất đóng đối với các phép toán hữu hạn của đại số tập hợp là chưa đủ để xử lý các bài toán giới hạn của dãy biến cố. Do đó, cấu trúc đại số hữu hạn ngôi cần được mở rộng lên vô hạn đếm được ngôi.

> [!def] $\sigma$-vành và $\sigma$-đại số tập hợp
> Cho $\Omega$ là một tập hợp khác rỗng.
> 1. Một vành tập hợp $\mathcal{R}$ trên $\Omega$ được gọi là một **$\sigma$-vành** nếu nó đóng với phép hợp đếm được, nghĩa là với mọi dãy $(A_n)_{n=1}^\infty$ trong $\mathcal{R}$, ta có $\bigcup_{n=1}^\infty A_n \in \mathcal{R}$.
> 2. Một đại số tập hợp $\mathcal{F}$ trên $\Omega$ được gọi là một **$\sigma$-đại số** trên $\Omega$ nếu với mọi dãy $(A_n)_{n=1}^\infty$ trong $\mathcal{F}$, ta có $\bigcup_{n=1}^\infty A_n \in \mathcal{F}$.

> [!prp] Tính chất đóng với phép giao đếm được của $\sigma$-đại số
> Nếu $\mathcal{F}$ là một $\sigma$-đại số trên $\Omega$ và $(A_n)_{n=1}^\infty$ là một dãy các phần tử thuộc $\mathcal{F}$, thì $\bigcap_{n=1}^\infty A_n \in \mathcal{F}$.

> [!prf]
> Với mỗi $n \ge 1$, vì $A_n \in \mathcal{F}$ và $\mathcal{F}$ là một đại số tập hợp nên $A_n^c \in \mathcal{F}$. Áp dụng tính chất đóng với phép hợp đếm được trong định nghĩa **$\sigma$-vành và $\sigma$-đại số tập hợp** cho dãy $(A_n^c)_{n=1}^\infty$, ta được $\bigcup_{n=1}^\infty A_n^c \in \mathcal{F}$. Lấy phần bù một lần nữa và sử dụng luật De Morgan đối với họ đếm được các tập hợp, ta có
> $$\bigcap_{n=1}^\infty A_n = \left( \bigcup_{n=1}^\infty A_n^c \right)^c \in \mathcal{F}.$$

Dưới góc nhìn đại số, điều kiện đóng với phép hợp đếm được bất kỳ trong định nghĩa $\sigma$-đại số có thể được thu gọn về điều kiện đóng với phép cộng vô hạn của các phần tử trực giao (tức là các tập hợp đôi một rời nhau).

> [!thm] Đặc trưng $\sigma$-đại số qua hợp đếm được rời nhau
> Một đại số tập hợp $\mathcal{F} \subseteq \mathcal{P}(\Omega)$ là một $\sigma$-đại số khi và chỉ khi với mọi dãy $(B_n)_{n=1}^\infty$ gồm các tập hợp thuộc $\mathcal{F}$ đôi một rời nhau ($B_i \cap B_j = \emptyset$ với mọi $i \neq j$), ta có $\bigcup_{n=1}^\infty B_n \in \mathcal{F}$.

> [!prf]
> Chiều thuận suy trực tiếp từ định nghĩa **$\sigma$-vành và $\sigma$-đại số tập hợp**.
>
> Ngược lại, giả sử đại số tập hợp $\mathcal{F}$ đóng với phép hợp đếm được của các tập đôi một rời nhau. Lấy một dãy bất kỳ $(A_n)_{n=1}^\infty$ trong $\mathcal{F}$. Ta xây dựng dãy rời rạc hóa $(B_n)_{n=1}^\infty$ như sau: đặt $B_1 = A_1$, và với mỗi $n \ge 2$, đặt
> $$B_n = A_n \setminus \left(\bigcup_{k=1}^{n-1} A_k\right) = A_n \cap \left(\bigcap_{k=1}^{n-1} A_k^c\right).$$
> Vì $\mathcal{F}$ là một đại số tập hợp nên $\mathcal{F}$ đóng với phép lấy phần bù và phép giao hữu hạn, do đó $B_n \in \mathcal{F}$ với mọi $n \ge 1$. Hơn nữa, nếu $1 \le i < j$, thì $B_i \subseteq A_i$ trong khi $B_j \subseteq A_i^c$, suy ra $B_i \cap B_j = \emptyset$. Cuối cùng, với mọi $\omega \in \bigcup_{n=1}^\infty A_n$, gọi $m = \min \{n \ge 1 \mid \omega \in A_n\}$; khi đó $\omega \in B_m$, nên $\bigcup_{n=1}^\infty A_n = \bigcup_{n=1}^\infty B_n$. Áp dụng giả thiết cho dãy $(B_n)_{n=1}^\infty$, ta nhận được $\bigcup_{n=1}^\infty A_n \in \mathcal{F}$.

Một cách tiếp cận đại số tinh tế khác đối với tiên đề $\sigma$-đại số là tách riêng tính chất đóng đối với phép nhân (giao hữu hạn) và tính chất đóng đối với phép lấy phần bù cùng hợp rời đếm được.

> [!def] Hệ $\pi$ và Hệ $\lambda$
> Cho $\Omega$ là một tập hợp khác rỗng.
> 1. Một họ $\mathcal{P} \subseteq \mathcal{P}(\Omega)$ được gọi là một **hệ $\pi$** nếu $\mathcal{P}$ đóng với phép giao hữu hạn, tức là $A \cap B \in \mathcal{P}$ với mọi $A, B \in \mathcal{P}$ (nói cách khác, $\mathcal{P}$ là một nửa nhóm con nhân tính của vành Boolean $\mathcal{P}(\Omega)$).
> 2. Một họ $\mathcal{L} \subseteq \mathcal{P}(\Omega)$ được gọi là một **hệ $\lambda$** (hay hệ Dynkin) nếu $\Omega \in \mathcal{L}$, $\mathcal{L}$ đóng với phép lấy hiệu thực sự ($A, B \in \mathcal{L}$ và $A \subseteq B \implies B \setminus A \in \mathcal{L}$), và $\mathcal{L}$ đóng với phép hợp đếm được của các tập đôi một rời nhau.

> [!obs] Phân tách cấu trúc nhân và cấu trúc bù qua định lý $\pi$-$\lambda$
> Một họ $\mathcal{F} \subseteq \mathcal{P}(\Omega)$ là một $\sigma$-đại số khi và chỉ khi $\mathcal{F}$ đồng thời là một hệ $\pi$ và một hệ $\lambda$. Thật vậy, nếu $\mathcal{F}$ vừa là hệ $\pi$ vừa là hệ $\lambda$, thì với mọi $A \in \mathcal{F}$ ta có $A^c = \Omega \setminus A \in \mathcal{F}$, và với mọi $A, B \in \mathcal{F}$ ta có $A \cup B = (A^c \cap B^c)^c \in \mathcal{F}$, nên $\mathcal{F}$ là một đại số tập hợp; kết hợp với tính đóng dưới hợp rời đếm được của hệ $\lambda$ và **Đặc trưng $\sigma$-đại số qua hợp đếm được rời nhau**, $\mathcal{F}$ là một $\sigma$-đại số. Trong lý thuyết xác suất, Định lý $\pi$-$\lambda$ của Dynkin khẳng định rằng nếu một hệ $\lambda$ chứa một hệ $\pi$, thì nó chứa toàn bộ $\sigma$-đại số sinh bởi hệ $\pi$ đó.

Để đặt $\sigma$-đại số vào đúng vị trí trong hệ thống phân loại của đại số trừu tượng, ta sử dụng ngôn ngữ của thứ tự bộ phận và đại số phổ dụng.

> [!def] Đại số Boolean $\sigma$-đầy đủ và Đại số vô hạn ngôi
> 1. Trên một đại số Boolean $B$, theo định nghĩa **Thứ tự bộ phận và Phần tử nguyên tử trong đại số Boolean**, quan hệ $a \le b \iff a \wedge b = a$ là một thứ tự bộ phận. Đại số Boolean $B$ được gọi là **$\sigma$-đầy đủ** nếu mọi dãy đếm được $(a_n)_{n=1}^\infty$ trong $B$ đều tồn tại cận trên đúng $\bigvee_{n=1}^\infty a_n$ và cận dưới đúng $\bigwedge_{n=1}^\infty a_n$ trong $B$ đối với thứ tự này.
> 2. Trong đại số phổ dụng, một **đại số vô hạn ngôi** là một tập hợp được trang bị các phép toán có số ngôi là một số đếm được vô hạn (kí hiệu $\omega$-ngôi), tức là một ánh xạ từ tích Đề-các đếm được $B^{\mathbb{N}}$ vào $B$.

> [!obs] Bản chất đại số của $\sigma$-đại số
> Trên một $\sigma$-đại số $\mathcal{F}$, quan hệ thứ tự $A \le B \iff A \cap B = A$ chính là quan hệ bao hàm tập hợp $A \subseteq B$. Khi đó, cận trên đúng của dãy $(A_n)_{n=1}^\infty$ chính là $\bigcup_{n=1}^\infty A_n$ và cận dưới đúng chính là $\bigcap_{n=1}^\infty A_n$.
>
> Dưới ngôn ngữ của đại số phổ dụng, trong khi một đại số tập hợp là một đại số hữu hạn ngôi (giống như nhóm, vành, trường), thì một $\sigma$-đại số $\mathcal{F}$ là một **đại số Boolean $\sigma$-đầy đủ**, tức là một vành Boolean có đơn vị được trang bị thêm một phép toán $\omega$-ngôi $\bigcup: \mathcal{F}^{\mathbb{N}} \to \mathcal{F}$ gửi dãy $(A_n)_{n=1}^\infty$ tới $\bigcup_{n=1}^\infty A_n$. Nhờ **Đặc trưng $\sigma$-đại số qua hợp đếm được rời nhau**, phép toán $\omega$-ngôi này có thể biểu diễn trực tiếp bằng phép cộng vô hạn đếm được của các phần tử trực giao trong vành Boolean $(\mathcal{F}, \triangle, \cap)$:
> $$\bigcup_{n=1}^\infty A_n = \bigtriangleup_{n=1}^\infty B_n, \quad \text{với } B_1 = A_1 \text{ và } B_n = A_n \cap \left(\Omega \triangle \bigcup_{k=1}^{n-1} A_k\right) \text{ khi } n \ge 2.$$

Khái niệm vành thương trong đại số trừu tượng cũng có sự mở rộng tự nhiên sang $\sigma$-đại số, đóng vai trò nền tảng trong việc xây dựng không gian các biến ngẫu nhiên và lý thuyết độ đo trừu tượng.

> [!def] $\sigma$-iđêan và $\sigma$-đại số thương
> Cho $\mathcal{F}$ là một $\sigma$-đại số trên $\Omega$. Một tập con khác rỗng $\mathcal{N} \subseteq \mathcal{F}$ được gọi là một **$\sigma$-iđêan** của $\mathcal{F}$ nếu:
> 1. $\mathcal{N}$ là một iđêan của vành $(\mathcal{F}, \triangle, \cap)$ theo định nghĩa **Vành con, Iđêan và Vành thương** (nghĩa là nếu $A \in \mathcal{N}$ và $B \in \mathcal{F}$ với $B \subseteq A$ thì $B = B \cap A \in \mathcal{N}$, và $\mathcal{N}$ đóng với phép hiệu đối xứng).
> 2. $\mathcal{N}$ đóng với phép hợp đếm được: nếu $(N_k)_{k=1}^\infty$ là dãy trong $\mathcal{N}$, thì $\bigcup_{k=1}^\infty N_k \in \mathcal{N}$.

> [!thm] Cấu trúc $\sigma$-đại số của vành thương $\mathcal{F}/\mathcal{N}$
> Cho $\mathcal{F}$ là một $\sigma$-đại số và $\mathcal{N}$ là một $\sigma$-iđêan của $\mathcal{F}$. Khi đó vành thương $\mathcal{F}/\mathcal{N}$ là một đại số Boolean $\sigma$-đầy đủ, với phép hợp đếm được của dãy các lớp kề $(A_n \triangle \mathcal{N})_{n=1}^\infty$ được xác định bởi
> $$\bigvee_{n=1}^\infty (A_n \triangle \mathcal{N}) = \left(\bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N}.$$

> [!prf]
> Trước hết, vì $\mathcal{N}$ là một iđêan của vành Boolean có đơn vị $(\mathcal{F}, \triangle, \cap)$, nên vành thương $\mathcal{F}/\mathcal{N}$ là một vành Boolean có đơn vị $\Omega \triangle \mathcal{N}$ (do mỗi lớp kề thỏa mãn $(A \triangle \mathcal{N}) \cap (A \triangle \mathcal{N}) = (A \cap A) \triangle \mathcal{N} = A \triangle \mathcal{N}$). Theo **Sự tương đương giữa vành Boolean có đơn vị và đại số Boolean**, $\mathcal{F}/\mathcal{N}$ là một đại số Boolean.
>
> Tiếp theo, ta kiểm tra tính xác định tốt của phép hợp đếm được trên $\mathcal{F}/\mathcal{N}$. Giả sử $A_n \triangle \mathcal{N} = A'_n \triangle \mathcal{N}$ với mọi $n \ge 1$, tức là $A_n \triangle A'_n \in \mathcal{N}$ với mọi $n \ge 1$. Sử dụng bao hàm thức tập hợp
> $$\left(\bigcup_{n=1}^\infty A_n\right) \triangle \left(\bigcup_{n=1}^\infty A'_n\right) \subseteq \bigcup_{n=1}^\infty (A_n \triangle A'_n),$$
> kết hợp với giả thiết $\mathcal{N}$ là $\sigma$-iđêan (đóng với phép hợp đếm được và chứa mọi tập con trong $\mathcal{F}$ của phần tử thuộc $\mathcal{N}$), ta suy ra $\left(\bigcup_{n=1}^\infty A_n\right) \triangle \left(\bigcup_{n=1}^\infty A'_n\right) \in \mathcal{N}$. Do đó
> $$\left(\bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N} = \left(\bigcup_{n=1}^\infty A'_n\right) \triangle \mathcal{N}.$$
> Cuối cùng, với mọi $k \ge 1$, ta có
> $$(A_k \triangle \mathcal{N}) \wedge \left(\left(\bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N}\right) = \left(A_k \cap \bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N} = A_k \triangle \mathcal{N},$$
> nghĩa là $A_k \triangle \mathcal{N} \le \left(\bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N}$. Nếu $C \triangle \mathcal{N}$ là một cận trên bất kỳ của dãy $(A_k \triangle \mathcal{N})_{k=1}^\infty$, tức là $A_k \setminus C \in \mathcal{N}$ với mọi $k \ge 1$, thì $\left(\bigcup_{n=1}^\infty A_n\right) \setminus C = \bigcup_{n=1}^\infty (A_n \setminus C) \in \mathcal{N}$, kéo theo $\left(\bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N} \le C \triangle \mathcal{N}$. Vậy $\left(\bigcup_{n=1}^\infty A_n\right) \triangle \mathcal{N}$ chính là cận trên đúng của dãy trong $\mathcal{F}/\mathcal{N}$, chứng tỏ $\mathcal{F}/\mathcal{N}$ là một đại số Boolean $\sigma$-đầy đủ.

# 5. Độ đo trên Đại số Boolean và Không gian Metric Thương

Khi trang bị thêm một hàm độ đo lên đại số tập hợp hoặc $\sigma$-đại số, các tính chất giải tích của độ đo như tính cộng tính hữu hạn, tính cộng tính đếm được dưới và hội tụ của dãy biến cố đều có sự diễn giải trực tiếp thông qua cấu trúc vành Boolean.

> [!def] Hàm tập hợp cộng tính hữu hạn và Độ đo
> 1. Cho $\mathcal{A}$ là một đại số tập hợp trên $\Omega$. Một hàm $\mu: \mathcal{A} \to [0, \infty]$ được gọi là **cộng tính hữu hạn** nếu $\mu(\emptyset) = 0$ và với mọi cặp tập hợp rời nhau $A, B \in \mathcal{A}$ ($A \cap B = \emptyset$), ta có
> $$\mu(A \cup B) = \mu(A) + \mu(B).$$
> 2. Cho $\mathcal{F}$ là một $\sigma$-đại số trên $\Omega$. Một hàm $\mu: \mathcal{F} \to [0, \infty]$ được gọi là một **độ đo** (hay cộng tính đếm được) nếu $\mu(\emptyset) = 0$ và với mọi dãy $(A_n)_{n=1}^\infty$ gồm các tập hợp thuộc $\mathcal{F}$ đôi một rời nhau, ta có
> $$\mu\left(\bigcup_{n=1}^\infty A_n\right) = \sum_{n=1}^\infty \mu(A_n).$$
> Nếu $\mu(\Omega) < \infty$, $\mu$ được gọi là **độ đo hữu hạn**. Nếu $\mu(\Omega) = 1$, $\mu$ được gọi là **độ đo xác suất** (thường ký hiệu là $\mathbb{P}$).

Tính cộng tính hữu hạn trên một đại số Boolean thực chất tương đương với tính chất định giá (valuation) trên dàn và thỏa mãn đồng nhất thức liên hệ trực tiếp với phép cộng hiệu đối xứng.

> [!prp] Các đồng nhất thức đại số cơ bản của hàm cộng tính hữu hạn
> Cho $\mu: \mathcal{A} \to [0, \infty]$ là một hàm cộng tính hữu hạn trên đại số tập hợp $\mathcal{A}$. Với mọi $A, B \in \mathcal{A}$:
> 1. Tính đơn điệu và cộng tính dưới hữu hạn: Nếu $A \subseteq B$ thì $\mu(A) \le \mu(B)$, và khi $\mu(A) < \infty$ ta có $\mu(B \setminus A) = \mu(B) - \mu(A)$. Hơn nữa, $\mu(A \cup B) \le \mu(A) + \mu(B)$.
> 2. Công thức định giá (bao hàm và loại trừ): Nếu $\mu(A \cap B) < \infty$, thì
> $$\mu(A \cup B) + \mu(A \cap B) = \mu(A) + \mu(B).$$
> 3. Đồng nhất thức hiệu đối xứng: Nếu $\mu(A \cap B) < \infty$, thì
> $$\mu(A \triangle B) = \mu(A) + \mu(B) - 2\mu(A \cap B).$$

> [!prf]
> 1. Nếu $A \subseteq B$, ta phân hoạch rời $B = A \cup (B \setminus A)$ với $A \cap (B \setminus A) = \emptyset$. Theo tính cộng tính hữu hạn, $\mu(B) = \mu(A) + \mu(B \setminus A)$. Vì $\mu(B \setminus A) \ge 0$, suy ra $\mu(A) \le \mu(B)$; nếu $\mu(A) < \infty$, chuyển vế ta được $\mu(B \setminus A) = \mu(B) - \mu(A)$. Với hai tập bất kỳ $A, B \in \mathcal{A}$, ta viết $A \cup B = A \cup (B \setminus A)$ với $A \cap (B \setminus A) = \emptyset$ và $B \setminus A \subseteq B$. Do đó
> $$\mu(A \cup B) = \mu(A) + \mu(B \setminus A) \le \mu(A) + \mu(B).$$
> 2. Ta phân hoạch rời $A \cup B = A \cup (B \setminus (A \cap B))$. Vì $A \cap B \subseteq B$ và $\mu(A \cap B) < \infty$, áp dụng mục 1 ta có
> $$\mu(A \cup B) = \mu(A) + \mu(B \setminus (A \cap B)) = \mu(A) + \mu(B) - \mu(A \cap B).$$
> 3. Ta phân hoạch rời $A \triangle B = (A \setminus (A \cap B)) \cup (B \setminus (A \cap B))$. Áp dụng tính cộng tính hữu hạn và mục 1 cho hai tập $A \cap B \subseteq A$ và $A \cap B \subseteq B$, ta thu được
> $$\mu(A \triangle B) = \mu(A \setminus (A \cap B)) + \mu(B \setminus (A \cap B)) = (\mu(A) - \mu(A \cap B)) + (\mu(B) - \mu(A \cap B)) = \mu(A) + \mu(B) - 2\mu(A \cap B).$$

Khi nâng cấp từ tính cộng tính hữu hạn lên tính cộng tính đếm được, ta thu được tính chất cộng tính đếm được dưới, đây là cầu nối trực tiếp để tạo ra cấu trúc $\sigma$-iđêan trong vành Boolean.

> [!prp] Tính cộng tính đếm được dưới của độ đo
> Cho $\mu: \mathcal{F} \to [0, \infty]$ là một độ đo trên $\sigma$-đại số $\mathcal{F}$. Với mọi dãy $(A_n)_{n=1}^\infty$ trong $\mathcal{F}$, ta có
> $$\mu\left(\bigcup_{n=1}^\infty A_n\right) \le \sum_{n=1}^\infty \mu(A_n).$$

> [!prf]
> Sử dụng lại phép rời rạc hóa trong chứng minh **Đặc trưng $\sigma$-đại số qua hợp đếm được rời nhau**, đặt $B_1 = A_1$ và $B_n = A_n \setminus \left(\bigcup_{k=1}^{n-1} A_k\right)$ với mọi $n \ge 2$. Khi đó $(B_n)_{n=1}^\infty$ là dãy các tập hợp thuộc $\mathcal{F}$ đôi một rời nhau, thỏa mãn $\bigcup_{n=1}^\infty A_n = \bigcup_{n=1}^\infty B_n$ và $B_n \subseteq A_n$ với mọi $n \ge 1$. Áp dụng tính cộng tính đếm được của $\mu$ và tính đơn điệu ở **Các đồng nhất thức đại số cơ bản của hàm cộng tính hữu hạn**, ta nhận được
> $$\mu\left(\bigcup_{n=1}^\infty A_n\right) = \mu\left(\bigcup_{n=1}^\infty B_n\right) = \sum_{n=1}^\infty \mu(B_n) \le \sum_{n=1}^\infty \mu(A_n).$$

Từ hai mệnh đề trên, ta thấy rõ mối liên hệ giữa tính chất cộng tính của hàm tập hợp và cấu trúc iđêan của hạt nhân của nó trong vành Boolean.

> [!thm] Cấu trúc iđêan và $\sigma$-iđêan của hạt nhân độ đo
> 1. Nếu $\mu: \mathcal{A} \to [0, \infty]$ là hàm cộng tính hữu hạn trên đại số tập hợp $\mathcal{A}$, thì hạt nhân $\mathcal{N}_\mu = \{A \in \mathcal{A} \mid \mu(A) = 0\}$ là một iđêan của vành Boolean $(\mathcal{A}, \triangle, \cap)$.
> 2. Nếu $\mu: \mathcal{F} \to [0, \infty]$ là một độ đo trên $\sigma$-đại số $\mathcal{F}$, thì $\mathcal{N}_\mu = \{A \in \mathcal{F} \mid \mu(A) = 0\}$ là một $\sigma$-iđêan của $\mathcal{F}$.

> [!prf]
> 1. Vì $\mu(\emptyset) = 0$ nên $\emptyset \in \mathcal{N}_\mu$, tức $\mathcal{N}_\mu \neq \emptyset$. Lấy $A, B \in \mathcal{N}_\mu$. Vì $A \triangle B \subseteq A \cup B$, áp dụng tính đơn điệu và tính cộng tính dưới hữu hạn trong **Các đồng nhất thức đại số cơ bản của hàm cộng tính hữu hạn**, ta có
> $$0 \le \mu(A \triangle B) \le \mu(A \cup B) \le \mu(A) + \mu(B) = 0 + 0 = 0,$$
> suy ra $A \triangle B \in \mathcal{N}_\mu$. Tiếp theo, lấy $A \in \mathcal{N}_\mu$ và $C \in \mathcal{A}$ bất kỳ. Vì $C \cap A \subseteq A$, tính đơn điệu kéo theo $0 \le \mu(C \cap A) \le \mu(A) = 0$, nên $C \cap A \in \mathcal{N}_\mu$. Theo định nghĩa **Vành con, Iđêan và Vành thương**, $\mathcal{N}_\mu$ là một iđêan của $(\mathcal{A}, \triangle, \cap)$.
>
> 2. Theo mệnh đề 1, $\mathcal{N}_\mu$ đã là một iđêan của $(\mathcal{F}, \triangle, \cap)$. Lấy một dãy bất kỳ $(N_k)_{k=1}^\infty$ trong $\mathcal{N}_\mu$. Áp dụng **Tính cộng tính đếm được dưới của độ đo**, ta thu được
> $$0 \le \mu\left(\bigcup_{k=1}^\infty N_k\right) \le \sum_{k=1}^\infty \mu(N_k) = \sum_{k=1}^\infty 0 = 0.$$
> Do đó $\bigcup_{k=1}^\infty N_k \in \mathcal{N}_\mu$. Vậy $\mathcal{N}_\mu$ là một $\sigma$-iđêan của $\mathcal{F}$.

Hơn nữa, phép cộng hiệu đối xứng trên vành Boolean kết hợp với một độ đo hữu hạn cho phép trang bị một cấu trúc không gian metric lên đại số thương, biến các phép toán đại số thành các phép toán liên tục.

> [!thm] Không gian giả metric và metric Fréchet–Nikodym
> Cho $(\Omega, \mathcal{F}, \mu)$ là một không gian độ đo hữu hạn ($\mu(\Omega) < \infty$).
> 1. Hàm $d: \mathcal{F} \times \mathcal{F} \to [0, \infty)$ xác định bởi $d(A, B) = \mu(A \triangle B)$ là một giả metric trên $\mathcal{F}$.
> 2. Trên $\sigma$-đại số thương $\mathcal{F}/\mathcal{N}_\mu$, ánh xạ $\tilde{d}: (\mathcal{F}/\mathcal{N}_\mu) \times (\mathcal{F}/\mathcal{N}_\mu) \to [0, \infty)$ xác định bởi
> $$\tilde{d}(A \triangle \mathcal{N}_\mu, B \triangle \mathcal{N}_\mu) = \mu(A \triangle B)$$
> được định nghĩa tốt và lập thành một metric (gọi là **metric Fréchet–Nikodym**).

> [!prf]
> 1. Rõ ràng $d(A, B) = \mu(A \triangle B) \ge 0$, $d(A, A) = \mu(\emptyset) = 0$, và $d(A, B) = \mu(A \triangle B) = \mu(B \triangle A) = d(B, A)$ với mọi $A, B \in \mathcal{F}$. Để chứng minh bất đẳng thức tam giác, lấy $A, B, C \in \mathcal{F}$. Trong vành Boolean $(\mathcal{F}, \triangle, \cap)$, vì $B \triangle B = \emptyset$ và phép cộng có tính giao hoán, kết hợp, ta có
> $$A \triangle C = A \triangle (B \triangle B) \triangle C = (A \triangle B) \triangle (B \triangle C) \subseteq (A \triangle B) \cup (B \triangle C).$$
> Áp dụng tính đơn điệu và tính cộng tính dưới hữu hạn từ **Các đồng nhất thức đại số cơ bản của hàm cộng tính hữu hạn**, ta được
> $$d(A, C) = \mu(A \triangle C) \le \mu((A \triangle B) \cup (B \triangle C)) \le \mu(A \triangle B) + \mu(B \triangle C) = d(A, B) + d(B, C).$$
> Do đó $d$ là một giả metric trên $\mathcal{F}$.
>
> 2. Để kiểm tra tính xác định tốt của $\tilde{d}$, giả sử $A \triangle \mathcal{N}_\mu = A' \triangle \mathcal{N}_\mu$ và $B \triangle \mathcal{N}_\mu = B' \triangle \mathcal{N}_\mu$, tức là $\mu(A \triangle A') = 0$ và $\mu(B \triangle B') = 0$. Từ bất đẳng thức tam giác của giả metric $d$, ta có
> $$|d(A, B) - d(A', B')| \le d(A, A') + d(B, B') = \mu(A \triangle A') + \mu(B \triangle B') = 0,$$
> suy ra $\mu(A \triangle B) = \mu(A' \triangle B')$. Tính đối xứng và bất đẳng thức tam giác của $\tilde{d}$ kế thừa trực tiếp từ $d$. Cuối cùng, $\tilde{d}(A \triangle \mathcal{N}_\mu, B \triangle \mathcal{N}_\mu) = 0 \iff \mu(A \triangle B) = 0 \iff A \triangle B \in \mathcal{N}_\mu \iff A \triangle \mathcal{N}_\mu = B \triangle \mathcal{N}_\mu$. Vậy $\tilde{d}$ là một metric trên $\mathcal{F}/\mathcal{N}_\mu$.

> [!obs] Đại số độ đo nguyên tử và phi nguyên tử trong xác suất
> Theo **Cấu trúc $\sigma$-đại số của vành thương $\mathcal{F}/\mathcal{N}$** và **Cấu trúc iđêan và $\sigma$-iđêan của hạt nhân độ đo**, với mọi không gian xác suất $(\Omega, \mathcal{F}, \mathbb{P})$, thương $\mathcal{F}/\mathcal{N}_{\mathbb{P}}$ là một đại số Boolean $\sigma$-đầy đủ (gọi là đại số độ đo). Hơn nữa, Định lý biểu diễn Loomis–Sikorski chứng minh rằng mọi đại số Boolean $\sigma$-đầy đủ trừu tượng đều đẳng cấu với một $\sigma$-đại số thương dạng $\mathcal{F}/\mathcal{N}$.
>
> Dưới góc nhìn phân loại của **Thứ tự bộ phận và Phần tử nguyên tử trong đại số Boolean**, cấu trúc của $\mathcal{F}/\mathcal{N}_{\mathbb{P}}$ phản ánh bản chất của mô hình xác suất:
> * Trong không gian xác suất rời rạc (ví dụ $\Omega$ đếm được với $\mathbb{P}(\{\omega\}) > 0$), các lớp tương đương $[\{\omega\}]$ là các nguyên tử, và $\mathcal{F}/\mathcal{N}_{\mathbb{P}}$ là một đại số Boolean nguyên tử.
> * Trong không gian xác suất liên tục (ví dụ $\Omega = [0, 1]$ với $\mathcal{F}$ là $\sigma$-đại số Borel và $\mathbb{P}$ là độ đo Lebesgue $\lambda$), mọi điểm đơn lẻ $\{\omega\}$ đều có $\lambda(\{\omega\}) = 0$ nên thuộc về $\mathcal{N}_\lambda$. Với mọi biến cố $A \in \mathcal{F}$ thỏa mãn $\lambda(A) > 0$, tính liên tục của hàm $t \mapsto \lambda(A \cap [0, t])$ cho phép tìm được tập con $B \subseteq A$ sao cho $\lambda(B) = \frac{1}{2}\lambda(A) > 0$, tức là $\emptyset < [B] < [A]$ trong $\mathcal{F}/\mathcal{N}_\lambda$. Do đó, đại số độ đo của không gian xác suất liên tục là một đại số Boolean phi nguyên tử.

# 6. Đại số các hàm đơn giản và Phiếm hàm tích phân

Trong Mục 3, ta đã nhúng đại số tập hợp vào vành hàm $\mathbb{F}_2^\Omega$ thông qua hàm chỉ thị. Khi mở rộng trường hệ số từ $\mathbb{F}_2$ sang trường số thực $\mathbb{R}$, các hàm chỉ thị của các biến cố trong một $\sigma$-đại số $\mathcal{F}$ sinh ra một đại số kết hợp trên trường $\mathbb{R}$, đóng vai trò là nền tảng đại số để định nghĩa biến ngẫu nhiên và kỳ vọng.

> [!def] Không gian các hàm đơn giản
> Cho $(\Omega, \mathcal{F})$ là một không gian đo được. Một hàm số $f: \Omega \to \mathbb{R}$ được gọi là một **hàm đơn giản** đo được theo $\mathcal{F}$ nếu $f$ chỉ nhận hữu hạn giá trị thực và có thể biểu diễn dưới dạng tổ hợp tuyến tính hữu hạn của các hàm chỉ thị:
> $$f = \sum_{i=1}^n c_i \mathbf{1}_{A_i},$$
> trong đó $n \ge 1$, $c_i \in \mathbb{R}$ và $A_i \in \mathcal{F}$ với mọi $i = 1, \dots, n$. Tập hợp tất cả các hàm đơn giản đo được theo $\mathcal{F}$ được ký hiệu là $\mathcal{S}(\Omega, \mathcal{F})$.

> [!thm] Cấu trúc đại số giao hoán của tập các hàm đơn giản
> Với phép cộng hàm số, phép nhân vô hướng với số thực và phép nhân hàm số từng điểm, tập hợp $\mathcal{S}(\Omega, \mathcal{F})$ là một $\mathbb{R}$-đại số giao hoán có đơn vị, đồng thời là một đại số con của $\mathbb{R}^\Omega$ được sinh ra bởi các phần tử lũy đẳng $\{\mathbf{1}_A \mid A \in \mathcal{F}\}$.

> [!prf]
> Trước hết, $\mathbf{1}_\Omega$ là hàm hằng bằng $1$ trên $\Omega$ và thuộc $\mathcal{S}(\Omega, \mathcal{F})$ vì $\Omega \in \mathcal{F}$. Lấy hai phần tử bất kỳ $f = \sum_{i=1}^n c_i \mathbf{1}_{A_i}$ và $g = \sum_{j=1}^m d_j \mathbf{1}_{B_j}$ thuộc $\mathcal{S}(\Omega, \mathcal{F})$, cùng một số thực $\alpha \in \mathbb{R}$.
> * Tổng $f + g = \sum_{i=1}^n c_i \mathbf{1}_{A_i} + \sum_{j=1}^m d_j \mathbf{1}_{B_j}$ và tích vô hướng $\alpha f = \sum_{i=1}^n (\alpha c_i) \mathbf{1}_{A_i}$ đều là các tổ hợp tuyến tính hữu hạn của các hàm chỉ thị của các tập thuộc $\mathcal{F}$, nên thuộc $\mathcal{S}(\Omega, \mathcal{F})$. Do đó $\mathcal{S}(\Omega, \mathcal{F})$ là một không gian vectơ con của $\mathbb{R}^\Omega$.
> * Đối với phép nhân từng điểm, sử dụng đẳng thức $\mathbf{1}_{A_i} \cdot \mathbf{1}_{B_j} = \mathbf{1}_{A_i \cap B_j}$ và tính chất đóng với phép giao hữu hạn của $\mathcal{F}$ ($A_i \cap B_j \in \mathcal{F}$), ta khai triển
> $$f \cdot g = \left(\sum_{i=1}^n c_i \mathbf{1}_{A_i}\right) \left(\sum_{j=1}^m d_j \mathbf{1}_{B_j}\right) = \sum_{i=1}^n \sum_{j=1}^m (c_i d_j) \mathbf{1}_{A_i \cap B_j} \in \mathcal{S}(\Omega, \mathcal{F}).$$
> Tính kết hợp, tính giao hoán, tính phân phối của phép nhân hàm số và tính tương thích với phép nhân vô hướng kế thừa trực tiếp từ cấu trúc $\mathbb{R}$-đại số giao hoán của $\mathbb{R}^\Omega$. Theo định nghĩa **Đại số kết hợp trên một trường**, $\mathcal{S}(\Omega, \mathcal{F})$ là một $\mathbb{R}$-đại số giao hoán có đơn vị. Hơn nữa, mỗi hàm chỉ thị thỏa mãn $\mathbf{1}_A^2 = \mathbf{1}_{A \cap A} = \mathbf{1}_A$ nên là phần tử lũy đẳng trong $\mathcal{S}(\Omega, \mathcal{F})$.

Trên $\mathbb{R}$-đại số $\mathcal{S}(\Omega, \mathcal{F})$, một độ đo hữu hạn $\mu$ cảm sinh một phiếm hàm tuyến tính dương, chính là toán tử tích phân (hoặc toán tử kỳ vọng trong xác suất).

> [!prp] Tính xác định tốt và tính tuyến tính của tích phân trên hàm đơn giản
> Cho $(\Omega, \mathcal{F}, \mu)$ là một không gian độ đo hữu hạn. Với mỗi hàm đơn giản $f = \sum_{i=1}^n c_i \mathbf{1}_{A_i} \in \mathcal{S}(\Omega, \mathcal{F})$, định nghĩa
> $$I_\mu(f) = \sum_{i=1}^n c_i \mu(A_i).$$
> Khi đó:
> 1. Giá trị $I_\mu(f)$ không phụ thuộc vào cách biểu diễn $f$ dưới dạng tổ hợp tuyến tính của các hàm chỉ thị.
> 2. Ánh xạ $I_\mu: \mathcal{S}(\Omega, \mathcal{F}) \to \mathbb{R}$ là một phiếm hàm tuyến tính dương trên $\mathbb{R}$-đại số $\mathcal{S}(\Omega, \mathcal{F})$, tức là $I_\mu(\alpha f + \beta g) = \alpha I_\mu(f) + \beta I_\mu(g)$ với mọi $\alpha, \beta \in \mathbb{R}$, $f, g \in \mathcal{S}(\Omega, \mathcal{F})$, và $I_\mu(f) \ge 0$ whenever $f(\omega) \ge 0$ với mọi $\omega \in \Omega$.

> [!prf]
> 1. Giả sử $f$ có hai biểu diễn $f = \sum_{i=1}^n c_i \mathbf{1}_{A_i} = \sum_{j=1}^m d_j \mathbf{1}_{B_j}$ với $A_i, B_j \in \mathcal{F}$. Ký hiệu $A_i^1 = A_i$, $A_i^0 = A_i^c$ và $B_j^1 = B_j$, $B_j^0 = B_j^c$. Xét họ tất cả các giao dạng
> $$E_{\epsilon, \delta} = \left(\bigcap_{i=1}^n A_i^{\epsilon_i}\right) \cap \left(\bigcap_{j=1}^m B_j^{\delta_j}\right),$$
> với $\epsilon = (\epsilon_1, \dots, \epsilon_n) \in \{0, 1\}^n$ và $\delta = (\delta_1, \dots, \delta_m) \in \{0, 1\}^m$. Các tập $E_{\epsilon, \delta}$ đều thuộc $\mathcal{F}$, đôi một rời nhau và hợp của chúng bằng $\Omega$. Hơn nữa, mỗi $A_i$ là hợp rời của các tập $E_{\epsilon, \delta}$ có $\epsilon_i = 1$, và mỗi $B_j$ là hợp rời của các tập $E_{\epsilon, \delta}$ có $\delta_j = 1$. Do tính cộng tính hữu hạn của $\mu$, ta có
> $$\sum_{i=1}^n c_i \mu(A_i) = \sum_{i=1}^n c_i \sum_{\epsilon_i = 1} \mu(E_{\epsilon, \delta}) = \sum_{\epsilon, \delta} \left(\sum_{i: \epsilon_i = 1} c_i\right) \mu(E_{\epsilon, \delta}).$$
> Tại mọi điểm $\omega \in E_{\epsilon, \delta}$ (nếu $E_{\epsilon, \delta} \neq \emptyset$), giá trị của $f(\omega)$ bằng $\sum_{i: \epsilon_i = 1} c_i$ và đồng thời bằng $\sum_{j: \delta_j = 1} d_j$. Nếu $E_{\epsilon, \delta} = \emptyset$, thì $\mu(E_{\epsilon, \delta}) = 0$. Do đó, vế phải bằng $\sum_{\epsilon, \delta} \left(\sum_{j: \delta_j = 1} d_j\right) \mu(E_{\epsilon, \delta}) = \sum_{j=1}^m d_j \mu(B_j)$. Vậy $I_\mu(f)$ xác định tốt.
>
> 2. Với mọi $f = \sum_{i=1}^n c_i \mathbf{1}_{A_i}$, $g = \sum_{j=1}^m d_j \mathbf{1}_{B_j}$ và $\alpha, \beta \in \mathbb{R}$, sử dụng biểu diễn $\alpha f + \beta g = \sum_{i=1}^n (\alpha c_i) \mathbf{1}_{A_i} + \sum_{j=1}^m (\beta d_j) \mathbf{1}_{B_j}$ và tính xác định tốt vừa chứng minh, ta có ngay
> $$I_\mu(\alpha f + \beta g) = \sum_{i=1}^n \alpha c_i \mu(A_i) + \sum_{j=1}^m \beta d_j \mu(B_j) = \alpha I_\mu(f) + \beta I_\mu(g).$$
> Nếu $f(\omega) \ge 0$ với mọi $\omega \in \Omega$, biểu diễn $f$ qua phân hoạch chính tắc $E_k = \{\omega \in \Omega \mid f(\omega) = y_k\} \in \mathcal{F}$ với các giá trị phân biệt $y_k \ge 0$, ta được $I_\mu(f) = \sum_{k} y_k \mu(E_k) \ge 0$.

> [!rem] Sự thống nhất giữa đại số trừu tượng và giải tích xác suất
> Từ cấu trúc vành Boolean $(\mathcal{F}, \triangle, \cap)$ ban đầu, việc nâng cấp sang không gian hàm $\mathcal{S}(\Omega, \mathcal{F})$ cho phép chuyển đổi các bài toán tổ hợp trên biến cố thành các phép toán tuyến tính và đại số trên không gian vectơ. Trong lý thuyết xác suất hiện đại, bằng cách lấy bao đóng của $\mathcal{S}(\Omega, \mathcal{F})$ theo các chuẩn thích hợp (tương ứng với phép lấy thương theo $\sigma$-iđêan $\mathcal{N}_{\mathbb{P}}$ để đồng nhất các biến ngẫu nhiên bằng nhau hầu chắc chắn), ta xây dựng được các đại số hàm đo được tổng quát và các không gian $L^p(\Omega, \mathcal{F}, \mathbb{P})$, hoàn thiện sự giao thoa giữa đại số trừu tượng và giải tích xác suất.